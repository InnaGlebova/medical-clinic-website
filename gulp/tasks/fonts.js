import fonter from 'gulp-fonter'
import ttf2woff2 from 'gulp-ttf2woff2'
import flatten from 'gulp-flatten'
import gulp from 'gulp';

export function otfConvert(){
  return app.gulp.src(`${app.srcFolder}/assets/fonts/**/*.otf`, {encoding: false})
  .pipe(fonter({
    formats: ['woff','ttf']
  }))
  .pipe(app.gulp.dest(app.path.src.fonts))
}

// Конвертация TTF в WOFF
export function ttfToWoff(){
  return app.gulp.src(`${app.srcFolder}/assets/fonts/**/*.ttf`, {encoding: false})
  .pipe(fonter({
    formats: ['woff']
  }))
  .pipe(app.gulp.dest(app.path.src.fonts));
}

// Конвертация TTF в WOFF2
export function ttfToWoff2(){
  return app.gulp.src(`${app.srcFolder}/assets/fonts/**/*.ttf`, {encoding: false})
  .pipe(ttf2woff2())
  .pipe(app.gulp.dest(app.path.src.fonts));
}

// Объединенная задача
export const ttfConvert = gulp.parallel(ttfToWoff, ttfToWoff2);

export function exportFonts(){
  return app.gulp.src(`${app.srcFolder}/assets/fonts/**/*.{woff,woff2}`, {encoding: false})
  .pipe(flatten())
  .pipe(app.gulp.dest(app.path.dist.fonts))
}
