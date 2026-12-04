export const id = 189;
export const ids = [189];
export const modules = {
  42425: (ss, ds, xs) => {
    function fs(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  42362: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs
    });
    var fs = xs(19),
      Bs = xs(2396);

    function Gs(ss) {
      let {
        taskId: ds,
        progress: xs
      } = ss;
      const fs = Bs.c.get("_tasks");
      null !== fs && void 0 !== fs && fs[ds] && Bs.c.apply({
        _tasks: {
          ...fs,
          [ds]: {
            ...fs[ds],
            progress: xs
          }
        }
      })
    }
    fs.k.subscribe("clientTaskProgress", (ss => {
      Gs(ss)
    }))
  },
  42288: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Jd,
      d: () => xd,
      e: () => fd
    });
    var fs = xs(2793),
      Bs = xs(724),
      Gs = xs(856),
      Ys = xs(750),
      Xs = xs(31),
      rs = xs(2807),
      Es = xs(2912),
      qs = xs(2873),
      Ns = xs(439);
    const Ks = new WeakMap;
    class ws {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          BKs: !0
        };
        this.callbacks = ds, this.options = xs, this.TBs = void 0, this.sessionId = void 0, this.qW = [], this.GKs = !1, this.UK = !1, this.YKs = void 0, this.fW = 0, this.CXs = 0, this.XKs = (ss, ds) => {
          if (this.UK) return;
          const xs = Number(ss);
          this.GKs ? this.rKs(xs, ds) : this.qW.push({
            id: xs,
            payload: ds
          })
        }, this.dispose = () => {
          this.UK || (this.UK = !0, Ks.delete(this), this.qW.length = 0, this.YKs())
        }, this.TBs = ss, this.sessionId = ss.sessionId, Ks.set(this, []), this.YKs = this.EKs()
      }
      qKs(ss) {
        this.YKs(), this.TBs = ss, this.sessionId = ss.sessionId, this.fW = 0, this.CXs = 0, this.YKs = this.EKs()
      }
      get jW() {
        return this.CXs
      }
      EKs() {
        const ss = this.TBs.hL("*", this.XKs);
        return this.options.BKs && this.TBs.bR(this.dispose), ss
      }
      rKs(ss, ds) {
        try {
          (0, Es.Ac)(ss) && (ds = (0, Es.e)(ss, qs.qE.from(ds)));
          const xs = Ks.get(this)[ss];
          if ("function" !== typeof xs) {
            if (this.callbacks.NKs) return void this.callbacks.NKs(ss, ds);
            throw new Error(`No onMessage handler registered for message id ${ss}`)
          }
          xs(ds)
        } catch (xs) {
          this.callbacks.KKs(`Error in onMessage ${ss} with payload ${JSON.stringify(ds)}`, xs)
        } finally {
          this.fW++
        }
      }
      wKs() {
        for (const {
            id: ss,
            payload: ds
          }
          of this.qW) {
          if (this.UK) break;
          this.rKs(ss, ds)
        }
        this.qW.length = 0
      }
      vy() {
        return this.UK
      }
      LKs() {
        if (this.GKs || this.UK) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          hL: (ss, ds) => {
            if (this.GKs || this.UK) throw new Error("Trying to call onMessage after registration finished");
            this.hL(ss, ds)
          },
          finishRegistration: () => {
            if (this.UK) throw new Error("Cannot finish message registration after disposal");
            this.GKs = !0, this.wKs()
          }
        }
      }
      hL(ss, ds) {
        var xs, fs;
        null === (xs = (fs = this.callbacks).VKs) || void 0 === xs || xs.call(fs);
        const Bs = Ks.get(this);
        for (; ss > Bs.length;) Bs[Bs.length] = null;
        Bs[ss] = ds
      }
      send(ss, ds) {
        this.FKs(), (0, Ns.y)(ds) ? this.TBs.vW(ss, ds) : this.TBs.send(ss, ds)
      }
      FKs() {
        var ss, ds;
        (this.CXs++, 5 === Ls++) && (!1 !== (null === (ss = (ds = this.callbacks).VKs) || void 0 === ss ? void 0 : ss.call(ds)) && (Ls = 0))
      }
      DL() {
        this.dispose(), this.TBs.DL()
      }
      leave() {
        this.dispose(), this.TBs.leave()
      }
    }
    let Ls = 0;
    var Vs = xs(2814);
    class Fs extends ws {
      constructor(ss) {
        super(ss, {
          VKs: () => ((0, Xs.p)(!0) && (0, fs.bS)(), !Xs.o),
          KKs: (ss, ds) => {
            var xs;
            null === (xs = (0, rs.e)()) || void 0 === xs || xs.yw(ss, ds)
          }
        }, {
          BKs: !1
        }), (0, Vs.c)(ss)
      }
      wW(ss, ds) {
        return !!(0, Vs.g)((0, Vs.b)(), this.TBs, ss, ds) && (this.FKs(), !0)
      }
      qKs(ss) {
        this.iKs(), super.qKs(ss), (0, Vs.c)(ss)
      }
      DL() {
        super.DL(), this.iKs()
      }
      iKs() {
        this.TBs.lF.OE.nD = void 0
      }
    }
    var is = xs(19),
      Os = xs(2396),
      ps = xs(2102),
      us = xs(39636),
      gs = xs(42297),
      es = xs(41282),
      Rs = xs(41050),
      Ss = xs(744),
      bs = xs(41665);

    function Ws(ss, ds, xs) {
      const fs = function(ss) {
          const ds = new Int32Array(ss.length * bs.g);
          return ss.forEach(((ss, xs) => {
            const fs = xs * bs.g;
            if (4 === ss.length) {
              const [xs, Bs, Gs, Ys] = ss;
              ds.set([xs, Bs, Gs, xs, Bs, Gs, Ys], fs)
            } else {
              const [xs, Bs, Gs, Ys, Xs, rs, Es] = ss;
              ds.set([xs, Gs, Xs, Bs, Ys, rs, Es], fs)
            }
          })), ds
        }(xs),
        Bs = (ds, xs, fs, Bs) => {
          ss.setBlockNoMulti(ds, xs, fs, Bs, !0)
        };
      ss.client.gameRecorder.isCapturing() ? (0, bs.Bb)(fs, (0, bs.yb)(fs), Bs) : ss.lq.mE.bZ(fs, {
        mss: Bs,
        isHookId: ds => ss.blockChangeHasHooks(ds),
        watched: () => function(ss, ds, xs) {
          const fs = [],
            Bs = (ss, ds, xs) => {
              fs.push(ss, ds, xs)
            },
            Gs = new Set;
          for (let Ys = 0; Ys < xs.length; Ys += bs.g)
            for (let ds = (0, Ss.ab)(xs[Ys]); ds <= (0, Ss.ab)(xs[Ys + 3]); ds++)
              for (let fs = (0, Ss.ab)(xs[Ys + 1]); fs <= (0, Ss.ab)(xs[Ys + 4]); fs++)
                for (let Xs = (0, Ss.ab)(xs[Ys + 2]); Xs <= (0, Ss.ab)(xs[Ys + 5]); Xs++) {
                  const xs = `${ds}|${fs}|${Xs}`;
                  Gs.has(xs) || (Gs.add(xs), ss.blockDataOwner.forEachDataCell(ds, fs, Xs, Bs))
                }
          return ds.forEachCell(Bs), Int32Array.from(fs)
        }(ss, ds, fs)
      }), ss.lq.Afs()
    }

    function cs(ss) {
      ss.gBs = new Set, ss.SBs = new Set, ss.eBs = new Set, ss.bBs = new Set, ss.RBs = [], ss.WBs = [], ss.Wss = new Set, ss.sB = [], ss.Hss = []
    }
    class Hs {
      constructor(ss) {
        this.lq = ss
      }
      register(ss) {
        const ds = this.lq,
          xs = (0, rs.d)();
        ss.hL(Es.Y, (ss => {
          ds.mE.gBs.add(ss), ds.mE.SBs.delete(ss)
        })), ss.hL(Es.eb, (ss => {
          ds.mE.SBs.add(ss), ds.mE.gBs.delete(ss)
        })), ss.hL(Es.te, (ss => {
          ds.mE.SBs.delete(ss), ds.mE.gBs.delete(ss)
        })), ss.hL(Es.db, (ss => {
          ds.mE.eBs.add(ss), ds.mE.bBs.delete(ss)
        })), ss.hL(Es.jb, (ss => {
          ds.mE.bBs.add(ss), ds.mE.eBs.delete(ss)
        })), ss.hL(Es.ye, (ss => {
          ds.mE.bBs.delete(ss), ds.mE.eBs.delete(ss)
        })), ss.hL(Es.$, (ss => {
          (0, Ns.cb)(ss, ds.mE.WBs), (0, Ns.cb)(ss, ds.mE.RBs), ds.mE.RBs.push(ss)
        })), ss.hL(Es.hb, (ss => {
          (0, Ns.cb)(ss, ds.mE.RBs), (0, Ns.cb)(ss, ds.mE.WBs), ds.mE.WBs.push(ss)
        })), ss.hL(Es.ve, (ss => {
          (0, Ns.cb)(ss, ds.mE.RBs), (0, Ns.cb)(ss, ds.mE.WBs)
        })), ss.hL(Es.Qf, (ss => {
          let {
            rf: xs,
            Ef: fs
          } = ss;
          fs ? ds.mE.Wss.delete(xs) : ds.mE.Wss.add(xs)
        })), ss.hL(Es.Of, (ss => {
          let {
            sB: fs,
            jB: Bs
          } = ss;
          xs.updateWalkThroughRect(ds.I5, fs, Bs)
        })), (0, fs.onGameResetOnce)((() => {
          cs(ds.mE)
        })), ss.hL(Es.vc, (ss => {
          es.c.applyServerUpdate(ss)
        })), ss.hL(Es.pb, (ss => {
          xs.applyServerBlocks((() => {
            ! function(ss, ds) {
              for (const {
                  nJ: xs,
                  MJ: fs
                }
                of ds) {
                const ds = Rs.b[fs];
                if (ds) {
                  const {
                    compX: fs,
                    compY: Bs,
                    compZ: Gs,
                    mainMultiblock: Ys
                  } = ds;
                  ss.jV(xs[0] - fs, xs[1] - Bs, xs[2] - Gs, Ys)
                }
              }
              for (const {
                  nJ: xs,
                  MJ: fs,
                  tJ: Bs
                }
                of ds) ss.setBlockNoMulti(xs[0], xs[1], xs[2], fs, !0), ss.blockDataOwner.setBlockData(xs[0], xs[1], xs[2], null === Bs ? void 0 : JSON.parse(Bs)), ss.blockAdded(xs[0], xs[1], xs[2], fs)
            }(xs, ss)
          })), is.k.EE("changeBlockFail", ss), is.k.EE("blockChangeRefused"), xs.client.triggerGameCallback("onChangeBlockFail", ss), is.k.EE("EditBoard", {
            pos: null
          }), is.k.EE("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const Bs = ss => {
          xs.applyServerBlocks((() => {
            Ws(xs, es.c, ss)
          }))
        };
        ss.hL(Es.Ub, Bs), ss.hL(Es.mc, Bs), ss.hL(Es.Kf, (ss => {
          let {
            vd: ds,
            Ud: fs
          } = ss;
          if (xs.Yjs(ds[0], ds[1], ds[2])) {
            const ss = (0, rs.d)().kF(ds[0], ds[1], ds[2]);
            (0, rs.d)().updateMailboxContents(ds[0], ds[1], ds[2], ss, fs)
          }
        })), ss.hL(Es.Qe, (ss => {
          let {
            pos: ds,
            data: fs
          } = ss;
          xs.blockDataOwner.setBlockData(ds[0], ds[1], ds[2], fs), xs.blockAdded(ds[0], ds[1], ds[2], xs.kF(ds[0], ds[1], ds[2]))
        }))
      }
    }
    var vs = xs(40334),
      Us = xs(39501),
      Ts = xs(41315),
      ys = xs(41164),
      Zs = xs(41334);
    class Cs {
      constructor(ss, ds) {
        this.lq = ss, this.setUpQueuedEntity = ds
      }
      register(ss) {
        const ds = this.lq,
          xs = (0, rs.d)();
        ss.hL(Es.X, (ss => {
          let {
            kj: ds,
            Pj: xs
          } = ss;
          this.setUpQueuedEntity(ds), ds = (0, Us.c)(ds), (0, rs.d)().client.gameRecorder.recordBulletShot(ds, xs), is.k.EE(`bulletShot|${ds}`, {
            bulletDirections: xs
          })
        })), ss.hL(Es.xc, (ss => {
          let {
            Vf: ds,
            Ff: xs
          } = ss;
          is.k.EE("damagedByOtherPlayer", {
            Vf: ds,
            direction: xs
          }, !0)
        })), ss.hL(Es.Pd, (ss => {
          is.k.EE("playerKilled", ss, !0), (0, Us.k)(ss.killerEId) && !(0, Us.k)(ss.deadEId) && is.k.EE("sessionReplayPlayerKill", {
            killstreak: ss.killstreak
          }), (0, rs.d)().client.gameRecorder.recordPlayerKilled(ss.deadEId, ss.killerEId, ss.withItem, ss.killstreak)
        })), ss.hL(Es.ac, (ss => {
          is.k.EE("customKillfeed", ss, !0), (0, rs.d)().client.gameRecorder.recordCustomKillfeed(ss.killer, ss.victim, ss.withItem)
        })), ss.hL(Es._d, (ss => {
          let {
            Ij: xs,
            Qj: fs
          } = ss;
          this.setUpQueuedEntity(xs);
          const Bs = ds.uH.dBs(xs);
          null !== Bs && void 0 !== Bs && Bs.isGun() && Bs.reload(Date.now(), fs)
        })), ss.hL(Es.Je, (ss => {
          let {
            ss: xs,
            ds: fs
          } = ss;
          const Bs = fs ? (0, Zs.g)(ds, fs) : void 0;
          is.k.EE("sendHitmarker", {
            ss: xs,
            screenPos: Bs
          }, !0)
        })), ss.hL(Es.Zc, (ss => {
          let {
            TJ: fs,
            yJ: Bs,
            CJ: Gs,
            AJ: Ys,
            zJ: Xs,
            aJ: rs,
            lJ: Es
          } = ss;
          this.setUpQueuedEntity(fs), fs = (0, Us.c)(fs);
          const qs = ds.uH.nJs(fs);
          if (qs && (qs.lastHurtTime = performance.now()), (0, Ts.playRigHurt)(ds, fs, rs), is.k.EE("lifeformHurt", {
              eId: fs,
              lJ: Es
            }), Bs) {
            const ss = (0, Zs.g)(ds, Bs.ds);
            is.k.EE("yourAttackHit", {
              ss: Ys,
              screenPos: ss,
              hitSelf: fs === ds.I5
            })
          }
          fs === ds.I5 && (xs.shakePlayerCamera(fs, Xs / 40, 200), is.k.EE("closeShopOnDamaged", null), is.k.EE("damagedByOtherPlayer", {
            Vf: null,
            direction: rs,
            zJ: Xs
          }, !0));
          const Ns = ds.uH.JR(fs);
          if (Ns && (Gs || Ys)) {
            const ss = [Ns[0], Ns[1] + 1, Ns[2]];
            Gs && (0, ys.o)(ds, ys.C, ss, 15), Ys && (0, ys.o)(ds, ys.u, ss, 10)
          }
        })), ss.hL(Es.Yc, (ss => {
          let {
            jx: xs,
            xx: fs,
            Jx: Bs
          } = ss;
          (0, vs.c)(ds).setHealthFrac((0, Us.c)(xs), Bs), is.k.EE("lifeformHealthChanged", {
            eId: (0, Us.c)(xs),
            xx: fs,
            Jx: Bs
          })
        })), ss.hL(Es.U, (ss => {
          let {
            kJ: xs,
            PJ: fs
          } = ss;
          (0, rs.d)().playerAttacked(ds.I5, xs, fs)
        })), ss.hL(Es.vb, (() => {
          const ss = ds.uH.dBs(ds.I5);
          null !== ss && void 0 !== ss && ss.isChargeable() && ss.finishCharging(!1, Date.now())
        })), ss.hL(Es.hc, (ss => {
          let {
            Kj: ds,
            wj: xs,
            Lj: fs,
            Vj: Bs,
            Fj: Gs,
            ij: Ys
          } = ss;
          ds = (0, Us.c)(ds), (0, rs.d)().client.updateEffect(ds, xs, {
            displayName: fs,
            icon: Bs,
            duration: Gs,
            level: Ys
          })
        })), ss.hL(Es.ce, (ss => {
          let {
            Kj: ds,
            wj: xs
          } = ss;
          ds = (0, Us.c)(ds), (0, rs.d)().client.removeEffect(ds, xs)
        })), ss.hL(Es.Ef, (ss => {
          is.k.EE("ttbEffectMultiplier", ss)
        }))
      }
    }
    var As = xs(42325),
      zs = xs(40330),
      as = xs(3393),
      ls = xs(41338),
      os = xs(39486),
      ms = xs(39488),
      Is = xs(40248),
      Qs = xs(40354),
      ks = xs(41340),
      Ps = xs(42333);
    class ns {
      constructor(ss, ds) {
        this.lq = ss, this.setUpQueuedEntity = ds
      }
      register(ss) {
        const ds = this.lq,
          xs = (0, rs.d)();
        ss.hL(Es.ld, (ss => {
          let {
            eId: xs,
            settings: fs
          } = ss;
          (0, Qs.g)(xs);
          for (const ds in fs)(0, Qs.c)(xs, ds, fs[ds]);
          if ("canSee" in fs && ds.uH.tfs(xs, "hidingMeshManager")) {
            const ss = ds.uH.getState(xs, "hidingMeshManager");
            ss.canSee = (0, ks.e)("canSee", fs.canSee), ss._forceUpdate = !0
          }
        })), ss.hL(Es.L, (ss => {
          let {
            wJ: xs,
            LJ: fs,
            animationScript: Bs,
            VJ: Gs,
            FJ: Ys,
            iJ: Xs,
            OJ: Es
          } = ss;
          xs = (0, Us.c)(xs);
          const qs = null === Bs && null !== Xs ? (0, As.e)(Xs, Es) : Bs;
          (0, rs.d)().client.gameRecorder.recordAnimateEntity(xs, fs, qs, Gs, Ys), (0, vs.c)(ds).animations.animateEntity(xs, fs, Bs, Gs, Ys, Xs, Es), null !== Bs || xs === ds.I5 && fs === zs.f.Emote && (0, rs.d)().client.cameraController.endTemporaryThirdPerson()
        })), ss.hL(Es.He, (ss => {
          (0, Ps.b)(ss)
        })), ss.hL(Es.Nd, (ss => {
          for (const ds of ss)(0, ls.x)(ds);
          is.k.EE("playerCosmeticsUpdated", ss, !0)
        })), ss.hL(Es.R, (ss => {
          for (const xs of ss)(0, Is.d)(ds, xs)
        })), ss.hL(Es.nd, (ss => {
          (0, ys.s)(ds, (0, Ns.n)(ss))
        })), ss.hL(Es.qd, (ss => {
          as.i[ss.QJ] ? (0, ys.s)(ds, {
            ...as.i[ss.QJ],
            pos1: ss.pos1,
            pos2: ss.pos2
          }) : console.error(`Unknown preset id: ${ss.QJ}`)
        })), ss.hL(Es.Kd, (ss => {
          var ds, xs;
          let {
            Ws: fs,
            cs: Bs,
            Hs: Gs,
            vs: Ys
          } = ss, {
            Ts: Xs,
            ys: Es
          } = null !== Ys && void 0 !== Ys ? Ys : {};
          const {
            Us: qs
          } = null !== Ys && void 0 !== Ys ? Ys : {};
          Xs = null !== (ds = Xs) && void 0 !== ds ? ds : void 0, Es = null !== (xs = Es) && void 0 !== xs ? xs : void 0, "string" === typeof qs && this.setUpQueuedEntity(qs), (0, rs.d)().client.gameRecorder.recordPlaySound(fs, Bs, Gs, Ys), os.b.play((0, ms.e)(fs), Bs, qs, Xs, Es).rate(Gs)
        })), ss.hL(Es.Mf, (ss => {
          for (const ds in ss) {
            const fs = ss[ds];
            for (const ss in fs) xs.client.meshCreator.handleParticleSystemUpdate(ds, ss, fs[ss])
          }
        }))
      }
    }
    var Ms = xs(41027),
      ts = xs(40981);
    class hs {
      constructor(ss) {
        this.lq = ss
      }
      register(ss) {
        const ds = this.lq,
          xs = (0, rs.d)();

        function fs() {
          return ds.uH.TJs(ds.I5)
        }
        ss.hL(Es.Jc, (ss => {
          let {
            Xs: xs,
            rs: fs,
            Es: Bs,
            qs: Gs,
            Ns: Ys,
            Ks: Xs,
            ws: rs,
            Ls: Es,
            Vs: qs
          } = ss;
          if (!ds.uH.tfs(xs, "itemState")) return void(0, Ms.l)(ds, xs, [Ys, Xs, rs], fs, {
            amount: Bs,
            attributes: JSON.parse(Gs),
            Ls: Es,
            size: qs
          });
          const Ns = ds.uH.getState(xs, "itemState");
          Ns.amount = Bs, Ns.Ls = Es, Ns.creationTime = Date.now(), (0, ts.setServerPosition)(ds.uH.getState(xs, "smoothToServerPos"), Ys, Xs, rs)
        })), ss.hL(Es.mb, (ss => {
          (0, vs.c)(ds).setCantPickUp(ss, !0), ds.uH.tfs(ss, "itemState") && (ds.uH.getState(ss, "itemState").Ls = !0)
        })), ss.hL(Es.re, (ss => {
          (0, vs.c)(ds).setCantPickUp(ss, !1), ds.uH.tfs(ss, "itemState") && (ds.uH.getState(ss, "itemState").Ls = !1)
        })), ss.hL(Es.Hd, (ss => {
          let {
            pickUpItems: ds,
            pickUpAckSeq: xs
          } = ss;
          for (const {
              name: Bs,
              amount: Gs,
              attributes: Ys
            }
            of ds) fs().pickUpItem({
            name: Bs,
            amount: Gs,
            typeObj: Ms.w[Bs],
            attributes: Ys
          });
          (0, rs.d)().client.inventoryPrediction.serverChangeApplied(xs)
        })), ss.hL(Es.af, (ss => {
          let {
            index: xs,
            name: fs,
            amount: Bs,
            attributes: Gs,
            setSlotAckSeq: Ys
          } = ss;
          const Xs = ds.uH.yJs(ds.I5);
          (xs < Xs.playerInventory.numSlots || Xs.pd || Xs.inCreative) && Xs.setItemSlot(xs, fs, Bs, Gs), (0, rs.d)().client.inventoryPrediction.serverChangeApplied(Ys)
        })), ss.hL(Es.Ic, (ss => {
          (0, rs.d)().client.inventoryPrediction.acknowledge(ss)
        })), ss.hL(Es.H, (ss => {
          let {
            xs: ds,
            Bs: xs,
            Gs: fs,
            Ys: Bs
          } = ss;
          (0, rs.d)().client.itemDropPrediction.onActionItemDrops(ds, xs, fs, Bs)
        })), ss.hL(Es.Nb, (ss => {
          fs().clearInventory(), (0, rs.d)().client.inventoryPrediction.serverChangeApplied(ss)
        })), ss.hL(Es.cf, (ss => {
          is.k.EE("setSelectedInventorySlotI", ss, !0)
        })), ss.hL(Es.Eb, (ss => {
          let {
            Of: xs,
            pf: fs,
            uf: Bs,
            gf: Gs,
            ef: Ys,
            Rf: Xs,
            Sf: Es,
            bf: qs
          } = ss;
          const Ns = ds.uH.yJs(ds.I5);
          if (Xs) {
            const {
              Od: ss,
              Sd: ds
            } = qs;
            return (0, rs.d)().client.inventoryPrediction.Jfs(ds, (() => {
              Ns.chestRefreshed(fs, Bs, Gs, Es, ss)
            })) && is.k.EE("chestToggleFromServer", !1, !0), void is.k.EE("chestRefreshedFromServer")
          }(xs || Ns.pd) && (xs ? (Ns.chestOpened(fs, Bs, Gs, Ys, Es), null !== Ys && (0, rs.d)().client.ironChestPasskeyCache.onChestOpened(Gs, Ys)) : Ns.chestClosed(), is.k.EE("chestToggleFromServer", xs, !0))
        })), ss.hL(Es.dc, (ss => {
          let {
            craftingRecipeItemName: fs,
            recipesForItem: Bs
          } = ss;
          fs ? xs.craftingManager.editRecipesForPlayer(ds.I5, fs, Bs) : xs.craftingManager.resetAllPlayerRecipes(ds.I5), is.k.EE("craftingRecipesEdited", {
            itemName: fs,
            recipesForItem: Bs
          })
        })), ss.hL(Es.ge, (ss => {
          let {
            bd: ds,
            Wd: xs,
            Hd: Bs
          } = ss;
          fs().removeItemName(ds, xs), (0, rs.d)().client.inventoryPrediction.serverChangeApplied(Bs)
        })), ss.hL(Es.ee, (ss => {
          let {
            Zs: fs
          } = ss;
          xs.craftingManager.removeRecipes(ds.I5, fs), is.k.EE("craftingRecipesEdited", {
            itemName: fs,
            recipesForItem: []
          })
        }))
      }
    }
    var Ds = xs(8215),
      sj = xs(40828),
      jj = xs(467),
      dj = xs.n(jj),
      xj = xs(5932),
      fj = xs(40909),
      Jj = xs(41504),
      Bj = xs(40821);
    class Gj {
      constructor(ss, ds) {
        this.lq = ss, this.setUpQueuedEntity = ds
      }
      register(ss) {
        const ds = this.lq,
          xs = (0, rs.d)();
        ss.hL(Es.wf, (ss => {
          let {
            qf: xs,
            Nf: Bs,
            Kf: Gs,
            wf: Ys
          } = ss;
          const Xs = [Bs, Gs, Ys];
          ds.uH.setPosition(ds.I5, Xs), (0, fs.sendColyMessage)(Es.lh, {
            UY: xs,
            TY: xj.e
          }), is.k.EE("localPlayerTeleported", {
            pos: Xs,
            isCorrection: !1
          })
        })), ss.hL(Es.Cd, (ss => {
          let {
            JB: ds,
            BB: xs,
            GB: fs,
            YB: Bs
          } = ss;
          this.setUpQueuedEntity(ds);
          const Gs = [xs, fs, Bs];
          is.k.EE(`otherPlayerTeleported|${ds}`, {
            pos: Gs
          })
        })), ss.hL(Es.Qd, (ss => {
          let {
            Dj: xs,
            sd: Bs,
            jd: Gs,
            dd: Ys,
            xd: Xs,
            fd: rs,
            Jd: qs,
            Gd: Ns,
            Bd: Ks,
            rd: ws
          } = ss;
          const Ls = [Bs, Gs, Ys];
          ds.uH.setPosition(ds.I5, Ls);
          const Vs = ds.uH.qJs(ds.I5),
            Fs = ds.uH.Uss(ds.I5);
          dj().set(Fs.Fss, 0, 0, 0), dj().set(Fs.Oss, 0, 0, 0), dj().set(Fs.RL, Xs, rs, qs), Fs.pss(), Vs._flying = null !== ws, ws ? (Vs.flyAccel.Ed = ws.Ed, Vs.flyAccel.qd = ws.qd) : Vs.flyAccel.reset(), Ns && Vs.movementType === Ds.l.GLIDING && (Vs.Yd = Ns.Yd, dj().copy(Vs.Xd, Ns.Xd)), (0, fs.sendColyMessage)(Es.lh, {
            UY: xs,
            TY: xj.e
          }), is.k.EE("localPlayerTeleported", {
            pos: Ls,
            isCorrection: !0
          })
        })), ss.hL(Es.gf, (ss => {
          let {
            vehicleEId: ds,
            overrides: xs
          } = ss;
          (0, rs.d)().applyRiddenVehicleSettingOverrides(ds, xs)
        })), ss.hL(Es.Nf, (ss => {
          let {
            oJ: xs,
            mJ: fs,
            IJ: Bs
          } = ss;
          const Gs = ds.uH.qJs(ds.I5).physicsState.type === Ds.p.SLEEPING && xs === Ds.p.DEFAULT;
          (0, rs.d)().updatePositionAndPhysics(ds.I5, {
            type: xs,
            tier: fs
          }, !0, Bs), Gs && (0, rs.d)().updateHeldVehicleStatus()
        })), ss.hL(Es.sb, (ss => {
          let {
            qj: xs,
            Nj: fs
          } = ss;
          ds.uH.vJs(ds.I5).setPose(xs, fs)
        })), ss.hL(Es.Se, (ss => {
          const {
            LE: xs,
            EBs: fs
          } = (0, sj.e)([ss[0], ss[1], ss[2]]);
          Bj.b.setLookDirection(ds, xs, fs), (0, fj.u)(xs, fs);
          const Bs = ds.uH.vJs(ds.I5);
          Bs && (Bs.heading = xs)
        })), ss.hL(Es.We, (ss => {
          xs.client.cameraController.setCameraZoom(ss)
        })), ss.hL(Es.lf, (ss => {
          let {
            hJ: fs,
            DJ: Bs
          } = ss;
          xs.shakePlayerCamera(ds.I5, fs, Bs)
        })), ss.hL(Es.Mc, (ss => {
          ds.uH.vJs(ds.I5).jumpMultiplier.setMultiplierType("jumpEffectAmount", ss)
        })), (0, fs.onGameResetOnce)((() => {
          ds.uH.vJs(ds.I5).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), ss.hL(Es.P, (ss => {
          ds.uH.Uss(ds.I5).applyImpulse(ss)
        })), ss.hL(Es.kf, (ss => {
          const xs = ds.uH.Uss(ds.I5);
          dj().set(xs.Fss, 0, 0, 0), dj().set(xs.Oss, 0, 0, 0), dj().copy(xs.RL, ss), xs.pss()
        })), (0, fs.onGameResetOnce)((() => {
          (0, Jj.setFloatingYValue)(ds.uH.getState(ds.I5, "physics"), ds.uH.gjs(ds.I5), null)
        })), ss.hL(Es.lc, (ss => {
          let {
            Nd: xs,
            Kd: fs,
            wd: Bs
          } = ss;
          const Gs = (0, Us.c)(xs);
          if (Gs === ds.I5) {
            const ss = ds.uH.gjs(ds.I5).position;
            Bs ??= Math.floor(ss[1]) - 1, (0, Jj.setFloatingYValue)(ds.uH.getState(ds.I5, "physics"), ds.uH.gjs(ds.I5), fs ? Bs : null)
          }(0, vs.c)(ds).setFloating(Gs, fs, Bs);
          const Ys = ds.uH.getState(Gs, "floating");
          Ys && (Ys.isFloating = fs, Ys.wd = fs ? Bs : null)
        }))
      }
    }

    function Yj(ss, ds, xs, fs, Bs) {
      let Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ss.uH.UJs(ss.I5)) return console.log("Got resync inven but don't have inven component"), void ds.acknowledge(fs);
      Gs && console.error("Had to sync inven"), ds.Jfs(fs, Bs) && xs.EE("chestToggleFromServer", !1, !0), xs.EE("syncedInvenFromServer")
    }
    var Xj = xs(42347),
      rj = xs(10980),
      Ej = xs(42351),
      qj = xs(2400);
    var Nj = xs(5911);

    function Kj(ss) {
      const ds = ss.mE;
      let xs = 0,
        Bs = -1,
        Ys = -1 / 0,
        Xs = null,
        rs = !0;
      const qs = () => {
        if (++xs % 10 !== 0) return;
        const qs = (0, fs.getLastReceivedPacketId)();
        if (qs <= Bs) return;
        const [Ns, Ks, ws] = ss.uH.JR(ss.I5), Ls = ! function(ss) {
          var ds;
          let xs = null === (ds = ss.uH.wBs(ss.I5)) || void 0 === ds ? void 0 : ds.SK;
          if (void 0 === xs) return !1;
          const fs = new Set;
          for (; void 0 !== xs && !fs.has(xs);) {
            var Bs;
            fs.add(xs);
            const ds = ss.uH.getState(xs, "smoothToServerPos"),
              Gs = Array.isArray(ds) ? null : null === ds || void 0 === ds ? void 0 : ds.serverPosition;
            if (Gs) {
              const ds = ss.uH.JR(xs);
              if (Math.abs(ds[0] - Gs[0]) > 10 || Math.abs(ds[1] - Gs[1]) > 10 || Math.abs(ds[2] - Gs[2]) > 10) return !0
            }
            xs = null === (Bs = ss.uH.wBs(xs)) || void 0 === Bs ? void 0 : Bs.SK
          }
          return !1
        }(ss) && function(ss, ds, xs, fs) {
          const Bs = Gs.e.SE;
          for (let Gs = 0; Gs < ss.length; Gs++) {
            const Ys = ss[Gs];
            if (!(0, Nj.g)(ds, xs, fs, Ys[0] * Bs, Ys[1] * Bs, Ys[2] * Bs)) return !1
          }
          return !0
        }(ds.rL.VE, Ns, Ks, ws), Vs = null === Xs || Math.abs(Ns - Xs[0]) > 8 || Math.abs(Ks - Xs[1]) > 8 || Math.abs(ws - Xs[2]) > 8, Fs = !rs || Vs || performance.now() - Ys >= 1e4;
        rs = Ls, Ls && Fs && (Bs = qs, Ys = performance.now(), Xs = [Ns, Ks, ws], (0, fs.sendColyMessage)(Es.Sg, {
          CX: qs
        }))
      };
      return ss.on("zE", qs), () => {
        ss.off("zE", qs)
      }
    }
    var wj = xs(42354),
      Lj = xs(1852),
      Vj = xs(4470),
      Fj = xs(2209),
      ij = xs(4644),
      Oj = xs(6583);
    class pj {
      constructor(ss, ds, xs) {
        this.lq = ss, this.gameNameWithVariation = ds, this.connectionResume = xs, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        Oj.d.reset(), (0, Xj.b)()
      }
      startChunkReports() {
        const ss = function(ss) {
            let ds = null,
              xs = -1 / 0,
              Bs = null;
            const Gs = () => {
                Bs = null;
                const Gs = Math.ceil(ss.Wk[0]),
                  Ys = Math.ceil(ss.Wk[1]);
                ds && ds[0] === Gs && ds[1] === Ys || (ds = [Gs, Ys], xs = performance.now(), (0, fs.sendColyMessage)(Es.Og, {
                  WX: Gs,
                  cX: Ys
                }))
              },
              Ys = () => {
                null === Bs && (Bs = setTimeout(Gs, Math.max(0, xs + 250 - performance.now())))
              };
            return Gs(), ss.on("addRemoveDistanceChanged", Ys), () => {
              ss.off("addRemoveDistanceChanged", Ys), null !== Bs && (clearTimeout(Bs), Bs = null)
            }
          }(this.lq.mE),
          ds = Kj(this.lq);
        this.stopChunkReports = () => {
          ss(), ds()
        }
      }
      restartChunkStreaming() {
        (0, fj.m)(this.lq, (0, rs.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - wj.d)), this.startChunkReports()
      }
      register(ss) {
        const ds = this.lq,
          xs = (0, rs.d)();
        ss.hL(Es.hd, (ss => {
          Os.c.applyNewClientOptions(ss)
        })), ss.hL(Es.Jd, (ss => {
          Vj.e.onReceiveColyseusPing(ss)
        })), ss.hL(Es.Xe, (ss => {
          let {
            key: ds,
            value: xs
          } = ss;
          (0, ps.setCookie)(this.gameNameWithVariation, ds, xs)
        })), ss.hL(Es.Ze, (ss => {
          is.k.EE("setDiscordReportKey", ss)
        })), (0, fs.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), ss.hL(Es.Cc, (Bs => {
          const {
            Td: Gs,
            yd: Ys
          } = Bs;
          if ((0, fs.setAdjustment)(Ys), this.connectionResume.onInitialInfo(Bs.Zd, Bs.Cd), fs.offlineInputReplay.dW(Bs.Ad), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Gs);
            try {
              null === Bs.zd && (0, rs.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), cs(ds.mE), Os.c.apply({
                shopInfo: null,
                _shopVersion: qj.c
              });
              const xs = ds.uH.yJs(ds.I5);
              xs.pd && (xs.chestClosed(), is.k.EE("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), is.k.EE("initInfoReceived", ss)
            } finally {
              const ss = null === Bs.zd ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = ss, this.connectionResume.onResumeInitialInfo(Bs.zd, (() => {
                ss.endSeq = (0, rs.d)().client.inventoryPrediction.lastActionSeq
              })), null === ss && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Gs), is.k.EE("sessionReplayJoinTicket", Bs.Qd), Fj.c.markAdmitted(), (0, fj.o)(ds), is.k.EE("loadingScreenState", "loadingPage:loadingWorld"), ds.B5 = Gs, ds.uH.tfs(ds.I5, ds.uH.names.entityName) && ds.uH.S_(ds.I5, ds.uH.names.entityName), (0, rs.d)().setEntityName(ds.B5, (0, rs.d)().getRawEntityName(ds.I5)), ds.sV[ds.B5] = {}, ds.uH.R_(ds.I5, ds.uH.names.entityName), is.k.EE("initInfoReceived", ss), this.startChunkReports(), xs.client.onServerConnectionFinalised()
        })), ss.hL(Es.Ge, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const ss = this.replayResume;
            if (this.replayResume = null, !ss) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: xs
            } = (0, rs.d)().client, {
              sync: Bs
            } = ss, Gs = new Set(fs.offlineInputReplay.takeDroppedActions());
            if (Bs) {
              var Ys;
              const fs = null !== (Ys = ss.endSeq) && void 0 !== Ys ? Ys : xs.lastActionSeq;
              xs.forget((ss => ss > Bs.Sd && ss <= fs || Gs.has(ss))), Yj(ds, xs, is.k, Bs.Sd, Bs.load)
            } else xs.dropPending(), xs.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), ss.hL(Es.pf, (ss => {
          let {
            Fd: xs,
            Rd: fs,
            Sd: Bs
          } = ss;
          const {
            inventoryPrediction: Gs
          } = (0, rs.d)().client, Ys = () => {
            ds.uH.yJs(ds.I5).loadFromString(xs)
          };
          this.replayResume && (this.replayResume.sync = {
            Sd: Bs,
            load: Ys
          }), Yj(ds, Gs, is.k, Bs, Ys, fs)
        })), ss.hL(Es.Xd, (ss => {
          let {
            type: ds,
            location1: xs,
            location2: fs,
            location3: Bs,
            score: Gs
          } = ss;
          (0, ij.logProgressionEvent)({
            type: ds,
            location1: xs,
            location2: fs,
            location3: Bs,
            score: Gs
          })
        })), ss.hL(Es.Fe, (ss => {
          let {
            type: ds,
            resourceType: xs,
            amount: fs,
            category: Bs,
            itemName: Gs
          } = ss;
          (0, ij.logResourceEvent)({
            type: ds,
            resourceType: xs,
            amount: fs,
            category: Bs,
            itemName: Gs
          })
        })), ss.hL(Es.Uc, (ss => {
          let {
            leaveEventType: ds,
            category: xs,
            subCategory: fs,
            value: Bs
          } = ss;
          (0, ij.updateLeaveValue)({
            leaveEventType: ds,
            category: xs,
            subCategory: fs,
            value: Bs
          })
        })), ss.hL(Es.$b, (ss => {
          let {
            cat1: ds,
            cat2: xs,
            cat3: fs,
            value: Bs
          } = ss;
          (0, ij.logCustomAnalyticsEvent)({
            cat1: ds,
            cat2: xs,
            cat3: fs,
            value: Bs
          })
        })), ss.hL(Es.Pc, (ss => {
          (0, rs.d)().client.leaveGameUnwanted({
            reason: (0, rj.c)(ss),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, Lj.navigatePreserveSearch)("/")
        })), ss.hL(Es.Me, (ss => {
          is.k.EE("serverUpdating", Date.now() + ss, !0)
        })), ss.hL(Es.ed, Ej.b), ss.hL(Es.$c, (ss => {
          console.error(`[logErrorToConsole]: ${ss}`)
        }))
      }
    }
    var uj = xs(42362),
      gj = xs(42364),
      ej = xs(755),
      Rj = xs(39996),
      Sj = xs(3840),
      bj = xs(5498);
    class Wj {
      constructor(ss, ds) {
        this.lq = ss, this.clientApi = ds
      }
      register(ss) {
        const ds = this.lq,
          xs = (0, rs.d)();
        ss.hL(Es.Ab, (ss => {
          let {
            chatMsgId: ds,
            worldCodeLineId: xs,
            content: fs,
            chatterEId: Bs,
            chatterObjectsToReplay: Gs
          } = ss;
          is.k.EE("chat", {
            serverChatMsgId: ds,
            worldCodeLineId: xs,
            content: fs,
            chatterEId: Bs,
            chatterObjectsToReplay: Gs
          }, !0)
        })), ss.hL(Es.wb, (ss => {
          let {
            chatMsgId: ds
          } = ss;
          is.k.EE("chatRemoved", ds, !0)
        })), ss.hL(Es.Af, (ss => {
          is.k.EE("TopRightHelper", ss, !0)
        })), ss.hL(Es.sf, (ss => {
          (0, uj.c)(ss)
        })), ss.hL(Es.Tc, (ss => {
          let {
            category: ds,
            timeframe: xs,
            data: fs
          } = ss;
          is.k.EE("leaderboardResponse", {
            category: ds,
            timeframe: xs,
            data: fs
          })
        })), ss.hL(Es.mf, (() => {
          is.k.EE("showShopTutorial", null, !0)
        })), ss.hL(Es.Td, (ss => {
          is.k.EE("progressBarUpdate", ss, !0)
        })), ss.hL(Es.Fc, (ss => {
          is.k.EE("middleScreenBarInitiate", {
            duration: ss.Md,
            hd: ss.hd,
            horizBarRemOffset: ss.Dd
          }, !0)
        })), ss.hL(Es.ie, (() => {
          is.k.EE("middleScreenBarRemove", !0)
        })), ss.hL(Es.Ye, (ss => {
          let {
            id: ds,
            position: xs,
            style: fs,
            XB: Bs,
            EB: Gs
          } = ss;
          is.k.EE("setDirectionArrow", {
            id: ds,
            position: xs,
            style: fs,
            text: (0, Es.y)(Bs),
            EB: Gs
          }, !0)
        })), ss.hL(Es.Kb, (ss => {
          let {
            id: ds
          } = ss;
          is.k.EE("clearDirectionArrow", {
            id: ds
          }, !0)
        })), ss.hL(Es.Xb, (ss => {
          (0, bj.onCosmeticPackGranted)(ss)
        })), ss.hL(Es.ud, (ss => {
          let {
            id: ds,
            Hf: xs
          } = ss;
          const {
            type: Bs,
            params: Gs
          } = (0, gj.c)(xs), Ys = {
            ...Gs
          };
          for (const fs of gj.b) fs in Ys && Ys[fs] && (Ys[fs] = (0, Es.y)(Ys[fs]));
          Oj.d.queueQTE(ds, Bs, Ys).getResult().then((ss => {
            "boolean" === typeof ss && (0, fs.sendColyMessage)(Es.Vi, {
              qteId: ds,
              qteResponse: ss
            })
          }))
        })), ss.hL(Es.je, (ss => {
          Oj.d.cancelQTE(ss)
        })), (0, fs.onGameResetOnce)((() => {
          Oj.d.reset()
        })), ss.hL(Es.yd, (ss => {
          let {
            id: ds,
            clientParameters: xs
          } = ss;
          (0, Xj.e)(ds, xs)
        })), ss.hL(Es.ne, (ss => {
          (0, Xj.g)(ss)
        })), ss.hL(Es.If, (ss => {
          let {
            text: ds,
            id: xs,
            destructive: Bs
          } = ss;
          (0, Xj.j)(xs, ds, Bs, (ss => {
            (0, fs.sendColyMessage)(Es.rk, {
              mX: xs,
              IX: ss,
              QX: 5
            })
          }))
        })), ss.hL(Es.Dd, (ss => {
          let {
            info: ds
          } = ss;
          is.k.EE("overShopInfo", ds, !0)
        })), ss.hL(Es.sc, (ss => {
          let {
            Yf: xs,
            Xf: fs
          } = ss;
          this.clientApi.openShop(ds.I5, xs, fs)
        })), ss.hL(Es.oc, (ss => {
          let {
            dB: ds,
            xB: xs,
            fB: fs
          } = ss;
          is.k.EE("flyingMiddleMessage", {
            content: (0, Es.y)(ds),
            xB: xs,
            fB: fs
          }, !0)
        })), ss.hL(Es.Sf, (ss => {
          const ds = ss === ej.i ? null : {
            message: `Currently loaded as variation: ${ss}`,
            type: "Warning"
          };
          is.k.EE("showPermanentBottomMessage", ds, !0)
        })), ss.hL(Es.uc, (ss => {
          let {
            messageType: ds,
            data: fs
          } = ss;
          (0, Rj.g)(ds) ? (0, Rj.d)(ds, fs) : ("freeCamPerms" === ds && xs.client.freeCameraController.setPerms(fs.key, fs.value), xs.client.triggerGameCallback("onReceivedMessageFromServer", ds, fs))
        })), ss.hL(Es.Qb, Sj.i)
      }
    }
    class cj {
      constructor(ss, ds, xs, fs) {
        this.gameNameWithVariation = ss, this.lq = xs, this.connectionResume = fs, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new gs.e(ds, this.lq)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, fs.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      qKs(ss) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new gs.e(ss, this.lq), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(ss, ds) {
        const xs = this.lq,
          fs = ss => {
            this.stateReplicationHandler.setUpIfQueued(ss)
          };
        new pj(xs, this.gameNameWithVariation, this.connectionResume).register(ss), new Hs(xs).register(ss), new hs(xs).register(ss), new Cs(xs, fs).register(ss), new ns(xs, fs).register(ss), new Wj(xs, ds).register(ss), new Gj(xs, fs).register(ss)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var Hj = xs(42368),
      vj = xs(42374),
      Uj = xs(1034),
      Tj = xs(2156);
    class yj {
      constructor(ss, ds, xs, fs) {
        this.msgHandler = xs, this.listener = fs, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new Hj.b({
          reconnect: ss,
          isLive: () => fs.isLive(),
          onReconnected: ss => {
            this.resumeOnRoom(ss)
          },
          onGaveUp: (ss, ds) => {
            fs.onGaveUp(ss, ds)
          },
          freeze: ds,
          releaseSeat: ds => {
            ss(ds).then((ss => {
              ss.leave(!0)
            }), (ss => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", ss)
            }))
          }
        })
      }
      onInitialInfo(ss, ds) {
        this.session.onInitialInfo(ss, ds)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(ss, ds) {
        if (this.session.onResuming(), null === ss) {
          try {
            (0, rs.d)().client.itemDropPrediction.reset()
          } catch (xs) {
            console.error("Error dropping the item drop predictions on resuming", xs)
          }
          return fs.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, rs.d)().client.itemDropPrediction.onResumeReplayOffered(), fs.offlineInputReplay.replayFrom(ss.od, ds)
      }
      onResumed(ss) {
        this.setSuspended(!1), (0, fs.resendBeacons)();
        try {
          ss()
        } catch (ds) {
          console.error("Error completing the resume", ds)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(ss) {
        const ds = (0, Uj.onVisitSessionGameServerConnected)((() => ss.connection.isOpen));
        ss.bR(ds);
        const xs = new vj.d((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(ss, "silent"), ss.leave(!1))
        }));
        ss.onStateChange((() => {
          xs.heard()
        }));
        const fs = ds => {
          ds.persisted || ss.leave(!0)
        };
        window.addEventListener("pagehide", fs), ss.bR(((ds, xs) => {
          if (ss === this.attachedRoom && this.listener.isLive()) return (0, Gs.h)(ds) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${ds}, reconnecting`), this.listener.onDropped(ds, xs), void this.onConnectionDropped(ss, String(ds))) : void this.listener.onRoomLeft(ds, xs)
        })), this.attachedRoom = ss, this.detachRoomListeners = () => {
          ds(), xs.dispose(), window.removeEventListener("pagehide", fs)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(ss) {
        ss !== this.suspended && (this.suspended = ss, (0, fs.setConnectionSuspended)(ss), (0, rs.d)().client.itemDropPrediction.setSuspended(ss))
      }
      detachRoom() {
        var ss;
        null === (ss = this.detachRoomListeners) || void 0 === ss || ss.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(ss, ds) {
        (0, Tj.reportClientError)("disconnect", "Left room", ds), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), fs.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(ss.reconnectionToken)
      }
      resumeOnRoom(ss) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), ss.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Ps.p)(), fs.offlineInputReplay.onConnectionReplaced(), this.msgHandler.qKs(ss), this.listener.onReconnected(ss), this.attachRoom(ss)
      }
    }
    var Zj = xs(2893),
      Cj = xs(2899),
      Aj = xs(1621),
      zj = xs(1536),
      aj = xs(6184),
      lj = xs(5046),
      oj = xs(1538),
      mj = xs(40936),
      Ij = xs(42378),
      Qj = xs(10988),
      kj = xs(42380),
      Pj = xs(1446),
      nj = xs(8247),
      Mj = xs(39238),
      tj = xs(2078),
      hj = xs(4473),
      Dj = xs(1625),
      sd = xs(1831);

    function jd(ss) {
      var ds, xs;
      if ("object" !== typeof ss || null === ss) return {
        errType: typeof ss
      };
      const fs = ss;
      return {
        errType: null !== (ds = null === (xs = ss.constructor) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : "",
        errName: "string" === typeof fs.name ? fs.name : "",
        eventType: "string" === typeof fs.type ? fs.type : "",
        errStack: "string" === typeof fs.stack ? fs.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function dd(ss) {
      if ("undefined" !== typeof ProgressEvent && ss instanceof ProgressEvent) return !0;
      if (!(ss instanceof Error)) return !1;
      const ds = ss.code;
      return "ServerError" === ss.name && void 0 === ds || "AbortError" === ss.name || "seat reservation expired." === ss.message || "early_leave" === ss.message
    }(0, Vs.h)((ss => {
      (0, Tj.reportClientError)("wasm_net", ss)
    }));
    let xd = !0;

    function fd() {
      xd = !1
    }
    class Jd {
      constructor(ss) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.lq = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = ss.gameNameWithVariation, this.lobbyName = ss.lobbyName, this.colyClient = ss.colyClient, this.userContext = ss.userContext
      }
      async connectToServer(ss, ds, xs) {
        Os.c.reset(), ss.sV = {
          [ss.I5]: {}
        }, ss.B5 = void 0, (0, Ps.p)(), (0, rs.d)().removeAllEntityNames(), (0, rs.d)().setEntityName(ss.I5, this.userContext.getPlayerName()), (0, Aj.s)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, tj.f)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Ys = performance.now();
        xs.aborted || (0, zj.K)("wasm_core_ready", Ys);
        const Xs = (0, kj.d)(this.userContext, (() => {
          const {
            roomName: fs,
            joinOptions: Bs
          } = (0, us.e)(this.userContext, this.gameNameWithVariation, this.lobbyName, ds, (ss => lj.c.isUsingCustomGameTexturePack(ss)));
          return Bs.joinAdHold = this.joinAdHold, Bs.renderBackend = (0, hj.c)(ss.CE), (0, Dj.j)((() => (0, hj.c)(ss.CE))), (0, Ij.f)((() => this.colyClient.joinOrCreateUntil(xs, fs, Bs)), xs)
        }));
        return is.k.EE("loadingScreenState", "loadingPage:joiningLobby"), await Xs.then((ds => {
          if (this.joinedAt = performance.now(), (0, zj.K)("wasm_joined", this.joinedAt), this.lq = ss, this.joinAdHold) {
            const ss = (0, tj.o)((() => {
              ds.send(Bs.f), (0, zj.G)(), Fj.c.markJoinAdEnded()
            }));
            ds.bR(ss), (0, fs.onGameResetOnce)(ss)
          }
          const xs = new Fs(ds);
          this.connectionResume = new yj((ss => this.colyClient.reconnect(ss)), (ds => {
            ss.Rk(ds)
          }), xs, {
            isLive: () => (0, rs.d)().client.getMsgHandler() === xs,
            onDropped: (ss, ds) => {
              (0, Cj.j)(ss) || this.logUnrecognisedConnectionLoss(ss, void 0, {
                site: "drop",
                closeReason: null !== ds && void 0 !== ds ? ds : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (ss, ds) => {
              this.onRoomLeft(ss, ds)
            },
            onReconnected: ss => {
              this.incomingMsgInitialisor.qKs(ss), this.checkSendPath = (0, mj.f)(xs, ss, Vs.j)
            },
            onGaveUp: (ss, ds) => {
              this.onResumeGaveUp(ss, ds)
            }
          }), this.connectionResume.attachRoom(ds), (0, fs.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Gs = xs.send,
            Ys = xs.hL,
            Xs = xs.TBs.send,
            Es = xs.TBs.hL,
            qs = xs.rKs;
          this.checkSendPath = (0, mj.f)(xs, ds, Vs.j);
          const Ns = setInterval((() => {
            Gs === xs.send && Ys === xs.hL && Xs === xs.TBs.send && Es === xs.TBs.hL && qs === xs.rKs || fd(), this.checkSendPath()
          }), 1e4);
          return (0, fs.onGameResetOnce)((() => {
            clearInterval(Ns)
          })), {
            success: !0,
            successDetails: xs
          }
        })).catch((ds => {
          if (xs.aborted && ds === (0, Pj.e)(xs)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (ds instanceof nj.i) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: ds.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, Mj.c)(ds, ds.leg)
            }
          };
          ss.yw(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${ds.code}\n`, ds);
          const fs = ds.code;
          return fs !== Gs.d.serverUpdating.code || (0, Aj.j)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(fs, ds.message, {
                site: "join",
                sinceJoinStart: (0, Cj.d)(performance.now() - Ys),
                ...jd(ds)
              }, dd(ds)),
              rematch: (0, Ij.b)(ds),
              gameRefused: (0, Qj.e)(ds),
              joinFailure: (0, Mj.c)(ds, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Gs.d.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(ss, ds, xs) {
        is.k.EE("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new cj(this.gameNameWithVariation, ds.TBs, ss, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const Bs = ds.LKs();
        this.incomingMsgInitialisor.setupOnMessageListeners(Bs, xs), (0, fs.onConnectionToServerReady)(Bs, ds), this.joinAdHold && Fj.c.markAdmissionAwaited(), Bs.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(ss, ds) {
        (0, oj.Zw)(new Error("Reconnect failed"), {
          ...(0, Zj.r)(ds),
          game: this.gameNameWithVariation
        }), (0, Tj.reportClientError)("disconnect", "Reconnect failed", ds.reason), (0, rs.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !ss,
          canPlayAgain: ss,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, Lj.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, Cj.d)(performance.now() - this.joinedAt)
      }
      onRoomLeft(ss, ds) {
        var xs;
        if (ss === Gs.d.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${ss}`), ss === Gs.d.serverUpdating.code && !(0, Aj.j)()) return (0, Tj.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, rs.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.lq.yw(`Kicked from server with code ${ss}`, new Error);
        const fs = Object.keys(Gs.d).find((ds => Gs.d[ds].code === ss));
        (0, Tj.reportClientError)("disconnect", "Left room", null !== fs && void 0 !== fs ? fs : String(ss)), sd.b.leftGame(this.gameNameWithVariation, ss);
        const Bs = this.onConnectionToServerLost(ss, void 0, {
          site: "leave",
          closeReason: null !== ds && void 0 !== ds ? ds : "",
          sinceJoined: this.sinceJoined()
        });
        (0, rs.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${Bs.reason}`,
          canReconnect: Bs.canReconnect,
          requiresRefresh: Bs.requiresRefresh,
          automaticallyReconnect: null !== (xs = Bs.automaticallyReconnect) && void 0 !== xs && xs
        }), (0, Lj.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, aj.w)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, Lj.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(ss, ds, xs) {
        var fs;
        let Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (fs = ds) && void 0 !== fs && fs.endsWith(Gs.l) && (this.userContext.invalidateTrafficCode(), ds = ds.replace(Gs.l, "")), ss === Gs.d.outdatedVersion.code) return console.error("Outdated client with version ", Ys.b, ", refreshing page"), (0, ps.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (ss === Gs.d.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, ps.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Ys in Gs.d) {
          const {
            code: xs,
            text: fs,
            canReconnect: Bs
          } = Gs.d[Ys];
          if (xs === ss) {
            console.log("matched known error", ss, "leaving game");
            return {
              reason: "" !== fs ? fs : ds || `Code: ${ss}`,
              requiresRefresh: !1,
              canReconnect: Bs,
              automaticallyReconnect: xs === Gs.d.customGameUpdated.code || xs === Gs.d.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, Cj.g)(ss) || Bs ? console.warn("Connection lost", ss, ds) : this.logUnrecognisedConnectionLoss(ss, ds, xs), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${ss}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: Bs ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(ss, ds, xs) {
        (0, oj.Zw)(new Error("Unrecognised connection loss"), {
          code: String(ss),
          cause: null !== ds && void 0 !== ds ? ds : "",
          ...xs,
          game: this.gameNameWithVariation,
          ...(0, Cj.n)()
        })
      }
    }
  },
  42297: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => td,
      g: () => xx
    });
    var fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Zs, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, Ps, ns, Ms, ts, hs, Ds, sj, jj, dj, xj, fj, Jj, Bj, Gj, Yj, Xj, rj, Ej, qj, Nj, Kj, wj, Lj, Vj, Fj, ij, Oj, pj, uj, gj, ej, Rj, Sj, bj, Wj, cj, Hj, vj, Uj, Tj, yj, Zj, Cj, Aj, zj, aj, lj, oj, mj, Ij, Qj, kj, Pj, nj, Mj, tj, hj, Dj, sd = xs(19),
      jd = xs(40334),
      dd = xs(42312),
      xd = xs(42316),
      fd = xs(11229),
      Jd = xs(735),
      Bd = xs(726),
      Gd = xs(39542);
    let Yd = (fs = (0, fd.type)("number"), Bs = (0, fd.type)("number"), Gs = (0, fd.type)("number"), Ys = (0, fd.type)("number"), Xs = (0, fd.type)("number"), rs = (0, fd.type)("number"), Es = (0, fd.type)("string"), qs = class extends fd.Schema {
        constructor() {
          super(...arguments), (0, dd.e)(this, "id", Ns, this), (0, dd.e)(this, "amount", Ks, this), (0, dd.e)(this, "x", ws, this), (0, dd.e)(this, "y", Ls, this), (0, dd.e)(this, "z", Vs, this), (0, dd.e)(this, "size", Fs, this), (0, dd.e)(this, "attributes", is, this)
        }
      }, Ns = (0, xd.d)(qs.prototype, "id", [fs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ks = (0, xd.d)(qs.prototype, "amount", [Bs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ws = (0, xd.d)(qs.prototype, "x", [Gs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ls = (0, xd.d)(qs.prototype, "y", [Ys], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Vs = (0, xd.d)(qs.prototype, "z", [Xs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Fs = (0, xd.d)(qs.prototype, "size", [rs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), is = (0, xd.d)(qs.prototype, "attributes", [Es], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), qs),
      Xd = (Os = (0, fd.type)("string"), ps = (0, fd.type)("string"), us = class extends fd.Schema {
        constructor() {
          super(...arguments), (0, dd.e)(this, "itemName", gs, this), (0, dd.e)(this, "enchantmentTier", es, this)
        }
      }, gs = (0, xd.d)(us.prototype, "itemName", [Os], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), es = (0, xd.d)(us.prototype, "enchantmentTier", [ps], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), us),
      rd = (Rs = (0, fd.type)("string"), Ss = (0, fd.type)("string"), bs = (0, fd.type)("number"), Ws = (0, fd.type)("number"), cs = (0, fd.type)("number"), Hs = (0, fd.type)("float32"), vs = (0, fd.type)("float32"), Us = (0, fd.type)("float32"), Ts = (0, fd.type)("string"), ys = (0, fd.type)(["number"]), Zs = (0, fd.type)("boolean"), Cs = class extends fd.Schema {
        constructor() {
          super(...arguments), (0, dd.e)(this, "type", As, this), (0, dd.e)(this, "name", zs, this), (0, dd.e)(this, "x", as, this), (0, dd.e)(this, "y", ls, this), (0, dd.e)(this, "z", os, this), (0, dd.e)(this, "xRotation", ms, this), (0, dd.e)(this, "yRotation", Is, this), (0, dd.e)(this, "zRotation", Qs, this), (0, dd.e)(this, "followingEId", ks, this), (0, dd.e)(this, "followingOffset", Ps, this), (0, dd.e)(this, "shouldMatchFollowingEntityRotation", ns, this)
        }
      }, As = (0, xd.d)(Cs.prototype, "type", [Rs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), zs = (0, xd.d)(Cs.prototype, "name", [Ss], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), as = (0, xd.d)(Cs.prototype, "x", [bs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ls = (0, xd.d)(Cs.prototype, "y", [Ws], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), os = (0, xd.d)(Cs.prototype, "z", [cs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ms = (0, xd.d)(Cs.prototype, "xRotation", [Hs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Is = (0, xd.d)(Cs.prototype, "yRotation", [vs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Qs = (0, xd.d)(Cs.prototype, "zRotation", [Us], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ks = (0, xd.d)(Cs.prototype, "followingEId", [Ts], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ps = (0, xd.d)(Cs.prototype, "followingOffset", [ys], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new fd.ArraySchema(0, 0, 0)
        }
      }), ns = (0, xd.d)(Cs.prototype, "shouldMatchFollowingEntityRotation", [Zs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Cs),
      Ed = (Ms = (0, fd.type)("float32"), ts = (0, fd.type)("float32"), hs = (0, fd.type)("boolean"), Ds = (0, fd.type)("boolean"), sj = (0, fd.type)("float32"), jj = (0, fd.type)("boolean"), dj = (0, fd.type)("string"), xj = (0, fd.type)("string"), fj = (0, fd.type)("string"), Jj = (0, fd.type)("string"), Bj = (0, fd.type)(["number"]), Gj = (0, fd.type)("number"), Yj = (0, fd.type)({
        map: Xd
      }), Xj = class extends rd {
        constructor() {
          super(...arguments), (0, dd.e)(this, "scale", rj, this), (0, dd.e)(this, "speed", Ej, this), (0, dd.e)(this, "jumping", qj, this), (0, dd.e)(this, "crouching", Nj, this), (0, dd.e)(this, "cameraPitch", Kj, this), (0, dd.e)(this, "armSwinging", wj, this), (0, dd.e)(this, "heldItemName", Lj, this), (0, dd.e)(this, "heldItemEnchantmentTier", Vj, this), (0, dd.e)(this, "pose", Fj, this), (0, dd.e)(this, "ridingVehicleEId", ij, this), (0, dd.e)(this, "meshOffset", Oj, this), (0, dd.e)(this, "baseRenderHeading", pj, this), (0, dd.e)(this, "armour", uj, this)
        }
      }, rj = (0, xd.d)(Xj.prototype, "scale", [Ms], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Ej = (0, xd.d)(Xj.prototype, "speed", [ts], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qj = (0, xd.d)(Xj.prototype, "jumping", [hs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Nj = (0, xd.d)(Xj.prototype, "crouching", [Ds], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Kj = (0, xd.d)(Xj.prototype, "cameraPitch", [sj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), wj = (0, xd.d)(Xj.prototype, "armSwinging", [jj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Lj = (0, xd.d)(Xj.prototype, "heldItemName", [dj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Vj = (0, xd.d)(Xj.prototype, "heldItemEnchantmentTier", [xj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Fj = (0, xd.d)(Xj.prototype, "pose", [fj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), ij = (0, xd.d)(Xj.prototype, "ridingVehicleEId", [Jj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Oj = (0, xd.d)(Xj.prototype, "meshOffset", [Bj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new fd.ArraySchema(0, 0, 0)
        }
      }), pj = (0, xd.d)(Xj.prototype, "baseRenderHeading", [Gj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), uj = (0, xd.d)(Xj.prototype, "armour", [Yj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new fd.MapSchema
        }
      }), Xj),
      qd = (gj = (0, fd.type)("string"), ej = (0, fd.type)("string"), Rj = (0, fd.type)("string"), Sj = (0, fd.type)("uint8"), bj = class extends Ed {
        constructor() {
          super(...arguments), (0, dd.e)(this, "variation", Wj, this), (0, dd.e)(this, "ownerDbId", cj, this), (0, dd.e)(this, "metaInfo", Hj, this), (0, dd.e)(this, "aiState", vj, this)
        }
      }, Wj = (0, xd.d)(bj.prototype, "variation", [gj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), cj = (0, xd.d)(bj.prototype, "ownerDbId", [ej], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Hj = (0, xd.d)(bj.prototype, "metaInfo", [Rj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), vj = (0, xd.d)(bj.prototype, "aiState", [Sj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), bj);
    Uj = (0, fd.type)("string"), Tj = (0, fd.type)("string"), yj = (0, fd.type)("string"), Zj = (0, fd.type)("string"), Cj = class extends rd {
      constructor() {
        super(...arguments), (0, dd.e)(this, "meshKind", Aj, this), (0, dd.e)(this, "meshOpts", zj, this), (0, dd.e)(this, "pose", aj, this), (0, dd.e)(this, "leaderboardTop", lj, this)
      }
    }, Aj = (0, xd.d)(Cj.prototype, "meshKind", [Uj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), zj = (0, xd.d)(Cj.prototype, "meshOpts", [Tj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), aj = (0, xd.d)(Cj.prototype, "pose", [yj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), lj = (0, xd.d)(Cj.prototype, "leaderboardTop", [Zj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function Nd(ss) {
      return Object.keys(fd.Metadata.getFields(ss))
    }
    const Kd = Nd(qd);
    for (const fx of Jd.s)
      if (!Kd.includes(fx)) throw new Error(`Mob Schema is missing a networked property: "${fx}"`);
    const wd = Nd((oj = (0, fd.type)("string"), mj = (0, fd.type)("float32"), Ij = (0, fd.type)("float32"), Qj = (0, fd.type)("float32"), kj = (0, fd.type)("float32"), Pj = class extends rd {
      constructor() {
        super(...arguments), (0, dd.e)(this, "soundName", nj, this), (0, dd.e)(this, "volume", Mj, this), (0, dd.e)(this, "refDistance", tj, this), (0, dd.e)(this, "maxHearDist", hj, this), (0, dd.e)(this, "rate", Dj, this)
      }
    }, nj = (0, xd.d)(Pj.prototype, "soundName", [oj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), Mj = (0, xd.d)(Pj.prototype, "volume", [mj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), tj = (0, xd.d)(Pj.prototype, "refDistance", [Ij], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Gd.g
      }
    }), hj = (0, xd.d)(Pj.prototype, "maxHearDist", [Qj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Gd.d
      }
    }), Dj = (0, xd.d)(Pj.prototype, "rate", [kj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), Pj));
    for (const fx of Bd.i)
      if (!wd.includes(fx)) throw new Error(`AudioEntity Schema is missing a replicated property: "${fx}"`);
    var Ld = xs(41683),
      Vd = xs(776),
      Fd = xs(744),
      Od = xs(41462),
      pd = xs(3409),
      ud = xs(456),
      gd = xs(40387),
      ed = xs(41338),
      Rd = xs(3499),
      Sd = xs(40354),
      bd = xs(41714),
      Wd = xs(40812),
      cd = xs(467),
      Hd = xs.n(cd),
      vd = xs(41185),
      Ud = xs(40256),
      Td = xs(41320),
      yd = xs(41356);
    class Zd {
      constructor(ss, ds) {
        this.bloxd = ss, this.eId = ds, this.lq = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.UK = !1, this.lq = ss.lq
      }
      initClient(ss) {
        var ds, xs, fs;
        this.colyseusEntity = ss, this.meshKind = ss.meshKind, this.meshOpts = ss.meshOpts, this.leaderboardTop = ss.leaderboardTop, this.lq.uH.add([ss.x, ss.y, ss.z], 1, 1, null, null, !1, !1, this.eId), this.lq.uH.R_(this.eId, "smoothToServerPos");
        const Bs = "Person" === this.meshKind;
        this.lq.uH.R_(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...Bs ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: Bs ? [{
            nodeName: "HeadMesh",
            softTolerance: bd.m,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = sd.k.subscribe(`otherEntitySettings|${this.eId}|canSee`, (ss => {
          this.updateHidingMeshMgr()
        }));
        const Gs = () => {
          const ss = this.lq.uH.RJs(this.eId);
          if (!ss) return;
          const ds = (0, Wd.k)(this.eId);
          if ("number" === typeof ss.Y_) {
            var xs, fs, Bs, Gs;
            const Ys = null === (xs = (0, Rd.l)("head", null === (Bs = this.getSpec()) || void 0 === Bs || null === (Gs = Bs.opts.textures) || void 0 === Gs ? void 0 : Gs.head)) || void 0 === xs || null === (fs = xs.personModel) || void 0 === fs ? void 0 : fs.fullBody;
            return this.lq.CE.B_.setPickable(ss.Y_, ds && !Ys), void(0, Ud.updatePersonAttachmentPickability)(this.lq, this.eId, ds)
          }
          const Ys = ss.mesh;
          if (Ys)
            for (const Xs of [Ys, ...Ys.getChildMeshes(!1)]) "jL" in Xs && !Xs.name.startsWith("Cape|") && (Xs.jL = ds)
        };
        this.canAttackSub = sd.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Gs), this.interactableSub = sd.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, Gs), this.overlayColourSub = sd.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (ss => {
          this.updateOverlayColour(ss)
        })), this.opacitySub = sd.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (ss => {
          this.updateOpacity(ss)
        })), this.zIndexSub = sd.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (ss => {
          this.updateZIndex(ss)
        }));
        const Ys = this.lq.sV[this.lq.I5][this.eId];
        this.updateOverlayColour(null !== (ds = null === Ys || void 0 === Ys ? void 0 : Ys.overlayColour) && void 0 !== ds ? ds : null), this.updateOpacity(null !== (xs = null === Ys || void 0 === Ys ? void 0 : Ys.opacity) && void 0 !== xs ? xs : 1), this.updateZIndex(null !== (fs = null === Ys || void 0 === Ys ? void 0 : Ys.zIndex) && void 0 !== fs ? fs : 0), this.multilineTextBoxSub = (0, Sd.u)(this.lq, this.eId)
      }
      onChangeClient(ss, ds) {
        if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, Sd.w)(this.lq, this.eId, ss, ds);
        else if ("pose" === ss) {
          const ss = this.lq.uH.vJs(this.eId);
          ss && (ss.pose = ds || "standing")
        } else "meshKind" === ss || "meshOpts" === ss ? (this[ss] = ds, this.queueMeshRebuild()) : "name" === ss && "" !== ds ? this.updateHidingMeshMgr() : "leaderboardTop" === ss && (this.leaderboardTop = ds, sd.k.EE(`leaderboardTop|${this.eId}`, ds))
      }
      disposeClient() {
        this.UK = !0, this.lq.uH.deleteEntity(this.eId), sd.k.unsubscribe(this.canSeeSub), sd.k.unsubscribe(this.canAttackSub), sd.k.unsubscribe(this.interactableSub), sd.k.unsubscribe(this.overlayColourSub), sd.k.unsubscribe(this.opacitySub), sd.k.unsubscribe(this.zIndexSub), sd.k.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var ss, ds;
        return {
          canSee: null !== (ss = null === (ds = this.lq.sV[this.lq.I5][this.eId]) || void 0 === ds ? void 0 : ds.canSee) && void 0 !== ss && ss,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var ss, ds, xs;
        const {
          lq: fs
        } = this, {
          uH: Bs
        } = fs, Gs = this.getCurrentHidingMeshMgrState();
        if ((0, ud.ye)(this.previousHidingMeshManagerState, Gs)) return;
        if (this.previousHidingMeshManagerState = Gs, Bs.S_(this.eId, "hidingMeshManager"), null === (ss = fs.sV[fs.I5][this.eId]) || void 0 === ss || !ss.canSee) return;
        const Ys = this.getSpec();
        if (!Ys) return;
        const {
          type: Xs,
          opts: rs
        } = Ys;
        "Person" === Xs && (rs.textures = (0, Rd.v)(rs.textures)), rs.eId = this.eId, Bs.R_(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var ss, ds, xs;
            "Leaderboard" === Xs && (rs.leaderboardTop = this.leaderboardTop);
            const Gs = this.bloxd.client.meshCreator.getEntityMesh(Xs, rs, (ss => {
              var ds, xs;
              if ("number" === typeof ss) {
                var Bs, Gs, Ys;
                const ds = fs.CE.B_;
                ds.setEntityId(ss, this.eId);
                const xs = "Person" === Xs && (null === (Bs = (0, Rd.l)("head", null === (Ys = rs.textures) || void 0 === Ys ? void 0 : Ys.head)) || void 0 === Bs || null === (Gs = Bs.personModel) || void 0 === Gs ? void 0 : Gs.fullBody);
                return void ds.setPickable(ss, (0, Wd.k)(this.eId) && !xs)
              }
              const Es = ss;
              for (const Xs of [Es, ...Es.getChildMeshes(!1)]) void 0 === Xs.jL || Xs.name.startsWith("Cape|") || (Xs.jL = (0, Wd.k)(this.eId), Xs.metadata ??= new fs.CE.dL, Xs.metadata.eId = this.eId);
              this.updateOpacity(null !== (ds = null === (xs = fs.sV[fs.I5][this.eId]) || void 0 === xs ? void 0 : xs.opacity) && void 0 !== ds ? ds : 1)
            }));
            if (!Gs) return;
            const {
              Y_: Ys,
              mesh: Es,
              meshOffset: qs,
              nameYOffset: Ns,
              modelLoaded: Ks
            } = Gs;
            null === Ks || void 0 === Ks || Ks.then((() => {
              var ss;
              (null === (ss = Bs.RJs(this.eId)) || void 0 === ss ? void 0 : ss.mesh) === Es && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const ws = null === Ys ? null : fs.CE.B_.dGs(Ys, 0);
            if (Bs.R_(this.eId, Bs.names.mesh, {
                Y_: Ys,
                zBs: ws,
                mesh: Es,
                AEs: !1,
                zEs: "Leaderboard" !== Xs,
                offset: qs.slice(),
                CEs: "ParticleEmitter" === Xs && rs.followTargetMeshOffset ? ss => {
                  var ds;
                  Hd().copy(ss, qs);
                  const xs = null === (ds = Bs.wBs(this.eId)) || void 0 === ds ? void 0 : ds.SK,
                    fs = void 0 === xs ? null : Bs.vJs(xs);
                  if (fs) {
                    var Gs, Ys;
                    const ds = this.bloxd.getEntityHeading(null !== (Gs = fs.ridingVehicleEId) && void 0 !== Gs ? Gs : xs, !0),
                      Bs = Math.sin(ds),
                      Xs = Math.cos(ds);
                    ss[0] += fs.meshOffset[0] * Xs + fs.meshOffset[2] * Bs, ss[1] += fs.meshOffset[1], ss[2] += fs.meshOffset[2] * Xs - fs.meshOffset[0] * Bs;
                    const rs = null !== (Ys = fs.ridingVehicleEId) && void 0 !== Ys ? Ys : null;
                    null !== rs && (0, yd.c)(this.lq, rs, ss)
                  }
                } : null
              }), "Person" === Xs) {
              var Ls, Vs, Fs, is;
              Bs.R_(this.eId, Bs.names.meshAttachments, {
                personFullBody: null !== (Ls = null === (Vs = (0, Rd.l)("head", null === (is = rs.textures) || void 0 === is ? void 0 : is.head)) || void 0 === Vs || null === (Fs = Vs.personModel) || void 0 === Fs ? void 0 : Fs.fullBody) && void 0 !== Ls && Ls
              });
              for (const ss of Vd.v) {
                var Os, ps, us;
                const ds = null === (Os = rs.textures) || void 0 === Os ? void 0 : Os[ss];
                ds && null !== (ps = (0, Rd.l)(ss, ds)) && void 0 !== ps && null !== (us = ps.attachments) && void 0 !== us && us.length && ed.b.Player.meshApi.updatePlayerCosmetic(this.eId, Ys, ss, ds)
              }
              Bs.R_(this.eId, Bs.names.moveState), Bs.R_(this.eId, "updateWalkingState", {
                Y_: Ys,
                zBs: ws,
                walkingLegSwingDuration: bd.t
              }), Bs.R_(this.eId, "humanoidMesh", {
                Y_: Ys,
                zBs: ws,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), Bs.R_(this.eId, "animator", {
                Y_: Ys,
                zBs: ws,
                modelLifeformType: "Player"
              }), Td.f.hasAnimation("Person") && Bs.R_(this.eId, "rigAnimation", {
                target: "Person",
                Y_: Ys
              }), Bs.vJs(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === Xs && null !== Ys) {
              Bs.R_(this.eId, "animator", {
                Y_: Ys,
                zBs: ws,
                modelLifeformType: null
              });
              const ss = (0, Od.x)(rs.blockName);
              null !== ss && Bs.R_(this.eId, "rigAnimation", {
                target: ss,
                Y_: Ys
              })
            }
            Bs.Yqs(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Ns
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === rs.autoRotate && (Bs.S_(this.eId, "meshRotation"), Bs.R_(this.eId, "autoRotate"));
            const {
              lineToEId: gs
            } = rs;
            (0, Fd.P)(gs) || Bs.R_(this.eId, "lineToEntity", {
              lineToEId: gs
            });
            const es = fs.sV[fs.I5][this.eId];
            this.updateOverlayColour(null !== (ss = null === es || void 0 === es ? void 0 : es.overlayColour) && void 0 !== ss ? ss : null), this.updateOpacity(null !== (ds = null === es || void 0 === es ? void 0 : es.opacity) && void 0 !== ds ? ds : 1), this.updateZIndex(null !== (xs = null === es || void 0 === es ? void 0 : es.zIndex) && void 0 !== xs ? xs : 0)
          },
          removeMeshComponent: () => {
            "Person" !== Xs && "BloxdBlock" !== Xs || Bs.S_(this.eId, "rigAnimation"), Bs.S_(this.eId, Bs.names.mesh), Bs.tfs(this.eId, Bs.names.meshAttachments) && Bs.S_(this.eId, Bs.names.meshAttachments), Bs.S_(this.eId, "entityName"), Bs.S_(this.eId, "autoRotate"), Bs.S_(this.eId, "lineToEntity"), "Person" === Xs ? (Bs.S_(this.eId, Bs.names.moveState), Bs.S_(this.eId, "updateWalkingState"), Bs.S_(this.eId, "humanoidMesh"), Bs.S_(this.eId, "animator")) : "BloxdBlock" === Xs && Bs.S_(this.eId, "animator")
          },
          hideDist: null !== (ds = rs.hideDist) && void 0 !== ds ? ds : 80,
          movingHideDist: null !== (xs = rs.hideDist) && void 0 !== xs ? xs : 120,
          displayOutsideLoadedChunk: rs.hideDist > 100,
          immediatelyUpdate: !0,
          Rr: "BloxdBlock" === Xs ? rs.blockName : Xs
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.UK || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, pd.g)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(ss) {
        var ds, xs;
        if ("Person" !== this.meshKind) return;
        let fs = new gd.b(0, 0, 0, 0);
        if (null !== ss) {
          const ds = (0, ud.ab)(ss);
          fs = new gd.b(ds[0] / 255, ds[1] / 255, ds[2] / 255, .5)
        }
        const Bs = null !== (ds = null === (xs = this.lq.uH.RJs(this.eId)) || void 0 === xs ? void 0 : xs.Y_) && void 0 !== ds ? ds : null;
        null !== Bs && ed.b.Player.meshApi.updateMeshOverlayColour(Bs, fs)
      }
      updateZIndex(ss) {
        var ds;
        if ("Person" !== this.meshKind) return;
        const xs = null === (ds = this.lq.uH.RJs(this.eId)) || void 0 === ds ? void 0 : ds.Y_;
        "number" === typeof xs && this.lq.CE.B_.setRenderingGroupId(xs, ss)
      }
      updateOpacity(ss) {
        const ds = this.lq.uH.RJs(this.eId);
        ds && ("number" !== typeof ds.Y_ ? ds.mesh && "ParticleEmitter" !== this.meshKind && (0, vd.d)(ds.mesh, ss) : ed.b.Player.meshApi.updateMeshOpacity(ds.Y_, ss))
      }
    }
    var Cd = xs(42305);
    class Ad {
      constructor(ss, ds) {
        this.eId = ds, this.lq = void 0, this.schema = void 0, this.lq = ss.lq
      }
      initClient(ss) {
        this.schema = ss, this.lq.uH.add([ss.x, ss.y, ss.z], .1, .1, null, null, !1, !1, this.eId), this.lq.uH.R_(this.eId, "smoothToServerPos"), Cd.c.add(this.eId, this.copyOpts())
      }
      onChangeClient(ss) {
        Bd.i.includes(ss) && Cd.c.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        Cd.c.remove(this.eId), this.lq.uH.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: ss,
          volume: ds,
          refDistance: xs,
          maxHearDist: fs,
          rate: Bs
        } = this.schema;
        return {
          soundName: ss,
          volume: ds,
          refDistance: xs,
          maxHearDist: fs,
          rate: Bs
        }
      }
    }
    var zd = xs(2793),
      ld = xs(39501),
      od = xs(8215),
      md = xs(41027),
      Id = xs(2807),
      Qd = xs(41393),
      kd = xs(11193),
      Pd = xs(41731),
      nd = xs(40981),
      Md = xs(2156);
    class td {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.TBs = ss, this.lq = ds, this.setupBudgetMs = xs, this.now = fs, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.UK = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.jR = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const ss of this.promotedSetups) {
            this.promotedSetups.delete(ss);
            const ds = this.queuedSetups.get(ss);
            ds && (this.queuedSetups.delete(ss), this.timedSetup(ds, ss))
          }
        }, this.createStateCallbacks = (0, kd.getStateCallbacks)(ss), this.roomStateCallbacks = this.createStateCallbacks(ss.state), this.roomState = ss.state, this.setupBudgetLeftMs = xs, this.lastRefillMs = fs()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.TBs.onStateChange(this.setUpPromoted), this.lq.on("beforeInputs", this.onFrame), this.lq.on("zE", this.jR)
      }
      setUpQueuedEntities(ss) {
        var ds;
        if ((null === (ds = (0, Id.d)().client.getMsgHandler()) || void 0 === ds ? void 0 : ds.TBs) !== this.TBs) return this.lq.off("beforeInputs", this.onFrame), this.lq.off("zE", this.jR), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (ss && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (Hd().copy(hd, this.lq.uH.JR(this.lq.I5)); this.setupBudgetLeftMs > 0;) {
            const ss = this.nearestQueued(hd);
            if (null === ss) return;
            this.setUpIfQueued(ss), this.setUpPromoted()
          }
      }
      nearestQueued(ss) {
        let ds = null,
          xs = 1 / 0;
        return this.queuedSetups.forEach(((fs, Bs) => {
          const Gs = function(ss, ds) {
            return (ds.x - ss[0]) ** 2 + (ds.y - ss[1]) ** 2 + (ds.z - ss[2]) ** 2
          }(ss, fs);
          (null === ds || Gs < xs) && (ds = Bs, xs = Gs)
        })), ds
      }
      setUpOrQueue(ss, ds) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(ss, ds) ? this.timedSetup(ss, ds) : this.queuedSetups.set(ds, ss)
      }
      mustSetUpNow(ss, ds) {
        const xs = this.lq.B5;
        if (ds === xs) return !0;
        const fs = this.roomState.entities.get(xs);
        return !(!fs || fs.ridingVehicleEId !== ds && fs.followingEId !== ds) || (Dd(ss.type) === Ld.e || (0, Id.d)().getFollowingEntities(ds).length > 0)
      }
      setUpIfQueued(ss) {
        const ds = this.queuedSetups.get(ss);
        ds && (this.queuedSetups.delete(ss), this.timedSetup(ds, ss))
      }
      promoteIfQueued(ss) {
        null !== ss && this.queuedSetups.has(ss) && this.promotedSetups.add(ss)
      }
      timedSetup(ss, ds) {
        const xs = this.now();
        this.setupEntity(ss, ds), this.setupBudgetLeftMs -= this.now() - xs
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.pH(((ss, ds) => {
          this.lq.B5 ? this.setUpOrQueue(ss, ds) : this.deferEntitySetupUntilInitInfo(ss, ds)
        })), this.roomStateCallbacks.entities.rD(((ss, ds) => {
          const xs = this.deferredSetups.get(ds);
          xs && (sd.k.unsubscribe(xs), this.deferredSetups.delete(ds)), this.queuedSetups.delete(ds), this.detach(ds), (0, Id.d)().client.disposeEntity(ds)
        }))
      }
      deferEntitySetupUntilInitInfo(ss, ds) {
        const xs = sd.k.JF("initInfoReceived", (() => {
          this.deferredSetups.delete(ds), this.setUpOrQueue(ss, ds)
        }));
        this.deferredSetups.set(ds, xs), (0, zd.onGameResetOnce)((() => {
          this.deferredSetups.get(ds) === xs && (sd.k.unsubscribe(xs), this.deferredSetups.delete(ds)), (0, Id.d)().updatePositionAndPhysics(this.lq.I5, {
            type: od.p.DEFAULT,
            tier: null
          }, !0), (0, Id.d)().takeHeldPlayerBodySize(this.lq.I5);
          const ss = this.lq.uH.qJs(this.lq.I5);
          ss && (ss.movementType = od.l.NORMAL)
        }))
      }
      setupEntity(ss, ds) {
        const xs = ds === this.lq.B5;
        if (xs)(0, Id.d)().client.ujs(this.lq.I5, null, null);
        else {
          const {
            type: xs
          } = ss, fs = Dd(xs);
          if (void 0 === fs) return void
          function(ss, ds) {
            const xs = String(ss);
            if (sx.has(xs)) return;
            sx.add(xs);
            const fs = xs.length > 80 ? `${xs.slice(0,80)}...` : xs,
              Bs = `No client handler for entity type ${JSON.stringify(fs)}, so entity ${ds} is not set up`;
            console.warn(Bs), (0, Md.reportClientError)("uncaught", Bs, "unknown_entity_type")
          }(xs, ds);
          (0, Id.d)().client.ujs(ds, ss, new fs((0, Id.d)(), ds, xs))
        }
        const fs = this.createStateCallbacks(ss);
        if (xs) return this.setupMapSchemaCallbacks(ds, ss, fs, "armour"), this.setupScalarField(ds, ss, fs, "scale"), this.setupScalarField(ds, ss, fs, "ridingVehicleEId"), this.setupScalarField(ds, ss, fs, "followingEId"), this.setupScalarField(ds, ss, fs, "followingOffset"), void this.setupScalarField(ds, ss, fs, "shouldMatchFollowingEntityRotation");
        for (const Bs of Nd(ss.constructor)) ss[Bs] instanceof fd.MapSchema ? this.setupMapSchemaCallbacks(ds, ss, fs, Bs) : this.setupScalarField(ds, ss, fs, Bs)
      }
      setupMapSchemaCallbacks(ss, ds, xs, fs) {
        const Bs = xs[fs],
          Gs = new Map;
        Bs.pH(((xs, Bs) => {
          if (this.onEntityFieldChange(ss, ds, fs, {
              key: Bs,
              value: xs
            }), !(xs instanceof fd.Schema)) return;
          const Ys = this.createStateCallbacks(xs),
            Xs = [];
          for (const Gs of Nd(xs.constructor)) Xs.push(this.listenForFutureChanges(Ys, Gs, (() => {
            this.onEntityFieldChange(ss, ds, fs, {
              key: Bs,
              value: xs
            })
          })));
          Gs.set(Bs, (() => {
            for (const ss of Xs) ss()
          }))
        })), Bs.rD(((xs, Bs) => {
          var Ys;
          null === (Ys = Gs.get(Bs)) || void 0 === Ys || Ys(), Gs.delete(Bs), this.onEntityFieldChange(ss, ds, fs, {
            key: Bs,
            value: null
          })
        })), this.addDetacher(ss, (() => {
          for (const ss of Gs.values()) ss();
          Gs.clear()
        }))
      }
      setupScalarField(ss, ds, xs, fs) {
        this.onEntityFieldChange(ss, ds, fs, ds[fs]);
        const Bs = this.listenForFutureChanges(xs, fs, (xs => {
          this.onEntityFieldChange(ss, ds, fs, xs)
        }));
        this.addDetacher(ss, Bs)
      }
      addDetacher(ss, ds) {
        let xs = this.detachers.get(ss);
        xs || (xs = [], this.detachers.set(ss, xs)), xs.push(ds)
      }
      detach(ss) {
        for (const xs of null !== (ds = this.detachers.get(ss)) && void 0 !== ds ? ds : []) {
          var ds;
          xs()
        }
        this.detachers.delete(ss)
      }
      listenForFutureChanges(ss, ds, xs) {
        return ss.listen(ds, xs, !1)
      }
      onEntityFieldChange(ss, ds, xs, fs) {
        switch (xs) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(fs);
            const ds = this.lq.uH.vJs((0, ld.c)(ss));
            ds && (ds.ridingVehicleEId = fs);
            break
          }
          case "armour":
            this.handleArmourChange(ss, fs);
            break;
          case "followingEId":
            this.promoteIfQueued(fs), this.handleFollowingEIdChange(ss, ds, fs);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(ss, xs, fs);
            break;
          case "scale":
            this.handleScaleChange(ss, fs);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(ss, fs);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(ss, fs);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(ss, fs);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(ss, xs, fs)
        }(0, Id.d)().client.updateEntityField(ss, xs, fs)
      }
      handleArmourChange(ss, ds) {
        var xs, fs;
        const {
          key: Bs,
          value: Gs
        } = ds;
        (0, ed.v)(ss, Bs, null !== (xs = null === Gs || void 0 === Gs ? void 0 : Gs.itemName) && void 0 !== xs ? xs : null, null !== (fs = null === Gs || void 0 === Gs ? void 0 : Gs.enchantmentTier) && void 0 !== fs ? fs : null)
      }
      handleFollowingEIdChange(ss, ds, xs) {
        const fs = (0, ld.c)(ss),
          Bs = fs === this.lq.I5;
        if (this.lq.uH.S_(fs, this.lq.uH.names.iH), xs) this.lq.uH.S_(fs, "smoothToServerPos"), this.lq.uH.R_(fs, this.lq.uH.names.iH, {
          SK: (0, ld.c)(xs),
          offset: Array.from(ds.followingOffset),
          LBs: ds.shouldMatchFollowingEntityRotation,
          OBs: !0,
          pBs: (ss, fs) => {
            if (Hd().copy(ss, ds.followingOffset), ds.ridingVehicleEId === xs) {
              const ds = (0, ld.c)(xs),
                Bs = (0, Id.d)().getEntityHeading(ds, fs);
              Hd().NL(ss, ss, Hd().ZERO, Bs)
            }
          }
        });
        else if (!Bs) {
          this.lq.uH.tfs(fs, "smoothToServerPos") || this.lq.uH.R_(fs, "smoothToServerPos");
          const ss = this.lq.uH.getState(fs, "smoothToServerPos"),
            ds = this.lq.uH.gjs(fs).position;
          (0, nd.setServerPosition)(ss, ds[0], ds[1], ds[2])
        }
      }
      handleRotationChange(ss, ds, xs) {
        const fs = "xRotation" === ds ? 0 : "yRotation" === ds ? 1 : 2;
        for (const Bs of (0, Id.d)().getFollowingEntities(ss)) {
          const ss = this.lq.uH.getState(Bs, "meshRotation"),
            ds = this.lq.uH.wBs(Bs);
          ss && ds.LBs && (ss.serverSetRotation[fs] = xs)
        }
      }
      handleScaleChange(ss, ds) {
        const xs = (0, ld.c)(ss);
        if (sd.k.EE(`entityScale|${xs}`, ds), xs === this.lq.I5) {
          var fs;
          (0, Id.d)().removeFromEyeHeightCache(xs);
          const ss = this.lq.uH.qJs(this.lq.I5),
            ds = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.physicsState) && void 0 !== fs ? fs : {
              type: od.p.DEFAULT,
              tier: null
            };
          return void(0, Id.d)().updatePositionAndPhysics(this.lq.I5, ds, !1)
        }
        const Bs = (0, Id.d)().getLifeformType(xs);
        if (null === Bs) return;
        const {
          physicsBodyWidth: Gs,
          physicsBodyHeight: Ys
        } = (0, Pd.i)(ds, Bs);
        this.lq.uH.NBs(xs, Gs, Ys, Gs)
      }
      handleBaseRenderHeadingChange(ss, ds) {
        const xs = this.lq.uH.getState(ss, "meshRotation");
        xs && (xs.baseRenderRotation[1] = ds);
        for (const fs of (0, Id.d)().getFollowingEntities(ss)) {
          const ss = this.lq.uH.getState(fs, "meshRotation"),
            xs = this.lq.uH.wBs(fs);
          ss && xs.LBs && (ss.baseRenderRotation[1] = ds)
        }
      }
      handleFollowingOffsetChange(ss, ds) {
        const xs = this.lq.uH.wBs((0, ld.c)(ss));
        if (xs && xs.offset) {
          const ss = ds ? Array.from(ds) : Hd().ZERO;
          xs.offset[0] = ss[0], xs.offset[1] = ss[1], xs.offset[2] = ss[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(ss, ds) {
        const xs = this.lq.uH.wBs((0, ld.c)(ss));
        xs && (xs.LBs = null === ds || void 0 === ds || ds)
      }
      handlePositionChange(ss, ds, xs) {
        if (this.lq.uH.tfs(ss, "smoothToServerPos")) {
          const fs = this.lq.uH.getState(ss, "smoothToServerPos");
          (0, nd.setServerPositionAxis)(fs, jx[ds], xs)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.pH(((ss, ds) => {
          this.allItems[ds] = ss, (0, md.l)(this.lq, ds, [ss.x, ss.y, ss.z], ss.id, {
            amount: ss.amount,
            attributes: JSON.parse(ss.attributes),
            Ls: (0, jd.c)(this.lq).cantPickUpItem(ds),
            size: ss.size,
            predictedAt: (0, Id.d)().client.itemDropPrediction.onServerItemAdded(ds)
          });
          const xs = this.createStateCallbacks(ss);
          for (const fs of Nd(Yd)) this.onItemFieldChange(ds, fs, ss[fs]), this.addDetacher(ds, this.listenForFutureChanges(xs, fs, (ss => {
            this.onItemFieldChange(ds, fs, ss)
          })))
        })), this.roomStateCallbacks.items.rD(((ss, ds) => {
          delete this.allItems[ds], this.detach(ds), (0, Id.d)().client.itemDropPrediction.onServerItemRemoved(ds), this.lq.uH.tfs(ds, this.lq.uH.names.itemState) && this.lq.uH.deleteEntity(ds), (0, jd.c)(this.lq).disposeEntity(ds)
        }))
      }
      onItemFieldChange(ss, ds, xs) {
        if (ds in jx) {
          if (this.lq.uH.tfs(ss, "itemState")) {
            const fs = this.lq.uH.getState(ss, "smoothToServerPos");
            (0, nd.setServerPositionAxis)(fs, jx[ds], xs), (0, Id.d)().client.itemDropPrediction.onServerItemMoved(ss)
          }
          return
        }
        if (!this.lq.uH.tfs(ss, "itemState")) return;
        const fs = this.lq.uH.getState(ss, "itemState");
        "amount" === ds && xs !== fs.amount && (fs.creationTime = Date.now()), fs[ds] = "attributes" === ds ? JSON.parse(xs) : xs
      }
      dispose() {
        if (!this.UK) {
          this.UK = !0, this.lq.off("beforeInputs", this.onFrame), this.lq.off("zE", this.jR), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const ss of this.deferredSetups.values()) sd.k.unsubscribe(ss);
          this.deferredSetups.clear(), this.lq.uH.S_(this.lq.I5, this.lq.uH.names.iH);
          for (const ss in this.allItems) this.lq.uH.deleteEntity(ss), delete this.allItems[ss];
          for (const ss of [...this.detachers.keys()]) this.detach(ss);
          (0, jd.c)(this.lq).clear();
          for (const ss of (0, Id.d)().client.iterateEntityIds())(0, Id.d)().client.disposeEntity(ss)
        }
      }
    }
    const hd = [0, 0, 0];

    function Dd(ss) {
      if ("string" !== typeof ss) return;
      const ds = ss.indexOf("|"),
        xs = -1 === ds ? ss : ss.slice(0, ds),
        fs = xx();
      return Object.hasOwn(fs, xs) ? fs[xs] : void 0
    }
    const sx = new Set;
    const jx = {
      x: 0,
      y: 1,
      z: 2
    };
    let dx = null;

    function xx() {
      return null !== dx || (dx = {
        ...Object.fromEntries(Bd.l.map((ss => {
          const {
            Rr: ds
          } = (0, Qd.c)(ss);
          return [ss, ds]
        }))),
        Pebble: Ld.e,
        Snowball: Ld.e,
        "Snowball Launcher": Ld.e,
        "Reinforced Pebble": Ld.e,
        Bullet: Ld.e,
        "Reinforced Ball": Ld.e,
        Ball: Ld.e,
        Mango: Ld.e,
        "Moonstone Orb": Ld.e,
        ...Object.fromEntries(Jd.v.map((ss => [(0, ud.Dc)(ss), Ld.e]))),
        Arrow: Ld.e,
        "Arrow of Speed": Ld.e,
        "Arrow of Poison": Ld.e,
        "Arrow of Slowness": Ld.e,
        "Arrow of Weakness": Ld.e,
        "Arrow of Knockback": Ld.e,
        "Arrow of Strength": Ld.e,
        "Arrow of Invisibility": Ld.e,
        "Arrow of Jumping": Ld.e,
        "Arrow of Defense": Ld.e,
        "Arrow of Instant Healing": Ld.e,
        "Arrow of Instant Damage": Ld.e,
        "Arrow of Regeneration": Ld.e,
        "Arrow of Haste": Ld.e,
        "Arrow of Shield": Ld.e,
        "Arrow of Double Jump": Ld.e,
        "Arrow of Heat Resistance": Ld.e,
        "Arrow of X-Ray Vision": Ld.e,
        "Arrow of Mining Yield": Ld.e,
        "Arrow of Brain Rot": Ld.e,
        "Arrow of Milk": Ld.e,
        Fireball: Ld.e,
        "Bouncy Bomb": Ld.e,
        RPG: Ld.e,
        "Obby RPG": Ld.e,
        "Super RPG": Ld.e,
        "Grenade Launcher": Ld.e,
        Iceball: Ld.e,
        Coconut: Ld.e,
        "Splash Speed Potion": Ld.e,
        "Splash Defense Potion": Ld.e,
        "Splash Strength Potion": Ld.e,
        "Splash Invisibility Potion": Ld.e,
        "Splash Jump Potion": Ld.e,
        "Splash Knockback Potion": Ld.e,
        "Splash Poison Potion": Ld.e,
        "Splash Speed Potion II": Ld.e,
        "Splash Defense Potion II": Ld.e,
        "Splash Strength Potion II": Ld.e,
        "Splash Jump Potion II": Ld.e,
        "Splash Knockback Potion II": Ld.e,
        "Splash Poison Potion II": Ld.e,
        "Splash Slowness Potion": Ld.e,
        "Splash Slowness Potion II": Ld.e,
        "Splash Weakness Potion": Ld.e,
        "Splash Weakness Potion II": Ld.e,
        "Splash Milk Potion": Ld.e,
        "Splash Instant Damage Potion": Ld.e,
        "Splash Instant Damage Potion II": Ld.e,
        "Splash Instant Healing Potion": Ld.e,
        "Splash Instant Healing Potion II": Ld.e,
        "Splash Regeneration Potion": Ld.e,
        "Splash Regeneration Potion II": Ld.e,
        "Splash Haste Potion": Ld.e,
        "Splash Haste Potion II": Ld.e,
        "Splash Shield Potion": Ld.e,
        "Splash Shield Potion II": Ld.e,
        "Splash Double Jump Potion": Ld.e,
        "Splash Heat Resistance Potion": Ld.e,
        "Splash X-Ray Vision Potion": Ld.e,
        "Splash Mining Yield Potion": Ld.e,
        "Splash Mining Yield Potion II": Ld.e,
        "Splash Brain Rot Potion": Ld.e,
        "Yellow Paintball Gun": Ld.e,
        "White Paintball Gun": Ld.e,
        "Red Paintball Gun": Ld.e,
        "Purple Paintball Gun": Ld.e,
        "Pink Paintball Gun": Ld.e,
        "Orange Paintball Gun": Ld.e,
        "Magenta Paintball Gun": Ld.e,
        "Lime Paintball Gun": Ld.e,
        "Light Gray Paintball Gun": Ld.e,
        "Light Blue Paintball Gun": Ld.e,
        "Green Paintball Gun": Ld.e,
        "Gray Paintball Gun": Ld.e,
        "Cyan Paintball Gun": Ld.e,
        "Brown Paintball Gun": Ld.e,
        "Blue Paintball Gun": Ld.e,
        "Black Paintball Gun": Ld.e,
        "Yellow Heavy Paintball Gun": Ld.e,
        "White Heavy Paintball Gun": Ld.e,
        "Red Heavy Paintball Gun": Ld.e,
        "Purple Heavy Paintball Gun": Ld.e,
        "Pink Heavy Paintball Gun": Ld.e,
        "Orange Heavy Paintball Gun": Ld.e,
        "Magenta Heavy Paintball Gun": Ld.e,
        "Lime Heavy Paintball Gun": Ld.e,
        "Light Gray Heavy Paintball Gun": Ld.e,
        "Light Blue Heavy Paintball Gun": Ld.e,
        "Green Heavy Paintball Gun": Ld.e,
        "Gray Heavy Paintball Gun": Ld.e,
        "Cyan Heavy Paintball Gun": Ld.e,
        "Brown Heavy Paintball Gun": Ld.e,
        "Blue Heavy Paintball Gun": Ld.e,
        "Black Heavy Paintball Gun": Ld.e,
        "Toxin Ball": Ld.e,
        "Splash Aura XP Potion": Ld.e,
        "Splash Aura XP Potion II": Ld.e,
        "Arrow of Aura XP": Ld.e,
        Firecracker: Ld.e,
        "Rainbow Firecracker": Ld.e,
        "White Firecracker": Ld.e,
        "Orange Firecracker": Ld.e,
        "Magenta Firecracker": Ld.e,
        "Light Blue Firecracker": Ld.e,
        "Yellow Firecracker": Ld.e,
        "Lime Firecracker": Ld.e,
        "Pink Firecracker": Ld.e,
        "Gray Firecracker": Ld.e,
        "Light Gray Firecracker": Ld.e,
        "Cyan Firecracker": Ld.e,
        "Purple Firecracker": Ld.e,
        "Blue Firecracker": Ld.e,
        "Brown Firecracker": Ld.e,
        "Green Firecracker": Ld.e,
        "Red Firecracker": Ld.e,
        "Black Firecracker": Ld.e,
        "Firecracker Pebble": Ld.e,
        "Rainbow Firecracker Pebble": Ld.e,
        "White Firecracker Pebble": Ld.e,
        "Orange Firecracker Pebble": Ld.e,
        "Magenta Firecracker Pebble": Ld.e,
        "Light Blue Firecracker Pebble": Ld.e,
        "Yellow Firecracker Pebble": Ld.e,
        "Lime Firecracker Pebble": Ld.e,
        "Pink Firecracker Pebble": Ld.e,
        "Gray Firecracker Pebble": Ld.e,
        "Light Gray Firecracker Pebble": Ld.e,
        "Cyan Firecracker Pebble": Ld.e,
        "Purple Firecracker Pebble": Ld.e,
        "Blue Firecracker Pebble": Ld.e,
        "Brown Firecracker Pebble": Ld.e,
        "Green Firecracker Pebble": Ld.e,
        "Red Firecracker Pebble": Ld.e,
        "Black Firecracker Pebble": Ld.e,
        "Blinding Pebble": Ld.e,
        Poop: Ld.e,
        "Wood Boomerang": Ld.e,
        "Stone Boomerang": Ld.e,
        "Iron Boomerang": Ld.e,
        "Gold Boomerang": Ld.e,
        "Diamond Boomerang": Ld.e,
        "Amethite Boomerang": Ld.e,
        "Magmasteel Boomerang": Ld.e,
        "Rubellite Boomerang": Ld.e,
        "Serpentite Boomerang": Ld.e,
        "Moonstone Boomerang": Ld.e,
        "67 Base Projectile": Ld.e,
        "67 Boosted Projectile": Ld.e,
        "Capitano Grenade": Ld.e,
        "Scatter Pellet": Ld.e,
        "Lucky Bomb": Ld.e,
        "Unlucky Bomb": Ld.e,
        "Swap Orb": Ld.e,
        Mesh: Zd,
        AudioEntity: Ad
      }), dx
    }
  },
  42354: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      f: () => Ys
    });
    var fs = xs(744),
      Bs = xs(40958);
    const Gs = 4e4;
    class Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = ss, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(ss, ds, xs) {
        const Gs = (0, fs.ab)(ss),
          Ys = (0, fs.ab)(ds),
          Xs = (0, fs.ab)(xs),
          rs = this.now();
        if (Gs !== this.lastChunkX || Ys !== this.lastChunkY || Xs !== this.lastChunkZ) {
          this.lastChunkX = Gs, this.lastChunkY = Ys, this.lastChunkZ = Xs, this.lastChunkId = (0, Bs.b)(Gs, Ys, Xs), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, rs);
          for (const [ss, ds] of this.editedAt) {
            if (ds >= rs - 3e5) break;
            this.editedAt.delete(ss)
          }
        } else this.editedAt.set(this.lastChunkId, rs)
      }
      chunksEditedSince(ss) {
        const ds = [];
        for (const [xs, fs] of this.editedAt) fs >= ss && ds.push(xs);
        return ds
      }
    }
  },
  42389: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Lj,
      f: () => mj,
      j: () => Tj,
      k: () => Ij
    });
    var fs = xs(2793),
      Bs = xs(10831),
      Gs = xs(39860),
      Ys = xs(39864),
      Xs = xs(1755),
      rs = xs(39486),
      Es = xs(42305),
      qs = xs(42288),
      Ns = xs(2912),
      Ks = xs(41106),
      ws = xs(42396),
      Ls = xs(776),
      Vs = xs(447),
      Fs = xs(19),
      is = xs(2396),
      Os = xs(3878),
      ps = xs(31),
      us = xs(2330),
      gs = xs(2304),
      es = xs(4734);
    class Rs {
      constructor(ss) {
        this.storeForMs = ss, this.clicks = new es.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const ss = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < ss;) this.clicks.dequeue()
      }
      getNumClicksInMs(ss) {
        let ds = 0;
        return this.clicks.forEach((xs => {
          xs > Date.now() - ss && ds++
        })), ds
      }
      getMaxClickSeparationInMs(ss) {
        if (0 === this.clicks.size) return this.storeForMs;
        let ds = 0,
          xs = Date.now() - ss;
        this.clicks.forEach((fs => {
          fs < Date.now() - ss || (ds = Math.max(ds, Math.abs(fs - xs)), xs = fs)
        }));
        const fs = Math.abs(Date.now() - xs);
        return Math.max(ds, fs)
      }
    }
    class Ss {
      constructor(ss) {
        this.storeForMs = ss, this.clickDownDurations = new es.d
      }
      registerClickDownDuration(ss) {
        this.clickDownDurations.enqueue({
          dur: ss,
          atTime: Date.now()
        });
        const ds = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < ds;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(ss) {
        if (ss > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let ds = 0,
          xs = 0;
        return this.clickDownDurations.forEach((fs => {
          fs.atTime > Date.now() - ss && (ds++, xs = Math.max(xs, fs.dur))
        })), `${ds}:${xs}`
      }
    }
    var bs = xs(39662),
      Ws = xs(42404),
      cs = xs(16),
      Hs = xs(2807),
      vs = xs(1621),
      Us = xs(3840),
      Ts = xs(5836),
      ys = xs(803),
      Zs = xs(41401),
      Cs = xs(41634),
      As = xs(744),
      zs = xs(39657),
      as = xs(8),
      ls = xs(11351),
      os = xs(439),
      ms = xs(856),
      Is = xs(42407),
      Qs = xs(42413),
      ks = xs(42419),
      Ps = xs(41440),
      ns = xs(42429),
      Ms = xs(41334),
      ts = xs(5275),
      hs = xs(1956),
      Ds = xs(3872),
      sj = xs(4348),
      jj = xs(39444),
      dj = xs(39452),
      xj = xs(42425),
      fj = xs(41192);
    const Jj = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function Bj() {
      var ss, ds;
      return !(null === (ss = (0, Hs.d)().client) || void 0 === ss || null === (ds = ss.freeCameraController) || void 0 === ds || !ds.movesFly())
    }

    function Gj(ss) {
      const ds = ss.on.bind(ss);
      ss.on = (ss, xs) => {
        us.F.has(ss) ? ds(ss, xs) : ds(ss, (ds => {
          var fs;
          return null !== (fs = (0, Hs.d)().client) && void 0 !== fs && fs.isReplayMode() ? function(ss) {
            return ss in Jj
          }(ss) && Bj() ? xs(ds) : void 0 : xs(ds)
        }))
      }
    }
    const Yj = 5e3,
      Xj = 1;
    let rj, Ej = Xj,
      qj = 0;
    const Nj = !0;
    let Kj = Nj;
    is.c.subscribe("_ignoreBasicBoards", (ss => {
      Kj = ss
    })), (0, fs.onGameReset)((() => {
      Kj = Nj
    }));
    let wj = null;
    const Lj = () => wj;
    let Vj, Fj, ij;
    var Oj, pj, uj, gj, ej, Rj, Sj, bj, Wj;
    const cj = [221, 0, 1, "h", "c", "a", 9, 7, "e", "f", 111, 8, 255, "length", 174, 29, 206, 145, "undefined", void 0, 4, 32, 2, 63, 6, "fromCodePoint", 12, "push", 21, "b", 162, 91, 8191, 88, 13, 14, 3, 204, "g", 40, "d", 5, 76, 191, 187, 60, 141, 51, 37, !0, 104, !1, 58, 177, 216, 54, 232, 69, 171, 154, 159, 129, 239, 210, 108, 173, 227];

    function Hj(...ss) {
      return ss[cj[13]] = cj[2], typeof gj !== cj[18] && gj ? (new gj).decode(new ej(ss[cj[1]])) : typeof Rj !== cj[18] && Rj ? Rj.from(ss[cj[1]]).toString("utf-8") : Wj(ss[cj[1]])
    }

    function vj() {}

    function Uj() {
      Uj = function() {}
    }

    function Tj(ss) {
      function ds() {
        return ss.uH.dBs(ss.I5)
      }
      Gj(ss.inputs.down), Gj(ss.inputs.up);
      for (const fs of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const ds = (ds, xs) => {
          var Bs, Gs;
          if (Bj()) {
            var Ys;
            const Bs = Jj[fs];
            var Xs, rs;
            if (Bs) null === (Xs = (0, Hs.d)().client) || void 0 === Xs || null === (rs = Xs.freeCameraController) || void 0 === rs || rs.handlefreeCamKeyPress(Bs, ds, xs);
            return void(xs || null !== (Ys = (0, Hs.d)().client) && void 0 !== Ys && Ys.isReplayMode() || (ss.uH.GBs()[fs] = !1))
          }
          if (null !== (Bs = (0, Hs.d)().client) && void 0 !== Bs && null !== (Gs = Bs.freeCameraController) && void 0 !== Gs && Gs.isKeyPressOverriden(ds)) return;
          ss.uH.GBs()[fs] = xs
        };
        ss.inputs.down.on(fs, (ss => ds(ss, !0))), ss.inputs.up.on(fs, (ss => ds(ss, !1)))
      }
      ss.inputs.down.on("crouch", (() => {
        if (Bj()) return;
        if (!ss.oR.canCrouch) return;
        const ds = ss.uH.GBs();
        cs.c.get("clientEscMenuOptions").crouchIsToggle && (ds.crouchToggled = !ds.crouchToggled && !ds.padSneakToggled), ds.padSneakToggled = !1
      }));
      const xs = () => {
        const ss = ds();
        ss.isGun() && ss.inaccuracyCalculator.jump()
      };
      ss.inputs.down.on("jump", (ss => {
        Bj() || (xs(), Vj(ss))
      }));
      for (const fs of us.o) ss.inputs.down.on(fs, (ss => {
        var ds, xs;
        null !== (ds = (0, Hs.d)().client) && void 0 !== ds && null !== (xs = ds.freeCameraController) && void 0 !== xs && xs.handlefreeCamKeyPress(fs, ss, !0) && (ss.preventDefault(), ss.stopPropagation())
      })), ss.inputs.up.on(fs, (ss => {
        var ds, xs;
        null !== (ds = (0, Hs.d)().client) && void 0 !== ds && null !== (xs = ds.freeCameraController) && void 0 !== xs && xs.handlefreeCamKeyPress(fs, ss, !1) && (ss.preventDefault(), ss.stopPropagation())
      }));
      ss.inputs.down.on("recordGame", (() => {
        var ss, ds;
        null === (ss = (0, Hs.d)().client) || void 0 === ss || null === (ds = ss.gameRecorder) || void 0 === ds || ds.toggleRecording()
      })), ss.inputs.down.on("recordClip", (() => {
        var ss, ds;
        (0, bs.b)() || null === (ss = (0, Hs.d)().client) || void 0 === ss || null === (ds = ss.gameRecorder) || void 0 === ds || ds.saveClip()
      }));
      for (const fs of us.F) ss.inputs.down.on(fs, (() => {
        var ss;
        if ((0, Ws.c)()) return;
        if ("replayViewerOpen" === fs) return void Fs.k.EE("replayViewer|requested", "toggle");
        const ds = null === (ss = (0, Hs.d)().client) || void 0 === ss ? void 0 : ss.gameReplayer;
        ((0, bs.b)() || null !== ds && void 0 !== ds && ds.isReplayMode()) && (null === ds || void 0 === ds || ds.handleAction(fs))
      }));
      const Xs = new Rs(3e4),
        Ks = new Ss(4e4);
      let ws = 0;
      const ps = ss => {
          let ds = 0,
            xs = null;
          const fs = ds => null !== ds && ds === xs && (xs = null, ss(), !0);
          return {
            press: () => (ds++, (0, Is.e)() || (fs(xs), xs = ds), ds),
            owns: ss => ss === xs,
            release: fs
          }
        },
        es = (ss, xs) => {
          xs && Ij(Ls.d.TouchDownFirePrimary), ss ? ls() : ((0, Cs.c)(), ds().tBs()), xs || Ij(Ls.d.DownFirePrimary), mj(!0), Xs.click();
          const Bs = Xs.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Gs = Xs.getMaxClickSeparationInMs(1e4) < 20,
            Ys = Xs.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (Bs || Gs || Ys) {
            let ss;
            if (Bs) ss = 30;
            else if (Gs) ss = 50;
            else {
              if (!Ys) throw new Error("???");
              ss = 70
            }(0, fs.sendColyMessage)(Ns.Lk, ss)
          }
        },
        Ts = new Qs.c,
        ys = ps((() => {
          Qs.c.stopRunning();
          const ss = Date.now() - ws;
          Ks.registerClickDownDuration(ss), ds().kBs(), Ij(Ls.d.UpFirePrimary), mj(!1);
          const xs = Ks.clickDownDurationsCheck(4e4);
          (0, fs.sendColyMessage)(Ns.Vg, xs)
        }));
      let Zs = 0;
      ss.inputs.down.on("primary-fire", (function(ss) {
        Zs = ys.press(), ys.owns(Zs) && (ws = Date.now(), Math.abs(performance.now() - ss.timeStamp) > 5e3 || (es(ss.altKey, "changedTouches" in ss), Vj(ss)))
      })), ss.inputs.up.on("primary-fire", (function(ss) {
        ys.release(Zs) && Vj(ss, !0)
      }));
      const As = () => {
          ds().jKs(), Ij(Ls.d.DownFireSecondary), mj(!0), ss.Zfs && !ss.Zfs.position && (0, qs.e)()
        },
        zs = ps((() => {
          ds().QBs(), Ij(Ls.d.UpFireSecondary), mj(!1)
        }));
      let as = 0;
      ss.inputs.down.on("alt-fire", (function(ss) {
        as = zs.press(), zs.owns(as) && (As(), Vj(ss))
      })), ss.inputs.up.on("alt-fire", (function(ss) {
        zs.release(as) && Vj(ss, !0)
      }));
      const ls = () => ds().fKs();
      ss.inputs.down.on("mid-fire", (() => {
        (0, Is.e)() || ls()
      }));
      const ns = ss => {
          (0, fs.sendColyMessage)(Ns.hi, ss, !0)
        },
        rj = ss => {
          (0, fs.sendColyMessage)(Ns.ji, {
            gr: ss,
            er: Nj()
          }, !0)
        };
      for (const fs of ["SpecialAction1", "SpecialAction2"]) ss.inputs.down.on(fs, (() => {
        ns(fs)
      })), ss.inputs.up.on(fs, (() => {
        rj(fs)
      }));
      const qj = () => {
        const ss = ds();
        ss.isGun() && ss.reload(Date.now())
      };
      ss.inputs.down.on("ReloadGun", qj);
      const Nj = () => {
        let ds = "a";
        return ss.physics.testSolid.toString().includes("BN") || (ds = "b"), ds
      };
      ss.inputs.down.on("OpenInventory", (ss => {
        (0, hs.H)() || ss.preventDefault(), (0, hs.U)(ss, "inventory", (0, ks.b)((0, Hs.e)()))
      })), ss.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const Kj = ss => {
        Fs.k.EE("DropItemKeyPressed", ss)
      };
      ss.inputs.down.on("DropItem", (() => {
        Kj(ss.uH.GBs().crouch)
      })), ss.inputs.down.on("OpenShop", (ds => {
        (0, bs.b)() || "inGame" === cs.c.get("gameState") && (0, hs.T)(ds, Vs.u.SHOP, !(0, Bs.b)(ss.oR.shopInfo))
      })), ss.inputs.down.on("OpenLobbyLeaderboard", (ds => {
        (0, bs.b)() || "inGame" === cs.c.get("gameState") && (0, hs.W)(ds, (0, xj.d)(ss.oR), (0, Ds.t)())
      })), ss.inputs.down.on("HideUi", (() => {
        Fs.k.EE("showUi", !1)
      })), ss.inputs.up.on("HideUi", (() => {
        Fs.k.EE("showUi", !0)
      }));
      const Lj = ss => {
        0 === ss && (ss = 10), Fs.k.EE("setSelectedInventorySlotI", ss - 1), Fs.k.EE("numkeyPressed", ss)
      };
      for (let fs = 1; fs <= 10; fs++) ss.inputs.down.on("HotBarSlot" + fs.toString(), (() => {
        Lj(fs)
      }));
      ss.inputs.down.on("OpenTasksAndLeaderboard", (ds => {
        const xs = (0, Ds.v)();
        xs ? (0, hs.Z)(ds, !0, xs) : (0, hs.U)(ds, "retentionFeatures", !(!ss.oR._tasks && !ss.oR._availableLeaderboards))
      })), ss.inputs.down.on("OpenCodeEditor", (ds => {
        (0, hs.Z)(ds, (0, Us.b)((0, vs.d)()), (() => {
          (0, Us.g)(ss.uH.JR(ss.I5), "key")
        }))
      })), ss.inputs.bind("ToggleFullCoordinateOverlay", "F3"), ss.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Fs.k.EE("toggleFullCoordinateOverlay")
      }));
      const ij = () => {
        (0, Hs.d)().client.cameraController.swapCameraZoom()
      };
      ss.inputs.down.on("SwapCameraZoom", ij), ss.inputs.down.on("OpenInviteLink", Os.f), ss.inputs.bind("Y", "KeyY"), ss.inputs.down.on("Y", (ss => {
        (0, bs.b)() || Fs.k.EE("YKeyPressed")
      })), ss.inputs.bind("X", "KeyX"), ss.inputs.down.on("X", (ss => {
        (0, bs.b)() || Fs.k.EE("XKeyPressed")
      })), ss.inputs.down.on("OpenEmoteWheel", (() => {
        Fs.k.EE("requestEmoteWheelHoldOpen")
      })), ss.inputs.up.on("OpenEmoteWheel", (() => {
        Fs.k.EE("requestEmoteWheelHoldRelease")
      })), ss.inputs.down.on("Zoom", (() => {
        "inGame" === cs.c.get("gameState") && (0, Hs.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), ss.inputs.up.on("Zoom", (() => {
        (0, Hs.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), yj();
      const Oj = ss => function() {
        return Fj(), ss(...arguments)
      };

      function pj(ss) {
        "inGame" !== cs.c.get("gameState") || (0, hs.w)() || (Fs.k.EE("ctrlCrouchWithoutFullscreen"), ss.preventDefault())
      }
      wj = {
        primaryFireDown: Oj((ss => {
          const ds = ys.press();
          return ys.owns(ds) && (ws = Date.now(), es(!1, !1), ss && Ts.start()), ds
        })),
        primaryFireUp: Oj((ss => {
          ys.release(ss)
        })),
        altFireDown: Oj((() => {
          const ss = zs.press();
          return zs.owns(ss) && As(), ss
        })),
        altFireUp: Oj((ss => {
          zs.release(ss)
        })),
        jumpDown: Oj(xs),
        specialActionDown: Oj(ns),
        specialActionUp: Oj(rj),
        reloadGun: Oj(qj),
        dropItem: Oj(Kj),
        swapCameraZoom: Oj(ij),
        zoom: Oj((ss => {
          (0, Hs.d)().client.cameraController.setZoomKeyHeld("pad", ss)
        })),
        pickBlock: Oj(ls)
      }, ss.inputs.down.on("ctrlCrouch", pj), ss.inputs.up.on("ctrlCrouch", pj), ss.inputs.bind("ctrlCrouch", "ControlLeft");
      const uj = ss => {
        "inGame" === cs.c.get("gameState") && ss.ctrlKey && !(0, hs.w)() && ss.preventDefault()
      };
      document.addEventListener("keydown", uj), document.addEventListener("keyup", uj), document.addEventListener("keypress", uj), ss.inputs.bind("Alt", "AltLeft", "AltRight"), ss.inputs.down.on("Alt", (ss => {
        ss.preventDefault()
      }));
      const gj = ds => (0, Ms.k)(ss, ds),
        ej = ds => (0, Ms.m)(ss, ds),
        Rj = [0, 0, 0],
        Sj = [0, 0, 1];
      ss.on("afterRender", (ds => {
        dj.o.frame(ds, ss.camera.heading, ss.camera.pitch, dj.i.drawn), (0, Gs.g)(ss.camera.heading), (0, Ys.e)(ss.camera.heading), (0, Ms.n)(ss, Rj, Sj), (0, Hs.d)().client.triggerGameCallback("onAfterRender", ds, {
          cameraHeading: ss.camera.heading,
          cameraPitch: ss.camera.pitch,
          cameraPosition: Rj,
          cameraDirection: Sj,
          tanHalfFovX: (0, Ms.e)(ss),
          tanHalfFovY: Math.tan(ss.CE.Lds().fov / 2),
          screenBandPct: {
            x: ts.d,
            y: (0, ts.l)()
          },
          projectWorldPosToScreenPos: gj,
          projectWorldPosToViewport: ej
        })
      })), ss.camera.q4 = (0, jj.startLookDebug)("js"), ss.inputs.I3 = jj.noteLookDroppedCopy, (0, sj.p)("remesh") && (0, fj.l)(ss), ss.on("beforeInputs", (() => {
        if ((0, Ws.c)()) return ss.inputs.fjs.dx = 0, void(ss.inputs.fjs.dy = 0);
        if (ss.camera.fjs.dx += ss.inputs.fjs.dx, ss.camera.fjs.dy += ss.inputs.fjs.dy, 0 !== ss.inputs.fjs.dx || 0 !== ss.inputs.fjs.dy) {
          ss.uH.getState(ss.I5, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        ss.inputs.fjs.dx = 0, ss.inputs.fjs.dy = 0
      }));
      let bj = 0;
      const Wj = [0, 0, 0],
        cj = [0, 0, 0],
        Hj = {
          base: Wj,
          max: cj
        },
        vj = ss => {
          const ds = ms.e.droppedBlockSize / 2;
          return [0, 1, 2].every((xs => ss[xs] >= Wj[xs] - ds && ss[xs] <= cj[xs] + ds))
        };
      ss.on("zE", (function(ds) {
        Fs.k.EE("noaTick", ds);
        const xs = (0, Hs.d)().client;
        if (xs.triggerGameCallback("zE", ds), xs.isClientGameSessionActive()) try {
          Es.c.zE(ds)
        } catch (Ys) {
          console.error("Error ticking audio entities", Ys)
        }
        if (!ss.uH.sBs(ss.I5).isAlive) return;
        Date.now() - bj > 9e3 && (! function() {
          const ss = (0, Hs.e)();
          "number" === typeof ss.oR.speedMultiplier && "number" === typeof ss.oR.jumpAmount && (0, fs.sendColyMessage)(Ns.Ii, {
            tY: (0, os.f)(ss.oR.speedMultiplier),
            hY: (0, os.c)(ss.oR.jumpAmount),
            DY: (0, os.f)(ss.oR.crouchingSpeed),
            sX: (0, os.f)(ss.oR.walkingSpeed),
            jX: (0, os.f)(ss.oR.runningSpeed),
            dX: (0, os.c)(ss.Sfs),
            xX: ss.uH.qJs(ss.I5).jumpForce,
            fX: ss.uH.gjs(1).width,
            JX: ss.uH.gjs(1).height,
            BX: ss.uH.Uss(1).BX
          }, !0)
        }(), bj = Date.now());
        const Bs = ss.uH.GBs();
        if ((Bs.jump || Bs.forward || Bs.backward || Bs.left || Bs.right || Bs.sprint) && Fs.k.EE("usedKeyboard"), ss.uH.ZJs(ss.I5) && !0 === ss.oR.canPickUpItems) {
          const ds = ss.uH.JR(ss.I5),
            xs = (0, gs.t)(Ej),
            Bs = (0, gs.u)(Ej);
          Wj[0] = ds[0] - xs, Wj[1] = ds[1] - .6 * Bs, Wj[2] = ds[2] - xs, cj[0] = ds[0] + xs, cj[1] = ds[1] + ms.e.gV + .6 * Bs, cj[2] = ds[2] + xs;
          const Gs = ss.uH.rqs(Hj, ss.uH.names.autoRotate),
            {
              itemDropPrediction: Ys
            } = (0, Hs.d)().client,
            Xs = fs.offlineInputReplay.holdsInput();
          if (Gs.length > 0)
            for (const Es of Gs) {
              const ds = ss.uH.getState(Es, "itemState");
              if (void 0 === ds || Date.now() - ds.creationTime < 500) continue;
              let xs = Es,
                Bs = null;
              if (ds.Ls) {
                const ss = Ys.pickupTarget(Es, vj, Xs);
                if (null === ss) continue;
                ({
                  hX: xs,
                  jr: Bs
                } = ss)
              }
              const Gs = ss.uH.getState(xs, "itemState");
              if (Gs.Ls && null === Bs) continue;
              let Ks = 0,
                ws = null,
                Ls = !1;
              if (0 === Gs.amount) Ls = !0;
              else {
                const {
                  amountPickedUp: ds
                } = ss.uH.TJs(ss.I5).pickUpItem({
                  name: Gs.name,
                  typeObj: Gs.typeObj,
                  amount: Gs.amount,
                  attributes: Gs.attributes
                });
                if (Ks = ds, 0 === Ks) continue;
                ws = Ps.b.pickUp(Gs, Ks), Gs.amount -= Ks, Gs.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Gs.amount ? Ls = !0 : Gs.creationTime = Date.now() + Yj
              }
              const Vs = (0, Hs.d)().client.inventoryPrediction.record(ws);
              (0, fs.sendColyMessage)(Ns.ai, {
                hX: null === Bs ? xs : "",
                DX: Ks,
                sr: qs.d,
                uB: Vs,
                jr: Bs
              }, !0), Ls && (Xs && Ys.onPickedUpOffline(xs, Vs, Bs), null === Bs && ss.uH.deleteEntity(xs));
              rs.b.play("pickUp", ms.e.pickupSoundVol).rate(1 + Math.random() * ms.e.pickupSoundRateVariation)
            }
        }
        if (!ss.uH.RJs(ss.I5)) return;
        const Gs = ss.inputs.fjs.VJs;
        if (0 !== Gs) {
          const ds = Gs > 0 ? 1 : -1;
          ss.inputs.state["mid-fire"] || ss.inputs.state.Alt || !ss.oR.useInventory ? (ss.inputs.state["mid-fire"] && Fs.k.EE("requestEmoteWheelClose"), (0, Hs.d)().client.cameraController.handleScrollZoom(ds)) : Fs.k.EE("ScrollInventorySlot", ds)
        }
      })), is.c.subscribe("droppedItemScale", (ss => {
        Ej = "number" === typeof ss && isFinite(ss) ? ss : Xj
      }))
    }

    function yj() {
      const ss = (0, Hs.e)();
      if (ss)
        for (const ds in us.v) {
          ss.inputs.unbind(ds);
          for (const xs of us.v[ds]) ss.inputs.bind(ds, xs)
        }
    }
    Uj(Oj = {}, pj = ['1lFYi*@@wvsJd:Emk"p=%C1Vku!f<5ng[SnV', 'J=r/y[dd,8ecl"$F1RMmy*YpC.auLUGw|y@S8{L', "?[6OK{r0%_T(>B|FqULn^lf8iC82g:sm/wj=|?omZ", 'S^x//G{V!"9]qj9R0W<', "64UpR&CI(4:1c[:S8=VuE0%%I.:1L", '^h|^.{;;os)PWU[0&o[ax5lpD_pp@EU84(=V$?^JXf@RO"V', "A%G^kiN{t4vn|0#(@(k?j5b/J%$N+X$0NqOz_%:2^C@RZEBS0^Bu;U%)3fD", "p}}n<yf{(ydo/h`SD([_{7#2O", "G`M^riAdis7:0~m=?^6u~6MVgsmySc0gJUvxc/]2CX/!0B`RK/oaiQ<m&lO^A", '|H?ngDlJui}{s2/I1T~Oa[amI.qno"yq^^h', "tQJ=diw8Ha", "9lb=[CvV%[q+,]3~rQ/_#?e7FfO:,{=Eh`1xgIL", "F`AmfzT0IdY:$O", 'C4i9r+`btX.eT}{g,XmOg@dRTH^]<ZX(593anzNMEuZC*"V', "0o}cU5[<xX3y}hG~m7$^|z5A", "=giuFo`)+BwB|6wrXuumm^,2OsWg,{d", "J)7b8&PQh", "xTjZb~xJ[lj]UtrtmA", '9F(1{i_AqszP[}pIknB+;xg0euV^QRU2#_l9"~Sx?%K43XGwpL', "K/=Ve&bdQfHCU]iM#l{(U{HHf.`BGSG~ESTihymmT_k}:Uu", 't7{z")wM(r,Y*"wq', '1wqcTgt_yl91CesFNn.1W{Om(4/{T:J.h"Ym=D~J6H|8l"$7Fg@Sd', "OOL?P)]Q8^U9kXrG^S,Vg6idxyQ(P6H", 'N}(x`%7,Y[j_2t,tUo|96o4M@d=ixc}S0o]c2~9AVC~wL"}7_^Kw2', "{uk^N;:Cid/P$cM8vWz:+x0)s_p%lh(=*}2b}]ymtym:d}%g+/{iJ", 'Wqo_}*+2B"$5`BYr|HCYV_P26Jrg~c%r<0@V', "m)(wlCQ<jWAk:UB", "H0$/>~qVO8U9Q<", "8^m(kjtVJ^3", "Y/+_BxyWfB?2j<ISOcpV", "iuAnh7L", "rU;pxy~<1y}Byg8MZoPnh}N)N^Ip]R#E~WqO", '8=KOV_*7ui:Qs";S2`~i,)dR24o"2hk7Cr;c)]uA', "64+x++SE`H)l:UNJ2U%+r~EPna}O?kf", 'S`Yun[N=?%"i/~S(5//x#&{{+lndEtyF:l!YYosx[y!0mg_(q)ub~DR8Z', "Nrt1^1L", "LQX=V,JEv^E}Wt|7@/0:__o,`rg(]daSK4/_!_66hu#xA", 'a)b=:xDM%"8:;t_7Tq+x)QoWW4tC4}p737gxq~&Wa._2d}$=', 'YQ^w:5lJAu/JIXMGw7>+?9g58uw73h$(u`;+]_N%4"S', "(=_iI%dRA!l9AZ*tQWh", '34GuC/AM*)2d;SPIloIt")mmY%q}~gB', "AOi+Pi/dJWNYuEbRYu~i2p#p]d~iX]QS6.R^BE+I{C?v3h%=lTwnd{E<", '_.R&m6yJVaEtiC[m%hw+j&zJ5%"hpXYJ672mR)mmi.8;]~8MA%h', "AWZit)E2O", "S=;(y1V>Y!zJpja", "bXa/sGBCC.c{Dcw=RoG^qpj)DHM2`<Am3rOZ.X_%fX?B9[:SbB)^7^F<", 'sITa8&_05"zr7R]~zImVk5WCpud;btsr0/,9#~?b%"FBA', "iqE1n_1/2dLb|}Uw([G(<*9d=!./stAq6)T+`]r6V", "{yI^9;~PF.pv.h", "v)i+^7XqGCSn2h[M8/]ptUC2O", "8x6+=I[<", ';n:^Fb,IXX&cukQI#X)/K)b)"![', "KU0Y&{/A6J^9,cn2gSs9U[9%PJf.NCV8)L", "WW,w(peC}!rm|h", "7hJbS9^Cm!Y:lhh2Cqp_I0Vd?W", "zh,U=p%6y_?:$}#Fsyr^}bdVb46O$2/tDu0:e?L", "6.]wiCeCVa;OkU>=G.rt=XKHOdwid}+~;/?/m", "w=/=$p=0h", "z^!=s*`duy}w}j4EA)UOV,YWA[q/2hn2r^Gm8X<JW4.;mBPt[SHn/cL", "PfX=z1IWe8s%!cO2|}J1<}<C1X4vc:[FXrL^m", "}.CHM9nEg8_PKB>=c)I9Vi%=5^Z/6Br.JA", "s^9YNiEWg^CPsOZ~).SbPjcbgdp", "XhNYt6;=cJtt:jA`RqY^%*L", '^Ii+?Dfbc"(ty{|kn[lnKI/6}W1%6<72>}+Vf5LE,8.;26XM~r*_|z>A=Jc', "yX&pzgEP[y:1[:^(~)&Oq65AV", "oq&UH;Qm%_#Z_:o~iX;+%*N)cJ.+XC/7!w8::}_%T_Lb0BAJZUH&f{mJn", 'GgK(}o4d0[~!rkSM.JG+D:sWr!}9b"W8(.t1Gb]p%JtnA', '`o(=);,7=JH.0Sy=?I0=Wx^mr"^9$}|0xlJ1?c$Vq.', '7"ExS^+Cvd!12ku', 'aUbY*+!W"JrrcO', '"^6uN59V$rwixRU2^WYm2I/@SBX1ZZ', "&wQVw9@MFfvCwzNwL=Gc]z)de^vC8~X0G)A", "Y[x_Jz(Jb..:Qe7rs/oSS@<m3HN0IUNwE[Am[70)e[m:~<tFQS<b2~<]wvi", "sXGp7Dy2E)Ihw~>=", "2Y%(`P!J[yL:>]PG=^V^kzlI8[>NL", ')4paEIEEk"^+Nh$FJA', "2Qz2lB:s", ";oQy+:%Y", "wM)@u`Z.", "n>Em|(pF", "D*FPK!vH", "ru/.|:E", "wCQyy:NY", "j)%#!1,]", '%23"#mY[', "F!~=!,i[", 'cV]"', "r:8zq^^O"]), Uj(uj = function(...ss) {
      Uj(ss[cj[13]] = cj[1], ss[cj[17]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[-cj[14]] = cj[19], ss[-cj[15]] = []);
      try {
        Uj(ss[-cj[14]] = Object, ss[-cj[15]][cj[27]]("".__proto__.constructor.name))
      } catch (pj) {}
      ss: for (ss[cj[16]] = cj[1]; ss[cj[16]] < ss[cj[17]][cj[13]]; ss[cj[16]]++) try {
        for (ss[-cj[14]] = ss[cj[17]][ss[cj[16]]](), ss[cj[8]] = cj[1]; ss[cj[8]] < ss[-cj[15]][cj[13]]; ss[cj[8]]++)
          if (typeof ss[-cj[14]][ss[-cj[15]][ss[cj[8]]]] === cj[18]) continue ss;
        return ss[-cj[14]]
      } catch (pj) {}
      return ss[-cj[14]] || this
    }() || {}, gj = uj.TextDecoder, ej = uj.Uint8Array, Rj = uj.qE, Sj = uj.String || String, bj = uj.Array || Array, Wj = function(...ss) {
      return Uj(ss[cj[13]] = cj[1], ss[cj[28]] = new bj(128), ss[cj[29]] = Sj[cj[25]] || Sj.fromCharCode, ss[cj[4]] = []),
        function(...ds) {
          for (Uj(ds[cj[13]] = cj[2], ds[cj[2]] = cj[19], ds[cj[22]] = cj[19], ds[-cj[21]] = ds[cj[1]][cj[13]], ss[cj[4]][cj[13]] = cj[1]), ds[cj[20]] = cj[1]; ds[cj[20]] < ds[-cj[21]];) Uj(ds[cj[22]] = ds[cj[1]][ds[cj[20]]++], ds[cj[22]] <= 127 ? ds[cj[2]] = ds[cj[22]] : ds[cj[22]] <= 223 ? ds[cj[2]] = (31 & ds[cj[22]]) << cj[24] | ds[cj[1]][ds[cj[20]]++] & cj[23] : ds[cj[22]] <= cj[62] ? ds[cj[2]] = (15 & ds[cj[22]]) << cj[26] | (ds[cj[1]][ds[cj[20]]++] & cj[23]) << cj[24] | ds[cj[1]][ds[cj[20]]++] & cj[23] : Sj[cj[25]] ? ds[cj[2]] = (ds[cj[22]] & cj[7]) << 18 | (ds[cj[1]][ds[cj[20]]++] & cj[23]) << cj[26] | (ds[cj[1]][ds[cj[20]]++] & cj[23]) << cj[24] | ds[cj[1]][ds[cj[20]]++] & cj[23] : (ds[cj[2]] = cj[23], ds[cj[20]] += cj[36]), ss[cj[4]][cj[27]](ss[cj[28]][ds[cj[2]]] || (ss[cj[28]][ds[cj[2]]] = ss[cj[29]](ds[cj[2]]))));
          return ss[cj[4]].join("")
        }
    }()), Uj(ij = (...ss) => {
      Uj(ss[cj[13]] = cj[2], ss[cj[2]] = cj[1]);
      for (const ds in ss[cj[1]]) ss[cj[2]]++;
      return ss[cj[2]]
    }, Fj = () => {
      qj++ === cj[41] && ((cj[1], ps.p)() && (cj[1], Ks[cj[40]])("4 "), ps.o || (qj = cj[1]))
    }), Vj = function(ss) {
      function ds(...ss) {
        return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = function(...ss) {
          for (Uj(ss[cj[13]] = cj[2], ss[-cj[30]] = 'EsYeMWbUSkVjGf,oHAwIQvZ;<~%iN5$[`_LgqXtO^nTdJRK7F9h2l.}amcBrCpuP4](&=8x!?3>{#y+)|:z1/06"@D*', ss[cj[22]] = "" + (ss[cj[1]] || ""), ss[cj[4]] = ss[cj[22]].length, ss[cj[20]] = [], ss[cj[8]] = cj[1], ss[cj[24]] = cj[1], ss[cj[7]] = -cj[2]), ss[cj[11]] = cj[1]; ss[cj[11]] < ss[cj[4]]; ss[cj[11]]++)
            if (ss[cj[6]] = ss[-cj[30]].indexOf(ss[cj[22]][ss[cj[11]]]), ss[cj[6]] !== -cj[2])
              if (ss[cj[7]] < cj[1]) ss[cj[7]] = ss[cj[6]];
              else {
                Uj(ss[cj[7]] += ss[cj[6]] * cj[31], ss[cj[8]] |= ss[cj[7]] << ss[cj[24]], ss[cj[24]] += (ss[cj[7]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
                do {
                  Uj(ss[cj[20]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[cj[24]] -= cj[11])
                } while (ss[cj[24]] > cj[7]);
                ss[cj[7]] = -cj[2]
              } return ss[cj[7]] > -cj[2] && ss[cj[20]].push((ss[cj[8]] | ss[cj[7]] << ss[cj[24]]) & cj[12]), Hj(ss[cj[20]])
        }(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
      }
      if (ds(cj[42]) in vj && function(...ss) {
          ss[cj[13]] = cj[1];
          const ds = require("big-integer");
          Uj(ss[cj[5]] = class {
            static randomPrime(...ss) {
              ss[cj[13]] = cj[2];
              const xs = ds.one.shiftLeft(ss[cj[1]] - cj[2]),
                fs = ds.one.shiftLeft(ss[cj[1]]).prev();
              for (; cj[49];) {
                let ss = ds.randBetween(xs, fs);
                if (ss.isProbablePrime(256)) return ss
              }
            }
            static generate(...ss) {
              ss[cj[13]] = cj[2];
              const xs = ds(65537);
              let fs, Bs;
              ss[cj[5]] = cj[19];
              do {
                Uj(fs = this.randomPrime(ss[cj[1]] / cj[22]), Bs = this.randomPrime(ss[cj[1]] / cj[22]), ss[cj[5]] = ds.lcm(fs.prev(), Bs.prev()))
              } while (ds.gcd(xs, ss[cj[5]]).notEquals(cj[2]) || fs.minus(Bs).abs().shiftRight(ss[cj[1]] / cj[22] - 100).isZero());
              return {
                e: xs,
                n: fs.multiply(Bs),
                d: xs.modInv(ss[cj[5]])
              }
            }
            static encrypt(...ss) {
              return ss[cj[13]] = cj[36], ds(ss[cj[1]]).modPow(ss[cj[22]], ss[cj[2]])
            }
            static decrypt(...ss) {
              return ss[cj[13]] = cj[36], ds(ss[cj[1]]).modPow(ss[cj[2]], ss[cj[22]])
            }
            static encode(...ss) {
              ss[cj[13]] = cj[2];
              const xs = ss[cj[1]].split("").map((ss => ss.charCodeAt())).join("");
              return ds(xs)
            }
            static decode(...ss) {
              ss[cj[13]] = cj[2];
              const ds = ss[cj[1]].toString();
              ss[cj[37]] = "";
              for (let xs = cj[1]; xs < ds.length; xs += cj[22]) {
                let fs = Number(ds.substr(xs, cj[22]));
                fs <= 30 ? (ss[cj[37]] += String.fromCharCode(Number(ds.substr(xs, cj[36]))), xs++) : ss[cj[37]] += String.fromCharCode(fs)
              }
              return ss[cj[37]]
            }
          }, module.exports = ss[cj[5]])
        }(), (arguments[ds(77)] > cj[2] && arguments[cj[2]] !== cj[19] ? arguments[cj[2]] : cj[51]) && (cj[1], ns[cj[8]])(ss)) {
        function fs(...ss) {
          for (Uj(ss[cj[13]] = cj[2], ss[cj[5]] = 'e.Fst=0uQ_vqkTBZSI$Hpd+U3bV]"D@!m*`EcrG}R/|OAMCyo7[f{JP91nhaXgxKzW8l>Y#w:LN%,5j)(6;~<^?&42i', ss[cj[29]] = "" + (ss[cj[1]] || ""), ss[cj[36]] = ss[cj[29]].length, ss[cj[20]] = [], ss[cj[8]] = cj[1], ss[cj[39]] = cj[1], ss[cj[38]] = -cj[2]), ss[cj[11]] = cj[1]; ss[cj[11]] < ss[cj[36]]; ss[cj[11]]++)
            if (ss[cj[6]] = ss[cj[5]].indexOf(ss[cj[29]][ss[cj[11]]]), ss[cj[6]] !== -cj[2])
              if (ss[cj[38]] < cj[1]) ss[cj[38]] = ss[cj[6]];
              else {
                Uj(ss[cj[38]] += ss[cj[6]] * cj[31], ss[cj[8]] |= ss[cj[38]] << ss[cj[39]], ss[cj[39]] += (ss[cj[38]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
                do {
                  Uj(ss[cj[20]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[cj[39]] -= cj[11])
                } while (ss[cj[39]] > cj[7]);
                ss[cj[38]] = -cj[2]
              } return ss[cj[38]] > -cj[2] && ss[cj[20]].push((ss[cj[8]] | ss[cj[38]] << ss[cj[39]]) & cj[12]), Hj(ss[cj[20]])
        }

        function Bs(...ss) {
          return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = fs(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
        }

        function Gs(...ss) {
          ss[cj[13]] = cj[1]
        }
        return void(Bs(78) + "I" in vj && Gs())
      }
      const xs = window[ds(81)];
      if (typeof xs !== ds(82) + "on" || ss instanceof xs || (cj[1], as.B)(ss)) {
        function Ys(...ss) {
          for (Uj(ss[cj[13]] = cj[2], ss[cj[5]] = 'u#[}v@$."rH<JhNV;`+9tKY|^e)lWQwcq3ZjL%D~&y/IAP67iBEO=p!Fnk5X21{RM*T:4z0>x(C]Ub8g_d,SsfmG?ao', ss[-cj[31]] = "" + (ss[cj[1]] || ""), ss[cj[4]] = ss[-cj[31]].length, ss[cj[54]] = [], ss[cj[8]] = cj[1], ss[-cj[53]] = cj[1], ss[cj[38]] = -cj[2]), ss[cj[3]] = cj[1]; ss[cj[3]] < ss[cj[4]]; ss[cj[3]]++)
            if (ss[cj[52]] = ss[cj[5]].indexOf(ss[-cj[31]][ss[cj[3]]]), ss[cj[52]] !== -cj[2])
              if (ss[cj[38]] < cj[1]) ss[cj[38]] = ss[cj[52]];
              else {
                Uj(ss[cj[38]] += ss[cj[52]] * cj[31], ss[cj[8]] |= ss[cj[38]] << ss[-cj[53]], ss[-cj[53]] += (ss[cj[38]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
                do {
                  Uj(ss[cj[54]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[-cj[53]] -= cj[11])
                } while (ss[-cj[53]] > cj[7]);
                ss[cj[38]] = -cj[2]
              } return ss[cj[38]] > -cj[2] && ss[cj[54]].push((ss[cj[8]] | ss[cj[38]] << ss[-cj[53]]) & cj[12]), Hj(ss[cj[54]])
        }

        function Xs(...ss) {
          return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = Ys(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
        }

        function rs(...ss) {
          Uj(ss[cj[13]] = cj[1], ss[-cj[55]] = function(...ss) {
            for (Uj(ss[cj[13]] = cj[2], ss[cj[2]] = ss[cj[1]].length, ss[cj[29]] = [], ss[cj[4]] = cj[1], ss[cj[20]] = cj[1], ss[cj[1]].sort(((ss, ds) => ss - ds))), ss[cj[8]] = cj[1]; ss[cj[8]] < ss[cj[2]]; ss[cj[8]]++)
              if (!(ss[cj[8]] > cj[1] && ss[cj[1]][ss[cj[8]]] === ss[cj[1]][ss[cj[8]] - cj[2]]))
                for (Uj(ss[cj[4]] = ss[cj[8]] + cj[2], ss[cj[20]] = ss[cj[2]] - cj[2]); ss[cj[4]] < ss[cj[20]];)
                  if (ss[cj[1]][ss[cj[8]]] + ss[cj[1]][ss[cj[4]]] + ss[cj[1]][ss[cj[20]]] < cj[1]) ss[cj[4]]++;
                  else if (ss[cj[1]][ss[cj[8]]] + ss[cj[1]][ss[cj[4]]] + ss[cj[1]][ss[cj[20]]] > cj[1]) ss[cj[20]]--;
            else {
              for (ss[cj[29]].push([ss[cj[1]][ss[cj[8]]], ss[cj[1]][ss[cj[4]]], ss[cj[1]][ss[cj[20]]]]); ss[cj[4]] < ss[cj[20]] && ss[cj[1]][ss[cj[4]]] === ss[cj[1]][ss[cj[4]] + cj[2]];) ss[cj[4]]++;
              for (; ss[cj[4]] < ss[cj[20]] && ss[cj[1]][ss[cj[20]]] === ss[cj[1]][ss[cj[20]] - cj[2]];) ss[cj[20]]--;
              Uj(ss[cj[4]]++, ss[cj[20]]--)
            }
            return ss[cj[29]]
          }, console.log(ss[-cj[55]]))
        }
        if (Xs(84) in vj && rs(), ss[Xs(85) + Xs(86)] === cj[51]) {
          function Es(...ss) {
            for (Uj(ss[cj[13]] = cj[2], ss[-cj[59]] = 'uqOpQN*Lc3%,D`tHlik?(/SF~#A5_zGIVm1E9|}j4o:s8d^b.<U;"Y7$x{PX+20J=6!aveKMBfCh)Zyw>][Tg&@nWrR', ss[-cj[56]] = "" + (ss[cj[1]] || ""), ss[-cj[58]] = ss[-cj[56]].length, ss[cj[60]] = [], ss[cj[8]] = cj[1], ss[cj[9]] = cj[1], ss[cj[7]] = -cj[2]), ss[cj[57]] = cj[1]; ss[cj[57]] < ss[-cj[58]]; ss[cj[57]]++)
              if (ss[cj[6]] = ss[-cj[59]].indexOf(ss[-cj[56]][ss[cj[57]]]), ss[cj[6]] !== -cj[2])
                if (ss[cj[7]] < cj[1]) ss[cj[7]] = ss[cj[6]];
                else {
                  Uj(ss[cj[7]] += ss[cj[6]] * cj[31], ss[cj[8]] |= ss[cj[7]] << ss[cj[9]], ss[cj[9]] += (ss[cj[7]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
                  do {
                    Uj(ss[cj[60]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[cj[9]] -= cj[11])
                  } while (ss[cj[9]] > cj[7]);
                  ss[cj[7]] = -cj[2]
                } return ss[cj[7]] > -cj[2] && ss[cj[60]].push((ss[cj[8]] | ss[cj[7]] << ss[cj[9]]) & cj[12]), Hj(ss[cj[60]])
          }

          function qs(...ss) {
            return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = Es(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
          }

          function Ns(...ss) {
            Uj(ss[cj[13]] = cj[1], ss[cj[5]] = function(...ds) {
              return Uj(ds[cj[13]] = cj[2], ds[cj[5]] = []), (ds[cj[1]] === cj[2] || ds[cj[1]] >= cj[20]) && ss[cj[29]](ds[cj[5]], [], ds[cj[1]], cj[1]), ds[cj[5]]
            }, ss[cj[29]] = function(...ds) {
              for (ds[cj[13]] = cj[20], ds[cj[20]] = ds[cj[36]]; ds[cj[20]] < ds[cj[22]]; ds[cj[20]]++) {
                if (ds[cj[2]].length !== ds[cj[20]]) return;
                for (ds[cj[29]] = cj[1]; ds[cj[29]] < ds[cj[22]]; ds[cj[29]]++) ss[cj[22]](ds[cj[2]], [ds[cj[20]], ds[cj[29]]]) && (Uj(ds[cj[2]].push([ds[cj[20]], ds[cj[29]]]), ss[cj[29]](ds[cj[1]], ds[cj[2]], ds[cj[22]], ds[cj[20]] + cj[2])), ds[cj[2]].length === ds[cj[22]] && ds[cj[1]].push(ss[cj[61]](ds[cj[2]])), ds[cj[2]].pop())
              }
            }, ss[cj[61]] = function(...ss) {
              for (Uj(ss[cj[13]] = cj[2], ss[-cj[64]] = [], ss[-cj[62]] = ss[cj[1]].length), ss[-cj[63]] = cj[1]; ss[-cj[63]] < ss[-cj[62]]; ss[-cj[63]]++)
                for (ss[-cj[64]][ss[-cj[63]]] = "", ss[cj[65]] = cj[1]; ss[cj[65]] < ss[-cj[62]]; ss[cj[65]]++) ss[-cj[64]][ss[-cj[63]]] += ss[cj[1]][ss[-cj[63]]][cj[2]] === ss[cj[65]] ? "Q" : ".";
              return ss[-cj[64]]
            }, ss[cj[22]] = function(...ss) {
              for (Uj(ss[cj[13]] = cj[22], ss[cj[5]] = ss[cj[1]].length), ss[-cj[66]] = cj[1]; ss[-cj[66]] < ss[cj[5]]; ss[-cj[66]]++) {
                if (ss[cj[1]][ss[-cj[66]]][cj[1]] === ss[cj[2]][cj[1]] || ss[cj[1]][ss[-cj[66]]][cj[2]] === ss[cj[2]][cj[2]]) return cj[51];
                if (Math.abs((ss[cj[1]][ss[-cj[66]]][cj[1]] - ss[cj[2]][cj[1]]) / (ss[cj[1]][ss[-cj[66]]][cj[2]] - ss[cj[2]][cj[2]])) === cj[2]) return cj[51]
              }
              return cj[49]
            }, console.log(ss[cj[5]]))
          }
          qs(87) + "D" in vj && Ns(), (cj[1], Ks[cj[40]])("2 " + (cj[1], ws[cj[4]])(ss))
        } else ij(ss) < 10 ? (cj[1], Ks[cj[40]])("3 ") : Fj()
      } else {
        function Ls(...ss) {
          for (Uj(ss[cj[13]] = cj[2], ss[-cj[47]] = '+u])"*7#,$40;.cIFV=zwU[YJmo}a(:x<kesHbRpyPGADq3/KLXBhSENtinZ6|1`&dC>W_fg~v!M^5lQ{r28jO%T@?9', ss[cj[46]] = "" + (ss[cj[1]] || ""), ss[cj[36]] = ss[cj[46]].length, ss[cj[40]] = [], ss[cj[8]] = cj[1], ss[cj[9]] = cj[1], ss[cj[48]] = -cj[2]), ss[cj[11]] = cj[1]; ss[cj[11]] < ss[cj[36]]; ss[cj[11]]++)
            if (ss[cj[6]] = ss[-cj[47]].indexOf(ss[cj[46]][ss[cj[11]]]), ss[cj[6]] !== -cj[2])
              if (ss[cj[48]] < cj[1]) ss[cj[48]] = ss[cj[6]];
              else {
                Uj(ss[cj[48]] += ss[cj[6]] * cj[31], ss[cj[8]] |= ss[cj[48]] << ss[cj[9]], ss[cj[9]] += (ss[cj[48]] & cj[32]) > cj[33] ? cj[34] : cj[35]);
                do {
                  Uj(ss[cj[40]].push(ss[cj[8]] & cj[12]), ss[cj[8]] >>= cj[11], ss[cj[9]] -= cj[11])
                } while (ss[cj[9]] > cj[7]);
                ss[cj[48]] = -cj[2]
              } return ss[cj[48]] > -cj[2] && ss[cj[40]].push((ss[cj[8]] | ss[cj[48]] << ss[cj[9]]) & cj[12]), Hj(ss[cj[40]])
        }

        function Vs(...ss) {
          return ss[cj[13]] = cj[2], typeof Oj[ss[cj[1]]] === cj[18] ? Oj[ss[cj[1]]] = Ls(pj[ss[cj[1]]]) : Oj[ss[cj[1]]]
        }

        function Fs(...ss) {
          Uj(ss[cj[13]] = cj[1], ss[cj[5]] = function(...ds) {
            return ds[cj[13]] = cj[22], ss[cj[2]]({}, ds[cj[1]], ds[cj[2]])
          }, ss[cj[2]] = function(...ds) {
            if (Uj(ds[cj[13]] = cj[36], ds[cj[50]] = {}), ds[cj[1]][ds[cj[2]] + ds[cj[22]]] !== cj[19]) return ds[cj[1]][ds[cj[2]] + ds[cj[22]]];
            if (ds[cj[2]] === ds[cj[22]]) return cj[49];
            for (ds[cj[20]] = cj[1]; ds[cj[20]] < ds[cj[2]].length; ds[cj[20]]++) ds[cj[50]][ds[cj[2]][ds[cj[20]]]] === cj[19] && (ds[cj[50]][ds[cj[2]][ds[cj[20]]]] = cj[1]), ds[cj[50]][ds[cj[22]][ds[cj[20]]]] === cj[19] && (ds[cj[50]][ds[cj[22]][ds[cj[20]]]] = cj[1]), Uj(ds[cj[50]][ds[cj[2]][ds[cj[20]]]]++, ds[cj[50]][ds[cj[22]][ds[cj[20]]]]--);
            for (ds[cj[41]] in ds[cj[50]])
              if (ds[cj[50]][ds[cj[41]]] !== cj[1]) return ds[cj[1]][ds[cj[2]] + ds[cj[22]]] = cj[51], cj[51];
            for (ds[cj[24]] = cj[2]; ds[cj[24]] < ds[cj[2]].length; ds[cj[24]]++)
              if (ss[cj[2]](ds[cj[1]], ds[cj[2]].substr(cj[1], ds[cj[24]]), ds[cj[22]].substr(cj[1], ds[cj[24]])) && ss[cj[2]](ds[cj[1]], ds[cj[2]].substr(ds[cj[24]]), ds[cj[22]].substr(ds[cj[24]])) || ss[cj[2]](ds[cj[1]], ds[cj[2]].substr(cj[1], ds[cj[24]]), ds[cj[22]].substr(ds[cj[22]].length - ds[cj[24]])) && ss[cj[2]](ds[cj[1]], ds[cj[2]].substr(ds[cj[24]]), ds[cj[22]].substr(cj[1], ds[cj[22]].length - ds[cj[24]]))) return ds[cj[1]][ds[cj[2]] + ds[cj[22]]] = cj[49], cj[49];
            return ds[cj[1]][ds[cj[2]] + ds[cj[22]]] = cj[51], cj[51]
          }, console.log(ss[cj[5]]))
        }
        Vs(83) in vj && Fs(), (cj[1], Ks[cj[40]])("5 ")
      }
    }, Fs.k.subscribe("customBindingsChanged", (() => {
      yj()
    }));
    let Zj = !1,
      Cj = !1;
    const Aj = () => Zj || Cj && Ts.b.isInGame(),
      zj = ss => {
        Aj() && ss.preventDefault()
      };
    Fs.k.subscribe("displaymodeFullscreenChange", (ss => {
      aj()
    })), Fs.k.subscribe("pointerLockUpdate", (ss => {
      Zj = ss, aj(), lj()
    })), Fs.k.subscribe("freeCursorUpdate", (ss => {
      Cj = ss, aj(), lj()
    }));
    const aj = () => {
        window.removeEventListener("wheel", zj), ys.isIframed && !(0, Xs.r)() && (Zj || Cj) && window.addEventListener("wheel", zj, {
          passive: !1
        })
      },
      lj = () => {
        window.removeEventListener("wheel", oj), (Zj || Cj) && window.addEventListener("wheel", oj, {
          passive: !1
        })
      },
      oj = ss => {
        !0 === ss.ctrlKey && Aj() && ss.preventDefault()
      };

    function mj(ss) {
      Fs.k.EE("QTEMouseState", {
        isDown: ss
      })
    }

    function Ij(ss) {
      var ds, xs, Bs, Gs, Ys, Xs, rs, Es;
      const qs = (0, Hs.e)();
      qs.Zfs = null !== (ds = function(ss, ds) {
        var xs, fs;
        if (!Kj) return null;
        const Bs = ss.bloxd;
        rj ??= Bs.getMetaInfo("Board").rootId;
        const Gs = null !== (xs = null === ds || void 0 === ds ? void 0 : ds.vds) && void 0 !== xs ? xs : null;
        if (!Gs || Bs.getMetaInfo(Gs).rootId !== rj) return null;
        const Ys = null !== (fs = null === ds || void 0 === ds ? void 0 : ds.position) && void 0 !== fs ? fs : null;
        if (Bs.playerCanChangePos(ss.I5, Ys[0], Ys[1], Ys[2])) return null;
        const Xs = (ss, ds, xs) => {
          const fs = Bs.blockDataOwner.getBlockData(ss, ds, xs),
            Gs = null === fs || void 0 === fs ? void 0 : fs.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return Zs.singleLineBoardActions.has(Gs)
        };
        if (Xs(Ys[0], Ys[1], Ys[2])) return null;
        let rs;
        ss.Dfs && (rs = [...ss.Dfs], ss.xds(rs, rs));
        const Es = (rs ? ss.camera.ejs : 0) + Bs.getBlockReach(ss.I5);
        return ss.pickBlock(rs, ss.sJs, Es, ((ds, xs, fs, Gs) => 0 !== ds && ("Board" !== Bs.getMetaInfo(ds).rootName || Bs.playerCanChangePos(ss.I5, xs, fs, Gs) || Xs(xs, fs, Gs))))
      }(qs, qs.Zfs)) && void 0 !== ds ? ds : qs.Zfs;
      const Ks = null !== (xs = null === (Bs = qs.Zfs) || void 0 === Bs ? void 0 : Bs.position) && void 0 !== xs ? xs : null,
        ws = null !== (Gs = qs.sJs) && void 0 !== Gs ? Gs : qs.camera.Gds(),
        Vs = Hs.g.localPlayerPickActionHelper.getPickEntityResult(ws),
        is = null !== (Ys = qs.Zfs) && void 0 !== Ys && Ys.vds ? (0, ls.d)(qs.Zfs.vds) : "Air",
        Os = ss === Ls.d.UpFirePrimary || ss === Ls.d.UpFireSecondary,
        ps = Os ? "onPlayerClickUp" : "onPlayerClick",
        us = Os ? ss === Ls.d.UpFireSecondary : ss === Ls.d.DownFireSecondary,
        gs = !Os && (0, fs.getWasDoubleClick)();
      Fs.k.EE("mouseState", {
        lB: ss,
        isDown: !Os
      }), (0, fs.sendColyMessage)(Ns.Xh, {
        lB: ss,
        oB: gs,
        gB: Ks,
        eB: Vs
      }, !0), (0, Hs.d)().client.triggerGameCallback(ps, qs.I5, us, null !== (Xs = null === Ks || void 0 === Ks ? void 0 : Ks[0]) && void 0 !== Xs ? Xs : null, null !== (rs = null === Ks || void 0 === Ks ? void 0 : Ks[1]) && void 0 !== rs ? rs : null, null !== (Es = null === Ks || void 0 === Ks ? void 0 : Ks[2]) && void 0 !== Es ? Es : null, is, Vs)
    }
    window.addEventListener("keydown", (ss => {
      ["ArrowUp", "ArrowDown"].includes(ss.key) && ss.preventDefault()
    })), document.addEventListener("keydown", (ss => {
      (0, zs.e)(ss, (() => {
        const ss = (0, Hs.e)();
        return (0, As.P)(ss) || !1 !== ss.oR.canCustomiseChar
      }))
    }))
  },
  42407: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      f: () => Ys
    });
    var fs = xs(41679);
    let Bs = !1;

    function Gs() {
      return Bs
    }

    function Ys(ss) {
      Bs = ss, ss ? fs.g.setMultiplierType("emoteWheel", 0) : fs.g.removeMultiplier("emoteWheel")
    }
  },
  42419: (ss, ds, xs) => {
    function fs(ss) {
      return Boolean(ss.oR.useInventory && ss.oR.useFullInventory && ss.uH.ZJs(ss.I5))
    }
    xs.d(ds, {
      b: () => fs
    })
  },
  42325: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      e: () => Bs
    });
    var fs = xs(40330);

    function Bs(ss, ds) {
      return {
        replayedClipName: ss,
        replayedClipAgeSeconds: ds
      }
    }

    function Gs(ss, ds, xs, Bs, Gs) {
      const Ys = function(ss) {
          if ("object" !== typeof ss || null === ss) return null;
          const {
            replayedClipName: ds,
            replayedClipAgeSeconds: xs
          } = ss;
          return "string" === typeof ds && "number" === typeof xs ? {
            iJ: ds,
            OJ: xs
          } : null
        }(xs),
        Xs = null === Ys ? xs : null,
        {
          iJ: rs = null,
          OJ: Es = 0
        } = null !== Ys && void 0 !== Ys ? Ys : {};
      ss.animateEntity(ds, fs.f.Custom, Xs, Bs, Gs, rs, Es)
    }
  },
  42413: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs
    });
    var fs = xs(41634),
      Bs = xs(456),
      Gs = xs(2807);

    function Ys() {
      var ss, ds, xs, fs;
      const Ys = (0, Gs.e)(),
        Xs = null !== (ss = null === (ds = Ys.uH.UJs(Ys.I5)) || void 0 === ds ? void 0 : ds.selectedItem) && void 0 !== ss ? ss : null,
        rs = Xs ? (0, Gs.d)().getItemStat(Ys.I5, Xs.name, "attackCooldownMs") : null,
        Es = (0, Bs.Fd)(rs, null === Xs || void 0 === Xs || null === (xs = Xs.attributes.customAttributes) || void 0 === xs || null === (fs = xs.enchantments) || void 0 === fs ? void 0 : fs["Attack Speed"]);
      return Math.max(56, Math.ceil((Es + 30) / 3))
    }
    class Xs {
      constructor(ss, ds) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [ss], this.dueMs = ss, this.intervalMs = ds
      }
      spacedBy(ss, ds) {
        if (ss === this.intervalMs) return this;
        const xs = this.tries[this.tries.length - 1],
          fs = new Xs(xs, ss);
        return fs.dueMs = Math.max(xs, ds - ss), fs
      }
      nextDueMs() {
        const ss = this.tries[this.tries.length - 1];
        return Math.max(ss + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(ss, ds) {
        this.tries.push(ss), this.tries.length > 3 && this.tries.shift(), this.dueMs = ds
      }
    }
    var rs = xs(42407),
      Es = xs(1530);
    class qs {
      constructor() {
        this.timer = null, this.tries = new Xs(0, 0), this.check = () => {
          const ss = Date.now(),
            ds = this.tries.spacedBy(Ys(), ss),
            xs = ds.nextDueMs();
          if (ss < xs) this.schedule();
          else {
            if (ds.noteTry(ss, xs), this.tries = ds, (0, Es.u)() && !(0, rs.e)()) {
              var Bs, Xs;
              (0, fs.c)();
              const ss = (0, Gs.e)();
              null === (Bs = ss.uH.jBs(ss.I5)) || void 0 === Bs || null === (Xs = Bs.YH) || void 0 === Xs || Xs.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var ss;
        null === (ss = qs.running) || void 0 === ss || ss.stop(), qs.running = this, this.tries = new Xs(Date.now(), Ys()), this.schedule()
      }
      static stopRunning() {
        var ss;
        null === (ss = qs.running) || void 0 === ss || ss.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, qs.running === this && (qs.running = null)
      }
      schedule() {
        const ss = Date.now(),
          ds = this.tries.spacedBy(Ys(), ss).nextDueMs() - ss;
        this.timer = setTimeout(this.check, Math.min(ds, 100))
      }
    }
    qs.running = null
  },
  42333: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ls,
      e: () => qs,
      g: () => ws,
      k: () => Ks,
      m: () => Vs,
      p: () => Ns
    });
    var fs = xs(42338),
      Bs = xs(40354),
      Gs = xs(2793),
      Ys = xs(2371),
      Xs = xs(19),
      rs = xs(2807);
    const Es = new fs.b;

    function qs() {
      return Es
    }

    function Ns() {
      Es.clear()
    }

    function Ks() {
      for (const ss of Es.ids()) {
        const ds = Es.getName(ss);
        void 0 !== ds && Ys.e.delete(ds)
      }
      Ns(), Xs.k.EE("playerRosterChanged", Es.ids())
    }

    function ws(ss, ds) {
      var xs, fs;
      if (Es.has(ss)) return Es.getSetting(ss, ds);
      const Bs = (0, rs.e)();
      return null === (xs = Bs.sV[Bs.I5]) || void 0 === xs || null === (fs = xs[ss]) || void 0 === fs ? void 0 : fs[ds]
    }

    function Ls(ss) {
      const {
        added: ds,
        removed: xs,
        settingChanges: fs
      } = Es.apply(ss);
      for (const {
          playerId: Bs,
          name: Gs
        }
        of xs) void 0 === Gs || Fs(Bs) || Ys.e.delete(Gs);
      for (const {
          playerId: Gs,
          settings: Ys
        }
        of fs)
        if (Fs(Gs)) Vs(Gs, Ys);
        else
          for (const ss in Ys)(0, Bs.k)(Gs, ss, Ys[ss]);
      (ds.length > 0 || xs.length > 0) && Xs.k.EE("playerRosterChanged", Es.ids())
    }

    function Vs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.getSettings(ss);
      if (ds) {
        (0, Bs.g)(ss);
        for (const xs in ds)(0, Bs.c)(ss, xs, ds[xs])
      }
    }

    function Fs(ss) {
      return ss === (0, rs.e)().B5 || (0, rs.d)().client.hasEntity(ss)
    }(0, Gs.onGameReset)(Ns)
  },
  41334: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ws,
      g: () => es,
      k: () => Ss,
      m: () => bs,
      n: () => cs
    });
    var fs = xs(40271),
      Bs = xs(41336),
      Gs = xs(467),
      Ys = xs.n(Gs),
      Xs = xs(5275);
    const rs = new fs.kK,
      Es = new fs.kK,
      qs = new fs.kK,
      Ns = new fs.kK,
      Ks = new fs.kK,
      ws = [0, 0, 0],
      Ls = {
        x: 0,
        y: 0
      },
      Vs = new fs.kK(1, 0, 0),
      Fs = new fs.kK(0, 1, 0),
      is = fs.Matrix.Identity(),
      Os = new fs.Matrix,
      ps = new fs.Matrix,
      us = new fs.kK,
      gs = new Bs.c(0, 0, 0, 0);

    function es(ss, ds) {
      var xs, Bs;
      const Gs = Rs(ss, ds);
      if (Gs) {
        const ss = Gs.x,
          ds = Gs.y,
          xs = ss - 50,
          fs = ds - 50;
        return Math.abs(xs) <= Xs.d && Math.abs(fs) <= (0, Xs.l)() ? {
          x: ss,
          y: ds
        } : vs(xs, fs)
      }
      qs.Bfs(ds[0], ds[1], ds[2]),
        function(ss) {
          const ds = ss.CE.mBs(),
            xs = ds ? fs.Matrix.FromArrayToRef(ds.worldMatrix, 0, ps) : ss.CE.x_().activeCamera.getWorldMatrix();
          fs.kK.TransformNormalToRef(Vs, xs, Ns), Ns.normalize(), fs.kK.TransformNormalToRef(Fs, xs, Ks), Ks.normalize()
        }(ss);
      const Ys = fs.kK.Dot(qs, Ns);
      let rs = -fs.kK.Dot(qs, Ks);
      Math.abs(Ys) < .001 && Math.abs(rs) < .001 && (rs = -1);
      const Es = null !== (xs = null === (Bs = ss.CE.mBs()) || void 0 === Bs ? void 0 : Bs.projectionMatrix) && void 0 !== xs ? xs : ss.CE.x_().activeCamera.getProjectionMatrix().m;
      return vs(Ys * Es[0], rs * Es[5])
    }

    function Rs(ss, ds) {
      const xs = ss.CE.x_(),
        Bs = xs.IK(),
        Gs = Bs.getRenderWidth(),
        Ys = Bs.getRenderHeight();
      gs.width = Gs, gs.height = Ys;
      const Xs = ss.CE.mBs(),
        qs = Xs ? us.Bfs(Xs.eye[0], Xs.eye[1], Xs.eye[2]) : ss.CE.camera.globalPosition;
      rs.Bfs(qs.x + 10 * ds[0], qs.y + 10 * ds[1], qs.z + 10 * ds[2]);
      const Ns = Xs ? fs.Matrix.FromArrayToRef(Xs.viewProjectionMatrix, 0, Os) : xs.getTransformMatrix();
      return fs.kK.ProjectToRef(rs, is, Ns, gs, Es), Es.z < 0 || Es.z > 1 ? null : (Ls.x = Es.x / Gs * 100, Ls.y = Es.y / Ys * 100, Ls)
    }

    function Ss(ss, ds) {
      return es(ss, Hs(ss, ds))
    }

    function bs(ss, ds) {
      const xs = Rs(ss, Hs(ss, ds));
      return xs && {
        x: xs.x,
        y: xs.y
      }
    }

    function Ws(ss) {
      var ds, xs;
      return 1 / (null !== (ds = null === (xs = ss.CE.mBs()) || void 0 === xs ? void 0 : xs.projectionMatrix[0]) && void 0 !== ds ? ds : ss.CE.x_().activeCamera.getProjectionMatrix().m[0])
    }

    function cs(ss, ds, xs) {
      const fs = ss.CE.mBs(),
        Bs = fs ? fs.worldMatrix : ss.CE.x_().activeCamera.getWorldMatrix().m,
        Gs = ss.fN;
      for (let Ys = 0; Ys < 3; Ys++) ds[Ys] = Bs[12 + Ys] + Gs[Ys], xs[Ys] = Bs[8 + Ys];
      Ys().normalize(xs, xs)
    }

    function Hs(ss, ds) {
      const xs = ss.fN,
        fs = ss.CE.mBs(),
        Bs = fs ? us.Bfs(fs.eye[0], fs.eye[1], fs.eye[2]) : ss.CE.camera.globalPosition;
      return ws[0] = ds[0] - xs[0] - Bs.x, ws[1] = ds[1] - xs[1] - Bs.y, ws[2] = ds[2] - xs[2] - Bs.z, Ys().normalize(ws, ws), ws
    }

    function vs(ss, ds) {
      return (0, Xs.h)(ss, ds, Xs.d, (0, Xs.l)())
    }
  },
  42305: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks
    });
    var fs = xs(856),
      Bs = xs(467),
      Gs = xs.n(Bs),
      Ys = xs(39486),
      Xs = xs(39488),
      rs = xs(2807);
    const Es = fs.e.gV * fs.e.playerEyeToHeightRatio,
      qs = 250,
      Ns = 1.1,
      Ks = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(ss, ds) {
          this.entities.set(ss, ds)
        }
        update(ss, ds) {
          const xs = this.entities.get(ss);
          this.entities.set(ss, ds);
          const fs = this.playing.get(ss);
          fs && (xs && xs.soundName === ds.soundName ? (fs.sound.setRelativeVolume(ds.volume), fs.sound.rate(ds.rate), fs.sound.setPannerAttr({
            refDistance: ds.refDistance
          })) : this.stopEntity(ss))
        }
        remove(ss) {
          this.stopEntity(ss), this.entities.delete(ss)
        }
        zE(ss) {
          this.msSinceLastScan += ss, this.msSinceLastScan < qs || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(ss) {
          const ds = this.playing.get(ss);
          ds && (ds.sound.stop(), this.playing.delete(ss))
        }
        startEntity(ss, ds, xs) {
          const fs = (0, Xs.e)(ds.soundName);
          if (!fs) return console.error(`AudioEntityManager: no sound found for "${ds.soundName}", dropping audio entity ${ss}`), void this.remove(ss);
          const Bs = Ys.b.play(fs, ds.volume, xs, ds.maxHearDist, ds.refDistance, !0);
          Bs.rate(ds.rate), this.playing.set(ss, {
            sound: Bs,
            lastPos: Gs().clone(xs)
          })
        }
        scan() {
          const ss = (0, rs.e)();
          if (!ss) return;
          const ds = ss.uH.JR(ss.I5);
          if (ds)
            for (const [xs, fs] of this.entities) {
              if (!ss.uH.tfs(xs, "position")) continue;
              const Bs = ss.uH.JR(xs),
                Ys = Gs().sqrDist(ds, Bs),
                Xs = this.playing.get(xs);
              if (Xs) {
                const ss = fs.maxHearDist * Ns;
                Ys > ss * ss ? this.stopEntity(xs) : Gs().equals(Bs, Xs.lastPos) || (Xs.sound.setPosition([Bs[0], Bs[1] + Es, Bs[2]]), Gs().copy(Xs.lastPos, Bs))
              } else Ys <= fs.maxHearDist * fs.maxHearDist && this.startEntity(xs, fs, Bs)
            }
        }
      }
  },
  39238: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs
    });
    var fs = xs(10988),
      Bs = xs(8247),
      Gs = xs(39244);
    const Ys = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Xs = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function rs(ss, ds) {
      if (ss instanceof Bs.i) return {
        at: Ys[ds],
        code: 0
      };
      const xs = (0, fs.i)(ss),
        rs = "number" === typeof xs ? xs : 0;
      return null !== (0, Gs.d)(rs).name ? {
        at: "refused",
        code: rs
      } : {
        at: Xs[ds],
        code: rs
      }
    }
  },
  10988: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => rs,
      i: () => Ys,
      m: () => qs,
      p: () => Ns,
      t: () => ws,
      u: () => Ks
    });
    var fs = xs(856),
      Bs = xs(6034);

    function Gs(ss) {
      return Ys(ss) === fs.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ys(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Xs = new Set([fs.d.failedConnectionArgs.code, fs.d.failedConnectionArgs2.code, fs.d.failedConnectionArgs4.code, fs.d.failedConnectionArgs5.code]);

    function rs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Xs.has(ss.code)
    }
    let Es = 0;

    function qs() {
      return Es++, 1 === Es ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ns(ss) {
      var ds;
      return null !== (ds = Object.keys(Bs.b).find((ds => Bs.b[ds] === ss))) && void 0 !== ds ? ds : null
    }

    function Ks(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const ws = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42351: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs
    });
    var fs = xs(439),
      Bs = xs(133),
      Gs = xs(16),
      Ys = xs(1607),
      Xs = xs(1621),
      rs = xs(1852),
      Es = xs(39642);

    function qs(ss) {
      let {
        Ld: ds,
        Vd: xs
      } = ss;
      const qs = null !== ds && void 0 !== ds ? ds : (0, Xs.d)().gameNameWithVariation;
      (0, fs.D)(qs) && ((0, Es.g)(), (0, Ys.ib)((() => {
        console.log("Received matchmaking order from game server to game", ds), (0, Gs.l)("inGameReplay"), (0, rs.navigatePreserveSearch)((0, Bs.c)(qs, null !== xs && void 0 !== xs ? xs : void 0))
      }), "video_start"))
    }
  },
  42347: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      e: () => rs,
      g: () => Es,
      j: () => Ns
    });
    var fs = xs(2367),
      Bs = xs(19),
      Gs = xs(1636),
      Ys = xs(1492);
    const Xs = new Map;

    function rs(ss, ds) {
      Bs.k.EE("newUiRequest", {
        id: ss,
        clientParameters: ds
      }, !0)
    }

    function Es(ss) {
      Bs.k.EE("removeUiRequest", ss, !0);
      const ds = Xs.get(ss);
      ds && (ds.tearDownNotification(), Xs.delete(ss))
    }

    function qs() {
      Bs.k.EE("clearUiRequests");
      for (const ss of Xs.values()) ss.tearDownNotification();
      Xs.clear()
    }

    function Ns(ss, ds, xs, Bs) {
      const rs = "string" === typeof ds ? {
          translationKey: ds
        } : ds,
        Es = Gs.NotificationProvider.showPromptPopup({
          title: rs.translationKey,
          textOpts: {
            title: (0, Ys.i)(rs.params, fs.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: xs,
          unlockPointerKey: "uiRequestPopup"
        });
      Xs.set(ss, Es), Es.getResult().then((ds => {
        Xs.delete(ss), "notificationTornDown" !== ds && Bs(ds)
      }))
    }
  },
  39244: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => rs,
      f: () => Ys,
      j: () => Bs
    });
    var fs = xs(856);

    function Bs(ss) {
      const ds = ss.endsWith(fs.l);
      return {
        text: (ds ? ss.slice(0, -fs.l.length) : ss) || null,
        dropsCache: ds
      }
    }
    const Gs = "Either your internet isn't working or this is a bug.";

    function Ys(ss, ds) {
      const xs = rs(ss);
      return null !== xs.name && "" === fs.d[xs.name].text && null !== ds ? ds : xs.reason
    }
    const Xs = "You were removed from the game.";

    function rs(ss) {
      var ds;
      let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Bs = null !== (ds = Object.keys(fs.d).find((ds => fs.d[ds].code === ss))) && void 0 !== ds ? ds : null;
      if (null === Bs) return {
        code: ss,
        name: Bs,
        reason: null !== xs && void 0 !== xs ? xs : `${Gs}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ys,
        canReconnect: rs = !1
      } = fs.d[Bs], Es = ss === fs.d.outdatedVersion.code || ss === fs.d.loadRecaptchaError.code;
      return {
        code: ss,
        name: Bs,
        reason: "" !== Ys ? Ys : null !== xs && void 0 !== xs ? xs : ss === fs.d.gameOrPluginKick.code ? Xs : `Code: ${ss}`,
        canReconnect: rs,
        automaticallyReconnect: ss === fs.d.customGameUpdated.code || ss === fs.d.duplicateLobbyNameError.code,
        requiresRefresh: Es
      }
    }
  },
  42338: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    class fs {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const ds = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const fs of ss.XJ) {
          let ss = this.members.get(fs.rJ);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(fs.rJ, ss), ds.added.push(fs.rJ)), null !== fs.EJ && (ss.name = fs.EJ), null !== fs.qJ || fs.NJ.length > 0) {
            const xs = null === fs.qJ ? {} : JSON.parse(fs.qJ);
            Object.assign(ss.settings, xs);
            for (const ds of fs.NJ) delete ss.settings[ds], xs[ds] = void 0;
            ds.settingChanges.push({
              playerId: fs.rJ,
              settings: xs
            })
          }
        }
        for (const fs of ss.KJ) {
          const ss = this.members.get(fs);
          var xs;
          if (ss) this.members.delete(fs), ds.removed.push({
            playerId: fs,
            name: null !== (xs = ss.name) && void 0 !== xs ? xs : void 0
          })
        }
        return ds
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var ds, xs;
        return null !== (ds = null === (xs = this.members.get(ss)) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : void 0
      }
      getSettings(ss) {
        var ds;
        return null === (ds = this.members.get(ss)) || void 0 === ds ? void 0 : ds.settings
      }
      getSetting(ss, ds) {
        var xs;
        return null === (xs = this.members.get(ss)) || void 0 === xs ? void 0 : xs.settings[ds]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  42364: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      c: () => Bs
    });
    const fs = ["description", "label"];

    function Bs(ss) {
      const ds = ss.type;
      return {
        type: ds,
        params: ss[ds]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);