drop table if exists game_rounds;
drop table if exists games;

create table games (
  id           uuid primary key default gen_random_uuid(),
  category     text not null,
  sub_category text not null,
  difficulty   integer not null check (difficulty between 1 and 5),
  created_at   timestamptz not null default now(),
  initials     text check (initials !~ '[[:space:][:cntrl:]]' and char_length(initials) between 1 and 30),
  points       integer check (points between 0 and 500),
  submitted_at timestamptz,
  check ((initials is null) = (points is null) and (points is null) = (submitted_at is null))
);

create table game_rounds (
  game_id     uuid not null,
  round       integer not null check (round between 1 and 5),
  question_id integer not null check (question_id > 0),
  guesses     integer not null default 0 check (guesses between 0 and 3),
  hints       integer not null default 0 check (hints between 0 and 3),
  status      text not null default 'pending' check (status in ('pending', 'complete', 'failed')),
  points      integer not null default 100 check (points between 0 and 100),
  primary key (game_id, round),
  foreign key (game_id) references games on delete cascade
);

create index games_leaderboard on games (points desc, submitted_at) where initials is not null;
