const sqlite3 = require('sqlite3').verbose()

const db = new sqlite3.Database('./store.db', (err) => {
  if (err) {
    console.error('Błąd połączenia z bazą:', err.message)
  }
})

db.run('PRAGMA foreign_keys = ON;', (err) => {
  if (err) {
    console.error('Błąd podczas włączania kluczy obcych:', err.message);
  } else {
    console.log('Klucze obce włączone');
  }
});


db.serialize(() => {
  // Tworzymy tabelę produktów, jeśli jeszcze jej nie ma
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      description TEXT,
      image TEXT,
      detailed_description JSON,
      category TEXT NOT NULL,
      brand TEXT NOT NULL DEFAULT 'Unknown' -- Dodajemy kolumnę 'brand'
    )
  `)
  /*db.run(
    `ALTER TABLE products ADD COLUMN brand TEXT NOT NULL DEFAULT 'Unknown'`,
  )*/
})

// Tworzymy tabelę użytkowników, jeśli jeszcze nie istnieje
db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    )
  `)

// Tworzymy tabelę zamówień, jeśli jeszcze nie istnieje
db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      total_price REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

// Tworzymy tabelę order_items (produkty w zamówieniu), jeśli jeszcze nie istnieje
db.run(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      product_id INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (product_id) REFERENCES products(id)
    )
  `)

// Tworzymy tabelę product_accessories, jeśli jeszcze nie istnieje
db.run(`
  CREATE TABLE IF NOT EXISTS product_accessories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    accessory_id INTEGER NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (accessory_id) REFERENCES products(id)
  )
`);

// Funkcja do dodawania produktów
const addProduct = (
  name,
  price,
  description,
  image,
  detailedDescription,
  category,
  brand // Dodajemy markę do funkcji
) => {
  db.get('SELECT id FROM products WHERE name = ?', [name], (err, row) => {
    if (err) {
      console.error('Błąd sprawdzania produktu:', err.message);
      return;
    }

    if (!row) {
      const stmt = db.prepare(`
        INSERT INTO products (name, price, description, image, detailed_description, category, brand) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      stmt.run(
        name,
        price,
        description,
        image,
        JSON.stringify(detailedDescription),
        category,
        brand,  // Dodajemy markę tutaj
        (err) => {
          if (err) {
            console.error('Błąd podczas dodawania produktu:', err.message);
          }
        }
      );
      stmt.finalize();
    }
  });
};

// Dodajemy produkty
addProduct(
  'Smartfon APPLE iPhone 16 Pro\n5G 128GB 6.3" 120Hz Tytan czarny',
  5299.99,
  'Nowoczesny smartfon z systemem iOS',
  'iphone_16pro.jpg',
  {
    Wyświetlacz: '6.3", 2622 x 1206px, Super Retina XDR, OLED',
    'Pamięć wbudowana [GB]': '128',
    Procesor: 'Apple A18 Pro, Sześciordzeniowy',
    Aparat: 'Tylny 2x48 Mpx + 12 Mpx, Przedni 12 Mpx',
    Komunikacja: '5G, Wi-Fi, NFC, Bluetooth 5.3, USB typ C',
    'Wersja systemu': 'iOS 18',
  },
  'smartphone',
  'apple',
)

addProduct(
  'Smartfon Samsung Galaxy S24\n5G 8/128GB 6.2" 120Hz Czarny SM-S921',
  3599.99,
  'Nowoczesny smartfon z systemem Android',
  'samsung_s24.jpg',
  {
    Wyświetlacz: '6.2", 2340 x 1080px, Dynamic AMOLED 2X',
    'Pamięć RAM': '8 GB',
    'Pamięć wewnętrzna': '128 GB',
    'Pojemność akumulatora': '4000 mAh',
    Procesor: 'Samsung Exynos 2400, Dziesięciordzeniowy',
    Aparat: 'Tylny 50 Mpx + 12 Mpx + 10 Mpx, Przedni 12 Mpx',
    Komunikacja: '5G, Wi-Fi, NFC, Bluetooth 5.3, USB typ C',
    'Wersja systemu': 'Android 14',
  },
  'smartphone',
  'samsung',
)

