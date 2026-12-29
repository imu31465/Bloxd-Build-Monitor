export const id = 55;
export const ids = [55];
export const modules = {
  8355: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      HOTBAR_SELECTOR: () => pk,
      POINTER_MARGIN_PX: () => Rk,
      RECHECK_MS: () => Uk,
      iframeHost: () => fk,
      isNear: () => Mk,
      leaveCoverLine: () => qk,
      overlaps: () => rk,
      resetLeaveCoverDebugForTest: () => zk,
      startLeaveCoverDebug: () => Dk,
      startLeaveCoverProbe: () => hk,
      whereIs: () => ak
    });
    var Xk = Ck(8358),
      Sk = Ck(2417),
      Tk = Ck(8367),
      wk = Ck(2458);
    const ik = 80;

    function Gk(kk) {
      const ek = kk.trim().replace(/[\s=]+/g, ".").slice(0, ik);
      return "" === ek ? "-" : ek
    }

    function Vk(kk) {
      const ek = Number.parseFloat(kk.opacity);
      return Number.isNaN(ek) ? 1 : ek
    }

    function Yk(kk, ek) {
      return String(Number(kk.toFixed(ek)))
    }
    const dk = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function uk(kk, ek) {
      const Ck = ek.getComputedStyle(kk);
      let Xk = Vk(Ck);
      for (let Sk = kk.parentElement; null !== Sk; Sk = Sk.parentElement) Xk *= Vk(ek.getComputedStyle(Sk));
      return {
        opacity: `${Gk(Ck.opacity)}/${Yk(Xk,2)}`,
        visibility: Gk(Ck.visibility),
        display: Gk(Ck.display)
      }
    }

    function Kk(kk) {
      const ek = kk.getBoundingClientRect();
      return `${Math.round(ek.width)}x${Math.round(ek.height)}`
    }

    function Qk() {
      if ((0, wk.g)()) return "showing";
      const kk = (0, wk.e)();
      return null === kk ? "-" : Pk(kk.endedAt)
    }

    function Jk() {
      const kk = (0, wk.t)();
      return null === kk ? "-" : Yk(kk / 1e3, 1)
    }

    function Pk(kk) {
      return Yk(Math.max(0, performance.now() - kk) / 1e3, 1)
    }

    function xk() {
      const {
        waiting: kk,
        newest: ek
      } = (0, Tk.e)();
      if (kk) return "waiting";
      if (null === ek || null === ek.opened) return "-";
      const Ck = `${ek.opened.why}.${Pk(ek.opened.at)}`;
      return null === ek.shown ? Ck : `${Ck}>${ek.shown.why}.${Pk(ek.shown.at)}`
    }
    const ck = 3;

    function Ak() {
      const kk = (0, Tk.i)();
      if (null === kk) return "-";
      if (0 === kk.length) return "none";
      const ek = kk.slice(0, ck).map((kk => `${kk.width}x${kk.height}.${kk.state}.${Yk(kk.playedS,1)}`)),
        Ck = kk.length - ek.length;
      return ek.join("+") + (Ck > 0 ? `+${Ck}more` : "")
    }

    function yk(kk) {
      const ek = kk.getElementById(Tk.g),
        Ck = kk.defaultView;
      if (null === ek || null === Ck) return "-";
      const Xk = uk(ek, Ck),
        Sk = Gk(Ck.getComputedStyle(ek).pointerEvents || "auto"),
        wk = ek.hasAttribute(Tk.k) ? ".waiting" : "";
      return `${Kk(ek)}.${Xk.display}.${Xk.visibility}.${Xk.opacity}.${Sk}${wk}`
    }
    const Uk = 2e3,
      Rk = 32,
      lk = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      pk = ".HotBarContainer",
      nk = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function fk(kk, ek) {
      const Ck = kk.getAttribute("src");
      if (null === Ck || "" === Ck.trim()) return "none";
      try {
        const kk = new URL(Ck, ek);
        return "http:" === kk.protocol || "https:" === kk.protocol ? kk.hostname : kk.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Zk(kk) {
      const ek = kk.closest(`#${Tk.g}`);
      return null === ek ? "no" : ek === kk ? "self" : "inside"
    }

    function ak(kk, ek) {
      return null !== kk.closest(lk) ? "banner" : null !== ek && ek.contains(kk) ? "app" : "body"
    }

    function qk(kk, ek, Ck, Xk, Sk) {
      var Tk, wk, ik;
      if (null === kk || function(kk, ek, Ck) {
          return kk === ek || ek.contains(kk) || "hotbar" === Ck && null !== kk.closest(nk)
        }(kk, ek, Sk)) return null;
      const Vk = kk.ownerDocument.defaultView,
        Yk = null === Vk || void 0 === Vk ? void 0 : Vk.getComputedStyle(kk),
        Pk = null === Vk ? dk : uk(kk, Vk),
        ck = "IFRAME" === kk.tagName ? kk : kk.contains(ek) ? null : kk.querySelector("iframe"),
        Uk = null === ck || null === Vk ? dk : uk(ck, Vk);
      var Rk;
      return `${Sk} covered ${[["trigger",Xk],["where",ak(kk,Ck)],["tag",kk.tagName.toLowerCase()],["id",Gk(kk.id)],["class",Gk(null!==(Tk=kk.getAttribute("class"))&&void 0!==Tk?Tk:"")],["z",Gk(null!==(wk=null===Yk||void 0===Yk?void 0:Yk.zIndex)&&void 0!==wk?wk:"")],["position",Gk(null!==(ik=null===Yk||void 0===Yk?void 0:Yk.position)&&void 0!==ik?ik:"")],["size",Kk(kk)],["iframe",null===ck?"-":Gk(fk(ck,kk.ownerDocument.baseURI))],["preroll",Zk(kk)],["opacity",Pk.opacity],["visibility",Pk.visibility],["display",Pk.display],["frameSize",null===ck?"-":Kk(ck)],["frameOpacity",Uk.opacity],["frameVisibility",Uk.visibility],["frameDisplay",Uk.display],...(Rk=kk.ownerDocument,[["adEndedAgo",Qk()],["adRequestedAgo",Jk()],["gate",xk()],["adVideo",Ak()],["prerollLayer",yk(Rk)]])].map((kk=>{let[ek,Ck]=kk;return`${ek}=${Ck}`})).join(" ")}`
    }

    function bk(kk) {
      const ek = kk.getBoundingClientRect();
      return 0 === ek.width || 0 === ek.height ? null : {
        x: ek.left + ek.width / 2,
        y: ek.top + ek.height / 2
      }
    }

    function rk(kk, ek) {
      const Ck = kk.getBoundingClientRect(),
        Xk = ek.getBoundingClientRect();
      return Math.max(Ck.left, Xk.left) < Math.min(Ck.right, Xk.right) && Math.max(Ck.top, Xk.top) < Math.min(Ck.bottom, Xk.bottom)
    }

    function Mk(kk, ek, Ck, Xk) {
      const Sk = kk.getBoundingClientRect();
      return ek >= Sk.left - Xk && ek <= Sk.right + Xk && Ck >= Sk.top - Xk && Ck <= Sk.bottom + Xk
    }

    function jk(kk) {
      (0, Sk.i)("leavecover", kk)
    }
    const Lk = new Set;

    function zk() {
      Lk.clear()
    }

    function hk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jk;
      const Xk = kk.ownerDocument,
        Sk = Xk.defaultView;
      if (null === Sk) return () => {};
      const Tk = (kk, ek, Sk, Tk) => {
          if (null === kk) return;
          const wk = Xk.getElementById("root"),
            ik = `${Tk}.${ak(kk,wk)}`,
            Gk = qk(kk, ek, wk, Sk, Tk);
          null === Gk || Lk.has(ik) || (Lk.add(ik), Ck(Gk))
        },
        wk = Ck => {
          const Sk = kk.isConnected ? bk(kk) : null;
          null !== Sk && Tk(Xk.elementFromPoint(Sk.x, Sk.y), kk, Ck, ek)
        };
      let ik = null;
      const Gk = kk => {
          ik = {
            x: kk.clientX,
            y: kk.clientY
          }
        },
        Vk = "inventory" === ek || "chest" === ek,
        Yk = (kk, ek, Ck) => {
          const Xk = bk(ek),
            Sk = null !== Xk && Mk(kk, Xk.x, Xk.y, 0),
            wk = ik,
            Gk = null !== wk && Mk(ek, wk.x, wk.y, Rk);
          rk(kk, ek) && (Sk || Gk) && Tk(kk, ek, "blurIframe", Ck)
        };
      let dk = null;
      const uk = () => {
          dk = setTimeout((() => {
            dk = null;
            const Ck = Xk.activeElement;
            if ("IFRAME" !== (null === Ck || void 0 === Ck ? void 0 : Ck.tagName) || !kk.isConnected) return;
            Yk(Ck, kk, ek);
            const Sk = Vk ? Xk.querySelector(pk) : null;
            null !== Sk && Yk(Ck, Sk, "hotbar")
          }), 0)
        },
        Kk = Sk.requestAnimationFrame((() => {
          wk("open")
        })),
        Qk = setTimeout((() => {
          wk("recheck")
        }), Uk),
        Jk = Vk ? kk => {
          Gk(kk);
          const ek = Xk.querySelector(pk);
          null !== ek && Mk(ek, kk.clientX, kk.clientY, 0) && Tk(Xk.elementFromPoint(kk.clientX, kk.clientY), ek, "pointerup" === kk.type ? "pointerup" : "pointerdown", "hotbar")
        } : Gk;
      return Sk.addEventListener("pointermove", Gk, {
        capture: !0,
        passive: !0
      }), Sk.addEventListener("pointerdown", Jk, {
        capture: !0,
        passive: !0
      }), Sk.addEventListener("pointerup", Jk, {
        capture: !0,
        passive: !0
      }), Sk.addEventListener("blur", uk), () => {
        Sk.cancelAnimationFrame(Kk), clearTimeout(Qk), null !== dk && clearTimeout(dk), Sk.removeEventListener("pointermove", Gk, {
          capture: !0
        }), Sk.removeEventListener("pointerdown", Jk, {
          capture: !0
        }), Sk.removeEventListener("pointerup", Jk, {
          capture: !0
        }), Sk.removeEventListener("blur", uk)
      }
    }

    function Dk() {
      (0, Xk.c)(((kk, ek) => hk(kk, ek)))
    }
  },
  8358: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      c: () => Sk
    });
    let Xk = null;

    function Sk(kk) {
      Xk = kk
    }

    function Tk() {
      return Xk
    }
  },
  8367: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Ak,
      e: () => dk,
      g: () => Sk,
      i: () => uk,
      k: () => Tk,
      l: () => Pk
    });
    var Xk = Ck(8370);
    const Sk = "preroll",
      Tk = "data-preroll-waiting",
      wk = 1e4,
      ik = /click the play icon/i,
      Gk = 200;
    let Vk = 0,
      Yk = null;

    function dk() {
      return {
        waiting: Vk > 0,
        newest: Yk
      }
    }

    function uk() {
      const kk = document.getElementById(Sk);
      return null === kk ? null : Kk(kk).filter(Qk).map((kk => ({
        width: kk.clientWidth,
        height: kk.clientHeight,
        state: kk.ended ? "ended" : Jk(kk) ? "playing" : "paused",
        playedS: kk.currentTime
      })))
    }

    function Kk(kk) {
      const ek = [...kk.querySelectorAll("video")];
      for (const Ck of kk.querySelectorAll("iframe")) {
        let kk = null;
        try {
          kk = Ck.contentDocument
        } catch {}
        null !== kk && ek.push(...Kk(kk))
      }
      return ek
    }

    function Qk(kk) {
      return kk.clientWidth > 1 && kk.clientHeight > 1
    }

    function Jk(kk) {
      return !kk.paused && kk.currentTime > 0
    }
    const Pk = 6e4,
      xk = 1e3,
      ck = 5e3;

    function Ak(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pk;
      const dk = document.getElementById(Sk);
      if (null === dk) return kk(!0), () => {};
      const uk = {
        opened: null,
        shown: null
      };
      Yk = uk;
      let Ak = !1;
      const yk = kk => {
        Ak || (Ak = !0, uk.opened = {
          why: kk,
          at: performance.now()
        }, clearTimeout(sk), Vk--, 0 === Vk && dk.removeAttribute(Tk))
      };
      let Uk = !1;
      const Rk = ek => {
          if (Uk) return;
          Uk = !0, clearInterval(Mk), clearTimeout(Ik), rk.disconnect(), nk.clear();
          for (const kk of zk) kk.removeEventListener("resize", Lk);
          window.removeEventListener("orientationchange", Lk), ak.abort();
          const Ck = Ak;
          yk(ek), "ended" !== ek && (Ck && (uk.shown = {
            why: ek,
            at: performance.now()
          }), kk(!0))
        },
        lk = new WeakSet,
        pk = new WeakSet,
        nk = new Set,
        fk = kk => {
          rk.observe(kk, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Zk = new WeakSet,
        ak = new AbortController,
        qk = kk => {
          if (Uk) return;
          Zk.has(kk) || (Zk.add(kk), kk.addEventListener("load", (() => {
            qk(kk)
          }), {
            signal: ak.signal
          }));
          let ek = null;
          try {
            ek = kk.contentDocument
          } catch {}
          if (null !== ek && !nk.has(ek)) {
            nk.add(ek), fk(ek);
            for (const kk of ek.querySelectorAll("iframe")) qk(kk)
          }
        },
        bk = kk => {
          let ek = !1;
          for (const Sk of kk) {
            var Ck;
            "characterData" === Sk.type && ik.test(null !== (Ck = Sk.target.textContent) && void 0 !== Ck ? Ck : "") && (ek = !0), "attributes" === Sk.type && (null === Sk.oldValue || Sk.target.hasAttribute("autoplay") || lk.add(Sk.target));
            for (const kk of Sk.addedNodes) {
              var Xk;
              if (ik.test(null !== (Xk = kk.textContent) && void 0 !== Xk ? Xk : "") && (ek = !0), "IFRAME" === kk.nodeName) qk(kk);
              else if (kk.nodeType === Node.ELEMENT_NODE)
                for (const ek of kk.querySelectorAll("iframe")) qk(ek)
            }
          }
          ek && Rk("clickToPlay")
        },
        rk = new MutationObserver(bk);
      fk(dk);
      for (const Xk of dk.querySelectorAll("iframe")) qk(Xk);
      Vk++, dk.setAttribute(Tk, "");
      const Mk = setInterval((() => {
        if (bk(rk.takeRecords()), !Uk) {
          for (const kk of dk.querySelectorAll("iframe")) qk(kk);
          if ((0, Xk.d)(dk)) Rk("frame");
          else
            for (const kk of Kk(dk))
              if (kk.autoplay ? pk.add(kk) : pk.has(kk) && lk.add(kk), Qk(kk) && (Jk(kk) || lk.has(kk) && !kk.autoplay)) return void Rk("video")
        }
      }), Gk);
      let jk = -1 / 0;
      const Lk = () => {
          jk = Date.now()
        },
        zk = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Xk of zk) Xk.addEventListener("resize", Lk);
      window.addEventListener("orientationchange", Lk);
      const hk = Date.now(),
        Dk = hk + ek + ck,
        Ek = () => {
          const ek = jk + xk - Date.now();
          ek > 0 && Date.now() < Dk ? sk = setTimeout(Ek, Math.min(ek, Dk - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-hk)/1e3}s, letting it take clicks`), yk("bound"), kk(!1))
        };
      let sk = setTimeout(Ek, ek);
      const Ik = setTimeout((() => {
        Rk("ended")
      }), Math.max(ek, Ck));
      return () => {
        Rk("ended")
      }
    }
  },
  8370: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Tk,
      k: () => Xk
    });
    const Xk = .05,
      Sk = .25;

    function Tk(kk, ek) {
      const Ck = Number.parseFloat(ek.getComputedStyle(kk).opacity);
      return Number.isNaN(Ck) ? 1 : Ck
    }

    function wk(kk, ek, Ck) {
      let Xk = 1,
        Sk = kk;
      for (; null !== Sk;) Xk *= Tk(Sk, Ck), Sk = Sk === ek ? null : Sk.parentElement;
      return Xk
    }

    function ik(kk) {
      const ek = kk.ownerDocument.defaultView;
      if (null === ek) return !1;
      const Ck = ek.innerWidth * ek.innerHeight * Sk;
      for (const Sk of kk.querySelectorAll("iframe")) {
        var Tk;
        if (!(Sk.clientWidth * Sk.clientHeight < Ck || !1 === (null === (Tk = Sk.checkVisibility) || void 0 === Tk ? void 0 : Tk.call(Sk, {
            visibilityProperty: !0
          }))) && wk(Sk, kk, ek) >= Xk) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);