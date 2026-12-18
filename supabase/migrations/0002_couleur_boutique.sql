-- Une couleur par boutique, pour les distinguer d'un coup d'œil.
alter table public.shops
  add column color text not null default 'bleu'
  check (color in ('bleu', 'vert', 'violet', 'orange', 'rose', 'turquoise'));