addProduct(
  'Smartfon ASUS ZenFone 10\n8/256GB 5G 5.92" 144Hz Czarny 90AI00M1-M0090',
  2799.99, // Cena produktu
  'Nowoczesny smartfon z systemem Android', // Opis produktu
  'zenfone_10.jpg', // Nazwa pliku obrazu
  {
    Wyświetlacz: '5.92", 2400 x 1080px, Super AMOLED',
    'Pamięć RAM': '8 GB',
    'Pamięć wbudowana [GB]': '256',
    'Pojemność akumulatora [mAh]': '4300',
    Procesor: 'Qualcomm Snapdragon 8 Gen 2, Ośmiordzeniowy',
    Aparat: 'Tylny 50 Mpx + 13 Mpx, Przedni 32 Mpx',
    Komunikacja: '5G, Wi-Fi, NFC, Bluetooth 5.3, USB typ C',
    'Wersja systemu': 'Android 13',
  },
  'smartphone',// Kategoria produktu
  'asus',
)

addProduct(
  'Laptop APPLE MacBook Air 2024\n13.6" Retina M3 16GB RAM 256GB SSD macOS Północ',
  5199.99,
  'Wydajny laptop do pracy',
  'laptop.jpg',
  {
    Procesor: 'Apple M3',
    RAM: '16GB',
    'Dysk SSD': '256GB',
    'Karta graficzna': 'Apple M3 (8 rdzeni)',
    Ekran:
      '13.6", 2560 x 1664px, Matryca IPS, Matryca Liquid Retina, LED, 60Hz',
    'System operacyjny': 'macOS',
  },
  'laptop',
  'apple',
)

addProduct(
  'Laptop ASUS VivoBook 15\nA1504ZA-BQ735W 15.6" IPS i5-1235U 16GB RAM 512GB SSD Windows 11 Home',
  2299.99,
  'Wydajny laptop do pracy',
  'laptop_asus_vivobook.jpg',
  {
    Procesor: 'Intel Core i5-1235U',
    RAM: '16GB, DDR4',
    'Dysk SSD': '512GB PCIe NVMe 3.0',
    'Karta graficzna': 'Intel UHD Graphics',
    Ekran: '15.6", 1920 x 1080px, Matryca IPS, LED, 60Hz',
    'System operacyjny': 'Windows 11 Home',
    Zawias: '180° do różnych zastosowań',
    Technologia: 'Szybkie ładowanie',
  },
  'laptop',
  'asus',
)

addProduct(
  'Tablet APPLE iPad\n10.9" 10 gen. 64 GB Wi-Fi Niebieski',
  1599.99,
  'Tablet do pracy i rozrywki',
  'tablet_apple_ipad_10_9.jpg', // Nazwa pliku obrazu
  {
    Wyświetlacz: '10.9"',
    'Pamięć wbudowana [GB]': '64',
    Procesor: 'Apple A14 Bionic, 6-rdzeniowy',
    'Wersja systemu operacyjnego': 'iPadOS 16',
    Komunikacja: 'Wi-Fi 802.11 a/b/g/n/ac/ax, Bluetooth 5.2',
    Złącza: 'Złącze USB',
  },
  'tablet',
  'apple',
)

addProduct(
  'Tablet SAMSUNG Galaxy Tab A9+\n11" 8/128 GB Wi-Fi Szary',
  949.99,
  'Wydajny tablet do pracy i rozrywki',
  'samsung_tab_a9.jpg',
  {
    Wyświetlacz: '11", 1920 x 1200px, TFT',
    'Pamięć wbudowana [GB]': '128',
    'Wielkość pamięci RAM [GB]': '8',
    Procesor: 'Qualcomm SM6375, 8-rdzeniowy',
    'Wersja systemu operacyjnego':
      'Android 13 (Aktualizacja do systemu Android 14)',
    Komunikacja: 'Wi-Fi 802.11 a/b/g/n/ac, Bluetooth 5.1, Moduł GPS',
    Złącza: 'Złącze USB',
  },
  'tablet',
  'samsung',
)

