insert into bikes (
  name,
  slug,
  tagline,
  price,
  engine_cc,
  power,
  torque,
  top_speed,
  hero_image,
  gallery,
  description,
  featured
)
values
  (
    'Classic 350',
    'classic-350',
    'Timeless silhouette, effortless city and highway comfort.',
    193080,
    349,
    '20.2 BHP',
    '27 Nm',
    '114 km/h',
    'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=80',
    array[
      'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1529429612778-606e42d1ec52?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1200&q=80'
    ],
    'The Classic 350 blends heritage metalwork, a relaxed riding triangle, and refined J-series power for riders who want presence without sacrificing everyday usability.',
    true
  ),
  (
    'Meteor 350',
    'meteor-350',
    'Easy cruiser ergonomics with long-mile confidence.',
    205900,
    349,
    '20.2 BHP',
    '27 Nm',
    '112 km/h',
    'https://images.unsplash.com/photo-1611242320536-f12d3541249b?auto=format&fit=crop&w=1400&q=80',
    array[
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616789916437-bbf724d10f1e?auto=format&fit=crop&w=1200&q=80'
    ],
    'Built for open roads, the Meteor 350 offers a planted feel, Tripper-ready touring practicality, and Royal Enfield styling that always arrives with intent.',
    false
  ),
  (
    'Hunter 350',
    'hunter-350',
    'Urban agility sharpened with playful road manners.',
    149900,
    349,
    '20.2 BHP',
    '27 Nm',
    '114 km/h',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
    array[
      'https://images.unsplash.com/photo-1471479917193-f00955256257?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=80'
    ],
    'Compact, responsive, and ideal for Udaipur streets, the Hunter 350 brings youthful energy without losing Royal Enfield''s unmistakable road character.',
    false
  );
