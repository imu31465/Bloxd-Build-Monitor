export const id = 103;
export const ids = [103];
export const modules = {
  8832: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AdinPlaySdkAdaptor: () => pP
    });
    var AP = RP(1635),
      fP = RP(1409),
      sP = RP(900),
      SP = RP(5129),
      GP = RP(5133);

    function lP(PP) {
      let JP = 0;
      PP("addEventListener", 2, ((PP, RP) => {
        if (!RP) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === PP.gdprApplies && (0, SP.noteNoGdprChoiceComing)();
        const AP = function(PP) {
          const JP = "useractioncomplete" === PP.eventStatus || "tcloaded" === PP.eventStatus && !!PP.tcString;
          return PP.gdprApplies && JP ? GP.d.every((JP => !0 === PP.purpose.consents[JP])) : null
        }(PP);
        if (null === AP) return;
        const fP = ++JP;
        if (!AP) return void(0, SP.updateAnalyticsConsent)(!1);
        const sP = window.__tcfapi;
        sP ? sP("getNonIABVendorConsents", 2, ((PP, RP) => {
          var AP;
          fP === JP && (0, SP.updateAnalyticsConsent)(RP && !0 === (null === (AP = PP.nonIabVendorConsents) || void 0 === AP ? void 0 : AP[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var wP = RP(6720),
      IP = RP(6722),
      gP = RP(2133);
    const jP = "data-preroll-unseen";

    function vP() {
      const PP = document.getElementById(wP.g);
      if (null === PP) return () => {};
      let JP = !1,
        RP = null;
      const AP = () => {
          if (JP) return;
          ! function(PP) {
            const JP = PP.ownerDocument.defaultView;
            if (null === JP) return;
            const RP = (PP, AP) => {
              const fP = AP * (0, IP.g)(PP, JP),
                sP = fP < IP.h;
              sP !== PP.hasAttribute(jP) && (sP ? PP.setAttribute(jP, "") : PP.removeAttribute(jP));
              for (const JP of PP.children) RP(JP, fP)
            };
            RP(PP, 1)
          }(PP);
          const fP = null !== PP.firstElementChild && function() {
            if ((0, gP.h)()) return !0;
            const PP = (0, gP.e)();
            return null !== PP && performance.now() - PP.endedAt < 5e3
          }();
          fP && null === RP ? RP = setInterval(AP, 250) : fP || null === RP || (clearInterval(RP), RP = null)
        },
        fP = new MutationObserver(AP);
      return fP.observe(PP, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, gP.o)(AP), AP(), () => {
        JP = !0, fP.disconnect(), null !== RP && clearInterval(RP)
      }
    }
    const yP = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      zP = wP.j;
    class pP extends AP.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = yP, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, sP.canonicaliseZonesWhenIdle)(yP), (0, SP.setUpGtag)({
            tcfCmp: !0
          }), vP(), await (0, fP.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void lP(window.__tcfapi);
            let PP = 0;
            const JP = window.setInterval((() => {
              PP++;
              const RP = window.__tcfapi;
              RP ? (window.clearInterval(JP), lP(RP)) : PP >= 150 && window.clearInterval(JP)
            }), 200)
          }(), new pP
      }
      playRewarded(PP, JP) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const RP = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: RP
            })
          })), window.adStartSoPause(PP, {
            onFailCb: JP
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), JP()
      }
      playVideoAd(PP, JP) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (JP ? ` (alias: ${JP})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: JP
          })
        })), window.adStartSoPause(PP)) : (PP(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(PP) {
        return (0, wP.e)(PP)
      }
      isVideoAdLayerShowing() {
        const PP = document.getElementById(wP.g);
        return null !== PP && PP.childElementCount > 0 && "none" !== getComputedStyle(PP).display
      }
      clearUnseenVideoAd() {
        const PP = document.getElementById(wP.g);
        if (null === PP) return;
        const JP = () => {
          null !== PP.firstChild && PP.replaceChildren(), "none" !== PP.style.display && (PP.style.display = "none")
        };
        JP(), this.stopKeepingCleared();
        const RP = new MutationObserver(JP);
        RP.observe(PP, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const AP = setTimeout((() => {
          this.stopKeepingCleared()
        }), zP);
        this.stopKeepingCleared = () => {
          RP.disconnect(), clearTimeout(AP), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(PP) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: JP,
          alias: RP
        } = PP;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: JP,
            alias: RP
          })
        })), console.log("AD: Requested aip banner", document.getElementById(PP.divId), RP ? `(alias: ${RP})` : "")
      }
      clearBanner(PP) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(PP.divId)
        })), console.log(`AD: Clearing aip banner ad ${PP.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(PP, JP) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(PP.divId, JP)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(PP, JP) {
            JP.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  6720: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => fP,
      j: () => vP
    });
    var AP = RP(6722);
    const fP = "preroll",
      sP = "PrerollWaiting",
      SP = 1e4,
      GP = /click the play icon/i,
      lP = 200;
    let wP = 0;

    function IP(PP) {
      const JP = [...PP.querySelectorAll("video")];
      for (const RP of PP.querySelectorAll("iframe")) {
        let PP = null;
        try {
          PP = RP.contentDocument
        } catch {}
        null !== PP && JP.push(...IP(PP))
      }
      return JP
    }

    function gP(PP) {
      return PP.clientWidth > 1 && PP.clientHeight > 1
    }

    function jP(PP) {
      return !PP.paused && PP.currentTime > 0
    }
    const vP = 6e4,
      yP = 1e3,
      zP = 5e3;

    function pP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vP;
      const pP = document.getElementById(fP);
      if (null === pP) return PP(!0), () => {};
      let xP = !1;
      const LP = () => {
        xP || (xP = !0, clearTimeout(kP), wP--, 0 === wP && pP.classList.remove(sP))
      };
      let HP = !1;
      const ZP = JP => {
          if (!HP) {
            HP = !0, clearInterval(OP), clearTimeout(qP), mP.disconnect(), TP.clear();
            for (const PP of oP) PP.removeEventListener("resize", XP);
            window.removeEventListener("orientationchange", XP), YP.abort(), LP(), JP && PP(!0)
          }
        },
        nP = new WeakSet,
        DP = new WeakSet,
        TP = new Set,
        hP = PP => {
          mP.observe(PP, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        aP = new WeakSet,
        YP = new AbortController,
        iP = PP => {
          if (HP) return;
          aP.has(PP) || (aP.add(PP), PP.addEventListener("load", (() => {
            iP(PP)
          }), {
            signal: YP.signal
          }));
          let JP = null;
          try {
            JP = PP.contentDocument
          } catch {}
          if (null !== JP && !TP.has(JP)) {
            TP.add(JP), hP(JP);
            for (const PP of JP.querySelectorAll("iframe")) iP(PP)
          }
        },
        WP = PP => {
          let JP = !1;
          for (const fP of PP) {
            var RP;
            "characterData" === fP.type && GP.test(null !== (RP = fP.target.textContent) && void 0 !== RP ? RP : "") && (JP = !0), "attributes" === fP.type && (null === fP.oldValue || fP.target.hasAttribute("autoplay") || nP.add(fP.target));
            for (const PP of fP.addedNodes) {
              var AP;
              if (GP.test(null !== (AP = PP.textContent) && void 0 !== AP ? AP : "") && (JP = !0), "IFRAME" === PP.nodeName) iP(PP);
              else if (PP.nodeType === Node.ELEMENT_NODE)
                for (const JP of PP.querySelectorAll("iframe")) iP(JP)
            }
          }
          JP && ZP(!0)
        },
        mP = new MutationObserver(WP);
      hP(pP);
      for (const AP of pP.querySelectorAll("iframe")) iP(AP);
      wP++, pP.classList.add(sP);
      const OP = setInterval((() => {
        if (WP(mP.takeRecords()), !HP) {
          for (const PP of pP.querySelectorAll("iframe")) iP(PP);
          if ((0, AP.e)(pP)) ZP(!0);
          else
            for (const PP of IP(pP))
              if (PP.autoplay ? DP.add(PP) : DP.has(PP) && nP.add(PP), gP(PP) && (jP(PP) || nP.has(PP) && !PP.autoplay)) return void ZP(!0)
        }
      }), lP);
      let rP = -1 / 0;
      const XP = () => {
          rP = Date.now()
        },
        oP = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const AP of oP) AP.addEventListener("resize", XP);
      window.addEventListener("orientationchange", XP);
      const NP = Date.now(),
        cP = NP + JP + zP,
        FP = () => {
          const JP = rP + yP - Date.now();
          JP > 0 && Date.now() < cP ? kP = setTimeout(FP, Math.min(JP, cP - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-NP)/1e3}s, letting it take clicks`), LP(), PP(!1))
        };
      let kP = setTimeout(FP, JP);
      const qP = setTimeout((() => {
        ZP(!1)
      }), Math.max(JP, RP));
      return () => {
        ZP(!1)
      }
    }
  },
  6722: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => sP,
      h: () => AP
    });
    const AP = .05,
      fP = .25;

    function sP(PP, JP) {
      const RP = Number.parseFloat(JP.getComputedStyle(PP).opacity);
      return Number.isNaN(RP) ? 1 : RP
    }

    function SP(PP, JP, RP) {
      let AP = 1,
        fP = PP;
      for (; null !== fP;) AP *= sP(fP, RP), fP = fP === JP ? null : fP.parentElement;
      return AP
    }

    function GP(PP) {
      const JP = PP.ownerDocument.defaultView;
      if (null === JP) return !1;
      const RP = JP.innerWidth * JP.innerHeight * fP;
      for (const fP of PP.querySelectorAll("iframe")) {
        var sP;
        if (!(fP.clientWidth * fP.clientHeight < RP || !1 === (null === (sP = fP.checkVisibility) || void 0 === sP ? void 0 : sP.call(fP, {
            visibilityProperty: !0
          }))) && SP(fP, PP, JP) >= AP) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);