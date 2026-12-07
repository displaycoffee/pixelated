drop table if exists hints;
drop table if exists answers;

create table answers (
  category     text not null,
  sub_category text not null,
  question_id  text not null,
  answer       text not null,
  title        text not null,
  characters   text not null,
  primary key (category, sub_category, question_id)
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