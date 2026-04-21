# Cypress + TypeScript - Automation Exercise

## PL

### Opis projektu

Projekt zawiera testy end-to-end napisane w **Cypress** z wykorzystaniem **TypeScript** dla strony:

[https://www.automationexercise.com/](https://www.automationexercise.com/)

Celem projektu jest pokazanie podstawowych praktyk automatyzacji testow UI:

- tworzenia i organizacji scenariuszy testowych,
- pracy z selektorami w osobnych plikach,
- korzystania z wlasnych komend Cypress,
- wykorzystywania TypeScript do typowania danych testowych.

### Zakres testow

Projekt obejmuje scenariusze dla nastepujacych obszarow:

- strona glowna,
- lista produktow,
- wyszukiwanie produktow,
- szczegoly produktu,
- koszyk,
- rejestracja nowego uzytkownika,
- logowanie,
- wylogowanie,
- logowanie niepoprawnymi danymi.

### Zastosowane rozwiazania

- Cypress jako framework do testow E2E,
- TypeScript do typowania danych i komend,
- wlasne komendy `loginUser()` i `registerUser()`,
- selektory przechowywane w osobnych plikach,
- fixture z danymi testowymi,
- uruchamianie testow w trybie headless.

### Struktura projektu

```text
cypress/
  e2e/          -> scenariusze testowe
  fixtures/     -> dane testowe
  selectors/    -> selektory elementow
  support/      -> komendy i konfiguracja Cypress
  types/        -> interfejsy TypeScript
```

### Wymagania

Do uruchomienia projektu potrzebne sa:

- Node.js
- npm

### Instalacja

```bash
npm install
```

### Uruchamianie testow

Uruchomienie Cypress UI:

```bash
npm run cy:open
```

Uruchomienie testow headless:

```bash
npm run cy:run
```

Uruchomienie testow w przegladarce Chrome:

```bash
npm run cy:run:chrome
```

### Uwagi

- Projekt nalezy spakowac bez folderu `node_modules`.
- Adres bazowy aplikacji jest ustawiony w pliku `cypress.config.ts`.

---

## EN

### Project Description

This project contains end-to-end tests written in **Cypress** with **TypeScript** for the website:

[https://www.automationexercise.com/](https://www.automationexercise.com/)

The goal of this project is to demonstrate basic UI test automation practices:

- creating and organizing test scenarios,
- storing selectors in separate files,
- using custom Cypress commands,
- using TypeScript interfaces for test data.

### Test Coverage

The project includes scenarios for the following areas:

- home page,
- product list,
- product search,
- product details,
- cart,
- new user registration,
- login,
- logout,
- invalid login.

### Implemented Solutions

- Cypress as the E2E testing framework,
- TypeScript for typed test data and commands,
- custom commands `loginUser()` and `registerUser()`,
- selectors stored in separate files,
- fixtures with test data,
- headless test execution.

### Project Structure

```text
cypress/
  e2e/          -> test scenarios
  fixtures/     -> test data
  selectors/    -> element selectors
  support/      -> Cypress commands and setup
  types/        -> TypeScript interfaces
```

### Requirements

To run the project you need:

- Node.js
- npm

### Installation

```bash
npm install
```

### Running Tests

Open Cypress UI:

```bash
npm run cy:open
```

Run tests in headless mode:

```bash
npm run cy:run
```

Run tests in Chrome:

```bash
npm run cy:run:chrome
```

### Notes

- The project should be zipped without the `node_modules` folder.
- The application base URL is configured in `cypress.config.ts`.