addProduct(
  'Słuchawki douszne APPLE AirPods 4',
  559.99,
  'Słuchawki bezprzewodowe',
  'airpods4.jpg',
  {
    Przeznaczenie: 'Do iPod/iPhone/iPad, Do telefonów',
    'Czas pracy [h]': 'do 30',
    'Typ słuchawek': 'Douszne',
    'Transmisja bezprzewodowa': 'Bluetooth',
    'Aktywna redukcja szumów (ANC)': 'Nie',
    'Regulacja głośności': 'Nie',
    Kolor: 'Biały',
  },
  'sluchawki',
  'apple',
)

addProduct(
  'Słuchawki douszne SAMSUNG Buds 3\nANC Wodoodporne Białe',
  629.99,
  'Słuchawki bezprzewodowe',
  'samsungbuds3.jpg',
  {
    Przeznaczenie: 'Do telefonów',
    'Czas pracy [h]': 'do 30',
    'Typ słuchawek': 'Douszne',
    'Transmisja bezprzewodowa': 'Bluetooth',
    'Aktywna redukcja szumów (ANC)': 'Tak',
    'Regulacja głośności': 'Tak',
    Kolor: 'Biały',
  },
  'sluchawki',
  'samsung',
)

addProduct(
  'Laptop ASUS TUF Gaming F15\nFX507VJ-LP075 15.6" IPS 144Hz i7-13620H 16GB RAM 1TB SSD GeForce RTX4070 DLSS 3',
  6299.99,
  'Laptop gamingowy z procesorem Intel Core i7 i kartą graficzną NVIDIA GeForce RTX 4070',
  'asus_tuf_f15.jpg', // Nazwa pliku obrazu
  {
    Procesor: 'Intel Core i7-13620H',
    RAM: '16GB, DDR5, 4800MHz',
    'Dysk SSD': '1000GB PCIe NVMe 4.0',
    'Karta graficzna': 'NVIDIA GeForce RTX 4070 + Intel UHD Graphics',
    Ekran: '15.6", 1920 x 1080px, Matryca IPS, LED, 144Hz',
    'System operacyjny': 'Brak',
    'Technologia chłodzenia': 'Zaawansowana technologia chłodzenia',
    'Konstrukcja': 'Wytrzymała i udoskonalona konstrukcja',
  },
  'laptop', // Kategoria
  'asus' // Marka produktu
)

addProduct(
  'Kabel USB-C - Lightning APPLE 1m',
  119.99,
  'Kabel USB-C do Lightning o długości 1m, szybkie ładowanie i przesył danych',
  'apple_usb_c_lightning.jpg', // Nazwa pliku obrazu
  {
    Typ: 'USB-C - Lightning',
    'Długość [m]': '1',
    'Wyświetlacz LCD': 'Nie',
    'Kabel kątowy': 'Nie',
    'Kabel magnetyczny': 'Nie',
  },
  'akcesoria', // Kategoria produktu, zakładając, że to akcesorium
  'apple', // Marka produktu
)

addProduct(
  'Etui APPLE Clear Case MagSafe do iPhone 16 Pro\nPrzezroczysty',
  249.99,
  'Etui magnetyczne z systemem MagSafe, przeznaczone do iPhone 16 Pro. Przezroczysty materiał.',
  'apple_clear_case_magsafe_iphone_16pro.jpg', // Nazwa pliku obrazu
  {
    Typ: 'Etui magnetyczne, Etui nakładka',
    'Materiał': 'Poliwęglan, TPU',
    'Marka telefonu': 'Apple',
    'Seria telefonu': 'iPhone',
    'Model telefonu': 'iPhone 16 Pro',
  },
  'akcesoria', // Kategoria produktu, zakładając, że to akcesorium
  'apple', // Marka produktu
)

