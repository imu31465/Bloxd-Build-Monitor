export const id = 138;
export const ids = [138, 139];
export const modules = {
  7019: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(1484),
      Vb = Qb(1868);
    async function Hb(bb, Lb) {
      try {
        return await Vb.c.getGame(bb, Lb, !0)
      } catch (Qb) {
        if ((0, Vb.f)(Qb)) throw Qb;
        return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
      }
    }
    async function Sb(bb) {
      const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Lb.status || 403 === Lb.status) return null;
      if (!Lb.ok) throw new Error(`Failed to download the texture pack (${Lb.status})`);
      return await Lb.json()
    }
  },
  11192: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      f: () => fb,
      j: () => mb,
      l: () => Fb,
      n: () => Xb
    });
    var Yb = Qb(725),
      Vb = Qb(1513),
      Hb = Qb(2214);
    const Sb = 5e3;

    function rb(bb) {
      return bb.code !== Yb.m.REQUEST_TO_MATCHMAKING || !0 === bb.debugResult.Hb ? null : void 0 !== bb.debugResult.error ? (0, Hb.h)(bb.debugResult.error) ? "unreachable" : null : bb.message === Yb.n || bb.message === Yb.l ? "noServer" : null
    }

    function fb(bb, Lb) {
      return Vb.d.errorWithCode(bb, Yb.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Lb && Number.isFinite(Lb) ? {
          retryAfterMs: Lb
        } : {}
      })
    }

    function mb(bb) {
      return Vb.d.errorWithCode(String(bb), Yb.m.REQUEST_TO_MATCHMAKING, {
        error: bb,
        severity: "medium"
      })
    }
    const Ab = new WeakSet;

    function Fb(bb) {
      Ab.add(bb)
    }
    class wb {
      constructor(bb, Lb) {
        this.joinSignal = bb, this.onWaiting = Lb, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ab.has(bb) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Qb = function(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Yb = Math.min(Math.max(bb * 2 ** Lb, 2e3), 15e3);
            return Math.round(Yb * (.75 + .5 * Qb()))
          }(bb, null === Lb ? this.restartWaits : this.transientWaits),
          Yb = performance.now();
        let Vb;
        return null === Lb ? (this.deadline ??= Yb + 18e4, Vb = this.deadline) : (this.transientDeadline ??= Lb + 6e4, Vb = this.transientDeadline), Yb + Qb > Vb ? "over" : (null === Lb ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(bb, Lb) {
            if (Lb.aborted) return Promise.resolve(!1);
            return new Promise((Qb => {
              const Yb = () => {
                  clearTimeout(Vb), Qb(!1)
                },
                Vb = setTimeout((() => {
                  Lb.removeEventListener("abort", Yb), Qb(!0)
                }), bb);
              Lb.addEventListener("abort", Yb, {
                once: !0
              })
            }))
          }(Qb, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Xb(bb, Lb, Qb) {
      let Yb = bb,
        Hb = !1;
      for (;;) {
        var fb;
        if (!Yb.result.isError()) return Qb.placed(), Yb;
        const bb = Yb.result.asError(),
          {
            retryAfterMs: mb,
            ...Ab
          } = bb.debugResult,
          Fb = void 0 === mb ? rb(bb) : null;
        if (void 0 === mb && null === Fb) return Yb;
        const wb = await Qb.waitToAskAgain(null !== mb && void 0 !== mb ? mb : Sb, null === Fb ? null : null !== (fb = Yb.askedAt) && void 0 !== fb ? fb : Yb.at);
        if ("left" === wb) return null;
        if ("over" === wb) {
          if (null !== Fb && !Hb) return Yb;
          return {
            result: Vb.d.errorWithCode(bb.message, bb.code, {
              ...Ab,
              serverWaitEnded: !0
            }),
            at: Yb.at,
            askedAt: Yb.askedAt
          }
        }
        Hb ||= null !== Fb, Yb = await Lb("unreachable" === Fb)
      }
    }
  },
  45021: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      gamePackSource: () => Vb
    });
    var Yb = Qb(7019);

    function Vb(bb) {
      return {
        packKey: async Lb => (await (0, Yb.f)(bb, Lb)).customTexturePackKey,
        fetchPack: Yb.b
      }
    }
  },
  58182: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      fetchGuestContext: () => Gb,
      guestJoinTarget: () => sb,
      guestJoinWithPack: () => kb,
      guestPackForGame: () => Tb,
      invalidateGuestTrafficCode: () => Nb
    });
    var Yb = Qb(1513),
      Vb = Qb(1484),
      Hb = Qb(1868),
      Sb = Qb(111),
      rb = Qb(39924),
      fb = Qb(11192),
      mb = Qb(1403),
      Ab = Qb(39413),
      Fb = Qb(45021),
      wb = Qb(44869);

    function Xb() {
      if (Sb.featureFlags.useTurnstile) throw new Ab.TurnstilePageError
    }

    function Gb() {
      return (0, mb.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((bb => (console.warn("the guest context didn't load", bb), null)))
    }
    async function Tb(bb, Lb, Qb, Yb) {
      try {
        const Vb = await Qb;
        if (null === Vb) return void console.warn(`the texture pack step for ${bb} has no guest context: the pack in play stays`);
        await Lb.packForGame(bb, (0, Fb.gamePackSource)(Vb), Yb)
      } catch (Vb) {
        console.warn(`the texture pack step for ${bb} failed: the pack in play stays`, Vb)
      }
    }
    async function kb(bb, Lb, Qb, Yb) {
      Xb();
      const Vb = Gb();
      return await Qb(((Lb, Qb) => Tb(bb, Lb, Vb, Qb))), sb(bb, Lb, Yb(), await Vb)
    }
    let ib = null,
      ab = null;
    async function lb() {
      if ((null === ib || ib.hasExpired()) && (ab ??= (0, mb.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((bb => {
          ib = bb
        })).finally((() => {
          ab = null
        })), await ab), null === ib) throw new Error("no guest context to post as");
      return ib.getMetricsCookies()
    }
    async function Nb() {
      var bb;
      await (null === (bb = ib) || void 0 === bb ? void 0 : bb.invalidateTrafficCode())
    }
    async function sb(bb, Lb, Qb) {
      let Sb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Xb();
      const Ab = null !== Sb && void 0 !== Sb ? Sb : await (0, mb.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (ib = Ab, Ab.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Fb = await async function(bb, Lb, Qb) {
        const Vb = async Vb => {
          const Sb = performance.now();
          let mb;
          try {
            const Sb = await Hb.c.matchmakePlayer(bb, Lb, Qb, (0, rb.b)(), Vb);
            mb = "gameServerHost" in Sb ? Yb.d.value(Sb) : (0, fb.f)(Sb.failReason)
          } catch (Fb) {
            mb = (0, fb.j)(Fb)
          }
          return {
            result: mb,
            at: performance.now(),
            askedAt: Sb
          }
        }, Sb = new fb.c((new AbortController).signal, (() => {})), mb = await (0, fb.n)(await Vb(!1), Vb, Sb);
        if (!mb.result.isError()) return mb.result.getValue();
        const Ab = mb.result.asError(),
          {
            error: Fb
          } = Ab.debugResult;
        if (Fb instanceof Error) throw Fb;
        if (void 0 !== Fb) throw new Error(Ab.message);
        throw new Error(`matchmaking refused: ${Ab.message}`)
      }(Ab, Lb, bb), Gb = performance.now(), Tb = Vb.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Fb.gameServerHost);
      if (Tb.isError()) throw new Error(`no socket URL for ${Fb.gameServerHost}: ${Tb.asError().message}`);
      const kb = {
        endpoint: Tb.getValue(),
        gameNameWithVariation: Fb.gameNameWithVariation,
        lobbyName: Fb.lobbyName
      };
      return {
        target: {
          ...await (0, wb.e)(Ab, kb, Qb, !1),
          postCookies: lb
        },
        matchedAt: Gb,
        freshMs: wb.b
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);