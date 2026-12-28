export const S = [0.0];
const WD = [["feliz", 0.24], ["navidad", 0.54], ["te", 1.3], ["dice", 1.46], ["y", 2.22], ["te", 2.26], ["da", 2.36], ["un", 2.48], ["beso", 2.62], ["en", 2.88], ["la", 2.96], ["mejilla", 3.04], ["con", 3.96], ["los", 4.1], ["guantes", 4.24], ["puestos", 4.5], ["te", 5.04], ["coge", 5.46], ["la", 5.7], ["cara", 5.82], ["con", 6.04], ["las", 6.22], ["dos", 6.42], ["manos", 6.58], ["por", 6.88], ["primera", 7.62], ["vez", 7.94], ["las", 8.28], ["tiene", 8.82], ["calentitas", 9.1]];
export const FR = [0.24];
export const wt = (w, t0 = 0) => { for (const [a, s] of WD) if (s >= t0 && a === w) return s; return t0; };