addProduct(
  'Apple Watch 10 GPS 46mm\nkoperta z aluminium (onyks) + pasek sportowy rozmiar M/L (czarny)',
  2028.99,
  'Smartwatch Apple Watch 10 z GPS, 46mm koperta z aluminium, pasek sportowy rozmiar M/L w kolorze onyx.',
  'apple_watch_10_onyks.jpg', // Nazwa pliku obrazu
  {
    Rodzaj: 'Smartwatch',
    'Pulsoksymetr': 'Tak',
    'Komunikacja': 'Bluetooth, NFC, WiFi',
    'Kompatybilna platforma': 'iOS',
    'GPS': 'Tak',
    'Płeć': 'Damska, Męska',
    'Wykrywanie bezdechu': 'Tak',
    'Funkcje nurkowe': 'Tak',
  },
  'smartwatch', // Kategoria produktu
  'apple', // Marka produktu
)

addProduct(
  'Smartwatch SAMSUNG Galaxy Watch 7\nSM-L300NZ 40mm Kremowy',
  979.99,
  'Smartwatch Samsung Galaxy Watch 7 z 40mm kopertą w kolorze kremowym, GPS, Bluetooth, NFC, WiFi, kompatybilny z Androidem.',
  'galaxy_watch_7_40mm_kremowy.jpg', // Nazwa pliku obrazu
  {
    Rodzaj: 'Smartwatch',
    Pulsoksymetr: 'Tak',
    Komunikacja: 'Bluetooth, NFC, WiFi',
    Kompatybilna_platforma: 'Android',
    Rozmiar_wyświetlacza: '1.31" (call)',
    GPS: 'Tak',
    Płeć: 'Damska',
    'Galaxy AI': 'Wspierające funkcje zdrowotne',
    Procesor: 'Nowy procesor 3 nm',
  },
  'smartwatch', // Kategoria produktu
  'samsung', // Marka produktu
)

addProduct(
  'Słuchawki ASUS ROG Cetra True Wireless\nDokanałowe, ANC, Dźwięk przestrzenny Biały',
  420.99,
  'Słuchawki bezprzewodowe do grania',
  'rog_cetra_true_wireless.jpg', // Nazwa pliku obrazu
  {
    Typ: 'Dokanałowe',
    'Bezprzewodowe': 'Tak',
    'Regulacja głośności': 'Nie',
    'Składane': 'Nie',
    'Dźwięk przestrzenny': '2.0, 7.1',
    Kolor: 'Biały',
  },
  'sluchawki', // Kategoria produktu
  'asus', // Marka
)

addProduct(
  'Etui SAMSUNG Smart View Wallet Case do Samsung Galaxy S24\nFE Czarny EF-ZS721CBEGWW',
  249.99,
  'Etui portfel, Etui z klapką do Samsung Galaxy S24 FE',
  'samsung_smart_view_wallet_case.jpg', // Nazwa pliku obrazu
  {
    'Dominujący kolor': 'Czarny',
    'Typ': 'Etui portfel, Etui z klapką',
    'Materiał': 'Tworzywo sztuczne',
    'Marka telefonu': 'Samsung',
    'Seria telefonu': 'Galaxy S',
    'Model telefonu': 'Galaxy S24 FE',
  },
  'akcesoria', // Kategoria produktu
  'samsung', // Marka
)

addProduct(
  'Tablet XIAOMI Redmi Pad SE\n11" 8/256 GB Wi-Fi Szary',
  699.99,
  'Tablet XIAOMI z dużym ekranem i dużą pamięcią.',
  'xiaomi_redmi_pad_se.jpg',
  {
    'Wyświetlacz': '11", 1920 x 1200px',
    'Pamięć wbudowana [GB]': '256',
    'Wielkość pamięci RAM [GB]': '8',
    'Procesor': 'Qualcomm Snapdragon 680, 8-rdzeniowy',
    'Wersja systemu operacyjnego': 'Android 13',
    'Komunikacja': 'Wi-Fi 802.11 b/g/n/ac, Bluetooth 5.0',
    'Złącza': 'Złącze USB, Złącze słuchawkowe'
  },
  'tablet',
  'xiaomi',
);

