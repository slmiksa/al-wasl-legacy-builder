# Al Wasl Legacy Builder

أنا لدي شركة ولدي موقع على سكربت ورد بريس
أريد منك صناعة سكربت أفضل من ورد بريس وضع فيه كامل هوية موقعي الحالي بالمحتوى والصفحات وكل شي  حتى الخريطة اللي في الموقع ضعها 

أريد السكربت بأحدث التقنيات وسريع وأهم شي يكون نفس محتوى الحالي 100% لاتفوت شي

موقعي الحالي:
https://alwaslsaudi.com

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2a61fafe-4dbe-4f31-bfa4-cc641e0a60f3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

### Images

Photos live in `public/media`. After adding or replacing one, run `npm run images` to regenerate the responsive WebP copies in `public/media/w` and the size list in `src/data/images.ts`, then commit both. Render them with `<Img>` from `src/components/site/Img.tsx`.

The same command cuts every framed photo to one shape in `public/media/crop`: people 4:5 with heads at one size, scenes 4:3, client logos 2:1. Render those with `<Portrait>`, `<Scene>` or `<Cut>`. A new portrait needs its head position added to `heads` in `scripts/crop-images.mjs`; a scene that crops badly can get its own cut in `scenes`.
