export const id = 148;
export const ids = [148, 149];
export const modules = {
  7162: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf,
      g: () => Lf
    });
    var bf = If(1387),
      ef = If(1827);
    async function Lf(ff, tf) {
      try {
        return await ef.d.getGame(ff, tf, !0)
      } catch (If) {
        if ((0, ef.f)(If)) throw If;
        return console.error("Failed to get game, asking again", If), await ef.d.getGame(ff, tf, !0)
      }
    }
    async function nf(ff) {
      const tf = await fetch(`${bf.clientSideServerUrls.s3Url}/${ff}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === tf.status || 403 === tf.status) return null;
      if (!tf.ok) throw new Error(`Failed to download the texture pack (${tf.status})`);
      return await tf.json()
    }
  },
  11533: (ff, tf, If) => {
    If.d(tf, {
      d: () => zf,
      g: () => af,
      h: () => df,
      j: () => Df,
      n: () => uf
    });
    var bf = If(723),
      ef = If(1425),
      Lf = If(2193);
    const nf = 5e3;

    function Ef(ff) {
      return ff.code !== bf.o.REQUEST_TO_MATCHMAKING || !0 === ff.debugResult.Ht ? null : void 0 !== ff.debugResult.error ? (0, Lf.d)(ff.debugResult.error) ? "unreachable" : null : ff.message === bf.r || ff.message === bf.n ? "noServer" : null
    }

    function af(ff, tf) {
      return ef.b.errorWithCode(ff, bf.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== tf && Number.isFinite(tf) ? {
          retryAfterMs: tf
        } : {}
      })
    }

    function df(ff) {
      return ef.b.errorWithCode(String(ff), bf.o.REQUEST_TO_MATCHMAKING, {
        error: ff,
        severity: "medium"
      })
    }
    const sf = new WeakSet;

    function Df(ff) {
      sf.add(ff)
    }
    class zf {
      constructor(ff, tf) {
        this.joinSignal = ff, this.onWaiting = tf, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, sf.has(ff) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const If = function(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const bf = Math.min(Math.max(ff * 2 ** tf, 2e3), 15e3);
            return Math.round(bf * (.75 + .5 * If()))
          }(ff, null === tf ? this.restartWaits : this.transientWaits),
          bf = performance.now();
        let ef;
        return null === tf ? (this.deadline ??= bf + 18e4, ef = this.deadline) : (this.transientDeadline ??= tf + 6e4, ef = this.transientDeadline), bf + If > ef ? "over" : (null === tf ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ff, tf) {
            if (tf.aborted) return Promise.resolve(!1);
            return new Promise((If => {
              const bf = () => {
                  clearTimeout(ef), If(!1)
                },
                ef = setTimeout((() => {
                  tf.removeEventListener("abort", bf), If(!0)
                }), ff);
              tf.addEventListener("abort", bf, {
                once: !0
              })
            }))
          }(If, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function uf(ff, tf, If) {
      let bf = ff,
        Lf = !1;
      for (;;) {
        var af;
        if (!bf.result.isError()) return If.placed(), bf;
        const ff = bf.result.asError(),
          {
            retryAfterMs: df,
            ...sf
          } = ff.debugResult,
          Df = void 0 === df ? Ef(ff) : null;
        if (void 0 === df && null === Df) return bf;
        const zf = await If.waitToAskAgain(null !== df && void 0 !== df ? df : nf, null === Df ? null : null !== (af = bf.askedAt) && void 0 !== af ? af : bf.at);
        if ("left" === zf) return null;
        if ("over" === zf) {
          if (null !== Df && !Lf) return bf;
          return {
            result: ef.b.errorWithCode(ff.message, ff.code, {
              ...sf,
              serverWaitEnded: !0
            }),
            at: bf.at,
            askedAt: bf.askedAt
          }
        }
        Lf ||= null !== Df, bf = await tf("unreachable" === Df)
      }
    }
  },
  42268: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      gamePackSource: () => ef
    });
    var bf = If(7162);

    function ef(ff) {
      return {
        packKey: async tf => (await (0, bf.g)(ff, tf)).customTexturePackKey,
        fetchPack: bf.d
      }
    }
  },
  54210: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      fetchGuestContext: () => Xf,
      guestJoinTarget: () => Tf,
      guestJoinWithPack: () => Cf,
      guestPackForGame: () => of,
      invalidateGuestTrafficCode: () => rf
    });
    var bf = If(1425),
      ef = If(1387),
      Lf = If(1827),
      nf = If(99),
      Ef = If(40263),
      af = If(11533),
      df = If(1303),
      sf = If(39841),
      Df = If(42268),
      zf = If(42038);

    function uf() {
      if (nf.featureFlags.useTurnstile) throw new sf.TurnstilePageError
    }

    function Xf() {
      return (0, df.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ff => (console.warn("the guest context didn't load", ff), null)))
    }
    async function of(ff, tf, If, bf) {
      try {
        const ef = await If;
        if (null === ef) return void console.warn(`the texture pack step for ${ff} has no guest context: the pack in play stays`);
        await tf.packForGame(ff, (0, Df.gamePackSource)(ef), bf)
      } catch (ef) {
        console.warn(`the texture pack step for ${ff} failed: the pack in play stays`, ef)
      }
    }
    async function Cf(ff, tf, If, bf) {
      uf();
      const ef = Xf();
      return await If(((tf, If) => of(ff, tf, ef, If))), Tf(ff, tf, bf(), await ef)
    }
    let wf = null,
      Uf = null;
    async function Jf() {
      if ((null === wf || wf.hasExpired()) && (Uf ??= (0, df.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ff => {
          wf = ff
        })).finally((() => {
          Uf = null
        })), await Uf), null === wf) throw new Error("no guest context to post as");
      return wf.getMetricsCookies()
    }
    async function rf() {
      var ff;
      await (null === (ff = wf) || void 0 === ff ? void 0 : ff.invalidateTrafficCode())
    }
    async function Tf(ff, tf, If) {
      let nf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      uf();
      const sf = null !== nf && void 0 !== nf ? nf : await (0, df.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (wf = sf, sf.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Df = await async function(ff, tf, If) {
        const ef = async ef => {
          const nf = performance.now();
          let df;
          try {
            const nf = await Lf.d.matchmakePlayer(ff, tf, If, (0, Ef.b)(), ef);
            df = "gameServerHost" in nf ? bf.b.value(nf) : (0, af.g)(nf.failReason)
          } catch (Df) {
            df = (0, af.h)(Df)
          }
          return {
            result: df,
            at: performance.now(),
            askedAt: nf
          }
        }, nf = new af.d((new AbortController).signal, (() => {})), df = await (0, af.n)(await ef(!1), ef, nf);
        if (!df.result.isError()) return df.result.getValue();
        const sf = df.result.asError(),
          {
            error: Df
          } = sf.debugResult;
        if (Df instanceof Error) throw Df;
        if (void 0 !== Df) throw new Error(sf.message);
        throw new Error(`matchmaking refused: ${sf.message}`)
      }(sf, tf, ff), Xf = performance.now(), of = ef.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Df.gameServerHost);
      if (of.isError()) throw new Error(`no socket URL for ${Df.gameServerHost}: ${of.asError().message}`);
      const Cf = {
        endpoint: of.getValue(),
        gameNameWithVariation: Df.gameNameWithVariation,
        lobbyName: Df.lobbyName
      };
      return {
        target: {
          ...await (0, zf.e)(sf, Cf, If, !1),
          postCookies: Jf
        },
        matchedAt: Xf,
        freshMs: zf.c
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);