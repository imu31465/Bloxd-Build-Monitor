export const id = 56;
export const ids = [56];
export const modules = {
  7637: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      HOTBAR_SELECTOR: () => nk,
      POINTER_MARGIN_PX: () => Sk,
      RECHECK_MS: () => lk,
      iframeHost: () => ak,
      isNear: () => tk,
      leaveCoverLine: () => Fk,
      overlaps: () => Zk,
      resetLeaveCoverDebugForTest: () => Jk,
      startLeaveCoverDebug: () => vk,
      startLeaveCoverProbe: () => Nk,
      whereIs: () => zk
    });
    var rk = jk(7646),
      Yk = jk(1720),
      Qk = jk(7650),
      wk = jk(2357);
    const Tk = 80;

    function ck(kk) {
      const Rk = kk.trim().replace(/[\s=]+/g, ".").slice(0, Tk);
      return "" === Rk ? "-" : Rk
    }

    function yk(kk) {
      const Rk = Number.parseFloat(kk.opacity);
      return Number.isNaN(Rk) ? 1 : Rk
    }

    function Uk(kk, Rk) {
      return String(Number(kk.toFixed(Rk)))
    }
    const Ak = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Ck(kk, Rk) {
      const jk = Rk.getComputedStyle(kk);
      let rk = yk(jk);
      for (let Yk = kk.parentElement; null !== Yk; Yk = Yk.parentElement) rk *= yk(Rk.getComputedStyle(Yk));
      return {
        opacity: `${ck(jk.opacity)}/${Uk(rk,2)}`,
        visibility: ck(jk.visibility),
        display: ck(jk.display)
      }
    }

    function Ek(kk) {
      const Rk = kk.getBoundingClientRect();
      return `${Math.round(Rk.width)}x${Math.round(Rk.height)}`
    }

    function Gk() {
      if ((0, wk.i)()) return "showing";
      const kk = (0, wk.e)();
      return null === kk ? "-" : Dk(kk.endedAt)
    }

    function Lk() {
      const kk = (0, wk.w)();
      return null === kk ? "-" : Uk(kk / 1e3, 1)
    }

    function Dk(kk) {
      return Uk(Math.max(0, performance.now() - kk) / 1e3, 1)
    }

    function bk() {
      const {
        waiting: kk,
        newest: Rk
      } = (0, Qk.h)();
      if (kk) return "waiting";
      if (null === Rk || null === Rk.opened) return "-";
      const jk = `${Rk.opened.why}.${Dk(Rk.opened.at)}`;
      return null === Rk.shown ? jk : `${jk}>${Rk.shown.why}.${Dk(Rk.shown.at)}`
    }
    const Bk = 3;

    function Ik() {
      const kk = (0, Qk.p)();
      if (null === kk) return "-";
      if (0 === kk.length) return "none";
      const Rk = kk.slice(0, Bk).map((kk => `${kk.width}x${kk.height}.${kk.state}.${Uk(kk.playedS,1)}`)),
        jk = kk.length - Rk.length;
      return Rk.join("+") + (jk > 0 ? `+${jk}more` : "")
    }

    function dk(kk) {
      const Rk = kk.getElementById(Qk.l),
        jk = kk.defaultView;
      if (null === Rk || null === jk) return "-";
      const rk = Ck(Rk, jk),
        Yk = ck(jk.getComputedStyle(Rk).pointerEvents || "auto"),
        wk = Rk.hasAttribute(Qk.s) ? ".waiting" : "";
      return `${Ek(Rk)}.${rk.display}.${rk.visibility}.${rk.opacity}.${Yk}${wk}`
    }
    const lk = 2e3,
      Sk = 32,
      qk = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      nk = ".HotBarContainer",
      Kk = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function ak(kk, Rk) {
      const jk = kk.getAttribute("src");
      if (null === jk || "" === jk.trim()) return "none";
      try {
        const kk = new URL(jk, Rk);
        return "http:" === kk.protocol || "https:" === kk.protocol ? kk.hostname : kk.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function pk(kk) {
      const Rk = kk.closest(`#${Qk.l}`);
      return null === Rk ? "no" : Rk === kk ? "self" : "inside"
    }

    function zk(kk, Rk) {
      return null !== kk.closest(qk) ? "banner" : null !== Rk && Rk.contains(kk) ? "app" : "body"
    }

    function Fk(kk, Rk, jk, rk, Yk) {
      var Qk, wk, Tk;
      if (null === kk || function(kk, Rk, jk) {
          return kk === Rk || Rk.contains(kk) || "hotbar" === jk && null !== kk.closest(Kk)
        }(kk, Rk, Yk)) return null;
      const yk = kk.ownerDocument.defaultView,
        Uk = null === yk || void 0 === yk ? void 0 : yk.getComputedStyle(kk),
        Dk = null === yk ? Ak : Ck(kk, yk),
        Bk = "IFRAME" === kk.tagName ? kk : kk.contains(Rk) ? null : kk.querySelector("iframe"),
        lk = null === Bk || null === yk ? Ak : Ck(Bk, yk);
      var Sk;
      return `${Yk} covered ${[["trigger",rk],["where",zk(kk,jk)],["tag",kk.tagName.toLowerCase()],["id",ck(kk.id)],["class",ck(null!==(Qk=kk.getAttribute("class"))&&void 0!==Qk?Qk:"")],["z",ck(null!==(wk=null===Uk||void 0===Uk?void 0:Uk.zIndex)&&void 0!==wk?wk:"")],["position",ck(null!==(Tk=null===Uk||void 0===Uk?void 0:Uk.position)&&void 0!==Tk?Tk:"")],["size",Ek(kk)],["iframe",null===Bk?"-":ck(ak(Bk,kk.ownerDocument.baseURI))],["preroll",pk(kk)],["opacity",Dk.opacity],["visibility",Dk.visibility],["display",Dk.display],["frameSize",null===Bk?"-":Ek(Bk)],["frameOpacity",lk.opacity],["frameVisibility",lk.visibility],["frameDisplay",lk.display],...(Sk=kk.ownerDocument,[["adEndedAgo",Gk()],["adRequestedAgo",Lk()],["gate",bk()],["adVideo",Ik()],["prerollLayer",dk(Sk)]])].map((kk=>{let[Rk,jk]=kk;return`${Rk}=${jk}`})).join(" ")}`
    }

    function Hk(kk) {
      const Rk = kk.getBoundingClientRect();
      return 0 === Rk.width || 0 === Rk.height ? null : {
        x: Rk.left + Rk.width / 2,
        y: Rk.top + Rk.height / 2
      }
    }

    function Zk(kk, Rk) {
      const jk = kk.getBoundingClientRect(),
        rk = Rk.getBoundingClientRect();
      return Math.max(jk.left, rk.left) < Math.min(jk.right, rk.right) && Math.max(jk.top, rk.top) < Math.min(jk.bottom, rk.bottom)
    }

    function tk(kk, Rk, jk, rk) {
      const Yk = kk.getBoundingClientRect();
      return Rk >= Yk.left - rk && Rk <= Yk.right + rk && jk >= Yk.top - rk && jk <= Yk.bottom + rk
    }

    function Xk(kk) {
      (0, Yk.k)("leavecover", kk)
    }
    const xk = new Set;

    function Jk() {
      xk.clear()
    }

    function Nk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xk;
      const rk = kk.ownerDocument,
        Yk = rk.defaultView;
      if (null === Yk) return () => {};
      const Qk = (kk, Rk, Yk, Qk) => {
          if (null === kk) return;
          const wk = rk.getElementById("root"),
            Tk = `${Qk}.${zk(kk,wk)}`,
            ck = Fk(kk, Rk, wk, Yk, Qk);
          null === ck || xk.has(Tk) || (xk.add(Tk), jk(ck))
        },
        wk = jk => {
          const Yk = kk.isConnected ? Hk(kk) : null;
          null !== Yk && Qk(rk.elementFromPoint(Yk.x, Yk.y), kk, jk, Rk)
        };
      let Tk = null;
      const ck = kk => {
          Tk = {
            x: kk.clientX,
            y: kk.clientY
          }
        },
        yk = "inventory" === Rk || "chest" === Rk,
        Uk = (kk, Rk, jk) => {
          const rk = Hk(Rk),
            Yk = null !== rk && tk(kk, rk.x, rk.y, 0),
            wk = Tk,
            ck = null !== wk && tk(Rk, wk.x, wk.y, Sk);
          Zk(kk, Rk) && (Yk || ck) && Qk(kk, Rk, "blurIframe", jk)
        };
      let Ak = null;
      const Ck = () => {
          Ak = setTimeout((() => {
            Ak = null;
            const jk = rk.activeElement;
            if ("IFRAME" !== (null === jk || void 0 === jk ? void 0 : jk.tagName) || !kk.isConnected) return;
            Uk(jk, kk, Rk);
            const Yk = yk ? rk.querySelector(nk) : null;
            null !== Yk && Uk(jk, Yk, "hotbar")
          }), 0)
        },
        Ek = Yk.requestAnimationFrame((() => {
          wk("open")
        })),
        Gk = setTimeout((() => {
          wk("recheck")
        }), lk),
        Lk = yk ? kk => {
          ck(kk);
          const Rk = rk.querySelector(nk);
          null !== Rk && tk(Rk, kk.clientX, kk.clientY, 0) && Qk(rk.elementFromPoint(kk.clientX, kk.clientY), Rk, "pointerup" === kk.type ? "pointerup" : "pointerdown", "hotbar")
        } : ck;
      return Yk.addEventListener("pointermove", ck, {
        capture: !0,
        passive: !0
      }), Yk.addEventListener("pointerdown", Lk, {
        capture: !0,
        passive: !0
      }), Yk.addEventListener("pointerup", Lk, {
        capture: !0,
        passive: !0
      }), Yk.addEventListener("blur", Ck), () => {
        Yk.cancelAnimationFrame(Ek), clearTimeout(Gk), null !== Ak && clearTimeout(Ak), Yk.removeEventListener("pointermove", ck, {
          capture: !0
        }), Yk.removeEventListener("pointerdown", Lk, {
          capture: !0
        }), Yk.removeEventListener("pointerup", Lk, {
          capture: !0
        }), Yk.removeEventListener("blur", Ck)
      }
    }

    function vk() {
      (0, rk.f)(((kk, Rk) => Nk(kk, Rk)))
    }
  },
  7646: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      f: () => Yk
    });
    let rk = null;

    function Yk(kk) {
      rk = kk
    }

    function Qk() {
      return rk
    }
  },
  7650: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ik,
      h: () => Ak,
      l: () => Yk,
      p: () => Ck,
      s: () => Qk,
      u: () => Dk
    });
    var rk = jk(7652);
    const Yk = "preroll",
      Qk = "data-preroll-waiting",
      wk = 1e4,
      Tk = /click the play icon/i,
      ck = 200;
    let yk = 0,
      Uk = null;

    function Ak() {
      return {
        waiting: yk > 0,
        newest: Uk
      }
    }

    function Ck() {
      const kk = document.getElementById(Yk);
      return null === kk ? null : Ek(kk).filter(Gk).map((kk => ({
        width: kk.clientWidth,
        height: kk.clientHeight,
        state: kk.ended ? "ended" : Lk(kk) ? "playing" : "paused",
        playedS: kk.currentTime
      })))
    }

    function Ek(kk) {
      const Rk = [...kk.querySelectorAll("video")];
      for (const jk of kk.querySelectorAll("iframe")) {
        let kk = null;
        try {
          kk = jk.contentDocument
        } catch {}
        null !== kk && Rk.push(...Ek(kk))
      }
      return Rk
    }

    function Gk(kk) {
      return kk.clientWidth > 1 && kk.clientHeight > 1
    }

    function Lk(kk) {
      return !kk.paused && kk.currentTime > 0
    }
    const Dk = 6e4,
      bk = 1e3,
      Bk = 5e3;

    function Ik(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dk;
      const Ak = document.getElementById(Yk);
      if (null === Ak) return kk(!0), () => {};
      const Ck = {
        opened: null,
        shown: null
      };
      Uk = Ck;
      let Ik = !1;
      const dk = kk => {
        Ik || (Ik = !0, Ck.opened = {
          why: kk,
          at: performance.now()
        }, clearTimeout(ik), yk--, 0 === yk && Ak.removeAttribute(Qk))
      };
      let lk = !1;
      const Sk = Rk => {
          if (lk) return;
          lk = !0, clearInterval(tk), clearTimeout(Vk), Zk.disconnect(), Kk.clear();
          for (const kk of Jk) kk.removeEventListener("resize", xk);
          window.removeEventListener("orientationchange", xk), zk.abort();
          const jk = Ik;
          dk(Rk), "ended" !== Rk && (jk && (Ck.shown = {
            why: Rk,
            at: performance.now()
          }), kk(!0))
        },
        qk = new WeakSet,
        nk = new WeakSet,
        Kk = new Set,
        ak = kk => {
          Zk.observe(kk, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        pk = new WeakSet,
        zk = new AbortController,
        Fk = kk => {
          if (lk) return;
          pk.has(kk) || (pk.add(kk), kk.addEventListener("load", (() => {
            Fk(kk)
          }), {
            signal: zk.signal
          }));
          let Rk = null;
          try {
            Rk = kk.contentDocument
          } catch {}
          if (null !== Rk && !Kk.has(Rk)) {
            Kk.add(Rk), ak(Rk);
            for (const kk of Rk.querySelectorAll("iframe")) Fk(kk)
          }
        },
        Hk = kk => {
          let Rk = !1;
          for (const Yk of kk) {
            var jk;
            "characterData" === Yk.type && Tk.test(null !== (jk = Yk.target.textContent) && void 0 !== jk ? jk : "") && (Rk = !0), "attributes" === Yk.type && (null === Yk.oldValue || Yk.target.hasAttribute("autoplay") || qk.add(Yk.target));
            for (const kk of Yk.addedNodes) {
              var rk;
              if (Tk.test(null !== (rk = kk.textContent) && void 0 !== rk ? rk : "") && (Rk = !0), "IFRAME" === kk.nodeName) Fk(kk);
              else if (kk.nodeType === Node.ELEMENT_NODE)
                for (const Rk of kk.querySelectorAll("iframe")) Fk(Rk)
            }
          }
          Rk && Sk("clickToPlay")
        },
        Zk = new MutationObserver(Hk);
      ak(Ak);
      for (const rk of Ak.querySelectorAll("iframe")) Fk(rk);
      yk++, Ak.setAttribute(Qk, "");
      const tk = setInterval((() => {
        if (Hk(Zk.takeRecords()), !lk) {
          for (const kk of Ak.querySelectorAll("iframe")) Fk(kk);
          if ((0, rk.d)(Ak)) Sk("frame");
          else
            for (const kk of Ek(Ak))
              if (kk.autoplay ? nk.add(kk) : nk.has(kk) && qk.add(kk), Gk(kk) && (Lk(kk) || qk.has(kk) && !kk.autoplay)) return void Sk("video")
        }
      }), ck);
      let Xk = -1 / 0;
      const xk = () => {
          Xk = Date.now()
        },
        Jk = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const rk of Jk) rk.addEventListener("resize", xk);
      window.addEventListener("orientationchange", xk);
      const Nk = Date.now(),
        vk = Nk + Rk + Bk,
        fk = () => {
          const Rk = Xk + bk - Date.now();
          Rk > 0 && Date.now() < vk ? ik = setTimeout(fk, Math.min(Rk, vk - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Nk)/1e3}s, letting it take clicks`), dk("bound"), kk(!1))
        };
      let ik = setTimeout(fk, Rk);
      const Vk = setTimeout((() => {
        Sk("ended")
      }), Math.max(Rk, jk));
      return () => {
        Sk("ended")
      }
    }
  },
  7652: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => Qk,
      j: () => rk
    });
    const rk = .05,
      Yk = .25;

    function Qk(kk, Rk) {
      const jk = Number.parseFloat(Rk.getComputedStyle(kk).opacity);
      return Number.isNaN(jk) ? 1 : jk
    }

    function wk(kk, Rk, jk) {
      let rk = 1,
        Yk = kk;
      for (; null !== Yk;) rk *= Qk(Yk, jk), Yk = Yk === Rk ? null : Yk.parentElement;
      return rk
    }

    function Tk(kk) {
      const Rk = kk.ownerDocument.defaultView;
      if (null === Rk) return !1;
      const jk = Rk.innerWidth * Rk.innerHeight * Yk;
      for (const Yk of kk.querySelectorAll("iframe")) {
        var Qk;
        if (!(Yk.clientWidth * Yk.clientHeight < jk || !1 === (null === (Qk = Yk.checkVisibility) || void 0 === Qk ? void 0 : Qk.call(Yk, {
            visibilityProperty: !0
          }))) && wk(Yk, kk, Rk) >= rk) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);