addProduct(
  'Zegarek sportowy GARMIN Forerunner 165\nSzary',
  1039.99,
  'Nowoczesny zegarek sportowy z funkcjami zdrowotnymi.',
  'garmin_forerunner_165.jpg',
  {
    'Rodzaj': 'Zegarek sportowy',
    'Pulsoksymetr': 'Tak',
    'Komunikacja': 'ANT+, Bluetooth',
    'Kompatybilna platforma': 'Android, iOS',
    'Rozmiar wyświetlacza [cal]': '1.2',
    'GPS': 'Tak',
    'Płeć': 'Damska, Męska',
  },
  'smartwatch',
  'garmin',
);

addProduct(
  'Etui na laptopa TECH-PROTECT Neopren 15-16 cali Czarny', // Nazwa produktu
  47.99, // Cena produktu
  'Etui ochronne na laptopa z materiału wodoodpornego, kompatybilne z laptopami 15-16 cali', // Opis produktu
  'etui_tech_protect.jpg', // Ścieżka obrazu produktu
  {
    Typ: 'Etui ochronne',
    'Materiał': 'Neopren',
    'Kompatybilność': 'Laptopy 15-16 cali',
    'Materiał wodoodporny': 'Tak',
    Kolor: 'Czarny'
  }, // Szczegółowy opis w formacie JSON
  'akcesoria', // Kategoria produktu
  'TECH-PROTECT' // Marka produktu
);

addProduct(
  'Kabel USB-C - USB-C SAMSUNG 1.5 m Czarny',
  34.99, // Cena promocyjna
  'Kabel USB-C do USB-C o długości 1.5 m, kompatybilny z urządzeniami Samsung, szybkie ładowanie i przesył danych.',
  'samsung_usb_c_cable.jpg', // Nazwa pliku obrazu
  {
    Typ: 'USB-C - USB-C',
    'Długość [m]': '1.5',
    'Wyświetlacz LCD': 'Nie',
    'Kabel kątowy': 'Nie',
    'Kabel magnetyczny': 'Nie',
    Funkcje: ['Szybkie ładowanie', 'Ładowanie i przesył danych'], // Dodatkowe informacje
  },
  'akcesoria', // Kategoria produktu
  'samsung', // Marka produktu
);

addProduct(
  'Rysik TECH-PROTECT Active Stylus Pen Biały',
  129.99,
  'Uniwersalny rysik z ładowaniem Micro USB. Kompatybilny z urządzeniami iOS i Android.',
  'tech_protect_stylus.jpg',
  {
    Rodzaj: 'Rysik',
    Kompatybilność: 'Uniwersalny',
    'Ładowanie magnetyczne': 'Nie',
    'Sposób ładowania': 'Micro USB',
    Kolor: 'Biały',
  },
  'akcesoria',
  'TECH-PROTECT',
);

addProduct(
  'Etui na iPad TECH-PROTECT Clever Case Pen Czarny',
  99.99,
  'Etui z klapką, dedykowane do iPad (10. generacji), wykonane z tworzywa sztucznego.',
  'tech_protect_ipad_case.jpg',
  {
    Rodzaj: 'Etui z klapką',
    Materiał: 'Tworzywo sztuczne',
    'Marka tabletu': 'Apple',
    'Model tabletu': 'iPad (10. generacji)',
    Kolor: 'Czarny',
  },
  'akcesoria',
  'TECH-PROTECT',
);

addProduct(
  'Etui na Galaxy Tab A9+ Plus 11" TECH-PROTECT SmartCase Czarny',
  59.99,
  'Etui z klapką, dedykowane do Galaxy Tab A9+, wykonane z tworzywa sztucznego.',
  'tech_protect_galaxy_tab_a9_case.jpg',
  {
    Rodzaj: 'Etui z klapką',
    Materiał: 'Tworzywo sztuczne',
    'Marka tabletu': 'Samsung',
    'Model tabletu': 'Galaxy Tab A9+',
    Kolor: 'Czarny',
  },
  'akcesoria',
  'TECH-PROTECT',
);

