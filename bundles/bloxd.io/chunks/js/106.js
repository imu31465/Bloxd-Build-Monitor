export const id = 106;
export const ids = [106];
export const modules = {
  9600: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      AdinPlaySdkAdaptor: () => wY
    });
    var lY = bY(1763),
      HY = bY(410),
      vY = bY(1497),
      qY = bY(916),
      BY = bY(5628),
      VY = bY(5636);

    function yY(YY) {
      let QY = 0;
      YY("addEventListener", 2, ((YY, bY) => {
        if (!bY) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === YY.gdprApplies && (0, BY.noteNoGdprChoiceComing)();
        const lY = function(YY) {
          const QY = "useractioncomplete" === YY.eventStatus || "tcloaded" === YY.eventStatus && !!YY.tcString;
          return YY.gdprApplies && QY ? VY.b.every((QY => !0 === YY.purpose.consents[QY])) : null
        }(YY);
        if (null === lY) return;
        const HY = ++QY;
        if (!lY) return void(0, BY.updateAnalyticsConsent)(!1);
        const vY = window.__tcfapi;
        vY ? vY("getNonIABVendorConsents", 2, ((YY, bY) => {
          var lY;
          HY === QY && (0, BY.updateAnalyticsConsent)(bY && !0 === (null === (lY = YY.nonIabVendorConsents) || void 0 === lY ? void 0 : lY[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var pY = bY(898),
      ZY = bY(5752),
      fY = bY(1951);

    function CY(YY) {
      const QY = Array.isArray(YY) ? YY.flat(2)[0] : void 0;
      if ("string" !== typeof QY) return "";
      const bY = QY.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return pY.j.test(bY) ? bY : ""
    }

    function oY(YY) {
      return "number" === typeof YY && Number.isSafeInteger(YY) && YY >= 0 ? YY : 0
    }

    function FY(YY) {
      var QY, bY, lY;
      const HY = "string" === typeof YY ? YY : "",
        vY = "" === HY ? null : null !== (QY = null === (bY = document.getElementById(HY)) || void 0 === bY ? void 0 : bY.closest(`[${ZY.d}]`)) && void 0 !== QY ? QY : null,
        qY = null !== (lY = null === vY || void 0 === vY ? void 0 : vY.getAttribute(ZY.d)) && void 0 !== lY ? lY : "";
      return {
        placement: pY.m.test(qY) ? qY : "",
        adUnit: ((null === vY || void 0 === vY ? void 0 : vY.id) || HY).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, pY.V)
      }
    }
    class xY {
      constructor() {
        this.counts = new Map
      }
      add(YY) {
        const QY = JSON.stringify(YY),
          bY = this.counts.get(QY);
        void 0 === bY ? (this.counts.set(QY, {
          count: YY,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : bY.ads = Math.min(bY.ads + 1, pY.T)
      }
      send() {
        for (const {
            count: YY,
            ads: QY
          }
          of this.counts.values())(0, fY.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...YY,
          count: QY
        });
        this.counts.clear()
      }
    }

    function KY(YY, QY) {
      return bY => {
        try {
          QY(bY)
        } catch (lY) {
          console.error(`AD: couldn't count ${YY}`, lY)
        }
      }
    }

    function eY(YY, QY, bY) {
      let lY = 0,
        HY = null;
      const vY = () => {
        HY = null;
        const qY = QY();
        "function" === typeof(null === qY || void 0 === qY ? void 0 : qY.push) ? qY.push(bY): ++lY < 120 ? HY = setTimeout(vY, 1e3) : console.warn(`AD: no ${YY} to count ads from`)
      };
      return vY(), () => {
        null !== HY && clearTimeout(HY)
      }
    }

    function DY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const QY = new xY;
      let bY = !1;
      const lY = KY("a Prebid win", (YY => {
          bY || function(YY, QY) {
            var bY;
            YY.add({
              ...FY(null === QY || void 0 === QY ? void 0 : QY.adUnitCode),
              source: "prebid",
              advertiserDomain: CY(null === QY || void 0 === QY || null === (bY = QY.meta) || void 0 === bY ? void 0 : bY.advertiserDomains),
              gptAdvertiserId: 0,
              gptOrderId: 0
            })
          }(QY, YY)
        })),
        HY = KY("a GPT render", (YY => {
          bY || function(YY, QY) {
            var bY, lY, HY, vY;
            !1 === (null === QY || void 0 === QY ? void 0 : QY.isEmpty) && YY.add({
              ...FY(null === (bY = QY.slot) || void 0 === bY || null === (lY = bY.getSlotElementId) || void 0 === lY ? void 0 : lY.call(bY)),
              source: "gpt",
              advertiserDomain: CY(null === (HY = QY.slot) || void 0 === HY || null === (vY = HY.getTargeting) || void 0 === vY ? void 0 : vY.call(HY, "hb_adomain")),
              gptAdvertiserId: oY(QY.advertiserId),
              gptOrderId: oY(QY.campaignId)
            })
          }(QY, YY)
        })),
        vY = eY("pbjs.que", (() => {
          var QY;
          return null === (QY = YY.pbjs) || void 0 === QY ? void 0 : QY.que
        }), KY("Prebid's wins: no listener", (() => {
          var QY, bY;
          null === (QY = YY.pbjs) || void 0 === QY || null === (bY = QY.onEvent) || void 0 === bY || bY.call(QY, "bidWon", lY)
        }))),
        qY = eY("googletag.cmd", (() => {
          var QY;
          return null === (QY = YY.googletag) || void 0 === QY ? void 0 : QY.cmd
        }), KY("GPT's renders: no listener", (() => {
          var QY, bY, lY, vY;
          null === (QY = YY.googletag) || void 0 === QY || null === (bY = QY.pubads) || void 0 === bY || null === (lY = (vY = bY.call(QY)).addEventListener) || void 0 === lY || lY.call(vY, "slotRenderEnded", HY)
        }))),
        BY = setInterval((() => {
          QY.send()
        }), 3e5),
        VY = (0, fY.onFlushingClientAnalyticsEvents)((() => {
          QY.send()
        }));
      return () => {
        bY || (bY = !0, vY(), qY(), clearInterval(BY), VY(), QY.send())
      }
    }
    var GY = bY(7322),
      AY = bY(7330),
      LY = bY(2280);
    const mY = "data-preroll-unseen";

    function PY() {
      const YY = document.getElementById(GY.j);
      if (null === YY) return () => {};
      let QY = !1,
        bY = null;
      const lY = () => {
          if (QY) return;
          ! function(YY) {
            const QY = YY.ownerDocument.defaultView;
            if (null === QY) return;
            const bY = (YY, lY) => {
              const HY = lY * (0, AY.d)(YY, QY),
                vY = HY < AY.f;
              vY !== YY.hasAttribute(mY) && (vY ? YY.setAttribute(mY, "") : YY.removeAttribute(mY));
              for (const QY of YY.children) bY(QY, HY)
            };
            bY(YY, 1)
          }(YY);
          const HY = null !== YY.firstElementChild && function() {
            if ((0, LY.f)()) return !0;
            const YY = (0, LY.c)();
            return null !== YY && performance.now() - YY.endedAt < 5e3
          }();
          HY && null === bY ? bY = setInterval(lY, 250) : HY || null === bY || (clearInterval(bY), bY = null)
        },
        HY = new MutationObserver(lY);
      return HY.observe(YY, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, LY.o)(lY), lY(), () => {
        QY = !0, HY.disconnect(), null !== bY && clearInterval(bY)
      }
    }
    var rY = bY(802),
      jY = bY(118);
    const cY = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      hY = GY.o;
    class wY extends lY.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = cY, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, qY.canonicaliseZonesWhenIdle)(cY), (0, BY.setUpGtag)({
            tcfCmp: !0
          }), PY(), await (0, vY.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void yY(window.__tcfapi);
            let YY = 0;
            const QY = window.setInterval((() => {
              YY++;
              const bY = window.__tcfapi;
              bY ? (window.clearInterval(QY), yY(bY)) : YY >= 150 && window.clearInterval(QY)
            }), 200)
          }(), "bloxd" === rY.siteUsed && (DY(), (0, HY.h)() && "1" === jY.currentUrl.getSearchParam("hash") && bY.e(328).then((() => bY(43137))).then((YY => {
            let {
              startVenatusHashedEmailId: QY
            } = YY;
            QY()
          })).catch((YY => {
            console.error("AD: Failed to load the hashed email ID:", YY)
          }))), new wY
      }
      playRewarded(YY, QY) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const bY = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: bY
            })
          })), window.adStartSoPause(YY, {
            onFailCb: QY
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), QY()
      }
      playVideoAd(YY, QY) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (QY ? ` (alias: ${QY})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: QY
          })
        })), window.adStartSoPause(YY)) : (YY(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(YY) {
        return (0, GY.d)(YY)
      }
      isVideoAdLayerShowing() {
        const YY = document.getElementById(GY.j);
        return null !== YY && YY.childElementCount > 0 && "none" !== getComputedStyle(YY).display
      }
      clearUnseenVideoAd() {
        const YY = document.getElementById(GY.j);
        if (null === YY) return;
        const QY = () => {
          null !== YY.firstChild && YY.replaceChildren(), "none" !== YY.style.display && (YY.style.display = "none")
        };
        QY(), this.stopKeepingCleared();
        const bY = new MutationObserver(QY);
        bY.observe(YY, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const lY = setTimeout((() => {
          this.stopKeepingCleared()
        }), hY);
        this.stopKeepingCleared = () => {
          bY.disconnect(), clearTimeout(lY), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(YY) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: QY,
          alias: bY
        } = YY;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: QY,
            alias: bY
          })
        })), console.log("AD: Requested aip banner", document.getElementById(YY.divId), bY ? `(alias: ${bY})` : "")
      }
      clearBanner(YY) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(YY.divId)
        })), console.log(`AD: Clearing aip banner ad ${YY.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(YY, QY) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(YY.divId, QY)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(YY, QY) {
            QY.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7322: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => DY,
      g: () => ZY,
      j: () => HY,
      n: () => fY,
      o: () => xY
    });
    var lY = bY(7330);
    const HY = "preroll",
      vY = "PrerollWaiting",
      qY = 1e4,
      BY = /click the play icon/i,
      VY = 200;
    let yY = 0,
      pY = null;

    function ZY() {
      return {
        waiting: yY > 0,
        newest: pY
      }
    }

    function fY() {
      const YY = document.getElementById(HY);
      return null === YY ? null : CY(YY).filter(oY).map((YY => ({
        width: YY.clientWidth,
        height: YY.clientHeight,
        state: YY.ended ? "ended" : FY(YY) ? "playing" : "paused",
        playedS: YY.currentTime
      })))
    }

    function CY(YY) {
      const QY = [...YY.querySelectorAll("video")];
      for (const bY of YY.querySelectorAll("iframe")) {
        let YY = null;
        try {
          YY = bY.contentDocument
        } catch {}
        null !== YY && QY.push(...CY(YY))
      }
      return QY
    }

    function oY(YY) {
      return YY.clientWidth > 1 && YY.clientHeight > 1
    }

    function FY(YY) {
      return !YY.paused && YY.currentTime > 0
    }
    const xY = 6e4,
      KY = 1e3,
      eY = 5e3;

    function DY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xY;
      const ZY = document.getElementById(HY);
      if (null === ZY) return YY(!0), () => {};
      const fY = {
        opened: null,
        shown: null
      };
      pY = fY;
      let DY = !1;
      const GY = YY => {
        DY || (DY = !0, fY.opened = {
          why: YY,
          at: performance.now()
        }, clearTimeout(UY), yY--, 0 === yY && ZY.classList.remove(vY))
      };
      let AY = !1;
      const LY = QY => {
          if (AY) return;
          AY = !0, clearInterval(zY), clearTimeout(NY), gY.disconnect(), rY.clear();
          for (const YY of OY) YY.removeEventListener("resize", uY);
          window.removeEventListener("orientationchange", uY), hY.abort();
          const bY = DY;
          GY(QY), "ended" !== QY && (bY && (fY.shown = {
            why: QY,
            at: performance.now()
          }), YY(!0))
        },
        mY = new WeakSet,
        PY = new WeakSet,
        rY = new Set,
        jY = YY => {
          gY.observe(YY, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        cY = new WeakSet,
        hY = new AbortController,
        wY = YY => {
          if (AY) return;
          cY.has(YY) || (cY.add(YY), YY.addEventListener("load", (() => {
            wY(YY)
          }), {
            signal: hY.signal
          }));
          let QY = null;
          try {
            QY = YY.contentDocument
          } catch {}
          if (null !== QY && !rY.has(QY)) {
            rY.add(QY), jY(QY);
            for (const YY of QY.querySelectorAll("iframe")) wY(YY)
          }
        },
        dY = YY => {
          let QY = !1;
          for (const HY of YY) {
            var bY;
            "characterData" === HY.type && BY.test(null !== (bY = HY.target.textContent) && void 0 !== bY ? bY : "") && (QY = !0), "attributes" === HY.type && (null === HY.oldValue || HY.target.hasAttribute("autoplay") || mY.add(HY.target));
            for (const YY of HY.addedNodes) {
              var lY;
              if (BY.test(null !== (lY = YY.textContent) && void 0 !== lY ? lY : "") && (QY = !0), "IFRAME" === YY.nodeName) wY(YY);
              else if (YY.nodeType === Node.ELEMENT_NODE)
                for (const QY of YY.querySelectorAll("iframe")) wY(QY)
            }
          }
          QY && LY("clickToPlay")
        },
        gY = new MutationObserver(dY);
      jY(ZY);
      for (const lY of ZY.querySelectorAll("iframe")) wY(lY);
      yY++, ZY.classList.add(vY);
      const zY = setInterval((() => {
        if (dY(gY.takeRecords()), !AY) {
          for (const YY of ZY.querySelectorAll("iframe")) wY(YY);
          if ((0, lY.b)(ZY)) LY("frame");
          else
            for (const YY of CY(ZY))
              if (YY.autoplay ? PY.add(YY) : PY.has(YY) && mY.add(YY), oY(YY) && (FY(YY) || mY.has(YY) && !YY.autoplay)) return void LY("video")
        }
      }), VY);
      let iY = -1 / 0;
      const uY = () => {
          iY = Date.now()
        },
        OY = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const lY of OY) lY.addEventListener("resize", uY);
      window.addEventListener("orientationchange", uY);
      const WY = Date.now(),
        tY = WY + QY + eY,
        EY = () => {
          const QY = iY + KY - Date.now();
          QY > 0 && Date.now() < tY ? UY = setTimeout(EY, Math.min(QY, tY - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-WY)/1e3}s, letting it take clicks`), GY("bound"), YY(!1))
        };
      let UY = setTimeout(EY, QY);
      const NY = setTimeout((() => {
        LY("ended")
      }), Math.max(QY, bY));
      return () => {
        LY("ended")
      }
    }
  },
  7330: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => BY,
      d: () => vY,
      f: () => lY
    });
    const lY = .05,
      HY = .25;

    function vY(YY, QY) {
      const bY = Number.parseFloat(QY.getComputedStyle(YY).opacity);
      return Number.isNaN(bY) ? 1 : bY
    }

    function qY(YY, QY, bY) {
      let lY = 1,
        HY = YY;
      for (; null !== HY;) lY *= vY(HY, bY), HY = HY === QY ? null : HY.parentElement;
      return lY
    }

    function BY(YY) {
      const QY = YY.ownerDocument.defaultView;
      if (null === QY) return !1;
      const bY = QY.innerWidth * QY.innerHeight * HY;
      for (const HY of YY.querySelectorAll("iframe")) {
        var vY;
        if (!(HY.clientWidth * HY.clientHeight < bY || !1 === (null === (vY = HY.checkVisibility) || void 0 === vY ? void 0 : vY.call(HY, {
            visibilityProperty: !0
          }))) && qY(HY, YY, QY) >= lY) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);