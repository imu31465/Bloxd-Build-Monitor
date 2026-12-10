export const id = 103;
export const ids = [103];
export const modules = {
  9220: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AdinPlaySdkAdaptor: () => TN
    });
    var tN = eN(1641),
      ON = eN(1416),
      VN = eN(892),
      uN = eN(5428),
      KN = eN(5432);

    function HN(NN) {
      let nN = 0;
      NN("addEventListener", 2, ((NN, eN) => {
        if (!eN) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === NN.gdprApplies && (0, uN.noteNoGdprChoiceComing)();
        const tN = function(NN) {
          const nN = "useractioncomplete" === NN.eventStatus || "tcloaded" === NN.eventStatus && !!NN.tcString;
          return NN.gdprApplies && nN ? KN.e.every((nN => !0 === NN.purpose.consents[nN])) : null
        }(NN);
        if (null === tN) return;
        const ON = ++nN;
        if (!tN) return void(0, uN.updateAnalyticsConsent)(!1);
        const VN = window.__tcfapi;
        VN ? VN("getNonIABVendorConsents", 2, ((NN, eN) => {
          var tN;
          ON === nN && (0, uN.updateAnalyticsConsent)(eN && !0 === (null === (tN = NN.nonIabVendorConsents) || void 0 === tN ? void 0 : tN[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var FN = eN(7067),
      fN = eN(7071),
      rN = eN(2134);
    const dN = "data-preroll-unseen";

    function LN() {
      const NN = document.getElementById(FN.i);
      if (null === NN) return () => {};
      let nN = !1,
        eN = null;
      const tN = () => {
          if (nN) return;
          ! function(NN) {
            const nN = NN.ownerDocument.defaultView;
            if (null === nN) return;
            const eN = (NN, tN) => {
              const ON = tN * (0, fN.c)(NN, nN),
                VN = ON < fN.d;
              VN !== NN.hasAttribute(dN) && (VN ? NN.setAttribute(dN, "") : NN.removeAttribute(dN));
              for (const nN of NN.children) eN(nN, ON)
            };
            eN(NN, 1)
          }(NN);
          const ON = null !== NN.firstElementChild && function() {
            if ((0, rN.h)()) return !0;
            const NN = (0, rN.d)();
            return null !== NN && performance.now() - NN.endedAt < 5e3
          }();
          ON && null === eN ? eN = setInterval(tN, 250) : ON || null === eN || (clearInterval(eN), eN = null)
        },
        ON = new MutationObserver(tN);
      return ON.observe(NN, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, rN.n)(tN), tN(), () => {
        nN = !0, ON.disconnect(), null !== eN && clearInterval(eN)
      }
    }
    const BN = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      jN = FN.p;
    class TN extends tN.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = BN, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, VN.canonicaliseZonesWhenIdle)(BN), (0, uN.setUpGtag)({
            tcfCmp: !0
          }), LN(), await (0, ON.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void HN(window.__tcfapi);
            let NN = 0;
            const nN = window.setInterval((() => {
              NN++;
              const eN = window.__tcfapi;
              eN ? (window.clearInterval(nN), HN(eN)) : NN >= 150 && window.clearInterval(nN)
            }), 200)
          }(), new TN
      }
      playRewarded(NN, nN) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const eN = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: eN
            })
          })), window.adStartSoPause(NN, {
            onFailCb: nN
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), nN()
      }
      playVideoAd(NN, nN) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (nN ? ` (alias: ${nN})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: nN
          })
        })), window.adStartSoPause(NN)) : (NN(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(NN) {
        return (0, FN.d)(NN)
      }
      isVideoAdLayerShowing() {
        const NN = document.getElementById(FN.i);
        return null !== NN && NN.childElementCount > 0 && "none" !== getComputedStyle(NN).display
      }
      clearUnseenVideoAd() {
        const NN = document.getElementById(FN.i);
        if (null === NN) return;
        const nN = () => {
          null !== NN.firstChild && NN.replaceChildren(), "none" !== NN.style.display && (NN.style.display = "none")
        };
        nN(), this.stopKeepingCleared();
        const eN = new MutationObserver(nN);
        eN.observe(NN, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const tN = setTimeout((() => {
          this.stopKeepingCleared()
        }), jN);
        this.stopKeepingCleared = () => {
          eN.disconnect(), clearTimeout(tN), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(NN) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: nN,
          alias: eN
        } = NN;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: nN,
            alias: eN
          })
        })), console.log("AD: Requested aip banner", document.getElementById(NN.divId), eN ? `(alias: ${eN})` : "")
      }
      clearBanner(NN) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(NN.divId)
        })), console.log(`AD: Clearing aip banner ad ${NN.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(NN, nN) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(NN.divId, nN)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(NN, nN) {
            nN.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7067: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => XN,
      h: () => rN,
      i: () => ON,
      l: () => dN,
      p: () => TN
    });
    var tN = eN(7071);
    const ON = "preroll",
      VN = "PrerollWaiting",
      uN = 1e4,
      KN = /click the play icon/i,
      HN = 200;
    let FN = 0,
      fN = null;

    function rN() {
      return {
        waiting: FN > 0,
        newest: fN
      }
    }

    function dN() {
      const NN = document.getElementById(ON);
      return null === NN ? null : LN(NN).filter(BN).map((NN => ({
        width: NN.clientWidth,
        height: NN.clientHeight,
        state: NN.ended ? "ended" : jN(NN) ? "playing" : "paused",
        playedS: NN.currentTime
      })))
    }

    function LN(NN) {
      const nN = [...NN.querySelectorAll("video")];
      for (const eN of NN.querySelectorAll("iframe")) {
        let NN = null;
        try {
          NN = eN.contentDocument
        } catch {}
        null !== NN && nN.push(...LN(NN))
      }
      return nN
    }

    function BN(NN) {
      return NN.clientWidth > 1 && NN.clientHeight > 1
    }

    function jN(NN) {
      return !NN.paused && NN.currentTime > 0
    }
    const TN = 6e4,
      hN = 1e3,
      RN = 5e3;

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TN;
      const rN = document.getElementById(ON);
      if (null === rN) return NN(!0), () => {};
      const dN = {
        opened: null,
        shown: null
      };
      fN = dN;
      let XN = !1;
      const YN = NN => {
        XN || (XN = !0, dN.opened = {
          why: NN,
          at: performance.now()
        }, clearTimeout(kN), FN--, 0 === FN && rN.classList.remove(VN))
      };
      let gN = !1;
      const JN = nN => {
          if (gN) return;
          gN = !0, clearInterval(CN), clearTimeout(UN), yN.disconnect(), ZN.clear();
          for (const NN of pN) NN.removeEventListener("resize", DN);
          window.removeEventListener("orientationchange", DN), sN.abort();
          const eN = XN;
          YN(nN), "ended" !== nN && (eN && (dN.shown = {
            why: nN,
            at: performance.now()
          }), NN(!0))
        },
        iN = new WeakSet,
        wN = new WeakSet,
        ZN = new Set,
        bN = NN => {
          yN.observe(NN, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        GN = new WeakSet,
        sN = new AbortController,
        cN = NN => {
          if (gN) return;
          GN.has(NN) || (GN.add(NN), NN.addEventListener("load", (() => {
            cN(NN)
          }), {
            signal: sN.signal
          }));
          let nN = null;
          try {
            nN = NN.contentDocument
          } catch {}
          if (null !== nN && !ZN.has(nN)) {
            ZN.add(nN), bN(nN);
            for (const NN of nN.querySelectorAll("iframe")) cN(NN)
          }
        },
        oN = NN => {
          let nN = !1;
          for (const ON of NN) {
            var eN;
            "characterData" === ON.type && KN.test(null !== (eN = ON.target.textContent) && void 0 !== eN ? eN : "") && (nN = !0), "attributes" === ON.type && (null === ON.oldValue || ON.target.hasAttribute("autoplay") || iN.add(ON.target));
            for (const NN of ON.addedNodes) {
              var tN;
              if (KN.test(null !== (tN = NN.textContent) && void 0 !== tN ? tN : "") && (nN = !0), "IFRAME" === NN.nodeName) cN(NN);
              else if (NN.nodeType === Node.ELEMENT_NODE)
                for (const nN of NN.querySelectorAll("iframe")) cN(nN)
            }
          }
          nN && JN("clickToPlay")
        },
        yN = new MutationObserver(oN);
      bN(rN);
      for (const tN of rN.querySelectorAll("iframe")) cN(tN);
      FN++, rN.classList.add(VN);
      const CN = setInterval((() => {
        if (oN(yN.takeRecords()), !gN) {
          for (const NN of rN.querySelectorAll("iframe")) cN(NN);
          if ((0, tN.b)(rN)) JN("frame");
          else
            for (const NN of LN(rN))
              if (NN.autoplay ? wN.add(NN) : wN.has(NN) && iN.add(NN), BN(NN) && (jN(NN) || iN.has(NN) && !NN.autoplay)) return void JN("video")
        }
      }), HN);
      let MN = -1 / 0;
      const DN = () => {
          MN = Date.now()
        },
        pN = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const tN of pN) tN.addEventListener("resize", DN);
      window.addEventListener("orientationchange", DN);
      const vN = Date.now(),
        IN = vN + nN + RN,
        SN = () => {
          const nN = MN + hN - Date.now();
          nN > 0 && Date.now() < IN ? kN = setTimeout(SN, Math.min(nN, IN - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-vN)/1e3}s, letting it take clicks`), YN("bound"), NN(!1))
        };
      let kN = setTimeout(SN, nN);
      const UN = setTimeout((() => {
        JN("ended")
      }), Math.max(nN, eN));
      return () => {
        JN("ended")
      }
    }
  },
  7071: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      c: () => VN,
      d: () => tN
    });
    const tN = .05,
      ON = .25;

    function VN(NN, nN) {
      const eN = Number.parseFloat(nN.getComputedStyle(NN).opacity);
      return Number.isNaN(eN) ? 1 : eN
    }

    function uN(NN, nN, eN) {
      let tN = 1,
        ON = NN;
      for (; null !== ON;) tN *= VN(ON, eN), ON = ON === nN ? null : ON.parentElement;
      return tN
    }

    function KN(NN) {
      const nN = NN.ownerDocument.defaultView;
      if (null === nN) return !1;
      const eN = nN.innerWidth * nN.innerHeight * ON;
      for (const ON of NN.querySelectorAll("iframe")) {
        var VN;
        if (!(ON.clientWidth * ON.clientHeight < eN || !1 === (null === (VN = ON.checkVisibility) || void 0 === VN ? void 0 : VN.call(ON, {
            visibilityProperty: !0
          }))) && uN(ON, NN, nN) >= tN) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);