addProduct(
  'Etui na Xiaomi Redmi Pad SE 11.0 TECH-PROTECT SC Pen Czarny',
  69.99,
  'Etui z klapką dedykowane do Redmi Pad SE 11 cali, wykonane z tworzywa sztucznego.',
  'tech_protect_redmi_pad_se_case.jpg',
  {
    Rodzaj: 'Etui z klapką',
    Materiał: 'Tworzywo sztuczne',
    'Marka tabletu': 'Xiaomi',
    'Model tabletu': 'Redmi Pad SE 11 cali',
    Kolor: 'Czarny',
  },
  'akcesoria',
  'TECH-PROTECT',
);



const addAccessoryRelation = (productId, accessoryId) => {
  const checkQuery = `
    SELECT * FROM product_accessories
    WHERE product_id = ? AND accessory_id = ?
  `;
  const insertQuery = `
    INSERT INTO product_accessories (product_id, accessory_id)
    VALUES (?, ?)
  `;

  db.get(checkQuery, [productId, accessoryId], (err, row) => {
    if (err) {
      console.error(
        `Błąd podczas sprawdzania relacji między produktem ${productId} a akcesorium ${accessoryId}:`,
        err.message
      );
      return;
    }

    if (!row) {
      db.run(insertQuery, [productId, accessoryId], function (err) {
        if (err) {
          console.error(
            `Błąd podczas przypisywania akcesorium ${accessoryId} do produktu ${productId}:`,
            err.message
          );
        } else {
          console.log(
            `Pomyślnie przypisano akcesorium ${accessoryId} do produktu ${productId}.`
          );
        }
      });
    } else {
      console.log(
        `Relacja między produktem ${productId} a akcesorium ${accessoryId} już istnieje.`
      );
    }
  });
};

// Przypisanie akcesorium o ID 163 do produktu o ID 146
addAccessoryRelation(146, 163);
addAccessoryRelation(147, 165);
addAccessoryRelation(146, 157);
addAccessoryRelation(147, 169);
addAccessoryRelation(154, 172);
addAccessoryRelation(149, 171);
addAccessoryRelation(166, 173);
addAccessoryRelation(149, 170);
addAccessoryRelation(166, 170);
addAccessoryRelation(154, 170);

// Przypisujemy etui do wszystkich laptopów
addAccessoryRelation(
  'Laptop APPLE MacBook Air 2024\n13.6" Retina M3 16GB RAM 256GB SSD macOS Północ',
  'Etui na laptopa TECH-PROTECT Neopren 15-16 cali Czarny'
);

addAccessoryRelation(
  'Laptop ASUS VivoBook 15\nA1504ZA-BQ735W 15.6" IPS i5-1235U 16GB RAM 512GB SSD Windows 11 Home',
  'Etui na laptopa TECH-PROTECT Neopren 15-16 cali Czarny'
);

addAccessoryRelation(
  'Laptop ASUS TUF Gaming F15\nFX507VJ-LP075 15.6" IPS 144Hz i7-13620H 16GB RAM 1TB SSD GeForce RTX4070 DLSS 3',
  'Etui na laptopa TECH-PROTECT Neopren 15-16 cali Czarny'
);



const updateProductCategory = (productName, category) => {
  db.run(
    'UPDATE products SET category = ? WHERE name = ?',
    [category, productName],
    function (err) {
      if (err) {
        console.error(
          'Błąd podczas aktualizacji kategorii produktu:',
          err.message,
        )
      } else {
        console.log(`Zaktualizowano kategorię dla produktu: ${productName}`)
      }
    },
  )
}

