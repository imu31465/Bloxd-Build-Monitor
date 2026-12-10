export const id = 51;
export const ids = [51];
export const modules = {
  6833: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      HOTBAR_SELECTOR: () => Kf,
      POINTER_MARGIN_PX: () => Of,
      RECHECK_MS: () => Tf,
      iframeHost: () => Bf,
      isNear: () => jf,
      leaveCoverLine: () => Af,
      overlaps: () => Vf,
      resetLeaveCoverDebugForTest: () => yf,
      startLeaveCoverDebug: () => hf,
      startLeaveCoverProbe: () => mf,
      whereIs: () => Yf
    });
    var bf = If(6836),
      ef = If(2847),
      Lf = If(6840),
      nf = If(2121);
    const Ef = 80;

    function af(ff) {
      const tf = ff.trim().replace(/[\s=]+/g, ".").slice(0, Ef);
      return "" === tf ? "-" : tf
    }

    function df(ff) {
      const tf = Number.parseFloat(ff.opacity);
      return Number.isNaN(tf) ? 1 : tf
    }

    function sf(ff, tf) {
      return String(Number(ff.toFixed(tf)))
    }
    const Df = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function zf(ff, tf) {
      const If = tf.getComputedStyle(ff);
      let bf = df(If);
      for (let ef = ff.parentElement; null !== ef; ef = ef.parentElement) bf *= df(tf.getComputedStyle(ef));
      return {
        opacity: `${af(If.opacity)}/${sf(bf,2)}`,
        visibility: af(If.visibility),
        display: af(If.display)
      }
    }

    function uf(ff) {
      const tf = ff.getBoundingClientRect();
      return `${Math.round(tf.width)}x${Math.round(tf.height)}`
    }

    function Xf() {
      if ((0, nf.i)()) return "showing";
      const ff = (0, nf.e)();
      return null === ff ? "-" : Cf(ff.endedAt)
    }

    function of() {
      const ff = (0, nf.x)();
      return null === ff ? "-" : sf(ff / 1e3, 1)
    }

    function Cf(ff) {
      return sf(Math.max(0, performance.now() - ff) / 1e3, 1)
    }

    function wf() {
      const {
        waiting: ff,
        newest: tf
      } = (0, Lf.d)();
      if (ff) return "waiting";
      if (null === tf || null === tf.opened) return "-";
      const If = `${tf.opened.why}.${Cf(tf.opened.at)}`;
      return null === tf.shown ? If : `${If}>${tf.shown.why}.${Cf(tf.shown.at)}`
    }
    const Uf = 3;

    function Jf() {
      const ff = (0, Lf.i)();
      if (null === ff) return "-";
      if (0 === ff.length) return "none";
      const tf = ff.slice(0, Uf).map((ff => `${ff.width}x${ff.height}.${ff.state}.${sf(ff.playedS,1)}`)),
        If = ff.length - tf.length;
      return tf.join("+") + (If > 0 ? `+${If}more` : "")
    }

    function rf(ff) {
      const tf = ff.getElementById(Lf.f),
        If = ff.defaultView;
      if (null === tf || null === If) return "-";
      const bf = zf(tf, If),
        ef = af(If.getComputedStyle(tf).pointerEvents || "auto"),
        nf = tf.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${uf(tf)}.${bf.display}.${bf.visibility}.${bf.opacity}.${ef}${nf}`
    }
    const Tf = 2e3,
      Of = 32,
      kf = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Kf = ".HotBarContainer",
      lf = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Bf(ff, tf) {
      const If = ff.getAttribute("src");
      if (null === If || "" === If.trim()) return "none";
      try {
        const ff = new URL(If, tf);
        return "http:" === ff.protocol || "https:" === ff.protocol ? ff.hostname : ff.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Qf(ff) {
      const tf = ff.closest(`#${Lf.f}`);
      return null === tf ? "no" : tf === ff ? "self" : "inside"
    }

    function Yf(ff, tf) {
      return null !== ff.closest(kf) ? "banner" : null !== tf && tf.contains(ff) ? "app" : "body"
    }

    function Af(ff, tf, If, bf, ef) {
      var Lf, nf, Ef;
      if (null === ff || function(ff, tf, If) {
          return ff === tf || tf.contains(ff) || "hotbar" === If && null !== ff.closest(lf)
        }(ff, tf, ef)) return null;
      const df = ff.ownerDocument.defaultView,
        sf = null === df || void 0 === df ? void 0 : df.getComputedStyle(ff),
        Cf = null === df ? Df : zf(ff, df),
        Uf = "IFRAME" === ff.tagName ? ff : ff.contains(tf) ? null : ff.querySelector("iframe"),
        Tf = null === Uf || null === df ? Df : zf(Uf, df);
      var Of;
      return `${ef} covered ${[["trigger",bf],["where",Yf(ff,If)],["tag",ff.tagName.toLowerCase()],["id",af(ff.id)],["class",af(null!==(Lf=ff.getAttribute("class"))&&void 0!==Lf?Lf:"")],["z",af(null!==(nf=null===sf||void 0===sf?void 0:sf.zIndex)&&void 0!==nf?nf:"")],["position",af(null!==(Ef=null===sf||void 0===sf?void 0:sf.position)&&void 0!==Ef?Ef:"")],["size",uf(ff)],["iframe",null===Uf?"-":af(Bf(Uf,ff.ownerDocument.baseURI))],["preroll",Qf(ff)],["opacity",Cf.opacity],["visibility",Cf.visibility],["display",Cf.display],["frameSize",null===Uf?"-":uf(Uf)],["frameOpacity",Tf.opacity],["frameVisibility",Tf.visibility],["frameDisplay",Tf.display],...(Of=ff.ownerDocument,[["adEndedAgo",Xf()],["adRequestedAgo",of()],["gate",wf()],["adVideo",Jf()],["prerollLayer",rf(Of)]])].map((ff=>{let[tf,If]=ff;return`${tf}=${If}`})).join(" ")}`
    }

    function Sf(ff) {
      const tf = ff.getBoundingClientRect();
      return 0 === tf.width || 0 === tf.height ? null : {
        x: tf.left + tf.width / 2,
        y: tf.top + tf.height / 2
      }
    }

    function Vf(ff, tf) {
      const If = ff.getBoundingClientRect(),
        bf = tf.getBoundingClientRect();
      return Math.max(If.left, bf.left) < Math.min(If.right, bf.right) && Math.max(If.top, bf.top) < Math.min(If.bottom, bf.bottom)
    }

    function jf(ff, tf, If, bf) {
      const ef = ff.getBoundingClientRect();
      return tf >= ef.left - bf && tf <= ef.right + bf && If >= ef.top - bf && If <= ef.bottom + bf
    }

    function Rf(ff) {
      (0, ef.i)("leavecover", ff)
    }
    const Pf = new Set;

    function yf() {
      Pf.clear()
    }

    function mf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rf;
      const bf = ff.ownerDocument,
        ef = bf.defaultView;
      if (null === ef) return () => {};
      const Lf = (ff, tf, ef, Lf) => {
          if (null === ff) return;
          const nf = bf.getElementById("root"),
            Ef = `${Lf}.${Yf(ff,nf)}`,
            af = Af(ff, tf, nf, ef, Lf);
          null === af || Pf.has(Ef) || (Pf.add(Ef), If(af))
        },
        nf = If => {
          const ef = ff.isConnected ? Sf(ff) : null;
          null !== ef && Lf(bf.elementFromPoint(ef.x, ef.y), ff, If, tf)
        };
      let Ef = null;
      const af = ff => {
          Ef = {
            x: ff.clientX,
            y: ff.clientY
          }
        },
        df = "inventory" === tf || "chest" === tf,
        sf = (ff, tf, If) => {
          const bf = Sf(tf),
            ef = null !== bf && jf(ff, bf.x, bf.y, 0),
            nf = Ef,
            af = null !== nf && jf(tf, nf.x, nf.y, Of);
          Vf(ff, tf) && (ef || af) && Lf(ff, tf, "blurIframe", If)
        };
      let Df = null;
      const zf = () => {
          Df = setTimeout((() => {
            Df = null;
            const If = bf.activeElement;
            if ("IFRAME" !== (null === If || void 0 === If ? void 0 : If.tagName) || !ff.isConnected) return;
            sf(If, ff, tf);
            const ef = df ? bf.querySelector(Kf) : null;
            null !== ef && sf(If, ef, "hotbar")
          }), 0)
        },
        uf = ef.requestAnimationFrame((() => {
          nf("open")
        })),
        Xf = setTimeout((() => {
          nf("recheck")
        }), Tf),
        of = df ? ff => {
          af(ff);
          const tf = bf.querySelector(Kf);
          null !== tf && jf(tf, ff.clientX, ff.clientY, 0) && Lf(bf.elementFromPoint(ff.clientX, ff.clientY), tf, "pointerup" === ff.type ? "pointerup" : "pointerdown", "hotbar")
        } : af;
      return ef.addEventListener("pointermove", af, {
        capture: !0,
        passive: !0
      }), ef.addEventListener("pointerdown", of, {
        capture: !0,
        passive: !0
      }), ef.addEventListener("pointerup", of, {
        capture: !0,
        passive: !0
      }), ef.addEventListener("blur", zf), () => {
        ef.cancelAnimationFrame(uf), clearTimeout(Xf), null !== Df && clearTimeout(Df), ef.removeEventListener("pointermove", af, {
          capture: !0
        }), ef.removeEventListener("pointerdown", of, {
          capture: !0
        }), ef.removeEventListener("pointerup", of, {
          capture: !0
        }), ef.removeEventListener("blur", zf)
      }
    }

    function hf() {
      (0, bf.e)(((ff, tf) => mf(ff, tf)))
    }
  },
  6836: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      e: () => ef
    });
    let bf = null;

    function ef(ff) {
      bf = ff
    }

    function Lf() {
      return bf
    }
  },
  6840: (ff, tf, If) => {
    If.d(tf, {
      c: () => Jf,
      d: () => Df,
      f: () => ef,
      i: () => zf,
      k: () => Cf
    });
    var bf = If(6845);
    const ef = "preroll",
      Lf = "PrerollWaiting",
      nf = 1e4,
      Ef = /click the play icon/i,
      af = 200;
    let df = 0,
      sf = null;

    function Df() {
      return {
        waiting: df > 0,
        newest: sf
      }
    }

    function zf() {
      const ff = document.getElementById(ef);
      return null === ff ? null : uf(ff).filter(Xf).map((ff => ({
        width: ff.clientWidth,
        height: ff.clientHeight,
        state: ff.ended ? "ended" : of(ff) ? "playing" : "paused",
        playedS: ff.currentTime
      })))
    }

    function uf(ff) {
      const tf = [...ff.querySelectorAll("video")];
      for (const If of ff.querySelectorAll("iframe")) {
        let ff = null;
        try {
          ff = If.contentDocument
        } catch {}
        null !== ff && tf.push(...uf(ff))
      }
      return tf
    }

    function Xf(ff) {
      return ff.clientWidth > 1 && ff.clientHeight > 1
    }

    function of(ff) {
      return !ff.paused && ff.currentTime > 0
    }
    const Cf = 6e4,
      wf = 1e3,
      Uf = 5e3;

    function Jf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nf,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cf;
      const Df = document.getElementById(ef);
      if (null === Df) return ff(!0), () => {};
      const zf = {
        opened: null,
        shown: null
      };
      sf = zf;
      let Jf = !1;
      const rf = ff => {
        Jf || (Jf = !0, zf.opened = {
          why: ff,
          at: performance.now()
        }, clearTimeout(Nf), df--, 0 === df && Df.classList.remove(Lf))
      };
      let Tf = !1;
      const Of = tf => {
          if (Tf) return;
          Tf = !0, clearInterval(jf), clearTimeout(Gf), Vf.disconnect(), lf.clear();
          for (const ff of yf) ff.removeEventListener("resize", Pf);
          window.removeEventListener("orientationchange", Pf), Yf.abort();
          const If = Jf;
          rf(tf), "ended" !== tf && (If && (zf.shown = {
            why: tf,
            at: performance.now()
          }), ff(!0))
        },
        kf = new WeakSet,
        Kf = new WeakSet,
        lf = new Set,
        Bf = ff => {
          Vf.observe(ff, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Qf = new WeakSet,
        Yf = new AbortController,
        Af = ff => {
          if (Tf) return;
          Qf.has(ff) || (Qf.add(ff), ff.addEventListener("load", (() => {
            Af(ff)
          }), {
            signal: Yf.signal
          }));
          let tf = null;
          try {
            tf = ff.contentDocument
          } catch {}
          if (null !== tf && !lf.has(tf)) {
            lf.add(tf), Bf(tf);
            for (const ff of tf.querySelectorAll("iframe")) Af(ff)
          }
        },
        Sf = ff => {
          let tf = !1;
          for (const ef of ff) {
            var If;
            "characterData" === ef.type && Ef.test(null !== (If = ef.target.textContent) && void 0 !== If ? If : "") && (tf = !0), "attributes" === ef.type && (null === ef.oldValue || ef.target.hasAttribute("autoplay") || kf.add(ef.target));
            for (const ff of ef.addedNodes) {
              var bf;
              if (Ef.test(null !== (bf = ff.textContent) && void 0 !== bf ? bf : "") && (tf = !0), "IFRAME" === ff.nodeName) Af(ff);
              else if (ff.nodeType === Node.ELEMENT_NODE)
                for (const tf of ff.querySelectorAll("iframe")) Af(tf)
            }
          }
          tf && Of("clickToPlay")
        },
        Vf = new MutationObserver(Sf);
      Bf(Df);
      for (const bf of Df.querySelectorAll("iframe")) Af(bf);
      df++, Df.classList.add(Lf);
      const jf = setInterval((() => {
        if (Sf(Vf.takeRecords()), !Tf) {
          for (const ff of Df.querySelectorAll("iframe")) Af(ff);
          if ((0, bf.d)(Df)) Of("frame");
          else
            for (const ff of uf(Df))
              if (ff.autoplay ? Kf.add(ff) : Kf.has(ff) && kf.add(ff), Xf(ff) && (of(ff) || kf.has(ff) && !ff.autoplay)) return void Of("video")
        }
      }), af);
      let Rf = -1 / 0;
      const Pf = () => {
          Rf = Date.now()
        },
        yf = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const bf of yf) bf.addEventListener("resize", Pf);
      window.addEventListener("orientationchange", Pf);
      const mf = Date.now(),
        hf = mf + tf + Uf,
        vf = () => {
          const tf = Rf + wf - Date.now();
          tf > 0 && Date.now() < hf ? Nf = setTimeout(vf, Math.min(tf, hf - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-mf)/1e3}s, letting it take clicks`), rf("bound"), ff(!1))
        };
      let Nf = setTimeout(vf, tf);
      const Gf = setTimeout((() => {
        Of("ended")
      }), Math.max(tf, If));
      return () => {
        Of("ended")
      }
    }
  },
  6845: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      f: () => Lf,
      g: () => bf
    });
    const bf = .05,
      ef = .25;

    function Lf(ff, tf) {
      const If = Number.parseFloat(tf.getComputedStyle(ff).opacity);
      return Number.isNaN(If) ? 1 : If
    }

    function nf(ff, tf, If) {
      let bf = 1,
        ef = ff;
      for (; null !== ef;) bf *= Lf(ef, If), ef = ef === tf ? null : ef.parentElement;
      return bf
    }

    function Ef(ff) {
      const tf = ff.ownerDocument.defaultView;
      if (null === tf) return !1;
      const If = tf.innerWidth * tf.innerHeight * ef;
      for (const ef of ff.querySelectorAll("iframe")) {
        var Lf;
        if (!(ef.clientWidth * ef.clientHeight < If || !1 === (null === (Lf = ef.checkVisibility) || void 0 === Lf ? void 0 : Lf.call(ef, {
            visibilityProperty: !0
          }))) && nf(ef, ff, tf) >= bf) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);