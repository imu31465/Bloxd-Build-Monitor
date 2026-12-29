export const id = 108;
export const ids = [108];
export const modules = {
  11351: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      AdinPlaySdkAdaptor: () => qk
    });
    var Xk = Ck(1801),
      Sk = Ck(139),
      Tk = Ck(1477),
      wk = Ck(903),
      ik = Ck(6394),
      Gk = Ck(6402);

    function Vk(kk) {
      let ek = 0;
      kk("addEventListener", 2, ((kk, Ck) => {
        if (!Ck) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
        !1 === kk.gdprApplies && (0, ik.noteNoGdprChoiceComing)();
        const Xk = function(kk) {
          const ek = "useractioncomplete" === kk.eventStatus || "tcloaded" === kk.eventStatus && !!kk.tcString;
          return kk.gdprApplies && ek ? Gk.e.every((ek => !0 === kk.purpose.consents[ek])) : null
        }(kk);
        if (null === Xk) return;
        const Sk = ++ek;
        if (!Xk) return void(0, ik.updateAnalyticsConsent)(!1);
        const Tk = window.__tcfapi;
        Tk ? Tk("getNonIABVendorConsents", 2, ((kk, Ck) => {
          var Xk;
          Sk === ek && (0, ik.updateAnalyticsConsent)(Ck && !0 === (null === (Xk = kk.nonIabVendorConsents) || void 0 === Xk ? void 0 : Xk[5]))
        })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
      }))
    }
    var Yk = Ck(891),
      dk = Ck(6668),
      uk = Ck(2056);

    function Kk(kk) {
      const ek = Array.isArray(kk) ? kk.flat(2)[0] : void 0;
      if ("string" !== typeof ek) return "";
      const Ck = ek.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
      return Yk.m.test(Ck) ? Ck : ""
    }

    function Qk(kk) {
      return "number" === typeof kk && Number.isSafeInteger(kk) && kk >= 0 ? kk : 0
    }

    function Jk(kk) {
      var ek, Ck, Xk;
      const Sk = "string" === typeof kk ? kk : "",
        Tk = "" === Sk ? null : null !== (ek = null === (Ck = document.getElementById(Sk)) || void 0 === Ck ? void 0 : Ck.closest(`[${dk.e}]`)) && void 0 !== ek ? ek : null,
        wk = null !== (Xk = null === Tk || void 0 === Tk ? void 0 : Tk.getAttribute(dk.e)) && void 0 !== Xk ? Xk : "";
      return {
        placement: Yk.o.test(wk) ? wk : "",
        adUnit: ((null === Tk || void 0 === Tk ? void 0 : Tk.id) || Sk).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Yk.mb)
      }
    }
    class Pk {
      constructor() {
        this.counts = new Map
      }
      add(kk) {
        const ek = JSON.stringify(kk),
          Ck = this.counts.get(ek);
        void 0 === Ck ? (this.counts.set(ek, {
          count: kk,
          ads: 1
        }), this.counts.size >= 20 && this.send()) : Ck.ads = Math.min(Ck.ads + 1, Yk.jb)
      }
      send() {
        for (const {
            count: kk,
            ads: ek
          }
          of this.counts.values())(0, uk.reportClientAnalyticsEvent)({
          type: "adAdvertiser",
          ...kk,
          count: ek
        });
        this.counts.clear()
      }
    }
    class xk {
      constructor() {
        this.domains = new WeakMap
      }
      requested(kk) {
        const ek = null === kk || void 0 === kk ? void 0 : kk.slot;
        var Ck;
        "object" === typeof ek && null !== ek && this.domains.set(ek, Kk(null === (Ck = ek.getTargeting) || void 0 === Ck ? void 0 : Ck.call(ek, "hb_adomain")))
      }
      rendered(kk) {
        var ek;
        if ("object" !== typeof kk || null === kk) return "";
        const Ck = this.domains.get(kk);
        return this.domains.delete(kk), null !== Ck && void 0 !== Ck ? Ck : Kk(null === (ek = kk.getTargeting) || void 0 === ek ? void 0 : ek.call(kk, "hb_adomain"))
      }
    }

    function ck(kk, ek) {
      return Ck => {
        try {
          ek(Ck)
        } catch (Xk) {
          console.error(`AD: couldn't count ${kk}`, Xk)
        }
      }
    }

    function Ak() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      const ek = new Pk,
        Ck = new xk;
      let Xk = !1;
      const Sk = ck("a GPT request", (kk => {
          Ck.requested(kk)
        })),
        Tk = ck("a GPT render", (kk => {
          Xk || function(kk, ek, Ck) {
            var Xk, Sk;
            !1 === (null === Ck || void 0 === Ck ? void 0 : Ck.isEmpty) && kk.add({
              ...Jk(null === (Xk = Ck.slot) || void 0 === Xk || null === (Sk = Xk.getSlotElementId) || void 0 === Sk ? void 0 : Sk.call(Xk)),
              source: "gpt",
              advertiserDomain: ek.rendered(Ck.slot),
              gptAdvertiserId: Qk(Ck.advertiserId),
              gptOrderId: Qk(Ck.campaignId)
            })
          }(ek, Ck, kk)
        })),
        wk = function(kk, ek, Ck) {
          let Xk = 0,
            Sk = null;
          const Tk = () => {
            Sk = null;
            const wk = ek();
            "function" === typeof(null === wk || void 0 === wk ? void 0 : wk.push) ? wk.push(Ck): ++Xk < 120 ? Sk = setTimeout(Tk, 1e3) : console.warn(`AD: no ${kk} to count ads from`)
          };
          return Tk(), () => {
            null !== Sk && clearTimeout(Sk)
          }
        }("googletag.cmd", (() => {
          var ek;
          return null === (ek = kk.googletag) || void 0 === ek ? void 0 : ek.cmd
        }), ck("GPT's events: no listeners", (() => {
          var ek, Ck, Xk, wk;
          const ik = null === (ek = kk.googletag) || void 0 === ek || null === (Ck = ek.pubads) || void 0 === Ck ? void 0 : Ck.call(ek);
          null === ik || void 0 === ik || null === (Xk = ik.addEventListener) || void 0 === Xk || Xk.call(ik, "slotRequested", Sk), null === ik || void 0 === ik || null === (wk = ik.addEventListener) || void 0 === wk || wk.call(ik, "slotRenderEnded", Tk)
        }))),
        ik = setInterval((() => {
          ek.send()
        }), 3e5),
        Gk = (0, uk.onFlushingClientAnalyticsEvents)((() => {
          ek.send()
        }));
      return () => {
        Xk || (Xk = !0, wk(), clearInterval(ik), Gk(), ek.send())
      }
    }
    var yk = Ck(8367),
      Uk = Ck(8370),
      Rk = Ck(2458);
    const lk = "data-preroll-unseen";

    function pk() {
      const kk = document.getElementById(yk.g);
      if (null === kk) return () => {};
      let ek = !1,
        Ck = null;
      const Xk = () => {
          if (ek) return;
          ! function(kk) {
            const ek = kk.ownerDocument.defaultView;
            if (null === ek) return;
            const Ck = (kk, Xk) => {
              const Sk = Xk * (0, Uk.g)(kk, ek),
                Tk = Sk < Uk.k;
              Tk !== kk.hasAttribute(lk) && (Tk ? kk.setAttribute(lk, "") : kk.removeAttribute(lk));
              for (const ek of kk.children) Ck(ek, Sk)
            };
            Ck(kk, 1)
          }(kk);
          const Sk = null !== kk.firstElementChild && function() {
            if ((0, Rk.g)()) return !0;
            const kk = (0, Rk.e)();
            return null !== kk && performance.now() - kk.endedAt < 5e3
          }();
          Sk && null === Ck ? Ck = setInterval(Xk, 250) : Sk || null === Ck || (clearInterval(Ck), Ck = null)
        },
        Sk = new MutationObserver(Xk);
      return Sk.observe(kk, {
        subtree: !0,
        childList: !0,
        attributeFilter: ["style", "class"]
      }), (0, Rk.n)(Xk), Xk(), () => {
        ek = !0, Sk.disconnect(), null !== Ck && clearInterval(Ck)
      }
    }
    var nk = Ck(814),
      fk = Ck(129);
    const Zk = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
      ak = yk.l;
    class qk extends Xk.b {
      constructor() {
        super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = Zk, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
      }
      static async setup() {
        return (0, wk.canonicaliseZonesWhenIdle)(Zk), (0, ik.setUpGtag)({
            tcfCmp: !0
          }), pk(), await (0, Tk.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
          function() {
            if (window.__tcfapi) return void Vk(window.__tcfapi);
            let kk = 0;
            const ek = window.setInterval((() => {
              kk++;
              const Ck = window.__tcfapi;
              Ck ? (window.clearInterval(ek), Vk(Ck)) : kk >= 150 && window.clearInterval(ek)
            }), 200)
          }(), Ak(), "bloxd" === nk.siteUsed && (0, Sk.f)() && "1" === fk.currentUrl.getSearchParam("hash") && Ck.e(346).then((() => Ck(44616))).then((kk => {
            let {
              startVenatusHashedEmailId: ek
            } = kk;
            ek()
          })).catch((kk => {
            console.error("AD: Failed to load the hashed email ID:", kk)
          })), new qk
      }
      playRewarded(kk, ek) {
        if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
          console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
          const Ck = "video_reward";
          window.aiptag.cmd.player.push((function() {
            window.aiptag.adplayer.startPreRoll({
              alias: Ck
            })
          })), window.adStartSoPause(kk, {
            onFailCb: ek
          })
        } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), ek()
      }
      playVideoAd(kk, ek) {
        this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (ek ? ` (alias: ${ek})` : "")), window.aiptag.cmd.player.push((function() {
          window.aiptag.adplayer.startPreRoll({
            alias: ek
          })
        })), window.adStartSoPause(kk)) : (kk(), console.error("AIP ad lib not loaded, no ad playing"))
      }
      whenVideoAdShows(kk) {
        return (0, yk.c)(kk)
      }
      isVideoAdLayerShowing() {
        const kk = document.getElementById(yk.g);
        return null !== kk && kk.childElementCount > 0 && "none" !== getComputedStyle(kk).display
      }
      clearUnseenVideoAd() {
        const kk = document.getElementById(yk.g);
        if (null === kk) return;
        const ek = () => {
          null !== kk.firstChild && kk.replaceChildren(), "none" !== kk.style.display && (kk.style.display = "none")
        };
        ek(), this.stopKeepingCleared();
        const Ck = new MutationObserver(ek);
        Ck.observe(kk, {
          childList: !0,
          attributeFilter: ["style"]
        });
        const Xk = setTimeout((() => {
          this.stopKeepingCleared()
        }), ak);
        this.stopKeepingCleared = () => {
          Ck.disconnect(), clearTimeout(Xk), this.stopKeepingCleared = () => {}
        }
      }
      willRequestBanner() {
        return "undefined" !== typeof window.aiptag.adplayer
      }
      renderBanner(kk) {
        if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
        const {
          divId: ek,
          alias: Ck
        } = kk;
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.display({
            adUnitName: ek,
            alias: Ck
          })
        })), console.log("AD: Requested aip banner", document.getElementById(kk.divId), Ck ? `(alias: ${Ck})` : "")
      }
      clearBanner(kk) {
        "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.destroy(kk.divId)
        })), console.log(`AD: Clearing aip banner ad ${kk.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
      }
      setBannerAutoRefreshEnabled(kk, ek) {
        window.aiptag.cmd.display.push((function() {
          window.aipDisplayTag.setAutoRefresh(kk.divId, ek)
        }))
      }
      newPageSession() {
        console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
          window.__VM.push((function(kk, ek) {
            ek.Instances.pageManager.newPageSession(!1)
          }))
        }))
      }
    }
  },
  8367: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Ak,
      e: () => dk,
      g: () => Sk,
      i: () => uk,
      k: () => Tk,
      l: () => Pk
    });
    var Xk = Ck(8370);
    const Sk = "preroll",
      Tk = "data-preroll-waiting",
      wk = 1e4,
      ik = /click the play icon/i,
      Gk = 200;
    let Vk = 0,
      Yk = null;

    function dk() {
      return {
        waiting: Vk > 0,
        newest: Yk
      }
    }

    function uk() {
      const kk = document.getElementById(Sk);
      return null === kk ? null : Kk(kk).filter(Qk).map((kk => ({
        width: kk.clientWidth,
        height: kk.clientHeight,
        state: kk.ended ? "ended" : Jk(kk) ? "playing" : "paused",
        playedS: kk.currentTime
      })))
    }

    function Kk(kk) {
      const ek = [...kk.querySelectorAll("video")];
      for (const Ck of kk.querySelectorAll("iframe")) {
        let kk = null;
        try {
          kk = Ck.contentDocument
        } catch {}
        null !== kk && ek.push(...Kk(kk))
      }
      return ek
    }

    function Qk(kk) {
      return kk.clientWidth > 1 && kk.clientHeight > 1
    }

    function Jk(kk) {
      return !kk.paused && kk.currentTime > 0
    }
    const Pk = 6e4,
      xk = 1e3,
      ck = 5e3;

    function Ak(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pk;
      const dk = document.getElementById(Sk);
      if (null === dk) return kk(!0), () => {};
      const uk = {
        opened: null,
        shown: null
      };
      Yk = uk;
      let Ak = !1;
      const yk = kk => {
        Ak || (Ak = !0, uk.opened = {
          why: kk,
          at: performance.now()
        }, clearTimeout(sk), Vk--, 0 === Vk && dk.removeAttribute(Tk))
      };
      let Uk = !1;
      const Rk = ek => {
          if (Uk) return;
          Uk = !0, clearInterval(Mk), clearTimeout(Ik), rk.disconnect(), nk.clear();
          for (const kk of zk) kk.removeEventListener("resize", Lk);
          window.removeEventListener("orientationchange", Lk), ak.abort();
          const Ck = Ak;
          yk(ek), "ended" !== ek && (Ck && (uk.shown = {
            why: ek,
            at: performance.now()
          }), kk(!0))
        },
        lk = new WeakSet,
        pk = new WeakSet,
        nk = new Set,
        fk = kk => {
          rk.observe(kk, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Zk = new WeakSet,
        ak = new AbortController,
        qk = kk => {
          if (Uk) return;
          Zk.has(kk) || (Zk.add(kk), kk.addEventListener("load", (() => {
            qk(kk)
          }), {
            signal: ak.signal
          }));
          let ek = null;
          try {
            ek = kk.contentDocument
          } catch {}
          if (null !== ek && !nk.has(ek)) {
            nk.add(ek), fk(ek);
            for (const kk of ek.querySelectorAll("iframe")) qk(kk)
          }
        },
        bk = kk => {
          let ek = !1;
          for (const Sk of kk) {
            var Ck;
            "characterData" === Sk.type && ik.test(null !== (Ck = Sk.target.textContent) && void 0 !== Ck ? Ck : "") && (ek = !0), "attributes" === Sk.type && (null === Sk.oldValue || Sk.target.hasAttribute("autoplay") || lk.add(Sk.target));
            for (const kk of Sk.addedNodes) {
              var Xk;
              if (ik.test(null !== (Xk = kk.textContent) && void 0 !== Xk ? Xk : "") && (ek = !0), "IFRAME" === kk.nodeName) qk(kk);
              else if (kk.nodeType === Node.ELEMENT_NODE)
                for (const ek of kk.querySelectorAll("iframe")) qk(ek)
            }
          }
          ek && Rk("clickToPlay")
        },
        rk = new MutationObserver(bk);
      fk(dk);
      for (const Xk of dk.querySelectorAll("iframe")) qk(Xk);
      Vk++, dk.setAttribute(Tk, "");
      const Mk = setInterval((() => {
        if (bk(rk.takeRecords()), !Uk) {
          for (const kk of dk.querySelectorAll("iframe")) qk(kk);
          if ((0, Xk.d)(dk)) Rk("frame");
          else
            for (const kk of Kk(dk))
              if (kk.autoplay ? pk.add(kk) : pk.has(kk) && lk.add(kk), Qk(kk) && (Jk(kk) || lk.has(kk) && !kk.autoplay)) return void Rk("video")
        }
      }), Gk);
      let jk = -1 / 0;
      const Lk = () => {
          jk = Date.now()
        },
        zk = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Xk of zk) Xk.addEventListener("resize", Lk);
      window.addEventListener("orientationchange", Lk);
      const hk = Date.now(),
        Dk = hk + ek + ck,
        Ek = () => {
          const ek = jk + xk - Date.now();
          ek > 0 && Date.now() < Dk ? sk = setTimeout(Ek, Math.min(ek, Dk - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-hk)/1e3}s, letting it take clicks`), yk("bound"), kk(!1))
        };
      let sk = setTimeout(Ek, ek);
      const Ik = setTimeout((() => {
        Rk("ended")
      }), Math.max(ek, Ck));
      return () => {
        Rk("ended")
      }
    }
  },
  8370: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Tk,
      k: () => Xk
    });
    const Xk = .05,
      Sk = .25;

    function Tk(kk, ek) {
      const Ck = Number.parseFloat(ek.getComputedStyle(kk).opacity);
      return Number.isNaN(Ck) ? 1 : Ck
    }

    function wk(kk, ek, Ck) {
      let Xk = 1,
        Sk = kk;
      for (; null !== Sk;) Xk *= Tk(Sk, Ck), Sk = Sk === ek ? null : Sk.parentElement;
      return Xk
    }

    function ik(kk) {
      const ek = kk.ownerDocument.defaultView;
      if (null === ek) return !1;
      const Ck = ek.innerWidth * ek.innerHeight * Sk;
      for (const Sk of kk.querySelectorAll("iframe")) {
        var Tk;
        if (!(Sk.clientWidth * Sk.clientHeight < Ck || !1 === (null === (Tk = Sk.checkVisibility) || void 0 === Tk ? void 0 : Tk.call(Sk, {
            visibilityProperty: !0
          }))) && wk(Sk, kk, ek) >= Xk) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);