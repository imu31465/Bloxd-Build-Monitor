export const id = 220;
export const ids = [220];
export const modules = {
  11322: (kk, ek, Ck) => {
    Ck.d(ek, {
      EmptyBannerSdkAdaptor: () => Tk,
      UnusedBannerSdkAdaptor: () => wk
    });
    var Xk = Ck(2474),
      Sk = Ck(1801);
    class Tk extends Sk.b {
      constructor(kk) {
        super(), this.wrapperDepth = kk, this.name = "emptybanners", this.slots = new WeakMap
      }
      renderBanner(kk) {
        var ek;
        const Ck = document.getElementById(kk.divId);
        if (null === Ck) return void console.warn(`AD ${kk.divId}: no slot for the empty box`);
        this.slots.set(kk, Ck);
        ! function(kk, ek, Ck) {
          let {
            width: Xk,
            height: Sk
          } = ek, Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          const wk = document.createElement("iframe");
          wk.style.cssText = `display:block;width:${Xk}px;height:${Sk}px;border:0`, Ck(wk);
          let ik = document.createElement("div");
          ik.append(wk);
          for (let Gk = 0; Gk < Tk; Gk++) {
            const kk = document.createElement("div");
            kk.append(ik), ik = kk
          }
          kk.replaceChildren(ik)
        }(Ck, null !== (ek = "responsive" === kk.dims ? (0, Xk.m)(kk.width, kk.height) : null) && void 0 !== ek ? ek : kk, (kk => {
          kk.title = "Empty ad place", kk.tabIndex = -1, kk.style.pointerEvents = "none", kk.style.background = "rgba(128, 128, 128, 0.35)"
        }), this.wrapperDepth)
      }
      clearBanner(kk) {
        var ek;
        null === (ek = this.slots.get(kk)) || void 0 === ek || ek.replaceChildren()
      }
    }
    class wk extends Sk.b {
      canShowBloxdAd() {
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);