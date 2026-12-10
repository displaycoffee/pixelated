drop table if exists hints;
drop table if exists pixels;
drop table if exists answers;
drop table if exists settings;

create table answers (
  category     text not null,
  sub_category text not null,
  question_id  text not null,
  answer       text not null,
  title        text not null,
  characters   text not null,
  primary key (category, sub_category, question_id)
);

create table pixels (
  category     text  not null,
  sub_category text  not null,
  question_id  text  not null,
  colors       jsonb not null check (jsonb_typeof(colors) = 'array'),  -- [["#5a2019", "#ffc5a8", …], …] 5 rows of 5
  hex_map      jsonb check (jsonb_typeof(hex_map) = 'object'),           -- {"4": {"1": [3]}, …}, null when a question has none
  primary key (category, sub_category, question_id),
  foreign key (category, sub_category, question_id) references answers on delete cascade
);

create table hints (
  category     text not null,
  sub_category text not null,
  question_id  text not null,
  hint_id      text not null,
  hint         text not null,
  primary key (category, sub_category, question_id, hint_id),
  foreign key (category, sub_category, question_id) references answers on delete cascade
);

create table settings (
  setting      text not null,
  setting_id   text not null,
  setting_name text not null,
  type         text not null,
  name         text not null,
  description  text not null,
  sort_order   integer not null,               -- form order, one sequence across all rows (a setting's first value decides where the setting goes)
  is_default   boolean not null default false, -- the value selected when the form loads
  primary key (setting, setting_id)
);

-- Only one default per setting (a partial unique index: unique, but only for rows where is_default is true)
create unique index settings_one_default on settings (setting) where is_default;
