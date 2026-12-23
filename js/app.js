
let next = document.querySelector('.next')
let prev = document.querySelector('.prev')

next.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').appendChild(items[0])
})
prev.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').prepend(items[items.length - 1]) //length of items
})

document.querySelectorAll('.cat-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.cat-item.active')?.classList.remove('active');
    btn.classList.add('active');
    // btn.dataset.cat tells you which category was picked: flights / hotel / transport / flight-hotel
  });
});

// Simple filter chip toggle (visual only — wire up real filtering as needed)
    document.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelector('.filter-chip.active')?.classList.remove('active');
        chip.classList.add('active');
      });
    });

    // ---------- World map interactivity ----------
    // Data keyed by ISO 3166-1 alpha-2 lowercase code (matches the SVG's path/group ids)
    const destinationData = {
      ae: {
        name: 'Dubai',
        eyebrow: 'United Arab Emirates',
        desc: 'Skyscrapers, desert safaris, and luxury shopping in the heart of the Gulf.',
        price: '899',
        img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600'
      },
      gb: {
        name: 'London',
        eyebrow: 'United Kingdom',
        desc: 'Historic landmarks, royal palaces, and world-class museums.',
        price: '759',
        img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600'
      },
      us: {
        name: 'New York',
        eyebrow: 'United States',
        desc: 'The city that never sleeps — iconic skyline, Broadway, and Central Park.',
        price: '1,120',
        img: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600'
      },
      tr: {
        name: 'Istanbul',
        eyebrow: 'Türkiye',
        desc: 'Where East meets West — mosques, bazaars, and Bosphorus sunsets.',
        price: '689',
        img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600'
      },
      fr: {
        name: 'Paris',
        eyebrow: 'France',
        desc: 'Art, cafés, and the Eiffel Tower — the city of light and romance.',
        price: '820',
        img: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600'
      },
      id: {
        name: 'Bali',
        eyebrow: 'Indonesia',
        desc: 'Tropical beaches, rice terraces, and serene temples.',
        price: '549',
        img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600'
      },
      jp: {
        name: 'Tokyo',
        eyebrow: 'Japan',
        desc: 'Neon-lit streets, ancient temples, and unbeatable street food.',
        price: '1,050',
        img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600'
      },
      it: {
        name: 'Rome',
        eyebrow: 'Italy',
        desc: 'Ancient ruins, world-class pasta, and la dolce vita.',
        price: '780',
        img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600'
      },
      es: {
        name: 'Barcelona',
        eyebrow: 'Spain',
        desc: 'Gaudí architecture, Mediterranean beaches, and tapas culture.',
        price: '710',
        img: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600'
      },
      th: {
        name: 'Bangkok',
        eyebrow: 'Thailand',
        desc: 'Golden temples, floating markets, and legendary street food.',
        price: '499',
        img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600'
      },
      au: {
        name: 'Sydney',
        eyebrow: 'Australia',
        desc: 'Harbour views, iconic architecture, and laid-back beach life.',
        price: '1,340',
        img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600'
      },
      eg: {
        name: 'Cairo',
        eyebrow: 'Egypt',
        desc: 'Pyramids, ancient history, and the timeless Nile River.',
        price: '629',
        img: 'https://images.unsplash.com/photo-1568322445389-f64ac9c8eab5?w=600'
      },
      gr: {
        name: 'Santorini',
        eyebrow: 'Greece',
        desc: 'Whitewashed cliffside towns and unforgettable sunsets.',
        price: '890',
        img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600'
      },
      kr: {
        name: 'Seoul',
        eyebrow: 'South Korea',
        desc: 'Cutting-edge city life alongside centuries-old palaces.',
        price: '870',
        img: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=600'
      },
      ch: {
        name: 'Zermatt',
        eyebrow: 'Switzerland',
        desc: 'Alpine peaks, storybook villages, and world-class skiing.',
        price: '1,480',
        img: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600'
      },
      za: {
        name: 'Cape Town',
        eyebrow: 'South Africa',
        desc: 'Table Mountain, coastal drives, and rich cultural heritage.',
        price: '960',
        img: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600'
      }
    };

    const worldMap = document.getElementById('worldMap');
    const panelImg = document.getElementById('mapPanelImg');
    const panelEyebrow = document.getElementById('mapPanelEyebrow');
    const panelName = document.getElementById('mapPanelName');
    const panelDesc = document.getElementById('mapPanelDesc');
    const panelPrice = document.getElementById('mapPanelPrice');

    function selectCountry(code){
      code = code.toLowerCase();

      // clear previous active state on paths/groups and dots
      worldMap.querySelectorAll('.is-active').forEach(el => el.classList.remove('is-active'));

      const countryEl = worldMap.querySelector(`#${CSS.escape(code)}`);
      if (countryEl) countryEl.classList.add('is-active');

      worldMap.querySelectorAll(`.map-dot[data-code="${code}"]`).forEach(dot => dot.classList.add('is-active'));

      const data = destinationData[code];
      if (data) {
        panelImg.style.opacity = 0;
        setTimeout(() => {
          panelImg.style.backgroundImage = `url('${data.img}')`;
          panelImg.style.opacity = 1;
        }, 150);
        panelEyebrow.textContent = data.eyebrow;
        panelName.textContent = data.name;
        panelDesc.textContent = data.desc;
        panelPrice.innerHTML = `from <strong>$${data.price}</strong>`;
      } else {
        panelEyebrow.textContent = 'Coming soon';
        panelName.textContent = 'No package yet';
        panelDesc.textContent = 'We don\u2019t have a featured package for this country yet — try one of our highlighted destinations elsewhere on the map.';
        panelPrice.innerHTML = '';
      }
    }

    worldMap.addEventListener('click', (e) => {
      const target = e.target.closest('[id]');
      if (!target || target === worldMap) return;
      selectCountry(target.id);
    });

    worldMap.querySelectorAll('.map-dot').forEach(dot => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        selectCountry(dot.dataset.code);
      });
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
      const d = destinationData[dot.dataset.code];
      title.textContent = d ? d.name : dot.dataset.code.toUpperCase();
      dot.appendChild(title);
    });