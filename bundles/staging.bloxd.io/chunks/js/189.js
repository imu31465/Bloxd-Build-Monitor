export const id = 189;
export const ids = [189];
export const modules = {
  42268: (ss, Cs, ts) => {
    function ks(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  42196: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    var ks = ts(14),
      os = ts(2380);

    function Es(ss) {
      let {
        taskId: Cs,
        progress: ts
      } = ss;
      const ks = os.e.get("_tasks");
      null !== ks && void 0 !== ks && ks[Cs] && os.e.apply({
        _tasks: {
          ...ks,
          [Cs]: {
            ...ks[Cs],
            progress: ts
          }
        }
      })
    }
    ks.j.subscribe("clientTaskProgress", (ss => {
      Es(ss)
    }))
  },
  42150: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Et,
      i: () => kt,
      m: () => ot
    });
    var ks = ts(2785),
      os = ts(692),
      Es = ts(831),
      Ps = ts(715),
      Os = ts(21),
      zs = ts(2808),
      hs = ts(2908),
      ps = ts(2869),
      xs = ts(380);
    const Ds = new WeakMap;
    class qs {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          rqs: !0
        };
        this.callbacks = Cs, this.options = ts, this.fPs = void 0, this.sessionId = void 0, this.vG = [], this.Zqs = !1, this.Nf = !1, this.Qqs = void 0, this.nG = 0, this.Shs = 0, this.Jqs = (ss, Cs) => {
          if (this.Nf) return;
          const ts = Number(ss);
          this.Zqs ? this.Iqs(ts, Cs) : this.vG.push({
            id: ts,
            payload: Cs
          })
        }, this.dispose = () => {
          this.Nf || (this.Nf = !0, Ds.delete(this), this.vG.length = 0, this.Qqs())
        }, this.fPs = ss, this.sessionId = ss.sessionId, Ds.set(this, []), this.Qqs = this.Yqs()
      }
      dqs(ss) {
        this.Qqs(), this.fPs = ss, this.sessionId = ss.sessionId, this.nG = 0, this.Shs = 0, this.Qqs = this.Yqs()
      }
      get pG() {
        return this.Shs
      }
      Yqs() {
        const ss = this.fPs.oM("*", this.Jqs);
        return this.options.rqs && this.fPs.rV(this.dispose), ss
      }
      Iqs(ss, Cs) {
        try {
          (0, hs.nc)(ss) && (Cs = (0, hs.e)(ss, ps.lx.from(Cs)));
          const ts = Ds.get(this)[ss];
          if ("function" !== typeof ts) {
            if (this.callbacks.eqs) return void this.callbacks.eqs(ss, Cs);
            throw new Error(`No onMessage handler registered for message id ${ss}`)
          }
          ts(Cs)
        } catch (ts) {
          this.callbacks.Nqs(`Error in onMessage ${ss} with payload ${JSON.stringify(Cs)}`, ts)
        } finally {
          this.nG++
        }
      }
      mqs() {
        for (const {
            id: ss,
            payload: Cs
          }
          of this.vG) {
          if (this.Nf) break;
          this.Iqs(ss, Cs)
        }
        this.vG.length = 0
      }
      gR() {
        return this.Nf
      }
      jqs() {
        if (this.Zqs || this.Nf) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          oM: (ss, Cs) => {
            if (this.Zqs || this.Nf) throw new Error("Trying to call onMessage after registration finished");
            this.oM(ss, Cs)
          },
          finishRegistration: () => {
            if (this.Nf) throw new Error("Cannot finish message registration after disposal");
            this.Zqs = !0, this.mqs()
          }
        }
      }
      oM(ss, Cs) {
        var ts, ks;
        null === (ts = (ks = this.callbacks).sfs) || void 0 === ts || ts.call(ks);
        const os = Ds.get(this);
        for (; ss > os.length;) os[os.length] = null;
        os[ss] = Cs
      }
      send(ss, Cs) {
        this.Cfs(), (0, xs.u)(Cs) ? this.fPs.JG(ss, Cs) : this.fPs.send(ss, Cs)
      }
      Cfs() {
        var ss, Cs;
        (this.Shs++, 5 === fs++) && (!1 !== (null === (ss = (Cs = this.callbacks).sfs) || void 0 === ss ? void 0 : ss.call(Cs)) && (fs = 0))
      }
      EM() {
        this.dispose(), this.fPs.EM()
      }
      leave() {
        this.dispose(), this.fPs.leave()
      }
    }
    let fs = 0;
    var Hs = ts(2814);
    class Ts extends qs {
      constructor(ss) {
        super(ss, {
          sfs: () => ((0, Os.q)(!0) && (0, ks.sG)(), !Os.o),
          Nqs: (ss, Cs) => {
            var ts;
            null === (ts = (0, zs.e)()) || void 0 === ts || ts.NH(ss, Cs)
          }
        }, {
          rqs: !1
        }), (0, Hs.h)(ss)
      }
      lG(ss, Cs) {
        return !!(0, Hs.l)((0, Hs.e)(), this.fPs, ss, Cs) && (this.Cfs(), !0)
      }
      dqs(ss) {
        this.tfs(), super.dqs(ss), (0, Hs.h)(ss)
      }
      EM() {
        super.EM(), this.tfs()
      }
      tfs() {
        this.fPs.bS.Lx.dJ = void 0
      }
    }
    var Ms = ts(14),
      ws = ts(2380),
      Xs = ts(2083),
      As = ts(39553),
      Ss = ts(42154),
      us = ts(41118),
      ns = ts(40887),
      vs = ts(707),
      ls = ts(41515);

    function Vs(ss, Cs, ts) {
      const ks = function(ss) {
          const Cs = new Int32Array(ss.length * ls.h);
          return ss.forEach(((ss, ts) => {
            const ks = ts * ls.h;
            if (4 === ss.length) {
              const [ts, os, Es, Ps] = ss;
              Cs.set([ts, os, Es, ts, os, Es, Ps], ks)
            } else {
              const [ts, os, Es, Ps, Os, zs, hs] = ss;
              Cs.set([ts, Es, Os, os, Ps, zs, hs], ks)
            }
          })), Cs
        }(ts),
        os = (Cs, ts, ks, os) => {
          ss.setBlockNoMulti(Cs, ts, ks, os, !0)
        };
      ss.client.gameRecorder.isCapturing() ? (0, ls.sb)(ks, (0, ls.rb)(ks), os) : ss.mD.OD.hU(ks, {
        Css: os,
        isHookId: Cs => ss.blockChangeHasHooks(Cs),
        watched: () => function(ss, Cs, ts) {
          const ks = [],
            os = (ss, Cs, ts) => {
              ks.push(ss, Cs, ts)
            },
            Es = new Set;
          for (let Ps = 0; Ps < ts.length; Ps += ls.h)
            for (let Cs = (0, vs.V)(ts[Ps]); Cs <= (0, vs.V)(ts[Ps + 3]); Cs++)
              for (let ks = (0, vs.V)(ts[Ps + 1]); ks <= (0, vs.V)(ts[Ps + 4]); ks++)
                for (let Os = (0, vs.V)(ts[Ps + 2]); Os <= (0, vs.V)(ts[Ps + 5]); Os++) {
                  const ts = `${Cs}|${ks}|${Os}`;
                  Es.has(ts) || (Es.add(ts), ss.blockDataOwner.forEachDataCell(Cs, ks, Os, os))
                }
          return Cs.forEachCell(os), Int32Array.from(ks)
        }(ss, Cs, ks)
      }), ss.mD.xos()
    }

    function Gs(ss) {
      ss.oPs = new Set, ss.OPs = new Set, ss.EPs = new Set, ss.zPs = new Set, ss.PPs = [], ss.hPs = [], ss.f4 = new Set, ss.uC = [], ss.K4 = []
    }
    class as {
      constructor(ss) {
        this.mD = ss
      }
      register(ss) {
        const Cs = this.mD,
          ts = (0, zs.c)();
        ss.oM(hs._, (ss => {
          Cs.OD.oPs.add(ss), Cs.OD.OPs.delete(ss)
        })), ss.oM(hs.db, (ss => {
          Cs.OD.OPs.add(ss), Cs.OD.oPs.delete(ss)
        })), ss.oM(hs.Yd, (ss => {
          Cs.OD.OPs.delete(ss), Cs.OD.oPs.delete(ss)
        })), ss.oM(hs.cb, (ss => {
          Cs.OD.EPs.add(ss), Cs.OD.zPs.delete(ss)
        })), ss.oM(hs.jb, (ss => {
          Cs.OD.zPs.add(ss), Cs.OD.EPs.delete(ss)
        })), ss.oM(hs.ee, (ss => {
          Cs.OD.zPs.delete(ss), Cs.OD.EPs.delete(ss)
        })), ss.oM(hs.$, (ss => {
          (0, xs.Z)(ss, Cs.OD.hPs), (0, xs.Z)(ss, Cs.OD.PPs), Cs.OD.PPs.push(ss)
        })), ss.oM(hs.hb, (ss => {
          (0, xs.Z)(ss, Cs.OD.PPs), (0, xs.Z)(ss, Cs.OD.hPs), Cs.OD.hPs.push(ss)
        })), ss.oM(hs.ae, (ss => {
          (0, xs.Z)(ss, Cs.OD.PPs), (0, xs.Z)(ss, Cs.OD.hPs)
        })), ss.oM(hs.Kf, (ss => {
          let {
            Io: ts,
            Yo: ks
          } = ss;
          ks ? Cs.OD.f4.delete(ts) : Cs.OD.f4.add(ts)
        })), ss.oM(hs.Jf, (ss => {
          let {
            uC: ks,
            nC: os
          } = ss;
          ts.updateWalkThroughRect(Cs.RY, ks, os)
        })), (0, ks.onGameResetOnce)((() => {
          Gs(Cs.OD)
        })), ss.oM(hs.ic, (ss => {
          us.e.applyServerUpdate(ss)
        })), ss.oM(hs.lb, (ss => {
          ts.applyServerBlocks((() => {
            ! function(ss, Cs) {
              for (const {
                  zt: ts,
                  ht: ks
                }
                of Cs) {
                const Cs = ns.c[ks];
                if (Cs) {
                  const {
                    compX: ks,
                    compY: os,
                    compZ: Es,
                    mainMultiblock: Ps
                  } = Cs;
                  ss.OM(ts[0] - ks, ts[1] - os, ts[2] - Es, Ps)
                }
              }
              for (const {
                  zt: ts,
                  ht: ks,
                  xt: os
                }
                of Cs) ss.setBlockNoMulti(ts[0], ts[1], ts[2], ks, !0), ss.blockDataOwner.setBlockData(ts[0], ts[1], ts[2], null === os ? void 0 : JSON.parse(os)), ss.blockAdded(ts[0], ts[1], ts[2], ks)
            }(ts, ss)
          })), Ms.j.vx("changeBlockFail", ss), Ms.j.vx("blockChangeRefused"), ts.client.triggerGameCallback("onChangeBlockFail", ss), Ms.j.vx("EditBoard", {
            pos: null
          }), Ms.j.vx("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const os = ss => {
          ts.applyServerBlocks((() => {
            Vs(ts, us.e, ss)
          }))
        };
        ss.oM(hs.Kb, os), ss.oM(hs._b, os), ss.oM(hs.Af, (ss => {
          let {
            nP: Cs,
            vP: ks
          } = ss;
          if (ts.nss(Cs[0], Cs[1], Cs[2])) {
            const ss = (0, zs.c)().Av(Cs[0], Cs[1], Cs[2]);
            (0, zs.c)().updateMailboxContents(Cs[0], Cs[1], Cs[2], ss, ks)
          }
        })), ss.oM(hs.Ae, (ss => {
          let {
            pos: Cs,
            data: ks
          } = ss;
          ts.blockDataOwner.setBlockData(Cs[0], Cs[1], Cs[2], ks), ts.blockAdded(Cs[0], Cs[1], Cs[2], ts.Av(Cs[0], Cs[1], Cs[2]))
        }))
      }
    }
    var Fs = ts(40227),
      Bs = ts(39407),
      bs = ts(41160),
      cs = ts(40992),
      Ks = ts(41177);
    class Rs {
      constructor(ss, Cs) {
        this.mD = ss, this.setUpQueuedEntity = Cs
      }
      register(ss) {
        const Cs = this.mD,
          ts = (0, zs.c)();
        ss.oM(hs.Y, (ss => {
          let {
            Qo: Cs,
            Jo: ts
          } = ss;
          this.setUpQueuedEntity(Cs), Cs = (0, Bs.b)(Cs), (0, zs.c)().client.gameRecorder.recordBulletShot(Cs, ts), Ms.j.vx(`bulletShot|${Cs}`, {
            bulletDirections: ts
          })
        })), ss.oM(hs.mc, (ss => {
          let {
            ro: Cs,
            Zo: ts
          } = ss;
          Ms.j.vx("damagedByOtherPlayer", {
            ro: Cs,
            direction: ts
          }, !0)
        })), ss.oM(hs.xd, (ss => {
          Ms.j.vx("playerKilled", ss, !0), (0, Bs.h)(ss.killerEId) && !(0, Bs.h)(ss.deadEId) && Ms.j.vx("sessionReplayPlayerKill", {
            killstreak: ss.killstreak
          }), (0, zs.c)().client.gameRecorder.recordPlayerKilled(ss.deadEId, ss.killerEId, ss.withItem, ss.killstreak)
        })), ss.oM(hs.Sb, (ss => {
          Ms.j.vx("customKillfeed", ss, !0), (0, zs.c)().client.gameRecorder.recordCustomKillfeed(ss.killer, ss.victim, ss.withItem)
        })), ss.oM(hs.Hd, (ss => {
          let {
            tk: ts,
            kk: ks
          } = ss;
          this.setUpQueuedEntity(ts);
          const os = Cs.jF.LEs(ts);
          null !== os && void 0 !== os && os.isGun() && os.reload(Date.now(), ks)
        })), ss.oM(hs.te, (ss => {
          let {
            Uo: ts,
            yo: ks
          } = ss;
          const os = ks ? (0, Ks.e)(Cs, ks) : void 0;
          Ms.j.vx("sendHitmarker", {
            Uo: ts,
            screenPos: os
          }, !0)
        })), ss.oM(hs.Nc, (ss => {
          let {
            TE: ks,
            ME: os,
            XE: Es,
            AE: Ps,
            SE: Os,
            uE: zs,
            nE: hs
          } = ss;
          this.setUpQueuedEntity(ks), ks = (0, Bs.b)(ks);
          const ps = Cs.jF.aEs(ks);
          if (ps && (ps.lastHurtTime = performance.now()), (0, bs.playRigHurt)(Cs, ks, zs), Ms.j.vx("lifeformHurt", {
              eId: ks,
              nE: hs
            }), os) {
            const ss = (0, Ks.e)(Cs, os.yo);
            Ms.j.vx("yourAttackHit", {
              Uo: Ps,
              screenPos: ss,
              hitSelf: ks === Cs.RY
            })
          }
          ks === Cs.RY && (ts.shakePlayerCamera(ks, Os / 40, 200), Ms.j.vx("closeShopOnDamaged", null), Ms.j.vx("damagedByOtherPlayer", {
            ro: null,
            direction: zs,
            SE: Os
          }, !0));
          const xs = Cs.jF.cV(ks);
          if (xs && (Es || Ps)) {
            const ss = [xs[0], xs[1] + 1, xs[2]];
            Es && (0, cs.g)(Cs, cs.x, ss, 15), Ps && (0, cs.g)(Cs, cs.o, ss, 10)
          }
        })), ss.oM(hs.Mc, (ss => {
          let {
            dE: ts,
            eE: ks,
            NE: os
          } = ss;
          (0, Fs.d)(Cs).setHealthFrac((0, Bs.b)(ts), os), Ms.j.vx("lifeformHealthChanged", {
            eId: (0, Bs.b)(ts),
            eE: ks,
            NE: os
          })
        })), ss.oM(hs.U, (ss => {
          let {
            ls: ts,
            Vs: ks
          } = ss;
          (0, zs.c)().playerAttacked(Cs.RY, ts, ks)
        })), ss.oM(hs.rb, (() => {
          const ss = Cs.jF.LEs(Cs.RY);
          null !== ss && void 0 !== ss && ss.isChargeable() && ss.finishCharging(!1, Date.now())
        })), ss.oM(hs.Vb, (ss => {
          let {
            Ks: Cs,
            Rs: ts,
            Ls: ks,
            ZE: os,
            QE: Es,
            JE: Ps
          } = ss;
          Cs = (0, Bs.b)(Cs), (0, zs.c)().client.updateEffect(Cs, ts, {
            displayName: ks,
            icon: os,
            duration: Es,
            level: Ps
          })
        })), ss.oM(hs.Kd, (ss => {
          let {
            Ks: Cs,
            Rs: ts
          } = ss;
          Cs = (0, Bs.b)(Cs), (0, zs.c)().client.removeEffect(Cs, ts)
        })), ss.oM(hs.uf, (ss => {
          Ms.j.vx("ttbEffectMultiplier", ss)
        }))
      }
    }
    var Ls = ts(42172),
      gs = ts(40224),
      Us = ts(3383),
      ys = ts(41189),
      Ws = ts(39378),
      is = ts(39381),
      rs = ts(40151),
      Zs = ts(40245),
      Qs = ts(41197),
      Is = ts(42177);
    class Ys {
      constructor(ss, Cs) {
        this.mD = ss, this.setUpQueuedEntity = Cs
      }
      register(ss) {
        const Cs = this.mD,
          ts = (0, zs.c)();
        ss.oM(hs.Xc, (ss => {
          let {
            eId: ts,
            settings: ks
          } = ss;
          (0, Zs.e)(ts);
          for (const Cs in ks)(0, Zs.c)(ts, Cs, ks[Cs]);
          if ("canSee" in ks && Cs.jF.Vos(ts, "hidingMeshManager")) {
            const ss = Cs.jF.getState(ts, "hidingMeshManager");
            ss.canSee = (0, Qs.d)("canSee", ks.canSee), ss._forceUpdate = !0
          }
        })), ss.oM(hs.P, (ss => {
          let {
            ss: ts,
            Cs: ks,
            animationScript: os,
            ks: Es,
            os: Ps,
            Es: Os,
            Ps: hs
          } = ss;
          ts = (0, Bs.b)(ts);
          const ps = null === os && null !== Os ? (0, Ls.d)(Os, hs) : os;
          (0, zs.c)().client.gameRecorder.recordAnimateEntity(ts, ks, ps, Es, Ps), (0, Fs.d)(Cs).animations.animateEntity(ts, ks, os, Es, Ps, Os, hs), null !== os || ts === Cs.RY && ks === gs.c.Emote && (0, zs.c)().client.cameraController.endTemporaryThirdPerson()
        })), ss.oM(hs.qe, (ss => {
          (0, Is.c)(ss)
        })), ss.oM(hs.ud, (ss => {
          for (const Cs of ss)(0, ys.t)(Cs);
          Ms.j.vx("playerCosmeticsUpdated", ss, !0)
        })), ss.oM(hs.S, (ss => {
          for (const ts of ss)(0, rs.c)(Cs, ts)
        })), ss.oM(hs.Yc, (ss => {
          (0, cs.k)(Cs, (0, xs.n)(ss))
        })), ss.oM(hs._c, (ss => {
          Us.d[ss.xE] ? (0, cs.k)(Cs, {
            ...Us.d[ss.xE],
            pos1: ss.pos1,
            pos2: ss.pos2
          }) : console.error(`Unknown preset id: ${ss.xE}`)
        })), ss.oM(hs.rd, (ss => {
          var Cs, ts;
          let {
            DP: ks,
            qP: os,
            fP: Es,
            HP: Ps
          } = ss, {
            MP: Os,
            wP: hs
          } = null !== Ps && void 0 !== Ps ? Ps : {};
          const {
            TP: ps
          } = null !== Ps && void 0 !== Ps ? Ps : {};
          Os = null !== (Cs = Os) && void 0 !== Cs ? Cs : void 0, hs = null !== (ts = hs) && void 0 !== ts ? ts : void 0, "string" === typeof ps && this.setUpQueuedEntity(ps), (0, zs.c)().client.gameRecorder.recordPlaySound(ks, os, Es, Ps), Ws.e.play((0, is.f)(ks), os, ps, Os, hs).rate(Es)
        })), ss.oM(hs.Df, (ss => {
          for (const Cs in ss) {
            const ks = ss[Cs];
            for (const ss in ks) ts.client.meshCreator.handleParticleSystemUpdate(Cs, ss, ks[ss])
          }
        }))
      }
    }
    var ds = ts(40873),
      es = ts(40830);
    class Ns {
      constructor(ss) {
        this.mD = ss
      }
      register(ss) {
        const Cs = this.mD,
          ts = (0, zs.c)();

        function ks() {
          return Cs.jF.HEs(Cs.RY)
        }
        ss.oM(hs.vc, (ss => {
          let {
            eo: ts,
            mo: ks,
            jo: os,
            sE: Es,
            CE: Ps,
            tE: Os,
            kE: zs,
            oE: hs,
            EE: ps
          } = ss;
          if (!Cs.jF.Vos(ts, "itemState")) return void(0, ds.j)(Cs, ts, [Ps, Os, zs], ks, {
            amount: os,
            attributes: JSON.parse(Es),
            oE: hs,
            size: ps
          });
          const xs = Cs.jF.getState(ts, "itemState");
          xs.amount = os, xs.oE = hs, xs.creationTime = Date.now(), (0, es.setServerPosition)(Cs.jF.getState(ts, "smoothToServerPos"), Ps, Os, zs)
        })), ss.oM(hs.kb, (ss => {
          (0, Fs.d)(Cs).setCantPickUp(ss, !0), Cs.jF.Vos(ss, "itemState") && (Cs.jF.getState(ss, "itemState").oE = !0)
        })), ss.oM(hs.Vd, (ss => {
          (0, Fs.d)(Cs).setCantPickUp(ss, !1), Cs.jF.Vos(ss, "itemState") && (Cs.jF.getState(ss, "itemState").oE = !1)
        })), ss.oM(hs.md, (ss => {
          let {
            pickUpItems: Cs,
            pickUpAckSeq: ts
          } = ss;
          for (const {
              name: os,
              amount: Es,
              attributes: Ps
            }
            of Cs) ks().pickUpItem({
            name: os,
            amount: Es,
            typeObj: ds.s[os],
            attributes: Ps
          });
          (0, zs.c)().client.inventoryPrediction.serverChangeApplied(ts)
        })), ss.oM(hs.Ve, (ss => {
          let {
            index: ts,
            name: ks,
            amount: os,
            attributes: Es,
            setSlotAckSeq: Ps
          } = ss;
          const Os = Cs.jF.TEs(Cs.RY);
          (ts < Os.playerInventory.numSlots || Os.HC || Os.inCreative) && Os.setItemSlot(ts, ks, os, Es), (0, zs.c)().client.inventoryPrediction.serverChangeApplied(Ps)
        })), ss.oM(hs.uc, (ss => {
          (0, zs.c)().client.inventoryPrediction.acknowledge(ss)
        })), ss.oM(hs.M, (ss => {
          let {
            XP: Cs,
            AP: ts,
            SP: ks,
            uP: os
          } = ss;
          (0, zs.c)().client.itemDropPrediction.onActionItemDrops(Cs, ts, ks, os)
        })), ss.oM(hs.Gb, (ss => {
          ks().clearInventory(), (0, zs.c)().client.inventoryPrediction.serverChangeApplied(ss)
        })), ss.oM(hs.We, (ss => {
          Ms.j.vx("setSelectedInventorySlotI", ss, !0)
        })), ss.oM(hs.yb, (ss => {
          let {
            KC: ts,
            RC: ks,
            gC: os,
            UC: Es,
            yC: Ps,
            WC: Os,
            iC: hs,
            rC: ps
          } = ss;
          const xs = Cs.jF.TEs(Cs.RY);
          if (Os) {
            const {
              fC: ss,
              SC: Cs
            } = ps;
            return (0, zs.c)().client.inventoryPrediction.Fks(Cs, (() => {
              xs.chestRefreshed(ks, os, Es, hs, ss)
            })) && Ms.j.vx("chestToggleFromServer", !1, !0), void Ms.j.vx("chestRefreshedFromServer")
          }(ts || xs.HC) && (ts ? (xs.chestOpened(ks, os, Es, Ps, hs), null !== Ps && (0, zs.c)().client.ironChestPasskeyCache.onChestOpened(Es, Ps)) : xs.chestClosed(), Ms.j.vx("chestToggleFromServer", ts, !0))
        })), ss.oM(hs.Ub, (ss => {
          let {
            craftingRecipeItemName: ks,
            recipesForItem: os
          } = ss;
          ks ? ts.craftingManager.editRecipesForPlayer(Cs.RY, ks, os) : ts.craftingManager.resetAllPlayerRecipes(Cs.RY), Ms.j.vx("craftingRecipesEdited", {
            itemName: ks,
            recipesForItem: os
          })
        })), ss.oM(hs.Md, (ss => {
          let {
            co: Cs,
            Ko: ts,
            Ro: os
          } = ss;
          ks().removeItemName(Cs, ts), (0, zs.c)().client.inventoryPrediction.serverChangeApplied(os)
        })), ss.oM(hs.Ld, (ss => {
          let {
            DE: ks
          } = ss;
          ts.craftingManager.removeRecipes(Cs.RY, ks), Ms.j.vx("craftingRecipesEdited", {
            itemName: ks,
            recipesForItem: []
          })
        }))
      }
    }
    var ms = ts(8381),
      sC = ts(40683),
      CC = ts(416),
      tC = ts.n(CC),
      kC = ts(5963),
      oC = ts(40762),
      EC = ts(41350),
      PC = ts(40674);
    class OC {
      constructor(ss, Cs) {
        this.mD = ss, this.setUpQueuedEntity = Cs
      }
      register(ss) {
        const Cs = this.mD,
          ts = (0, zs.c)();
        ss.oM(hs.pf, (ss => {
          let {
            oC: ts,
            PC: os,
            OC: Es,
            zC: Ps
          } = ss;
          const Os = [os, Es, Ps];
          Cs.jF.setPosition(Cs.RY, Os), (0, ks.sendColyMessage)(hs.Rg, {
            Az: ts,
            Sz: kC.g
          }), Ms.j.vx("localPlayerTeleported", {
            pos: Os,
            isCorrection: !1
          })
        })), ss.oM(hs.hd, (ss => {
          let {
            bk: Cs,
            ck: ts,
            Kk: ks,
            Rk: os
          } = ss;
          this.setUpQueuedEntity(Cs);
          const Es = [ts, ks, os];
          Ms.j.vx(`otherPlayerTeleported|${Cs}`, {
            pos: Es
          })
        })), ss.oM(hs.Ad, (ss => {
          let {
            QC: ts,
            JC: os,
            IC: Es,
            YC: Ps,
            dC: Os,
            eC: zs,
            NC: ps,
            jC: xs,
            mC: Ds,
            tt: qs
          } = ss;
          const fs = [os, Es, Ps];
          Cs.jF.setPosition(Cs.RY, fs);
          const Hs = Cs.jF.Qos(Cs.RY),
            Ts = Cs.jF.i4(Cs.RY);
          tC().set(Ts.W9, 0, 0, 0), tC().set(Ts.J9, 0, 0, 0), tC().set(Ts.WT, Os, zs, ps), Ts.I9(), Hs._flying = null !== qs, qs ? (Hs.flyAccel.kt = qs.kt, Hs.flyAccel.ot = qs.ot) : Hs.flyAccel.reset(), xs && Hs.movementType === ms.n.GLIDING && (Hs.st = xs.st, tC().copy(Hs.Ct, xs.Ct)), (0, ks.sendColyMessage)(hs.Rg, {
            Az: ts,
            Sz: kC.g
          }), Ms.j.vx("localPlayerTeleported", {
            pos: fs,
            isCorrection: !0
          })
        })), ss.oM(hs.Xe, (ss => {
          let {
            vehicleEId: Cs,
            overrides: ts
          } = ss;
          (0, zs.c)().applyRiddenVehicleSettingOverrides(Cs, ts)
        })), ss.oM(hs.Hf, (ss => {
          let {
            Tt: ts,
            Mt: ks,
            wt: os
          } = ss;
          const Es = Cs.jF.Qos(Cs.RY).physicsState.type === ms.q.SLEEPING && ts === ms.q.DEFAULT;
          (0, zs.c)().updatePositionAndPhysics(Cs.RY, {
            type: ts,
            tier: ks
          }, !0, os), Es && (0, zs.c)().updateHeldVehicleStatus()
        })), ss.oM(hs.pb, (ss => {
          let {
            pP: ts,
            xP: ks
          } = ss;
          Cs.jF.qEs(Cs.RY).setPose(ts, ks)
        })), ss.oM(hs.Ee, (ss => {
          const {
            Bx: ts,
            JEs: ks
          } = (0, sC.d)([ss[0], ss[1], ss[2]]);
          PC.e.setLookDirection(Cs, ts, ks), (0, oC.s)(ts, ks);
          const os = Cs.jF.qEs(Cs.RY);
          os && (os.heading = ts)
        })), ss.oM(hs.Ge, (ss => {
          ts.client.cameraController.setCameraZoom(ss)
        })), ss.oM(hs.bf, (ss => {
          let {
            IE: ks,
            YE: os
          } = ss;
          ts.shakePlayerCamera(Cs.RY, ks, os)
        })), ss.oM(hs.Bc, (ss => {
          Cs.jF.qEs(Cs.RY).jumpMultiplier.setMultiplierType("jumpEffectAmount", ss)
        })), (0, ks.onGameResetOnce)((() => {
          Cs.jF.qEs(Cs.RY).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), ss.oM(hs.Q, (ss => {
          Cs.jF.i4(Cs.RY).applyImpulse(ss)
        })), ss.oM(hs._e, (ss => {
          const ts = Cs.jF.i4(Cs.RY);
          tC().set(ts.W9, 0, 0, 0), tC().set(ts.J9, 0, 0, 0), tC().copy(ts.WT, ss), ts.I9()
        })), (0, ks.onGameResetOnce)((() => {
          (0, EC.setFloatingYValue)(Cs.jF.getState(Cs.RY, "physics"), Cs.jF.Jss(Cs.RY), null)
        })), ss.oM(hs.Wb, (ss => {
          let {
            Ek: ts,
            Pk: ks,
            Ok: os
          } = ss;
          const Es = (0, Bs.b)(ts);
          if (Es === Cs.RY) {
            const ss = Cs.jF.Jss(Cs.RY).position;
            os ??= Math.floor(ss[1]) - 1, (0, EC.setFloatingYValue)(Cs.jF.getState(Cs.RY, "physics"), Cs.jF.Jss(Cs.RY), ks ? os : null)
          }(0, Fs.d)(Cs).setFloating(Es, ks, os);
          const Ps = Cs.jF.getState(Es, "floating");
          Ps && (Ps.isFloating = ks, Ps.Ok = ks ? os : null)
        }))
      }
    }

    function zC(ss, Cs, ts, ks, os) {
      let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ss.jF.fEs(ss.RY)) return console.log("Got resync inven but don't have inven component"), void Cs.acknowledge(ks);
      Es && console.error("Had to sync inven"), Cs.Fks(ks, os) && ts.vx("chestToggleFromServer", !1, !0), ts.vx("syncedInvenFromServer")
    }
    var hC = ts(42185),
      pC = ts(11152),
      xC = ts(42187),
      DC = ts(2389);
    var qC = ts(5943);

    function fC(ss) {
      const Cs = ss.OD;
      let ts = 0,
        os = -1,
        Ps = -1 / 0,
        Os = null,
        zs = !0;
      const ps = () => {
        if (++ts % 10 !== 0) return;
        const ps = (0, ks.getLastReceivedPacketId)();
        if (ps <= os) return;
        const [xs, Ds, qs] = ss.jF.cV(ss.RY), fs = ! function(ss) {
          var Cs;
          let ts = null === (Cs = ss.jF.eEs(ss.RY)) || void 0 === Cs ? void 0 : Cs.Zf;
          if (void 0 === ts) return !1;
          const ks = new Set;
          for (; void 0 !== ts && !ks.has(ts);) {
            var os;
            ks.add(ts);
            const Cs = ss.jF.getState(ts, "smoothToServerPos"),
              Es = Array.isArray(Cs) ? null : null === Cs || void 0 === Cs ? void 0 : Cs.serverPosition;
            if (Es) {
              const Cs = ss.jF.cV(ts);
              if (Math.abs(Cs[0] - Es[0]) > 10 || Math.abs(Cs[1] - Es[1]) > 10 || Math.abs(Cs[2] - Es[2]) > 10) return !0
            }
            ts = null === (os = ss.jF.eEs(ts)) || void 0 === os ? void 0 : os.Zf
          }
          return !1
        }(ss) && function(ss, Cs, ts, ks) {
          const os = Es.f.Zx;
          for (let Es = 0; Es < ss.length; Es++) {
            const Ps = ss[Es];
            if (!(0, qC.g)(Cs, ts, ks, Ps[0] * os, Ps[1] * os, Ps[2] * os)) return !1
          }
          return !0
        }(Cs.vT.bx, xs, Ds, qs), Hs = null === Os || Math.abs(xs - Os[0]) > 8 || Math.abs(Ds - Os[1]) > 8 || Math.abs(qs - Os[2]) > 8, Ts = !zs || Hs || performance.now() - Ps >= 1e4;
        zs = fs, fs && Ts && (os = ps, Ps = performance.now(), Os = [xs, Ds, qs], (0, ks.sendColyMessage)(hs.Cg, {
          fO: ps
        }))
      };
      return ss.on("kD", ps), () => {
        ss.off("kD", ps)
      }
    }
    var HC = ts(42194),
      TC = ts(1839),
      MC = ts(4506),
      wC = ts(2194),
      XC = ts(4686),
      AC = ts(6638);
    class SC {
      constructor(ss, Cs, ts) {
        this.mD = ss, this.gameNameWithVariation = Cs, this.connectionResume = ts, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        AC.c.reset(), (0, hC.d)()
      }
      startChunkReports() {
        const ss = function(ss) {
            let Cs = null,
              ts = -1 / 0,
              os = null;
            const Es = () => {
                os = null;
                const Es = Math.ceil(ss.wZ[0]),
                  Ps = Math.ceil(ss.wZ[1]);
                Cs && Cs[0] === Es && Cs[1] === Ps || (Cs = [Es, Ps], ts = performance.now(), (0, ks.sendColyMessage)(hs.Ag, {
                  KO: Es,
                  RO: Ps
                }))
              },
              Ps = () => {
                null === os && (os = setTimeout(Es, Math.max(0, ts + 250 - performance.now())))
              };
            return Es(), ss.on("addRemoveDistanceChanged", Ps), () => {
              ss.off("addRemoveDistanceChanged", Ps), null !== os && (clearTimeout(os), os = null)
            }
          }(this.mD.OD),
          Cs = fC(this.mD);
        this.stopChunkReports = () => {
          ss(), Cs()
        }
      }
      restartChunkStreaming() {
        (0, oC.k)(this.mD, (0, zs.c)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - HC.c)), this.startChunkReports()
      }
      register(ss) {
        const Cs = this.mD,
          ts = (0, zs.c)();
        ss.oM(hs.Tc, (ss => {
          ws.e.applyNewClientOptions(ss)
        })), ss.oM(hs.qd, (ss => {
          MC.d.onReceiveColyseusPing(ss)
        })), ss.oM(hs.Ke, (ss => {
          let {
            key: Cs,
            value: ts
          } = ss;
          (0, Xs.setCookie)(this.gameNameWithVariation, Cs, ts)
        })), ss.oM(hs.Re, (ss => {
          Ms.j.vx("setDiscordReportKey", ss)
        })), (0, ks.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), ss.oM(hs.pc, (os => {
          const {
            gs: Es,
            Us: Ps
          } = os;
          if ((0, ks.setAdjustment)(Ps), this.connectionResume.onInitialInfo(os.ys, os.Ws), ks.offlineInputReplay.wG(os.rs), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Es);
            try {
              null === os.Zs && (0, zs.c)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), Gs(Cs.OD), ws.e.apply({
                shopInfo: null,
                _shopVersion: DC.c
              });
              const ts = Cs.jF.TEs(Cs.RY);
              ts.HC && (ts.chestClosed(), Ms.j.vx("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), Ms.j.vx("initInfoReceived", ss)
            } finally {
              const ss = null === os.Zs ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = ss, this.connectionResume.onResumeInitialInfo(os.Zs, (() => {
                ss.endSeq = (0, zs.c)().client.inventoryPrediction.lastActionSeq
              })), null === ss && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Es), Ms.j.vx("sessionReplayJoinTicket", os.ds), wC.d.markAdmitted(), (0, oC.m)(Cs), Ms.j.vx("loadingScreenState", "loadingPage:loadingWorld"), Cs.bY = Es, Cs.jF.Vos(Cs.RY, Cs.jF.names.entityName) && Cs.jF.Rm(Cs.RY, Cs.jF.names.entityName), (0, zs.c)().setEntityName(Cs.bY, (0, zs.c)().getRawEntityName(Cs.RY)), Cs.PM[Cs.bY] = {}, Cs.jF.Tm(Cs.RY, Cs.jF.names.entityName), Ms.j.vx("initInfoReceived", ss), this.startChunkReports(), ts.client.onServerConnectionFinalised()
        })), ss.oM(hs.ne, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const ss = this.replayResume;
            if (this.replayResume = null, !ss) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: ts
            } = (0, zs.c)().client, {
              sync: os
            } = ss, Es = new Set(ks.offlineInputReplay.takeDroppedActions());
            if (os) {
              var Ps;
              const ks = null !== (Ps = ss.endSeq) && void 0 !== Ps ? Ps : ts.lastActionSeq;
              ts.forget((ss => ss > os.SC && ss <= ks || Es.has(ss))), zC(Cs, ts, Ms.j, os.SC, os.load)
            } else ts.dropPending(), ts.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), ss.oM(hs.if, (ss => {
          let {
            qC: ts,
            XC: ks,
            SC: os
          } = ss;
          const {
            inventoryPrediction: Es
          } = (0, zs.c)().client, Ps = () => {
            Cs.jF.TEs(Cs.RY).loadFromString(ts)
          };
          this.replayResume && (this.replayResume.sync = {
            SC: os,
            load: Ps
          }), zC(Cs, Es, Ms.j, os, Ps, ks)
        })), ss.oM(hs.Gd, (ss => {
          let {
            type: Cs,
            location1: ts,
            location2: ks,
            location3: os,
            score: Es
          } = ss;
          (0, XC.logProgressionEvent)({
            type: Cs,
            location1: ts,
            location2: ks,
            location3: os,
            score: Es
          })
        })), ss.oM(hs.me, (ss => {
          let {
            type: Cs,
            resourceType: ts,
            amount: ks,
            category: os,
            itemName: Es
          } = ss;
          (0, XC.logResourceEvent)({
            type: Cs,
            resourceType: ts,
            amount: ks,
            category: os,
            itemName: Es
          })
        })), ss.oM(hs.Ic, (ss => {
          let {
            leaveEventType: Cs,
            category: ts,
            subCategory: ks,
            value: os
          } = ss;
          (0, XC.updateLeaveValue)({
            leaveEventType: Cs,
            category: ts,
            subCategory: ks,
            value: os
          })
        })), ss.oM(hs.Ob, (ss => {
          let {
            cat1: Cs,
            cat2: ts,
            cat3: ks,
            value: os
          } = ss;
          (0, XC.logCustomAnalyticsEvent)({
            cat1: Cs,
            cat2: ts,
            cat3: ks,
            value: os
          })
        })), ss.oM(hs.Dc, (ss => {
          (0, zs.c)().client.leaveGameUnwanted({
            reason: (0, pC.e)(ss),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, TC.navigatePreserveSearch)("/")
        })), ss.oM(hs.we, (ss => {
          Ms.j.vx("serverUpdating", Date.now() + ss, !0)
        })), ss.oM(hs.Sc, xC.b), ss.oM(hs.Oc, (ss => {
          console.error(`[logErrorToConsole]: ${ss}`)
        }))
      }
    }
    var uC = ts(42196),
      nC = ts(42200),
      vC = ts(717),
      lC = ts(39904),
      VC = ts(3834),
      GC = ts(5543);
    class aC {
      constructor(ss, Cs) {
        this.mD = ss, this.clientApi = Cs
      }
      register(ss) {
        const Cs = this.mD,
          ts = (0, zs.c)();
        ss.oM(hs.vb, (ss => {
          let {
            chatMsgId: Cs,
            worldCodeLineId: ts,
            content: ks,
            chatterEId: os,
            chatterObjectsToReplay: Es
          } = ss;
          Ms.j.vx("chat", {
            serverChatMsgId: Cs,
            worldCodeLineId: ts,
            content: ks,
            chatterEId: os,
            chatterObjectsToReplay: Es
          }, !0)
        })), ss.oM(hs.ub, (ss => {
          let {
            chatMsgId: Cs
          } = ss;
          Ms.j.vx("chatRemoved", Cs, !0)
        })), ss.oM(hs.tf, (ss => {
          Ms.j.vx("TopRightHelper", ss, !0)
        })), ss.oM(hs.lf, (ss => {
          (0, uC.d)(ss)
        })), ss.oM(hs.Hc, (ss => {
          let {
            category: Cs,
            timeframe: ts,
            data: ks
          } = ss;
          Ms.j.vx("leaderboardResponse", {
            category: Cs,
            timeframe: ts,
            data: ks
          })
        })), ss.oM(hs.ff, (() => {
          Ms.j.vx("showShopTutorial", null, !0)
        })), ss.oM(hs.Cd, (ss => {
          Ms.j.vx("progressBarUpdate", ss, !0)
        })), ss.oM(hs.sc, (ss => {
          Ms.j.vx("middleScreenBarInitiate", {
            duration: ss.vE,
            lE: ss.lE,
            horizBarRemOffset: ss.VE
          }, !0)
        })), ss.oM(hs.Pd, (() => {
          Ms.j.vx("middleScreenBarRemove", !0)
        })), ss.oM(hs.Ne, (ss => {
          let {
            id: Cs,
            position: ts,
            style: ks,
            Et: os,
            Ot: Es
          } = ss;
          Ms.j.vx("setDirectionArrow", {
            id: Cs,
            position: ts,
            style: ks,
            text: (0, hs.A)(os),
            Ot: Es
          }, !0)
        })), ss.oM(hs.Db, (ss => {
          let {
            id: Cs
          } = ss;
          Ms.j.vx("clearDirectionArrow", {
            id: Cs
          }, !0)
        })), ss.oM(hs.Lb, (ss => {
          (0, GC.onCosmeticPackGranted)(ss)
        })), ss.oM(hs.bd, (ss => {
          let {
            id: Cs,
            Xt: ts
          } = ss;
          const {
            type: os,
            params: Es
          } = (0, nC.c)(ts), Ps = {
            ...Es
          };
          for (const ks of nC.b) ks in Ps && Ps[ks] && (Ps[ks] = (0, hs.A)(Ps[ks]));
          AC.c.queueQTE(Cs, os, Ps).getResult().then((ss => {
            "boolean" === typeof ss && (0, ks.sendColyMessage)(hs.li, {
              qteId: Cs,
              qteResponse: ss
            })
          }))
        })), ss.oM(hs.Rd, (ss => {
          AC.c.cancelQTE(ss)
        })), (0, ks.onGameResetOnce)((() => {
          AC.c.reset()
        })), ss.oM(hs.fd, (ss => {
          let {
            id: Cs,
            clientParameters: ts
          } = ss;
          (0, hC.g)(Cs, ts)
        })), ss.oM(hs.Td, (ss => {
          (0, hC.i)(ss)
        })), ss.oM(hs.xf, (ss => {
          let {
            text: Cs,
            id: ts,
            destructive: os
          } = ss;
          (0, hC.k)(ts, Cs, os, (ss => {
            (0, ks.sendColyMessage)(hs.yj, {
              uz: ts,
              nz: ss,
              vz: 5
            })
          }))
        })), ss.oM(hs.ld, (ss => {
          let {
            info: Cs
          } = ss;
          Ms.j.vx("overShopInfo", Cs, !0)
        })), ss.oM(hs.dc, (ss => {
          let {
            vC: ts,
            lC: ks
          } = ss;
          this.clientApi.openShop(Cs.RY, ts, ks)
        })), ss.oM(hs.bc, (ss => {
          let {
            Gs: Cs,
            bs: ts,
            cs: ks
          } = ss;
          Ms.j.vx("flyingMiddleMessage", {
            content: (0, hs.A)(Cs),
            bs: ts,
            cs: ks
          }, !0)
        })), ss.oM(hs.Nf, (ss => {
          const Cs = ss === vC.f ? null : {
            message: `Currently loaded as variation: ${ss}`,
            type: "Warning"
          };
          Ms.j.vx("showPermanentBottomMessage", Cs, !0)
        })), ss.oM(hs.fc, (ss => {
          let {
            messageType: Cs,
            data: ks
          } = ss;
          (0, lC.e)(Cs) ? (0, lC.c)(Cs, ks) : ("freeCamPerms" === Cs && ts.client.freeCameraController.setPerms(ks.key, ks.value), ts.client.triggerGameCallback("onReceivedMessageFromServer", Cs, ks))
        })), ss.oM(hs.Jb, VC.n)
      }
    }
    class FC {
      constructor(ss, Cs, ts, ks) {
        this.gameNameWithVariation = ss, this.mD = ts, this.connectionResume = ks, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new Ss.b(Cs, this.mD)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, ks.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      dqs(ss) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new Ss.b(ss, this.mD), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(ss, Cs) {
        const ts = this.mD,
          ks = ss => {
            this.stateReplicationHandler.setUpIfQueued(ss)
          };
        new SC(ts, this.gameNameWithVariation, this.connectionResume).register(ss), new as(ts).register(ss), new Ns(ts).register(ss), new Rs(ts, ks).register(ss), new Ys(ts, ks).register(ss), new aC(ts, Cs).register(ss), new OC(ts, ks).register(ss)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var BC = ts(42202),
      bC = ts(42211),
      cC = ts(1016),
      KC = ts(2126);
    class RC {
      constructor(ss, Cs, ts, ks) {
        this.msgHandler = ts, this.listener = ks, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new BC.b({
          reconnect: ss,
          isLive: () => ks.isLive(),
          onReconnected: ss => {
            this.resumeOnRoom(ss)
          },
          onGaveUp: (ss, Cs) => {
            ks.onGaveUp(ss, Cs)
          },
          freeze: Cs,
          releaseSeat: Cs => {
            ss(Cs).then((ss => {
              ss.leave(!0)
            }), (ss => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", ss)
            }))
          }
        })
      }
      onInitialInfo(ss, Cs) {
        this.session.onInitialInfo(ss, Cs)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(ss, Cs) {
        if (this.session.onResuming(), null === ss) {
          try {
            (0, zs.c)().client.itemDropPrediction.reset()
          } catch (ts) {
            console.error("Error dropping the item drop predictions on resuming", ts)
          }
          return ks.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, zs.c)().client.itemDropPrediction.onResumeReplayOffered(), ks.offlineInputReplay.replayFrom(ss.Is, Cs)
      }
      onResumed(ss) {
        this.setSuspended(!1), (0, ks.resendBeacons)();
        try {
          ss()
        } catch (Cs) {
          console.error("Error completing the resume", Cs)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(ss) {
        const Cs = (0, cC.onVisitSessionGameServerConnected)((() => ss.connection.isOpen));
        ss.rV(Cs);
        const ts = new bC.e((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(ss, "silent"), ss.leave(!1))
        }));
        ss.onStateChange((() => {
          ts.heard()
        }));
        const ks = Cs => {
          Cs.persisted || ss.leave(!0)
        };
        window.addEventListener("pagehide", ks), ss.rV(((Cs, ts) => {
          if (ss === this.attachedRoom && this.listener.isLive()) return (0, Es.j)(Cs) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${Cs}, reconnecting`), this.listener.onDropped(Cs, ts), void this.onConnectionDropped(ss, String(Cs))) : void this.listener.onRoomLeft(Cs, ts)
        })), this.attachedRoom = ss, this.detachRoomListeners = () => {
          Cs(), ts.dispose(), window.removeEventListener("pagehide", ks)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(ss) {
        ss !== this.suspended && (this.suspended = ss, (0, ks.setConnectionSuspended)(ss), (0, zs.c)().client.itemDropPrediction.setSuspended(ss))
      }
      detachRoom() {
        var ss;
        null === (ss = this.detachRoomListeners) || void 0 === ss || ss.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(ss, Cs) {
        (0, KC.reportClientError)("disconnect", "Left room", Cs), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), ks.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(ss.reconnectionToken)
      }
      resumeOnRoom(ss) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), ss.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Is.n)(), ks.offlineInputReplay.onConnectionReplaced(), this.msgHandler.dqs(ss), this.listener.onReconnected(ss), this.attachRoom(ss)
      }
    }
    var LC = ts(2887),
      gC = ts(2895),
      UC = ts(1619),
      yC = ts(1540),
      WC = ts(6222),
      iC = ts(5092),
      rC = ts(1544),
      ZC = ts(40796),
      QC = ts(42215),
      JC = ts(11156),
      IC = ts(42224),
      YC = ts(1444),
      dC = ts(8403),
      eC = ts(39173),
      NC = ts(2062),
      mC = ts(4515),
      jC = ts(1622),
      st = ts(1824);

    function Ct(ss) {
      var Cs, ts;
      if ("object" !== typeof ss || null === ss) return {
        errType: typeof ss
      };
      const ks = ss;
      return {
        errType: null !== (Cs = null === (ts = ss.constructor) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : "",
        errName: "string" === typeof ks.name ? ks.name : "",
        eventType: "string" === typeof ks.type ? ks.type : "",
        errStack: "string" === typeof ks.stack ? ks.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function tt(ss) {
      if ("undefined" !== typeof ProgressEvent && ss instanceof ProgressEvent) return !0;
      if (!(ss instanceof Error)) return !1;
      const Cs = ss.code;
      return "ServerError" === ss.name && void 0 === Cs || "AbortError" === ss.name || "seat reservation expired." === ss.message || "early_leave" === ss.message
    }(0, Hs.o)((ss => {
      (0, KC.reportClientError)("wasm_net", ss)
    }));
    let kt = !0;

    function ot() {
      kt = !1
    }
    class Et {
      constructor(ss) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.mD = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = ss.gameNameWithVariation, this.lobbyName = ss.lobbyName, this.colyClient = ss.colyClient, this.userContext = ss.userContext
      }
      async connectToServer(ss, Cs, ts) {
        ws.e.reset(), ss.PM = {
          [ss.RY]: {}
        }, ss.bY = void 0, (0, Is.n)(), (0, zs.c)().removeAllEntityNames(), (0, zs.c)().setEntityName(ss.RY, this.userContext.getPlayerName()), (0, UC.p)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, NC.e)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Ps = performance.now();
        ts.aborted || (0, yC.F)("wasm_core_ready", Ps);
        const Os = (0, IC.h)(this.userContext, (() => {
          const {
            roomName: ks,
            joinOptions: os
          } = (0, As.g)(this.userContext, this.gameNameWithVariation, this.lobbyName, Cs, (ss => iC.d.isUsingCustomGameTexturePack(ss)));
          return os.joinAdHold = this.joinAdHold, os.renderBackend = (0, mC.d)(ss.CD), (0, jC.p)((() => (0, mC.d)(ss.CD))), (0, QC.i)((() => this.colyClient.joinOrCreateUntil(ts, ks, os)), ts)
        }));
        return Ms.j.vx("loadingScreenState", "loadingPage:joiningLobby"), await Os.then((Cs => {
          if (this.joinedAt = performance.now(), (0, yC.F)("wasm_joined", this.joinedAt), this.mD = ss, this.joinAdHold) {
            const ss = (0, NC.o)((() => {
              Cs.send(os.d), (0, yC.B)(), wC.d.markJoinAdEnded()
            }));
            Cs.rV(ss), (0, ks.onGameResetOnce)(ss)
          }
          const ts = new Ts(Cs);
          this.connectionResume = new RC((ss => this.colyClient.reconnect(ss)), (Cs => {
            ss.HZ(Cs)
          }), ts, {
            isLive: () => (0, zs.c)().client.getMsgHandler() === ts,
            onDropped: (ss, Cs) => {
              (0, gC.i)(ss) || this.logUnrecognisedConnectionLoss(ss, void 0, {
                site: "drop",
                closeReason: null !== Cs && void 0 !== Cs ? Cs : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (ss, Cs) => {
              this.onRoomLeft(ss, Cs)
            },
            onReconnected: ss => {
              this.incomingMsgInitialisor.dqs(ss), this.checkSendPath = (0, ZC.f)(ts, ss, Hs.r)
            },
            onGaveUp: (ss, Cs) => {
              this.onResumeGaveUp(ss, Cs)
            }
          }), this.connectionResume.attachRoom(Cs), (0, ks.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Es = ts.send,
            Ps = ts.oM,
            Os = ts.fPs.send,
            hs = ts.fPs.oM,
            ps = ts.Iqs;
          this.checkSendPath = (0, ZC.f)(ts, Cs, Hs.r);
          const xs = setInterval((() => {
            Es === ts.send && Ps === ts.oM && Os === ts.fPs.send && hs === ts.fPs.oM && ps === ts.Iqs || ot(), this.checkSendPath()
          }), 1e4);
          return (0, ks.onGameResetOnce)((() => {
            clearInterval(xs)
          })), {
            success: !0,
            successDetails: ts
          }
        })).catch((Cs => {
          if (ts.aborted && Cs === (0, YC.f)(ts)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (Cs instanceof dC.d) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: Cs.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, eC.b)(Cs, Cs.leg)
            }
          };
          ss.NH(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${Cs.code}\n`, Cs);
          const ks = Cs.code;
          return ks !== Es.b.serverUpdating.code || (0, UC.j)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(ks, Cs.message, {
                site: "join",
                sinceJoinStart: (0, gC.b)(performance.now() - Ps),
                ...Ct(Cs)
              }, tt(Cs)),
              rematch: (0, QC.e)(Cs),
              gameRefused: (0, JC.c)(Cs),
              joinFailure: (0, eC.b)(Cs, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Es.b.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(ss, Cs, ts) {
        Ms.j.vx("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new FC(this.gameNameWithVariation, Cs.fPs, ss, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const os = Cs.jqs();
        this.incomingMsgInitialisor.setupOnMessageListeners(os, ts), (0, ks.onConnectionToServerReady)(os, Cs), this.joinAdHold && wC.d.markAdmissionAwaited(), os.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(ss, Cs) {
        (0, rC.mH)(new Error("Reconnect failed"), {
          ...(0, LC.m)(Cs),
          game: this.gameNameWithVariation
        }), (0, KC.reportClientError)("disconnect", "Reconnect failed", Cs.reason), (0, zs.c)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !ss,
          canPlayAgain: ss,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, TC.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, gC.b)(performance.now() - this.joinedAt)
      }
      onRoomLeft(ss, Cs) {
        var ts;
        if (ss === Es.b.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${ss}`), ss === Es.b.serverUpdating.code && !(0, UC.j)()) return (0, KC.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, zs.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.mD.NH(`Kicked from server with code ${ss}`, new Error);
        const ks = Object.keys(Es.b).find((Cs => Es.b[Cs].code === ss));
        (0, KC.reportClientError)("disconnect", "Left room", null !== ks && void 0 !== ks ? ks : String(ss)), st.e.leftGame(this.gameNameWithVariation, ss);
        const os = this.onConnectionToServerLost(ss, void 0, {
          site: "leave",
          closeReason: null !== Cs && void 0 !== Cs ? Cs : "",
          sinceJoined: this.sinceJoined()
        });
        (0, zs.c)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${os.reason}`,
          canReconnect: os.canReconnect,
          requiresRefresh: os.requiresRefresh,
          automaticallyReconnect: null !== (ts = os.automaticallyReconnect) && void 0 !== ts && ts
        }), (0, TC.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, WC.w)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, TC.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(ss, Cs, ts) {
        var ks;
        let os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (ks = Cs) && void 0 !== ks && ks.endsWith(Es.l) && (this.userContext.invalidateTrafficCode(), Cs = Cs.replace(Es.l, "")), ss === Es.b.outdatedVersion.code) return console.error("Outdated client with version ", Ps.e, ", refreshing page"), (0, Xs.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (ss === Es.b.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, Xs.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Ps in Es.b) {
          const {
            code: ts,
            text: ks,
            canReconnect: os
          } = Es.b[Ps];
          if (ts === ss) {
            console.log("matched known error", ss, "leaving game");
            return {
              reason: "" !== ks ? ks : Cs || `Code: ${ss}`,
              requiresRefresh: !1,
              canReconnect: os,
              automaticallyReconnect: ts === Es.b.customGameUpdated.code || ts === Es.b.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, gC.e)(ss) || os ? console.warn("Connection lost", ss, Cs) : this.logUnrecognisedConnectionLoss(ss, Cs, ts), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${ss}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: os ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(ss, Cs, ts) {
        (0, rC.mH)(new Error("Unrecognised connection loss"), {
          code: String(ss),
          cause: null !== Cs && void 0 !== Cs ? Cs : "",
          ...ts,
          game: this.gameNameWithVariation,
          ...(0, gC.l)()
        })
      }
    }
  },
  42154: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => et,
      e: () => tk
    });
    var ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, Us, ys, Ws, is, rs, Zs, Qs, Is, Ys, ds, es, Ns, ms, sC, CC, tC, kC, oC, EC, PC, OC, zC, hC, pC, xC, DC, qC, fC, HC, TC, MC, wC, XC, AC, SC, uC, nC, vC, lC, VC, GC, aC, FC, BC, bC, cC, KC, RC, LC, gC, UC, yC, WC, iC, rC, ZC, QC, JC, IC, YC, dC, eC, NC, mC, jC, st = ts(14),
      Ct = ts(40227),
      tt = ts(42163),
      kt = ts(42167),
      ot = ts(11417),
      Et = ts(702),
      Pt = ts(698),
      Ot = ts(39467);
    let zt = (ks = (0, ot.type)("number"), os = (0, ot.type)("number"), Es = (0, ot.type)("number"), Ps = (0, ot.type)("number"), Os = (0, ot.type)("number"), zs = (0, ot.type)("number"), hs = (0, ot.type)("string"), ps = class extends ot.Schema {
        constructor() {
          super(...arguments), (0, tt.b)(this, "id", xs, this), (0, tt.b)(this, "amount", Ds, this), (0, tt.b)(this, "x", qs, this), (0, tt.b)(this, "y", fs, this), (0, tt.b)(this, "z", Hs, this), (0, tt.b)(this, "size", Ts, this), (0, tt.b)(this, "attributes", Ms, this)
        }
      }, xs = (0, kt.c)(ps.prototype, "id", [ks], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ds = (0, kt.c)(ps.prototype, "amount", [os], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qs = (0, kt.c)(ps.prototype, "x", [Es], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), fs = (0, kt.c)(ps.prototype, "y", [Ps], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Hs = (0, kt.c)(ps.prototype, "z", [Os], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ts = (0, kt.c)(ps.prototype, "size", [zs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Ms = (0, kt.c)(ps.prototype, "attributes", [hs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), ps),
      ht = (ws = (0, ot.type)("string"), Xs = (0, ot.type)("string"), As = class extends ot.Schema {
        constructor() {
          super(...arguments), (0, tt.b)(this, "itemName", Ss, this), (0, tt.b)(this, "enchantmentTier", us, this)
        }
      }, Ss = (0, kt.c)(As.prototype, "itemName", [ws], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), us = (0, kt.c)(As.prototype, "enchantmentTier", [Xs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), As),
      pt = (ns = (0, ot.type)("string"), vs = (0, ot.type)("string"), ls = (0, ot.type)("number"), Vs = (0, ot.type)("number"), Gs = (0, ot.type)("number"), as = (0, ot.type)("float32"), Fs = (0, ot.type)("float32"), Bs = (0, ot.type)("float32"), bs = (0, ot.type)("string"), cs = (0, ot.type)(["number"]), Ks = (0, ot.type)("boolean"), Rs = class extends ot.Schema {
        constructor() {
          super(...arguments), (0, tt.b)(this, "type", Ls, this), (0, tt.b)(this, "name", gs, this), (0, tt.b)(this, "x", Us, this), (0, tt.b)(this, "y", ys, this), (0, tt.b)(this, "z", Ws, this), (0, tt.b)(this, "xRotation", is, this), (0, tt.b)(this, "yRotation", rs, this), (0, tt.b)(this, "zRotation", Zs, this), (0, tt.b)(this, "followingEId", Qs, this), (0, tt.b)(this, "followingOffset", Is, this), (0, tt.b)(this, "shouldMatchFollowingEntityRotation", Ys, this)
        }
      }, Ls = (0, kt.c)(Rs.prototype, "type", [ns], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), gs = (0, kt.c)(Rs.prototype, "name", [vs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Us = (0, kt.c)(Rs.prototype, "x", [ls], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ys = (0, kt.c)(Rs.prototype, "y", [Vs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ws = (0, kt.c)(Rs.prototype, "z", [Gs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), is = (0, kt.c)(Rs.prototype, "xRotation", [as], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), rs = (0, kt.c)(Rs.prototype, "yRotation", [Fs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Zs = (0, kt.c)(Rs.prototype, "zRotation", [Bs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Qs = (0, kt.c)(Rs.prototype, "followingEId", [bs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Is = (0, kt.c)(Rs.prototype, "followingOffset", [cs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ot.ArraySchema(0, 0, 0)
        }
      }), Ys = (0, kt.c)(Rs.prototype, "shouldMatchFollowingEntityRotation", [Ks], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Rs),
      xt = (ds = (0, ot.type)("float32"), es = (0, ot.type)("float32"), Ns = (0, ot.type)("boolean"), ms = (0, ot.type)("boolean"), sC = (0, ot.type)("float32"), CC = (0, ot.type)("boolean"), tC = (0, ot.type)("string"), kC = (0, ot.type)("string"), oC = (0, ot.type)("string"), EC = (0, ot.type)("string"), PC = (0, ot.type)(["number"]), OC = (0, ot.type)("number"), zC = (0, ot.type)({
        map: ht
      }), hC = class extends pt {
        constructor() {
          super(...arguments), (0, tt.b)(this, "scale", pC, this), (0, tt.b)(this, "speed", xC, this), (0, tt.b)(this, "jumping", DC, this), (0, tt.b)(this, "crouching", qC, this), (0, tt.b)(this, "cameraPitch", fC, this), (0, tt.b)(this, "armSwinging", HC, this), (0, tt.b)(this, "heldItemName", TC, this), (0, tt.b)(this, "heldItemEnchantmentTier", MC, this), (0, tt.b)(this, "pose", wC, this), (0, tt.b)(this, "ridingVehicleEId", XC, this), (0, tt.b)(this, "meshOffset", AC, this), (0, tt.b)(this, "baseRenderHeading", SC, this), (0, tt.b)(this, "armour", uC, this)
        }
      }, pC = (0, kt.c)(hC.prototype, "scale", [ds], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), xC = (0, kt.c)(hC.prototype, "speed", [es], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), DC = (0, kt.c)(hC.prototype, "jumping", [Ns], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), qC = (0, kt.c)(hC.prototype, "crouching", [ms], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), fC = (0, kt.c)(hC.prototype, "cameraPitch", [sC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), HC = (0, kt.c)(hC.prototype, "armSwinging", [CC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), TC = (0, kt.c)(hC.prototype, "heldItemName", [tC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), MC = (0, kt.c)(hC.prototype, "heldItemEnchantmentTier", [kC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), wC = (0, kt.c)(hC.prototype, "pose", [oC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), XC = (0, kt.c)(hC.prototype, "ridingVehicleEId", [EC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), AC = (0, kt.c)(hC.prototype, "meshOffset", [PC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ot.ArraySchema(0, 0, 0)
        }
      }), SC = (0, kt.c)(hC.prototype, "baseRenderHeading", [OC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), uC = (0, kt.c)(hC.prototype, "armour", [zC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ot.MapSchema
        }
      }), hC),
      Dt = (nC = (0, ot.type)("string"), vC = (0, ot.type)("string"), lC = (0, ot.type)("string"), VC = (0, ot.type)("uint8"), GC = class extends xt {
        constructor() {
          super(...arguments), (0, tt.b)(this, "variation", aC, this), (0, tt.b)(this, "ownerDbId", FC, this), (0, tt.b)(this, "metaInfo", BC, this), (0, tt.b)(this, "aiState", bC, this)
        }
      }, aC = (0, kt.c)(GC.prototype, "variation", [nC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), FC = (0, kt.c)(GC.prototype, "ownerDbId", [vC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), BC = (0, kt.c)(GC.prototype, "metaInfo", [lC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), bC = (0, kt.c)(GC.prototype, "aiState", [VC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), GC);
    cC = (0, ot.type)("string"), KC = (0, ot.type)("string"), RC = (0, ot.type)("string"), LC = (0, ot.type)("string"), gC = class extends pt {
      constructor() {
        super(...arguments), (0, tt.b)(this, "meshKind", UC, this), (0, tt.b)(this, "meshOpts", yC, this), (0, tt.b)(this, "pose", WC, this), (0, tt.b)(this, "leaderboardTop", iC, this)
      }
    }, UC = (0, kt.c)(gC.prototype, "meshKind", [cC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), yC = (0, kt.c)(gC.prototype, "meshOpts", [KC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), WC = (0, kt.c)(gC.prototype, "pose", [RC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), iC = (0, kt.c)(gC.prototype, "leaderboardTop", [LC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function qt(ss) {
      return Object.keys(ot.Metadata.getFields(ss))
    }
    const ft = qt(Dt);
    for (const kk of Et.w)
      if (!ft.includes(kk)) throw new Error(`Mob Schema is missing a networked property: "${kk}"`);
    const Ht = qt((rC = (0, ot.type)("string"), ZC = (0, ot.type)("float32"), QC = (0, ot.type)("float32"), JC = (0, ot.type)("float32"), IC = (0, ot.type)("float32"), YC = class extends pt {
      constructor() {
        super(...arguments), (0, tt.b)(this, "soundName", dC, this), (0, tt.b)(this, "volume", eC, this), (0, tt.b)(this, "refDistance", NC, this), (0, tt.b)(this, "maxHearDist", mC, this), (0, tt.b)(this, "rate", jC, this)
      }
    }, dC = (0, kt.c)(YC.prototype, "soundName", [rC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), eC = (0, kt.c)(YC.prototype, "volume", [ZC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), NC = (0, kt.c)(YC.prototype, "refDistance", [QC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Ot.j
      }
    }), mC = (0, kt.c)(YC.prototype, "maxHearDist", [JC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Ot.e
      }
    }), jC = (0, kt.c)(YC.prototype, "rate", [IC], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), YC));
    for (const kk of Pt.g)
      if (!Ht.includes(kk)) throw new Error(`AudioEntity Schema is missing a replicated property: "${kk}"`);
    var Tt = ts(41540),
      Mt = ts(727),
      wt = ts(707),
      Xt = ts(41302),
      At = ts(3402),
      St = ts(404),
      ut = ts(40275),
      nt = ts(41189),
      vt = ts(3507),
      lt = ts(40245),
      Vt = ts(41567),
      Gt = ts(40665),
      Ft = ts(416),
      Bt = ts.n(Ft),
      bt = ts(41018),
      ct = ts(40154),
      Kt = ts(41168),
      Rt = ts(41215);
    class Lt {
      constructor(ss, Cs) {
        this.bloxd = ss, this.eId = Cs, this.mD = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.Nf = !1, this.mD = ss.mD
      }
      initClient(ss) {
        var Cs, ts, ks;
        this.colyseusEntity = ss, this.meshKind = ss.meshKind, this.meshOpts = ss.meshOpts, this.leaderboardTop = ss.leaderboardTop, this.mD.jF.add([ss.x, ss.y, ss.z], 1, 1, null, null, !1, !1, this.eId), this.mD.jF.Tm(this.eId, "smoothToServerPos");
        const os = "Person" === this.meshKind;
        this.mD.jF.Tm(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...os ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: os ? [{
            nodeName: "HeadMesh",
            softTolerance: Vt.n,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = st.j.subscribe(`otherEntitySettings|${this.eId}|canSee`, (ss => {
          this.updateHidingMeshMgr()
        }));
        const Es = () => {
          const ss = this.mD.jF.OEs(this.eId);
          if (!ss) return;
          const Cs = (0, Gt.e)(this.eId);
          if ("number" === typeof ss.zN) {
            var ts, ks, os, Es;
            const Ps = null === (ts = (0, vt.j)("head", null === (os = this.getSpec()) || void 0 === os || null === (Es = os.opts.textures) || void 0 === Es ? void 0 : Es.head)) || void 0 === ts || null === (ks = ts.personModel) || void 0 === ks ? void 0 : ks.fullBody;
            return this.mD.CD.oN.setPickable(ss.zN, Cs && !Ps), void(0, ct.updatePersonAttachmentPickability)(this.mD, this.eId, Cs)
          }
          const Ps = ss.mesh;
          if (Ps)
            for (const Os of [Ps, ...Ps.getChildMeshes(!1)]) "TT" in Os && !Os.name.startsWith("Cape|") && (Os.TT = Cs)
        };
        this.canAttackSub = st.j.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Es), this.interactableSub = st.j.subscribe(`otherEntitySettings|${this.eId}|interactable`, Es), this.overlayColourSub = st.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (ss => {
          this.updateOverlayColour(ss)
        })), this.opacitySub = st.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (ss => {
          this.updateOpacity(ss)
        })), this.zIndexSub = st.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (ss => {
          this.updateZIndex(ss)
        }));
        const Ps = this.mD.PM[this.mD.RY][this.eId];
        this.updateOverlayColour(null !== (Cs = null === Ps || void 0 === Ps ? void 0 : Ps.overlayColour) && void 0 !== Cs ? Cs : null), this.updateOpacity(null !== (ts = null === Ps || void 0 === Ps ? void 0 : Ps.opacity) && void 0 !== ts ? ts : 1), this.updateZIndex(null !== (ks = null === Ps || void 0 === Ps ? void 0 : Ps.zIndex) && void 0 !== ks ? ks : 0), this.multilineTextBoxSub = (0, lt.p)(this.mD, this.eId)
      }
      onChangeClient(ss, Cs) {
        if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, lt.q)(this.mD, this.eId, ss, Cs);
        else if ("pose" === ss) {
          const ss = this.mD.jF.qEs(this.eId);
          ss && (ss.pose = Cs || "standing")
        } else "meshKind" === ss || "meshOpts" === ss ? (this[ss] = Cs, this.queueMeshRebuild()) : "name" === ss && "" !== Cs ? this.updateHidingMeshMgr() : "leaderboardTop" === ss && (this.leaderboardTop = Cs, st.j.vx(`leaderboardTop|${this.eId}`, Cs))
      }
      disposeClient() {
        this.Nf = !0, this.mD.jF.deleteEntity(this.eId), st.j.unsubscribe(this.canSeeSub), st.j.unsubscribe(this.canAttackSub), st.j.unsubscribe(this.interactableSub), st.j.unsubscribe(this.overlayColourSub), st.j.unsubscribe(this.opacitySub), st.j.unsubscribe(this.zIndexSub), st.j.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var ss, Cs;
        return {
          canSee: null !== (ss = null === (Cs = this.mD.PM[this.mD.RY][this.eId]) || void 0 === Cs ? void 0 : Cs.canSee) && void 0 !== ss && ss,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var ss, Cs, ts;
        const {
          mD: ks
        } = this, {
          jF: os
        } = ks, Es = this.getCurrentHidingMeshMgrState();
        if ((0, St.Ie)(this.previousHidingMeshManagerState, Es)) return;
        if (this.previousHidingMeshManagerState = Es, os.Rm(this.eId, "hidingMeshManager"), null === (ss = ks.PM[ks.RY][this.eId]) || void 0 === ss || !ss.canSee) return;
        const Ps = this.getSpec();
        if (!Ps) return;
        const {
          type: Os,
          opts: zs
        } = Ps;
        "Person" === Os && (zs.textures = (0, vt.p)(zs.textures)), zs.eId = this.eId, os.Tm(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var ss, Cs, ts;
            "Leaderboard" === Os && (zs.leaderboardTop = this.leaderboardTop);
            const Es = this.bloxd.client.meshCreator.getEntityMesh(Os, zs, (ss => {
              var Cs, ts;
              if ("number" === typeof ss) {
                var os, Es, Ps;
                const Cs = ks.CD.oN;
                Cs.setEntityId(ss, this.eId);
                const ts = "Person" === Os && (null === (os = (0, vt.j)("head", null === (Ps = zs.textures) || void 0 === Ps ? void 0 : Ps.head)) || void 0 === os || null === (Es = os.personModel) || void 0 === Es ? void 0 : Es.fullBody);
                return void Cs.setPickable(ss, (0, Gt.e)(this.eId) && !ts)
              }
              const hs = ss;
              for (const Os of [hs, ...hs.getChildMeshes(!1)]) void 0 === Os.TT || Os.name.startsWith("Cape|") || (Os.TT = (0, Gt.e)(this.eId), Os.metadata ??= new ks.CD.MT, Os.metadata.eId = this.eId);
              this.updateOpacity(null !== (Cs = null === (ts = ks.PM[ks.RY][this.eId]) || void 0 === ts ? void 0 : ts.opacity) && void 0 !== Cs ? Cs : 1)
            }));
            if (!Es) return;
            const {
              zN: Ps,
              mesh: hs,
              meshOffset: ps,
              nameYOffset: xs,
              modelLoaded: Ds
            } = Es;
            null === Ds || void 0 === Ds || Ds.then((() => {
              var ss;
              (null === (ss = os.OEs(this.eId)) || void 0 === ss ? void 0 : ss.mesh) === hs && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const qs = null === Ps ? null : ks.CD.oN.RPs(Ps, 0);
            if (os.Tm(this.eId, os.names.mesh, {
                zN: Ps,
                XPs: qs,
                mesh: hs,
                Axs: !1,
                Sxs: "Leaderboard" !== Os,
                offset: ps.slice(),
                Xxs: "ParticleEmitter" === Os && zs.followTargetMeshOffset ? ss => {
                  var Cs;
                  Bt().copy(ss, ps);
                  const ts = null === (Cs = os.eEs(this.eId)) || void 0 === Cs ? void 0 : Cs.Zf,
                    ks = void 0 === ts ? null : os.qEs(ts);
                  if (ks) {
                    var Es, Ps;
                    const Cs = this.bloxd.getEntityHeading(null !== (Es = ks.ridingVehicleEId) && void 0 !== Es ? Es : ts, !0),
                      os = Math.sin(Cs),
                      Os = Math.cos(Cs);
                    ss[0] += ks.meshOffset[0] * Os + ks.meshOffset[2] * os, ss[1] += ks.meshOffset[1], ss[2] += ks.meshOffset[2] * Os - ks.meshOffset[0] * os;
                    const zs = null !== (Ps = ks.ridingVehicleEId) && void 0 !== Ps ? Ps : null;
                    null !== zs && (0, Rt.c)(this.mD, zs, ss)
                  }
                } : null
              }), "Person" === Os) {
              var fs, Hs, Ts, Ms;
              os.Tm(this.eId, os.names.meshAttachments, {
                personFullBody: null !== (fs = null === (Hs = (0, vt.j)("head", null === (Ms = zs.textures) || void 0 === Ms ? void 0 : Ms.head)) || void 0 === Hs || null === (Ts = Hs.personModel) || void 0 === Ts ? void 0 : Ts.fullBody) && void 0 !== fs && fs
              });
              for (const ss of Mt.z) {
                var ws, Xs, As;
                const Cs = null === (ws = zs.textures) || void 0 === ws ? void 0 : ws[ss];
                Cs && null !== (Xs = (0, vt.j)(ss, Cs)) && void 0 !== Xs && null !== (As = Xs.attachments) && void 0 !== As && As.length && nt.b.Player.meshApi.updatePlayerCosmetic(this.eId, Ps, ss, Cs)
              }
              os.Tm(this.eId, os.names.moveState), os.Tm(this.eId, "updateWalkingState", {
                zN: Ps,
                XPs: qs,
                walkingLegSwingDuration: Vt.u
              }), os.Tm(this.eId, "humanoidMesh", {
                zN: Ps,
                XPs: qs,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), os.Tm(this.eId, "animator", {
                zN: Ps,
                XPs: qs,
                modelLifeformType: "Player"
              }), Kt.f.hasAnimation("Person") && os.Tm(this.eId, "rigAnimation", {
                target: "Person",
                zN: Ps
              }), os.qEs(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === Os && null !== Ps) {
              os.Tm(this.eId, "animator", {
                zN: Ps,
                XPs: qs,
                modelLifeformType: null
              });
              const ss = (0, Xt.r)(zs.blockName);
              null !== ss && os.Tm(this.eId, "rigAnimation", {
                target: ss,
                zN: Ps
              })
            }
            os.Zxs(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: xs
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === zs.autoRotate && (os.Rm(this.eId, "meshRotation"), os.Tm(this.eId, "autoRotate"));
            const {
              lineToEId: Ss
            } = zs;
            (0, wt.N)(Ss) || os.Tm(this.eId, "lineToEntity", {
              lineToEId: Ss
            });
            const us = ks.PM[ks.RY][this.eId];
            this.updateOverlayColour(null !== (ss = null === us || void 0 === us ? void 0 : us.overlayColour) && void 0 !== ss ? ss : null), this.updateOpacity(null !== (Cs = null === us || void 0 === us ? void 0 : us.opacity) && void 0 !== Cs ? Cs : 1), this.updateZIndex(null !== (ts = null === us || void 0 === us ? void 0 : us.zIndex) && void 0 !== ts ? ts : 0)
          },
          removeMeshComponent: () => {
            "Person" !== Os && "BloxdBlock" !== Os || os.Rm(this.eId, "rigAnimation"), os.Rm(this.eId, os.names.mesh), os.Vos(this.eId, os.names.meshAttachments) && os.Rm(this.eId, os.names.meshAttachments), os.Rm(this.eId, "entityName"), os.Rm(this.eId, "autoRotate"), os.Rm(this.eId, "lineToEntity"), "Person" === Os ? (os.Rm(this.eId, os.names.moveState), os.Rm(this.eId, "updateWalkingState"), os.Rm(this.eId, "humanoidMesh"), os.Rm(this.eId, "animator")) : "BloxdBlock" === Os && os.Rm(this.eId, "animator")
          },
          hideDist: null !== (Cs = zs.hideDist) && void 0 !== Cs ? Cs : 80,
          movingHideDist: null !== (ts = zs.hideDist) && void 0 !== ts ? ts : 120,
          displayOutsideLoadedChunk: zs.hideDist > 100,
          immediatelyUpdate: !0,
          cz: "BloxdBlock" === Os ? zs.blockName : Os
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.Nf || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, At.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(ss) {
        var Cs, ts;
        if ("Person" !== this.meshKind) return;
        let ks = new ut.d(0, 0, 0, 0);
        if (null !== ss) {
          const Cs = (0, St._)(ss);
          ks = new ut.d(Cs[0] / 255, Cs[1] / 255, Cs[2] / 255, .5)
        }
        const os = null !== (Cs = null === (ts = this.mD.jF.OEs(this.eId)) || void 0 === ts ? void 0 : ts.zN) && void 0 !== Cs ? Cs : null;
        null !== os && nt.b.Player.meshApi.updateMeshOverlayColour(os, ks)
      }
      updateZIndex(ss) {
        var Cs;
        if ("Person" !== this.meshKind) return;
        const ts = null === (Cs = this.mD.jF.OEs(this.eId)) || void 0 === Cs ? void 0 : Cs.zN;
        "number" === typeof ts && this.mD.CD.oN.setRenderingGroupId(ts, ss)
      }
      updateOpacity(ss) {
        const Cs = this.mD.jF.OEs(this.eId);
        Cs && ("number" !== typeof Cs.zN ? Cs.mesh && "ParticleEmitter" !== this.meshKind && (0, bt.e)(Cs.mesh, ss) : nt.b.Player.meshApi.updateMeshOpacity(Cs.zN, ss))
      }
    }
    var gt = ts(42161);
    class Ut {
      constructor(ss, Cs) {
        this.eId = Cs, this.mD = void 0, this.schema = void 0, this.mD = ss.mD
      }
      initClient(ss) {
        this.schema = ss, this.mD.jF.add([ss.x, ss.y, ss.z], .1, .1, null, null, !1, !1, this.eId), this.mD.jF.Tm(this.eId, "smoothToServerPos"), gt.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(ss) {
        Pt.g.includes(ss) && gt.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        gt.e.remove(this.eId), this.mD.jF.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: ss,
          volume: Cs,
          refDistance: ts,
          maxHearDist: ks,
          rate: os
        } = this.schema;
        return {
          soundName: ss,
          volume: Cs,
          refDistance: ts,
          maxHearDist: ks,
          rate: os
        }
      }
    }
    var yt = ts(2785),
      Wt = ts(39407),
      it = ts(8381),
      rt = ts(40873),
      Zt = ts(2808),
      Qt = ts(41238),
      Jt = ts(11366),
      It = ts(41585),
      Yt = ts(40830),
      dt = ts(2126);
    class et {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.fPs = ss, this.mD = Cs, this.setupBudgetMs = ts, this.now = ks, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.Nf = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.VV = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const ss of this.promotedSetups) {
            this.promotedSetups.delete(ss);
            const Cs = this.queuedSetups.get(ss);
            Cs && (this.queuedSetups.delete(ss), this.timedSetup(Cs, ss))
          }
        }, this.createStateCallbacks = (0, Jt.getStateCallbacks)(ss), this.roomStateCallbacks = this.createStateCallbacks(ss.state), this.roomState = ss.state, this.setupBudgetLeftMs = ts, this.lastRefillMs = ks()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.fPs.onStateChange(this.setUpPromoted), this.mD.on("beforeInputs", this.onFrame), this.mD.on("kD", this.VV)
      }
      setUpQueuedEntities(ss) {
        var Cs;
        if ((null === (Cs = (0, Zt.c)().client.getMsgHandler()) || void 0 === Cs ? void 0 : Cs.fPs) !== this.fPs) return this.mD.off("beforeInputs", this.onFrame), this.mD.off("kD", this.VV), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (ss && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (Bt().copy(Nt, this.mD.jF.cV(this.mD.RY)); this.setupBudgetLeftMs > 0;) {
            const ss = this.nearestQueued(Nt);
            if (null === ss) return;
            this.setUpIfQueued(ss), this.setUpPromoted()
          }
      }
      nearestQueued(ss) {
        let Cs = null,
          ts = 1 / 0;
        return this.queuedSetups.forEach(((ks, os) => {
          const Es = function(ss, Cs) {
            return (Cs.x - ss[0]) ** 2 + (Cs.y - ss[1]) ** 2 + (Cs.z - ss[2]) ** 2
          }(ss, ks);
          (null === Cs || Es < ts) && (Cs = os, ts = Es)
        })), Cs
      }
      setUpOrQueue(ss, Cs) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(ss, Cs) ? this.timedSetup(ss, Cs) : this.queuedSetups.set(Cs, ss)
      }
      mustSetUpNow(ss, Cs) {
        const ts = this.mD.bY;
        if (Cs === ts) return !0;
        const ks = this.roomState.entities.get(ts);
        return !(!ks || ks.ridingVehicleEId !== Cs && ks.followingEId !== Cs) || (mt(ss.type) === Tt.c || (0, Zt.c)().getFollowingEntities(Cs).length > 0)
      }
      setUpIfQueued(ss) {
        const Cs = this.queuedSetups.get(ss);
        Cs && (this.queuedSetups.delete(ss), this.timedSetup(Cs, ss))
      }
      promoteIfQueued(ss) {
        null !== ss && this.queuedSetups.has(ss) && this.promotedSetups.add(ss)
      }
      timedSetup(ss, Cs) {
        const ts = this.now();
        this.setupEntity(ss, Cs), this.setupBudgetLeftMs -= this.now() - ts
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.YF(((ss, Cs) => {
          this.mD.bY ? this.setUpOrQueue(ss, Cs) : this.deferEntitySetupUntilInitInfo(ss, Cs)
        })), this.roomStateCallbacks.entities.bJ(((ss, Cs) => {
          const ts = this.deferredSetups.get(Cs);
          ts && (st.j.unsubscribe(ts), this.deferredSetups.delete(Cs)), this.queuedSetups.delete(Cs), this.detach(Cs), (0, Zt.c)().client.disposeEntity(Cs)
        }))
      }
      deferEntitySetupUntilInitInfo(ss, Cs) {
        const ts = st.j.EX("initInfoReceived", (() => {
          this.deferredSetups.delete(Cs), this.setUpOrQueue(ss, Cs)
        }));
        this.deferredSetups.set(Cs, ts), (0, yt.onGameResetOnce)((() => {
          this.deferredSetups.get(Cs) === ts && (st.j.unsubscribe(ts), this.deferredSetups.delete(Cs)), (0, Zt.c)().updatePositionAndPhysics(this.mD.RY, {
            type: it.q.DEFAULT,
            tier: null
          }, !0), (0, Zt.c)().takeHeldPlayerBodySize(this.mD.RY);
          const ss = this.mD.jF.Qos(this.mD.RY);
          ss && (ss.movementType = it.n.NORMAL)
        }))
      }
      setupEntity(ss, Cs) {
        const ts = Cs === this.mD.bY;
        if (ts)(0, Zt.c)().client.Qss(this.mD.RY, null, null);
        else {
          const {
            type: ts
          } = ss, ks = mt(ts);
          if (void 0 === ks) return void
          function(ss, Cs) {
            const ts = String(ss);
            if (jt.has(ts)) return;
            jt.add(ts);
            const ks = ts.length > 80 ? `${ts.slice(0,80)}...` : ts,
              os = `No client handler for entity type ${JSON.stringify(ks)}, so entity ${Cs} is not set up`;
            console.warn(os), (0, dt.reportClientError)("uncaught", os, "unknown_entity_type")
          }(ts, Cs);
          (0, Zt.c)().client.Qss(Cs, ss, new ks((0, Zt.c)(), Cs, ts))
        }
        const ks = this.createStateCallbacks(ss);
        if (ts) return this.setupMapSchemaCallbacks(Cs, ss, ks, "armour"), this.setupScalarField(Cs, ss, ks, "scale"), this.setupScalarField(Cs, ss, ks, "ridingVehicleEId"), this.setupScalarField(Cs, ss, ks, "followingEId"), this.setupScalarField(Cs, ss, ks, "followingOffset"), void this.setupScalarField(Cs, ss, ks, "shouldMatchFollowingEntityRotation");
        for (const os of qt(ss.constructor)) ss[os] instanceof ot.MapSchema ? this.setupMapSchemaCallbacks(Cs, ss, ks, os) : this.setupScalarField(Cs, ss, ks, os)
      }
      setupMapSchemaCallbacks(ss, Cs, ts, ks) {
        const os = ts[ks],
          Es = new Map;
        os.YF(((ts, os) => {
          if (this.onEntityFieldChange(ss, Cs, ks, {
              key: os,
              value: ts
            }), !(ts instanceof ot.Schema)) return;
          const Ps = this.createStateCallbacks(ts),
            Os = [];
          for (const Es of qt(ts.constructor)) Os.push(this.listenForFutureChanges(Ps, Es, (() => {
            this.onEntityFieldChange(ss, Cs, ks, {
              key: os,
              value: ts
            })
          })));
          Es.set(os, (() => {
            for (const ss of Os) ss()
          }))
        })), os.bJ(((ts, os) => {
          var Ps;
          null === (Ps = Es.get(os)) || void 0 === Ps || Ps(), Es.delete(os), this.onEntityFieldChange(ss, Cs, ks, {
            key: os,
            value: null
          })
        })), this.addDetacher(ss, (() => {
          for (const ss of Es.values()) ss();
          Es.clear()
        }))
      }
      setupScalarField(ss, Cs, ts, ks) {
        this.onEntityFieldChange(ss, Cs, ks, Cs[ks]);
        const os = this.listenForFutureChanges(ts, ks, (ts => {
          this.onEntityFieldChange(ss, Cs, ks, ts)
        }));
        this.addDetacher(ss, os)
      }
      addDetacher(ss, Cs) {
        let ts = this.detachers.get(ss);
        ts || (ts = [], this.detachers.set(ss, ts)), ts.push(Cs)
      }
      detach(ss) {
        for (const ts of null !== (Cs = this.detachers.get(ss)) && void 0 !== Cs ? Cs : []) {
          var Cs;
          ts()
        }
        this.detachers.delete(ss)
      }
      listenForFutureChanges(ss, Cs, ts) {
        return ss.listen(Cs, ts, !1)
      }
      onEntityFieldChange(ss, Cs, ts, ks) {
        switch (ts) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(ks);
            const Cs = this.mD.jF.qEs((0, Wt.b)(ss));
            Cs && (Cs.ridingVehicleEId = ks);
            break
          }
          case "armour":
            this.handleArmourChange(ss, ks);
            break;
          case "followingEId":
            this.promoteIfQueued(ks), this.handleFollowingEIdChange(ss, Cs, ks);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(ss, ts, ks);
            break;
          case "scale":
            this.handleScaleChange(ss, ks);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(ss, ks);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(ss, ks);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(ss, ks);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(ss, ts, ks)
        }(0, Zt.c)().client.updateEntityField(ss, ts, ks)
      }
      handleArmourChange(ss, Cs) {
        var ts, ks;
        const {
          key: os,
          value: Es
        } = Cs;
        (0, nt.r)(ss, os, null !== (ts = null === Es || void 0 === Es ? void 0 : Es.itemName) && void 0 !== ts ? ts : null, null !== (ks = null === Es || void 0 === Es ? void 0 : Es.enchantmentTier) && void 0 !== ks ? ks : null)
      }
      handleFollowingEIdChange(ss, Cs, ts) {
        const ks = (0, Wt.b)(ss),
          os = ks === this.mD.RY;
        if (this.mD.jF.Rm(ks, this.mD.jF.names.lF), ts) this.mD.jF.Rm(ks, "smoothToServerPos"), this.mD.jF.Tm(ks, this.mD.jF.names.lF, {
          Zf: (0, Wt.b)(ts),
          offset: Array.from(Cs.followingOffset),
          NEs: Cs.shouldMatchFollowingEntityRotation,
          CPs: !0,
          tPs: (ss, ks) => {
            if (Bt().copy(ss, Cs.followingOffset), Cs.ridingVehicleEId === ts) {
              const Cs = (0, Wt.b)(ts),
                os = (0, Zt.c)().getEntityHeading(Cs, ks);
              Bt().GT(ss, ss, Bt().ZERO, os)
            }
          }
        });
        else if (!os) {
          this.mD.jF.Vos(ks, "smoothToServerPos") || this.mD.jF.Tm(ks, "smoothToServerPos");
          const ss = this.mD.jF.getState(ks, "smoothToServerPos"),
            Cs = this.mD.jF.Jss(ks).position;
          (0, Yt.setServerPosition)(ss, Cs[0], Cs[1], Cs[2])
        }
      }
      handleRotationChange(ss, Cs, ts) {
        const ks = "xRotation" === Cs ? 0 : "yRotation" === Cs ? 1 : 2;
        for (const os of (0, Zt.c)().getFollowingEntities(ss)) {
          const ss = this.mD.jF.getState(os, "meshRotation"),
            Cs = this.mD.jF.eEs(os);
          ss && Cs.NEs && (ss.serverSetRotation[ks] = ts)
        }
      }
      handleScaleChange(ss, Cs) {
        const ts = (0, Wt.b)(ss);
        if (st.j.vx(`entityScale|${ts}`, Cs), ts === this.mD.RY) {
          var ks;
          (0, Zt.c)().removeFromEyeHeightCache(ts);
          const ss = this.mD.jF.Qos(this.mD.RY),
            Cs = null !== (ks = null === ss || void 0 === ss ? void 0 : ss.physicsState) && void 0 !== ks ? ks : {
              type: it.q.DEFAULT,
              tier: null
            };
          return void(0, Zt.c)().updatePositionAndPhysics(this.mD.RY, Cs, !1)
        }
        const os = (0, Zt.c)().getLifeformType(ts);
        if (null === os) return;
        const {
          physicsBodyWidth: Es,
          physicsBodyHeight: Ps
        } = (0, It.i)(Cs, os);
        this.mD.jF.YEs(ts, Es, Ps, Es)
      }
      handleBaseRenderHeadingChange(ss, Cs) {
        const ts = this.mD.jF.getState(ss, "meshRotation");
        ts && (ts.baseRenderRotation[1] = Cs);
        for (const ks of (0, Zt.c)().getFollowingEntities(ss)) {
          const ss = this.mD.jF.getState(ks, "meshRotation"),
            ts = this.mD.jF.eEs(ks);
          ss && ts.NEs && (ss.baseRenderRotation[1] = Cs)
        }
      }
      handleFollowingOffsetChange(ss, Cs) {
        const ts = this.mD.jF.eEs((0, Wt.b)(ss));
        if (ts && ts.offset) {
          const ss = Cs ? Array.from(Cs) : Bt().ZERO;
          ts.offset[0] = ss[0], ts.offset[1] = ss[1], ts.offset[2] = ss[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(ss, Cs) {
        const ts = this.mD.jF.eEs((0, Wt.b)(ss));
        ts && (ts.NEs = null === Cs || void 0 === Cs || Cs)
      }
      handlePositionChange(ss, Cs, ts) {
        if (this.mD.jF.Vos(ss, "smoothToServerPos")) {
          const ks = this.mD.jF.getState(ss, "smoothToServerPos");
          (0, Yt.setServerPositionAxis)(ks, sk[Cs], ts)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.YF(((ss, Cs) => {
          this.allItems[Cs] = ss, (0, rt.j)(this.mD, Cs, [ss.x, ss.y, ss.z], ss.id, {
            amount: ss.amount,
            attributes: JSON.parse(ss.attributes),
            oE: (0, Ct.d)(this.mD).cantPickUpItem(Cs),
            size: ss.size,
            predictedAt: (0, Zt.c)().client.itemDropPrediction.onServerItemAdded(Cs)
          });
          const ts = this.createStateCallbacks(ss);
          for (const ks of qt(zt)) this.onItemFieldChange(Cs, ks, ss[ks]), this.addDetacher(Cs, this.listenForFutureChanges(ts, ks, (ss => {
            this.onItemFieldChange(Cs, ks, ss)
          })))
        })), this.roomStateCallbacks.items.bJ(((ss, Cs) => {
          delete this.allItems[Cs], this.detach(Cs), (0, Zt.c)().client.itemDropPrediction.onServerItemRemoved(Cs), this.mD.jF.Vos(Cs, this.mD.jF.names.itemState) && this.mD.jF.deleteEntity(Cs), (0, Ct.d)(this.mD).disposeEntity(Cs)
        }))
      }
      onItemFieldChange(ss, Cs, ts) {
        if (Cs in sk) {
          if (this.mD.jF.Vos(ss, "itemState")) {
            const ks = this.mD.jF.getState(ss, "smoothToServerPos");
            (0, Yt.setServerPositionAxis)(ks, sk[Cs], ts), (0, Zt.c)().client.itemDropPrediction.onServerItemMoved(ss)
          }
          return
        }
        if (!this.mD.jF.Vos(ss, "itemState")) return;
        const ks = this.mD.jF.getState(ss, "itemState");
        "amount" === Cs && ts !== ks.amount && (ks.creationTime = Date.now()), ks[Cs] = "attributes" === Cs ? JSON.parse(ts) : ts
      }
      dispose() {
        if (!this.Nf) {
          this.Nf = !0, this.mD.off("beforeInputs", this.onFrame), this.mD.off("kD", this.VV), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const ss of this.deferredSetups.values()) st.j.unsubscribe(ss);
          this.deferredSetups.clear(), this.mD.jF.Rm(this.mD.RY, this.mD.jF.names.lF);
          for (const ss in this.allItems) this.mD.jF.deleteEntity(ss), delete this.allItems[ss];
          for (const ss of [...this.detachers.keys()]) this.detach(ss);
          (0, Ct.d)(this.mD).clear();
          for (const ss of (0, Zt.c)().client.iterateEntityIds())(0, Zt.c)().client.disposeEntity(ss)
        }
      }
    }
    const Nt = [0, 0, 0];

    function mt(ss) {
      if ("string" !== typeof ss) return;
      const Cs = ss.indexOf("|"),
        ts = -1 === Cs ? ss : ss.slice(0, Cs),
        ks = tk();
      return Object.hasOwn(ks, ts) ? ks[ts] : void 0
    }
    const jt = new Set;
    const sk = {
      x: 0,
      y: 1,
      z: 2
    };
    let Ck = null;

    function tk() {
      return null !== Ck || (Ck = {
        ...Object.fromEntries(Pt.i.map((ss => {
          const {
            cz: Cs
          } = (0, Qt.e)(ss);
          return [ss, Cs]
        }))),
        Pebble: Tt.c,
        Snowball: Tt.c,
        "Snowball Launcher": Tt.c,
        "Reinforced Pebble": Tt.c,
        Bullet: Tt.c,
        "Reinforced Ball": Tt.c,
        Ball: Tt.c,
        Mango: Tt.c,
        "Moonstone Orb": Tt.c,
        ...Object.fromEntries(Et.A.map((ss => [(0, St.xc)(ss), Tt.c]))),
        Arrow: Tt.c,
        "Arrow of Speed": Tt.c,
        "Arrow of Poison": Tt.c,
        "Arrow of Slowness": Tt.c,
        "Arrow of Weakness": Tt.c,
        "Arrow of Knockback": Tt.c,
        "Arrow of Strength": Tt.c,
        "Arrow of Invisibility": Tt.c,
        "Arrow of Jumping": Tt.c,
        "Arrow of Defense": Tt.c,
        "Arrow of Instant Healing": Tt.c,
        "Arrow of Instant Damage": Tt.c,
        "Arrow of Regeneration": Tt.c,
        "Arrow of Haste": Tt.c,
        "Arrow of Shield": Tt.c,
        "Arrow of Double Jump": Tt.c,
        "Arrow of Heat Resistance": Tt.c,
        "Arrow of X-Ray Vision": Tt.c,
        "Arrow of Mining Yield": Tt.c,
        "Arrow of Brain Rot": Tt.c,
        "Arrow of Milk": Tt.c,
        Fireball: Tt.c,
        "Bouncy Bomb": Tt.c,
        RPG: Tt.c,
        "Obby RPG": Tt.c,
        "Super RPG": Tt.c,
        "Grenade Launcher": Tt.c,
        Iceball: Tt.c,
        Coconut: Tt.c,
        "Splash Speed Potion": Tt.c,
        "Splash Defense Potion": Tt.c,
        "Splash Strength Potion": Tt.c,
        "Splash Invisibility Potion": Tt.c,
        "Splash Jump Potion": Tt.c,
        "Splash Knockback Potion": Tt.c,
        "Splash Poison Potion": Tt.c,
        "Splash Speed Potion II": Tt.c,
        "Splash Defense Potion II": Tt.c,
        "Splash Strength Potion II": Tt.c,
        "Splash Jump Potion II": Tt.c,
        "Splash Knockback Potion II": Tt.c,
        "Splash Poison Potion II": Tt.c,
        "Splash Slowness Potion": Tt.c,
        "Splash Slowness Potion II": Tt.c,
        "Splash Weakness Potion": Tt.c,
        "Splash Weakness Potion II": Tt.c,
        "Splash Milk Potion": Tt.c,
        "Splash Instant Damage Potion": Tt.c,
        "Splash Instant Damage Potion II": Tt.c,
        "Splash Instant Healing Potion": Tt.c,
        "Splash Instant Healing Potion II": Tt.c,
        "Splash Regeneration Potion": Tt.c,
        "Splash Regeneration Potion II": Tt.c,
        "Splash Haste Potion": Tt.c,
        "Splash Haste Potion II": Tt.c,
        "Splash Shield Potion": Tt.c,
        "Splash Shield Potion II": Tt.c,
        "Splash Double Jump Potion": Tt.c,
        "Splash Heat Resistance Potion": Tt.c,
        "Splash X-Ray Vision Potion": Tt.c,
        "Splash Mining Yield Potion": Tt.c,
        "Splash Mining Yield Potion II": Tt.c,
        "Splash Brain Rot Potion": Tt.c,
        "Yellow Paintball Gun": Tt.c,
        "White Paintball Gun": Tt.c,
        "Red Paintball Gun": Tt.c,
        "Purple Paintball Gun": Tt.c,
        "Pink Paintball Gun": Tt.c,
        "Orange Paintball Gun": Tt.c,
        "Magenta Paintball Gun": Tt.c,
        "Lime Paintball Gun": Tt.c,
        "Light Gray Paintball Gun": Tt.c,
        "Light Blue Paintball Gun": Tt.c,
        "Green Paintball Gun": Tt.c,
        "Gray Paintball Gun": Tt.c,
        "Cyan Paintball Gun": Tt.c,
        "Brown Paintball Gun": Tt.c,
        "Blue Paintball Gun": Tt.c,
        "Black Paintball Gun": Tt.c,
        "Yellow Heavy Paintball Gun": Tt.c,
        "White Heavy Paintball Gun": Tt.c,
        "Red Heavy Paintball Gun": Tt.c,
        "Purple Heavy Paintball Gun": Tt.c,
        "Pink Heavy Paintball Gun": Tt.c,
        "Orange Heavy Paintball Gun": Tt.c,
        "Magenta Heavy Paintball Gun": Tt.c,
        "Lime Heavy Paintball Gun": Tt.c,
        "Light Gray Heavy Paintball Gun": Tt.c,
        "Light Blue Heavy Paintball Gun": Tt.c,
        "Green Heavy Paintball Gun": Tt.c,
        "Gray Heavy Paintball Gun": Tt.c,
        "Cyan Heavy Paintball Gun": Tt.c,
        "Brown Heavy Paintball Gun": Tt.c,
        "Blue Heavy Paintball Gun": Tt.c,
        "Black Heavy Paintball Gun": Tt.c,
        "Toxin Ball": Tt.c,
        "Splash Aura XP Potion": Tt.c,
        "Splash Aura XP Potion II": Tt.c,
        "Arrow of Aura XP": Tt.c,
        Firecracker: Tt.c,
        "Rainbow Firecracker": Tt.c,
        "White Firecracker": Tt.c,
        "Orange Firecracker": Tt.c,
        "Magenta Firecracker": Tt.c,
        "Light Blue Firecracker": Tt.c,
        "Yellow Firecracker": Tt.c,
        "Lime Firecracker": Tt.c,
        "Pink Firecracker": Tt.c,
        "Gray Firecracker": Tt.c,
        "Light Gray Firecracker": Tt.c,
        "Cyan Firecracker": Tt.c,
        "Purple Firecracker": Tt.c,
        "Blue Firecracker": Tt.c,
        "Brown Firecracker": Tt.c,
        "Green Firecracker": Tt.c,
        "Red Firecracker": Tt.c,
        "Black Firecracker": Tt.c,
        "Firecracker Pebble": Tt.c,
        "Rainbow Firecracker Pebble": Tt.c,
        "White Firecracker Pebble": Tt.c,
        "Orange Firecracker Pebble": Tt.c,
        "Magenta Firecracker Pebble": Tt.c,
        "Light Blue Firecracker Pebble": Tt.c,
        "Yellow Firecracker Pebble": Tt.c,
        "Lime Firecracker Pebble": Tt.c,
        "Pink Firecracker Pebble": Tt.c,
        "Gray Firecracker Pebble": Tt.c,
        "Light Gray Firecracker Pebble": Tt.c,
        "Cyan Firecracker Pebble": Tt.c,
        "Purple Firecracker Pebble": Tt.c,
        "Blue Firecracker Pebble": Tt.c,
        "Brown Firecracker Pebble": Tt.c,
        "Green Firecracker Pebble": Tt.c,
        "Red Firecracker Pebble": Tt.c,
        "Black Firecracker Pebble": Tt.c,
        "Blinding Pebble": Tt.c,
        Poop: Tt.c,
        "Wood Boomerang": Tt.c,
        "Stone Boomerang": Tt.c,
        "Iron Boomerang": Tt.c,
        "Gold Boomerang": Tt.c,
        "Diamond Boomerang": Tt.c,
        "Amethite Boomerang": Tt.c,
        "Magmasteel Boomerang": Tt.c,
        "Rubellite Boomerang": Tt.c,
        "Serpentite Boomerang": Tt.c,
        "Moonstone Boomerang": Tt.c,
        "67 Base Projectile": Tt.c,
        "67 Boosted Projectile": Tt.c,
        "Capitano Grenade": Tt.c,
        "Scatter Pellet": Tt.c,
        "Lucky Bomb": Tt.c,
        "Unlucky Bomb": Tt.c,
        "Swap Orb": Tt.c,
        Mesh: Lt,
        AudioEntity: Ut
      }), Ck
    }
  },
  42194: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      e: () => Ps
    });
    var ks = ts(707),
      os = ts(40812);
    const Es = 4e4;
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = ss, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(ss, Cs, ts) {
        const Es = (0, ks.V)(ss),
          Ps = (0, ks.V)(Cs),
          Os = (0, ks.V)(ts),
          zs = this.now();
        if (Es !== this.lastChunkX || Ps !== this.lastChunkY || Os !== this.lastChunkZ) {
          this.lastChunkX = Es, this.lastChunkY = Ps, this.lastChunkZ = Os, this.lastChunkId = (0, os.e)(Es, Ps, Os), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, zs);
          for (const [ss, Cs] of this.editedAt) {
            if (Cs >= zs - 3e5) break;
            this.editedAt.delete(ss)
          }
        } else this.editedAt.set(this.lastChunkId, zs)
      }
      chunksEditedSince(ss) {
        const Cs = [];
        for (const [ts, ks] of this.editedAt) ks >= ss && Cs.push(ts);
        return Cs
      }
    }
  },
  42233: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => TC,
      f: () => QC,
      i: () => RC,
      k: () => JC
    });
    var ks = ts(2785),
      os = ts(10954),
      Es = ts(39768),
      Ps = ts(39776),
      Os = ts(1746),
      zs = ts(39378),
      hs = ts(42161),
      ps = ts(42150),
      xs = ts(2908),
      Ds = ts(40939),
      qs = ts(42236),
      fs = ts(727),
      Hs = ts(392),
      Ts = ts(14),
      Ms = ts(2380),
      ws = ts(3882),
      Xs = ts(21),
      As = ts(2312),
      Ss = ts(2291),
      us = ts(4785);
    class ns {
      constructor(ss) {
        this.storeForMs = ss, this.clicks = new us.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const ss = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < ss;) this.clicks.dequeue()
      }
      getNumClicksInMs(ss) {
        let Cs = 0;
        return this.clicks.forEach((ts => {
          ts > Date.now() - ss && Cs++
        })), Cs
      }
      getMaxClickSeparationInMs(ss) {
        if (0 === this.clicks.size) return this.storeForMs;
        let Cs = 0,
          ts = Date.now() - ss;
        this.clicks.forEach((ks => {
          ks < Date.now() - ss || (Cs = Math.max(Cs, Math.abs(ks - ts)), ts = ks)
        }));
        const ks = Math.abs(Date.now() - ts);
        return Math.max(Cs, ks)
      }
    }
    class vs {
      constructor(ss) {
        this.storeForMs = ss, this.clickDownDurations = new us.d
      }
      registerClickDownDuration(ss) {
        this.clickDownDurations.enqueue({
          dur: ss,
          atTime: Date.now()
        });
        const Cs = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < Cs;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(ss) {
        if (ss > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let Cs = 0,
          ts = 0;
        return this.clickDownDurations.forEach((ks => {
          ks.atTime > Date.now() - ss && (Cs++, ts = Math.max(ts, ks.dur))
        })), `${Cs}:${ts}`
      }
    }
    var ls = ts(39584),
      Vs = ts(42242),
      Gs = ts(12),
      as = ts(2808),
      Fs = ts(1619),
      Bs = ts(3834),
      bs = ts(5875),
      cs = ts(763),
      Ks = ts(41246),
      Rs = ts(41482),
      Ls = ts(707),
      gs = ts(39577),
      Us = ts(7),
      ys = ts(11557),
      Ws = ts(380),
      is = ts(831),
      rs = ts(42246),
      Zs = ts(42252),
      Qs = ts(42259),
      Is = ts(41280),
      Ys = ts(42277),
      ds = ts(41177),
      es = ts(5329),
      Ns = ts(1974),
      ms = ts(3865),
      sC = ts(4391),
      CC = ts(39342),
      tC = ts(39346),
      kC = ts(42268),
      oC = ts(41027);
    const EC = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function PC() {
      var ss, Cs;
      return !(null === (ss = (0, as.c)().client) || void 0 === ss || null === (Cs = ss.freeCameraController) || void 0 === Cs || !Cs.movesFly())
    }

    function OC(ss) {
      const Cs = ss.on.bind(ss);
      ss.on = (ss, ts) => {
        As.z.has(ss) ? Cs(ss, ts) : Cs(ss, (Cs => {
          var ks;
          return null !== (ks = (0, as.c)().client) && void 0 !== ks && ks.isReplayMode() ? function(ss) {
            return ss in EC
          }(ss) && PC() ? ts(Cs) : void 0 : ts(Cs)
        }))
      }
    }
    const zC = 5e3,
      hC = 1;
    let pC, xC = hC,
      DC = 0;
    const qC = !0;
    let fC = qC;
    Ms.e.subscribe("_ignoreBasicBoards", (ss => {
      fC = ss
    })), (0, ks.onGameReset)((() => {
      fC = qC
    }));
    let HC = null;
    const TC = () => HC;
    let MC, wC, XC;
    var AC, SC, uC, nC, vC, lC, VC, GC, aC;
    const FC = [1, "b", 0, 186, "c", "i", 7, "e", "f", 131, 8, 255, "length", 2, 3, 164, "undefined", void 0, 4, 138, 29, 63, 6, "fromCodePoint", 12, "push", 130, "d", 33554432, 67108864, 34, 89, null, "h", "a", 145, 91, 27, 8191, 88, 13, 14, 81, 162, 22, "g", 37, 221, 223, 9, 5, 230, 191, 127, 128, 220, 110, 117, 109, 24, !1, 135, 121, "D", 125, 66, 139, 190, 226];

    function BC(...ss) {
      return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = function(...ss) {
        for (KC(ss[FC[12]] = FC[0], ss[FC[0]] = 'g?HKkV&=Ax*G%X|j1bfB_4.3R~Ydtw<{LvNl0myECDQZS)q9/8c["PIUnr;Wp(+,ae:2^!i#T67@}o5uzsO]M>$hFJ`', ss[FC[1]] = "" + (ss[FC[2]] || ""), ss[FC[4]] = ss[FC[1]].length, ss[FC[9]] = [], ss[FC[7]] = FC[2], ss[FC[8]] = FC[2], ss[FC[6]] = -FC[0]), ss[-FC[3]] = FC[2]; ss[-FC[3]] < ss[FC[4]]; ss[-FC[3]]++)
          if (ss[FC[5]] = ss[FC[0]].indexOf(ss[FC[1]][ss[-FC[3]]]), ss[FC[5]] !== -FC[0])
            if (ss[FC[6]] < FC[2]) ss[FC[6]] = ss[FC[5]];
            else {
              KC(ss[FC[6]] += ss[FC[5]] * FC[36], ss[FC[7]] |= ss[FC[6]] << ss[FC[8]], ss[FC[8]] += (ss[FC[6]] & FC[38]) > FC[39] ? FC[40] : FC[41]);
              do {
                KC(ss[FC[9]].push(ss[FC[7]] & FC[11]), ss[FC[7]] >>= FC[10], ss[FC[8]] -= FC[10])
              } while (ss[FC[8]] > FC[6]);
              ss[FC[6]] = -FC[0]
            } return ss[FC[6]] > -FC[0] && ss[FC[9]].push((ss[FC[7]] | ss[FC[6]] << ss[FC[8]]) & FC[11]), bC(ss[FC[9]])
      }(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
    }

    function bC(...ss) {
      return ss[FC[12]] = FC[0], typeof nC !== FC[16] && nC ? (new nC).decode(new vC(ss[FC[2]])) : typeof lC !== FC[16] && lC ? lC.from(ss[FC[2]]).toString("utf-8") : aC(ss[FC[2]])
    }

    function cC() {}

    function KC() {
      KC = function() {}
    }

    function RC(ss) {
      function Cs() {
        return ss.jF.LEs(ss.RY)
      }
      OC(ss.inputs.down), OC(ss.inputs.up);
      for (const ks of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const Cs = (Cs, ts) => {
          var os, Es;
          if (PC()) {
            var Ps;
            const os = EC[ks];
            var Os, zs;
            if (os) null === (Os = (0, as.c)().client) || void 0 === Os || null === (zs = Os.freeCameraController) || void 0 === zs || zs.handlefreeCamKeyPress(os, Cs, ts);
            return void(ts || null !== (Ps = (0, as.c)().client) && void 0 !== Ps && Ps.isReplayMode() || (ss.jF.iEs()[ks] = !1))
          }
          if (null !== (os = (0, as.c)().client) && void 0 !== os && null !== (Es = os.freeCameraController) && void 0 !== Es && Es.isKeyPressOverriden(Cs)) return;
          ss.jF.iEs()[ks] = ts
        };
        ss.inputs.down.on(ks, (ss => Cs(ss, !0))), ss.inputs.up.on(ks, (ss => Cs(ss, !1)))
      }
      ss.inputs.down.on("crouch", (() => {
        if (PC()) return;
        if (!ss.mV.canCrouch) return;
        const Cs = ss.jF.iEs();
        Gs.c.get("clientEscMenuOptions").crouchIsToggle && (Cs.crouchToggled = !Cs.crouchToggled && !Cs.padSneakToggled), Cs.padSneakToggled = !1
      }));
      const ts = () => {
        const ss = Cs();
        ss.isGun() && ss.inaccuracyCalculator.jump()
      };
      ss.inputs.down.on("jump", (ss => {
        PC() || (ts(), MC(ss))
      }));
      for (const ks of As.j) ss.inputs.down.on(ks, (ss => {
        var Cs, ts;
        null !== (Cs = (0, as.c)().client) && void 0 !== Cs && null !== (ts = Cs.freeCameraController) && void 0 !== ts && ts.handlefreeCamKeyPress(ks, ss, !0) && (ss.preventDefault(), ss.stopPropagation())
      })), ss.inputs.up.on(ks, (ss => {
        var Cs, ts;
        null !== (Cs = (0, as.c)().client) && void 0 !== Cs && null !== (ts = Cs.freeCameraController) && void 0 !== ts && ts.handlefreeCamKeyPress(ks, ss, !1) && (ss.preventDefault(), ss.stopPropagation())
      }));
      ss.inputs.down.on("recordGame", (() => {
        var ss, Cs;
        null === (ss = (0, as.c)().client) || void 0 === ss || null === (Cs = ss.gameRecorder) || void 0 === Cs || Cs.toggleRecording()
      })), ss.inputs.down.on("recordClip", (() => {
        var ss, Cs;
        (0, ls.b)() || null === (ss = (0, as.c)().client) || void 0 === ss || null === (Cs = ss.gameRecorder) || void 0 === Cs || Cs.saveClip()
      }));
      for (const ks of As.z) ss.inputs.down.on(ks, (() => {
        var ss;
        if ((0, Vs.c)()) return;
        if ("replayViewerOpen" === ks) return void Ts.j.vx("replayViewer|requested", "toggle");
        const Cs = null === (ss = (0, as.c)().client) || void 0 === ss ? void 0 : ss.gameReplayer;
        ((0, ls.b)() || null !== Cs && void 0 !== Cs && Cs.isReplayMode()) && (null === Cs || void 0 === Cs || Cs.handleAction(ks))
      }));
      const Os = new ns(3e4),
        Ds = new vs(4e4);
      let qs = 0;
      const Xs = ss => {
          let Cs = 0,
            ts = null;
          const ks = Cs => null !== Cs && Cs === ts && (ts = null, ss(), !0);
          return {
            press: () => (Cs++, (0, rs.d)() || (ks(ts), ts = Cs), Cs),
            owns: ss => ss === ts,
            release: ks
          }
        },
        us = (ss, ts) => {
          ts && JC(fs.e.TouchDownFirePrimary), ss ? ys() : ((0, Rs.h)(), Cs().bPs()), ts || JC(fs.e.DownFirePrimary), QC(!0), Os.click();
          const os = Os.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Es = Os.getMaxClickSeparationInMs(1e4) < 20,
            Ps = Os.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (os || Es || Ps) {
            let ss;
            if (os) ss = 30;
            else if (Es) ss = 50;
            else {
              if (!Ps) throw new Error("???");
              ss = 70
            }(0, ks.sendColyMessage)(xs.Pj, ss)
          }
        },
        bs = new Zs.c,
        cs = Xs((() => {
          Zs.c.stopRunning();
          const ss = Date.now() - qs;
          Ds.registerClickDownDuration(ss), Cs().GPs(), JC(fs.e.UpFirePrimary), QC(!1);
          const ts = Ds.clickDownDurationsCheck(4e4);
          (0, ks.sendColyMessage)(xs.Gg, ts)
        }));
      let Ks = 0;
      ss.inputs.down.on("primary-fire", (function(ss) {
        Ks = cs.press(), cs.owns(Ks) && (qs = Date.now(), Math.abs(performance.now() - ss.timeStamp) > 5e3 || (us(ss.altKey, "changedTouches" in ss), MC(ss)))
      })), ss.inputs.up.on("primary-fire", (function(ss) {
        cs.release(Ks) && MC(ss, !0)
      }));
      const Ls = () => {
          Cs().Uqs(), JC(fs.e.DownFireSecondary), QC(!0), ss.zos && !ss.zos.position && (0, ps.m)()
        },
        gs = Xs((() => {
          Cs().VPs(), JC(fs.e.UpFireSecondary), QC(!1)
        }));
      let Us = 0;
      ss.inputs.down.on("alt-fire", (function(ss) {
        Us = gs.press(), gs.owns(Us) && (Ls(), MC(ss))
      })), ss.inputs.up.on("alt-fire", (function(ss) {
        gs.release(Us) && MC(ss, !0)
      }));
      const ys = () => Cs().iqs();
      ss.inputs.down.on("mid-fire", (() => {
        (0, rs.d)() || ys()
      }));
      const Ys = ss => {
          (0, ks.sendColyMessage)(xs.Bh, ss, !0)
        },
        pC = ss => {
          (0, ks.sendColyMessage)(xs.Dh, {
            zO: ss,
            hO: qC()
          }, !0)
        };
      for (const ks of ["SpecialAction1", "SpecialAction2"]) ss.inputs.down.on(ks, (() => {
        Ys(ks)
      })), ss.inputs.up.on(ks, (() => {
        pC(ks)
      }));
      const DC = () => {
        const ss = Cs();
        ss.isGun() && ss.reload(Date.now())
      };
      ss.inputs.down.on("ReloadGun", DC);
      const qC = () => {
        let Cs = "a";
        return ss.physics.testSolid.toString().includes("Mq") || (Cs = "b"), Cs
      };
      ss.inputs.down.on("OpenInventory", (ss => {
        (0, Ns.E)() || ss.preventDefault(), (0, Ns.L)(ss, "inventory", (0, Qs.e)((0, as.e)()))
      })), ss.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const fC = ss => {
        Ts.j.vx("DropItemKeyPressed", ss)
      };
      ss.inputs.down.on("DropItem", (() => {
        fC(ss.jF.iEs().crouch)
      })), ss.inputs.down.on("OpenShop", (Cs => {
        (0, ls.b)() || "inGame" === Gs.c.get("gameState") && (0, Ns.K)(Cs, Hs.l.SHOP, !(0, os.d)(ss.mV.shopInfo))
      })), ss.inputs.down.on("OpenLobbyLeaderboard", (Cs => {
        (0, ls.b)() || "inGame" === Gs.c.get("gameState") && (0, Ns.P)(Cs, (0, kC.b)(ss.mV), (0, ms.x)())
      })), ss.inputs.down.on("HideUi", (() => {
        Ts.j.vx("showUi", !1)
      })), ss.inputs.up.on("HideUi", (() => {
        Ts.j.vx("showUi", !0)
      }));
      const TC = ss => {
        0 === ss && (ss = 10), Ts.j.vx("setSelectedInventorySlotI", ss - 1), Ts.j.vx("numkeyPressed", ss)
      };
      for (let ks = 1; ks <= 10; ks++) ss.inputs.down.on("HotBarSlot" + ks.toString(), (() => {
        TC(ks)
      }));
      ss.inputs.down.on("OpenTasksAndLeaderboard", (Cs => {
        const ts = (0, ms.y)();
        ts ? (0, Ns.T)(Cs, !0, ts) : (0, Ns.L)(Cs, "retentionFeatures", !(!ss.mV._tasks && !ss.mV._availableLeaderboards))
      })), ss.inputs.down.on("OpenCodeEditor", (Cs => {
        (0, Ns.T)(Cs, (0, Bs.d)((0, Fs.b)()), (() => {
          (0, Bs.k)(ss.jF.cV(ss.RY), "key")
        }))
      })), ss.inputs.bind("ToggleFullCoordinateOverlay", "F3"), ss.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Ts.j.vx("toggleFullCoordinateOverlay")
      }));
      const XC = () => {
        (0, as.c)().client.cameraController.swapCameraZoom()
      };
      ss.inputs.down.on("SwapCameraZoom", XC), ss.inputs.down.on("OpenInviteLink", ws.f), ss.inputs.bind("Y", "KeyY"), ss.inputs.down.on("Y", (ss => {
        (0, ls.b)() || Ts.j.vx("YKeyPressed")
      })), ss.inputs.bind("X", "KeyX"), ss.inputs.down.on("X", (ss => {
        (0, ls.b)() || Ts.j.vx("XKeyPressed")
      })), ss.inputs.down.on("OpenEmoteWheel", (() => {
        Ts.j.vx("requestEmoteWheelHoldOpen")
      })), ss.inputs.up.on("OpenEmoteWheel", (() => {
        Ts.j.vx("requestEmoteWheelHoldRelease")
      })), ss.inputs.down.on("Zoom", (() => {
        "inGame" === Gs.c.get("gameState") && (0, as.c)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), ss.inputs.up.on("Zoom", (() => {
        (0, as.c)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), LC();
      const AC = ss => function() {
        return wC(), ss(...arguments)
      };

      function SC(ss) {
        "inGame" !== Gs.c.get("gameState") || (0, Ns.t)() || (Ts.j.vx("ctrlCrouchWithoutFullscreen"), ss.preventDefault())
      }
      HC = {
        primaryFireDown: AC((ss => {
          const Cs = cs.press();
          return cs.owns(Cs) && (qs = Date.now(), us(!1, !1), ss && bs.start()), Cs
        })),
        primaryFireUp: AC((ss => {
          cs.release(ss)
        })),
        altFireDown: AC((() => {
          const ss = gs.press();
          return gs.owns(ss) && Ls(), ss
        })),
        altFireUp: AC((ss => {
          gs.release(ss)
        })),
        jumpDown: AC(ts),
        specialActionDown: AC(Ys),
        specialActionUp: AC(pC),
        reloadGun: AC(DC),
        dropItem: AC(fC),
        swapCameraZoom: AC(XC),
        zoom: AC((ss => {
          (0, as.c)().client.cameraController.setZoomKeyHeld("pad", ss)
        })),
        pickBlock: AC(ys)
      }, ss.inputs.down.on("ctrlCrouch", SC), ss.inputs.up.on("ctrlCrouch", SC), ss.inputs.bind("ctrlCrouch", "ControlLeft");
      const uC = ss => {
        "inGame" === Gs.c.get("gameState") && ss.ctrlKey && !(0, Ns.t)() && ss.preventDefault()
      };
      document.addEventListener("keydown", uC), document.addEventListener("keyup", uC), document.addEventListener("keypress", uC), ss.inputs.bind("Alt", "AltLeft", "AltRight"), ss.inputs.down.on("Alt", (ss => {
        ss.preventDefault()
      }));
      const nC = Cs => (0, ds.f)(ss, Cs),
        vC = Cs => (0, ds.g)(ss, Cs),
        lC = [0, 0, 0],
        VC = [0, 0, 1];
      ss.on("afterRender", (Cs => {
        tC.k.frame(Cs, ss.camera.heading, ss.camera.pitch, tC.g.drawn), (0, Es.d)(ss.camera.heading), (0, Ps.d)(ss.camera.heading), (0, ds.k)(ss, lC, VC), (0, as.c)().client.triggerGameCallback("onAfterRender", Cs, {
          cameraHeading: ss.camera.heading,
          cameraPitch: ss.camera.pitch,
          cameraPosition: lC,
          cameraDirection: VC,
          tanHalfFovX: (0, ds.b)(ss),
          tanHalfFovY: Math.tan(ss.CD.BCs().fov / 2),
          screenBandPct: {
            x: es.e,
            y: (0, es.p)()
          },
          projectWorldPosToScreenPos: nC,
          projectWorldPosToViewport: vC
        })
      })), ss.camera.xI = (0, CC.startLookDebug)("js"), ss.inputs.FY = CC.noteLookDroppedCopy, (0, sC.p)("remesh") && (0, oC.q)(ss), ss.on("beforeInputs", (() => {
        if ((0, Vs.c)()) return ss.inputs.Mss.dx = 0, void(ss.inputs.Mss.dy = 0);
        if (ss.camera.Mss.dx += ss.inputs.Mss.dx, ss.camera.Mss.dy += ss.inputs.Mss.dy, 0 !== ss.inputs.Mss.dx || 0 !== ss.inputs.Mss.dy) {
          ss.jF.getState(ss.RY, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        ss.inputs.Mss.dx = 0, ss.inputs.Mss.dy = 0
      }));
      let GC = 0;
      const aC = [0, 0, 0],
        FC = [0, 0, 0],
        BC = {
          base: aC,
          max: FC
        },
        bC = ss => {
          const Cs = is.f.droppedBlockSize / 2;
          return [0, 1, 2].every((ts => ss[ts] >= aC[ts] - Cs && ss[ts] <= FC[ts] + Cs))
        };
      ss.on("kD", (function(Cs) {
        Ts.j.vx("noaTick", Cs);
        const ts = (0, as.c)().client;
        if (ts.triggerGameCallback("kD", Cs), ts.isClientGameSessionActive()) try {
          hs.e.kD(Cs)
        } catch (Ps) {
          console.error("Error ticking audio entities", Ps)
        }
        if (!ss.jF.KEs(ss.RY).isAlive) return;
        Date.now() - GC > 9e3 && (! function() {
          const ss = (0, as.e)();
          "number" === typeof ss.mV.speedMultiplier && "number" === typeof ss.mV.jumpAmount && (0, ks.sendColyMessage)(xs.Wh, {
            UP: (0, Ws.e)(ss.mV.speedMultiplier),
            yP: (0, Ws.d)(ss.mV.jumpAmount),
            WP: (0, Ws.e)(ss.mV.crouchingSpeed),
            iP: (0, Ws.e)(ss.mV.walkingSpeed),
            rP: (0, Ws.e)(ss.mV.runningSpeed),
            ZP: (0, Ws.d)(ss.Nks),
            QP: ss.jF.Qos(ss.RY).jumpForce,
            JP: ss.jF.Jss(1).width,
            IP: ss.jF.Jss(1).height,
            YP: ss.jF.i4(1).YP
          }, !0)
        }(), GC = Date.now());
        const os = ss.jF.iEs();
        if ((os.jump || os.forward || os.backward || os.left || os.right || os.sprint) && Ts.j.vx("usedKeyboard"), ss.jF.MEs(ss.RY) && !0 === ss.mV.canPickUpItems) {
          const Cs = ss.jF.cV(ss.RY),
            ts = (0, Ss.p)(xC),
            os = (0, Ss.r)(xC);
          aC[0] = Cs[0] - ts, aC[1] = Cs[1] - .6 * os, aC[2] = Cs[2] - ts, FC[0] = Cs[0] + ts, FC[1] = Cs[1] + is.f.yM + .6 * os, FC[2] = Cs[2] + ts;
          const Es = ss.jF.Jxs(BC, ss.jF.names.autoRotate),
            {
              itemDropPrediction: Ps
            } = (0, as.c)().client,
            Os = ks.offlineInputReplay.holdsInput();
          if (Es.length > 0)
            for (const hs of Es) {
              const Cs = ss.jF.getState(hs, "itemState");
              if (void 0 === Cs || Date.now() - Cs.creationTime < 500) continue;
              let ts = hs,
                os = null;
              if (Cs.oE) {
                const ss = Ps.pickupTarget(hs, bC, Os);
                if (null === ss) continue;
                ({
                  HO: ts,
                  XO: os
                } = ss)
              }
              const Es = ss.jF.getState(ts, "itemState");
              if (Es.oE && null === os) continue;
              let Ds = 0,
                qs = null,
                fs = !1;
              if (0 === Es.amount) fs = !0;
              else {
                const {
                  amountPickedUp: Cs
                } = ss.jF.HEs(ss.RY).pickUpItem({
                  name: Es.name,
                  typeObj: Es.typeObj,
                  amount: Es.amount,
                  attributes: Es.attributes
                });
                if (Ds = Cs, 0 === Ds) continue;
                qs = Is.e.pickUp(Es, Ds), Es.amount -= Ds, Es.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Es.amount ? fs = !0 : Es.creationTime = Date.now() + zC
              }
              const Hs = (0, as.c)().client.inventoryPrediction.record(qs);
              (0, ks.sendColyMessage)(xs.yh, {
                HO: null === os ? ts : "",
                MO: Ds,
                wO: ps.i,
                FP: Hs,
                XO: os
              }, !0), fs && (Os && Ps.onPickedUpOffline(ts, Hs, os), null === os && ss.jF.deleteEntity(ts));
              zs.e.play("pickUp", is.f.pickupSoundVol).rate(1 + Math.random() * is.f.pickupSoundRateVariation)
            }
        }
        if (!ss.jF.OEs(ss.RY)) return;
        const Es = ss.inputs.Mss.jos;
        if (0 !== Es) {
          const Cs = Es > 0 ? 1 : -1;
          ss.inputs.state["mid-fire"] || ss.inputs.state.Alt || !ss.mV.useInventory ? (ss.inputs.state["mid-fire"] && Ts.j.vx("requestEmoteWheelClose"), (0, as.c)().client.cameraController.handleScrollZoom(Cs)) : Ts.j.vx("ScrollInventorySlot", Cs)
        }
      })), Ms.e.subscribe("droppedItemScale", (ss => {
        xC = "number" === typeof ss && isFinite(ss) ? ss : hC
      }))
    }

    function LC() {
      const ss = (0, as.e)();
      if (ss)
        for (const Cs in As.p) {
          ss.inputs.unbind(Cs);
          for (const ts of As.p[Cs]) ss.inputs.bind(Cs, ts)
        }
    }
    KC(AC = {}, SC = ['I#rI7r"q~;7wuywlHxQdOrM%kIaAxTZyx8[T<"W,VX', '&8X"u+af^X)4lOCyG?', "YqQ@R5eDkXi~JzDE,Ix@r[4=e,ld]|$.MWik_C3!bjKTnTv3c[^Ub!2@*|f+?", "uN5{byh=oAqR$s_C@{5trPj~JeC}_0`0ljK", "$6q{q,d@qn[WdY&f{?", "k%1&|s[9O%q+^WK~V^357!:f&", 'um#"Y]"$!BQ"uy|_M/zxQm99@|L_XMuY&LMc7pg', "cm*[;MmlP;q};|k<c)2L|U{r*b0u:|x", "gp*T%/U=OpKTc~fd~Cv[]cDr,f&3%9g0J[K", "!^{8qiGP(|X^(R1Yx#aIz+Y7qf1^@KsCYm~I*$[?(+<|3|?m?jv@TUVs@eS", ";WcdJrE=1%.}nTyftC#8jc,?", ")m*[F#)B&", "|L2w5s}CiX@lf(sEmIot+u0Rz%t", 'sih}@U?![BV&jO0R26m*3rc"yXl', "vCcT(oWw?j#68m@~Ee8dv5}NMrgx]HQ~T^fT^p=X{%", 'TWe[>rH;8%b<Wy.Ndp9tKU{BsjdKpdH<"#K7t', "F|L6[E*<G+MnW;_Cn3k7rT1AG|v", '}bIt+NL"5A$jmTY0$6[LA};REaBuOs*~tIw{;i:fMaaig', "?fn&v#![6_oPq(db`ni6VTRH", '"egxI;&<Vaf;1]K~Jn9x(Mi<1f?xc8#mT[Hd&Paq>I:~<m*Y', "EZxIJ>nz~b(zb(g3Fepw8MowY+<}DkpDumlTs!SCHB4UuH", '/r@YE(6wJ;H9+m1_a/[wh55"4B[', "8eutE>(@srDUnW?{E[k=(NllfxA<6TN<", "reN[qoSH7Wm=kd2f5i.}jsxDSea,l;Pt#[X}Yygiiaq|lih.~x}7+qRazfN", 'vIu}z"Z!DbR/%d(w9eC6PO|H,Acz@YemiIh}_"p<fxt/j|HZzmH', 'xLloM"B9un1m|(Y0;m<t#s,,uj1^]Hh1V,@7vW8,PBF~eRv0k%Fx', "+/OAx+F%HxjTbsp0!^tU|sM7_IQ*&m]d1xa8o}WX+,Ct%#~D", '!Ky=c^jDKa1T8mTy&,>t1"f$&', "s_Fx2PCRK", ".7|=.c:qRe)=Gy`.ErzI+u*<<,72g", ")%t74CoX|jz2zk:{_wYT27;H", 'j#|=<C=D<4A[N~vQ}bMV8,t"!;[', '@Gi"yI.;X+Y', 'B,tUw"UwJb>~c8Hmht<"num!KxU8lHftmK<=17tR_xhs@iK{2bR&', "JbA5QiGP):aA:s$t:t&=", 'm[q""Oi"U_y:~13wJg', "a[(tjUMR:j!:uHRN*ms&Bysl2x(:is!B}^*LpMdl|Wj^QH", "^K9}:N=,ia}pBcaR)rFx98o=*e3;?", '_CIkv9EX6_`s|ml<I_*[+MH<=aOLPkE~Rwh"70000X)!N;a3', "^/R8nT?hY_tUtW>tcrJ[^qiqC;&ItWa3Z%!U~5|H?%72@Kj", "r)A&Tp(3u%{+9O0<r[}V(;sl<W.U`!2<Ze^*m^VX+G76eR&y$/)kP[[?AX", ",IW77yS<RXfd1]`.7|H", "WNSonT,9ka#.Gy#B&82cG]KDbxq}?", 'jfD&is#[rblR;~%_cIl7qi&QSb!4Cd"C,6WP*cDrSWrG~k', "F/S{6u99r+[}88AYgq!U5y{=W|}Gr/hwG,H", '"{/xBstH', "D[~@+o[XO,|;CK", "3pNL_}uXxU3/oR.DU[|=", "/x7[v6vD^aM2W|@BWChk|", "#eRv)lsD?p%<YVS~Kjy{iPml4aIlEO+QXfR<B!eDe%r", "AwH[npr>&", ":&.U@7zC^a,tM9aRjm6IC^DsN%mRv/QyI&ZwTc,3VBH&eRYl", "~3?<7+j?", "x3doN(FNx|Y!.mplpxiU(M1$$;V^*(&", 'q["o&03DOr:6%E,Q9m6[4c*0Zbb^KE&y+W{&(uq;Kr5,=Y<RuN<}~', "P^.{g7xPFeE}?", '"x%oDmg', "O)gIUM2,)G", "vmukD@<%+AlNO~hl/KNTl@l9Y|", '@e%=aN>>1:Ooo0k{(b^VTc0<te>7q("C73Q[C8g;sr?Te/Kf%rK', "0wGow>#rn_=30d0yhtzxEmeDe,luSdoY_IqkY]^%<fFqc~eQ})w=", 'iIP"^pDsapQ*is1_:t#"VNwD|4Z!_d1_^NSwJ"O%x_z0Gy`tfL#x]5BPvpV_?', 'a{]A+N$"4a"!`YJ1o_}VQ(*<T;l/]|?Z', "CIh}nqNz^a98dO2bM&V*(p[Bpn(~fswbxrL8Uu|H", '3_5kO}&"pAF,_dBC1?', '1p38D90;jj)"D/ftFNK', "`W_Us)&<$BU~rTbC&8OPVs,3kXq*dOGYXm({pEHR+j9WNmBdu)({S[^7Kx", 'bq2*,oh!"IO2g', '~p,"fcIHG|Ku`|^yTmNd/@bXWn@L"d(3m^rAEm{=c%<dd|j', "7/WL,UwPgjq=>0+<^b${/M`7/%EKe/4tpC2VWTt07|ipjy*", "htU}l(C%vjl", "#3Bwiu5N8rl", "<I.tPm7<t|F?<VItGkn6/[[l9pui5~x", "Tm9tT}V=IXvNaW8dl&[A1][D)G,|kdk<(W1dr,m9r_`i7|5Cc/?", ";xgvaT_HRX>~092mibK", '(+?&L"D9/,2G2|K<Sb}YY', "vrlwf]xP4I=3L]kRE/ykY", "Z&c[4cHQSAmUGH", "N^+t@sz%a,:ltK0y0I*LUo#?", '+WCI<"Oz9PK@ApkRiQ|"VPY",fL!uH|ET&b5`Iwl?j', '1C>Y+E.0c%D6;Of_ceR[3ch!S+<}]Yp3U3="pp)Bha7P!0.Cp{yt)^SH', ',Ni"S[#r2rN+D1#mrIrIK+JbRb', "&,1d0Ws[6+#z$Y/NoGRvt", "xln&4C0fFb(4?", 'qb9t$>F7!BujEY!f*3)Ut"]l/4gH<mg33#;o:s*f*_7l6/+bkZ5"nOg', ";^@AP,bD4X0T+s/N(tD&dW![`|", "fpBL1c)BiBZWvkqCZ+6&uy$R`W}77!ft/#S=uUm!>B^W+mLfG%1v(TQ;S|", "UegdgEM$db", "Vf|=DIG!L:b@TW>d)Cv&UM+^7_:6,d&fDrB*b+P=^a6P_K=", "N/z8Oc~w<f8R*V", "=fFxgN5$n;kx`!m~E#Y[qn[3MB4m3Y#yj#sLFy:&1p1bh|VB!g", "<^KLgTlB1rFA~/Qy2x{}mCg", 'N7gv>rl9cB+,adnD,ez6QlM"i;D!*(aRYeK', ".&o=7yxBr|+8(k%BSmkw[Oqzsr0/QXVB8NP{Jyk0K", "hi_7ymorKBOoP(HfEI]VSlCCmBg^5H", "Xf#x<#/a&", 'BfT6srI;)+?941%By_^7M"bBiXVN.sX', 'U^cAhcA01r2PFK.l/&?5<I&"k', "E/?@=c+Hm;e:b0H0_?", "ceT&dySCRem=hYCB]/<kA0qHqWoA)kLb26.tRyg", "MQ^PNW]?", ",e)*yOgQMXp8dYPdR?", "lrR&R]BX0a@,2y*", 'jx@V",I;J_!6C1=fx#rL[njX=', 'Cbt7nq~=z%pGF9jYderIk/a$I;KOxp7~%jU""TswWGK;JR`t', "H:k{dyW3GbSz$HLwxr?@*/VD#a&^i|0R~3o=H0P9@AG^Tk1EV^K", "zm({(o|qzf986kY3)_2w@UB99Ac", "n3n&#u&f7b>wP1+0<?", '~7(=Fr7f9:?<t]x{q[j5{9t"1pZ:_]&m', 'lNE}fr<"^X#?hH', "6[C@aMNH", "&#^wJ);H", "pmKFs7rS", "`mFwngWS", 'oy"&5Q8SCeV{tTm.UP1:ZZ`z^=W;s@m.^lYv^UoMK%;cnEUy@y]k:', "Q])w{dMW_53NHbtq>PXKeej4$^aF(EtqN/r9::GS>{3IpAH@kc", "kG^_JMcx", "Tg^%!gqx", "a7fln(qx", "D7>O1(sv", "<?Q_Z`Iv", "joYx", "t^qH+R@?", "um$=NAun", "C%lD_~=B", "?tN>2kFB", "0l`o]t:B", "$qNmFcnK", "(IpycJrK", "ITN>,!,85{M^KEM]#(;", "gB06f]$8/#9hKEoIWRB", '.U"oK/rD/P_tB(!`>r;', "M]AxMdo+t<9RKEVl}UB", "@9bsL}wK&V20tQWs<g]mH`4RISDhU8D", "<Vim~^jta~zr:(3q8ht0&M(T`<[r|SW", 'GG_Jo"D"],20K0nP@hho*M%{<l3{)}D', '4U{|gMD"mlE?QELPvQ(J8"a3.7`}?EC', "vQ|0BX0RISVr:(3q8hv0&M(T6Y%O.$Y", "_g|0+wo%Gl3{zI.fvZk;QMGDfx[OA", ")O:dKX<Y", "1Z>0oh~F", "Iw&@,h/", "PA>00h2F", "Sxdqx[07", "]iZR", 'zj?"qddA', "T&D#}|<u&cO4Sn{{f:YRDDVz</!;23@", "qbxm>=o{{Hv", "[beFv9q+", "NYd5j5`+", "[b+5/%r+"]), KC(uC = function(...ss) {
      KC(ss[FC[12]] = FC[2], ss[-FC[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[FC[4]] = FC[17], ss[FC[13]] = []);
      try {
        KC(ss[FC[4]] = Object, ss[FC[13]][FC[25]]("".__proto__.constructor.name))
      } catch (SC) {}
      ss: for (ss[FC[14]] = FC[2]; ss[FC[14]] < ss[-FC[15]][FC[12]]; ss[FC[14]]++) try {
        for (ss[FC[4]] = ss[-FC[15]][ss[FC[14]]](), ss[-FC[13]] = FC[2]; ss[-FC[13]] < ss[FC[13]][FC[12]]; ss[-FC[13]]++)
          if (typeof ss[FC[4]][ss[FC[13]][ss[-FC[13]]]] === FC[16]) continue ss;
        return ss[FC[4]]
      } catch (SC) {}
      return ss[FC[4]] || this
    }() || {}, nC = uC.TextDecoder, vC = uC.Uint8Array, lC = uC.lx, VC = uC.String || String, GC = uC.Array || Array, aC = function(...ss) {
      return KC(ss[FC[12]] = FC[2], ss[FC[26]] = new GC(FC[54]), ss[FC[27]] = VC[FC[23]] || VC.fromCharCode, ss[FC[7]] = []),
        function(...Cs) {
          for (KC(Cs[FC[12]] = FC[0], Cs[FC[0]] = FC[17], Cs[FC[20]] = FC[17], Cs[-FC[19]] = Cs[FC[2]][FC[12]], ss[FC[7]][FC[12]] = FC[2]), Cs[FC[18]] = FC[2]; Cs[FC[18]] < Cs[-FC[19]];) KC(Cs[FC[20]] = Cs[FC[2]][Cs[FC[18]]++], Cs[FC[20]] <= FC[53] ? Cs[FC[0]] = Cs[FC[20]] : Cs[FC[20]] <= FC[48] ? Cs[FC[0]] = (31 & Cs[FC[20]]) << FC[22] | Cs[FC[2]][Cs[FC[18]]++] & FC[21] : Cs[FC[20]] <= 239 ? Cs[FC[0]] = (15 & Cs[FC[20]]) << FC[24] | (Cs[FC[2]][Cs[FC[18]]++] & FC[21]) << FC[22] | Cs[FC[2]][Cs[FC[18]]++] & FC[21] : VC[FC[23]] ? Cs[FC[0]] = (Cs[FC[20]] & FC[6]) << 18 | (Cs[FC[2]][Cs[FC[18]]++] & FC[21]) << FC[24] | (Cs[FC[2]][Cs[FC[18]]++] & FC[21]) << FC[22] | Cs[FC[2]][Cs[FC[18]]++] & FC[21] : (Cs[FC[0]] = FC[21], Cs[FC[18]] += FC[14]), ss[FC[7]][FC[25]](ss[FC[26]][Cs[FC[0]]] || (ss[FC[26]][Cs[FC[0]]] = ss[FC[27]](Cs[FC[0]]))));
          return ss[FC[7]].join("")
        }
    }()), BC(FC[56]) in cC && function(...ss) {
      function Cs(...ss) {
        return ss[FC[12]] = FC[0], ss[FC[2]][FC[0]] * FC[29] + (ss[FC[2]][FC[2]] < FC[2] ? FC[28] | ss[FC[2]][FC[2]] : ss[FC[2]][FC[2]])
      }

      function ts(...ss) {
        switch (ss[FC[12]] = FC[0], ((ss[FC[2]] & FC[28]) !== FC[2]) * FC[0] + (ss[FC[2]] < FC[2]) * FC[13]) {
          case FC[2]:
            return [ss[FC[2]] % FC[28], Math.trunc(ss[FC[2]] / FC[29])];
          case FC[0]:
            return [ss[FC[2]] % FC[28] - FC[28], Math.trunc(ss[FC[2]] / FC[29]) + FC[0]];
          case FC[13]:
            return [((ss[FC[2]] + FC[28]) % FC[28] + FC[28]) % FC[28], Math.round(ss[FC[2]] / FC[29])];
          case FC[14]:
            return [ss[FC[2]] % FC[28], Math.trunc(ss[FC[2]] / FC[29])]
        }
      }
      ss[FC[12]] = FC[2], KC(ss[FC[1]] = Cs([FC[13], FC[18]]), ss[FC[4]] = Cs([FC[0], FC[13]]), ss[-FC[30]] = ss[FC[1]] + ss[FC[4]], ss[FC[14]] = ss[-FC[30]] - ss[FC[4]], ss[FC[18]] = ss[FC[14]] * FC[13], ss[-FC[31]] = ss[FC[18]] / FC[13], console.log(ts(ss[-FC[30]])), console.log(ts(ss[FC[14]])), console.log(ts(ss[FC[18]])), console.log(ts(ss[-FC[31]])))
    }(), KC(XC = (...ss) => {
      ss[FC[12]] = FC[0], BC(111) + "J" in cC && function(...ss) {
        ss[FC[12]] = FC[2]
      }(), ss[FC[47]] = FC[2];
      for (const Cs in ss[FC[2]]) {
        function ts(...ss) {
          for (KC(ss[FC[12]] = FC[0], ss[FC[34]] = 'c.SC!5ul19Kq|p/PbQ[a{;>"WZ2,+JV<wHLt@sv*]k(o}ON7`E&Ff~%yrminGXz_8^#DTBIRAUM$dge?Y:j)0=463xh', ss[FC[1]] = "" + (ss[FC[2]] || ""), ss[FC[14]] = ss[FC[1]].length, ss[FC[18]] = [], ss[-FC[37]] = FC[2], ss[FC[8]] = FC[2], ss[FC[35]] = -FC[0]), ss[FC[33]] = FC[2]; ss[FC[33]] < ss[FC[14]]; ss[FC[33]]++)
            if (ss[FC[5]] = ss[FC[34]].indexOf(ss[FC[1]][ss[FC[33]]]), ss[FC[5]] !== -FC[0])
              if (ss[FC[35]] < FC[2]) ss[FC[35]] = ss[FC[5]];
              else {
                KC(ss[FC[35]] += ss[FC[5]] * FC[36], ss[-FC[37]] |= ss[FC[35]] << ss[FC[8]], ss[FC[8]] += (ss[FC[35]] & FC[38]) > FC[39] ? FC[40] : FC[41]);
                do {
                  KC(ss[FC[18]].push(ss[-FC[37]] & FC[11]), ss[-FC[37]] >>= FC[10], ss[FC[8]] -= FC[10])
                } while (ss[FC[8]] > FC[6]);
                ss[FC[35]] = -FC[0]
              } return ss[FC[35]] > -FC[0] && ss[FC[18]].push((ss[-FC[37]] | ss[FC[35]] << ss[FC[8]]) & FC[11]), bC(ss[FC[18]])
        }

        function ks(...ss) {
          return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = ts(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
        }

        function os(...ss) {
          ss[FC[12]] = FC[2]
        }
        ks(112) in cC && os(), ss[FC[47]]++
      }
      return ss[FC[47]]
    }, wC = (...ss) => {
      function Cs(...ss) {
        return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = function(...ss) {
          for (KC(ss[FC[12]] = FC[0], ss[FC[0]] = 'nZ?^B78rm&:9[ks.CwK#>!v34V{=fD]ci%)W@"TJoPF02Y|Nqbhax},6ERG/1L~y5zpl<t;_SH+AjIQXuU$MOdg(`*e', ss[FC[13]] = "" + (ss[FC[2]] || ""), ss[FC[14]] = ss[FC[13]].length, ss[FC[27]] = [], ss[FC[50]] = FC[2], ss[FC[22]] = FC[2], ss[FC[48]] = -FC[0]), ss[FC[33]] = FC[2]; ss[FC[33]] < ss[FC[14]]; ss[FC[33]]++)
            if (ss[FC[49]] = ss[FC[0]].indexOf(ss[FC[13]][ss[FC[33]]]), ss[FC[49]] !== -FC[0])
              if (ss[FC[48]] < FC[2]) ss[FC[48]] = ss[FC[49]];
              else {
                KC(ss[FC[48]] += ss[FC[49]] * FC[36], ss[FC[50]] |= ss[FC[48]] << ss[FC[22]], ss[FC[22]] += (ss[FC[48]] & FC[38]) > FC[39] ? FC[40] : FC[41]);
                do {
                  KC(ss[FC[27]].push(ss[FC[50]] & FC[11]), ss[FC[50]] >>= FC[10], ss[FC[22]] -= FC[10])
                } while (ss[FC[22]] > FC[6]);
                ss[FC[48]] = -FC[0]
              } return ss[FC[48]] > -FC[0] && ss[FC[27]].push((ss[FC[50]] | ss[FC[48]] << ss[FC[22]]) & FC[11]), bC(ss[FC[27]])
        }(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
      }
      if (ss[FC[12]] = FC[2], Cs(122) in cC && function(...ss) {
          function ts(...ss) {
            for (KC(ss[FC[12]] = FC[0], ss[FC[34]] = 'ABK;(CDY6x#iWEP9flnaHejg8UmoM@|>sFqIXQwp`:1]NLr3h05R7_v<GO$V~S,{"^2bd?tJ/ZT+y!c=}4uz)%.[k&*', ss[FC[43]] = "" + (ss[FC[2]] || ""), ss[FC[14]] = ss[FC[43]].length, ss[FC[52]] = [], ss[-FC[51]] = FC[2], ss[FC[8]] = FC[2], ss[FC[45]] = -FC[0]), ss[FC[15]] = FC[2]; ss[FC[15]] < ss[FC[14]]; ss[FC[15]]++)
              if (ss[FC[49]] = ss[FC[34]].indexOf(ss[FC[43]][ss[FC[15]]]), ss[FC[49]] !== -FC[0])
                if (ss[FC[45]] < FC[2]) ss[FC[45]] = ss[FC[49]];
                else {
                  KC(ss[FC[45]] += ss[FC[49]] * FC[36], ss[-FC[51]] |= ss[FC[45]] << ss[FC[8]], ss[FC[8]] += (ss[FC[45]] & FC[38]) > FC[39] ? FC[40] : FC[41]);
                  do {
                    KC(ss[FC[52]].push(ss[-FC[51]] & FC[11]), ss[-FC[51]] >>= FC[10], ss[FC[8]] -= FC[10])
                  } while (ss[FC[8]] > FC[6]);
                  ss[FC[45]] = -FC[0]
                } return ss[FC[45]] > -FC[0] && ss[FC[52]].push((ss[-FC[51]] | ss[FC[45]] << ss[FC[8]]) & FC[11]), bC(ss[FC[52]])
          }

          function ks(...ss) {
            return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = ts(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
          }
          ss[FC[12]] = FC[2], KC(ss[FC[27]] = Cs(123) + ks(124) + ks(FC[64]) + ks(126) + ks(FC[53]) + ks(FC[54]) + "om", ss[FC[7]] = ks(129) + ks(FC[26]) + ks(FC[9]) + ks(132) + "?", ss[FC[8]] = ks(133) + ks(134) + ks(FC[61]) + ks(136) + ks(137) + ks(FC[19]), ss[FC[27]].match(ss[FC[7]] + ss[FC[8]]))
        }(), DC++ === FC[50] && ((0, Xs.q)() && (0, Ds[FC[4]])("4 "), !Xs.o)) {
        function ts(...ss) {
          for (KC(ss[FC[12]] = FC[0], ss[FC[34]] = ',YDMBUnFdIKTsQirRJStPghOqbLaCHfNmjVoXA%e"$kZvcG/EplWu!_[`.5w{~);&7>]=<x+}#180(9@yz6:|^2*4?3', ss[-FC[55]] = "" + (ss[FC[2]] || ""), ss[FC[4]] = ss[-FC[55]].length, ss[FC[6]] = [], ss[-FC[56]] = FC[2], ss[FC[22]] = FC[2], ss[FC[45]] = -FC[0]), ss[FC[33]] = FC[2]; ss[FC[33]] < ss[FC[4]]; ss[FC[33]]++)
            if (ss[FC[5]] = ss[FC[34]].indexOf(ss[-FC[55]][ss[FC[33]]]), ss[FC[5]] !== -FC[0])
              if (ss[FC[45]] < FC[2]) ss[FC[45]] = ss[FC[5]];
              else {
                KC(ss[FC[45]] += ss[FC[5]] * FC[36], ss[-FC[56]] |= ss[FC[45]] << ss[FC[22]], ss[FC[22]] += (ss[FC[45]] & FC[38]) > FC[39] ? FC[40] : FC[41]);
                do {
                  KC(ss[FC[6]].push(ss[-FC[56]] & FC[11]), ss[-FC[56]] >>= FC[10], ss[FC[22]] -= FC[10])
                } while (ss[FC[22]] > FC[6]);
                ss[FC[45]] = -FC[0]
              } return ss[FC[45]] > -FC[0] && ss[FC[6]].push((ss[-FC[56]] | ss[FC[45]] << ss[FC[22]]) & FC[11]), bC(ss[FC[6]])
        }

        function ks(ss) {
          return typeof AC[ss] === FC[16] ? AC[ss] = ts(SC[ss]) : AC[ss]
        }

        function os(...ss) {
          KC(ss[FC[12]] = FC[2], ss[-FC[57]] = function(...ss) {
            for (KC(ss[FC[12]] = FC[0], ss[FC[58]] = ss[FC[2]].length, ss[FC[59]] = [], ss[FC[14]] = FC[2]), ss[FC[18]] = FC[2]; ss[FC[18]] < ss[FC[58]]; ss[FC[18]]++) ss[FC[59]].push(ss[FC[18]] !== FC[2] && ss[FC[2]][ss[FC[18]]] > ss[FC[2]][ss[FC[18]] - FC[0]] ? ss[FC[59]][ss[FC[18]] - FC[0]] + FC[0] : FC[0]);
            for (ss[FC[7]] = ss[FC[58]] - FC[0]; ss[FC[7]] >= FC[2]; ss[FC[7]]--) ss[FC[7]] !== ss[FC[58]] - FC[0] && ss[FC[2]][ss[FC[7]]] > ss[FC[2]][ss[FC[7]] + FC[0]] && (ss[FC[59]][ss[FC[7]]] = Math.max(ss[FC[59]][ss[FC[7]]], ss[FC[59]][ss[FC[7]] + FC[0]] + FC[0])), ss[FC[14]] += ss[FC[59]][ss[FC[7]]];
            return ss[FC[14]]
          }, console.log(ss[-FC[57]]))
        }
        ks(FC[66]) in cC && os(), DC = FC[2]
      }
    }), MC = function(ss) {
      function Cs(...ss) {
        return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = function(ss) {
          var Cs, ts, ks, os, Es, Ps, Os;
          for (KC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = FC[2], Es = FC[2], Ps = -FC[0]), Os = FC[2]; Os < ts; Os++) {
            var zs = '/KFOTlQbGsrXepDZgfPS>Jz1qy~`2_c8N]m7LY^?HV+|"3C.5i9}B@4x!=aIARwk[v#):u<*td{Mn0o$,h6j&;%(EWU'.indexOf(Cs[Os]);
            if (zs !== -FC[0])
              if (Ps < FC[2]) Ps = zs;
              else {
                KC(Ps += zs * FC[36], os |= Ps << Es, Es += (Ps & FC[38]) > FC[39] ? FC[40] : FC[41]);
                do {
                  KC(ks.push(os & FC[11]), os >>= FC[10], Es -= FC[10])
                } while (Es > FC[6]);
                Ps = -FC[0]
              }
          }
          return Ps > -FC[0] && ks.push((os | Ps << Es) & FC[11]), bC(ks)
        }(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
      }
      if ((arguments[Cs(140)] > FC[0] && arguments[FC[0]] !== FC[17] ? arguments[FC[0]] : FC[60]) && (0, Ys[FC[8]])(ss)) return;
      const ts = window[Cs(141)];
      if (typeof ts !== Cs(142) + "on" || ss instanceof ts || (0, Us[FC[63]])(ss)) {
        function ks(ss) {
          var Cs, ts, ks, os, Es, Ps, Os;
          for (KC(Cs = "" + (ss || ""), ts = Cs.length, ks = [], os = FC[2], Es = FC[2], Ps = -FC[0]), Os = FC[2]; Os < ts; Os++) {
            var zs = 'P57$b)@MR|T6t^"iUA(e%pnmE!#8.oj]FXB&VJYdahWlNH430{?>qKxS_c+;k2y}gC*QIsf<L,9ZGDwu`r[1~vz=:/O'.indexOf(Cs[Os]);
            if (zs !== -FC[0])
              if (Ps < FC[2]) Ps = zs;
              else {
                KC(Ps += zs * FC[36], os |= Ps << Es, Es += (Ps & FC[38]) > FC[39] ? FC[40] : FC[41]);
                do {
                  KC(ks.push(os & FC[11]), os >>= FC[10], Es -= FC[10])
                } while (Es > FC[6]);
                Ps = -FC[0]
              }
          }
          return Ps > -FC[0] && ks.push((os | Ps << Es) & FC[11]), bC(ks)
        }

        function os(...ss) {
          return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = ks(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
        }
        if (ss[os(143) + os(144)] === FC[60])(0, Ds[FC[4]])("2 " + (0, qs[FC[27]])(ss));
        else if (XC(ss) < 10) {
          function Es(...ss) {
            for (KC(ss[FC[12]] = FC[0], ss[-FC[48]] = '>ABonTauNRW7@,6+Yc0!Q=ZishvIg"f}Mrm?bS9{^E2&]Pe#L3*;4p~8[:J.($O`1/%HKXk|UGw<CqDxldVFtyzj_)5', ss[FC[1]] = "" + (ss[FC[2]] || ""), ss[FC[4]] = ss[FC[1]].length, ss[FC[27]] = [], ss[FC[61]] = FC[2], ss[FC[22]] = FC[2], ss[FC[6]] = -FC[0]), ss[FC[62]] = FC[2]; ss[FC[62]] < ss[FC[4]]; ss[FC[62]]++)
              if (ss[FC[49]] = ss[-FC[48]].indexOf(ss[FC[1]][ss[FC[62]]]), ss[FC[49]] !== -FC[0])
                if (ss[FC[6]] < FC[2]) ss[FC[6]] = ss[FC[49]];
                else {
                  KC(ss[FC[6]] += ss[FC[49]] * FC[36], ss[FC[61]] |= ss[FC[6]] << ss[FC[22]], ss[FC[22]] += (ss[FC[6]] & FC[38]) > FC[39] ? FC[40] : FC[41]);
                  do {
                    KC(ss[FC[27]].push(ss[FC[61]] & FC[11]), ss[FC[61]] >>= FC[10], ss[FC[22]] -= FC[10])
                  } while (ss[FC[22]] > FC[6]);
                  ss[FC[6]] = -FC[0]
                } return ss[FC[6]] > -FC[0] && ss[FC[27]].push((ss[FC[61]] | ss[FC[6]] << ss[FC[22]]) & FC[11]), bC(ss[FC[27]])
          }

          function Ps(...ss) {
            return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = Es(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
          }

          function Os() {
            module.exports = async (ss = () => {
              throw new Error(Ps(146))
            }) => {
              const Cs = new Set(process.argv.slice(FC[13]));
              if (!Cs.has(function(...ss) {
                  return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = function(...ss) {
                    for (KC(ss[FC[12]] = FC[0], ss[FC[34]] = '4XanlOqWCPkAZMroDhGHtBdjfEViLYpImQsFNb0|!>;R:T8<cgK}w{JvSezU~)1,6%72#"u($`9+_]/?=x&3@.*[5^y', ss[FC[1]] = "" + (ss[FC[2]] || ""), ss[FC[4]] = ss[FC[1]].length, ss[FC[27]] = [], ss[FC[7]] = FC[2], ss[FC[64]] = FC[2], ss[FC[45]] = -FC[0]), ss[FC[33]] = FC[2]; ss[FC[33]] < ss[FC[4]]; ss[FC[33]]++)
                      if (ss[FC[65]] = ss[FC[34]].indexOf(ss[FC[1]][ss[FC[33]]]), ss[FC[65]] !== -FC[0])
                        if (ss[FC[45]] < FC[2]) ss[FC[45]] = ss[FC[65]];
                        else {
                          KC(ss[FC[45]] += ss[FC[65]] * FC[36], ss[FC[7]] |= ss[FC[45]] << ss[FC[64]], ss[FC[64]] += (ss[FC[45]] & FC[38]) > FC[39] ? FC[40] : FC[41]);
                          do {
                            KC(ss[FC[27]].push(ss[FC[7]] & FC[11]), ss[FC[7]] >>= FC[10], ss[FC[64]] -= FC[10])
                          } while (ss[FC[64]] > FC[6]);
                          ss[FC[45]] = -FC[0]
                        } return ss[FC[45]] > -FC[0] && ss[FC[27]].push((ss[FC[7]] | ss[FC[45]] << ss[FC[64]]) & FC[11]), bC(ss[FC[27]])
                  }(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
                }(147))) {
                if (Cs.size !== FC[0]) return FC[60];
                if (!Cs.has("-v")) return FC[60]
              }
              return await (async () => {
                function Cs(...ss) {
                  return ss[FC[12]] = FC[0], typeof AC[ss[FC[2]]] === FC[16] ? AC[ss[FC[2]]] = function(...ss) {
                    for (KC(ss[FC[12]] = FC[0], ss[FC[67]] = 'D7+YdSxWC>Fer)*Gk0H1`~bU@Vh{p?zE|XRwIJqO8tBL!_K2sv(f;u&<3^Aij$,"y=].9%4ZTgmoM5[al6QN/n:}Pc#', ss[FC[1]] = "" + (ss[FC[2]] || ""), ss[FC[66]] = ss[FC[1]].length, ss[FC[27]] = [], ss[-FC[68]] = FC[2], ss[FC[22]] = FC[2], ss[FC[6]] = -FC[0]), ss[FC[33]] = FC[2]; ss[FC[33]] < ss[FC[66]]; ss[FC[33]]++)
                      if (ss[FC[5]] = ss[FC[67]].indexOf(ss[FC[1]][ss[FC[33]]]), ss[FC[5]] !== -FC[0])
                        if (ss[FC[6]] < FC[2]) ss[FC[6]] = ss[FC[5]];
                        else {
                          KC(ss[FC[6]] += ss[FC[5]] * FC[36], ss[-FC[68]] |= ss[FC[6]] << ss[FC[22]], ss[FC[22]] += (ss[FC[6]] & FC[38]) > FC[39] ? FC[40] : FC[41]);
                          do {
                            KC(ss[FC[27]].push(ss[-FC[68]] & FC[11]), ss[-FC[68]] >>= FC[10], ss[FC[22]] -= FC[10])
                          } while (ss[FC[22]] > FC[6]);
                          ss[FC[6]] = -FC[0]
                        } return ss[FC[6]] > -FC[0] && ss[FC[27]].push((ss[-FC[68]] | ss[FC[6]] << ss[FC[22]]) & FC[11]), bC(ss[FC[27]])
                  }(SC[ss[FC[2]]]) : AC[ss[FC[2]]]
                }
                return void 0 === await ss() ? Cs(150) + "l)" : ""
              })(), !0
            }
          }
          Ps(FC[35]) + FC[63] in cC && Os(), (0, Ds[FC[4]])("3 ")
        } else wC()
      } else(0, Ds[FC[4]])("5 ")
    }, Ts.j.subscribe("customBindingsChanged", (() => {
      LC()
    }));
    let gC = !1,
      UC = !1;
    const yC = () => gC || UC && bs.b.isInGame(),
      WC = ss => {
        yC() && ss.preventDefault()
      };
    Ts.j.subscribe("displaymodeFullscreenChange", (ss => {
      iC()
    })), Ts.j.subscribe("pointerLockUpdate", (ss => {
      gC = ss, iC(), rC()
    })), Ts.j.subscribe("freeCursorUpdate", (ss => {
      UC = ss, iC(), rC()
    }));
    const iC = () => {
        window.removeEventListener("wheel", WC), cs.isIframed && !(0, Os.r)() && (gC || UC) && window.addEventListener("wheel", WC, {
          passive: !1
        })
      },
      rC = () => {
        window.removeEventListener("wheel", ZC), (gC || UC) && window.addEventListener("wheel", ZC, {
          passive: !1
        })
      },
      ZC = ss => {
        !0 === ss.ctrlKey && yC() && ss.preventDefault()
      };

    function QC(ss) {
      Ts.j.vx("QTEMouseState", {
        isDown: ss
      })
    }

    function JC(ss) {
      var Cs, ts, os, Es, Ps, Os, zs, hs;
      const ps = (0, as.e)();
      ps.zos = null !== (Cs = function(ss, Cs) {
        var ts, ks;
        if (!fC) return null;
        const os = ss.bloxd;
        pC ??= os.getMetaInfo("Board").rootId;
        const Es = null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.JCs) && void 0 !== ts ? ts : null;
        if (!Es || os.getMetaInfo(Es).rootId !== pC) return null;
        const Ps = null !== (ks = null === Cs || void 0 === Cs ? void 0 : Cs.position) && void 0 !== ks ? ks : null;
        if (os.playerCanChangePos(ss.RY, Ps[0], Ps[1], Ps[2])) return null;
        const Os = (ss, Cs, ts) => {
          const ks = os.blockDataOwner.getBlockData(ss, Cs, ts),
            Es = null === ks || void 0 === ks ? void 0 : ks.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return Ks.singleLineBoardActions.has(Es)
        };
        if (Os(Ps[0], Ps[1], Ps[2])) return null;
        let zs;
        ss.aos && (zs = [...ss.aos], ss.TCs(zs, zs));
        const hs = (zs ? ss.camera.Iss : 0) + os.getBlockReach(ss.RY);
        return ss.pickBlock(zs, ss.Fos, hs, ((Cs, ts, ks, Es) => 0 !== Cs && ("Board" !== os.getMetaInfo(Cs).rootName || os.playerCanChangePos(ss.RY, ts, ks, Es) || Os(ts, ks, Es))))
      }(ps, ps.zos)) && void 0 !== Cs ? Cs : ps.zos;
      const Ds = null !== (ts = null === (os = ps.zos) || void 0 === os ? void 0 : os.position) && void 0 !== ts ? ts : null,
        qs = null !== (Es = ps.Fos) && void 0 !== Es ? Es : ps.camera.ACs(),
        Hs = as.g.localPlayerPickActionHelper.getPickEntityResult(qs),
        Ms = null !== (Ps = ps.zos) && void 0 !== Ps && Ps.JCs ? (0, ys.e)(ps.zos.JCs) : "Air",
        ws = ss === fs.e.UpFirePrimary || ss === fs.e.UpFireSecondary,
        Xs = ws ? "onPlayerClickUp" : "onPlayerClick",
        As = ws ? ss === fs.e.UpFireSecondary : ss === fs.e.DownFireSecondary,
        Ss = !ws && (0, ks.getWasDoubleClick)();
      Ts.j.vx("mouseState", {
        Dx: ss,
        isDown: !ws
      }), (0, ks.sendColyMessage)(xs.uh, {
        Dx: ss,
        qx: Ss,
        pO: Ds,
        xO: Hs
      }, !0), (0, as.c)().client.triggerGameCallback(Xs, ps.RY, As, null !== (Os = null === Ds || void 0 === Ds ? void 0 : Ds[0]) && void 0 !== Os ? Os : null, null !== (zs = null === Ds || void 0 === Ds ? void 0 : Ds[1]) && void 0 !== zs ? zs : null, null !== (hs = null === Ds || void 0 === Ds ? void 0 : Ds[2]) && void 0 !== hs ? hs : null, Ms, Hs)
    }
    window.addEventListener("keydown", (ss => {
      ["ArrowUp", "ArrowDown"].includes(ss.key) && ss.preventDefault()
    })), document.addEventListener("keydown", (ss => {
      (0, gs.b)(ss, (() => {
        const ss = (0, as.e)();
        return (0, Ls.N)(ss) || !1 !== ss.mV.canCustomiseChar
      }))
    }))
  },
  42246: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => Ps
    });
    var ks = ts(41535);
    let os = !1;

    function Es() {
      return os
    }

    function Ps(ss) {
      os = ss, ss ? ks.d.setMultiplierType("emoteWheel", 0) : ks.d.removeMultiplier("emoteWheel")
    }
  },
  42259: (ss, Cs, ts) => {
    function ks(ss) {
      return Boolean(ss.mV.useInventory && ss.mV.useFullInventory && ss.jF.MEs(ss.RY))
    }
    ts.d(Cs, {
      e: () => ks
    })
  },
  42172: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      d: () => os
    });
    var ks = ts(40224);

    function os(ss, Cs) {
      return {
        replayedClipName: ss,
        replayedClipAgeSeconds: Cs
      }
    }

    function Es(ss, Cs, ts, os, Es) {
      const Ps = function(ss) {
          if ("object" !== typeof ss || null === ss) return null;
          const {
            replayedClipName: Cs,
            replayedClipAgeSeconds: ts
          } = ss;
          return "string" === typeof Cs && "number" === typeof ts ? {
            Es: Cs,
            Ps: ts
          } : null
        }(ts),
        Os = null === Ps ? ts : null,
        {
          Es: zs = null,
          Ps: hs = 0
        } = null !== Ps && void 0 !== Ps ? Ps : {};
      ss.animateEntity(Cs, ks.c.Custom, Os, os, Es, zs, hs)
    }
  },
  42252: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ps
    });
    var ks = ts(41482),
      os = ts(404),
      Es = ts(2808);

    function Ps() {
      var ss, Cs, ts, ks;
      const Ps = (0, Es.e)(),
        Os = null !== (ss = null === (Cs = Ps.jF.fEs(Ps.RY)) || void 0 === Cs ? void 0 : Cs.selectedItem) && void 0 !== ss ? ss : null,
        zs = Os ? (0, Es.c)().getItemStat(Ps.RY, Os.name, "attackCooldownMs") : null,
        hs = (0, os.Gd)(zs, null === Os || void 0 === Os || null === (ts = Os.attributes.customAttributes) || void 0 === ts || null === (ks = ts.enchantments) || void 0 === ks ? void 0 : ks["Attack Speed"]);
      return Math.max(56, Math.ceil((hs + 30) / 3))
    }
    class Os {
      constructor(ss, Cs) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [ss], this.dueMs = ss, this.intervalMs = Cs
      }
      spacedBy(ss, Cs) {
        if (ss === this.intervalMs) return this;
        const ts = this.tries[this.tries.length - 1],
          ks = new Os(ts, ss);
        return ks.dueMs = Math.max(ts, Cs - ss), ks
      }
      nextDueMs() {
        const ss = this.tries[this.tries.length - 1];
        return Math.max(ss + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(ss, Cs) {
        this.tries.push(ss), this.tries.length > 3 && this.tries.shift(), this.dueMs = Cs
      }
    }
    var zs = ts(42246),
      hs = ts(1528);
    class ps {
      constructor() {
        this.timer = null, this.tries = new Os(0, 0), this.check = () => {
          const ss = Date.now(),
            Cs = this.tries.spacedBy(Ps(), ss),
            ts = Cs.nextDueMs();
          if (ss < ts) this.schedule();
          else {
            if (Cs.noteTry(ss, ts), this.tries = Cs, (0, hs.w)() && !(0, zs.d)()) {
              var os, Os;
              (0, ks.h)();
              const ss = (0, Es.e)();
              null === (os = ss.jF.REs(ss.RY)) || void 0 === os || null === (Os = os.uF) || void 0 === Os || Os.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var ss;
        null === (ss = ps.running) || void 0 === ss || ss.stop(), ps.running = this, this.tries = new Os(Date.now(), Ps()), this.schedule()
      }
      static stopRunning() {
        var ss;
        null === (ss = ps.running) || void 0 === ss || ss.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, ps.running === this && (ps.running = null)
      }
      schedule() {
        const ss = Date.now(),
          Cs = this.tries.spacedBy(Ps(), ss).nextDueMs() - ss;
        this.timer = setTimeout(this.check, Math.min(Cs, 100))
      }
    }
    ps.running = null
  },
  42177: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => fs,
      g: () => ps,
      h: () => qs,
      j: () => Ds,
      k: () => Hs,
      n: () => xs
    });
    var ks = ts(42179),
      os = ts(40245),
      Es = ts(2785),
      Ps = ts(2354),
      Os = ts(14),
      zs = ts(2808);
    const hs = new ks.d;

    function ps() {
      return hs
    }

    function xs() {
      hs.clear()
    }

    function Ds() {
      for (const ss of hs.ids()) {
        const Cs = hs.getName(ss);
        void 0 !== Cs && Ps.c.delete(Cs)
      }
      xs(), Os.j.vx("playerRosterChanged", hs.ids())
    }

    function qs(ss, Cs) {
      var ts, ks;
      if (hs.has(ss)) return hs.getSetting(ss, Cs);
      const os = (0, zs.e)();
      return null === (ts = os.PM[os.RY]) || void 0 === ts || null === (ks = ts[ss]) || void 0 === ks ? void 0 : ks[Cs]
    }

    function fs(ss) {
      const {
        added: Cs,
        removed: ts,
        settingChanges: ks
      } = hs.apply(ss);
      for (const {
          playerId: os,
          name: Es
        }
        of ts) void 0 === Es || Ts(os) || Ps.c.delete(Es);
      for (const {
          playerId: Es,
          settings: Ps
        }
        of ks)
        if (Ts(Es)) Hs(Es, Ps);
        else
          for (const ss in Ps)(0, os.g)(Es, ss, Ps[ss]);
      (Cs.length > 0 || ts.length > 0) && Os.j.vx("playerRosterChanged", hs.ids())
    }

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hs.getSettings(ss);
      if (Cs) {
        (0, os.e)(ss);
        for (const ts in Cs)(0, os.c)(ss, ts, Cs[ts])
      }
    }

    function Ts(ss) {
      return ss === (0, zs.e)().bY || (0, zs.c)().client.hasEntity(ss)
    }(0, Es.onGameReset)(xs)
  },
  41177: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Vs,
      e: () => us,
      f: () => vs,
      g: () => ls,
      k: () => Gs
    });
    var ks = ts(40163),
      os = ts(41185),
      Es = ts(416),
      Ps = ts.n(Es),
      Os = ts(5329);
    const zs = new ks.pH,
      hs = new ks.pH,
      ps = new ks.pH,
      xs = new ks.pH,
      Ds = new ks.pH,
      qs = [0, 0, 0],
      fs = {
        x: 0,
        y: 0
      },
      Hs = new ks.pH(1, 0, 0),
      Ts = new ks.pH(0, 1, 0),
      Ms = ks.Matrix.Identity(),
      ws = new ks.Matrix,
      Xs = new ks.Matrix,
      As = new ks.pH,
      Ss = new os.c(0, 0, 0, 0);

    function us(ss, Cs) {
      var ts, os;
      const Es = ns(ss, Cs);
      if (Es) {
        const ss = Es.x,
          Cs = Es.y,
          ts = ss - 50,
          ks = Cs - 50;
        return Math.abs(ts) <= Os.e && Math.abs(ks) <= (0, Os.p)() ? {
          x: ss,
          y: Cs
        } : Fs(ts, ks)
      }
      ps.Bks(Cs[0], Cs[1], Cs[2]),
        function(ss) {
          const Cs = ss.CD.nPs(),
            ts = Cs ? ks.Matrix.FromArrayToRef(Cs.worldMatrix, 0, Xs) : ss.CD.JY().activeCamera.getWorldMatrix();
          ks.pH.TransformNormalToRef(Hs, ts, xs), xs.normalize(), ks.pH.TransformNormalToRef(Ts, ts, Ds), Ds.normalize()
        }(ss);
      const Ps = ks.pH.Dot(ps, xs);
      let zs = -ks.pH.Dot(ps, Ds);
      Math.abs(Ps) < .001 && Math.abs(zs) < .001 && (zs = -1);
      const hs = null !== (ts = null === (os = ss.CD.nPs()) || void 0 === os ? void 0 : os.projectionMatrix) && void 0 !== ts ? ts : ss.CD.JY().activeCamera.getProjectionMatrix().m;
      return Fs(Ps * hs[0], zs * hs[5])
    }

    function ns(ss, Cs) {
      const ts = ss.CD.JY(),
        os = ts.zH(),
        Es = os.getRenderWidth(),
        Ps = os.getRenderHeight();
      Ss.width = Es, Ss.height = Ps;
      const Os = ss.CD.nPs(),
        ps = Os ? As.Bks(Os.eye[0], Os.eye[1], Os.eye[2]) : ss.CD.camera.globalPosition;
      zs.Bks(ps.x + 10 * Cs[0], ps.y + 10 * Cs[1], ps.z + 10 * Cs[2]);
      const xs = Os ? ks.Matrix.FromArrayToRef(Os.viewProjectionMatrix, 0, ws) : ts.getTransformMatrix();
      return ks.pH.ProjectToRef(zs, Ms, xs, Ss, hs), hs.z < 0 || hs.z > 1 ? null : (fs.x = hs.x / Es * 100, fs.y = hs.y / Ps * 100, fs)
    }

    function vs(ss, Cs) {
      return us(ss, as(ss, Cs))
    }

    function ls(ss, Cs) {
      const ts = ns(ss, as(ss, Cs));
      return ts && {
        x: ts.x,
        y: ts.y
      }
    }

    function Vs(ss) {
      var Cs, ts;
      return 1 / (null !== (Cs = null === (ts = ss.CD.nPs()) || void 0 === ts ? void 0 : ts.projectionMatrix[0]) && void 0 !== Cs ? Cs : ss.CD.JY().activeCamera.getProjectionMatrix().m[0])
    }

    function Gs(ss, Cs, ts) {
      const ks = ss.CD.nPs(),
        os = ks ? ks.worldMatrix : ss.CD.JY().activeCamera.getWorldMatrix().m,
        Es = ss.Hq;
      for (let Ps = 0; Ps < 3; Ps++) Cs[Ps] = os[12 + Ps] + Es[Ps], ts[Ps] = os[8 + Ps];
      Ps().normalize(ts, ts)
    }

    function as(ss, Cs) {
      const ts = ss.Hq,
        ks = ss.CD.nPs(),
        os = ks ? As.Bks(ks.eye[0], ks.eye[1], ks.eye[2]) : ss.CD.camera.globalPosition;
      return qs[0] = Cs[0] - ts[0] - os.x, qs[1] = Cs[1] - ts[1] - os.y, qs[2] = Cs[2] - ts[2] - os.z, Ps().normalize(qs, qs), qs
    }

    function Fs(ss, Cs) {
      return (0, Os.i)(ss, Cs, Os.e, (0, Os.p)())
    }
  },
  42161: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds
    });
    var ks = ts(831),
      os = ts(416),
      Es = ts.n(os),
      Ps = ts(39378),
      Os = ts(39381),
      zs = ts(2808);
    const hs = ks.f.yM * ks.f.playerEyeToHeightRatio,
      ps = 250,
      xs = 1.1,
      Ds = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(ss, Cs) {
          this.entities.set(ss, Cs)
        }
        update(ss, Cs) {
          const ts = this.entities.get(ss);
          this.entities.set(ss, Cs);
          const ks = this.playing.get(ss);
          ks && (ts && ts.soundName === Cs.soundName ? (ks.sound.setRelativeVolume(Cs.volume), ks.sound.rate(Cs.rate), ks.sound.setPannerAttr({
            refDistance: Cs.refDistance
          })) : this.stopEntity(ss))
        }
        remove(ss) {
          this.stopEntity(ss), this.entities.delete(ss)
        }
        kD(ss) {
          this.msSinceLastScan += ss, this.msSinceLastScan < ps || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(ss) {
          const Cs = this.playing.get(ss);
          Cs && (Cs.sound.stop(), this.playing.delete(ss))
        }
        startEntity(ss, Cs, ts) {
          const ks = (0, Os.f)(Cs.soundName);
          if (!ks) return console.error(`AudioEntityManager: no sound found for "${Cs.soundName}", dropping audio entity ${ss}`), void this.remove(ss);
          const os = Ps.e.play(ks, Cs.volume, ts, Cs.maxHearDist, Cs.refDistance, !0);
          os.rate(Cs.rate), this.playing.set(ss, {
            sound: os,
            lastPos: Es().clone(ts)
          })
        }
        scan() {
          const ss = (0, zs.e)();
          if (!ss) return;
          const Cs = ss.jF.cV(ss.RY);
          if (Cs)
            for (const [ts, ks] of this.entities) {
              if (!ss.jF.Vos(ts, "position")) continue;
              const os = ss.jF.cV(ts),
                Ps = Es().sqrDist(Cs, os),
                Os = this.playing.get(ts);
              if (Os) {
                const ss = ks.maxHearDist * xs;
                Ps > ss * ss ? this.stopEntity(ts) : Es().equals(os, Os.lastPos) || (Os.sound.setPosition([os[0], os[1] + hs, os[2]]), Es().copy(Os.lastPos, os))
              } else Ps <= ks.maxHearDist * ks.maxHearDist && this.startEntity(ts, ks, os)
            }
        }
      }
  },
  39173: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(11156),
      os = ts(8403),
      Es = ts(39182);
    const Ps = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Os = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function zs(ss, Cs) {
      if (ss instanceof os.d) return {
        at: Ps[Cs],
        code: 0
      };
      const ts = (0, ks.i)(ss),
        zs = "number" === typeof ts ? ts : 0;
      return null !== (0, Es.c)(zs).name ? {
        at: "refused",
        code: zs
      } : {
        at: Os[Cs],
        code: zs
      }
    }
  },
  11156: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      f: () => zs,
      i: () => Ps,
      m: () => ps,
      o: () => xs,
      s: () => qs,
      v: () => Ds
    });
    var ks = ts(831),
      os = ts(6071);

    function Es(ss) {
      return Ps(ss) === ks.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ps(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Os = new Set([ks.b.failedConnectionArgs.code, ks.b.failedConnectionArgs2.code, ks.b.failedConnectionArgs4.code, ks.b.failedConnectionArgs5.code]);

    function zs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Os.has(ss.code)
    }
    let hs = 0;

    function ps() {
      return hs++, 1 === hs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xs(ss) {
      var Cs;
      return null !== (Cs = Object.keys(os.e).find((Cs => os.e[Cs] === ss))) && void 0 !== Cs ? Cs : null
    }

    function Ds(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const qs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42187: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ps
    });
    var ks = ts(380),
      os = ts(103),
      Es = ts(12),
      Ps = ts(1610),
      Os = ts(1619),
      zs = ts(1839),
      hs = ts(39560);

    function ps(ss) {
      let {
        Ss: Cs,
        vs: ts
      } = ss;
      const ps = null !== Cs && void 0 !== Cs ? Cs : (0, Os.b)().gameNameWithVariation;
      (0, ks.y)(ps) && ((0, hs.k)(), (0, Ps.$)((() => {
        console.log("Received matchmaking order from game server to game", Cs), (0, Es.g)("inGameReplay"), (0, zs.navigatePreserveSearch)((0, os.b)(ps, null !== ts && void 0 !== ts ? ts : void 0))
      }), "video_start"))
    }
  },
  42185: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ps,
      g: () => zs,
      i: () => hs,
      k: () => xs
    });
    var ks = ts(2347),
      os = ts(14),
      Es = ts(1636),
      Ps = ts(1469);
    const Os = new Map;

    function zs(ss, Cs) {
      os.j.vx("newUiRequest", {
        id: ss,
        clientParameters: Cs
      }, !0)
    }

    function hs(ss) {
      os.j.vx("removeUiRequest", ss, !0);
      const Cs = Os.get(ss);
      Cs && (Cs.tearDownNotification(), Os.delete(ss))
    }

    function ps() {
      os.j.vx("clearUiRequests");
      for (const ss of Os.values()) ss.tearDownNotification();
      Os.clear()
    }

    function xs(ss, Cs, ts, os) {
      const zs = "string" === typeof Cs ? {
          translationKey: Cs
        } : Cs,
        hs = Es.NotificationProvider.showPromptPopup({
          title: zs.translationKey,
          textOpts: {
            title: (0, Ps.f)(zs.params, ks.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: ts,
          unlockPointerKey: "uiRequestPopup"
        });
      Os.set(ss, hs), hs.getResult().then((Cs => {
        Os.delete(ss), "notificationTornDown" !== Cs && os(Cs)
      }))
    }
  },
  39182: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      c: () => zs,
      d: () => Ps,
      e: () => os
    });
    var ks = ts(831);

    function os(ss) {
      const Cs = ss.endsWith(ks.l);
      return {
        text: (Cs ? ss.slice(0, -ks.l.length) : ss) || null,
        dropsCache: Cs
      }
    }
    const Es = "Either your internet isn't working or this is a bug.";

    function Ps(ss, Cs) {
      const ts = zs(ss);
      return null !== ts.name && "" === ks.b[ts.name].text && null !== Cs ? Cs : ts.reason
    }
    const Os = "You were removed from the game.";

    function zs(ss) {
      var Cs;
      let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const os = null !== (Cs = Object.keys(ks.b).find((Cs => ks.b[Cs].code === ss))) && void 0 !== Cs ? Cs : null;
      if (null === os) return {
        code: ss,
        name: os,
        reason: null !== ts && void 0 !== ts ? ts : `${Es}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ps,
        canReconnect: zs = !1
      } = ks.b[os], hs = ss === ks.b.outdatedVersion.code || ss === ks.b.loadRecaptchaError.code;
      return {
        code: ss,
        name: os,
        reason: "" !== Ps ? Ps : null !== ts && void 0 !== ts ? ts : ss === ks.b.gameOrPluginKick.code ? Os : `Code: ${ss}`,
        canReconnect: zs,
        automaticallyReconnect: ss === ks.b.customGameUpdated.code || ss === ks.b.duplicateLobbyNameError.code,
        requiresRefresh: hs
      }
    }
  },
  42179: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const Cs = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const ks of ss.VC) {
          let ss = this.members.get(ks.aC);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(ks.aC, ss), Cs.added.push(ks.aC)), null !== ks.FC && (ss.name = ks.FC), null !== ks.BC || ks.bC.length > 0) {
            const ts = null === ks.BC ? {} : JSON.parse(ks.BC);
            Object.assign(ss.settings, ts);
            for (const Cs of ks.bC) delete ss.settings[Cs], ts[Cs] = void 0;
            Cs.settingChanges.push({
              playerId: ks.aC,
              settings: ts
            })
          }
        }
        for (const ks of ss.cC) {
          const ss = this.members.get(ks);
          var ts;
          if (ss) this.members.delete(ks), Cs.removed.push({
            playerId: ks,
            name: null !== (ts = ss.name) && void 0 !== ts ? ts : void 0
          })
        }
        return Cs
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var Cs, ts;
        return null !== (Cs = null === (ts = this.members.get(ss)) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : void 0
      }
      getSettings(ss) {
        var Cs;
        return null === (Cs = this.members.get(ss)) || void 0 === Cs ? void 0 : Cs.settings
      }
      getSetting(ss, Cs) {
        var ts;
        return null === (ts = this.members.get(ss)) || void 0 === ts ? void 0 : ts.settings[Cs]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  42200: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      c: () => os
    });
    const ks = ["description", "label"];

    function os(ss) {
      const Cs = ss.type;
      return {
        type: Cs,
        params: ss[Cs]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);