export const id = 106;
export const ids = [106];
export const modules = {
  9452: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      AdinPlaySdkAdaptor: () => Lp
    });
    var Zp = gp(1808),
      Tp = gp(399),
      zp = gp(1506),
      Op = gp(942),
      Dp = gp(5724),
      ap = gp(5727);

    function Bp(pp) {
      let op = 0;
      pp("addEventListener", 2, ((pp, gp) => {
        if (!gp) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === pp.gdprApplies && (0, Dp.noteNoGdprChoiceComing)();
        const Zp = function(pp) {
          const op = "useractioncomplete" === pp.eventStatus || "tcloaded" === pp.eventStatus && !!pp.tcString;
          return pp.gdprApplies && op ? ap.b.every((op => !0 === pp.purpose.consents[op])) : null
        }(pp);
        if (null === Zp) return;
        const Tp = ++op;
        if (!Zp) return void(0, Dp.updateAnalyticsConsent)(!1);
        const zp = window.__tcfapi;
        zp ? zp("getNonIABVendorConsents", 2, ((pp, gp) => {
          var Zp;
          Tp === op && (0, Dp.updateAnalyticsConsent)(gp && !0 === (null === (Zp = pp.nonIabVendorConsents) || void 0 === Zp ? void 0 : Zp[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Ip = gp(923),
      lp = gp(5862),
      bp = gp(2007);

    function jp(pp) {
      const op = Array.isArray(pp) ? pp.flat(2)[0] : void 0;
      if ("string" !== typeof op) return "";
      const gp = op.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Ip.l.test(gp) ? gp : ""
    }

    function qp(pp) {
      return "number" === typeof pp && Number.isSafeInteger(pp) && pp >= 0 ? pp : 0
    }

    function Cp(pp) {
      var op, gp, Zp;
      const Tp = "string" === typeof pp ? pp : "",
        zp = "" === Tp ? null : null !== (op = null === (gp = document.getElementById(Tp)) || void 0 === gp ? void 0 : gp.closest(`[${lp.b}]`)) && void 0 !== op ? op : null,
        Op = null !== (Zp = null === zp || void 0 === zp ? void 0 : zp.getAttribute(lp.b)) && void 0 !== Zp ? Zp : "";
      return {
        placement: Ip.n.test(Op) ? Op : "",
        adUnit: ((null === zp || void 0 === zp ? void 0 : zp.id) || Tp).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Ip.fb)
      }
    }
    class ip {
      constructor() {
        this.counts = new Map
      }
      add(pp) {
        const op = JSON.stringify(pp),
          gp = this.counts.get(op);
        void 0 === gp ? (this.counts.set(op, {
          count: pp,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : gp.ads = Math.min(gp.ads + 1, Ip.bb)
      }
      send() {
        for (const {
            count: pp,
            ads: op
          }
          of this.counts.values())(0, bp.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...pp,
          count: op
        });
        this.counts.clear()
      }
    }

    function Up(pp, op) {
      return gp => {
        try {
          op(gp)
        } catch (Zp) {
          console.error(`AD: couldn't count ${pp}`, Zp)
        }
      }
    }

    function rp(pp, op, gp) {
      let Zp = 0,
        Tp = null;
      const zp = () => {
        Tp = null;
        const Op = op();
        "function" === typeof(null === Op || void 0 === Op ? void 0 : Op.push) ? Op.push(gp): ++Zp < 120 ? Tp = setTimeout(zp, 1e3) : console.warn(`AD: no ${pp} to count ads from`)
      };
      return zp(), () => {
        null !== Tp && clearTimeout(Tp)
      }
    }

    function dp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const op = new ip;
      let gp = !1;
      const Zp = Up("a Prebid win", (pp => {
          gp || function(pp, op) {
            var gp;
            pp.add({
              ...Cp(null === op || void 0 === op ? void 0 : op.adUnitCode),
              source: "prebid",
              advertiserDomain: jp(null === op || void 0 === op || null === (gp = op.meta) || void 0 === gp ? void 0 : gp.advertiserDomains),
              gptAdvertiserId: 0,
              gptOrderId: 0
            })
          }(op, pp)
        })),
        Tp = Up("a GPT render", (pp => {
          gp || function(pp, op) {
            var gp, Zp, Tp, zp;
            !1 === (null === op || void 0 === op ? void 0 : op.isEmpty) && pp.add({
              ...Cp(null === (gp = op.slot) || void 0 === gp || null === (Zp = gp.getSlotElementId) || void 0 === Zp ? void 0 : Zp.call(gp)),
              source: "gpt",
              advertiserDomain: jp(null === (Tp = op.slot) || void 0 === Tp || null === (zp = Tp.getTargeting) || void 0 === zp ? void 0 : zp.call(Tp, "hb_adomain")),
              gptAdvertiserId: qp(op.advertiserId),
              gptOrderId: qp(op.campaignId)
            })
          }(op, pp)
        })),
        zp = rp("pbjs.que", (() => {
          var op;
          return null === (op = pp.pbjs) || void 0 === op ? void 0 : op.que
        }), Up("Prebid's wins: no listener", (() => {
          var op, gp;
          null === (op = pp.pbjs) || void 0 === op || null === (gp = op.onEvent) || void 0 === gp || gp.call(op, "bidWon", Zp)
        }))),
        Op = rp("googletag.cmd", (() => {
          var op;
          return null === (op = pp.googletag) || void 0 === op ? void 0 : op.cmd
        }), Up("GPT's renders: no listener", (() => {
          var op, gp, Zp, zp;
          null === (op = pp.googletag) || void 0 === op || null === (gp = op.pubads) || void 0 === gp || null === (Zp = (zp = gp.call(op)).addEventListener) || void 0 === Zp || Zp.call(zp, "slotRenderEnded", Tp)
        }))),
        Dp = setInterval((() => {
          op.send()
        }), 3e5),
        ap = (0, bp.onFlushingClientAnalyticsEvents)((() => {
          op.send()
        }));
      return () => {
        gp || (gp = !0, zp(), Op(), clearInterval(Dp), ap(), op.send())
      }
    }
    var Vp = gp(7274),
      vp = gp(7282),
      Sp = gp(2318);
    const Rp = "data-preroll-unseen";

    function Fp() {
      const pp = document.getElementById(Vp.f);
      if (null === pp) return () => {};
      let op = !1,
        gp = null;
      const Zp = () => {
          if (op) return;
          ! function(pp) {
            const op = pp.ownerDocument.defaultView;
            if (null === op) return;
            const gp = (pp, Zp) => {
              const Tp = Zp * (0, vp.i)(pp, op),
                zp = Tp < vp.j;
              zp !== pp.hasAttribute(Rp) && (zp ? pp.setAttribute(Rp, "") : pp.removeAttribute(Rp));
              for (const op of pp.children) gp(op, Tp)
            };
            gp(pp, 1)
          }(pp);
          const Tp = null !== pp.firstElementChild && function() {
            if ((0, Sp.f)()) return !0;
            const pp = (0, Sp.d)();
            return null !== pp && performance.now() - pp.endedAt < 5e3
          }();
          Tp && null === gp ? gp = setInterval(Zp, 250) : Tp || null === gp || (clearInterval(gp), gp = null)
        },
        Tp = new MutationObserver(Zp);
      return Tp.observe(pp, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Sp.o)(Zp), Zp(), () => {
        op = !0, Tp.disconnect(), null !== gp && clearInterval(gp)
      }
    }
    var Ap = gp(848),
      yp = gp(120);
    const sp = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      Jp = Vp.m;
    class Lp extends Zp.e {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = sp, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, Op.canonicaliseZonesWhenIdle)(sp), (0, Dp.setUpGtag)({
            tcfCmp: !0
          }), Fp(), await (0, zp.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Bp(window.__tcfapi);
            let pp = 0;
            const op = window.setInterval((() => {
              pp++;
              const gp = window.__tcfapi;
              gp ? (window.clearInterval(op), Bp(gp)) : pp >= 150 && window.clearInterval(op)
            }), 200)
          }(), "bloxd" === Ap.siteUsed && (dp(), (0, Tp.c)() && "1" === yp.currentUrl.getSearchParam("hash") && gp.e(328).then((() => gp(42866))).then((pp => {
            let {
              startVenatusHashedEmailId: op
            } = pp;
            op()
          })).catch((pp => {
            console.error("AD: Failed to load the hashed email ID:", pp)
          }))), new Lp
      }
      playRewarded(pp, op) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const gp = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: gp
            })
          })), window.adStartSoPause(pp, {
            onFailCb: op
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), op()
      }
      playVideoAd(pp, op) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (op ? ` (alias: ${op})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: op
          })
        })), window.adStartSoPause(pp)) : (pp(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(pp) {
        return (0, Vp.b)(pp)
      }
      isVideoAdLayerShowing() {
        const pp = document.getElementById(Vp.f);
        return null !== pp && pp.childElementCount > 0 && "none" !== getComputedStyle(pp).display
      }
      clearUnseenVideoAd() {
        const pp = document.getElementById(Vp.f);
        if (null === pp) return;
        const op = () => {
          null !== pp.firstChild && pp.replaceChildren(), "none" !== pp.style.display && (pp.style.display = "none")
        };
        op(), this.stopKeepingCleared();
        const gp = new MutationObserver(op);
        gp.observe(pp, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const Zp = setTimeout((() => {
          this.stopKeepingCleared()
        }), Jp);
        this.stopKeepingCleared = () => {
          gp.disconnect(), clearTimeout(Zp), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(pp) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: op,
          alias: gp
        } = pp;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: op,
            alias: gp
          })
        })), console.log("AD: Requested aip banner", document.getElementById(pp.divId), gp ? `(alias: ${gp})` : "")
      }
      clearBanner(pp) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(pp.divId)
        })), console.log(`AD: Clearing aip banner ad ${pp.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(pp, op) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(pp.divId, op)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(pp, op) {
            op.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  7274: (pp, op, gp) => {
    gp.d(op, {
      b: () => dp,
      e: () => lp,
      f: () => Tp,
      j: () => bp,
      m: () => ip
    });
    var Zp = gp(7282);
    const Tp = "preroll",
      zp = "PrerollWaiting",
      Op = 1e4,
      Dp = /click the play icon/i,
      ap = 200;
    let Bp = 0,
      Ip = null;

    function lp() {
      return {
        waiting: Bp > 0,
        newest: Ip
      }
    }

    function bp() {
      const pp = document.getElementById(Tp);
      return null === pp ? null : jp(pp).filter(qp).map((pp => ({
        width: pp.clientWidth,
        height: pp.clientHeight,
        state: pp.ended ? "ended" : Cp(pp) ? "playing" : "paused",
        playedS: pp.currentTime
      })))
    }

    function jp(pp) {
      const op = [...pp.querySelectorAll("video")];
      for (const gp of pp.querySelectorAll("iframe")) {
        let pp = null;
        try {
          pp = gp.contentDocument
        } catch {}
        null !== pp && op.push(...jp(pp))
      }
      return op
    }

    function qp(pp) {
      return pp.clientWidth > 1 && pp.clientHeight > 1
    }

    function Cp(pp) {
      return !pp.paused && pp.currentTime > 0
    }
    const ip = 6e4,
      Up = 1e3,
      rp = 5e3;

    function dp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ip;
      const lp = document.getElementById(Tp);
      if (null === lp) return pp(!0), () => {};
      const bp = {
        opened: null,
        shown: null
      };
      Ip = bp;
      let dp = !1;
      const Vp = pp => {
        dp || (dp = !0, bp.opened = {
          why: pp,
          at: performance.now()
        }, clearTimeout(Pp), Bp--, 0 === Bp && lp.classList.remove(zp))
      };
      let vp = !1;
      const Sp = op => {
          if (vp) return;
          vp = !0, clearInterval(np), clearTimeout(Hp), Mp.disconnect(), Ap.clear();
          for (const pp of Wp) pp.removeEventListener("resize", mp);
          window.removeEventListener("orientationchange", mp), Jp.abort();
          const gp = dp;
          Vp(op), "ended" !== op && (gp && (bp.shown = {
            why: op,
            at: performance.now()
          }), pp(!0))
        },
        Rp = new WeakSet,
        Fp = new WeakSet,
        Ap = new Set,
        yp = pp => {
          Mp.observe(pp, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        sp = new WeakSet,
        Jp = new AbortController,
        Lp = pp => {
          if (vp) return;
          sp.has(pp) || (sp.add(pp), pp.addEventListener("load", (() => {
            Lp(pp)
          }), {
            signal: Jp.signal
          }));
          let op = null;
          try {
            op = pp.contentDocument
          } catch {}
          if (null !== op && !Ap.has(op)) {
            Ap.add(op), yp(op);
            for (const pp of op.querySelectorAll("iframe")) Lp(pp)
          }
        },
        kp = pp => {
          let op = !1;
          for (const Tp of pp) {
            var gp;
            "characterData" === Tp.type && Dp.test(null !== (gp = Tp.target.textContent) && void 0 !== gp ? gp : "") && (op = !0), "attributes" === Tp.type && (null === Tp.oldValue || Tp.target.hasAttribute("autoplay") || Rp.add(Tp.target));
            for (const pp of Tp.addedNodes) {
              var Zp;
              if (Dp.test(null !== (Zp = pp.textContent) && void 0 !== Zp ? Zp : "") && (op = !0), "IFRAME" === pp.nodeName) Lp(pp);
              else if (pp.nodeType === Node.ELEMENT_NODE)
                for (const op of pp.querySelectorAll("iframe")) Lp(op)
            }
          }
          op && Sp("clickToPlay")
        },
        Mp = new MutationObserver(kp);
      yp(lp);
      for (const Zp of lp.querySelectorAll("iframe")) Lp(Zp);
      Bp++, lp.classList.add(zp);
      const np = setInterval((() => {
        if (kp(Mp.takeRecords()), !vp) {
          for (const pp of lp.querySelectorAll("iframe")) Lp(pp);
          if ((0, Zp.e)(lp)) Sp("frame");
          else
            for (const pp of jp(lp))
              if (pp.autoplay ? Fp.add(pp) : Fp.has(pp) && Rp.add(pp), qp(pp) && (Cp(pp) || Rp.has(pp) && !pp.autoplay)) return void Sp("video")
        }
      }), ap);
      let Xp = -1 / 0;
      const mp = () => {
          Xp = Date.now()
        },
        Wp = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Zp of Wp) Zp.addEventListener("resize", mp);
      window.addEventListener("orientationchange", mp);
      const cp = Date.now(),
        Gp = cp + op + rp,
        wp = () => {
          const op = Xp + Up - Date.now();
          op > 0 && Date.now() < Gp ? Pp = setTimeout(wp, Math.min(op, Gp - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-cp)/1e3}s, letting it take clicks`), Vp("bound"), pp(!1))
        };
      let Pp = setTimeout(wp, op);
      const Hp = setTimeout((() => {
        Sp("ended")
      }), Math.max(op, gp));
      return () => {
        Sp("ended")
      }
    }
  },
  7282: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => zp,
      j: () => Zp
    });
    const Zp = .05,
      Tp = .25;

    function zp(pp, op) {
      const gp = Number.parseFloat(op.getComputedStyle(pp).opacity);
      return Number.isNaN(gp) ? 1 : gp
    }

    function Op(pp, op, gp) {
      let Zp = 1,
        Tp = pp;
      for (; null !== Tp;) Zp *= zp(Tp, gp), Tp = Tp === op ? null : Tp.parentElement;
      return Zp
    }

    function Dp(pp) {
      const op = pp.ownerDocument.defaultView;
      if (null === op) return !1;
      const gp = op.innerWidth * op.innerHeight * Tp;
      for (const Tp of pp.querySelectorAll("iframe")) {
        var zp;
        if (!(Tp.clientWidth * Tp.clientHeight < gp || !1 === (null === (zp = Tp.checkVisibility) || void 0 === zp ? void 0 : zp.call(Tp, {
            visibilityProperty: !0
          }))) && Op(Tp, pp, op) >= Zp) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);