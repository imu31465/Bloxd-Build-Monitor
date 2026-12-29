export const id = 47;
export const ids = [47];
export const modules = {
  8472: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Vk,
      h: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(26),
      Tk = Ck(7056),
      wk = Ck(7059);

    function ik(kk, ek, Ck) {
      (0, Xk.useLayoutEffect)((() => {
        const Xk = document.documentElement.classList;
        return kk && (Xk.add("TouchHotbar"), Xk.toggle("TouchHotbarKeysAbove", "above" === ek), Xk.toggle("TouchHotbarBagOnly", "bagOnly" === ek), Xk.toggle("TouchHotbarHasBag", Ck)), (0, Tk.g)(), Sk.k.Xd(wk.b), () => {
          Xk.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Tk.g)(), (0, wk.r)()
        }
      }), [kk, ek, Ck])
    }

    function Gk(kk) {
      const ek = kk.documentElement.classList;
      return ek.contains("TouchHotbar") ? ek.contains("TouchHotbarKeysAbove") ? "above" : ek.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Vk(kk, ek, Ck) {
      (0, Xk.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", ek), Sk.k.Xd(wk.b), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [ek]), (0, Xk.useLayoutEffect)((() => {
        const ek = kk.current.closest(".BottomMiddleElements");
        return ek.classList.toggle("TouchInventoryOpen", Ck), () => {
          ek.classList.remove("TouchInventoryOpen")
        }
      }), [kk, Ck])
    }
  },
  8406: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      MAX_LINES: () => Yk,
      TICK_MS: () => Vk,
      startHudPlaceDebug: () => Qk
    });
    var Xk = Ck(21),
      Sk = Ck(4924),
      Tk = Ck(8414),
      wk = Ck(8467),
      ik = Ck(8472),
      Gk = Ck(2417);
    const Vk = 500,
      Yk = 200,
      dk = 3;

    function uk(kk) {
      const ek = kk.createElement("div");
      ek.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", kk.body.appendChild(ek);
      const Ck = ek.getBoundingClientRect().width;
      return ek.remove(), Ck
    }

    function Kk(kk) {
      const ek = kk.defaultView;
      if (null === ek) return null;
      const Ck = Xk.b.get("deathScreenShown"),
        Gk = (0, ik.h)(kk),
        Vk = function(kk, ek) {
          const Ck = new Map;
          for (const Sk of kk.querySelectorAll(`${Tk.e}, .TouchInventoryKey`)) {
            const {
              left: kk,
              top: Tk,
              width: wk,
              height: ik
            } = Sk.getBoundingClientRect(), Gk = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(Sk.className);
            var Xk;
            wk > 0 && null !== Gk && "hidden" !== ek.getComputedStyle(Sk).visibility && Ck.set(null !== (Xk = Gk[1]) && void 0 !== Xk ? Xk : Gk[2], [Math.round(kk + wk / 2), Math.round(Tk + ik / 2), Math.round(wk)])
          }
          return Ck
        }(kk, ek);
      if (Ck ? null === Gk && 0 === Vk.size : 0 === Vk.size || null !== kk.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: Yk,
        innerHeight: dk
      } = ek;
      return {
        inputs: `win=${Yk}x${dk} notch=${(0,Sk.S)(Xk.b.get("notchSize"),Yk,dk).map((kk=>Math.round(kk))).join(",")} place=${null!==Gk&&void 0!==Gk?Gk:"none"} fits=${(0,wk.g)(kk)} spare=${(0,wk.f)(kk,wk.c).toFixed(1)} unit=${uk(kk).toFixed(1)} dead=${Ck?"yes":"no"}`,
        keys: Vk
      }
    }

    function Qk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        ek = null;
      const Ck = new Map;
      let Xk = 0;
      const Sk = setInterval((() => {
        const Tk = Kk(kk);
        if (null === Tk) return;
        const wk = [...Tk.keys],
          ik = wk.some((kk => {
            let [ek, Xk] = kk;
            return function(kk, ek) {
              return void 0 === kk || ek.some(((ek, Ck) => Math.abs(ek - kk[Ck]) >= dk))
            }(Ck.get(ek), Xk)
          }));
        if (Tk.inputs === ek && !ik) return;
        ek = Tk.inputs;
        for (const [kk, ek] of wk) Ck.set(kk, ek);
        const Vk = wk.map((kk => {
          let [ek, Ck] = kk;
          return `${ek}:${Ck.join(",")}`
        }));
        Xk++, (0, Gk.i)("hudplace", `${Tk.inputs} keys=${Vk.join(" ")||"none"}${Xk===Yk?" (last line this page)":""}`), Xk === Yk && clearInterval(Sk)
      }), Vk);
      return () => {
        clearInterval(Sk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);