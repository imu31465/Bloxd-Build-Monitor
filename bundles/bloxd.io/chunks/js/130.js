export const id = 130;
export const ids = [130, 131];
export const modules = {
  6247: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      f: () => Kr
    });
    var pr = tr(1330),
      sr = tr(1716);
    async function Kr(rr, Lr) {
      try {
        return await sr.c.getGame(rr, Lr, !0)
      } catch (tr) {
        if ((0, sr.d)(tr)) throw tr;
        return console.error("Failed to get game, asking again", tr), await sr.c.getGame(rr, Lr, !0)
      }
    }
    async function Cr(rr) {
      const Lr = await fetch(`${pr.clientSideServerUrls.s3Url}/${rr}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Lr.status || 403 === Lr.status) return null;
      if (!Lr.ok) throw new Error(`Failed to download the texture pack (${Lr.status})`);
      return await Lr.json()
    }
  },
  10400: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      f: () => kr,
      i: () => Sr,
      j: () => Nr,
      l: () => qr
    });
    var pr = tr(160),
      sr = tr(1387),
      Kr = tr(2094);
    const Cr = 5e3;

    function br(rr) {
      return rr.code !== pr.n.REQUEST_TO_MATCHMAKING || !0 === rr.debugResult.Dr ? null : void 0 !== rr.debugResult.error ? (0, Kr.d)(rr.debugResult.error) ? "unreachable" : null : rr.message === pr.o ? "noServer" : null
    }

    function kr(rr, Lr) {
      return sr.b.errorWithCode(rr, pr.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Lr && Number.isFinite(Lr) ? {
          retryAfterMs: Lr
        } : {}
      })
    }

    function Sr(rr) {
      return sr.b.errorWithCode(String(rr), pr.n.REQUEST_TO_MATCHMAKING, {
        error: rr,
        severity: "medium"
      })
    }
    const Rr = new WeakSet;

    function Nr(rr) {
      Rr.add(rr)
    }
    class yr {
      constructor(rr, Lr) {
        this.joinSignal = rr, this.onWaiting = Lr, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Rr.has(rr) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const tr = function(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const pr = Math.min(Math.max(rr * 2 ** Lr, 2e3), 15e3);
            return Math.round(pr * (.75 + .5 * tr()))
          }(rr, null === Lr ? this.restartWaits : this.transientWaits),
          pr = performance.now();
        let sr;
        return null === Lr ? (this.deadline ??= pr + 18e4, sr = this.deadline) : (this.transientDeadline ??= Lr + 6e4, sr = this.transientDeadline), pr + tr > sr ? "over" : (null === Lr ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(rr, Lr) {
            if (Lr.aborted) return Promise.resolve(!1);
            return new Promise((tr => {
              const pr = () => {
                  clearTimeout(sr), tr(!1)
                },
                sr = setTimeout((() => {
                  Lr.removeEventListener("abort", pr), tr(!0)
                }), rr);
              Lr.addEventListener("abort", pr, {
                once: !0
              })
            }))
          }(tr, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function qr(rr, Lr, tr) {
      let pr = rr,
        Kr = !1;
      for (;;) {
        var kr;
        if (!pr.result.isError()) return tr.placed(), pr;
        const rr = pr.result.asError(),
          {
            retryAfterMs: Sr,
            ...Rr
          } = rr.debugResult,
          Nr = void 0 === Sr ? br(rr) : null;
        if (void 0 === Sr && null === Nr) return pr;
        const yr = await tr.waitToAskAgain(null !== Sr && void 0 !== Sr ? Sr : Cr, null === Nr ? null : null !== (kr = pr.askedAt) && void 0 !== kr ? kr : pr.at);
        if ("left" === yr) return null;
        if ("over" === yr) {
          if (null !== Nr && !Kr) return pr;
          return {
            result: sr.b.errorWithCode(rr.message, rr.code, {
              ...Rr,
              serverWaitEnded: !0
            }),
            at: pr.at,
            askedAt: pr.askedAt
          }
        }
        Kr ||= null !== Nr, pr = await Lr("unreachable" === Nr)
      }
    }
  },
  43646: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      gamePackSource: () => sr
    });
    var pr = tr(6247);

    function sr(rr) {
      return {
        packKey: async Lr => (await (0, pr.f)(rr, Lr)).customTexturePackKey,
        fetchPack: pr.c
      }
    }
  },
  55837: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      fetchGuestContext: () => Br,
      guestJoinTarget: () => jr,
      guestJoinWithPack: () => er,
      guestPackForGame: () => ar,
      invalidateGuestTrafficCode: () => xr
    });
    var pr = tr(1387),
      sr = tr(1330),
      Kr = tr(1716),
      Cr = tr(107),
      br = tr(38686),
      kr = tr(10400),
      Sr = tr(1244),
      Rr = tr(38343),
      Nr = tr(43646),
      yr = tr(43484);

    function qr() {
      if (Cr.featureFlags.useTurnstile) throw new Rr.TurnstilePageError
    }

    function Br() {
      return (0, Sr.fetchAnonymousUserContext)(!0).catch((rr => (console.warn("the guest context didn't load", rr), null)))
    }
    async function ar(rr, Lr, tr, pr) {
      try {
        const sr = await tr;
        if (null === sr) return void console.warn(`the texture pack step for ${rr} has no guest context: the pack in play stays`);
        await Lr.packForGame(rr, (0, Nr.gamePackSource)(sr), pr)
      } catch (sr) {
        console.warn(`the texture pack step for ${rr} failed: the pack in play stays`, sr)
      }
    }
    async function er(rr, Lr, tr, pr) {
      qr();
      const sr = Br();
      return await tr(((Lr, tr) => ar(rr, Lr, sr, tr))), jr(rr, Lr, pr(), await sr)
    }
    let Zr = null,
      vr = null;
    async function wr() {
      if ((null === Zr || Zr.hasExpired()) && (vr ??= (0, Sr.fetchAnonymousUserContext)(!0).then((rr => {
          Zr = rr
        })).finally((() => {
          vr = null
        })), await vr), null === Zr) throw new Error("no guest context to post as");
      return Zr.getMetricsCookies()
    }
    async function xr() {
      var rr;
      await (null === (rr = Zr) || void 0 === rr ? void 0 : rr.invalidateTrafficCode())
    }
    async function jr(rr, Lr, tr) {
      let Cr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      qr();
      const Rr = null !== Cr && void 0 !== Cr ? Cr : await (0, Sr.fetchAnonymousUserContext)(!0);
      if (Zr = Rr, Rr.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Nr = await async function(rr, Lr, tr) {
        const sr = async sr => {
          const Cr = performance.now();
          let Sr;
          try {
            const Cr = await Kr.c.matchmakePlayer(rr, Lr, tr, (0, br.b)(), sr);
            Sr = "gameServerHost" in Cr ? pr.b.value(Cr) : (0, kr.f)(Cr.failReason)
          } catch (Nr) {
            Sr = (0, kr.i)(Nr)
          }
          return {
            result: Sr,
            at: performance.now(),
            askedAt: Cr
          }
        }, Cr = new kr.c((new AbortController).signal, (() => {})), Sr = await (0, kr.l)(await sr(!1), sr, Cr);
        if (!Sr.result.isError()) return Sr.result.getValue();
        const Rr = Sr.result.asError(),
          {
            error: Nr
          } = Rr.debugResult;
        if (Nr instanceof Error) throw Nr;
        if (void 0 !== Nr) throw new Error(Rr.message);
        throw new Error(`matchmaking refused: ${Rr.message}`)
      }(Rr, Lr, rr), Br = performance.now(), ar = sr.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Nr.gameServerHost);
      if (ar.isError()) throw new Error(`no socket URL for ${Nr.gameServerHost}: ${ar.asError().message}`);
      const er = {
        endpoint: ar.getValue(),
        gameNameWithVariation: Nr.gameNameWithVariation,
        lobbyName: Nr.lobbyName
      };
      return {
        target: {
          ...await (0, yr.c)(Rr, er, tr, !1),
          postCookies: wr
        },
        matchedAt: Br,
        freshMs: yr.b
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);