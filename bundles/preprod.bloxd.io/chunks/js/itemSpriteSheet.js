export const id = 52;
export const ids = [52];
export const modules = {
  66126: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      MADE_ON_ASK_PER_FRAME: () => Tk,
      PacedItemSprites: () => wk,
      SLICE_MS: () => Sk
    });
    var Xk = Ck(931);
    const Sk = 4,
      Tk = 8;
    class wk {
      constructor(kk) {
        this.sheet = kk, this.cancelIdle = null, this.madeThisFrame = 0
      }
      url(kk) {
        const ek = this.sheet.made(kk);
        if (null !== ek || this.madeThisFrame >= Tk) return ek;
        const Ck = this.sheet.make(kk);
        return null !== Ck && (0 === this.madeThisFrame && requestAnimationFrame((() => {
          this.madeThisFrame = 0
        })), this.madeThisFrame++), Ck
      }
      resume() {
        this.cancelIdle ??= (0, Xk.h)((kk => {
          this.cancelIdle = null;
          const ek = !0 === kk.didTimeout ? Sk : Math.min(Sk, kk.timeRemaining()),
            Ck = performance.now();
          let Xk;
          do {
            Xk = this.sheet.makeNext()
          } while (Xk && performance.now() - Ck < ek);
          Xk && this.resume()
        }), {
          timeoutMs: 500
        })
      }
      pause() {
        var kk;
        null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null
      }
    }
  },
  66123: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      readItemSpriteSheet: () => Gk
    });
    const Xk = [137, 80, 78, 71, 13, 10, 26, 10],
      Sk = Uint32Array.from({
        length: 256
      }, ((kk, ek) => {
        let Ck = ek;
        for (let Xk = 0; Xk < 8; Xk++) Ck = 1 & Ck ? 3988292384 ^ Ck >>> 1 : Ck >>> 1;
        return Ck
      }));

    function Tk(kk) {
      return [kk >>> 24, kk >>> 16 & 255, kk >>> 8 & 255, 255 & kk]
    }

    function wk(kk, ek, Ck) {
      kk.push(...Tk(Ck.length));
      const Xk = kk.length;
      for (let Sk = 0; Sk < ek.length; Sk++) kk.push(ek.charCodeAt(Sk));
      for (const Sk of Ck) kk.push(Sk);
      let wk = 4294967295;
      for (let Tk = Xk; Tk < kk.length; Tk++) wk = Sk[255 & (wk ^ kk[Tk])] ^ wk >>> 8;
      kk.push(...Tk((4294967295 ^ wk) >>> 0))
    }

    function ik(kk, ek) {
      let {
        width: Ck,
        height: Sk,
        colours: ik,
        srgb: Gk,
        paletteAt: Vk,
        pixelsAt: Yk
      } = ek;
      const dk = [...Xk];
      wk(dk, "IHDR", [...Tk(Ck), ...Tk(Sk), 8, 3, 0, 0, 0]), Gk && wk(dk, "sRGB", [0]);
      const uk = [],
        Kk = [];
      for (let Xk = Vk; Xk < Vk + 4 * ik; Xk += 4) uk.push(kk[Xk], kk[Xk + 1], kk[Xk + 2]), 255 !== kk[Xk + 3] && Kk.push(kk[Xk + 3]);
      wk(dk, "PLTE", uk), Kk.length > 0 && wk(dk, "tRNS", Kk);
      const Qk = [];
      for (let Xk = 0; Xk < Sk; Xk++) {
        Qk.push(0);
        for (let ek = 0; ek < Ck; ek++) Qk.push(kk[Yk + Xk * Ck + ek])
      }
      return wk(dk, "IDAT", function(kk) {
        let ek = 1,
          Ck = 0;
        for (const Sk of kk) ek = (ek + Sk) % 65521, Ck = (Ck + ek) % 65521;
        const {
          length: Xk
        } = kk;
        return [120, 1, 1, 255 & Xk, Xk >>> 8, 255 & ~Xk, ~Xk >>> 8 & 255, ...kk, ...Tk((Ck << 16 | ek) >>> 0)]
      }(Qk)), wk(dk, "IEND", []), dk
    }

    function Gk(kk) {
      const ek = 4 + new DataView(kk.buffer, kk.byteOffset).getUint32(0, !0),
        Ck = (new TextDecoder).decode(kk.subarray(4, ek)).split("\n"),
        Xk = new Map;
      let Sk = ek + 4 * Ck.length;
      for (const [ik, dk] of Ck.entries()) {
        const [Ck, Tk, wk, Gk] = kk.subarray(ek + 4 * ik);
        Xk.set(dk, {
          width: Ck,
          height: Tk,
          colours: wk + 1,
          srgb: 1 === Gk,
          paletteAt: Sk,
          pixelsAt: 0
        }), Sk += 4 * (wk + 1)
      }
      let Tk = Sk;
      for (const ik of Xk.values()) ik.pixelsAt = Tk, Tk += ik.width * ik.height;
      if (Tk !== kk.length) throw new Error(`the sheet's sprites end at ${Tk} of its ${kk.length} bytes`);
      const wk = new Map;
      let Gk = kk;
      const Vk = kk => {
          const ek = Xk.get(kk);
          var Ck;
          if (void 0 === ek || null === Gk) return null !== (Ck = wk.get(kk)) && void 0 !== Ck ? Ck : null;
          const Sk = `data:image/png;base64,${btoa(String.fromCharCode(...ik(Gk,ek)))}`;
          return wk.set(kk, Sk), Xk.delete(kk), 0 === Xk.size && (Gk = null), Sk
        },
        Yk = Xk.keys();
      return {
        made: kk => {
          var ek;
          return null !== (ek = wk.get(kk)) && void 0 !== ek ? ek : null
        },
        make: Vk,
        makeNext: () => {
          const kk = Yk.next();
          return !0 !== kk.done && Vk(kk.value), Xk.size > 0
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);