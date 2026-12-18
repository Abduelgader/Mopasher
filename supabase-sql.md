-- مباشر | Supabase schema (v2)
-- الصق الملف كاملاً في Supabase > SQL Editor ثم Run. آمن للتشغيل مرة واحدة على مشروع جديد.
-- لو أنشأت الجداول القديمة من قبل: احذفها أولاً (drop table messages, favorites, cars, real_estates, profiles cascade;)

-- ========== profiles ==========
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- إنشاء البروفايل تلقائياً عند التسجيل (الاسم والهاتف يأتيان من بيانات التسجيل)
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'phone');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ========== real_estates ==========
create table public.real_estates (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references auth.users on delete cascade default auth.uid(),
  title text not null,
  description text,
  price numeric(14,2) not null check (price >= 0),
  currency text not null default 'SDG',
  location text not null,
  deal_type text not null default 'sale' check (deal_type in ('sale','rent')),
  property_type text not null check (property_type in ('apartment','villa','land','commercial')),
  area_sqm integer,
  bedrooms integer,
  bathrooms integer,
  floor_number integer,
  images text[] not null default '{}',
  status text not null default 'available' check (status in ('available','sold','rented')),
  views integer not null default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ========== cars ==========
create table public.cars (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references auth.users on delete cascade default auth.uid(),
  title text not null,
  description text,
  price numeric(14,2) not null check (price >= 0),
  currency text not null default 'SDG',
  location text not null,
  brand text not null,
  model text not null,
  year integer not null,
  condition text not null default 'used' check (condition in ('new','used')),
  fuel_type text not null check (fuel_type in ('gasoline','diesel','electric','hybrid')),
  transmission text not null check (transmission in ('automatic','manual')),
  mileage integer,
  color text,
  images text[] not null default '{}',
  status text not null default 'available' check (status in ('available','sold')),
  views integer not null default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ========== favorites ==========
create table public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  item_type text not null check (item_type in ('real_estate','car')),
  item_id uuid not null,
  created_at timestamptz default now(),
  unique (user_id, item_type, item_id)
);

-- ========== messages ==========
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  item_type text check (item_type in ('real_estate','car')),
  item_id uuid,
  subject text not null,
  content text not null check (char_length(content) between 1 and 2000),
  read boolean not null default false,
  created_at timestamptz default now()
);

create index on public.real_estates (status, created_at desc);
create index on public.cars (status, created_at desc);
create index on public.messages (receiver_id, created_at desc);

-- تحديث updated_at تلقائياً
create function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
create trigger t_re before update on public.real_estates for each row execute function public.touch_updated_at();
create trigger t_car before update on public.cars for each row execute function public.touch_updated_at();
create trigger t_pr before update on public.profiles for each row execute function public.touch_updated_at();

-- عدّاد المشاهدات (يعمل للزائر أيضاً دون السماح له بتعديل الإعلان)
create function public.increment_views(p_type text, p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_type = 'car' then update cars set views = views + 1 where id = p_id;
  else update real_estates set views = views + 1 where id = p_id; end if;
end $$;
grant execute on function public.increment_views(text, uuid) to anon, authenticated;

-- ========== Row Level Security ==========
alter table public.profiles enable row level security;
alter table public.real_estates enable row level security;
alter table public.cars enable row level security;
alter table public.favorites enable row level security;
alter table public.messages enable row level security;

-- الملف الشخصي: المسجّلون فقط يرون بيانات التواصل، وكل شخص يعدّل ملفه فقط
create policy "profiles read (signed in)" on public.profiles for select to authenticated using (true);
create policy "profiles update own" on public.profiles for update to authenticated using (id = auth.uid());

-- الإعلانات: الجميع يتصفح المتاح، والبائع فقط يرى كل إعلاناته ويعدّلها ويحذفها
create policy "re read" on public.real_estates for select using (status = 'available' or seller_id = auth.uid());
create policy "re insert" on public.real_estates for insert to authenticated with check (seller_id = auth.uid());
create policy "re update" on public.real_estates for update to authenticated using (seller_id = auth.uid());
create policy "re delete" on public.real_estates for delete to authenticated using (seller_id = auth.uid());

create policy "car read" on public.cars for select using (status = 'available' or seller_id = auth.uid());
create policy "car insert" on public.cars for insert to authenticated with check (seller_id = auth.uid());
create policy "car update" on public.cars for update to authenticated using (seller_id = auth.uid());
create policy "car delete" on public.cars for delete to authenticated using (seller_id = auth.uid());

-- المفضلة: خاصة بصاحبها
create policy "fav all own" on public.favorites for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- الرسائل: المرسل والمستقبل فقط
create policy "msg read" on public.messages for select to authenticated
  using (sender_id = auth.uid() or receiver_id = auth.uid());
create policy "msg send" on public.messages for insert to authenticated
  with check (sender_id = auth.uid() and receiver_id <> auth.uid());
create policy "msg mark read" on public.messages for update to authenticated using (receiver_id = auth.uid());

-- ========== Storage: صور الإعلانات ==========
insert into storage.buckets (id, name, public) values ('listing-images', 'listing-images', true)
on conflict (id) do nothing;

create policy "images public read" on storage.objects for select using (bucket_id = 'listing-images');
create policy "images upload own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "images delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);

-- ========== ترقيع للحسابات التي سُجّلت قبل تشغيل هذا الملف ==========
-- ينشئ ملفاً شخصياً لكل مستخدم موجود بلا بروفايل (يمكن تشغيله أكثر من مرة)
insert into public.profiles (id, full_name, phone)
select id, raw_user_meta_data->>'full_name', raw_user_meta_data->>'phone' from auth.users
on conflict (id) do nothing;
