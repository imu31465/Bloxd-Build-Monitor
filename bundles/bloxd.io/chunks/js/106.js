export const id = 106;
export const ids = [106];
export const modules = {
  8986: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      AdinPlaySdkAdaptor: () => Ur
    });
    var mr = or(1579),
      xr = or(1310),
      Vr = or(867),
      Zr = or(5303),
      dr = or(5310);

    function Rr(rr) {
      let Wr = 0;
      rr("addEventListener", 2, ((rr, or) => {
        if (!or) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === rr.gdprApplies && (0, Zr.noteNoGdprChoiceComing)();
        const mr = function(rr) {
          const Wr = "useractioncomplete" === rr.eventStatus || "tcloaded" === rr.eventStatus && !!rr.tcString;
          return rr.gdprApplies && Wr ? dr.b.every((Wr => !0 === rr.purpose.consents[Wr])) : null
        }(rr);
        if (null === mr) return;
        const xr = ++Wr;
        if (!mr) return void(0, Zr.updateAnalyticsConsent)(!1);
        const Vr = window.__tcfapi;
        Vr ? Vr("getNonIABVendorConsents", 2, ((rr, or) => {
          var mr;
          xr === Wr && (0, Zr.updateAnalyticsConsent)(or && !0 === (null === (mr = rr.nonIabVendorConsents) || void 0 === mr ? void 0 : mr[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var gr = or(6842),
      Xr = or(6848),
      nr = or(2067);
    const Sr = "data-preroll-unseen";

    function Er() {
      const rr = document.getElementById(gr.i);
      if (null === rr) return () => {};
      let Wr = !1,
        or = null;
      const mr = () => {
          if (Wr) return;
          ! function(rr) {
            const Wr = rr.ownerDocument.defaultView;
            if (null === Wr) return;
            const or = (rr, mr) => {
              const xr = mr * (0, Xr.f)(rr, Wr),
                Vr = xr < Xr.g;
              Vr !== rr.hasAttribute(Sr) && (Vr ? rr.setAttribute(Sr, "") : rr.removeAttribute(Sr));
              for (const Wr of rr.children) or(Wr, xr)
            };
            or(rr, 1)
          }(rr);
          const xr = null !== rr.firstElementChild && function() {
            if ((0, nr.f)()) return !0;
            const rr = (0, nr.d)();
            return null !== rr && performance.now() - rr.endedAt < 5e3
          }();
          xr && null === or ? or = setInterval(mr, 250) : xr || null === or || (clearInterval(or), or = null)
        },
        xr = new MutationObserver(mr);
      return xr.observe(rr, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, nr.m)(mr), mr(), () => {
        Wr = !0, xr.disconnect(), null !== or && clearInterval(or)
      }
    }
    const Br = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      Nr = gr.m;
    class Ur extends mr.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Br, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, Vr.canonicaliseZonesWhenIdle)(Br), (0, Zr.setUpGtag)({
            tcfCmp: !0
          }), Er(), await (0, xr.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Rr(window.__tcfapi);
            let rr = 0;
            const Wr = window.setInterval((() => {
              rr++;
              const or = window.__tcfapi;
              or ? (window.clearInterval(Wr), Rr(or)) : rr >= 150 && window.clearInterval(Wr)
            }), 200)
          }(), new Ur
      }
      playRewarded(rr, Wr) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const or = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: or
            })
          })), window.adStartSoPause(rr, {
            onFailCb: Wr
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), Wr()
      }
      playVideoAd(rr, Wr) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (Wr ? ` (alias: ${Wr})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: Wr
          })
        })), window.adStartSoPause(rr)) : (rr(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(rr) {
        return (0, gr.c)(rr)
      }
      isVideoAdLayerShowing() {
        const rr = document.getElementById(gr.i);
        return null !== rr && rr.childElementCount > 0 && "none" !== getComputedStyle(rr).display
      }
      clearUnseenVideoAd() {
        const rr = document.getElementById(gr.i);
        if (null === rr) return;
        const Wr = () => {
          null !== rr.firstChild && rr.replaceChildren(), "none" !== rr.style.display && (rr.style.display = "none")
        };
        Wr(), this.stopKeepingCleared();
        const or = new MutationObserver(Wr);
        or.observe(rr, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const mr = setTimeout((() => {
          this.stopKeepingCleared()
        }), Nr);
        this.stopKeepingCleared = () => {
          or.disconnect(), clearTimeout(mr), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(rr) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: Wr,
          alias: or
        } = rr;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: Wr,
            alias: or
          })
        })), console.log("AD: Requested aip banner", document.getElementById(rr.divId), or ? `(alias: ${or})` : "")
      }
      clearBanner(rr) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(rr.divId)
        })), console.log(`AD: Clearing aip banner ad ${rr.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(rr, Wr) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(rr.divId, Wr)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(rr, Wr) {
            Wr.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  6842: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => pr,
      e: () => nr,
      i: () => xr,
      j: () => Sr,
      m: () => Ur
    });
    var mr = or(6848);
    const xr = "preroll",
      Vr = "PrerollWaiting",
      Zr = 1e4,
      dr = /click the play icon/i,
      Rr = 200;
    let gr = 0,
      Xr = null;

    function nr() {
      return {
        waiting: gr > 0,
        newest: Xr
      }
    }

    function Sr() {
      const rr = document.getElementById(xr);
      return null === rr ? null : Er(rr).filter(Br).map((rr => ({
        width: rr.clientWidth,
        height: rr.clientHeight,
        state: rr.ended ? "ended" : Nr(rr) ? "playing" : "paused",
        playedS: rr.currentTime
      })))
    }

    function Er(rr) {
      const Wr = [...rr.querySelectorAll("video")];
      for (const or of rr.querySelectorAll("iframe")) {
        let rr = null;
        try {
          rr = or.contentDocument
        } catch {}
        null !== rr && Wr.push(...Er(rr))
      }
      return Wr
    }

    function Br(rr) {
      return rr.clientWidth > 1 && rr.clientHeight > 1
    }

    function Nr(rr) {
      return !rr.paused && rr.currentTime > 0
    }
    const Ur = 6e4,
      zr = 1e3,
      Dr = 5e3;

    function pr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ur;
      const nr = document.getElementById(xr);
      if (null === nr) return rr(!0), () => {};
      const Sr = {
        opened: null,
        shown: null
      };
      Xr = Sr;
      let pr = !1;
      const Kr = rr => {
        pr || (pr = !0, Sr.opened = {
          why: rr,
          at: performance.now()
        }, clearTimeout(vr), gr--, 0 === gr && nr.classList.remove(Vr))
      };
      let Lr = !1;
      const lr = Wr => {
          if (Lr) return;
          Lr = !0, clearInterval(hr), clearTimeout(Mr), kr.disconnect(), ar.clear();
          for (const rr of Gr) rr.removeEventListener("resize", br);
          window.removeEventListener("orientationchange", br), fr.abort();
          const or = pr;
          Kr(Wr), "ended" !== Wr && (or && (Sr.shown = {
            why: Wr,
            at: performance.now()
          }), rr(!0))
        },
        Qr = new WeakSet,
        Fr = new WeakSet,
        ar = new Set,
        Cr = rr => {
          kr.observe(rr, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Ar = new WeakSet,
        fr = new AbortController,
        wr = rr => {
          if (Lr) return;
          Ar.has(rr) || (Ar.add(rr), rr.addEventListener("load", (() => {
            wr(rr)
          }), {
            signal: fr.signal
          }));
          let Wr = null;
          try {
            Wr = rr.contentDocument
          } catch {}
          if (null !== Wr && !ar.has(Wr)) {
            ar.add(Wr), Cr(Wr);
            for (const rr of Wr.querySelectorAll("iframe")) wr(rr)
          }
        },
        Or = rr => {
          let Wr = !1;
          for (const xr of rr) {
            var or;
            "characterData" === xr.type && dr.test(null !== (or = xr.target.textContent) && void 0 !== or ? or : "") && (Wr = !0), "attributes" === xr.type && (null === xr.oldValue || xr.target.hasAttribute("autoplay") || Qr.add(xr.target));
            for (const rr of xr.addedNodes) {
              var mr;
              if (dr.test(null !== (mr = rr.textContent) && void 0 !== mr ? mr : "") && (Wr = !0), "IFRAME" === rr.nodeName) wr(rr);
              else if (rr.nodeType === Node.ELEMENT_NODE)
                for (const Wr of rr.querySelectorAll("iframe")) wr(Wr)
            }
          }
          Wr && lr("clickToPlay")
        },
        kr = new MutationObserver(Or);
      Cr(nr);
      for (const mr of nr.querySelectorAll("iframe")) wr(mr);
      gr++, nr.classList.add(Vr);
      const hr = setInterval((() => {
        if (Or(kr.takeRecords()), !Lr) {
          for (const rr of nr.querySelectorAll("iframe")) wr(rr);
          if ((0, mr.b)(nr)) lr("frame");
          else
            for (const rr of Er(nr))
              if (rr.autoplay ? Fr.add(rr) : Fr.has(rr) && Qr.add(rr), Br(rr) && (Nr(rr) || Qr.has(rr) && !rr.autoplay)) return void lr("video")
        }
      }), Rr);
      let cr = -1 / 0;
      const br = () => {
          cr = Date.now()
        },
        Gr = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const mr of Gr) mr.addEventListener("resize", br);
      window.addEventListener("orientationchange", br);
      const tr = Date.now(),
        er = tr + Wr + Dr,
        Ir = () => {
          const Wr = cr + zr - Date.now();
          Wr > 0 && Date.now() < er ? vr = setTimeout(Ir, Math.min(Wr, er - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-tr)/1e3}s, letting it take clicks`), Kr("bound"), rr(!1))
        };
      let vr = setTimeout(Ir, Wr);
      const Mr = setTimeout((() => {
        lr("ended")
      }), Math.max(Wr, or));
      return () => {
        lr("ended")
      }
    }
  },
  6848: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      f: () => Vr,
      g: () => mr
    });
    const mr = .05,
      xr = .25;

    function Vr(rr, Wr) {
      const or = Number.parseFloat(Wr.getComputedStyle(rr).opacity);
      return Number.isNaN(or) ? 1 : or
    }

    function Zr(rr, Wr, or) {
      let mr = 1,
        xr = rr;
      for (; null !== xr;) mr *= Vr(xr, or), xr = xr === Wr ? null : xr.parentElement;
      return mr
    }

    function dr(rr) {
      const Wr = rr.ownerDocument.defaultView;
      if (null === Wr) return !1;
      const or = Wr.innerWidth * Wr.innerHeight * xr;
      for (const xr of rr.querySelectorAll("iframe")) {
        var Vr;
        if (!(xr.clientWidth * xr.clientHeight < or || !1 === (null === (Vr = xr.checkVisibility) || void 0 === Vr ? void 0 : Vr.call(xr, {
            visibilityProperty: !0
          }))) && Zr(xr, rr, Wr) >= mr) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);