// Aktualizacja kategorii dla istniejących produktów
updateProductCategory(
  'Smartfon APPLE iPhone 16 Pro 5G 128GB 6.3" 120Hz Tytan czarny',
  'smartphone',
)
updateProductCategory(
  'Smartfon Samsung Galaxy S24 5G 8/128GB 6.2" 120Hz Czarny SM-S921',
  'smartphone',
)
updateProductCategory(
  'Smartfon ASUS ZenFone 10 8/256GB 5G 5.92" 144Hz Czarny 90AI00M1-M0090',
  'smartphone',
)
updateProductCategory(
  'Laptop APPLE MacBook Air 2024 13.6" Retina M3 16GB RAM 256GB SSD macOS Północ',
  'laptop',
)
updateProductCategory(
  'Laptop ASUS VivoBook 15 A1504ZA-BQ735W 15.6" IPS i5-1235U 16GB RAM 512GB SSD Windows 11 Home',
  'laptop',
)
updateProductCategory(
  'Tablet APPLE iPad 10.9" 10 gen. 64 GB Wi-Fi Niebieski',
  'tablet',
)
updateProductCategory(
  'Tablet SAMSUNG Galaxy Tab A9+ 11" 8/128 GB Wi-Fi Szary',
  'tablet',
)
updateProductCategory('Słuchawki douszne APPLE AirPods 4', 'sluchawki', 'Apple')
updateProductCategory(
  'Słuchawki douszne SAMSUNG Buds 3 ANC Wodoodporne Białe',
  'sluchawki',
)
updateProductCategory(
  'Laptop ASUS TUF Gaming F15 FX507VI-LP075 15.6" IPS 144Hz i7-13620H 16GB RAM 1TB SSD GeForce RTX4070 DLSS 3',
  'laptop',
)

// Funkcja do zaktualizowania marki dla produktów
const updateProductBrand = (productName, brand) => {
  db.run(
    'UPDATE products SET brand = ? WHERE name = ?',
    [brand, productName],
    function (err) {
      if (err) {
        console.error('Błąd podczas aktualizacji marki produktu:', err.message)
      } else {
        console.log(`Zaktualizowano markę dla produktu: ${productName}`)
      }
    },
  )
}


// Przypisanie marki do istniejących produktów
updateProductBrand(
  'Smartfon APPLE iPhone 16 Pro 5G 128GB 6.3" 120Hz Tytan czarny',
  'apple',
)
updateProductBrand(
  'Smartfon Samsung Galaxy S24 5G 8/128GB 6.2" 120Hz Czarny SM-S921',
  'samsung',
)
updateProductBrand(
  'Smartfon ASUS ZenFone 10 8/256GB 5G 5.92" 144Hz Czarny 90AI00M1-M0090',
  'asus',
)
updateProductBrand(
  'Laptop APPLE MacBook Air 2024 13.6" Retina M3 16GB RAM 256GB SSD macOS Północ',
  'apple',
)
updateProductBrand(
  'Laptop ASUS VivoBook 15 A1504ZA-BQ735W 15.6" IPS i5-1235U 16GB RAM 512GB SSD Windows 11 Home',
  'asus',
)
updateProductBrand(
  'Tablet APPLE iPad 10.9" 10 gen. 64 GB Wi-Fi Niebieski',
  'apple',
)
updateProductBrand(
  'Tablet SAMSUNG Galaxy Tab A9+ 11" 8/128 GB Wi-Fi Szary',
  'samsung',
)
updateProductBrand('Słuchawki douszne APPLE AirPods 4', 'apple')
updateProductBrand(
  'Słuchawki douszne SAMSUNG Buds 3 ANC Wodoodporne Białe',
  'samsung',
)
updateProductBrand(
  'Laptop ASUS TUF Gaming F15 FX507VI-LP075 15.6" IPS 144Hz i7-13620H 16GB RAM 1TB SSD GeForce RTX4070 DLSS 3',
  'asus',
)




// Funkcja do dodawania zamówienia
const addOrder = (userEmail, totalPrice, cartItems) => {
  db.run(
    'INSERT INTO orders (user_email, total_price) VALUES (?, ?)',
    [userEmail, totalPrice],
    function (err) {
      if (err) {
        console.error('Błąd dodawania zamówienia:', err.message)
        return
      }

      const orderId = this.lastID // ID nowo dodanego zamówienia

      const stmtItems = db.prepare(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
      )

      cartItems.forEach((item) => {
        stmtItems.run(orderId, item.id, item.quantity, item.price)
      })

      stmtItems.finalize()
    },
  )
}

module.exports = db
