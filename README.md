# Opportunity Board

An opportunity search board built with Next.js and Material UI for the OffCampus Frontend Intern Task.

## Running the project

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## A decision I made

I kept all filter state in `pages/index.tsx` rather than inside the individual components. This way the search and category filter always stay in sync — both read from the same source and update together.

## What I'd add with another week

- Connect to a real API using Next.js `getServerSideProps` instead of static mock data
- Add a detail page for each opportunity using dynamic routing 
- Save/bookmark opportunities with 
- Add loading skeletons while data fetches
