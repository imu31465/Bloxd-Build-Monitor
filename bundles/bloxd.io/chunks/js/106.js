export const id = 106;
export const ids = [106];
export const modules = {
  9354: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      AdinPlaySdkAdaptor: () => mO
    });
    var kO = EO(1608),
      LO = EO(373),
      zO = EO(1339),
      nO = EO(815),
      dO = EO(5509),
      BO = EO(5514);

    function HO(OO) {
      let yO = 0;
      OO("addEventListener", 2, ((OO, EO) => {
        if (!EO) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === OO.gdprApplies && (0, dO.noteNoGdprChoiceComing)();
        const kO = function(OO) {
          const yO = "useractioncomplete" === OO.eventStatus || "tcloaded" === OO.eventStatus && !!OO.tcString;
          return OO.gdprApplies && yO ? BO.b.every((yO => !0 === OO.purpose.consents[yO])) : null
        }(OO);
        if (null === kO) return;
        const LO = ++yO;
        if (!kO) return void(0, dO.updateAnalyticsConsent)(!1);
        const zO = window.__tcfapi;
        zO ? zO("getNonIABVendorConsents", 2, ((OO, EO) => {
          var kO;
          LO === yO && (0, dO.updateAnalyticsConsent)(EO && !0 === (null === (kO = OO.nonIabVendorConsents) || void 0 === kO ? void 0 : kO[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var QO = EO(803),
      hO = EO(5629),
      VO = EO(1807);

    function tO(OO) {
      const yO = Array.isArray(OO) ? OO.flat(2)[0] : void 0;
      if ("string" !== typeof yO) return "";
      const EO = yO.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return QO.h.test(EO) ? EO : ""
    }

    function gO(OO) {
      return "number" === typeof OO && Number.isSafeInteger(OO) && OO >= 0 ? OO : 0
    }

    function wO(OO) {
      var yO, EO, kO;
      const LO = "string" === typeof OO ? OO : "",
        zO = "" === LO ? null : null !== (yO = null === (EO = document.getElementById(LO)) || void 0 === EO ? void 0 : EO.closest(`[${hO.d}]`)) && void 0 !== yO ? yO : null,
        nO = null !== (kO = null === zO || void 0 === zO ? void 0 : zO.getAttribute(hO.d)) && void 0 !== kO ? kO : "";
      return {
        placement: QO.l.test(nO) ? nO : "",
        adUnit: ((null === zO || void 0 === zO ? void 0 : zO.id) || LO).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, QO.eb)
      }
    }
    class bO {
      constructor() {
        this.counts = new Map
      }
      add(OO) {
        const yO = JSON.stringify(OO),
          EO = this.counts.get(yO);
        void 0 === EO ? (this.counts.set(yO, {
          count: OO,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : EO.ads = Math.min(EO.ads + 1, QO.ab)
      }
      send() {
        for (const {
            count: OO,
            ads: yO
          }
          of this.counts.values())(0, VO.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...OO,
          count: yO
        });
        this.counts.clear()
      }
    }

    function DO(OO, yO) {
      return EO => {
        try {
          yO(EO)
        } catch (kO) {
          console.error(`AD: couldn't count ${OO}`, kO)
        }
      }
    }

    function UO(OO, yO, EO) {
      let kO = 0,
        LO = null;
      const zO = () => {
        LO = null;
        const nO = yO();
        "function" === typeof(null === nO || void 0 === nO ? void 0 : nO.push) ? nO.push(EO): ++kO < 120 ? LO = setTimeout(zO, 1e3) : console.warn(`AD: no ${OO} to count ads from`)
      };
      return zO(), () => {
        null !== LO && clearTimeout(LO)
      }
    }

    function RO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const yO = new bO;
      let EO = !1;
      const kO = DO("a Prebid win", (OO => {
          EO || function(OO, yO) {
            var EO;
            OO.add({
              ...wO(null === yO || void 0 === yO ? void 0 : yO.adUnitCode),
              source: "prebid",
              advertiserDomain: tO(null === yO || void 0 === yO || null === (EO = yO.meta) || void 0 === EO ? void 0 : EO.advertiserDomains),
              gptAdvertiserId: 0,
              gptOrderId: 0
            })
          }(yO, OO)
        })),
        LO = DO("a GPT render", (OO => {
          EO || function(OO, yO) {
            var EO, kO, LO, zO;
            !1 === (null === yO || void 0 === yO ? void 0 : yO.isEmpty) && OO.add({
              ...wO(null === (EO = yO.slot) || void 0 === EO || null === (kO = EO.getSlotElementId) || void 0 === kO ? void 0 : kO.call(EO)),
              source: "gpt",
              advertiserDomain: tO(null === (LO = yO.slot) || void 0 === LO || null === (zO = LO.getTargeting) || void 0 === zO ? void 0 : zO.call(LO, "hb_adomain")),
              gptAdvertiserId: gO(yO.advertiserId),
              gptOrderId: gO(yO.campaignId)
            })
          }(yO, OO)
        })),
        zO = UO("pbjs.que", (() => {
          var yO;
          return null === (yO = OO.pbjs) || void 0 === yO ? void 0 : yO.que
        }), DO("Prebid's wins: no listener", (() => {
          var yO, EO;
          null === (yO = OO.pbjs) || void 0 === yO || null === (EO = yO.onEvent) || void 0 === EO || EO.call(yO, "bidWon", kO)
        }))),
        nO = UO("googletag.cmd", (() => {
          var yO;
          return null === (yO = OO.googletag) || void 0 === yO ? void 0 : yO.cmd
        }), DO("GPT's renders: no listener", (() => {
          var yO, EO, kO, zO;
          null === (yO = OO.googletag) || void 0 === yO || null === (EO = yO.pubads) || void 0 === EO || null === (kO = (zO = EO.call(yO)).addEventListener) || void 0 === kO || kO.call(zO, "slotRenderEnded", LO)
        }))),
        dO = setInterval((() => {
          yO.send()
        }), 3e5),
        BO = (0, VO.onFlushingClientAnalyticsEvents)((() => {
          yO.send()
        }));
      return () => {
        EO || (EO = !0, zO(), nO(), clearInterval(dO), BO(), yO.send())
      }
    }
    var KO = EO(7116),
      cO = EO(7119),
      FO = EO(2131);
    const fO = "data-preroll-unseen";

    function GO() {
      const OO = document.getElementById(KO.j);
      if (null === OO) return () => {};
      let yO = !1,
        EO = null;
      const kO = () => {
          if (yO) return;
          ! function(OO) {
            const yO = OO.ownerDocument.defaultView;
            if (null === yO) return;
            const EO = (OO, kO) => {
              const LO = kO * (0, cO.e)(OO, yO),
                zO = LO < cO.i;
              zO !== OO.hasAttribute(fO) && (zO ? OO.setAttribute(fO, "") : OO.removeAttribute(fO));
              for (const yO of OO.children) EO(yO, LO)
            };
            EO(OO, 1)
          }(OO);
          const LO = null !== OO.firstElementChild && function() {
            if ((0, FO.d)()) return !0;
            const OO = (0, FO.c)();
            return null !== OO && performance.now() - OO.endedAt < 5e3
          }();
          LO && null === EO ? EO = setInterval(kO, 250) : LO || null === EO || (clearInterval(EO), EO = null)
        },
        LO = new MutationObserver(kO);
      return LO.observe(OO, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, FO.m)(kO), kO(), () => {
        yO = !0, LO.disconnect(), null !== EO && clearInterval(EO)
      }
    }
    var ZO = EO(741),
      vO = EO(104);
    const JO = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      pO = KO.p;
    class mO extends kO.c {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = JO, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, nO.canonicaliseZonesWhenIdle)(JO), (0, dO.setUpGtag)({
            tcfCmp: !0
          }), GO(), await (0, zO.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void HO(window.__tcfapi);
            let OO = 0;
            const yO = window.setInterval((() => {
              OO++;
              const EO = window.__tcfapi;
              EO ? (window.clearInterval(yO), HO(EO)) : OO >= 150 && window.clearInterval(yO)
            }), 200)
          }(), "bloxd" === ZO.siteUsed && (RO(), (0, LO.f)() && "1" === vO.currentUrl.getSearchParam("hash") && EO.e(328).then((() => EO(42776))).then((OO => {
            let {
              startVenatusHashedEmailId: yO
            } = OO;
            yO()
          })).catch((OO => {
            console.error("AD: Failed to load the hashed email ID:", OO)
          }))), new mO
      }
      playRewarded(OO, yO) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const EO = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: EO
            })
          })), window.adStartSoPause(OO, {
            onFailCb: yO
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), yO()
      }
      playVideoAd(OO, yO) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (yO ? ` (alias: ${yO})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: yO
          })
        })), window.adStartSoPause(OO)) : (OO(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(OO) {
        return (0, KO.d)(OO)
      }
      isVideoAdLayerShowing() {
        const OO = document.getElementById(KO.j);
        return null !== OO && OO.childElementCount > 0 && "none" !== getComputedStyle(OO).display
      }
      clearUnseenVideoAd() {
        const OO = document.getElementById(KO.j);
        if (null === OO) return;
        const yO = () => {
          null !== OO.firstChild && OO.replaceChildren(), "none" !== OO.style.display && (OO.style.display = "none")
        };
        yO(), this.stopKeepingCleared();
        const EO = new MutationObserver(yO);
        EO.observe(OO, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const kO = setTimeout((() => {
          this.stopKeepingCleared()
        }), pO);
        this.stopKeepingCleared = () => {
          EO.disconnect(), clearTimeout(kO), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(OO) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: yO,
          alias: EO
        } = OO;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: yO,
            alias: EO
          })
        })), console.log("AD: Requested aip banner", document.getElementById(OO.divId), EO ? `(alias: ${EO})` : "")
      }
      clearBanner(OO) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(OO.divId)
        })), console.log(`AD: Clearing aip banner ad ${OO.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(OO, yO) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(OO.divId, yO)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(OO, yO) {
            yO.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7116: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => RO,
      g: () => hO,
      j: () => LO,
      n: () => VO,
      p: () => bO
    });
    var kO = EO(7119);
    const LO = "preroll",
      zO = "PrerollWaiting",
      nO = 1e4,
      dO = /click the play icon/i,
      BO = 200;
    let HO = 0,
      QO = null;

    function hO() {
      return {
        waiting: HO > 0,
        newest: QO
      }
    }

    function VO() {
      const OO = document.getElementById(LO);
      return null === OO ? null : tO(OO).filter(gO).map((OO => ({
        width: OO.clientWidth,
        height: OO.clientHeight,
        state: OO.ended ? "ended" : wO(OO) ? "playing" : "paused",
        playedS: OO.currentTime
      })))
    }

    function tO(OO) {
      const yO = [...OO.querySelectorAll("video")];
      for (const EO of OO.querySelectorAll("iframe")) {
        let OO = null;
        try {
          OO = EO.contentDocument
        } catch {}
        null !== OO && yO.push(...tO(OO))
      }
      return yO
    }

    function gO(OO) {
      return OO.clientWidth > 1 && OO.clientHeight > 1
    }

    function wO(OO) {
      return !OO.paused && OO.currentTime > 0
    }
    const bO = 6e4,
      DO = 1e3,
      UO = 5e3;

    function RO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bO;
      const hO = document.getElementById(LO);
      if (null === hO) return OO(!0), () => {};
      const VO = {
        opened: null,
        shown: null
      };
      QO = VO;
      let RO = !1;
      const KO = OO => {
        RO || (RO = !0, VO.opened = {
          why: OO,
          at: performance.now()
        }, clearTimeout(NO), HO--, 0 === HO && hO.classList.remove(zO))
      };
      let cO = !1;
      const FO = yO => {
          if (cO) return;
          cO = !0, clearInterval(oO), clearTimeout(IO), sO.disconnect(), ZO.clear();
          for (const OO of TO) OO.removeEventListener("resize", lO);
          window.removeEventListener("orientationchange", lO), pO.abort();
          const EO = RO;
          KO(yO), "ended" !== yO && (EO && (VO.shown = {
            why: yO,
            at: performance.now()
          }), OO(!0))
        },
        fO = new WeakSet,
        GO = new WeakSet,
        ZO = new Set,
        vO = OO => {
          sO.observe(OO, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        JO = new WeakSet,
        pO = new AbortController,
        mO = OO => {
          if (cO) return;
          JO.has(OO) || (JO.add(OO), OO.addEventListener("load", (() => {
            mO(OO)
          }), {
            signal: pO.signal
          }));
          let yO = null;
          try {
            yO = OO.contentDocument
          } catch {}
          if (null !== yO && !ZO.has(yO)) {
            ZO.add(yO), vO(yO);
            for (const OO of yO.querySelectorAll("iframe")) mO(OO)
          }
        },
        jO = OO => {
          let yO = !1;
          for (const LO of OO) {
            var EO;
            "characterData" === LO.type && dO.test(null !== (EO = LO.target.textContent) && void 0 !== EO ? EO : "") && (yO = !0), "attributes" === LO.type && (null === LO.oldValue || LO.target.hasAttribute("autoplay") || fO.add(LO.target));
            for (const OO of LO.addedNodes) {
              var kO;
              if (dO.test(null !== (kO = OO.textContent) && void 0 !== kO ? kO : "") && (yO = !0), "IFRAME" === OO.nodeName) mO(OO);
              else if (OO.nodeType === Node.ELEMENT_NODE)
                for (const yO of OO.querySelectorAll("iframe")) mO(yO)
            }
          }
          yO && FO("clickToPlay")
        },
        sO = new MutationObserver(jO);
      vO(hO);
      for (const kO of hO.querySelectorAll("iframe")) mO(kO);
      HO++, hO.classList.add(zO);
      const oO = setInterval((() => {
        if (jO(sO.takeRecords()), !cO) {
          for (const OO of hO.querySelectorAll("iframe")) mO(OO);
          if ((0, kO.c)(hO)) FO("frame");
          else
            for (const OO of tO(hO))
              if (OO.autoplay ? GO.add(OO) : GO.has(OO) && fO.add(OO), gO(OO) && (wO(OO) || fO.has(OO) && !OO.autoplay)) return void FO("video")
        }
      }), BO);
      let iO = -1 / 0;
      const lO = () => {
          iO = Date.now()
        },
        TO = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const kO of TO) kO.addEventListener("resize", lO);
      window.addEventListener("orientationchange", lO);
      const uO = Date.now(),
        qO = uO + yO + UO,
        xO = () => {
          const yO = iO + DO - Date.now();
          yO > 0 && Date.now() < qO ? NO = setTimeout(xO, Math.min(yO, qO - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-uO)/1e3}s, letting it take clicks`), KO("bound"), OO(!1))
        };
      let NO = setTimeout(xO, yO);
      const IO = setTimeout((() => {
        FO("ended")
      }), Math.max(yO, EO));
      return () => {
        FO("ended")
      }
    }
  },
  7119: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      e: () => zO,
      i: () => kO
    });
    const kO = .05,
      LO = .25;

    function zO(OO, yO) {
      const EO = Number.parseFloat(yO.getComputedStyle(OO).opacity);
      return Number.isNaN(EO) ? 1 : EO
    }

    function nO(OO, yO, EO) {
      let kO = 1,
        LO = OO;
      for (; null !== LO;) kO *= zO(LO, EO), LO = LO === yO ? null : LO.parentElement;
      return kO
    }

    function dO(OO) {
      const yO = OO.ownerDocument.defaultView;
      if (null === yO) return !1;
      const EO = yO.innerWidth * yO.innerHeight * LO;
      for (const LO of OO.querySelectorAll("iframe")) {
        var zO;
        if (!(LO.clientWidth * LO.clientHeight < EO || !1 === (null === (zO = LO.checkVisibility) || void 0 === zO ? void 0 : zO.call(LO, {
            visibilityProperty: !0
          }))) && nO(LO, OO, yO) >= kO) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);