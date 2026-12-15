export const id = 109;
export const ids = [109];
export const modules = {
  9668: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      AdinPlaySdkAdaptor: () => bD
    });
    var kD = FD(1717),
      sD = FD(383),
      UD = FD(1438),
      xD = FD(877),
      dD = FD(5698),
      uD = FD(5705);

    function pD(DD) {
      let JD = 0;
      DD("addEventListener", 2, ((DD, FD) => {
        if (!FD) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === DD.gdprApplies && (0, dD.noteNoGdprChoiceComing)();
        const kD = function(DD) {
          const JD = "useractioncomplete" === DD.eventStatus || "tcloaded" === DD.eventStatus && !!DD.tcString;
          return DD.gdprApplies && JD ? uD.d.every((JD => !0 === DD.purpose.consents[JD])) : null
        }(DD);
        if (null === kD) return;
        const sD = ++JD;
        if (!kD) return void(0, dD.updateAnalyticsConsent)(!1);
        const UD = window.__tcfapi;
        UD ? UD("getNonIABVendorConsents", 2, ((DD, FD) => {
          var kD;
          sD === JD && (0, dD.updateAnalyticsConsent)(FD && !0 === (null === (kD = DD.nonIabVendorConsents) || void 0 === kD ? void 0 : kD[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var zD = FD(861),
      jD = FD(5843),
      tD = FD(1921);

    function eD(DD) {
      const JD = Array.isArray(DD) ? DD.flat(2)[0] : void 0;
      if ("string" !== typeof JD) return "";
      const FD = JD.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return zD.j.test(FD) ? FD : ""
    }

    function yD(DD) {
      return "number" === typeof DD && Number.isSafeInteger(DD) && DD >= 0 ? DD : 0
    }

    function hD(DD) {
      var JD, FD, kD;
      const sD = "string" === typeof DD ? DD : "",
        UD = "" === sD ? null : null !== (JD = null === (FD = document.getElementById(sD)) || void 0 === FD ? void 0 : FD.closest(`[${jD.d}]`)) && void 0 !== JD ? JD : null,
        xD = null !== (kD = null === UD || void 0 === UD ? void 0 : UD.getAttribute(jD.d)) && void 0 !== kD ? kD : "";
      return {
        placement: zD.m.test(xD) ? xD : "",
        adUnit: ((null === UD || void 0 === UD ? void 0 : UD.id) || sD).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, zD._)
      }
    }
    class rD {
      constructor() {
        this.counts = new Map
      }
      add(DD) {
        const JD = JSON.stringify(DD),
          FD = this.counts.get(JD);
        void 0 === FD ? (this.counts.set(JD, {
          count: DD,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : FD.ads = Math.min(FD.ads + 1, zD.Y)
      }
      send() {
        for (const {
            count: DD,
            ads: JD
          }
          of this.counts.values())(0, tD.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...DD,
          count: JD
        });
        this.counts.clear()
      }
    }

    function GD(DD, JD) {
      return FD => {
        try {
          JD(FD)
        } catch (kD) {
          console.error(`AD: couldn't count ${DD}`, kD)
        }
      }
    }

    function BD(DD, JD, FD) {
      let kD = 0,
        sD = null;
      const UD = () => {
        sD = null;
        const xD = JD();
        "function" === typeof(null === xD || void 0 === xD ? void 0 : xD.push) ? xD.push(FD): ++kD < 120 ? sD = setTimeout(UD, 1e3) : console.warn(`AD: no ${DD} to count ads from`)
      };
      return UD(), () => {
        null !== sD && clearTimeout(sD)
      }
    }

    function LD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const JD = new rD;
      let FD = !1;
      const kD = GD("a Prebid win", (DD => {
          FD || function(DD, JD) {
            var FD;
            DD.add({
              ...hD(null === JD || void 0 === JD ? void 0 : JD.adUnitCode),
              source: "prebid",
              advertiserDomain: eD(null === JD || void 0 === JD || null === (FD = JD.meta) || void 0 === FD ? void 0 : FD.advertiserDomains),
              gptAdvertiserId: 0,
              gptOrderId: 0
            })
          }(JD, DD)
        })),
        sD = GD("a GPT render", (DD => {
          FD || function(DD, JD) {
            var FD, kD, sD, UD;
            !1 === (null === JD || void 0 === JD ? void 0 : JD.isEmpty) && DD.add({
              ...hD(null === (FD = JD.slot) || void 0 === FD || null === (kD = FD.getSlotElementId) || void 0 === kD ? void 0 : kD.call(FD)),
              source: "gpt",
              advertiserDomain: eD(null === (sD = JD.slot) || void 0 === sD || null === (UD = sD.getTargeting) || void 0 === UD ? void 0 : UD.call(sD, "hb_adomain")),
              gptAdvertiserId: yD(JD.advertiserId),
              gptOrderId: yD(JD.campaignId)
            })
          }(JD, DD)
        })),
        UD = BD("pbjs.que", (() => {
          var JD;
          return null === (JD = DD.pbjs) || void 0 === JD ? void 0 : JD.que
        }), GD("Prebid's wins: no listener", (() => {
          var JD, FD;
          null === (JD = DD.pbjs) || void 0 === JD || null === (FD = JD.onEvent) || void 0 === FD || FD.call(JD, "bidWon", kD)
        }))),
        xD = BD("googletag.cmd", (() => {
          var JD;
          return null === (JD = DD.googletag) || void 0 === JD ? void 0 : JD.cmd
        }), GD("GPT's renders: no listener", (() => {
          var JD, FD, kD, UD;
          null === (JD = DD.googletag) || void 0 === JD || null === (FD = JD.pubads) || void 0 === FD || null === (kD = (UD = FD.call(JD)).addEventListener) || void 0 === kD || kD.call(UD, "slotRenderEnded", sD)
        }))),
        dD = setInterval((() => {
          JD.send()
        }), 3e5),
        uD = (0, tD.onFlushingClientAnalyticsEvents)((() => {
          JD.send()
        }));
      return () => {
        FD || (FD = !0, UD(), xD(), clearInterval(dD), uD(), JD.send())
      }
    }
    var SD = FD(7384),
      fD = FD(7392),
      nD = FD(2466);
    const qD = "data-preroll-unseen";

    function ID() {
      const DD = document.getElementById(SD.h);
      if (null === DD) return () => {};
      let JD = !1,
        FD = null;
      const kD = () => {
          if (JD) return;
          ! function(DD) {
            const JD = DD.ownerDocument.defaultView;
            if (null === JD) return;
            const FD = (DD, kD) => {
              const sD = kD * (0, fD.e)(DD, JD),
                UD = sD < fD.g;
              UD !== DD.hasAttribute(qD) && (UD ? DD.setAttribute(qD, "") : DD.removeAttribute(qD));
              for (const JD of DD.children) FD(JD, sD)
            };
            FD(DD, 1)
          }(DD);
          const sD = null !== DD.firstElementChild && function() {
            if ((0, nD.h)()) return !0;
            const DD = (0, nD.e)();
            return null !== DD && performance.now() - DD.endedAt < 5e3
          }();
          sD && null === FD ? FD = setInterval(kD, 250) : sD || null === FD || (clearInterval(FD), FD = null)
        },
        sD = new MutationObserver(kD);
      return sD.observe(DD, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, nD.o)(kD), kD(), () => {
        JD = !0, sD.disconnect(), null !== FD && clearInterval(FD)
      }
    }
    var cD = FD(791),
      CD = FD(121);
    const ZD = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      VD = SD.k;
    class bD extends kD.d {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ZD, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, xD.canonicaliseZonesWhenIdle)(ZD), (0, dD.setUpGtag)({
            tcfCmp: !0
          }), ID(), await (0, UD.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void pD(window.__tcfapi);
            let DD = 0;
            const JD = window.setInterval((() => {
              DD++;
              const FD = window.__tcfapi;
              FD ? (window.clearInterval(JD), pD(FD)) : DD >= 150 && window.clearInterval(JD)
            }), 200)
          }(), "bloxd" === cD.siteUsed && (LD(), (0, sD.d)() && "1" === CD.currentUrl.getSearchParam("hash") && FD.e(342).then((() => FD(43811))).then((DD => {
            let {
              startVenatusHashedEmailId: JD
            } = DD;
            JD()
          })).catch((DD => {
            console.error("AD: Failed to load the hashed email ID:", DD)
          }))), new bD
      }
      playRewarded(DD, JD) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const FD = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: FD
            })
          })), window.adStartSoPause(DD, {
            onFailCb: JD
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), JD()
      }
      playVideoAd(DD, JD) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (JD ? ` (alias: ${JD})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: JD
          })
        })), window.adStartSoPause(DD)) : (DD(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(DD) {
        return (0, SD.c)(DD)
      }
      isVideoAdLayerShowing() {
        const DD = document.getElementById(SD.h);
        return null !== DD && DD.childElementCount > 0 && "none" !== getComputedStyle(DD).display
      }
      clearUnseenVideoAd() {
        const DD = document.getElementById(SD.h);
        if (null === DD) return;
        const JD = () => {
          null !== DD.firstChild && DD.replaceChildren(), "none" !== DD.style.display && (DD.style.display = "none")
        };
        JD(), this.stopKeepingCleared();
        const FD = new MutationObserver(JD);
        FD.observe(DD, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const kD = setTimeout((() => {
          this.stopKeepingCleared()
        }), VD);
        this.stopKeepingCleared = () => {
          FD.disconnect(), clearTimeout(kD), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(DD) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: JD,
          alias: FD
        } = DD;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: JD,
            alias: FD
          })
        })), console.log("AD: Requested aip banner", document.getElementById(DD.divId), FD ? `(alias: ${FD})` : "")
      }
      clearBanner(DD) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(DD.divId)
        })), console.log(`AD: Clearing aip banner ad ${DD.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(DD, JD) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(DD.divId, JD)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(DD, JD) {
            JD.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7384: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => LD,
      e: () => jD,
      h: () => sD,
      i: () => tD,
      k: () => rD
    });
    var kD = FD(7392);
    const sD = "preroll",
      UD = "PrerollWaiting",
      xD = 1e4,
      dD = /click the play icon/i,
      uD = 200;
    let pD = 0,
      zD = null;

    function jD() {
      return {
        waiting: pD > 0,
        newest: zD
      }
    }

    function tD() {
      const DD = document.getElementById(sD);
      return null === DD ? null : eD(DD).filter(yD).map((DD => ({
        width: DD.clientWidth,
        height: DD.clientHeight,
        state: DD.ended ? "ended" : hD(DD) ? "playing" : "paused",
        playedS: DD.currentTime
      })))
    }

    function eD(DD) {
      const JD = [...DD.querySelectorAll("video")];
      for (const FD of DD.querySelectorAll("iframe")) {
        let DD = null;
        try {
          DD = FD.contentDocument
        } catch {}
        null !== DD && JD.push(...eD(DD))
      }
      return JD
    }

    function yD(DD) {
      return DD.clientWidth > 1 && DD.clientHeight > 1
    }

    function hD(DD) {
      return !DD.paused && DD.currentTime > 0
    }
    const rD = 6e4,
      GD = 1e3,
      BD = 5e3;

    function LD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rD;
      const jD = document.getElementById(sD);
      if (null === jD) return DD(!0), () => {};
      const tD = {
        opened: null,
        shown: null
      };
      zD = tD;
      let LD = !1;
      const SD = DD => {
        LD || (LD = !0, tD.opened = {
          why: DD,
          at: performance.now()
        }, clearTimeout(RD), pD--, 0 === pD && jD.classList.remove(UD))
      };
      let fD = !1;
      const nD = JD => {
          if (fD) return;
          fD = !0, clearInterval(mD), clearTimeout(HD), iD.disconnect(), cD.clear();
          for (const DD of YD) DD.removeEventListener("resize", ED);
          window.removeEventListener("orientationchange", ED), VD.abort();
          const FD = LD;
          SD(JD), "ended" !== JD && (FD && (tD.shown = {
            why: JD,
            at: performance.now()
          }), DD(!0))
        },
        qD = new WeakSet,
        ID = new WeakSet,
        cD = new Set,
        CD = DD => {
          iD.observe(DD, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ZD = new WeakSet,
        VD = new AbortController,
        bD = DD => {
          if (fD) return;
          ZD.has(DD) || (ZD.add(DD), DD.addEventListener("load", (() => {
            bD(DD)
          }), {
            signal: VD.signal
          }));
          let JD = null;
          try {
            JD = DD.contentDocument
          } catch {}
          if (null !== JD && !cD.has(JD)) {
            cD.add(JD), CD(JD);
            for (const DD of JD.querySelectorAll("iframe")) bD(DD)
          }
        },
        TD = DD => {
          let JD = !1;
          for (const sD of DD) {
            var FD;
            "characterData" === sD.type && dD.test(null !== (FD = sD.target.textContent) && void 0 !== FD ? FD : "") && (JD = !0), "attributes" === sD.type && (null === sD.oldValue || sD.target.hasAttribute("autoplay") || qD.add(sD.target));
            for (const DD of sD.addedNodes) {
              var kD;
              if (dD.test(null !== (kD = DD.textContent) && void 0 !== kD ? kD : "") && (JD = !0), "IFRAME" === DD.nodeName) bD(DD);
              else if (DD.nodeType === Node.ELEMENT_NODE)
                for (const JD of DD.querySelectorAll("iframe")) bD(JD)
            }
          }
          JD && nD("clickToPlay")
        },
        iD = new MutationObserver(TD);
      CD(jD);
      for (const kD of jD.querySelectorAll("iframe")) bD(kD);
      pD++, jD.classList.add(UD);
      const mD = setInterval((() => {
        if (TD(iD.takeRecords()), !fD) {
          for (const DD of jD.querySelectorAll("iframe")) bD(DD);
          if ((0, kD.d)(jD)) nD("frame");
          else
            for (const DD of eD(jD))
              if (DD.autoplay ? ID.add(DD) : ID.has(DD) && qD.add(DD), yD(DD) && (hD(DD) || qD.has(DD) && !DD.autoplay)) return void nD("video")
        }
      }), uD);
      let KD = -1 / 0;
      const ED = () => {
          KD = Date.now()
        },
        YD = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const kD of YD) kD.addEventListener("resize", ED);
      window.addEventListener("orientationchange", ED);
      const MD = Date.now(),
        ND = MD + JD + BD,
        aD = () => {
          const JD = KD + GD - Date.now();
          JD > 0 && Date.now() < ND ? RD = setTimeout(aD, Math.min(JD, ND - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-MD)/1e3}s, letting it take clicks`), SD("bound"), DD(!1))
        };
      let RD = setTimeout(aD, JD);
      const HD = setTimeout((() => {
        nD("ended")
      }), Math.max(JD, FD));
      return () => {
        nD("ended")
      }
    }
  },
  7392: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      e: () => UD,
      g: () => kD
    });
    const kD = .05,
      sD = .25;

    function UD(DD, JD) {
      const FD = Number.parseFloat(JD.getComputedStyle(DD).opacity);
      return Number.isNaN(FD) ? 1 : FD
    }

    function xD(DD, JD, FD) {
      let kD = 1,
        sD = DD;
      for (; null !== sD;) kD *= UD(sD, FD), sD = sD === JD ? null : sD.parentElement;
      return kD
    }

    function dD(DD) {
      const JD = DD.ownerDocument.defaultView;
      if (null === JD) return !1;
      const FD = JD.innerWidth * JD.innerHeight * sD;
      for (const sD of DD.querySelectorAll("iframe")) {
        var UD;
        if (!(sD.clientWidth * sD.clientHeight < FD || !1 === (null === (UD = sD.checkVisibility) || void 0 === UD ? void 0 : UD.call(sD, {
            visibilityProperty: !0
          }))) && xD(sD, DD, JD) >= kD) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);