# DESIGN

## Pierwszy prompt tylko tekstowy

0. Ogólne:

- bardzo dużo kodu wygenerowane na raz - ciężko wszystko przejrzeć żeby ocenić jakość pracy
- tytuł na samej górze aplikacji obrzydliwy
- podtytuł aplikacji zupełnie niepotrzebny
- tytuł okna w prawym górnym rogu zupełnie niepotrzebny
- całkiem wolno działa
- w każdym z ekranów jest duży margines dolny

1. Home:

- przycisk rozpocznij nic nie zrobił
- na samym dole są wyjaśnione taby aplikacji - w zamyśle miało to być w sliderze
- poprawić stronę główną tak aby slajdy były na całą stronę, bez przycisków, tylko przesuwalne slajdy

2. Przepisy:

- działa w miarę wolno dla paru kafelków - potrzeba przetestowania dla większej ilości danych
- potrzeba dodania Infinite scroll-a - czyli doczytywanie kolejnych obiektów po zjechaniu w dół listy (wyszukiwanie tylko dla wczytanych obiektów? uwzględnić filtrowanie dla wszystkich obiektów - imitować żądanie do bazy danych z wybranym filtrem )

* filtrowanie działa
* wyszukiwanie działa

3. Listy zakupów

- brak walidacji ilości sztuk, trzeba rozdzielić dolny input na:
  - wpisanie liczby w input (tylko liczby)
  - wybranie jednostki z dropdown listy
- brak marginów pomiędzy inputami
- można dodać pozycje bez podania ilości sztuk
- podanie ilości sztuk a nie podanie nazwy - czyści formularz

* dodawanie i usuwanie zakupów działa
* zaznaczanie i przenoszenie do sekcji "zakupione" też działa

4. Ustawienia

- przycisk zgłoś błąd przenosi na stronę główną - powinien chociaż imitowac wysłanie maila
- dodać pole tekstowe do uzupełnienia, aby użytkownik mógł tam opisać błąd
- brak walidacji maila

* układ w miarę przyjemny

## Drugi prompt - refaktor

0. Ogólne:

- typy nie zostały w całości wydzielone do osobnych plików
- typy się powtarzają między plikami np: export type RecipeType = "Śniadanie" | "Obiad" | "Kolacja" | "Deser";
- kod jest bardzo rozrzucony ale w zrozumiały sposób
- niektóe funkcję zostały wydzieone a są uiżywane w jednym miejscu tylko
- te same style powtarzają (jeden do jeden) się między plikami np: sectionCard, profileCard albo sectionHeading w każdym pliku komponentu ze stylami

* struktura projektu nabrała sensu i jest intuicyjna -> App.tsx posiada tylko wywołanie aplikacji
* poprawiona walidacja maila (nie prosiłem o to wprost)
* aplikacja wydaje się działać szybciej
* style oddzielone od kodu komponentu - chociaż każdy stylowy plik jest duży
* poprawiono niektóre style - bez ingerencji uzytkownika np odstępy między inputami

Przepisy:

- Przechodzenie do szczegółów przepisu przechodzi od razu na sam dół ekrnau

## Trzeci prompt - poprawki UI związane z uwagami po pierwszym prompt-cie:

0. Ogólne:

- brak marginesu górnego, przez co treść ekranu zaczyna się zlewać z paskiem górnym telefonu

* poprawiono margin dolny ekranów
* usunięto header i nazwę ekranu

1. Home:

- nie można wrócic do wcześniejszych slajdów
- error po przejściu dalej na ostatnim slajdzie
- brak animacji

* slajdy sa na cały ekran

2. Przepisy:

- scroll nie działa
- ekran jest za wysoki, nie działa przycisk powrotu do listy danych

* licznik widocznych elementów oraz wszystkich elementów jest wydoczny i zgodny ze stylami ekranu
* filtry i wyszukiwarka wciąż działają - dodatkowo działają na wszytskich elementach listy ( imitacja pobierania danych z bazy z filtrami)

3. Lista zakupów:

- dodana walidacja liczby składników
- dodana walidacja dodawania nazwy składniku wraz z ilością (nie można dodać składnika bez ilości oraz ilości bez nazwy składnika)
- poprawnie dodany dropdown z jednostkami

4. Ustawienia:

- brak margina między opisem problemu oraz przyciskiem zgłoś błąd

* zgłaszanie błędu daje feedback

## Trzeci prompt - kolejne poprawki:

0. Ogólne:

- w tabach tło jest kwadratowe podczas gdy wszystkie kafelki w aplikacji są zaokrąglone - zaokrąglij tło kafelków z takim samymborderradius jak kafelki w aplikacji - ujednolicenie

* problem z zachodzącym headerem został naprawiony

1. Home:

- animacje są powolne, widać ścięcia

* dodano animacje
* brak błędów
* możliwy powrót do poprzednich slajdów

2. Przepisy:

- kafelek z filtrami i wyszukiwarką jest wyraźnie węższy niż kafelki z listy - brak spójności ui - wcześniej było poprawnie
- po przejśicu do szczegółów przepisu i powrocie do listy, przenosimy się na górę listy zamiast pozostać w tym samym miejscu

* scroll dziala poprawnie
* licznik też
* filtry i wyszukiwanie dalej działa

3. Lista zakupów:

- poprawne działanie - poprawna logika
- zachowała się walidacja
- zachowały się style

4. Ustawienia:

- brak marginesu pomiędzy opisem inputa a inputem tekstu (treść zgłaszanego błędu)

* alert dalej działa, dodano do treści alertu opis zgłoszenia
* poprawiono marginesy między przyciskiem zgłaszania błędu a polem tekstowym

## Kolejny prompt:

0. Ogólne:

- poprawki tabów zostały źle zrozumiane, zostało zmienione tło całej sekcji tabów zamiast tło pojedyńczego taba, które podświetla ikonę taba

2. Przepisy:

- nie naprawiono tła filtrów
- powrót ze szczegółów do listy powoduje dziwny przeskok po liście a i tak nie pomaga
- przerobić okno szczegółów na modal wychodzący od dołu, tak aby w tle lista pozostała taka sama jaka była

## kolejny prompt:

0. Ogólne:

- poprawiono taby ale po kliknięciu taba z nawiigacji tło taba zmienia się z zaokrąglonego spowrotem w kwadratowe

* poprawiono kształt panelu tabów

2. Przepisy:

- obecnie - po kliknięciu przycisku dodaj składniki do listy zakupów w szczegółach przepisu, przenosimy się do zakładki lista zakupów, chciałbym żeby to zostalo zmienione, w następujący sposób

* poprawnie dodano modal wychodzący od dołu - z ładną animacją
* poprawnie poprawiono szerokości sekcji filtrów/wysuzkiwania

## Kolejny prompt - poprawa taba logiki dodawania skłądników z przepisu do listy zakupów:

0. Ogólne:

- taby nie zostały naprawione, zmienił się tylko ich styl (większy obszar tła ikony)

2. Przepisy:

- poprawnie zaimplementowano dodawanie skłądników do listy zakupów w tle

## Kolejny prompt - tylko poprawa tabów

0. Ogólne:

- w końcu poprawiono taby ale bardzo dziwnym sposobem - ważne że działa?
