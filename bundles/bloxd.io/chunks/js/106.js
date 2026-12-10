export const id = 106;
export const ids = [106];
export const modules = {
  8905: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      AdinPlaySdkAdaptor: () => Cf
    });
    var bf = If(1626),
      ef = If(1351),
      Lf = If(879),
      nf = If(5273),
      Ef = If(5280);

    function af(ff) {
      let tf = 0;
      ff("addEventListener", 2, ((ff, If) => {
        if (!If) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === ff.gdprApplies && (0, nf.noteNoGdprChoiceComing)();
        const bf = function(ff) {
          const tf = "useractioncomplete" === ff.eventStatus || "tcloaded" === ff.eventStatus && !!ff.tcString;
          return ff.gdprApplies && tf ? Ef.e.every((tf => !0 === ff.purpose.consents[tf])) : null
        }(ff);
        if (null === bf) return;
        const ef = ++tf;
        if (!bf) return void(0, nf.updateAnalyticsConsent)(!1);
        const Lf = window.__tcfapi;
        Lf ? Lf("getNonIABVendorConsents", 2, ((ff, If) => {
          var bf;
          ef === tf && (0, nf.updateAnalyticsConsent)(If && !0 === (null === (bf = ff.nonIabVendorConsents) || void 0 === bf ? void 0 : bf[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var df = If(6840),
      sf = If(6845),
      Df = If(2121);
    const zf = "data-preroll-unseen";

    function uf() {
      const ff = document.getElementById(df.f);
      if (null === ff) return () => {};
      let tf = !1,
        If = null;
      const bf = () => {
          if (tf) return;
          ! function(ff) {
            const tf = ff.ownerDocument.defaultView;
            if (null === tf) return;
            const If = (ff, bf) => {
              const ef = bf * (0, sf.f)(ff, tf),
                Lf = ef < sf.g;
              Lf !== ff.hasAttribute(zf) && (Lf ? ff.setAttribute(zf, "") : ff.removeAttribute(zf));
              for (const tf of ff.children) If(tf, ef)
            };
            If(ff, 1)
          }(ff);
          const ef = null !== ff.firstElementChild && function() {
            if ((0, Df.i)()) return !0;
            const ff = (0, Df.e)();
            return null !== ff && performance.now() - ff.endedAt < 5e3
          }();
          ef && null === If ? If = setInterval(bf, 250) : ef || null === If || (clearInterval(If), If = null)
        },
        ef = new MutationObserver(bf);
      return ef.observe(ff, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Df.u)(bf), bf(), () => {
        tf = !0, ef.disconnect(), null !== If && clearInterval(If)
      }
    }
    const Xf = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      of = df.k;
    class Cf extends bf.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Xf, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, Lf.canonicaliseZonesWhenIdle)(Xf), (0, nf.setUpGtag)({
            tcfCmp: !0
          }), uf(), await (0, ef.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void af(window.__tcfapi);
            let ff = 0;
            const tf = window.setInterval((() => {
              ff++;
              const If = window.__tcfapi;
              If ? (window.clearInterval(tf), af(If)) : ff >= 150 && window.clearInterval(tf)
            }), 200)
          }(), new Cf
      }
      playRewarded(ff, tf) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const If = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: If
            })
          })), window.adStartSoPause(ff, {
            onFailCb: tf
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), tf()
      }
      playVideoAd(ff, tf) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (tf ? ` (alias: ${tf})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: tf
          })
        })), window.adStartSoPause(ff)) : (ff(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(ff) {
        return (0, df.c)(ff)
      }
      isVideoAdLayerShowing() {
        const ff = document.getElementById(df.f);
        return null !== ff && ff.childElementCount > 0 && "none" !== getComputedStyle(ff).display
      }
      clearUnseenVideoAd() {
        const ff = document.getElementById(df.f);
        if (null === ff) return;
        const tf = () => {
          null !== ff.firstChild && ff.replaceChildren(), "none" !== ff.style.display && (ff.style.display = "none")
        };
        tf(), this.stopKeepingCleared();
        const If = new MutationObserver(tf);
        If.observe(ff, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const bf = setTimeout((() => {
          this.stopKeepingCleared()
        }), of);
        this.stopKeepingCleared = () => {
          If.disconnect(), clearTimeout(bf), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(ff) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: tf,
          alias: If
        } = ff;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: tf,
            alias: If
          })
        })), console.log("AD: Requested aip banner", document.getElementById(ff.divId), If ? `(alias: ${If})` : "")
      }
      clearBanner(ff) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(ff.divId)
        })), console.log(`AD: Clearing aip banner ad ${ff.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(ff, tf) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(ff.divId, tf)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(ff, tf) {
            tf.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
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