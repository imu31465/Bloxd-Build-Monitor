export const id = 189;
export const ids = [189];
export const modules = {
  42199: (ss, Ms, qs) => {
    function Ps(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  42133: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(28),
      as = qs(2402);

    function Ys(ss) {
      let {
        taskId: Ms,
        progress: qs
      } = ss;
      const Ps = as.d.get("_tasks");
      null !== Ps && void 0 !== Ps && Ps[Ms] && as.d.apply({
        _tasks: {
          ...Ps,
          [Ms]: {
            ...Ps[Ms],
            progress: qs
          }
        }
      })
    }
    Ps.l.subscribe("clientTaskProgress", (ss => {
      Ys(ss)
    }))
  },
  42067: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Yq,
      h: () => Pq,
      i: () => aq
    });
    var Ps = qs(2762),
      as = qs(753),
      Ys = qs(902),
      bs = qs(774),
      gs = qs(36),
      vs = qs(2779),
      Fs = qs(2875),
      zs = qs(2846),
      Xs = qs(422);
    const ds = new WeakMap;
    class os {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          Hos: !0
        };
        this.callbacks = Ms, this.options = qs, this.jYs = void 0, this.sessionId = void 0, this.hU = [], this.Kos = !1, this.kB = !1, this.nos = void 0, this.KU = 0, this.dFs = 0, this.Ios = (ss, Ms) => {
          if (this.kB) return;
          const qs = Number(ss);
          this.Kos ? this.kos(qs, Ms) : this.hU.push({
            id: qs,
            payload: Ms
          })
        }, this.dispose = () => {
          this.kB || (this.kB = !0, ds.delete(this), this.hU.length = 0, this.nos())
        }, this.jYs = ss, this.sessionId = ss.sessionId, ds.set(this, []), this.nos = this.xos()
      }
      Los(ss) {
        this.nos(), this.jYs = ss, this.sessionId = ss.sessionId, this.KU = 0, this.dFs = 0, this.nos = this.xos()
      }
      get aU() {
        return this.dFs
      }
      xos() {
        const ss = this.jYs.CJ("*", this.Ios);
        return this.options.Hos && this.jYs.mG(this.dispose), ss
      }
      kos(ss, Ms) {
        try {
          (0, Fs.fc)(ss) && (Ms = (0, Fs.e)(ss, zs.hz.from(Ms)));
          const qs = ds.get(this)[ss];
          if ("function" !== typeof qs) {
            if (this.callbacks.los) return void this.callbacks.los(ss, Ms);
            throw new Error(`No onMessage handler registered for message id ${ss}`)
          }
          qs(Ms)
        } catch (qs) {
          this.callbacks.Aos(`Error in onMessage ${ss} with payload ${JSON.stringify(Ms)}`, qs)
        } finally {
          this.KU++
        }
      }
      Ros() {
        for (const {
            id: ss,
            payload: Ms
          }
          of this.hU) {
          if (this.kB) break;
          this.kos(ss, Ms)
        }
        this.hU.length = 0
      }
      WK() {
        return this.kB
      }
      yos() {
        if (this.Kos || this.kB) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          CJ: (ss, Ms) => {
            if (this.Kos || this.kB) throw new Error("Trying to call onMessage after registration finished");
            this.CJ(ss, Ms)
          },
          finishRegistration: () => {
            if (this.kB) throw new Error("Cannot finish message registration after disposal");
            this.Kos = !0, this.Ros()
          }
        }
      }
      CJ(ss, Ms) {
        var qs, Ps;
        null === (qs = (Ps = this.callbacks).hos) || void 0 === qs || qs.call(Ps);
        const as = ds.get(this);
        for (; ss > as.length;) as[as.length] = null;
        as[ss] = Ms
      }
      send(ss, Ms) {
        this.Nos(), (0, Xs.B)(Ms) ? this.jYs.DW(ss, Ms) : this.jYs.send(ss, Ms)
      }
      Nos() {
        var ss, Ms;
        (this.dFs++, 5 === Bs++) && (!1 !== (null === (ss = (Ms = this.callbacks).hos) || void 0 === ss ? void 0 : ss.call(Ms)) && (Bs = 0))
      }
      eJ() {
        this.dispose(), this.jYs.eJ()
      }
      leave() {
        this.dispose(), this.jYs.leave()
      }
    }
    let Bs = 0;
    var Os = qs(2783);
    class is extends os {
      constructor(ss) {
        super(ss, {
          hos: () => ((0, gs.q)(!0) && (0, Ps.wZ)(), !gs.o),
          Aos: (ss, Ms) => {
            var qs;
            null === (qs = (0, vs.h)()) || void 0 === qs || qs.kO(ss, Ms)
          }
        }, {
          Hos: !1
        }), (0, Os.h)(ss)
      }
      jU(ss, Ms) {
        return !!(0, Os.m)((0, Os.d)(), this.jYs, ss, Ms) && (this.Nos(), !0)
      }
      Los(ss) {
        this.uos(), super.Los(ss), (0, Os.h)(ss)
      }
      eJ() {
        super.eJ(), this.uos()
      }
      uos() {
        this.jYs.sG.sX.zC = void 0
      }
    }
    var Ds = qs(28),
      ts = qs(2402),
      Gs = qs(2114),
      Zs = qs(39439),
      Us = qs(42069),
      Qs = qs(41079),
      Ws = qs(40851),
      Es = qs(766),
      cs = qs(41469);

    function Ss(ss, Ms, qs) {
      const Ps = function(ss) {
          const Ms = new Int32Array(ss.length * cs.e);
          return ss.forEach(((ss, qs) => {
            const Ps = qs * cs.e;
            if (4 === ss.length) {
              const [qs, as, Ys, bs] = ss;
              Ms.set([qs, as, Ys, qs, as, Ys, bs], Ps)
            } else {
              const [qs, as, Ys, bs, gs, vs, Fs] = ss;
              Ms.set([qs, Ys, gs, as, bs, vs, Fs], Ps)
            }
          })), Ms
        }(qs),
        as = (Ms, qs, Ps, as) => {
          ss.setBlockNoMulti(Ms, qs, Ps, as, !0)
        };
      ss.client.gameRecorder.isCapturing() ? (0, cs.nb)(Ps, (0, cs.kb)(Ps), as) : ss.Wd.ZX.JI(Ps, {
        Z2: as,
        isHookId: Ms => ss.blockChangeHasHooks(Ms),
        watched: () => function(ss, Ms, qs) {
          const Ps = [],
            as = (ss, Ms, qs) => {
              Ps.push(ss, Ms, qs)
            },
            Ys = new Set;
          for (let bs = 0; bs < qs.length; bs += cs.e)
            for (let Ms = (0, Es.P)(qs[bs]); Ms <= (0, Es.P)(qs[bs + 3]); Ms++)
              for (let Ps = (0, Es.P)(qs[bs + 1]); Ps <= (0, Es.P)(qs[bs + 4]); Ps++)
                for (let gs = (0, Es.P)(qs[bs + 2]); gs <= (0, Es.P)(qs[bs + 5]); gs++) {
                  const qs = `${Ms}|${Ps}|${gs}`;
                  Ys.has(qs) || (Ys.add(qs), ss.blockDataOwner.forEachDataCell(Ms, Ps, gs, as))
                }
          return Ms.forEachCell(as), Int32Array.from(Ps)
        }(ss, Ms, Ps)
      }), ss.Wd.ePs()
    }

    function ps(ss) {
      ss.RYs = new Set, ss.eYs = new Set, ss.yYs = new Set, ss.hYs = new Set, ss.CYs = [], ss.NYs = [], ss.y_ = new Set, ss.GM = [], ss.N_ = []
    }
    class Hs {
      constructor(ss) {
        this.Wd = ss
      }
      register(ss) {
        const Ms = this.Wd,
          qs = (0, vs.e)();
        ss.CJ(Fs.W, (ss => {
          Ms.ZX.RYs.add(ss), Ms.ZX.eYs.delete(ss)
        })), ss.CJ(Fs.ab, (ss => {
          Ms.ZX.eYs.add(ss), Ms.ZX.RYs.delete(ss)
        })), ss.CJ(Fs.Vd, (ss => {
          Ms.ZX.eYs.delete(ss), Ms.ZX.RYs.delete(ss)
        })), ss.CJ(Fs._, (ss => {
          Ms.ZX.yYs.add(ss), Ms.ZX.hYs.delete(ss)
        })), ss.CJ(Fs.fb, (ss => {
          Ms.ZX.hYs.add(ss), Ms.ZX.yYs.delete(ss)
        })), ss.CJ(Fs._d, (ss => {
          Ms.ZX.hYs.delete(ss), Ms.ZX.yYs.delete(ss)
        })), ss.CJ(Fs.Y, (ss => {
          (0, Xs.lb)(ss, Ms.ZX.NYs), (0, Xs.lb)(ss, Ms.ZX.CYs), Ms.ZX.CYs.push(ss)
        })), ss.CJ(Fs.bb, (ss => {
          (0, Xs.lb)(ss, Ms.ZX.CYs), (0, Xs.lb)(ss, Ms.ZX.NYs), Ms.ZX.NYs.push(ss)
        })), ss.CJ(Fs.Wd, (ss => {
          (0, Xs.lb)(ss, Ms.ZX.CYs), (0, Xs.lb)(ss, Ms.ZX.NYs)
        })), ss.CJ(Fs.vf, (ss => {
          let {
            ca: qs,
            Sa: Ps
          } = ss;
          Ps ? Ms.ZX.y_.delete(qs) : Ms.ZX.y_.add(qs)
        })), ss.CJ(Fs.tf, (ss => {
          let {
            GM: Ps,
            ZM: as
          } = ss;
          qs.updateWalkThroughRect(Ms.iN, Ps, as)
        })), (0, Ps.onGameResetOnce)((() => {
          ps(Ms.ZX)
        })), ss.CJ(Fs.ac, (ss => {
          Qs.b.applyServerUpdate(ss)
        })), ss.CJ(Fs.jb, (ss => {
          qs.applyServerBlocks((() => {
            ! function(ss, Ms) {
              for (const {
                  aq: qs,
                  Yq: Ps
                }
                of Ms) {
                const Ms = Ws.c[Ps];
                if (Ms) {
                  const {
                    compX: Ps,
                    compY: as,
                    compZ: Ys,
                    mainMultiblock: bs
                  } = Ms;
                  ss.NJ(qs[0] - Ps, qs[1] - as, qs[2] - Ys, bs)
                }
              }
              for (const {
                  aq: qs,
                  Yq: Ps,
                  bq: as
                }
                of Ms) ss.setBlockNoMulti(qs[0], qs[1], qs[2], Ps, !0), ss.blockDataOwner.setBlockData(qs[0], qs[1], qs[2], null === as ? void 0 : JSON.parse(as)), ss.blockAdded(qs[0], qs[1], qs[2], Ps)
            }(qs, ss)
          })), Ds.l.ez("changeBlockFail", ss), Ds.l.ez("blockChangeRefused"), qs.client.triggerGameCallback("onChangeBlockFail", ss), Ds.l.ez("EditBoard", {
            pos: null
          }), Ds.l.ez("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const as = ss => {
          qs.applyServerBlocks((() => {
            Ss(qs, Qs.b, ss)
          }))
        };
        ss.CJ(Fs.Ib, as), ss.CJ(Fs.Vb, as), ss.CJ(Fs.nf, (ss => {
          let {
            sb: Ms,
            Mb: Ps
          } = ss;
          if (qs.Oss(Ms[0], Ms[1], Ms[2])) {
            const ss = (0, vs.e)().vG(Ms[0], Ms[1], Ms[2]);
            (0, vs.e)().updateMailboxContents(Ms[0], Ms[1], Ms[2], ss, Ps)
          }
        })), ss.CJ(Fs.re, (ss => {
          let {
            pos: Ms,
            data: Ps
          } = ss;
          qs.blockDataOwner.setBlockData(Ms[0], Ms[1], Ms[2], Ps), qs.blockAdded(Ms[0], Ms[1], Ms[2], qs.vG(Ms[0], Ms[1], Ms[2]))
        }))
      }
    }
    var Ks = qs(40133),
      ns = qs(39268),
      Is = qs(41119),
      ks = qs(40958),
      xs = qs(41141);
    class Ls {
      constructor(ss, Ms) {
        this.Wd = ss, this.setUpQueuedEntity = Ms
      }
      register(ss) {
        const Ms = this.Wd,
          qs = (0, vs.e)();
        ss.CJ(Fs.V, (ss => {
          let {
            Wa: Ms,
            Ea: qs
          } = ss;
          this.setUpQueuedEntity(Ms), Ms = (0, ns.e)(Ms), (0, vs.e)().client.gameRecorder.recordBulletShot(Ms, qs), Ds.l.ez(`bulletShot|${Ms}`, {
            bulletDirections: qs
          })
        })), ss.CJ(Fs.ec, (ss => {
          let {
            Ua: Ms,
            Qa: qs
          } = ss;
          Ds.l.ez("damagedByOtherPlayer", {
            Ua: Ms,
            direction: qs
          }, !0)
        })), ss.CJ(Fs.nd, (ss => {
          Ds.l.ez("playerKilled", ss, !0), (0, ns.m)(ss.killerEId) && !(0, ns.m)(ss.deadEId) && Ds.l.ez("sessionReplayPlayerKill", {
            killstreak: ss.killstreak
          }), (0, vs.e)().client.gameRecorder.recordPlayerKilled(ss.deadEId, ss.killerEId, ss.withItem, ss.killstreak)
        })), ss.CJ(Fs.Nb, (ss => {
          Ds.l.ez("customKillfeed", ss, !0), (0, vs.e)().client.gameRecorder.recordCustomKillfeed(ss.killer, ss.victim, ss.withItem)
        })), ss.CJ(Fs.Cd, (ss => {
          let {
            hq: qs,
            Nq: Ps
          } = ss;
          this.setUpQueuedEntity(qs);
          const as = Ms.pE.DYs(qs);
          null !== as && void 0 !== as && as.isGun() && as.reload(Date.now(), Ps)
        })), ss.CJ(Fs.me, (ss => {
          let {
            Da: qs,
            ta: Ps
          } = ss;
          const as = Ps ? (0, xs.d)(Ms, Ps) : void 0;
          Ds.l.ez("sendHitmarker", {
            Da: qs,
            screenPos: as
          }, !0)
        })), ss.CJ(Fs.Ec, (ss => {
          let {
            ua: Ps,
            Va: as,
            ra: Ys,
            ja: bs,
            ma: gs,
            sY: vs,
            MY: Fs
          } = ss;
          this.setUpQueuedEntity(Ps), Ps = (0, ns.e)(Ps);
          const zs = Ms.pE.XYs(Ps);
          if (zs && (zs.lastHurtTime = performance.now()), (0, Is.playRigHurt)(Ms, Ps, vs), Ds.l.ez("lifeformHurt", {
              eId: Ps,
              MY: Fs
            }), as) {
            const ss = (0, xs.d)(Ms, as.ta);
            Ds.l.ez("yourAttackHit", {
              Da: bs,
              screenPos: ss,
              hitSelf: Ps === Ms.iN
            })
          }
          Ps === Ms.iN && (qs.shakePlayerCamera(Ps, gs / 40, 200), Ds.l.ez("closeShopOnDamaged", null), Ds.l.ez("damagedByOtherPlayer", {
            Ua: null,
            direction: vs,
            ma: gs
          }, !0));
          const Xs = Ms.pE.wG(Ps);
          if (Xs && (Ys || bs)) {
            const ss = [Xs[0], Xs[1] + 1, Xs[2]];
            Ys && (0, ks.k)(Ms, ks.A, ss, 15), bs && (0, ks.k)(Ms, ks.q, ss, 10)
          }
        })), ss.CJ(Fs.Dc, (ss => {
          let {
            WY: qs,
            EY: Ps,
            cY: as
          } = ss;
          (0, Ks.e)(Ms).setHealthFrac((0, ns.e)(qs), as), Ds.l.ez("lifeformHealthChanged", {
            eId: (0, ns.e)(qs),
            EY: Ps,
            cY: as
          })
        })), ss.CJ(Fs.R, (ss => {
          let {
            Ws: qs,
            Es: Ps
          } = ss;
          (0, vs.e)().playerAttacked(Ms.iN, qs, Ps)
        })), ss.CJ(Fs.mb, (() => {
          const ss = Ms.pE.DYs(Ms.iN);
          null !== ss && void 0 !== ss && ss.isChargeable() && ss.finishCharging(!1, Date.now())
        })), ss.CJ(Fs.Sb, (ss => {
          let {
            Is: Ms,
            ks: qs,
            xs: Ps,
            tY: as,
            GY: Ys,
            ZY: bs
          } = ss;
          Ms = (0, ns.e)(Ms), (0, vs.e)().client.updateEffect(Ms, qs, {
            displayName: Ps,
            icon: as,
            duration: Ys,
            level: bs
          })
        })), ss.CJ(Fs.Gd, (ss => {
          let {
            Is: Ms,
            ks: qs
          } = ss;
          Ms = (0, ns.e)(Ms), (0, vs.e)().client.removeEffect(Ms, qs)
        })), ss.CJ(Fs.if, (ss => {
          Ds.l.ez("ttbEffectMultiplier", ss)
        }))
      }
    }
    var Ts = qs(42097),
      ls = qs(40131),
      As = qs(3360),
      fs = qs(41149),
      Rs = qs(39242),
      ys = qs(39251),
      Cs = qs(40047),
      es = qs(40161),
      hs = qs(41154),
      Ns = qs(42105);
    class us {
      constructor(ss, Ms) {
        this.Wd = ss, this.setUpQueuedEntity = Ms
      }
      register(ss) {
        const Ms = this.Wd,
          qs = (0, vs.e)();
        ss.CJ(Fs.Tc, (ss => {
          let {
            eId: qs,
            settings: Ps
          } = ss;
          (0, es.f)(qs);
          for (const Ms in Ps)(0, es.e)(qs, Ms, Ps[Ms]);
          if ("canSee" in Ps && Ms.pE.Pas(qs, "hidingMeshManager")) {
            const ss = Ms.pE.getState(qs, "hidingMeshManager");
            ss.canSee = (0, hs.d)("canSee", Ps.canSee), ss._forceUpdate = !0
          }
        })), ss.CJ(Fs.J, (ss => {
          let {
            ss: qs,
            Ms: Ps,
            animationScript: as,
            qs: Ys,
            Ps: bs,
            Ys: gs,
            bs: Fs
          } = ss;
          qs = (0, ns.e)(qs);
          const zs = null === as && null !== gs ? (0, Ts.f)(gs, Fs) : as;
          (0, vs.e)().client.gameRecorder.recordAnimateEntity(qs, Ps, zs, Ys, bs), (0, Ks.e)(Ms).animations.animateEntity(qs, Ps, as, Ys, bs, gs, Fs), null !== as || qs === Ms.iN && Ps === ls.d.Emote && (0, vs.e)().client.cameraController.endTemporaryThirdPerson()
        })), ss.CJ(Fs.ke, (ss => {
          (0, Ns.b)(ss)
        })), ss.CJ(Fs.md, (ss => {
          for (const Ms of ss)(0, fs.x)(Ms);
          Ds.l.ez("playerCosmeticsUpdated", ss, !0)
        })), ss.CJ(Fs.Q, (ss => {
          for (const qs of ss)(0, Cs.f)(Ms, qs)
        })), ss.CJ(Fs.Uc, (ss => {
          (0, ks.o)(Ms, (0, Xs.q)(ss))
        })), ss.CJ(Fs.Vc, (ss => {
          As.f[ss.Ca] ? (0, ks.o)(Ms, {
            ...As.f[ss.Ca],
            pos1: ss.pos1,
            pos2: ss.pos2
          }) : console.error(`Unknown preset id: ${ss.Ca}`)
        })), ss.CJ(Fs.id, (ss => {
          var Ms, qs;
          let {
            yY: Ps,
            CY: as,
            eY: Ys,
            hY: bs
          } = ss, {
            uY: gs,
            VY: Fs
          } = null !== bs && void 0 !== bs ? bs : {};
          const {
            NY: zs
          } = null !== bs && void 0 !== bs ? bs : {};
          gs = null !== (Ms = gs) && void 0 !== Ms ? Ms : void 0, Fs = null !== (qs = Fs) && void 0 !== qs ? qs : void 0, "string" === typeof zs && this.setUpQueuedEntity(zs), (0, vs.e)().client.gameRecorder.recordPlaySound(Ps, as, Ys, bs), Rs.d.play((0, ys.g)(Ps), as, zs, gs, Fs).rate(Ys)
        })), ss.CJ(Fs.pf, (ss => {
          for (const Ms in ss) {
            const Ps = ss[Ms];
            for (const ss in Ps) qs.client.meshCreator.handleParticleSystemUpdate(Ms, ss, Ps[ss])
          }
        }))
      }
    }
    var Vs = qs(40831),
      ws = qs(40799);
    class rs {
      constructor(ss) {
        this.Wd = ss
      }
      register(ss) {
        const Ms = this.Wd,
          qs = (0, vs.e)();

        function Ps() {
          return Ms.pE.jas(Ms.iN)
        }
        ss.CJ(Fs.pc, (ss => {
          let {
            pa: qs,
            Ha: Ps,
            Ka: as,
            na: Ys,
            Ia: bs,
            ka: gs,
            xa: vs,
            La: Fs,
            Ta: zs
          } = ss;
          if (!Ms.pE.Pas(qs, "itemState")) return void(0, Vs.m)(Ms, qs, [bs, gs, vs], Ps, {
            amount: as,
            attributes: JSON.parse(Ys),
            La: Fs,
            size: zs
          });
          const Xs = Ms.pE.getState(qs, "itemState");
          Xs.amount = as, Xs.La = Fs, Xs.creationTime = Date.now(), (0, ws.setServerPosition)(Ms.pE.getState(qs, "smoothToServerPos"), bs, gs, vs)
        })), ss.CJ(Fs.ib, (ss => {
          (0, Ks.e)(Ms).setCantPickUp(ss, !0), Ms.pE.Pas(ss, "itemState") && (Ms.pE.getState(ss, "itemState").La = !0)
        })), ss.CJ(Fs.Td, (ss => {
          (0, Ks.e)(Ms).setCantPickUp(ss, !1), Ms.pE.Pas(ss, "itemState") && (Ms.pE.getState(ss, "itemState").La = !1)
        })), ss.CJ(Fs.fd, (ss => {
          let {
            pickUpItems: Ms,
            pickUpAckSeq: qs
          } = ss;
          for (const {
              name: as,
              amount: Ys,
              attributes: bs
            }
            of Ms) Ps().pickUpItem({
            name: as,
            amount: Ys,
            typeObj: Vs.C[as],
            attributes: bs
          });
          (0, vs.e)().client.inventoryPrediction.serverChangeApplied(qs)
        })), ss.CJ(Fs.Ke, (ss => {
          let {
            index: qs,
            name: Ps,
            amount: as,
            attributes: Ys,
            setSlotAckSeq: bs
          } = ss;
          const gs = Ms.pE.mas(Ms.iN);
          (qs < gs.playerInventory.numSlots || gs.BM || gs.inCreative) && gs.setItemSlot(qs, Ps, as, Ys), (0, vs.e)().client.inventoryPrediction.serverChangeApplied(bs)
        })), ss.CJ(Fs.oc, (ss => {
          (0, vs.e)().client.inventoryPrediction.acknowledge(ss)
        })), ss.CJ(Fs.G, (ss => {
          let {
            wY: Ms,
            rY: qs,
            jY: Ps,
            mY: as
          } = ss;
          (0, vs.e)().client.itemDropPrediction.onActionItemDrops(Ms, qs, Ps, as)
        })), ss.CJ(Fs.Db, (ss => {
          Ps().clearInventory(), (0, vs.e)().client.inventoryPrediction.serverChangeApplied(ss)
        })), ss.CJ(Fs.Ne, (ss => {
          Ds.l.ez("setSelectedInventorySlotI", ss, !0)
        })), ss.CJ(Fs.vb, (ss => {
          let {
            KM: qs,
            nM: Ps,
            IM: as,
            kM: Ys,
            xM: bs,
            LM: gs,
            TM: Fs,
            lM: zs
          } = ss;
          const Xs = Ms.pE.mas(Ms.iN);
          if (gs) {
            const {
              oM: ss,
              tM: Ms
            } = zs;
            return (0, vs.e)().client.inventoryPrediction.oPs(Ms, (() => {
              Xs.chestRefreshed(Ps, as, Ys, Fs, ss)
            })) && Ds.l.ez("chestToggleFromServer", !1, !0), void Ds.l.ez("chestRefreshedFromServer")
          }(qs || Xs.BM) && (qs ? (Xs.chestOpened(Ps, as, Ys, bs, Fs), null !== bs && (0, vs.e)().client.ironChestPasskeyCache.onChestOpened(Ys, bs)) : Xs.chestClosed(), Ds.l.ez("chestToggleFromServer", qs, !0))
        })), ss.CJ(Fs.Qb, (ss => {
          let {
            craftingRecipeItemName: Ps,
            recipesForItem: as
          } = ss;
          Ps ? qs.craftingManager.editRecipesForPlayer(Ms.iN, Ps, as) : qs.craftingManager.resetAllPlayerRecipes(Ms.iN), Ds.l.ez("craftingRecipesEdited", {
            itemName: Ps,
            recipesForItem: as
          })
        })), ss.CJ(Fs.Id, (ss => {
          let {
            Oa: Ms,
            Ja: qs,
            ia: as
          } = ss;
          Ps().removeItemName(Ms, qs), (0, vs.e)().client.inventoryPrediction.serverChangeApplied(as)
        })), ss.CJ(Fs.Hd, (ss => {
          let {
            ea: Ps
          } = ss;
          qs.craftingManager.removeRecipes(Ms.iN, Ps), Ds.l.ez("craftingRecipesEdited", {
            itemName: Ps,
            recipesForItem: []
          })
        }))
      }
    }
    var ms = qs(8162),
      sM = qs(40639),
      MM = qs(462),
      qM = qs.n(MM),
      PM = qs(5872),
      aM = qs(40733),
      YM = qs(41310),
      bM = qs(40633);
    class gM {
      constructor(ss, Ms) {
        this.Wd = ss, this.setUpQueuedEntity = Ms
      }
      register(ss) {
        const Ms = this.Wd,
          qs = (0, vs.e)();
        ss.CJ(Fs.df, (ss => {
          let {
            aM: qs,
            YM: as,
            bM: Ys,
            gM: bs
          } = ss;
          const gs = [as, Ys, bs];
          Ms.pE.setPosition(Ms.iN, gs), (0, Ps.sendColyMessage)(Fs.Jg, {
            rg: qs,
            jg: PM.f
          }), Ds.l.ez("localPlayerTeleported", {
            pos: gs,
            isCorrection: !1
          })
        })), ss.CJ(Fs.$c, (ss => {
          let {
            GP: Ms,
            ZP: qs,
            UP: Ps,
            QP: as
          } = ss;
          this.setUpQueuedEntity(Ms);
          const Ys = [qs, Ps, as];
          Ds.l.ez(`otherPlayerTeleported|${Ms}`, {
            pos: Ys
          })
        })), ss.CJ(Fs.rd, (ss => {
          let {
            fM: qs,
            RM: as,
            yM: Ys,
            CM: bs,
            eM: gs,
            hM: vs,
            NM: zs,
            VM: Xs,
            uM: ds,
            jM: os
          } = ss;
          const Bs = [as, Ys, bs];
          Ms.pE.setPosition(Ms.iN, Bs);
          const Os = Ms.pE.Zas(Ms.iN),
            is = Ms.pE.j_(Ms.iN);
          qM().set(is.n_, 0, 0, 0), qM().set(is.k_, 0, 0, 0), qM().set(is.WJ, gs, vs, zs), is.x_(), Os._flying = null !== os, os ? (Os.flyAccel.mM = os.mM, Os.flyAccel.sq = os.sq) : Os.flyAccel.reset(), Xs && Os.movementType === ms.m.GLIDING && (Os.wM = Xs.wM, qM().copy(Os.rM, Xs.rM)), (0, Ps.sendColyMessage)(Fs.Jg, {
            rg: qs,
            jg: PM.f
          }), Ds.l.ez("localPlayerTeleported", {
            pos: Bs,
            isCorrection: !0
          })
        })), ss.CJ(Fs.Pe, (ss => {
          let {
            vehicleEId: Ms,
            overrides: qs
          } = ss;
          (0, vs.e)().applyRiddenVehicleSettingOverrides(Ms, qs)
        })), ss.CJ(Fs.qf, (ss => {
          let {
            zq: qs,
            Xq: Ps,
            dq: as
          } = ss;
          const Ys = Ms.pE.Zas(Ms.iN).physicsState.type === ms.q.SLEEPING && qs === ms.q.DEFAULT;
          (0, vs.e)().updatePositionAndPhysics(Ms.iN, {
            type: qs,
            tier: Ps
          }, !0, as), Ys && (0, vs.e)().updateHeldVehicleStatus()
        })), ss.CJ(Fs.kb, (ss => {
          let {
            fY: qs,
            RY: Ps
          } = ss;
          Ms.pE.Vas(Ms.iN).setPose(qs, Ps)
        })), ss.CJ(Fs.ve, (ss => {
          const {
            wz: qs,
            SYs: Ps
          } = (0, sM.h)([ss[0], ss[1], ss[2]]);
          bM.c.setLookDirection(Ms, qs, Ps), (0, aM.t)(qs, Ps);
          const as = Ms.pE.Vas(Ms.iN);
          as && (as.heading = qs)
        })), ss.CJ(Fs.ze, (ss => {
          qs.client.cameraController.setCameraZoom(ss)
        })), ss.CJ(Fs.We, (ss => {
          let {
            UY: Ps,
            QY: as
          } = ss;
          qs.shakePlayerCamera(Ms.iN, Ps, as)
        })), ss.CJ(Fs.tc, (ss => {
          Ms.pE.Vas(Ms.iN).jumpMultiplier.setMultiplierType("jumpEffectAmount", ss)
        })), (0, Ps.onGameResetOnce)((() => {
          Ms.pE.Vas(Ms.iN).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), ss.CJ(Fs.N, (ss => {
          Ms.pE.j_(Ms.iN).applyImpulse(ss)
        })), ss.CJ(Fs.Se, (ss => {
          const qs = Ms.pE.j_(Ms.iN);
          qM().set(qs.n_, 0, 0, 0), qM().set(qs.k_, 0, 0, 0), qM().copy(qs.WJ, ss), qs.x_()
        })), (0, Ps.onGameResetOnce)((() => {
          (0, YM.setFloatingYValue)(Ms.pE.getState(Ms.iN, "physics"), Ms.pE.Iss(Ms.iN), null)
        })), ss.CJ(Fs.Ub, (ss => {
          let {
            uq: qs,
            Vq: Ps,
            wq: as
          } = ss;
          const Ys = (0, ns.e)(qs);
          if (Ys === Ms.iN) {
            const ss = Ms.pE.Iss(Ms.iN).position;
            as ??= Math.floor(ss[1]) - 1, (0, YM.setFloatingYValue)(Ms.pE.getState(Ms.iN, "physics"), Ms.pE.Iss(Ms.iN), Ps ? as : null)
          }(0, Ks.e)(Ms).setFloating(Ys, Ps, as);
          const bs = Ms.pE.getState(Ys, "floating");
          bs && (bs.isFloating = Ps, bs.wq = Ps ? as : null)
        }))
      }
    }

    function vM(ss, Ms, qs, Ps, as) {
      let Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ss.pE.ras(ss.iN)) return console.log("Got resync inven but don't have inven component"), void Ms.acknowledge(Ps);
      Ys && console.error("Had to sync inven"), Ms.oPs(Ps, as) && qs.ez("chestToggleFromServer", !1, !0), qs.ez("syncedInvenFromServer")
    }
    var FM = qs(42121),
      zM = qs(10905),
      XM = qs(42128),
      dM = qs(2409);
    var oM = qs(5854);

    function BM(ss) {
      const Ms = ss.ZX;
      let qs = 0,
        as = -1,
        bs = -1 / 0,
        gs = null,
        vs = !0;
      const zs = () => {
        if (++qs % 10 !== 0) return;
        const zs = (0, Ps.getLastReceivedPacketId)();
        if (zs <= as) return;
        const [Xs, ds, os] = ss.pE.wG(ss.iN), Bs = ! function(ss) {
          var Ms;
          let qs = null === (Ms = ss.pE.nYs(ss.iN)) || void 0 === Ms ? void 0 : Ms.cB;
          if (void 0 === qs) return !1;
          const Ps = new Set;
          for (; void 0 !== qs && !Ps.has(qs);) {
            var as;
            Ps.add(qs);
            const Ms = ss.pE.getState(qs, "smoothToServerPos"),
              Ys = Array.isArray(Ms) ? null : null === Ms || void 0 === Ms ? void 0 : Ms.serverPosition;
            if (Ys) {
              const Ms = ss.pE.wG(qs);
              if (Math.abs(Ms[0] - Ys[0]) > 10 || Math.abs(Ms[1] - Ys[1]) > 10 || Math.abs(Ms[2] - Ys[2]) > 10) return !0
            }
            qs = null === (as = ss.pE.nYs(qs)) || void 0 === as ? void 0 : as.cB
          }
          return !1
        }(ss) && function(ss, Ms, qs, Ps) {
          const as = Ys.f.bX;
          for (let Ys = 0; Ys < ss.length; Ys++) {
            const bs = ss[Ys];
            if (!(0, oM.f)(Ms, qs, Ps, bs[0] * as, bs[1] * as, bs[2] * as)) return !1
          }
          return !0
        }(Ms.FJ.rz, Xs, ds, os), Os = null === gs || Math.abs(Xs - gs[0]) > 8 || Math.abs(ds - gs[1]) > 8 || Math.abs(os - gs[2]) > 8, is = !vs || Os || performance.now() - bs >= 1e4;
        vs = Bs, Bs && is && (as = zs, bs = performance.now(), gs = [Xs, ds, os], (0, Ps.sendColyMessage)(Fs.og, {
          hb: zs
        }))
      };
      return ss.on("iX", zs), () => {
        ss.off("iX", zs)
      }
    }
    var OM = qs(42130),
      JM = qs(1855),
      iM = qs(4417),
      DM = qs(2227),
      tM = qs(4604),
      GM = qs(6492);
    class ZM {
      constructor(ss, Ms, qs) {
        this.Wd = ss, this.gameNameWithVariation = Ms, this.connectionResume = qs, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        GM.d.reset(), (0, FM.c)()
      }
      startChunkReports() {
        const ss = function(ss) {
            let Ms = null,
              qs = -1 / 0,
              as = null;
            const Ys = () => {
                as = null;
                const Ys = Math.ceil(ss.jT[0]),
                  bs = Math.ceil(ss.jT[1]);
                Ms && Ms[0] === Ys && Ms[1] === bs || (Ms = [Ys, bs], qs = performance.now(), (0, Ps.sendColyMessage)(Fs.lg, {
                  zg: Ys,
                  Xg: bs
                }))
              },
              bs = () => {
                null === as && (as = setTimeout(Ys, Math.max(0, qs + 250 - performance.now())))
              };
            return Ys(), ss.on("addRemoveDistanceChanged", bs), () => {
              ss.off("addRemoveDistanceChanged", bs), null !== as && (clearTimeout(as), as = null)
            }
          }(this.Wd.ZX),
          Ms = BM(this.Wd);
        this.stopChunkReports = () => {
          ss(), Ms()
        }
      }
      restartChunkStreaming() {
        (0, aM.l)(this.Wd, (0, vs.e)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - OM.b)), this.startChunkReports()
      }
      register(ss) {
        const Ms = this.Wd,
          qs = (0, vs.e)();
        ss.CJ(Fs.Rc, (ss => {
          ts.d.applyNewClientOptions(ss)
        })), ss.CJ(Fs.gd, (ss => {
          iM.d.onReceiveColyseusPing(ss)
        })), ss.CJ(Fs.Be, (ss => {
          let {
            key: Ms,
            value: qs
          } = ss;
          (0, Gs.setCookie)(this.gameNameWithVariation, Ms, qs)
        })), ss.CJ(Fs.Ie, (ss => {
          Ds.l.ez("setDiscordReportKey", ss)
        })), (0, Ps.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), ss.CJ(Fs.jc, (as => {
          const {
            Ls: Ys,
            Ts: bs
          } = as;
          if ((0, Ps.setAdjustment)(bs), this.connectionResume.onInitialInfo(as.ls, as.Rs), Ps.offlineInputReplay.WU(as.ys), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Ys);
            try {
              null === as.Cs && (0, vs.e)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), ps(Ms.ZX), ts.d.apply({
                shopInfo: null,
                _shopVersion: dM.b
              });
              const qs = Ms.pE.mas(Ms.iN);
              qs.BM && (qs.chestClosed(), Ds.l.ez("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), Ds.l.ez("initInfoReceived", ss)
            } finally {
              const ss = null === as.Cs ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = ss, this.connectionResume.onResumeInitialInfo(as.Cs, (() => {
                ss.endSeq = (0, vs.e)().client.inventoryPrediction.lastActionSeq
              })), null === ss && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Ys), Ds.l.ez("sessionReplayJoinTicket", as.Vs), DM.c.markAdmitted(), (0, aM.n)(Ms), Ds.l.ez("loadingScreenState", "loadingPage:loadingWorld"), Ms.oN = Ys, Ms.pE.Pas(Ms.iN, Ms.pE.names.entityName) && Ms.pE.RV(Ms.iN, Ms.pE.names.entityName), (0, vs.e)().setEntityName(Ms.oN, (0, vs.e)().getRawEntityName(Ms.iN)), Ms.hJ[Ms.oN] = {}, Ms.pE.lV(Ms.iN, Ms.pE.names.entityName), Ds.l.ez("initInfoReceived", ss), this.startChunkReports(), qs.client.onServerConnectionFinalised()
        })), ss.CJ(Fs.ie, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const ss = this.replayResume;
            if (this.replayResume = null, !ss) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: qs
            } = (0, vs.e)().client, {
              sync: as
            } = ss, Ys = new Set(Ps.offlineInputReplay.takeDroppedActions());
            if (as) {
              var bs;
              const Ps = null !== (bs = ss.endSeq) && void 0 !== bs ? bs : qs.lastActionSeq;
              qs.forget((ss => ss > as.tM && ss <= Ps || Ys.has(ss))), vM(Ms, qs, Ds.l, as.tM, as.load)
            } else qs.dropPending(), qs.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), ss.CJ(Fs.af, (ss => {
          let {
            dM: qs,
            DM: Ps,
            tM: as
          } = ss;
          const {
            inventoryPrediction: Ys
          } = (0, vs.e)().client, bs = () => {
            Ms.pE.mas(Ms.iN).loadFromString(qs)
          };
          this.replayResume && (this.replayResume.sync = {
            tM: as,
            load: bs
          }), vM(Ms, Ys, Ds.l, as, bs, Ps)
        })), ss.CJ(Fs.yd, (ss => {
          let {
            type: Ms,
            location1: qs,
            location2: Ps,
            location3: as,
            score: Ys
          } = ss;
          (0, tM.logProgressionEvent)({
            type: Ms,
            location1: qs,
            location2: Ps,
            location3: as,
            score: Ys
          })
        })), ss.CJ(Fs.ge, (ss => {
          let {
            type: Ms,
            resourceType: qs,
            amount: Ps,
            category: as,
            itemName: Ys
          } = ss;
          (0, tM.logResourceEvent)({
            type: Ms,
            resourceType: qs,
            amount: Ps,
            category: as,
            itemName: Ys
          })
        })), ss.CJ(Fs.Ac, (ss => {
          let {
            leaveEventType: Ms,
            category: qs,
            subCategory: Ps,
            value: as
          } = ss;
          (0, tM.updateLeaveValue)({
            leaveEventType: Ms,
            category: qs,
            subCategory: Ps,
            value: as
          })
        })), ss.CJ(Fs.Mb, (ss => {
          let {
            cat1: Ms,
            cat2: qs,
            cat3: Ps,
            value: as
          } = ss;
          (0, tM.logCustomAnalyticsEvent)({
            cat1: Ms,
            cat2: qs,
            cat3: Ps,
            value: as
          })
        })), ss.CJ(Fs.vc, (ss => {
          (0, vs.e)().client.leaveGameUnwanted({
            reason: (0, zM.d)(ss),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, JM.navigatePreserveSearch)("/")
        })), ss.CJ(Fs.oe, (ss => {
          Ds.l.ez("serverUpdating", Date.now() + ss, !0)
        })), ss.CJ(Fs.Nc, XM.c), ss.CJ(Fs.Ic, (ss => {
          console.error(`[logErrorToConsole]: ${ss}`)
        }))
      }
    }
    var UM = qs(42133),
      QM = qs(42138),
      WM = qs(782),
      EM = qs(39789),
      cM = qs(3811),
      SM = qs(5471);
    class pM {
      constructor(ss, Ms) {
        this.Wd = ss, this.clientApi = Ms
      }
      register(ss) {
        const Ms = this.Wd,
          qs = (0, vs.e)();
        ss.CJ(Fs.rb, (ss => {
          let {
            chatMsgId: Ms,
            worldCodeLineId: qs,
            content: Ps,
            chatterEId: as,
            chatterObjectsToReplay: Ys
          } = ss;
          Ds.l.ez("chat", {
            serverChatMsgId: Ms,
            worldCodeLineId: qs,
            content: Ps,
            chatterEId: as,
            chatterObjectsToReplay: Ys
          }, !0)
        })), ss.CJ(Fs.qb, (ss => {
          let {
            chatMsgId: Ms
          } = ss;
          Ds.l.ez("chatRemoved", Ms, !0)
        })), ss.CJ(Fs.ff, (ss => {
          Ds.l.ez("TopRightHelper", ss, !0)
        })), ss.CJ(Fs.cf, (ss => {
          (0, UM.e)(ss)
        })), ss.CJ(Fs.yc, (ss => {
          let {
            category: Ms,
            timeframe: qs,
            data: Ps
          } = ss;
          Ds.l.ez("leaderboardResponse", {
            category: Ms,
            timeframe: qs,
            data: Ps
          })
        })), ss.CJ(Fs.Ze, (() => {
          Ds.l.ez("showShopTutorial", null, !0)
        })), ss.CJ(Fs.ud, (ss => {
          Ds.l.ez("progressBarUpdate", ss, !0)
        })), ss.CJ(Fs.nc, (ss => {
          Ds.l.ez("middleScreenBarInitiate", {
            duration: ss.qY,
            PY: ss.PY,
            horizBarRemOffset: ss.aY
          }, !0)
        })), ss.CJ(Fs.Kd, (() => {
          Ds.l.ez("middleScreenBarRemove", !0)
        })), ss.CJ(Fs.Fe, (ss => {
          let {
            id: Ms,
            position: qs,
            style: Ps,
            Mq: as,
            Pq: Ys
          } = ss;
          Ds.l.ez("setDirectionArrow", {
            id: Ms,
            position: qs,
            style: Ps,
            text: (0, Fs.v)(as),
            Pq: Ys
          }, !0)
        })), ss.CJ(Fs.Ab, (ss => {
          let {
            id: Ms
          } = ss;
          Ds.l.ez("clearDirectionArrow", {
            id: Ms
          }, !0)
        })), ss.CJ(Fs.Kb, (ss => {
          (0, SM.onCosmeticPackGranted)(ss)
        })), ss.CJ(Fs.Wc, (ss => {
          let {
            id: Ms,
            oq: qs
          } = ss;
          const {
            type: as,
            params: Ys
          } = (0, QM.e)(qs), bs = {
            ...Ys
          };
          for (const Ps of QM.c) Ps in bs && bs[Ps] && (bs[Ps] = (0, Fs.v)(bs[Ps]));
          GM.d.queueQTE(Ms, as, bs).getResult().then((ss => {
            "boolean" === typeof ss && (0, Ps.sendColyMessage)(Fs.Bi, {
              qteId: Ms,
              qteResponse: ss
            })
          }))
        })), ss.CJ(Fs.Od, (ss => {
          GM.d.cancelQTE(ss)
        })), (0, Ps.onGameResetOnce)((() => {
          GM.d.reset()
        })), ss.CJ(Fs.Yc, (ss => {
          let {
            id: Ms,
            clientParameters: qs
          } = ss;
          (0, FM.f)(Ms, qs)
        })), ss.CJ(Fs.Qd, (ss => {
          (0, FM.g)(ss)
        })), ss.CJ(Fs.kf, (ss => {
          let {
            text: Ms,
            id: qs,
            destructive: as
          } = ss;
          (0, FM.k)(qs, Ms, as, (ss => {
            (0, Ps.sendColyMessage)(Fs.Sj, {
              mg: qs,
              sv: ss,
              Mv: 5
            })
          }))
        })), ss.CJ(Fs.bd, (ss => {
          let {
            info: Ms
          } = ss;
          Ds.l.ez("overShopInfo", Ms, !0)
        })), ss.CJ(Fs.Yb, (ss => {
          let {
            UM: qs,
            QM: Ps
          } = ss;
          this.clientApi.openShop(Ms.iN, qs, Ps)
        })), ss.CJ(Fs.Xb, (ss => {
          let {
            cs: Ms,
            Hs: qs,
            Ks: Ps
          } = ss;
          Ds.l.ez("flyingMiddleMessage", {
            content: (0, Fs.v)(Ms),
            Hs: qs,
            Ks: Ps
          }, !0)
        })), ss.CJ(Fs.zf, (ss => {
          const Ms = ss === WM.i ? null : {
            message: `Currently loaded as variation: ${ss}`,
            type: "Warning"
          };
          Ds.l.ez("showPermanentBottomMessage", Ms, !0)
        })), ss.CJ(Fs.Zb, (ss => {
          let {
            messageType: Ms,
            data: Ps
          } = ss;
          (0, EM.g)(Ms) ? (0, EM.d)(Ms, Ps) : ("freeCamPerms" === Ms && qs.client.freeCameraController.setPerms(Ps.key, Ps.value), qs.client.triggerGameCallback("onReceivedMessageFromServer", Ms, Ps))
        })), ss.CJ(Fs.Fb, cM.h)
      }
    }
    class HM {
      constructor(ss, Ms, qs, Ps) {
        this.gameNameWithVariation = ss, this.Wd = qs, this.connectionResume = Ps, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new Us.e(Ms, this.Wd)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, Ps.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      Los(ss) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new Us.e(ss, this.Wd), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(ss, Ms) {
        const qs = this.Wd,
          Ps = ss => {
            this.stateReplicationHandler.setUpIfQueued(ss)
          };
        new ZM(qs, this.gameNameWithVariation, this.connectionResume).register(ss), new Hs(qs).register(ss), new rs(qs).register(ss), new Ls(qs, Ps).register(ss), new us(qs, Ps).register(ss), new pM(qs, Ms).register(ss), new gM(qs, Ps).register(ss)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var KM = qs(42146),
      nM = qs(42149),
      IM = qs(1072),
      kM = qs(2168);
    class xM {
      constructor(ss, Ms, qs, Ps) {
        this.msgHandler = qs, this.listener = Ps, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new KM.b({
          reconnect: ss,
          isLive: () => Ps.isLive(),
          onReconnected: ss => {
            this.resumeOnRoom(ss)
          },
          onGaveUp: (ss, Ms) => {
            Ps.onGaveUp(ss, Ms)
          },
          freeze: Ms,
          releaseSeat: Ms => {
            ss(Ms).then((ss => {
              ss.leave(!0)
            }), (ss => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", ss)
            }))
          }
        })
      }
      onInitialInfo(ss, Ms) {
        this.session.onInitialInfo(ss, Ms)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(ss, Ms) {
        if (this.session.onResuming(), null === ss) {
          try {
            (0, vs.e)().client.itemDropPrediction.reset()
          } catch (qs) {
            console.error("Error dropping the item drop predictions on resuming", qs)
          }
          return Ps.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, vs.e)().client.itemDropPrediction.onResumeReplayOffered(), Ps.offlineInputReplay.replayFrom(ss.hs, Ms)
      }
      onResumed(ss) {
        this.setSuspended(!1), (0, Ps.resendBeacons)();
        try {
          ss()
        } catch (Ms) {
          console.error("Error completing the resume", Ms)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(ss) {
        const Ms = (0, IM.onVisitSessionGameServerConnected)((() => ss.connection.isOpen));
        ss.mG(Ms);
        const qs = new nM.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(ss, "silent"), ss.leave(!1))
        }));
        ss.onStateChange((() => {
          qs.heard()
        }));
        const Ps = Ms => {
          Ms.persisted || ss.leave(!0)
        };
        window.addEventListener("pagehide", Ps), ss.mG(((Ms, qs) => {
          if (ss === this.attachedRoom && this.listener.isLive()) return (0, Ys.i)(Ms) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${Ms}, reconnecting`), this.listener.onDropped(Ms, qs), void this.onConnectionDropped(ss, String(Ms))) : void this.listener.onRoomLeft(Ms, qs)
        })), this.attachedRoom = ss, this.detachRoomListeners = () => {
          Ms(), qs.dispose(), window.removeEventListener("pagehide", Ps)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(ss) {
        ss !== this.suspended && (this.suspended = ss, (0, Ps.setConnectionSuspended)(ss), (0, vs.e)().client.itemDropPrediction.setSuspended(ss))
      }
      detachRoom() {
        var ss;
        null === (ss = this.detachRoomListeners) || void 0 === ss || ss.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(ss, Ms) {
        (0, kM.reportClientError)("disconnect", "Left room", Ms), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), Ps.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(ss.reconnectionToken)
      }
      resumeOnRoom(ss) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), ss.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Ns.o)(), Ps.offlineInputReplay.onConnectionReplaced(), this.msgHandler.Los(ss), this.listener.onReconnected(ss), this.attachRoom(ss)
      }
    }
    var LM = qs(2861),
      TM = qs(2868),
      lM = qs(1654),
      AM = qs(1576),
      fM = qs(6097),
      RM = qs(4989),
      yM = qs(1578),
      CM = qs(40761),
      eM = qs(42156),
      hM = qs(10910),
      NM = qs(42158),
      uM = qs(1492),
      VM = qs(8188),
      wM = qs(39015),
      rM = qs(2087),
      jM = qs(4422),
      mM = qs(1660),
      sq = qs(1831);

    function Mq(ss) {
      var Ms, qs;
      if ("object" !== typeof ss || null === ss) return {
        errType: typeof ss
      };
      const Ps = ss;
      return {
        errType: null !== (Ms = null === (qs = ss.constructor) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : "",
        errName: "string" === typeof Ps.name ? Ps.name : "",
        eventType: "string" === typeof Ps.type ? Ps.type : "",
        errStack: "string" === typeof Ps.stack ? Ps.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function qq(ss) {
      if ("undefined" !== typeof ProgressEvent && ss instanceof ProgressEvent) return !0;
      if (!(ss instanceof Error)) return !1;
      const Ms = ss.code;
      return "ServerError" === ss.name && void 0 === Ms || "AbortError" === ss.name || "seat reservation expired." === ss.message || "early_leave" === ss.message
    }(0, Os.q)((ss => {
      (0, kM.reportClientError)("wasm_net", ss)
    }));
    let Pq = !0;

    function aq() {
      Pq = !1
    }
    class Yq {
      constructor(ss) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Wd = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = ss.gameNameWithVariation, this.lobbyName = ss.lobbyName, this.colyClient = ss.colyClient, this.userContext = ss.userContext
      }
      async connectToServer(ss, Ms, qs) {
        ts.d.reset(), ss.hJ = {
          [ss.iN]: {}
        }, ss.oN = void 0, (0, Ns.o)(), (0, vs.e)().removeAllEntityNames(), (0, vs.e)().setEntityName(ss.iN, this.userContext.getPlayerName()), (0, lM.s)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, rM.i)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const bs = performance.now();
        qs.aborted || (0, AM.E)("wasm_core_ready", bs);
        const gs = (0, NM.g)(this.userContext, (() => {
          const {
            roomName: Ps,
            joinOptions: as
          } = (0, Zs.e)(this.userContext, this.gameNameWithVariation, this.lobbyName, Ms, (ss => RM.b.isUsingCustomGameTexturePack(ss)));
          return as.joinAdHold = this.joinAdHold, as.renderBackend = (0, jM.b)(ss.OX), (0, mM.k)((() => (0, jM.b)(ss.OX))), (0, eM.f)((() => this.colyClient.joinOrCreateUntil(qs, Ps, as)), qs)
        }));
        return Ds.l.ez("loadingScreenState", "loadingPage:joiningLobby"), await gs.then((Ms => {
          if (this.joinedAt = performance.now(), (0, AM.E)("wasm_joined", this.joinedAt), this.Wd = ss, this.joinAdHold) {
            const ss = (0, rM.v)((() => {
              Ms.send(as.d), (0, AM.z)(), DM.c.markJoinAdEnded()
            }));
            Ms.mG(ss), (0, Ps.onGameResetOnce)(ss)
          }
          const qs = new is(Ms);
          this.connectionResume = new xM((ss => this.colyClient.reconnect(ss)), (Ms => {
            ss.eT(Ms)
          }), qs, {
            isLive: () => (0, vs.e)().client.getMsgHandler() === qs,
            onDropped: (ss, Ms) => {
              (0, TM.g)(ss) || this.logUnrecognisedConnectionLoss(ss, void 0, {
                site: "drop",
                closeReason: null !== Ms && void 0 !== Ms ? Ms : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (ss, Ms) => {
              this.onRoomLeft(ss, Ms)
            },
            onReconnected: ss => {
              this.incomingMsgInitialisor.Los(ss), this.checkSendPath = (0, CM.d)(qs, ss, Os.t)
            },
            onGaveUp: (ss, Ms) => {
              this.onResumeGaveUp(ss, Ms)
            }
          }), this.connectionResume.attachRoom(Ms), (0, Ps.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Ys = qs.send,
            bs = qs.CJ,
            gs = qs.jYs.send,
            Fs = qs.jYs.CJ,
            zs = qs.kos;
          this.checkSendPath = (0, CM.d)(qs, Ms, Os.t);
          const Xs = setInterval((() => {
            Ys === qs.send && bs === qs.CJ && gs === qs.jYs.send && Fs === qs.jYs.CJ && zs === qs.kos || aq(), this.checkSendPath()
          }), 1e4);
          return (0, Ps.onGameResetOnce)((() => {
            clearInterval(Xs)
          })), {
            success: !0,
            successDetails: qs
          }
        })).catch((Ms => {
          if (qs.aborted && Ms === (0, uM.f)(qs)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (Ms instanceof VM.d) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: Ms.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, wM.b)(Ms, Ms.leg)
            }
          };
          ss.kO(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${Ms.code}\n`, Ms);
          const Ps = Ms.code;
          return Ps !== Ys.b.serverUpdating.code || (0, lM.k)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(Ps, Ms.message, {
                site: "join",
                sinceJoinStart: (0, TM.c)(performance.now() - bs),
                ...Mq(Ms)
              }, qq(Ms)),
              rematch: (0, eM.d)(Ms),
              gameRefused: (0, hM.b)(Ms),
              joinFailure: (0, wM.b)(Ms, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Ys.b.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(ss, Ms, qs) {
        Ds.l.ez("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new HM(this.gameNameWithVariation, Ms.jYs, ss, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const as = Ms.yos();
        this.incomingMsgInitialisor.setupOnMessageListeners(as, qs), (0, Ps.onConnectionToServerReady)(as, Ms), this.joinAdHold && DM.c.markAdmissionAwaited(), as.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(ss, Ms) {
        (0, yM.xO)(new Error("Reconnect failed"), {
          ...(0, LM.p)(Ms),
          game: this.gameNameWithVariation
        }), (0, kM.reportClientError)("disconnect", "Reconnect failed", Ms.reason), (0, vs.e)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !ss,
          canPlayAgain: ss,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, JM.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, TM.c)(performance.now() - this.joinedAt)
      }
      onRoomLeft(ss, Ms) {
        var qs;
        if (ss === Ys.b.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${ss}`), ss === Ys.b.serverUpdating.code && !(0, lM.k)()) return (0, kM.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, vs.e)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.Wd.kO(`Kicked from server with code ${ss}`, new Error);
        const Ps = Object.keys(Ys.b).find((Ms => Ys.b[Ms].code === ss));
        (0, kM.reportClientError)("disconnect", "Left room", null !== Ps && void 0 !== Ps ? Ps : String(ss)), sq.e.leftGame(this.gameNameWithVariation, ss);
        const as = this.onConnectionToServerLost(ss, void 0, {
          site: "leave",
          closeReason: null !== Ms && void 0 !== Ms ? Ms : "",
          sinceJoined: this.sinceJoined()
        });
        (0, vs.e)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${as.reason}`,
          canReconnect: as.canReconnect,
          requiresRefresh: as.requiresRefresh,
          automaticallyReconnect: null !== (qs = as.automaticallyReconnect) && void 0 !== qs && qs
        }), (0, JM.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, fM.D)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, JM.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(ss, Ms, qs) {
        var Ps;
        let as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (Ps = Ms) && void 0 !== Ps && Ps.endsWith(Ys.m) && (this.userContext.invalidateTrafficCode(), Ms = Ms.replace(Ys.m, "")), ss === Ys.b.outdatedVersion.code) return console.error("Outdated client with version ", bs.b, ", refreshing page"), (0, Gs.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (ss === Ys.b.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, Gs.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const bs in Ys.b) {
          const {
            code: qs,
            text: Ps,
            canReconnect: as
          } = Ys.b[bs];
          if (qs === ss) {
            console.log("matched known error", ss, "leaving game");
            return {
              reason: "" !== Ps ? Ps : Ms || `Code: ${ss}`,
              requiresRefresh: !1,
              canReconnect: as,
              automaticallyReconnect: qs === Ys.b.customGameUpdated.code || qs === Ys.b.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, TM.e)(ss) || as ? console.warn("Connection lost", ss, Ms) : this.logUnrecognisedConnectionLoss(ss, Ms, qs), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${ss}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: as ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(ss, Ms, qs) {
        (0, yM.xO)(new Error("Unrecognised connection loss"), {
          code: String(ss),
          cause: null !== Ms && void 0 !== Ms ? Ms : "",
          ...qs,
          game: this.gameNameWithVariation,
          ...(0, TM.k)()
        })
      }
    }
  },
  42069: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Vq,
      i: () => MP
    });
    var Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is, ks, xs, Ls, Ts, ls, As, fs, Rs, ys, Cs, es, hs, Ns, us, Vs, ws, rs, ms, sM, MM, qM, PM, aM, YM, bM, gM, vM, FM, zM, XM, dM, oM, BM, OM, JM, iM, DM, tM, GM, ZM, UM, QM, WM, EM, cM, SM, pM, HM, KM, nM, IM, kM, xM, LM, TM, lM, AM, fM, RM, yM, CM, eM, hM, NM, uM, VM, wM, rM, jM, mM, sq = qs(28),
      Mq = qs(40133),
      qq = qs(42080),
      Pq = qs(42088),
      aq = qs(11147),
      Yq = qs(763),
      bq = qs(758),
      gq = qs(39329);
    let vq = (Ps = (0, aq.type)("number"), as = (0, aq.type)("number"), Ys = (0, aq.type)("number"), bs = (0, aq.type)("number"), gs = (0, aq.type)("number"), vs = (0, aq.type)("number"), Fs = (0, aq.type)("string"), zs = class extends aq.Schema {
        constructor() {
          super(...arguments), (0, qq.e)(this, "id", Xs, this), (0, qq.e)(this, "amount", ds, this), (0, qq.e)(this, "x", os, this), (0, qq.e)(this, "y", Bs, this), (0, qq.e)(this, "z", Os, this), (0, qq.e)(this, "size", is, this), (0, qq.e)(this, "attributes", Ds, this)
        }
      }, Xs = (0, Pq.e)(zs.prototype, "id", [Ps], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ds = (0, Pq.e)(zs.prototype, "amount", [as], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), os = (0, Pq.e)(zs.prototype, "x", [Ys], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Bs = (0, Pq.e)(zs.prototype, "y", [bs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Os = (0, Pq.e)(zs.prototype, "z", [gs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), is = (0, Pq.e)(zs.prototype, "size", [vs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Ds = (0, Pq.e)(zs.prototype, "attributes", [Fs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), zs),
      Fq = (ts = (0, aq.type)("string"), Gs = (0, aq.type)("string"), Zs = class extends aq.Schema {
        constructor() {
          super(...arguments), (0, qq.e)(this, "itemName", Us, this), (0, qq.e)(this, "enchantmentTier", Qs, this)
        }
      }, Us = (0, Pq.e)(Zs.prototype, "itemName", [ts], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Qs = (0, Pq.e)(Zs.prototype, "enchantmentTier", [Gs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Zs),
      zq = (Ws = (0, aq.type)("string"), Es = (0, aq.type)("string"), cs = (0, aq.type)("number"), Ss = (0, aq.type)("number"), ps = (0, aq.type)("number"), Hs = (0, aq.type)("float32"), Ks = (0, aq.type)("float32"), ns = (0, aq.type)("float32"), Is = (0, aq.type)("string"), ks = (0, aq.type)(["number"]), xs = (0, aq.type)("boolean"), Ls = class extends aq.Schema {
        constructor() {
          super(...arguments), (0, qq.e)(this, "type", Ts, this), (0, qq.e)(this, "name", ls, this), (0, qq.e)(this, "x", As, this), (0, qq.e)(this, "y", fs, this), (0, qq.e)(this, "z", Rs, this), (0, qq.e)(this, "xRotation", ys, this), (0, qq.e)(this, "yRotation", Cs, this), (0, qq.e)(this, "zRotation", es, this), (0, qq.e)(this, "followingEId", hs, this), (0, qq.e)(this, "followingOffset", Ns, this), (0, qq.e)(this, "shouldMatchFollowingEntityRotation", us, this)
        }
      }, Ts = (0, Pq.e)(Ls.prototype, "type", [Ws], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ls = (0, Pq.e)(Ls.prototype, "name", [Es], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), As = (0, Pq.e)(Ls.prototype, "x", [cs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), fs = (0, Pq.e)(Ls.prototype, "y", [Ss], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Rs = (0, Pq.e)(Ls.prototype, "z", [ps], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ys = (0, Pq.e)(Ls.prototype, "xRotation", [Hs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Cs = (0, Pq.e)(Ls.prototype, "yRotation", [Ks], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), es = (0, Pq.e)(Ls.prototype, "zRotation", [ns], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), hs = (0, Pq.e)(Ls.prototype, "followingEId", [Is], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ns = (0, Pq.e)(Ls.prototype, "followingOffset", [ks], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new aq.ArraySchema(0, 0, 0)
        }
      }), us = (0, Pq.e)(Ls.prototype, "shouldMatchFollowingEntityRotation", [xs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Ls),
      Xq = (Vs = (0, aq.type)("float32"), ws = (0, aq.type)("float32"), rs = (0, aq.type)("boolean"), ms = (0, aq.type)("boolean"), sM = (0, aq.type)("float32"), MM = (0, aq.type)("boolean"), qM = (0, aq.type)("string"), PM = (0, aq.type)("string"), aM = (0, aq.type)("string"), YM = (0, aq.type)("string"), bM = (0, aq.type)(["number"]), gM = (0, aq.type)("number"), vM = (0, aq.type)({
        map: Fq
      }), FM = class extends zq {
        constructor() {
          super(...arguments), (0, qq.e)(this, "scale", zM, this), (0, qq.e)(this, "speed", XM, this), (0, qq.e)(this, "jumping", dM, this), (0, qq.e)(this, "crouching", oM, this), (0, qq.e)(this, "cameraPitch", BM, this), (0, qq.e)(this, "armSwinging", OM, this), (0, qq.e)(this, "heldItemName", JM, this), (0, qq.e)(this, "heldItemEnchantmentTier", iM, this), (0, qq.e)(this, "pose", DM, this), (0, qq.e)(this, "ridingVehicleEId", tM, this), (0, qq.e)(this, "meshOffset", GM, this), (0, qq.e)(this, "baseRenderHeading", ZM, this), (0, qq.e)(this, "armour", UM, this)
        }
      }, zM = (0, Pq.e)(FM.prototype, "scale", [Vs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), XM = (0, Pq.e)(FM.prototype, "speed", [ws], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), dM = (0, Pq.e)(FM.prototype, "jumping", [rs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), oM = (0, Pq.e)(FM.prototype, "crouching", [ms], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), BM = (0, Pq.e)(FM.prototype, "cameraPitch", [sM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), OM = (0, Pq.e)(FM.prototype, "armSwinging", [MM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), JM = (0, Pq.e)(FM.prototype, "heldItemName", [qM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), iM = (0, Pq.e)(FM.prototype, "heldItemEnchantmentTier", [PM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), DM = (0, Pq.e)(FM.prototype, "pose", [aM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), tM = (0, Pq.e)(FM.prototype, "ridingVehicleEId", [YM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), GM = (0, Pq.e)(FM.prototype, "meshOffset", [bM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new aq.ArraySchema(0, 0, 0)
        }
      }), ZM = (0, Pq.e)(FM.prototype, "baseRenderHeading", [gM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), UM = (0, Pq.e)(FM.prototype, "armour", [vM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new aq.MapSchema
        }
      }), FM),
      dq = (QM = (0, aq.type)("string"), WM = (0, aq.type)("string"), EM = (0, aq.type)("string"), cM = (0, aq.type)("uint8"), SM = class extends Xq {
        constructor() {
          super(...arguments), (0, qq.e)(this, "variation", pM, this), (0, qq.e)(this, "ownerDbId", HM, this), (0, qq.e)(this, "metaInfo", KM, this), (0, qq.e)(this, "aiState", nM, this)
        }
      }, pM = (0, Pq.e)(SM.prototype, "variation", [QM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), HM = (0, Pq.e)(SM.prototype, "ownerDbId", [WM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), KM = (0, Pq.e)(SM.prototype, "metaInfo", [EM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), nM = (0, Pq.e)(SM.prototype, "aiState", [cM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), SM);
    IM = (0, aq.type)("string"), kM = (0, aq.type)("string"), xM = (0, aq.type)("string"), LM = (0, aq.type)("string"), TM = class extends zq {
      constructor() {
        super(...arguments), (0, qq.e)(this, "meshKind", lM, this), (0, qq.e)(this, "meshOpts", AM, this), (0, qq.e)(this, "pose", fM, this), (0, qq.e)(this, "leaderboardTop", RM, this)
      }
    }, lM = (0, Pq.e)(TM.prototype, "meshKind", [IM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), AM = (0, Pq.e)(TM.prototype, "meshOpts", [kM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), fM = (0, Pq.e)(TM.prototype, "pose", [xM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), RM = (0, Pq.e)(TM.prototype, "leaderboardTop", [LM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function oq(ss) {
      return Object.keys(aq.Metadata.getFields(ss))
    }
    const Bq = oq(dq);
    for (const qP of Yq.v)
      if (!Bq.includes(qP)) throw new Error(`Mob Schema is missing a networked property: "${qP}"`);
    const Oq = oq((yM = (0, aq.type)("string"), CM = (0, aq.type)("float32"), eM = (0, aq.type)("float32"), hM = (0, aq.type)("float32"), NM = (0, aq.type)("float32"), uM = class extends zq {
      constructor() {
        super(...arguments), (0, qq.e)(this, "soundName", VM, this), (0, qq.e)(this, "volume", wM, this), (0, qq.e)(this, "refDistance", rM, this), (0, qq.e)(this, "maxHearDist", jM, this), (0, qq.e)(this, "rate", mM, this)
      }
    }, VM = (0, Pq.e)(uM.prototype, "soundName", [yM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), wM = (0, Pq.e)(uM.prototype, "volume", [CM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), rM = (0, Pq.e)(uM.prototype, "refDistance", [eM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return gq.i
      }
    }), jM = (0, Pq.e)(uM.prototype, "maxHearDist", [hM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return gq.e
      }
    }), mM = (0, Pq.e)(uM.prototype, "rate", [NM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), uM));
    for (const qP of bq.k)
      if (!Oq.includes(qP)) throw new Error(`AudioEntity Schema is missing a replicated property: "${qP}"`);
    var Jq = qs(41492),
      iq = qs(789),
      Dq = qs(766),
      tq = qs(41262),
      Gq = qs(3373),
      Zq = qs(450),
      Uq = qs(40192),
      Qq = qs(41149),
      Wq = qs(3482),
      Eq = qs(40161),
      cq = qs(41514),
      Sq = qs(40626),
      pq = qs(462),
      Hq = qs.n(pq),
      Kq = qs(40980),
      nq = qs(40052),
      Iq = qs(41124),
      kq = qs(41161);
    class xq {
      constructor(ss, Ms) {
        this.bloxd = ss, this.eId = Ms, this.Wd = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.kB = !1, this.Wd = ss.Wd
      }
      initClient(ss) {
        var Ms, qs, Ps;
        this.colyseusEntity = ss, this.meshKind = ss.meshKind, this.meshOpts = ss.meshOpts, this.leaderboardTop = ss.leaderboardTop, this.Wd.pE.add([ss.x, ss.y, ss.z], 1, 1, null, null, !1, !1, this.eId), this.Wd.pE.lV(this.eId, "smoothToServerPos");
        const as = "Person" === this.meshKind;
        this.Wd.pE.lV(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...as ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: as ? [{
            nodeName: "HeadMesh",
            softTolerance: cq.l,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = sq.l.subscribe(`otherEntitySettings|${this.eId}|canSee`, (ss => {
          this.updateHidingMeshMgr()
        }));
        const Ys = () => {
          const ss = this.Wd.pE.Ras(this.eId);
          if (!ss) return;
          const Ms = (0, Sq.e)(this.eId);
          if ("number" === typeof ss.mN) {
            var qs, Ps, as, Ys;
            const bs = null === (qs = (0, Wq.k)("head", null === (as = this.getSpec()) || void 0 === as || null === (Ys = as.opts.textures) || void 0 === Ys ? void 0 : Ys.head)) || void 0 === qs || null === (Ps = qs.personModel) || void 0 === Ps ? void 0 : Ps.fullBody;
            return this.Wd.OX.hN.setPickable(ss.mN, Ms && !bs), void(0, nq.updatePersonAttachmentPickability)(this.Wd, this.eId, Ms)
          }
          const bs = ss.mesh;
          if (bs)
            for (const gs of [bs, ...bs.getChildMeshes(!1)]) "MJ" in gs && !gs.name.startsWith("Cape|") && (gs.MJ = Ms)
        };
        this.canAttackSub = sq.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Ys), this.interactableSub = sq.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, Ys), this.overlayColourSub = sq.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (ss => {
          this.updateOverlayColour(ss)
        })), this.opacitySub = sq.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (ss => {
          this.updateOpacity(ss)
        })), this.zIndexSub = sq.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (ss => {
          this.updateZIndex(ss)
        }));
        const bs = this.Wd.hJ[this.Wd.iN][this.eId];
        this.updateOverlayColour(null !== (Ms = null === bs || void 0 === bs ? void 0 : bs.overlayColour) && void 0 !== Ms ? Ms : null), this.updateOpacity(null !== (qs = null === bs || void 0 === bs ? void 0 : bs.opacity) && void 0 !== qs ? qs : 1), this.updateZIndex(null !== (Ps = null === bs || void 0 === bs ? void 0 : bs.zIndex) && void 0 !== Ps ? Ps : 0), this.multilineTextBoxSub = (0, Eq.u)(this.Wd, this.eId)
      }
      onChangeClient(ss, Ms) {
        if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, Eq.y)(this.Wd, this.eId, ss, Ms);
        else if ("pose" === ss) {
          const ss = this.Wd.pE.Vas(this.eId);
          ss && (ss.pose = Ms || "standing")
        } else "meshKind" === ss || "meshOpts" === ss ? (this[ss] = Ms, this.queueMeshRebuild()) : "name" === ss && "" !== Ms ? this.updateHidingMeshMgr() : "leaderboardTop" === ss && (this.leaderboardTop = Ms, sq.l.ez(`leaderboardTop|${this.eId}`, Ms))
      }
      disposeClient() {
        this.kB = !0, this.Wd.pE.deleteEntity(this.eId), sq.l.unsubscribe(this.canSeeSub), sq.l.unsubscribe(this.canAttackSub), sq.l.unsubscribe(this.interactableSub), sq.l.unsubscribe(this.overlayColourSub), sq.l.unsubscribe(this.opacitySub), sq.l.unsubscribe(this.zIndexSub), sq.l.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var ss, Ms;
        return {
          canSee: null !== (ss = null === (Ms = this.Wd.hJ[this.Wd.iN][this.eId]) || void 0 === Ms ? void 0 : Ms.canSee) && void 0 !== ss && ss,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var ss, Ms, qs;
        const {
          Wd: Ps
        } = this, {
          pE: as
        } = Ps, Ys = this.getCurrentHidingMeshMgrState();
        if ((0, Zq.Be)(this.previousHidingMeshManagerState, Ys)) return;
        if (this.previousHidingMeshManagerState = Ys, as.RV(this.eId, "hidingMeshManager"), null === (ss = Ps.hJ[Ps.iN][this.eId]) || void 0 === ss || !ss.canSee) return;
        const bs = this.getSpec();
        if (!bs) return;
        const {
          type: gs,
          opts: vs
        } = bs;
        "Person" === gs && (vs.textures = (0, Wq.r)(vs.textures)), vs.eId = this.eId, as.lV(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var ss, Ms, qs;
            "Leaderboard" === gs && (vs.leaderboardTop = this.leaderboardTop);
            const Ys = this.bloxd.client.meshCreator.getEntityMesh(gs, vs, (ss => {
              var Ms, qs;
              if ("number" === typeof ss) {
                var as, Ys, bs;
                const Ms = Ps.OX.hN;
                Ms.setEntityId(ss, this.eId);
                const qs = "Person" === gs && (null === (as = (0, Wq.k)("head", null === (bs = vs.textures) || void 0 === bs ? void 0 : bs.head)) || void 0 === as || null === (Ys = as.personModel) || void 0 === Ys ? void 0 : Ys.fullBody);
                return void Ms.setPickable(ss, (0, Sq.e)(this.eId) && !qs)
              }
              const Fs = ss;
              for (const gs of [Fs, ...Fs.getChildMeshes(!1)]) void 0 === gs.MJ || gs.name.startsWith("Cape|") || (gs.MJ = (0, Sq.e)(this.eId), gs.metadata ??= new Ps.OX.qJ, gs.metadata.eId = this.eId);
              this.updateOpacity(null !== (Ms = null === (qs = Ps.hJ[Ps.iN][this.eId]) || void 0 === qs ? void 0 : qs.opacity) && void 0 !== Ms ? Ms : 1)
            }));
            if (!Ys) return;
            const {
              mN: bs,
              mesh: Fs,
              meshOffset: zs,
              nameYOffset: Xs,
              modelLoaded: ds
            } = Ys;
            null === ds || void 0 === ds || ds.then((() => {
              var ss;
              (null === (ss = as.Ras(this.eId)) || void 0 === ss ? void 0 : ss.mesh) === Fs && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const os = null === bs ? null : Ps.OX.hN.Gbs(bs, 0);
            if (as.lV(this.eId, as.names.mesh, {
                mN: bs,
                Pbs: os,
                mesh: Fs,
                wzs: !1,
                rzs: "Leaderboard" !== gs,
                offset: zs.slice(),
                Vzs: "ParticleEmitter" === gs && vs.followTargetMeshOffset ? ss => {
                  var Ms;
                  Hq().copy(ss, zs);
                  const qs = null === (Ms = as.nYs(this.eId)) || void 0 === Ms ? void 0 : Ms.cB,
                    Ps = void 0 === qs ? null : as.Vas(qs);
                  if (Ps) {
                    var Ys, bs;
                    const Ms = this.bloxd.getEntityHeading(null !== (Ys = Ps.ridingVehicleEId) && void 0 !== Ys ? Ys : qs, !0),
                      as = Math.sin(Ms),
                      gs = Math.cos(Ms);
                    ss[0] += Ps.meshOffset[0] * gs + Ps.meshOffset[2] * as, ss[1] += Ps.meshOffset[1], ss[2] += Ps.meshOffset[2] * gs - Ps.meshOffset[0] * as;
                    const vs = null !== (bs = Ps.ridingVehicleEId) && void 0 !== bs ? bs : null;
                    null !== vs && (0, kq.e)(this.Wd, vs, ss)
                  }
                } : null
              }), "Person" === gs) {
              var Bs, Os, is, Ds;
              as.lV(this.eId, as.names.meshAttachments, {
                personFullBody: null !== (Bs = null === (Os = (0, Wq.k)("head", null === (Ds = vs.textures) || void 0 === Ds ? void 0 : Ds.head)) || void 0 === Os || null === (is = Os.personModel) || void 0 === is ? void 0 : is.fullBody) && void 0 !== Bs && Bs
              });
              for (const ss of iq.t) {
                var ts, Gs, Zs;
                const Ms = null === (ts = vs.textures) || void 0 === ts ? void 0 : ts[ss];
                Ms && null !== (Gs = (0, Wq.k)(ss, Ms)) && void 0 !== Gs && null !== (Zs = Gs.attachments) && void 0 !== Zs && Zs.length && Qq.c.Player.meshApi.updatePlayerCosmetic(this.eId, bs, ss, Ms)
              }
              as.lV(this.eId, as.names.moveState), as.lV(this.eId, "updateWalkingState", {
                mN: bs,
                Pbs: os,
                walkingLegSwingDuration: cq.u
              }), as.lV(this.eId, "humanoidMesh", {
                mN: bs,
                Pbs: os,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), as.lV(this.eId, "animator", {
                mN: bs,
                Pbs: os,
                modelLifeformType: "Player"
              }), Iq.e.hasAnimation("Person") && as.lV(this.eId, "rigAnimation", {
                target: "Person",
                mN: bs
              }), as.Vas(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === gs && null !== bs) {
              as.lV(this.eId, "animator", {
                mN: bs,
                Pbs: os,
                modelLifeformType: null
              });
              const ss = (0, tq.t)(vs.blockName);
              null !== ss && as.lV(this.eId, "rigAnimation", {
                target: ss,
                mN: bs
              })
            }
            as.DXs(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Xs
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === vs.autoRotate && (as.RV(this.eId, "meshRotation"), as.lV(this.eId, "autoRotate"));
            const {
              lineToEId: Us
            } = vs;
            (0, Dq.F)(Us) || as.lV(this.eId, "lineToEntity", {
              lineToEId: Us
            });
            const Qs = Ps.hJ[Ps.iN][this.eId];
            this.updateOverlayColour(null !== (ss = null === Qs || void 0 === Qs ? void 0 : Qs.overlayColour) && void 0 !== ss ? ss : null), this.updateOpacity(null !== (Ms = null === Qs || void 0 === Qs ? void 0 : Qs.opacity) && void 0 !== Ms ? Ms : 1), this.updateZIndex(null !== (qs = null === Qs || void 0 === Qs ? void 0 : Qs.zIndex) && void 0 !== qs ? qs : 0)
          },
          removeMeshComponent: () => {
            "Person" !== gs && "BloxdBlock" !== gs || as.RV(this.eId, "rigAnimation"), as.RV(this.eId, as.names.mesh), as.Pas(this.eId, as.names.meshAttachments) && as.RV(this.eId, as.names.meshAttachments), as.RV(this.eId, "entityName"), as.RV(this.eId, "autoRotate"), as.RV(this.eId, "lineToEntity"), "Person" === gs ? (as.RV(this.eId, as.names.moveState), as.RV(this.eId, "updateWalkingState"), as.RV(this.eId, "humanoidMesh"), as.RV(this.eId, "animator")) : "BloxdBlock" === gs && as.RV(this.eId, "animator")
          },
          hideDist: null !== (Ms = vs.hideDist) && void 0 !== Ms ? Ms : 80,
          movingHideDist: null !== (qs = vs.hideDist) && void 0 !== qs ? qs : 120,
          displayOutsideLoadedChunk: vs.hideDist > 100,
          immediatelyUpdate: !0,
          Fv: "BloxdBlock" === gs ? vs.blockName : gs
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.kB || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, Gq.e)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(ss) {
        var Ms, qs;
        if ("Person" !== this.meshKind) return;
        let Ps = new Uq.c(0, 0, 0, 0);
        if (null !== ss) {
          const Ms = (0, Zq.X)(ss);
          Ps = new Uq.c(Ms[0] / 255, Ms[1] / 255, Ms[2] / 255, .5)
        }
        const as = null !== (Ms = null === (qs = this.Wd.pE.Ras(this.eId)) || void 0 === qs ? void 0 : qs.mN) && void 0 !== Ms ? Ms : null;
        null !== as && Qq.c.Player.meshApi.updateMeshOverlayColour(as, Ps)
      }
      updateZIndex(ss) {
        var Ms;
        if ("Person" !== this.meshKind) return;
        const qs = null === (Ms = this.Wd.pE.Ras(this.eId)) || void 0 === Ms ? void 0 : Ms.mN;
        "number" === typeof qs && this.Wd.OX.hN.setRenderingGroupId(qs, ss)
      }
      updateOpacity(ss) {
        const Ms = this.Wd.pE.Ras(this.eId);
        Ms && ("number" !== typeof Ms.mN ? Ms.mesh && "ParticleEmitter" !== this.meshKind && (0, Kq.g)(Ms.mesh, ss) : Qq.c.Player.meshApi.updateMeshOpacity(Ms.mN, ss))
      }
    }
    var Lq = qs(42078);
    class Tq {
      constructor(ss, Ms) {
        this.eId = Ms, this.Wd = void 0, this.schema = void 0, this.Wd = ss.Wd
      }
      initClient(ss) {
        this.schema = ss, this.Wd.pE.add([ss.x, ss.y, ss.z], .1, .1, null, null, !1, !1, this.eId), this.Wd.pE.lV(this.eId, "smoothToServerPos"), Lq.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(ss) {
        bq.k.includes(ss) && Lq.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        Lq.e.remove(this.eId), this.Wd.pE.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: ss,
          volume: Ms,
          refDistance: qs,
          maxHearDist: Ps,
          rate: as
        } = this.schema;
        return {
          soundName: ss,
          volume: Ms,
          refDistance: qs,
          maxHearDist: Ps,
          rate: as
        }
      }
    }
    var lq = qs(2762),
      Aq = qs(39268),
      fq = qs(8162),
      Rq = qs(40831),
      yq = qs(2779),
      Cq = qs(41194),
      eq = qs(11104),
      hq = qs(41523),
      Nq = qs(40799),
      uq = qs(2168);
    class Vq {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.jYs = ss, this.Wd = Ms, this.setupBudgetMs = qs, this.now = Ps, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.kB = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.nG = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const ss of this.promotedSetups) {
            this.promotedSetups.delete(ss);
            const Ms = this.queuedSetups.get(ss);
            Ms && (this.queuedSetups.delete(ss), this.timedSetup(Ms, ss))
          }
        }, this.createStateCallbacks = (0, eq.getStateCallbacks)(ss), this.roomStateCallbacks = this.createStateCallbacks(ss.state), this.roomState = ss.state, this.setupBudgetLeftMs = qs, this.lastRefillMs = Ps()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.jYs.onStateChange(this.setUpPromoted), this.Wd.on("beforeInputs", this.onFrame), this.Wd.on("iX", this.nG)
      }
      setUpQueuedEntities(ss) {
        var Ms;
        if ((null === (Ms = (0, yq.e)().client.getMsgHandler()) || void 0 === Ms ? void 0 : Ms.jYs) !== this.jYs) return this.Wd.off("beforeInputs", this.onFrame), this.Wd.off("iX", this.nG), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (ss && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (Hq().copy(wq, this.Wd.pE.wG(this.Wd.iN)); this.setupBudgetLeftMs > 0;) {
            const ss = this.nearestQueued(wq);
            if (null === ss) return;
            this.setUpIfQueued(ss), this.setUpPromoted()
          }
      }
      nearestQueued(ss) {
        let Ms = null,
          qs = 1 / 0;
        return this.queuedSetups.forEach(((Ps, as) => {
          const Ys = function(ss, Ms) {
            return (Ms.x - ss[0]) ** 2 + (Ms.y - ss[1]) ** 2 + (Ms.z - ss[2]) ** 2
          }(ss, Ps);
          (null === Ms || Ys < qs) && (Ms = as, qs = Ys)
        })), Ms
      }
      setUpOrQueue(ss, Ms) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(ss, Ms) ? this.timedSetup(ss, Ms) : this.queuedSetups.set(Ms, ss)
      }
      mustSetUpNow(ss, Ms) {
        const qs = this.Wd.oN;
        if (Ms === qs) return !0;
        const Ps = this.roomState.entities.get(qs);
        return !(!Ps || Ps.ridingVehicleEId !== Ms && Ps.followingEId !== Ms) || (rq(ss.type) === Jq.c || (0, yq.e)().getFollowingEntities(Ms).length > 0)
      }
      setUpIfQueued(ss) {
        const Ms = this.queuedSetups.get(ss);
        Ms && (this.queuedSetups.delete(ss), this.timedSetup(Ms, ss))
      }
      promoteIfQueued(ss) {
        null !== ss && this.queuedSetups.has(ss) && this.promotedSetups.add(ss)
      }
      timedSetup(ss, Ms) {
        const qs = this.now();
        this.setupEntity(ss, Ms), this.setupBudgetLeftMs -= this.now() - qs
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.WE(((ss, Ms) => {
          this.Wd.oN ? this.setUpOrQueue(ss, Ms) : this.deferEntitySetupUntilInitInfo(ss, Ms)
        })), this.roomStateCallbacks.entities.Gy(((ss, Ms) => {
          const qs = this.deferredSetups.get(Ms);
          qs && (sq.l.unsubscribe(qs), this.deferredSetups.delete(Ms)), this.queuedSetups.delete(Ms), this.detach(Ms), (0, yq.e)().client.disposeEntity(Ms)
        }))
      }
      deferEntitySetupUntilInitInfo(ss, Ms) {
        const qs = sq.l.pD("initInfoReceived", (() => {
          this.deferredSetups.delete(Ms), this.setUpOrQueue(ss, Ms)
        }));
        this.deferredSetups.set(Ms, qs), (0, lq.onGameResetOnce)((() => {
          this.deferredSetups.get(Ms) === qs && (sq.l.unsubscribe(qs), this.deferredSetups.delete(Ms)), (0, yq.e)().updatePositionAndPhysics(this.Wd.iN, {
            type: fq.q.DEFAULT,
            tier: null
          }, !0), (0, yq.e)().takeHeldPlayerBodySize(this.Wd.iN);
          const ss = this.Wd.pE.Zas(this.Wd.iN);
          ss && (ss.movementType = fq.m.NORMAL)
        }))
      }
      setupEntity(ss, Ms) {
        const qs = Ms === this.Wd.oN;
        if (qs)(0, yq.e)().client.nss(this.Wd.iN, null, null);
        else {
          const {
            type: qs
          } = ss, Ps = rq(qs);
          if (void 0 === Ps) return void
          function(ss, Ms) {
            const qs = String(ss);
            if (jq.has(qs)) return;
            jq.add(qs);
            const Ps = qs.length > 80 ? `${qs.slice(0,80)}...` : qs,
              as = `No client handler for entity type ${JSON.stringify(Ps)}, so entity ${Ms} is not set up`;
            console.warn(as), (0, uq.reportClientError)("uncaught", as, "unknown_entity_type")
          }(qs, Ms);
          (0, yq.e)().client.nss(Ms, ss, new Ps((0, yq.e)(), Ms, qs))
        }
        const Ps = this.createStateCallbacks(ss);
        if (qs) return this.setupMapSchemaCallbacks(Ms, ss, Ps, "armour"), this.setupScalarField(Ms, ss, Ps, "scale"), this.setupScalarField(Ms, ss, Ps, "ridingVehicleEId"), this.setupScalarField(Ms, ss, Ps, "followingEId"), this.setupScalarField(Ms, ss, Ps, "followingOffset"), void this.setupScalarField(Ms, ss, Ps, "shouldMatchFollowingEntityRotation");
        for (const as of oq(ss.constructor)) ss[as] instanceof aq.MapSchema ? this.setupMapSchemaCallbacks(Ms, ss, Ps, as) : this.setupScalarField(Ms, ss, Ps, as)
      }
      setupMapSchemaCallbacks(ss, Ms, qs, Ps) {
        const as = qs[Ps],
          Ys = new Map;
        as.WE(((qs, as) => {
          if (this.onEntityFieldChange(ss, Ms, Ps, {
              key: as,
              value: qs
            }), !(qs instanceof aq.Schema)) return;
          const bs = this.createStateCallbacks(qs),
            gs = [];
          for (const Ys of oq(qs.constructor)) gs.push(this.listenForFutureChanges(bs, Ys, (() => {
            this.onEntityFieldChange(ss, Ms, Ps, {
              key: as,
              value: qs
            })
          })));
          Ys.set(as, (() => {
            for (const ss of gs) ss()
          }))
        })), as.Gy(((qs, as) => {
          var bs;
          null === (bs = Ys.get(as)) || void 0 === bs || bs(), Ys.delete(as), this.onEntityFieldChange(ss, Ms, Ps, {
            key: as,
            value: null
          })
        })), this.addDetacher(ss, (() => {
          for (const ss of Ys.values()) ss();
          Ys.clear()
        }))
      }
      setupScalarField(ss, Ms, qs, Ps) {
        this.onEntityFieldChange(ss, Ms, Ps, Ms[Ps]);
        const as = this.listenForFutureChanges(qs, Ps, (qs => {
          this.onEntityFieldChange(ss, Ms, Ps, qs)
        }));
        this.addDetacher(ss, as)
      }
      addDetacher(ss, Ms) {
        let qs = this.detachers.get(ss);
        qs || (qs = [], this.detachers.set(ss, qs)), qs.push(Ms)
      }
      detach(ss) {
        for (const qs of null !== (Ms = this.detachers.get(ss)) && void 0 !== Ms ? Ms : []) {
          var Ms;
          qs()
        }
        this.detachers.delete(ss)
      }
      listenForFutureChanges(ss, Ms, qs) {
        return ss.listen(Ms, qs, !1)
      }
      onEntityFieldChange(ss, Ms, qs, Ps) {
        switch (qs) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(Ps);
            const Ms = this.Wd.pE.Vas((0, Aq.e)(ss));
            Ms && (Ms.ridingVehicleEId = Ps);
            break
          }
          case "armour":
            this.handleArmourChange(ss, Ps);
            break;
          case "followingEId":
            this.promoteIfQueued(Ps), this.handleFollowingEIdChange(ss, Ms, Ps);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(ss, qs, Ps);
            break;
          case "scale":
            this.handleScaleChange(ss, Ps);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(ss, Ps);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(ss, Ps);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(ss, Ps);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(ss, qs, Ps)
        }(0, yq.e)().client.updateEntityField(ss, qs, Ps)
      }
      handleArmourChange(ss, Ms) {
        var qs, Ps;
        const {
          key: as,
          value: Ys
        } = Ms;
        (0, Qq.v)(ss, as, null !== (qs = null === Ys || void 0 === Ys ? void 0 : Ys.itemName) && void 0 !== qs ? qs : null, null !== (Ps = null === Ys || void 0 === Ys ? void 0 : Ys.enchantmentTier) && void 0 !== Ps ? Ps : null)
      }
      handleFollowingEIdChange(ss, Ms, qs) {
        const Ps = (0, Aq.e)(ss),
          as = Ps === this.Wd.iN;
        if (this.Wd.pE.RV(Ps, this.Wd.pE.names.OE), qs) this.Wd.pE.RV(Ps, "smoothToServerPos"), this.Wd.pE.lV(Ps, this.Wd.pE.names.OE, {
          cB: (0, Aq.e)(qs),
          offset: Array.from(Ms.followingOffset),
          IYs: Ms.shouldMatchFollowingEntityRotation,
          TYs: !0,
          lYs: (ss, Ps) => {
            if (Hq().copy(ss, Ms.followingOffset), Ms.ridingVehicleEId === qs) {
              const Ms = (0, Aq.e)(qs),
                as = (0, yq.e)().getEntityHeading(Ms, Ps);
              Hq().dJ(ss, ss, Hq().ZERO, as)
            }
          }
        });
        else if (!as) {
          this.Wd.pE.Pas(Ps, "smoothToServerPos") || this.Wd.pE.lV(Ps, "smoothToServerPos");
          const ss = this.Wd.pE.getState(Ps, "smoothToServerPos"),
            Ms = this.Wd.pE.Iss(Ps).position;
          (0, Nq.setServerPosition)(ss, Ms[0], Ms[1], Ms[2])
        }
      }
      handleRotationChange(ss, Ms, qs) {
        const Ps = "xRotation" === Ms ? 0 : "yRotation" === Ms ? 1 : 2;
        for (const as of(0, yq.e)().getFollowingEntities(ss)) {
          const ss = this.Wd.pE.getState(as, "meshRotation"),
            Ms = this.Wd.pE.nYs(as);
          ss && Ms.IYs && (ss.serverSetRotation[Ps] = qs)
        }
      }
      handleScaleChange(ss, Ms) {
        const qs = (0, Aq.e)(ss);
        if (sq.l.ez(`entityScale|${qs}`, Ms), qs === this.Wd.iN) {
          var Ps;
          (0, yq.e)().removeFromEyeHeightCache(qs);
          const ss = this.Wd.pE.Zas(this.Wd.iN),
            Ms = null !== (Ps = null === ss || void 0 === ss ? void 0 : ss.physicsState) && void 0 !== Ps ? Ps : {
              type: fq.q.DEFAULT,
              tier: null
            };
          return void(0, yq.e)().updatePositionAndPhysics(this.Wd.iN, Ms, !1)
        }
        const as = (0, yq.e)().getLifeformType(qs);
        if (null === as) return;
        const {
          physicsBodyWidth: Ys,
          physicsBodyHeight: bs
        } = (0, hq.f)(Ms, as);
        this.Wd.pE.HYs(qs, Ys, bs, Ys)
      }
      handleBaseRenderHeadingChange(ss, Ms) {
        const qs = this.Wd.pE.getState(ss, "meshRotation");
        qs && (qs.baseRenderRotation[1] = Ms);
        for (const Ps of (0, yq.e)().getFollowingEntities(ss)) {
          const ss = this.Wd.pE.getState(Ps, "meshRotation"),
            qs = this.Wd.pE.nYs(Ps);
          ss && qs.IYs && (ss.baseRenderRotation[1] = Ms)
        }
      }
      handleFollowingOffsetChange(ss, Ms) {
        const qs = this.Wd.pE.nYs((0, Aq.e)(ss));
        if (qs && qs.offset) {
          const ss = Ms ? Array.from(Ms) : Hq().ZERO;
          qs.offset[0] = ss[0], qs.offset[1] = ss[1], qs.offset[2] = ss[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(ss, Ms) {
        const qs = this.Wd.pE.nYs((0, Aq.e)(ss));
        qs && (qs.IYs = null === Ms || void 0 === Ms || Ms)
      }
      handlePositionChange(ss, Ms, qs) {
        if (this.Wd.pE.Pas(ss, "smoothToServerPos")) {
          const Ps = this.Wd.pE.getState(ss, "smoothToServerPos");
          (0, Nq.setServerPositionAxis)(Ps, mq[Ms], qs)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.WE(((ss, Ms) => {
          this.allItems[Ms] = ss, (0, Rq.m)(this.Wd, Ms, [ss.x, ss.y, ss.z], ss.id, {
            amount: ss.amount,
            attributes: JSON.parse(ss.attributes),
            La: (0, Mq.e)(this.Wd).cantPickUpItem(Ms),
            size: ss.size,
            predictedAt: (0, yq.e)().client.itemDropPrediction.onServerItemAdded(Ms)
          });
          const qs = this.createStateCallbacks(ss);
          for (const Ps of oq(vq)) this.onItemFieldChange(Ms, Ps, ss[Ps]), this.addDetacher(Ms, this.listenForFutureChanges(qs, Ps, (ss => {
            this.onItemFieldChange(Ms, Ps, ss)
          })))
        })), this.roomStateCallbacks.items.Gy(((ss, Ms) => {
          delete this.allItems[Ms], this.detach(Ms), (0, yq.e)().client.itemDropPrediction.onServerItemRemoved(Ms), this.Wd.pE.Pas(Ms, this.Wd.pE.names.itemState) && this.Wd.pE.deleteEntity(Ms), (0, Mq.e)(this.Wd).disposeEntity(Ms)
        }))
      }
      onItemFieldChange(ss, Ms, qs) {
        if (Ms in mq) {
          if (this.Wd.pE.Pas(ss, "itemState")) {
            const Ps = this.Wd.pE.getState(ss, "smoothToServerPos");
            (0, Nq.setServerPositionAxis)(Ps, mq[Ms], qs), (0, yq.e)().client.itemDropPrediction.onServerItemMoved(ss)
          }
          return
        }
        if (!this.Wd.pE.Pas(ss, "itemState")) return;
        const Ps = this.Wd.pE.getState(ss, "itemState");
        "amount" === Ms && qs !== Ps.amount && (Ps.creationTime = Date.now()), Ps[Ms] = "attributes" === Ms ? JSON.parse(qs) : qs
      }
      dispose() {
        if (!this.kB) {
          this.kB = !0, this.Wd.off("beforeInputs", this.onFrame), this.Wd.off("iX", this.nG), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const ss of this.deferredSetups.values()) sq.l.unsubscribe(ss);
          this.deferredSetups.clear(), this.Wd.pE.RV(this.Wd.iN, this.Wd.pE.names.OE);
          for (const ss in this.allItems) this.Wd.pE.deleteEntity(ss), delete this.allItems[ss];
          for (const ss of [...this.detachers.keys()]) this.detach(ss);
          (0, Mq.e)(this.Wd).clear();
          for (const ss of (0, yq.e)().client.iterateEntityIds())(0, yq.e)().client.disposeEntity(ss)
        }
      }
    }
    const wq = [0, 0, 0];

    function rq(ss) {
      if ("string" !== typeof ss) return;
      const Ms = ss.indexOf("|"),
        qs = -1 === Ms ? ss : ss.slice(0, Ms),
        Ps = MP();
      return Object.hasOwn(Ps, qs) ? Ps[qs] : void 0
    }
    const jq = new Set;
    const mq = {
      x: 0,
      y: 1,
      z: 2
    };
    let sP = null;

    function MP() {
      return null !== sP || (sP = {
        ...Object.fromEntries(bq.o.map((ss => {
          const {
            Fv: Ms
          } = (0, Cq.e)(ss);
          return [ss, Ms]
        }))),
        Pebble: Jq.c,
        Snowball: Jq.c,
        "Snowball Launcher": Jq.c,
        "Reinforced Pebble": Jq.c,
        Bullet: Jq.c,
        "Reinforced Ball": Jq.c,
        Ball: Jq.c,
        Mango: Jq.c,
        "Moonstone Orb": Jq.c,
        ...Object.fromEntries(Yq.y.map((ss => [(0, Zq.vc)(ss), Jq.c]))),
        Arrow: Jq.c,
        "Arrow of Speed": Jq.c,
        "Arrow of Poison": Jq.c,
        "Arrow of Slowness": Jq.c,
        "Arrow of Weakness": Jq.c,
        "Arrow of Knockback": Jq.c,
        "Arrow of Strength": Jq.c,
        "Arrow of Invisibility": Jq.c,
        "Arrow of Jumping": Jq.c,
        "Arrow of Defense": Jq.c,
        "Arrow of Instant Healing": Jq.c,
        "Arrow of Instant Damage": Jq.c,
        "Arrow of Regeneration": Jq.c,
        "Arrow of Haste": Jq.c,
        "Arrow of Shield": Jq.c,
        "Arrow of Double Jump": Jq.c,
        "Arrow of Heat Resistance": Jq.c,
        "Arrow of X-Ray Vision": Jq.c,
        "Arrow of Mining Yield": Jq.c,
        "Arrow of Brain Rot": Jq.c,
        "Arrow of Milk": Jq.c,
        Fireball: Jq.c,
        "Bouncy Bomb": Jq.c,
        RPG: Jq.c,
        "Obby RPG": Jq.c,
        "Super RPG": Jq.c,
        "Grenade Launcher": Jq.c,
        Iceball: Jq.c,
        Coconut: Jq.c,
        "Splash Speed Potion": Jq.c,
        "Splash Defense Potion": Jq.c,
        "Splash Strength Potion": Jq.c,
        "Splash Invisibility Potion": Jq.c,
        "Splash Jump Potion": Jq.c,
        "Splash Knockback Potion": Jq.c,
        "Splash Poison Potion": Jq.c,
        "Splash Speed Potion II": Jq.c,
        "Splash Defense Potion II": Jq.c,
        "Splash Strength Potion II": Jq.c,
        "Splash Jump Potion II": Jq.c,
        "Splash Knockback Potion II": Jq.c,
        "Splash Poison Potion II": Jq.c,
        "Splash Slowness Potion": Jq.c,
        "Splash Slowness Potion II": Jq.c,
        "Splash Weakness Potion": Jq.c,
        "Splash Weakness Potion II": Jq.c,
        "Splash Milk Potion": Jq.c,
        "Splash Instant Damage Potion": Jq.c,
        "Splash Instant Damage Potion II": Jq.c,
        "Splash Instant Healing Potion": Jq.c,
        "Splash Instant Healing Potion II": Jq.c,
        "Splash Regeneration Potion": Jq.c,
        "Splash Regeneration Potion II": Jq.c,
        "Splash Haste Potion": Jq.c,
        "Splash Haste Potion II": Jq.c,
        "Splash Shield Potion": Jq.c,
        "Splash Shield Potion II": Jq.c,
        "Splash Double Jump Potion": Jq.c,
        "Splash Heat Resistance Potion": Jq.c,
        "Splash X-Ray Vision Potion": Jq.c,
        "Splash Mining Yield Potion": Jq.c,
        "Splash Mining Yield Potion II": Jq.c,
        "Splash Brain Rot Potion": Jq.c,
        "Yellow Paintball Gun": Jq.c,
        "White Paintball Gun": Jq.c,
        "Red Paintball Gun": Jq.c,
        "Purple Paintball Gun": Jq.c,
        "Pink Paintball Gun": Jq.c,
        "Orange Paintball Gun": Jq.c,
        "Magenta Paintball Gun": Jq.c,
        "Lime Paintball Gun": Jq.c,
        "Light Gray Paintball Gun": Jq.c,
        "Light Blue Paintball Gun": Jq.c,
        "Green Paintball Gun": Jq.c,
        "Gray Paintball Gun": Jq.c,
        "Cyan Paintball Gun": Jq.c,
        "Brown Paintball Gun": Jq.c,
        "Blue Paintball Gun": Jq.c,
        "Black Paintball Gun": Jq.c,
        "Yellow Heavy Paintball Gun": Jq.c,
        "White Heavy Paintball Gun": Jq.c,
        "Red Heavy Paintball Gun": Jq.c,
        "Purple Heavy Paintball Gun": Jq.c,
        "Pink Heavy Paintball Gun": Jq.c,
        "Orange Heavy Paintball Gun": Jq.c,
        "Magenta Heavy Paintball Gun": Jq.c,
        "Lime Heavy Paintball Gun": Jq.c,
        "Light Gray Heavy Paintball Gun": Jq.c,
        "Light Blue Heavy Paintball Gun": Jq.c,
        "Green Heavy Paintball Gun": Jq.c,
        "Gray Heavy Paintball Gun": Jq.c,
        "Cyan Heavy Paintball Gun": Jq.c,
        "Brown Heavy Paintball Gun": Jq.c,
        "Blue Heavy Paintball Gun": Jq.c,
        "Black Heavy Paintball Gun": Jq.c,
        "Toxin Ball": Jq.c,
        "Splash Aura XP Potion": Jq.c,
        "Splash Aura XP Potion II": Jq.c,
        "Arrow of Aura XP": Jq.c,
        Firecracker: Jq.c,
        "Rainbow Firecracker": Jq.c,
        "White Firecracker": Jq.c,
        "Orange Firecracker": Jq.c,
        "Magenta Firecracker": Jq.c,
        "Light Blue Firecracker": Jq.c,
        "Yellow Firecracker": Jq.c,
        "Lime Firecracker": Jq.c,
        "Pink Firecracker": Jq.c,
        "Gray Firecracker": Jq.c,
        "Light Gray Firecracker": Jq.c,
        "Cyan Firecracker": Jq.c,
        "Purple Firecracker": Jq.c,
        "Blue Firecracker": Jq.c,
        "Brown Firecracker": Jq.c,
        "Green Firecracker": Jq.c,
        "Red Firecracker": Jq.c,
        "Black Firecracker": Jq.c,
        "Firecracker Pebble": Jq.c,
        "Rainbow Firecracker Pebble": Jq.c,
        "White Firecracker Pebble": Jq.c,
        "Orange Firecracker Pebble": Jq.c,
        "Magenta Firecracker Pebble": Jq.c,
        "Light Blue Firecracker Pebble": Jq.c,
        "Yellow Firecracker Pebble": Jq.c,
        "Lime Firecracker Pebble": Jq.c,
        "Pink Firecracker Pebble": Jq.c,
        "Gray Firecracker Pebble": Jq.c,
        "Light Gray Firecracker Pebble": Jq.c,
        "Cyan Firecracker Pebble": Jq.c,
        "Purple Firecracker Pebble": Jq.c,
        "Blue Firecracker Pebble": Jq.c,
        "Brown Firecracker Pebble": Jq.c,
        "Green Firecracker Pebble": Jq.c,
        "Red Firecracker Pebble": Jq.c,
        "Black Firecracker Pebble": Jq.c,
        "Blinding Pebble": Jq.c,
        Poop: Jq.c,
        "Wood Boomerang": Jq.c,
        "Stone Boomerang": Jq.c,
        "Iron Boomerang": Jq.c,
        "Gold Boomerang": Jq.c,
        "Diamond Boomerang": Jq.c,
        "Amethite Boomerang": Jq.c,
        "Magmasteel Boomerang": Jq.c,
        "Rubellite Boomerang": Jq.c,
        "Serpentite Boomerang": Jq.c,
        "Moonstone Boomerang": Jq.c,
        "67 Base Projectile": Jq.c,
        "67 Boosted Projectile": Jq.c,
        "Capitano Grenade": Jq.c,
        "Scatter Pellet": Jq.c,
        "Lucky Bomb": Jq.c,
        "Unlucky Bomb": Jq.c,
        "Swap Orb": Jq.c,
        Mesh: xq,
        AudioEntity: Tq
      }), sP
    }
  },
  42130: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => bs
    });
    var Ps = qs(766),
      as = qs(40776);
    const Ys = 4e4;
    class bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = ss, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(ss, Ms, qs) {
        const Ys = (0, Ps.P)(ss),
          bs = (0, Ps.P)(Ms),
          gs = (0, Ps.P)(qs),
          vs = this.now();
        if (Ys !== this.lastChunkX || bs !== this.lastChunkY || gs !== this.lastChunkZ) {
          this.lastChunkX = Ys, this.lastChunkY = bs, this.lastChunkZ = gs, this.lastChunkId = (0, as.d)(Ys, bs, gs), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, vs);
          for (const [ss, Ms] of this.editedAt) {
            if (Ms >= vs - 3e5) break;
            this.editedAt.delete(ss)
          }
        } else this.editedAt.set(this.lastChunkId, vs)
      }
      chunksEditedSince(ss) {
        const Ms = [];
        for (const [qs, Ps] of this.editedAt) Ps >= ss && Ms.push(qs);
        return Ms
      }
    }
  },
  42167: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => JM,
      f: () => eM,
      g: () => xM,
      k: () => hM
    });
    var Ps = qs(2762),
      as = qs(10721),
      Ys = qs(39653),
      bs = qs(39658),
      gs = qs(1770),
      vs = qs(39242),
      Fs = qs(42078),
      zs = qs(42067),
      Xs = qs(2875),
      ds = qs(40913),
      os = qs(42170),
      Bs = qs(789),
      Os = qs(436),
      is = qs(28),
      Ds = qs(2402),
      ts = qs(3850),
      Gs = qs(36),
      Zs = qs(2348),
      Us = qs(2326),
      Qs = qs(4694);
    class Ws {
      constructor(ss) {
        this.storeForMs = ss, this.clicks = new Qs.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const ss = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < ss;) this.clicks.dequeue()
      }
      getNumClicksInMs(ss) {
        let Ms = 0;
        return this.clicks.forEach((qs => {
          qs > Date.now() - ss && Ms++
        })), Ms
      }
      getMaxClickSeparationInMs(ss) {
        if (0 === this.clicks.size) return this.storeForMs;
        let Ms = 0,
          qs = Date.now() - ss;
        this.clicks.forEach((Ps => {
          Ps < Date.now() - ss || (Ms = Math.max(Ms, Math.abs(Ps - qs)), qs = Ps)
        }));
        const Ps = Math.abs(Date.now() - qs);
        return Math.max(Ms, Ps)
      }
    }
    class Es {
      constructor(ss) {
        this.storeForMs = ss, this.clickDownDurations = new Qs.d
      }
      registerClickDownDuration(ss) {
        this.clickDownDurations.enqueue({
          dur: ss,
          atTime: Date.now()
        });
        const Ms = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < Ms;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(ss) {
        if (ss > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let Ms = 0,
          qs = 0;
        return this.clickDownDurations.forEach((Ps => {
          Ps.atTime > Date.now() - ss && (Ms++, qs = Math.max(qs, Ps.dur))
        })), `${Ms}:${qs}`
      }
    }
    var cs = qs(39474),
      Ss = qs(42175),
      ps = qs(25),
      Hs = qs(2779),
      Ks = qs(1654),
      ns = qs(3811),
      Is = qs(5788),
      ks = qs(830),
      xs = qs(41201),
      Ls = qs(41425),
      Ts = qs(766),
      ls = qs(39466),
      As = qs(9),
      fs = qs(11282),
      Rs = qs(422),
      ys = qs(902),
      Cs = qs(42177),
      es = qs(42185),
      hs = qs(42191),
      Ns = qs(41237),
      us = qs(42208),
      Vs = qs(41141),
      ws = qs(5222),
      rs = qs(1985),
      ms = qs(3841),
      sM = qs(4321),
      MM = qs(39210),
      qM = qs(39214),
      PM = qs(42199),
      aM = qs(40986);
    const YM = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function bM() {
      var ss, Ms;
      return !(null === (ss = (0, Hs.e)().client) || void 0 === ss || null === (Ms = ss.freeCameraController) || void 0 === Ms || !Ms.movesFly())
    }

    function gM(ss) {
      const Ms = ss.on.bind(ss);
      ss.on = (ss, qs) => {
        Zs.E.has(ss) ? Ms(ss, qs) : Ms(ss, (Ms => {
          var Ps;
          return null !== (Ps = (0, Hs.e)().client) && void 0 !== Ps && Ps.isReplayMode() ? function(ss) {
            return ss in YM
          }(ss) && bM() ? qs(Ms) : void 0 : qs(Ms)
        }))
      }
    }
    const vM = 5e3,
      FM = 1;
    let zM, XM = FM,
      dM = 0;
    const oM = !0;
    let BM = oM;
    Ds.d.subscribe("_ignoreBasicBoards", (ss => {
      BM = ss
    })), (0, Ps.onGameReset)((() => {
      BM = oM
    }));
    let OM = null;
    const JM = () => OM;
    let iM, DM, tM;
    var GM, ZM, UM, QM, WM, EM, cM, SM, pM;
    const HM = ["b", 0, 1, "h", 185, 159, "i", "g", "e", 106, 4, 8, 255, "length", 168, 2, 52, 130, "undefined", void 0, 202, 136, 63, 6, "fromCodePoint", 7, 12, "push", 169, 3, 71, 242, null, 48, 5, 10, 147, 101, "a", 86, "c", 47, "f", 145, !1, 164, 184, 91, 8191, 88, 13, 14, 140, 97, 222, 9, 152, 55, "d", 223, 237, 89, 183, 11, "j", 156, 148, 226, 150, 29, 163, 94, !0, 127, 128, 116, 161, 33, "_", 214, 72, "Q", ".", 243];

    function KM(...ss) {
      return ss[HM[13]] = HM[2], typeof GM[ss[HM[1]]] === HM[18] ? GM[ss[HM[1]]] = function(...ss) {
        for (kM(ss[HM[13]] = HM[2], ss[-HM[5]] = '1_8>=]|~wZXd9$65bzFG}C*y@l:T`qn%Do4gMj#7t)aHRpS{+LO!IV;/BfQE2Uhrv",.?x3suKAicmN[Y&kWP<J^(e0', ss[HM[0]] = "" + (ss[HM[1]] || ""), ss[-HM[4]] = ss[HM[0]].length, ss[HM[10]] = [], ss[HM[8]] = HM[1], ss[-HM[9]] = HM[1], ss[HM[7]] = -HM[2]), ss[HM[3]] = HM[1]; ss[HM[3]] < ss[-HM[4]]; ss[HM[3]]++)
          if (ss[HM[6]] = ss[-HM[5]].indexOf(ss[HM[0]][ss[HM[3]]]), ss[HM[6]] !== -HM[2])
            if (ss[HM[7]] < HM[1]) ss[HM[7]] = ss[HM[6]];
            else {
              kM(ss[HM[7]] += ss[HM[6]] * HM[47], ss[HM[8]] |= ss[HM[7]] << ss[-HM[9]], ss[-HM[9]] += (ss[HM[7]] & HM[48]) > HM[49] ? HM[50] : HM[51]);
              do {
                kM(ss[HM[10]].push(ss[HM[8]] & HM[12]), ss[HM[8]] >>= HM[11], ss[-HM[9]] -= HM[11])
              } while (ss[-HM[9]] > HM[25]);
              ss[HM[7]] = -HM[2]
            } return ss[HM[7]] > -HM[2] && ss[HM[10]].push((ss[HM[8]] | ss[HM[7]] << ss[-HM[9]]) & HM[12]), nM(ss[HM[10]])
      }(ZM[ss[HM[1]]]) : GM[ss[HM[1]]]
    }

    function nM(...ss) {
      return ss[HM[13]] = HM[2], typeof QM !== HM[18] && QM ? (new QM).decode(new WM(ss[HM[1]])) : typeof EM !== HM[18] && EM ? EM.from(ss[HM[1]]).toString("utf-8") : pM(ss[HM[1]])
    }

    function IM() {}

    function kM() {
      kM = function() {}
    }

    function xM(ss) {
      function Ms() {
        return ss.pE.DYs(ss.iN)
      }
      gM(ss.inputs.down), gM(ss.inputs.up);
      for (const Ps of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const Ms = (Ms, qs) => {
          var as, Ys;
          if (bM()) {
            var bs;
            const as = YM[Ps];
            var gs, vs;
            if (as) null === (gs = (0, Hs.e)().client) || void 0 === gs || null === (vs = gs.freeCameraController) || void 0 === vs || vs.handlefreeCamKeyPress(as, Ms, qs);
            return void(qs || null !== (bs = (0, Hs.e)().client) && void 0 !== bs && bs.isReplayMode() || (ss.pE.QYs()[Ps] = !1))
          }
          if (null !== (as = (0, Hs.e)().client) && void 0 !== as && null !== (Ys = as.freeCameraController) && void 0 !== Ys && Ys.isKeyPressOverriden(Ms)) return;
          ss.pE.QYs()[Ps] = qs
        };
        ss.inputs.down.on(Ps, (ss => Ms(ss, !0))), ss.inputs.up.on(Ps, (ss => Ms(ss, !1)))
      }
      ss.inputs.down.on("crouch", (() => {
        if (bM()) return;
        if (!ss.eZ.canCrouch) return;
        const Ms = ss.pE.QYs();
        ps.d.get("clientEscMenuOptions").crouchIsToggle && (Ms.crouchToggled = !Ms.crouchToggled && !Ms.padSneakToggled), Ms.padSneakToggled = !1
      }));
      const qs = () => {
        const ss = Ms();
        ss.isGun() && ss.inaccuracyCalculator.jump()
      };
      ss.inputs.down.on("jump", (ss => {
        bM() || (qs(), iM(ss))
      }));
      for (const Ps of Zs.p) ss.inputs.down.on(Ps, (ss => {
        var Ms, qs;
        null !== (Ms = (0, Hs.e)().client) && void 0 !== Ms && null !== (qs = Ms.freeCameraController) && void 0 !== qs && qs.handlefreeCamKeyPress(Ps, ss, !0) && (ss.preventDefault(), ss.stopPropagation())
      })), ss.inputs.up.on(Ps, (ss => {
        var Ms, qs;
        null !== (Ms = (0, Hs.e)().client) && void 0 !== Ms && null !== (qs = Ms.freeCameraController) && void 0 !== qs && qs.handlefreeCamKeyPress(Ps, ss, !1) && (ss.preventDefault(), ss.stopPropagation())
      }));
      ss.inputs.down.on("recordGame", (() => {
        var ss, Ms;
        null === (ss = (0, Hs.e)().client) || void 0 === ss || null === (Ms = ss.gameRecorder) || void 0 === Ms || Ms.toggleRecording()
      })), ss.inputs.down.on("recordClip", (() => {
        var ss, Ms;
        (0, cs.e)() || null === (ss = (0, Hs.e)().client) || void 0 === ss || null === (Ms = ss.gameRecorder) || void 0 === Ms || Ms.saveClip()
      }));
      for (const Ps of Zs.E) ss.inputs.down.on(Ps, (() => {
        var ss;
        if ((0, Ss.d)()) return;
        if ("replayViewerOpen" === Ps) return void is.l.ez("replayViewer|requested", "toggle");
        const Ms = null === (ss = (0, Hs.e)().client) || void 0 === ss ? void 0 : ss.gameReplayer;
        ((0, cs.e)() || null !== Ms && void 0 !== Ms && Ms.isReplayMode()) && (null === Ms || void 0 === Ms || Ms.handleAction(Ps))
      }));
      const gs = new Ws(3e4),
        ds = new Es(4e4);
      let os = 0;
      const Gs = ss => {
          let Ms = 0,
            qs = null;
          const Ps = Ms => null !== Ms && Ms === qs && (qs = null, ss(), !0);
          return {
            press: () => (Ms++, (0, Cs.e)() || (Ps(qs), qs = Ms), Ms),
            owns: ss => ss === qs,
            release: Ps
          }
        },
        Qs = (ss, qs) => {
          qs && hM(Bs.c.TouchDownFirePrimary), ss ? fs() : ((0, Ls.d)(), Ms().ibs()), qs || hM(Bs.c.DownFirePrimary), eM(!0), gs.click();
          const as = gs.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Ys = gs.getMaxClickSeparationInMs(1e4) < 20,
            bs = gs.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (as || Ys || bs) {
            let ss;
            if (as) ss = 30;
            else if (Ys) ss = 50;
            else {
              if (!bs) throw new Error("???");
              ss = 70
            }(0, Ps.sendColyMessage)(Xs.ik, ss)
          }
        },
        Is = new es.c,
        ks = Gs((() => {
          es.c.stopRunning();
          const ss = Date.now() - os;
          ds.registerClickDownDuration(ss), Ms().dbs(), hM(Bs.c.UpFirePrimary), eM(!1);
          const qs = ds.clickDownDurationsCheck(4e4);
          (0, Ps.sendColyMessage)(Xs.pg, qs)
        }));
      let xs = 0;
      ss.inputs.down.on("primary-fire", (function(ss) {
        xs = ks.press(), ks.owns(xs) && (os = Date.now(), Math.abs(performance.now() - ss.timeStamp) > 5e3 || (Qs(ss.altKey, "changedTouches" in ss), iM(ss)))
      })), ss.inputs.up.on("primary-fire", (function(ss) {
        ks.release(xs) && iM(ss, !0)
      }));
      const Ts = () => {
          Ms().Qos(), hM(Bs.c.DownFireSecondary), eM(!0), ss.yPs && !ss.yPs.position && (0, zs.i)()
        },
        ls = Gs((() => {
          Ms().Xbs(), hM(Bs.c.UpFireSecondary), eM(!1)
        }));
      let As = 0;
      ss.inputs.down.on("alt-fire", (function(ss) {
        As = ls.press(), ls.owns(As) && (Ts(), iM(ss))
      })), ss.inputs.up.on("alt-fire", (function(ss) {
        ls.release(As) && iM(ss, !0)
      }));
      const fs = () => Ms().Sos();
      ss.inputs.down.on("mid-fire", (() => {
        (0, Cs.e)() || fs()
      }));
      const us = ss => {
          (0, Ps.sendColyMessage)(Xs.Lh, ss, !0)
        },
        zM = ss => {
          (0, Ps.sendColyMessage)(Xs.Ph, {
            Ab: ss,
            fb: oM()
          }, !0)
        };
      for (const Ps of ["SpecialAction1", "SpecialAction2"]) ss.inputs.down.on(Ps, (() => {
        us(Ps)
      })), ss.inputs.up.on(Ps, (() => {
        zM(Ps)
      }));
      const dM = () => {
        const ss = Ms();
        ss.isGun() && ss.reload(Date.now())
      };
      ss.inputs.down.on("ReloadGun", dM);
      const oM = () => {
        let Ms = "a";
        return ss.physics.testSolid.toString().includes("Nd") || (Ms = "b"), Ms
      };
      ss.inputs.down.on("OpenInventory", (ss => {
        (0, rs.D)() || ss.preventDefault(), (0, rs.T)(ss, "inventory", (0, hs.b)((0, Hs.h)()))
      })), ss.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const BM = ss => {
        is.l.ez("DropItemKeyPressed", ss)
      };
      ss.inputs.down.on("DropItem", (() => {
        BM(ss.pE.QYs().crouch)
      })), ss.inputs.down.on("OpenShop", (Ms => {
        (0, cs.e)() || "inGame" === ps.d.get("gameState") && (0, rs.P)(Ms, Os.q.SHOP, !(0, as.d)(ss.eZ.shopInfo))
      })), ss.inputs.down.on("OpenLobbyLeaderboard", (Ms => {
        (0, cs.e)() || "inGame" === ps.d.get("gameState") && (0, rs.W)(Ms, (0, PM.b)(ss.eZ), (0, ms.u)())
      })), ss.inputs.down.on("HideUi", (() => {
        is.l.ez("showUi", !1)
      })), ss.inputs.up.on("HideUi", (() => {
        is.l.ez("showUi", !0)
      }));
      const JM = ss => {
        0 === ss && (ss = 10), is.l.ez("setSelectedInventorySlotI", ss - 1), is.l.ez("numkeyPressed", ss)
      };
      for (let Ps = 1; Ps <= 10; Ps++) ss.inputs.down.on("HotBarSlot" + Ps.toString(), (() => {
        JM(Ps)
      }));
      ss.inputs.down.on("OpenTasksAndLeaderboard", (Ms => {
        const qs = (0, ms.v)();
        qs ? (0, rs._)(Ms, !0, qs) : (0, rs.T)(Ms, "retentionFeatures", !(!ss.eZ._tasks && !ss.eZ._availableLeaderboards))
      })), ss.inputs.down.on("OpenCodeEditor", (Ms => {
        (0, rs._)(Ms, (0, ns.b)((0, Ks.e)()), (() => {
          (0, ns.e)(ss.pE.wG(ss.iN), "key")
        }))
      })), ss.inputs.bind("ToggleFullCoordinateOverlay", "F3"), ss.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        is.l.ez("toggleFullCoordinateOverlay")
      }));
      const tM = () => {
        (0, Hs.e)().client.cameraController.swapCameraZoom()
      };
      ss.inputs.down.on("SwapCameraZoom", tM), ss.inputs.down.on("OpenInviteLink", ts.c), ss.inputs.bind("Y", "KeyY"), ss.inputs.down.on("Y", (ss => {
        (0, cs.e)() || is.l.ez("YKeyPressed")
      })), ss.inputs.bind("X", "KeyX"), ss.inputs.down.on("X", (ss => {
        (0, cs.e)() || is.l.ez("XKeyPressed")
      })), ss.inputs.down.on("OpenEmoteWheel", (() => {
        is.l.ez("requestEmoteWheelHoldOpen")
      })), ss.inputs.up.on("OpenEmoteWheel", (() => {
        is.l.ez("requestEmoteWheelHoldRelease")
      })), ss.inputs.down.on("Zoom", (() => {
        "inGame" === ps.d.get("gameState") && (0, Hs.e)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), ss.inputs.up.on("Zoom", (() => {
        (0, Hs.e)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), LM();
      const GM = ss => function() {
        return DM(), ss(...arguments)
      };

      function ZM(ss) {
        "inGame" !== ps.d.get("gameState") || (0, rs.s)() || (is.l.ez("ctrlCrouchWithoutFullscreen"), ss.preventDefault())
      }
      OM = {
        primaryFireDown: GM((ss => {
          const Ms = ks.press();
          return ks.owns(Ms) && (os = Date.now(), Qs(!1, !1), ss && Is.start()), Ms
        })),
        primaryFireUp: GM((ss => {
          ks.release(ss)
        })),
        altFireDown: GM((() => {
          const ss = ls.press();
          return ls.owns(ss) && Ts(), ss
        })),
        altFireUp: GM((ss => {
          ls.release(ss)
        })),
        jumpDown: GM(qs),
        specialActionDown: GM(us),
        specialActionUp: GM(zM),
        reloadGun: GM(dM),
        dropItem: GM(BM),
        swapCameraZoom: GM(tM),
        zoom: GM((ss => {
          (0, Hs.e)().client.cameraController.setZoomKeyHeld("pad", ss)
        })),
        pickBlock: GM(fs)
      }, ss.inputs.down.on("ctrlCrouch", ZM), ss.inputs.up.on("ctrlCrouch", ZM), ss.inputs.bind("ctrlCrouch", "ControlLeft");
      const UM = ss => {
        "inGame" === ps.d.get("gameState") && ss.ctrlKey && !(0, rs.s)() && ss.preventDefault()
      };
      document.addEventListener("keydown", UM), document.addEventListener("keyup", UM), document.addEventListener("keypress", UM), ss.inputs.bind("Alt", "AltLeft", "AltRight"), ss.inputs.down.on("Alt", (ss => {
        ss.preventDefault()
      }));
      const QM = Ms => (0, Vs.g)(ss, Ms),
        WM = Ms => (0, Vs.i)(ss, Ms),
        EM = [0, 0, 0],
        cM = [0, 0, 1];
      ss.on("afterRender", (Ms => {
        qM.p.frame(Ms, ss.camera.heading, ss.camera.pitch, qM.i.drawn), (0, Ys.h)(ss.camera.heading), (0, bs.e)(ss.camera.heading), (0, Vs.j)(ss, EM, cM), (0, Hs.e)().client.triggerGameCallback("onAfterRender", Ms, {
          cameraHeading: ss.camera.heading,
          cameraPitch: ss.camera.pitch,
          cameraPosition: EM,
          cameraDirection: cM,
          tanHalfFovX: (0, Vs.b)(ss),
          tanHalfFovY: Math.tan(ss.OX.EMs().fov / 2),
          screenBandPct: {
            x: ws.b,
            y: (0, ws.i)()
          },
          projectWorldPosToScreenPos: QM,
          projectWorldPosToViewport: WM
        })
      })), ss.camera.ZC = (0, MM.startLookDebug)("js"), ss.inputs.zN = MM.noteLookDroppedCopy, (0, sM.r)("remesh") && (0, aM.m)(ss), ss.on("beforeInputs", (() => {
        if ((0, Ss.d)()) return ss.inputs.zss.dx = 0, void(ss.inputs.zss.dy = 0);
        if (ss.camera.zss.dx += ss.inputs.zss.dx, ss.camera.zss.dy += ss.inputs.zss.dy, 0 !== ss.inputs.zss.dx || 0 !== ss.inputs.zss.dy) {
          ss.pE.getState(ss.iN, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        ss.inputs.zss.dx = 0, ss.inputs.zss.dy = 0
      }));
      let SM = 0;
      const pM = [0, 0, 0],
        HM = [0, 0, 0],
        KM = {
          base: pM,
          max: HM
        },
        nM = ss => {
          const Ms = ys.f.droppedBlockSize / 2;
          return [0, 1, 2].every((qs => ss[qs] >= pM[qs] - Ms && ss[qs] <= HM[qs] + Ms))
        };
      ss.on("iX", (function(Ms) {
        is.l.ez("noaTick", Ms);
        const qs = (0, Hs.e)().client;
        if (qs.triggerGameCallback("iX", Ms), qs.isClientGameSessionActive()) try {
          Fs.e.iX(Ms)
        } catch (bs) {
          console.error("Error ticking audio entities", bs)
        }
        if (!ss.pE.JYs(ss.iN).isAlive) return;
        Date.now() - SM > 9e3 && (! function() {
          const ss = (0, Hs.h)();
          "number" === typeof ss.eZ.speedMultiplier && "number" === typeof ss.eZ.jumpAmount && (0, Ps.sendColyMessage)(Xs.ri, {
            Ob: (0, Rs.c)(ss.eZ.speedMultiplier),
            Jb: (0, Rs.b)(ss.eZ.jumpAmount),
            ib: (0, Rs.c)(ss.eZ.crouchingSpeed),
            Db: (0, Rs.c)(ss.eZ.walkingSpeed),
            tb: (0, Rs.c)(ss.eZ.runningSpeed),
            Gb: (0, Rs.b)(ss.xPs),
            Zb: ss.pE.Zas(ss.iN).jumpForce,
            Ub: ss.pE.Iss(1).width,
            Qb: ss.pE.Iss(1).height,
            Wb: ss.pE.j_(1).Wb
          }, !0)
        }(), SM = Date.now());
        const as = ss.pE.QYs();
        if ((as.jump || as.forward || as.backward || as.left || as.right || as.sprint) && is.l.ez("usedKeyboard"), ss.pE.sYs(ss.iN) && !0 === ss.eZ.canPickUpItems) {
          const Ms = ss.pE.wG(ss.iN),
            qs = (0, Us.o)(XM),
            as = (0, Us.p)(XM);
          pM[0] = Ms[0] - qs, pM[1] = Ms[1] - .6 * as, pM[2] = Ms[2] - qs, HM[0] = Ms[0] + qs, HM[1] = Ms[1] + ys.f.Bi + .6 * as, HM[2] = Ms[2] + qs;
          const Ys = ss.pE.GXs(KM, ss.pE.names.autoRotate),
            {
              itemDropPrediction: bs
            } = (0, Hs.e)().client,
            gs = Ps.offlineInputReplay.holdsInput();
          if (Ys.length > 0)
            for (const Fs of Ys) {
              const Ms = ss.pE.getState(Fs, "itemState");
              if (void 0 === Ms || Date.now() - Ms.creationTime < 500) continue;
              let qs = Fs,
                as = null;
              if (Ms.La) {
                const ss = bs.pickupTarget(Fs, nM, gs);
                if (null === ss) continue;
                ({
                  Nb: qs,
                  wb: as
                } = ss)
              }
              const Ys = ss.pE.getState(qs, "itemState");
              if (Ys.La && null === as) continue;
              let ds = 0,
                os = null,
                Bs = !1;
              if (0 === Ys.amount) Bs = !0;
              else {
                const {
                  amountPickedUp: Ms
                } = ss.pE.jas(ss.iN).pickUpItem({
                  name: Ys.name,
                  typeObj: Ys.typeObj,
                  amount: Ys.amount,
                  attributes: Ys.attributes
                });
                if (ds = Ms, 0 === ds) continue;
                os = Ns.b.pickUp(Ys, ds), Ys.amount -= ds, Ys.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Ys.amount ? Bs = !0 : Ys.creationTime = Date.now() + vM
              }
              const Os = (0, Hs.e)().client.inventoryPrediction.record(os);
              (0, Ps.sendColyMessage)(Xs.Eh, {
                Nb: null === as ? qs : "",
                ub: ds,
                Vb: zs.h,
                Yb: Os,
                wb: as
              }, !0), Bs && (gs && bs.onPickedUpOffline(qs, Os, as), null === as && ss.pE.deleteEntity(qs));
              vs.d.play("pickUp", ys.f.pickupSoundVol).rate(1 + Math.random() * ys.f.pickupSoundRateVariation)
            }
        }
        if (!ss.pE.Ras(ss.iN)) return;
        const Ys = ss.inputs.zss.Sas;
        if (0 !== Ys) {
          const Ms = Ys > 0 ? 1 : -1;
          ss.inputs.state["mid-fire"] || ss.inputs.state.Alt || !ss.eZ.useInventory ? (ss.inputs.state["mid-fire"] && is.l.ez("requestEmoteWheelClose"), (0, Hs.e)().client.cameraController.handleScrollZoom(Ms)) : is.l.ez("ScrollInventorySlot", Ms)
        }
      })), Ds.d.subscribe("droppedItemScale", (ss => {
        XM = "number" === typeof ss && isFinite(ss) ? ss : FM
      }))
    }

    function LM() {
      const ss = (0, Hs.h)();
      if (ss)
        for (const Ms in Zs.z) {
          ss.inputs.unbind(Ms);
          for (const qs of Zs.z[Ms]) ss.inputs.bind(Ms, qs)
        }
    }
    kM(GM = {}, ZM = ["Zj[Kq{x!G9{%tTQqsa=q)Ygq_f&w1>@gu+|%4Ip{hBev3xhn9_", '{"!wixEq]v)X<@|%)simi#}8', "i63/eE0S9Eox:U>lijSIs/Sn~", 'm67K=uD@1Z`%25]%DS1;HL(4/v"mR+Y4>,4uKc1', "SsFi3/ktUdwnPE8n", ">9A!#{@@svSx[#8Fmp/|/4=JSFqcZ&ilKBJZ3VPSwXr~5:a#)HHq;r@YX6", 'm!@L{kg$EB9i3LM@.?NIQPdV"2ir,jhM)?WD"MyV>', "`S!q.[@AZz!d0x+t8ZiDi/1", "L|j/tYs)x$$[}b1jU4p%PE/_)}<m_MG)BsJ~ls#8rwtYP+nq;z`A&om_", "p|l!2u1FVviFpb+:!tr`&pz)8;A.T62aLf2/]2?nadU6YW0bt!wZC", "B;^ZjE~V>", "QzEV<p&fWG5i7W7Fty%`8h#9^}ozCutGp|4!DK<zy}pXb5%y%fQmOQ{_>2T", "E?HX/j_iGGp", "OZ{ZyctS}f%uVbtlv;9XRrqg=", 'SzQ!6/aSkf5z$b_yCqaTw/=@X"pXYg=%#j:!"7mq{F(GPW9#:_', "XLYL8V4nOG6u=>f4<l@|RYi_[F_oi6LTzs+|", "bS9mN&q)15C|wW|l8f%L|h0JbFM>Y>#G,%b|", '0VC=(O7rof=uV=tGM?i]mp6QE":!p+,@RywNs&t8', ".?0m`EIS!;&.v5=H8,JIx46IOf)Ci6#@s!8]3A#@[F=bLu4z#hqXjB1", '(dbZH;hSJvJF{QTz=H*IqWGV&9B3"&:aV:Nc$&6JGZPd,&Z', "wSam);<)($hB(Wi:aj`qJ<wINr^.f+E)ry%L;jFMn,`hT6haE?:mg;a9rV4h_", "+94u:#ii%rX?w>_@=;>", '>=%I/QRYi"MuaLZ7ijL|=h^xTz/3<@~#M;)T&c<~k9', 'Sh&DA#&[F;o"]2MF8Fkw0fox;Qg', 'g!s|KfMICQ/LAl`qI;q/"2K~~$hLp=', '?|l;AODMl""_cEnq*2%|T', "kpc~B!1", ']9P:BQfrH"|"V20`=HJ%cWQtqF0m<L?@', 'g!zDP#._C;tXIEMng9>uTN49]Gd"z2ygt+3INAnIiB.gg8DF3a=]G&1', 's".:^oPIhw%h^3/)', '/>aToLXJofzT$bw:=?ynvS|JZ"~T_', ")s;`L3S9,rX$2TEa9_", '?K]X*s@v"fM`97_@p}RXB73|l6xmu>', "mh9~);9IbrA336BgfhM/[&?9rVm=*jM%", "/!{IvMG{D9&ByO4@5HY|nIXIFfhLE3K%15vL82.xPva", ".+#/FNz{F98b5:kt|;iA{!QQE}Y*p=A7N4,wJI[qzF%}$PQ`3>*I@", "J>$~+!@v]GL", 'y;D;cxK~Of_"V=', "h}C%s29F$hAmhQOt=Z3s6/AIPfug(W#@", "`Hh/HrkSpw}k@T.Fu>3IAMC~qh?m:&xl85C/%;zVL;;gy6z:Ajt|~xyGo5e._", "E:ZTMYAtcd+BhlXGM>tK2+}M?vj4_", 'O+EDIQ{<K".V8U,@tqyK9AMFfQ#hF&*tQENIn{q&=', 'h"sI)K^z];ir"@nzcB*K+?$~HwOFcsnn}2^;C', "W>r`,2OJc6zix$Q`|s#L!3AQ2BPO?TqM$tNI*#SIz2G$W:_Ms!#~>S;8", "M9sZa?_VHEfC15_j|r3IS3*SlzI", "8,#%J#~GVv&&g:X", "p!YLeEh?@QXuWWXlTy_!GxC_", "_ZRAycSQk9)EdOJ*6F}qmMn@]G", "I!J%4K)$:E8uiWzt#+RmzMz)|", "p?&Duc!G[VQ3G5ZFO+XqbOSIMZ8{s#Dy]A^KVQXM/v#/w5_%l}DZ0;x_", "ezauu&g{Ofb4ts[T&47=<x?9{w&Vs:Tg@Zh%s4`9C;+KQQ,z::.mT;1", "Uzkw*taFr5x37TTgGFj~]+{rbFpX6&vyZ9HD;u$_", "C!=%u/t@96F$/QY:/;7;QVSn85GT~kR:C!_", "N}boPxuSfzl>_", "C;Pq*<}JdzZ;{Q_j_=m:K&$)H}3,]2:q82|of2M9lhBK$Pa:<!2Xb/L_", '7y7`v2zq[23Sx=Mn]:8ihSdG9"Wlf+P*j5n`aUZGhE7Ejb~#', "O;Y!+?6I|vAA?5^`~fUXSB])@z.Kdk.Fuzcm=MyV]GWq_", '#>uL*#"!C;4u5EMFMjsK[hMvf"hK_]^`#h_', "&B#//rry5,AAml2nx1", 'i4nIL?XnmBC$y8:)K+"|WO1', "3|dqs[DA?;ocb{9GjHSc[snn.;UKULqy>DJ%%IDI%FT!,x7%v+dm.A<y9C", "0zTqbhgGxGAK}u_zb!pA>A1", 'Lsmc9WDI0dnuLUebty#=4EjgNEmA?5,@};|cXJxx{r]j>:DzK"7cYI^ys}E', "?!3=hu2?NBH~BEY4o!7n*", "s}cO[x+t?GPB1s~ls+}q>+:w,r7XOUebw:>", 'L%6/4Y7_k5#>&M<g"!ZTA2${/$9u"&_y*"dq?/tQo5HE{k7F9fa!N/(SF;rr_', "@}MAiW2Q_ZCX}E>%x%1Zz/h@gZAKwTlq4Ax/[f.$]", '[4IV9h6StQ?DL=e`,;L|cAj~[V_$$21H%Aj/T;wFf"7gHQu%!!C=', "44@Lgi8n1FN&.6B43?t|_2$$&Fc_ts:ME?~|0p){|", "r>_;qW.i>GP.EQR7W>q/}I_$}Z;C,$L:YEpcNfIv=", 'EytZ}s`wiBpLLb%MWpr=%N(h@QX+E3:a69mA#U)&"Z', "6Sn~TE]&!Zjc?EktqHL||[i_", "}DP:9#:I*GVc+T(g+tiVz", "hzuZ.V9Q,9M", "~;.OImStRhX$|j%yNh(!vSB?Z/H6d:`MGqb|)BY@Hdpz=>", 'J"9AAO]Vo9^*W6b:XyjAXJh@c"3mk6x#h"/ZkfvSGZY_cE<gQE/=', "a9[`<oG{x;Z!}59Gf+mc4K1", 'S:Qw"Ml)NFiwzM0q2?(Z.4jf1FVc:#_MkK8iyWl~>;^r8lX', ';}h`YWVy>2T}T:A#`"/|gU/)o2uYALLtKpx~/[+FLr/Y+Tsl1C";Ik1', "EE$cJfgG($U`;$z4!4{cSQdx7$.E8lnaByHmgEP@]", '"?O!bh^q{5d;9>&t~:_iko"!oZ8us:|l', "u}RAZM,@k5Am2@QqR!8", "Q;JI7LcFfhud#l_@.?3s!rgxNw4,/6Jgx+wndAOJ>GX?QLjlxZ4u5&1", "(6%I/PN|K}o6#l?zQEr=h+SnmF9$V2#FK+(KKf}vzf$Qu5Z%A}gm*f4AEz", ".4ED3+|J89", 'B"}X8u$~)"~>pbozl2)n3AIniB;`_u]j|f/`7LwI~', '0>"|VVZl15_N436', "E;`/EVyVvr9}{81jk3*Z", "C5u|v2#MoZ1{YE3j", "9rp%1PK_z24425)#|A]XOmCViB{6!6:)e7FD+7jfB}", "R?=XZfwMB}QdLbhzj}onzI+FNFgxuE)%#96cDITGA}yXT8G))sW:q", "H|q~.A`9o;t+/k*tK|1|kxC{gf#~O$jFO%n/t;[$12)", "s>5ceWW_Dfwb%O|@MHMm?4dizr2FfuH7", 'v;i]"+Vghdi.@TaGB?gDq{gGEhulE#Ot49AD5/2QRwV', ">9h~E!@I)Qaz[6x%", '#:gD/[_l1Z+@"=0q(p;Ibcx!0}l>R>b4E;OVeWJQ.G[VYW"@#s/=', 'A?,DK/avB}Sx}2%nkEf|XxInd"cqm@vMiz;I=/iq|', '0+v|t;E$w}T"JxMFYK@N=+}@>;nzv>2qxy.qCs:8=$u=q=TMKjwZ', ")A/ZaY(YNwrF3&]l!p@|<<1@2z", '"y%c=V,Sl}slcsDa~:P:&s"gThqT}{H#', "oqNIYIhJzr1TRE`akp*KMg1", "~?wn&#ri_f#>A&+4)!WD9AP4?;*QvWTg;;hcK2^<gG^.!>k`Y30qY/._", "2;.Xm/;I!GfcI=$", 'u>)TJoGGO;l>@s2g>HGu~[)fC$hlpu.lh"";>A;8', "Ah,!Ws^gEdcm06Ot,+xAZ2H{}Zd+,xmG>r/=", "IsP:!r1wSrbzhx_yDf1|xu[!)zcF6&N:o?jI8J<)+5+L~O4@KE@T@", "zs?~IkQF;GWmLL0`", 'rh*o9O@S.2*hgQx@4!on>hgqbF=U]u1H_DNc}I"f>Gh6_', "|sWq]2+n_;hE78)F/Z1;@Is~?Z[SJx4@x1", "3?$c}W9wB}cYqjiG#?s``Y;8", "OpWV;3AQk;=UH#&Tzj*I8&6Q{V$u,6P`#skV*N~~uQ!dM>Q`", "$2e;QV2J42}k}Wy4>y8DmO)$OZU=_", "Mstiyc9SC;:/.6vj,z$%~&H~[BZ}fu+4Uye;Ys{),ZiSaUuGY|{=", "C;iA!rj$!G", "07ImRk09/$]8I>FtXD_ntixrPvq/+><t%?3cJ<YthF#cK=", "B>*~E3)_", "4|J`=S/_", "{Iv5M+nT", "JHZ>KWFB", "k~g2_Ws", "mwZ>>WxB", "~dQ~}_iO", "f62[x~+S", "z|uLi@/v", "mdOqOWnv", "^APy&895", "q.}2.XdS", "n4@`", "8<:8t52S", "%P9KMqNa", "n>_Y_IOx", "}]Wl,?oG", "|zeVXHpS"]), kM(UM = function(...ss) {
      kM(ss[HM[13]] = HM[1], ss[-HM[17]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[-HM[14]] = HM[19], ss[HM[15]] = []);
      try {
        kM(ss[-HM[14]] = Object, ss[HM[15]][HM[27]]("".__proto__.constructor.name))
      } catch (ZM) {}
      ss: for (ss[-HM[16]] = HM[1]; ss[-HM[16]] < ss[-HM[17]][HM[13]]; ss[-HM[16]]++) try {
        for (ss[-HM[14]] = ss[-HM[17]][ss[-HM[16]]](), ss[HM[8]] = HM[1]; ss[HM[8]] < ss[HM[15]][HM[13]]; ss[HM[8]]++)
          if (typeof ss[-HM[14]][ss[HM[15]][ss[HM[8]]]] === HM[18]) continue ss;
        return ss[-HM[14]]
      } catch (ZM) {}
      return ss[-HM[14]] || this
    }() || {}, QM = UM.TextDecoder, WM = UM.Uint8Array, EM = UM.hz, cM = UM.String || String, SM = UM.Array || Array, pM = function(...ss) {
      return kM(ss[HM[13]] = HM[1], ss[-HM[28]] = new SM(HM[74]), ss[HM[2]] = cM[HM[24]] || cM.fromCharCode, ss[HM[20]] = []),
        function(...Ms) {
          for (kM(Ms[HM[13]] = HM[2], Ms[HM[2]] = HM[19], Ms[HM[15]] = HM[19], Ms[HM[21]] = Ms[HM[1]][HM[13]], ss[HM[20]][HM[13]] = HM[1]), Ms[HM[10]] = HM[1]; Ms[HM[10]] < Ms[HM[21]];) kM(Ms[HM[15]] = Ms[HM[1]][Ms[HM[10]]++], Ms[HM[15]] <= HM[73] ? Ms[HM[2]] = Ms[HM[15]] : Ms[HM[15]] <= HM[59] ? Ms[HM[2]] = (31 & Ms[HM[15]]) << HM[23] | Ms[HM[1]][Ms[HM[10]]++] & HM[22] : Ms[HM[15]] <= 239 ? Ms[HM[2]] = (15 & Ms[HM[15]]) << HM[26] | (Ms[HM[1]][Ms[HM[10]]++] & HM[22]) << HM[23] | Ms[HM[1]][Ms[HM[10]]++] & HM[22] : cM[HM[24]] ? Ms[HM[2]] = (Ms[HM[15]] & HM[25]) << 18 | (Ms[HM[1]][Ms[HM[10]]++] & HM[22]) << HM[26] | (Ms[HM[1]][Ms[HM[10]]++] & HM[22]) << HM[23] | Ms[HM[1]][Ms[HM[10]]++] & HM[22] : (Ms[HM[2]] = HM[22], Ms[HM[10]] += HM[29]), ss[HM[20]][HM[27]](ss[-HM[28]][Ms[HM[2]]] || (ss[-HM[28]][Ms[HM[2]]] = ss[HM[2]](Ms[HM[2]]))));
          return ss[HM[20]].join("")
        }
    }()), KM(115) in IM && function(...ss) {
      function Ms() {}
      ss[HM[13]] = HM[1], kM(ss[HM[36]] = function(...ss) {
        for (kM(ss[HM[13]] = HM[15], ss[-HM[33]] = HM[1], ss[HM[29]] = HM[1], ss[-HM[30]] = new Ms(HM[1]), ss[HM[34]] = ss[-HM[30]], ss[HM[23]] = ss[HM[1]], ss[HM[31]] = ss[HM[2]]); ss[HM[23]] !== HM[32] || ss[HM[31]] !== HM[32];) kM(ss[HM[29]] = (ss[HM[23]] ? ss[HM[23]].val : HM[1]) + (ss[HM[31]] ? ss[HM[31]].val : HM[1]) + ss[-HM[33]], ss[-HM[33]] = Math.floor(ss[HM[29]] / HM[35]), ss[HM[34]].next = new Ms(ss[HM[29]] % HM[35]), ss[HM[34]] = ss[HM[34]].next, ss[HM[23]] = ss[HM[23]] ? ss[HM[23]].next : HM[32], ss[HM[31]] = ss[HM[31]] ? ss[HM[31]].next : HM[32]);
        return ss[-HM[33]] && (ss[HM[34]].next = new Ms(ss[-HM[33]])), ss[-HM[30]].next
      }, console.log(ss[HM[36]]))
    }(), kM(tM = (...ss) => {
      ss[HM[13]] = HM[2], KM(HM[75]) in IM && function(...ss) {
        kM(ss[HM[13]] = HM[1], ss[HM[45]] = function(...Ms) {
          return kM(Ms[HM[13]] = HM[2], Ms[HM[37]] = []), (Ms[HM[1]] === HM[2] || Ms[HM[1]] >= HM[10]) && ss[HM[2]](Ms[HM[37]], [], Ms[HM[1]], HM[1]), Ms[HM[37]]
        }, ss[HM[2]] = function(...Ms) {
          for (Ms[HM[13]] = HM[10], Ms[HM[38]] = Ms[HM[29]]; Ms[HM[38]] < Ms[HM[15]]; Ms[HM[38]]++) {
            if (Ms[HM[2]].length !== Ms[HM[38]]) return;
            for (Ms[HM[39]] = HM[1]; Ms[HM[39]] < Ms[HM[15]]; Ms[HM[39]]++) ss[HM[42]](Ms[HM[2]], [Ms[HM[38]], Ms[HM[39]]]) && (kM(Ms[HM[2]].push([Ms[HM[38]], Ms[HM[39]]]), ss[HM[2]](Ms[HM[1]], Ms[HM[2]], Ms[HM[15]], Ms[HM[38]] + HM[2])), Ms[HM[2]].length === Ms[HM[15]] && Ms[HM[1]].push(ss[HM[7]](Ms[HM[2]])), Ms[HM[2]].pop())
          }
        }, ss[HM[7]] = function(...ss) {
          for (kM(ss[HM[13]] = HM[2], ss[HM[41]] = [], ss[HM[15]] = ss[HM[1]].length), ss[HM[40]] = HM[1]; ss[HM[40]] < ss[HM[15]]; ss[HM[40]]++)
            for (ss[HM[41]][ss[HM[40]]] = "", ss[HM[10]] = HM[1]; ss[HM[10]] < ss[HM[15]]; ss[HM[10]]++) ss[HM[41]][ss[HM[40]]] += ss[HM[1]][ss[HM[40]]][HM[2]] === ss[HM[10]] ? HM[81] : HM[82];
          return ss[HM[41]]
        }, ss[HM[42]] = function(...ss) {
          for (kM(ss[HM[13]] = HM[15], ss[HM[43]] = ss[HM[1]].length), ss[HM[29]] = HM[1]; ss[HM[29]] < ss[HM[43]]; ss[HM[29]]++) {
            if (ss[HM[1]][ss[HM[29]]][HM[1]] === ss[HM[2]][HM[1]] || ss[HM[1]][ss[HM[29]]][HM[2]] === ss[HM[2]][HM[2]]) return HM[44];
            if (Math.abs((ss[HM[1]][ss[HM[29]]][HM[1]] - ss[HM[2]][HM[1]]) / (ss[HM[1]][ss[HM[29]]][HM[2]] - ss[HM[2]][HM[2]])) === HM[2]) return HM[44]
          }
          return HM[72]
        }, console.log(ss[HM[45]]))
      }(), ss[HM[38]] = HM[1];
      for (const Ms in ss[HM[1]]) ss[HM[38]]++;
      return ss[HM[38]]
    }, DM = (...ss) => {
      ss[HM[13]] = HM[1],
        function(...ss) {
          return ss[HM[13]] = HM[2], typeof GM[ss[HM[1]]] === HM[18] ? GM[ss[HM[1]]] = function(...ss) {
            for (kM(ss[HM[13]] = HM[2], ss[HM[38]] = 'KTXWE@Vd0Fa;?`y_~I$7N)YeMfPh(59D8U#!L%JGOqAb2jxltz4.RQsZw*=k{cSo"BHvgmCni6p&u3+[:,}>]/^<|r1', ss[HM[0]] = "" + (ss[HM[1]] || ""), ss[HM[40]] = ss[HM[0]].length, ss[HM[10]] = [], ss[HM[8]] = HM[1], ss[HM[42]] = HM[1], ss[HM[25]] = -HM[2]), ss[HM[11]] = HM[1]; ss[HM[11]] < ss[HM[40]]; ss[HM[11]]++)
              if (ss[-HM[46]] = ss[HM[38]].indexOf(ss[HM[0]][ss[HM[11]]]), ss[-HM[46]] !== -HM[2])
                if (ss[HM[25]] < HM[1]) ss[HM[25]] = ss[-HM[46]];
                else {
                  kM(ss[HM[25]] += ss[-HM[46]] * HM[47], ss[HM[8]] |= ss[HM[25]] << ss[HM[42]], ss[HM[42]] += (ss[HM[25]] & HM[48]) > HM[49] ? HM[50] : HM[51]);
                  do {
                    kM(ss[HM[10]].push(ss[HM[8]] & HM[12]), ss[HM[8]] >>= HM[11], ss[HM[42]] -= HM[11])
                  } while (ss[HM[42]] > HM[25]);
                  ss[HM[25]] = -HM[2]
                } return ss[HM[25]] > -HM[2] && ss[HM[10]].push((ss[HM[8]] | ss[HM[25]] << ss[HM[42]]) & HM[12]), nM(ss[HM[10]])
          }(ZM[ss[HM[1]]]) : GM[ss[HM[1]]]
        }(117) + HM[7] in IM && function(...ss) {
          var Ms;
          kM(ss[HM[13]] = HM[1], Ms = function(...ss) {
            kM(ss[HM[13]] = HM[2], this.capacity = ss[HM[1]], this.length = HM[1], this.map = {}, this.head = HM[32], this.tail = HM[32])
          }, Ms.prototype.get = function(...ss) {
            var Ms;
            return kM(ss[HM[13]] = HM[2], Ms = this.map[ss[HM[1]]]), Ms ? (this.remove(Ms), this.insert(Ms.key, Ms.val), Ms.val) : -HM[2]
          }, Ms.prototype.put = function(...ss) {
            kM(ss[HM[13]] = HM[15], this.map[ss[HM[1]]] ? (this.remove(this.map[ss[HM[1]]]), this.insert(ss[HM[1]], ss[HM[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss[HM[1]], ss[HM[2]])) : (this.insert(ss[HM[1]], ss[HM[2]]), this.length++))
          }, Ms.prototype.remove = function(...ss) {
            kM(ss[HM[13]] = HM[2], ss[HM[38]] = ss[HM[1]].prev, ss[HM[15]] = ss[HM[1]].next), ss[HM[15]] && (ss[HM[15]].prev = ss[HM[38]]), ss[HM[38]] && (ss[HM[38]].next = ss[HM[15]]), this.head === ss[HM[1]] && (this.head = ss[HM[15]]), this.tail === ss[HM[1]] && (this.tail = ss[HM[38]]), delete this.map[ss[HM[1]].key]
          }, Ms.prototype.insert = function(...ss) {
            kM(ss[HM[13]] = HM[15], ss[HM[15]] = new List(ss[HM[1]], ss[HM[2]]), this.tail ? (this.tail.next = ss[HM[15]], ss[HM[15]].prev = this.tail, this.tail = ss[HM[15]]) : (this.tail = ss[HM[15]], this.head = ss[HM[15]]), this.map[ss[HM[1]]] = ss[HM[15]])
          }, console.log(Ms))
        }(), dM++ === HM[34] && ((0, Gs.q)() && (0, ds[HM[8]])("4 "), Gs.o || (dM = HM[1]))
    }), iM = function(ss) {
      function Ms(...ss) {
        return ss[HM[13]] = HM[2], typeof GM[ss[HM[1]]] === HM[18] ? GM[ss[HM[1]]] = function(...ss) {
          for (kM(ss[HM[13]] = HM[2], ss[HM[54]] = 'sABpqVNMnCreOYlHjcmdZUTJbLFSx".|/9${1v!}z8<3)%*`utP=:2;@7+Qkwo~y^?iRa[(XGfhE5>KI_W]0g4,D#&6', ss[HM[52]] = "" + (ss[HM[1]] || ""), ss[HM[29]] = ss[HM[52]].length, ss[HM[58]] = [], ss[HM[56]] = HM[1], ss[-HM[57]] = HM[1], ss[HM[7]] = -HM[2]), ss[-HM[53]] = HM[1]; ss[-HM[53]] < ss[HM[29]]; ss[-HM[53]]++)
            if (ss[HM[55]] = ss[HM[54]].indexOf(ss[HM[52]][ss[-HM[53]]]), ss[HM[55]] !== -HM[2])
              if (ss[HM[7]] < HM[1]) ss[HM[7]] = ss[HM[55]];
              else {
                kM(ss[HM[7]] += ss[HM[55]] * HM[47], ss[HM[56]] |= ss[HM[7]] << ss[-HM[57]], ss[-HM[57]] += (ss[HM[7]] & HM[48]) > HM[49] ? HM[50] : HM[51]);
                do {
                  kM(ss[HM[58]].push(ss[HM[56]] & HM[12]), ss[HM[56]] >>= HM[11], ss[-HM[57]] -= HM[11])
                } while (ss[-HM[57]] > HM[25]);
                ss[HM[7]] = -HM[2]
              } return ss[HM[7]] > -HM[2] && ss[HM[58]].push((ss[HM[56]] | ss[HM[7]] << ss[-HM[57]]) & HM[12]), nM(ss[HM[58]])
        }(ZM[ss[HM[1]]]) : GM[ss[HM[1]]]
      }
      if ((arguments[Ms(118)] > HM[2] && arguments[HM[2]] !== HM[19] ? arguments[HM[2]] : HM[44]) && (0, us[HM[42]])(ss)) return;
      const qs = window[Ms(119)];
      if (typeof qs !== Ms(120) + "on" || ss instanceof qs || (0, As.F)(ss)) {
        function Ps(...ss) {
          for (kM(ss[HM[13]] = HM[2], ss[HM[38]] = '1aSEs7K?`uo{<=l4IA0;_C#%9&GTpm+nvfFtLR*}5Nweg)BZd8H62c.qU(JQi!r:/Db|z$MWV3Y@k[>O"xX~hy]^Pj,', ss[-HM[66]] = "" + (ss[HM[1]] || ""), ss[HM[40]] = ss[-HM[66]].length, ss[HM[10]] = [], ss[HM[34]] = HM[1], ss[HM[23]] = HM[1], ss[HM[67]] = -HM[2]), ss[HM[3]] = HM[1]; ss[HM[3]] < ss[HM[40]]; ss[HM[3]]++)
            if (ss[HM[6]] = ss[HM[38]].indexOf(ss[-HM[66]][ss[HM[3]]]), ss[HM[6]] !== -HM[2])
              if (ss[HM[67]] < HM[1]) ss[HM[67]] = ss[HM[6]];
              else {
                kM(ss[HM[67]] += ss[HM[6]] * HM[47], ss[HM[34]] |= ss[HM[67]] << ss[HM[23]], ss[HM[23]] += (ss[HM[67]] & HM[48]) > HM[49] ? HM[50] : HM[51]);
                do {
                  kM(ss[HM[10]].push(ss[HM[34]] & HM[12]), ss[HM[34]] >>= HM[11], ss[HM[23]] -= HM[11])
                } while (ss[HM[23]] > HM[25]);
                ss[HM[67]] = -HM[2]
              } return ss[HM[67]] > -HM[2] && ss[HM[10]].push((ss[HM[34]] | ss[HM[67]] << ss[HM[23]]) & HM[12]), nM(ss[HM[10]])
        }

        function as(...ss) {
          return ss[HM[13]] = HM[2], typeof GM[ss[HM[1]]] === HM[18] ? GM[ss[HM[1]]] = Ps(ZM[ss[HM[1]]]) : GM[ss[HM[1]]]
        }

        function Ys(...ss) {
          function Ms(ss) {
            return typeof GM[ss] === HM[18] ? GM[ss] = function(...ss) {
              for (kM(ss[HM[13]] = HM[2], ss[HM[38]] = '`v5{0<L[9Psr=RV73~SXQ.azu}JZhF%M4Hdt:2>jB/cmoANn,DWylC&@Ib8w_!e];"$Yxfig?(pq*^kKUO#ETG6+|1)', ss[HM[15]] = "" + (ss[HM[1]] || ""), ss[HM[69]] = ss[HM[15]].length, ss[-HM[71]] = [], ss[-HM[70]] = HM[1], ss[HM[42]] = HM[1], ss[HM[7]] = -HM[2]), ss[HM[68]] = HM[1]; ss[HM[68]] < ss[HM[69]]; ss[HM[68]]++)
                if (ss[HM[6]] = ss[HM[38]].indexOf(ss[HM[15]][ss[HM[68]]]), ss[HM[6]] !== -HM[2])
                  if (ss[HM[7]] < HM[1]) ss[HM[7]] = ss[HM[6]];
                  else {
                    kM(ss[HM[7]] += ss[HM[6]] * HM[47], ss[-HM[70]] |= ss[HM[7]] << ss[HM[42]], ss[HM[42]] += (ss[HM[7]] & HM[48]) > HM[49] ? HM[50] : HM[51]);
                    do {
                      kM(ss[-HM[71]].push(ss[-HM[70]] & HM[12]), ss[-HM[70]] >>= HM[11], ss[HM[42]] -= HM[11])
                    } while (ss[HM[42]] > HM[25]);
                    ss[HM[7]] = -HM[2]
                  } return ss[HM[7]] > -HM[2] && ss[-HM[71]].push((ss[-HM[70]] | ss[HM[7]] << ss[HM[42]]) & HM[12]), nM(ss[-HM[71]])
            }(ZM[ss]) : GM[ss]
          }

          function qs(...ss) {
            if (ss[HM[13]] = HM[2], !ss[HM[1]]) return -HM[2];
            const Ms = qs(ss[HM[1]].left),
              Ps = qs(ss[HM[1]].right),
              as = Math.abs(Ms - Ps);
            if (Ms === 1 / 0 || Ps === 1 / 0 || as > HM[2]) return 1 / 0;
            return Math.max(Ms, Ps) + HM[2]
          }
          ss[HM[13]] = HM[1], window[Ms(123) + Ms(124) + Ms(125) + HM[78]] = {
            buildCharacterMap: function(...ss) {
              ss[HM[13]] = HM[2];
              const Ms = {};
              for (let qs of ss[HM[1]].replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + HM[2] || HM[2];
              return Ms
            },
            isAnagrams: function(...ss) {
              ss[HM[13]] = HM[15];
              const Ms = buildCharMap(ss[HM[1]]),
                qs = buildCharMap(ss[HM[2]]);
              for (let Ps in Ms)
                if (Ms[Ps] !== qs[Ps]) return HM[44];
              return Object.keys(Ms).length !== Object.keys(qs).length ? HM[44] : HM[72]
            },
            isBalanced: function(...ss) {
              return ss[HM[13]] = HM[2], qs(ss[HM[1]]) !== 1 / 0
            },
            getHeightBalanced: qs
          }
        }
        if (as(122) + "H" in IM && Ys(), ss[as(126) + as(HM[73])] === HM[44])(0, ds[HM[8]])("2 " + (0, os[HM[58]])(ss));
        else {
          function bs() {
            function ss(...ss) {
              return ss[HM[13]] = HM[2], typeof GM[ss[HM[1]]] === HM[18] ? GM[ss[HM[1]]] = function(...ss) {
                for (kM(ss[HM[13]] = HM[2], ss[HM[75]] = 'exG*uTi7oWqt;sr!A9dLR4c/Qg16BpP[a2>EwSj.(+MnC]5ObHIlJf,8=X?3:)kF@%VND&U"$`hY{}K<Z_0~#vyz|^m', ss[-HM[65]] = "" + (ss[HM[1]] || ""), ss[HM[29]] = ss[-HM[65]].length, ss[-HM[77]] = [], ss[HM[34]] = HM[1], ss[HM[42]] = HM[1], ss[HM[25]] = -HM[2]), ss[HM[11]] = HM[1]; ss[HM[11]] < ss[HM[29]]; ss[HM[11]]++)
                  if (ss[-HM[76]] = ss[HM[75]].indexOf(ss[-HM[65]][ss[HM[11]]]), ss[-HM[76]] !== -HM[2])
                    if (ss[HM[25]] < HM[1]) ss[HM[25]] = ss[-HM[76]];
                    else {
                      kM(ss[HM[25]] += ss[-HM[76]] * HM[47], ss[HM[34]] |= ss[HM[25]] << ss[HM[42]], ss[HM[42]] += (ss[HM[25]] & HM[48]) > HM[49] ? HM[50] : HM[51]);
                      do {
                        kM(ss[-HM[77]].push(ss[HM[34]] & HM[12]), ss[HM[34]] >>= HM[11], ss[HM[42]] -= HM[11])
                      } while (ss[HM[42]] > HM[25]);
                      ss[HM[25]] = -HM[2]
                    } return ss[HM[25]] > -HM[2] && ss[-HM[77]].push((ss[HM[34]] | ss[HM[25]] << ss[HM[42]]) & HM[12]), nM(ss[-HM[77]])
              }(ZM[ss[HM[1]]]) : GM[ss[HM[1]]]
            }

            function Ms(...ss) {
              if (ss[HM[13]] = HM[2], !ss[HM[1]]) return -HM[2];
              const qs = Ms(ss[HM[1]].left),
                Ps = Ms(ss[HM[1]].right),
                as = Math.abs(qs - Ps);
              if (qs === 1 / 0 || Ps === 1 / 0 || as > HM[2]) return 1 / 0;
              return Math.max(qs, Ps) + HM[2]
            }
            window[as(129) + ss(HM[17]) + ss(131) + HM[78]] = {
              buildCharacterMap: function(...ss) {
                ss[HM[13]] = HM[2];
                const Ms = {};
                for (let qs of ss[HM[1]].replace(/[^w]/g, "").toLowerCase()) Ms[qs] = Ms[qs] + HM[2] || HM[2];
                return Ms
              },
              isAnagrams: function(...ss) {
                ss[HM[13]] = HM[15];
                const Ms = buildCharMap(ss[HM[1]]),
                  qs = buildCharMap(ss[HM[2]]);
                for (let Ps in Ms)
                  if (Ms[Ps] !== qs[Ps]) return HM[44];
                return Object.keys(Ms).length !== Object.keys(qs).length ? HM[44] : HM[72]
              },
              isBalanced: function(...ss) {
                return ss[HM[13]] = HM[2], Ms(ss[HM[1]]) !== 1 / 0
              },
              getHeightBalanced: Ms
            }
          }
          if (as(HM[74]) + "2" in IM && bs(), tM(ss) < HM[35])(0, ds[HM[8]])("3 ");
          else {
            function gs(...ss) {
              kM(ss[HM[13]] = HM[1], ss[-HM[83]] = function(...Ms) {
                return kM(Ms[HM[13]] = HM[2], Ms[HM[38]] = []), (Ms[HM[1]] === HM[2] || Ms[HM[1]] >= HM[10]) && ss[-HM[79]](Ms[HM[38]], [], Ms[HM[1]], HM[1]), Ms[HM[38]]
              }, ss[-HM[79]] = function(...Ms) {
                for (Ms[HM[13]] = HM[10], Ms[HM[80]] = Ms[HM[29]]; Ms[HM[80]] < Ms[HM[15]]; Ms[HM[80]]++) {
                  if (Ms[HM[2]].length !== Ms[HM[80]]) return;
                  for (Ms[HM[34]] = HM[1]; Ms[HM[34]] < Ms[HM[15]]; Ms[HM[34]]++) ss[HM[58]](Ms[HM[2]], [Ms[HM[80]], Ms[HM[34]]]) && (kM(Ms[HM[2]].push([Ms[HM[80]], Ms[HM[34]]]), ss[-HM[79]](Ms[HM[1]], Ms[HM[2]], Ms[HM[15]], Ms[HM[80]] + HM[2])), Ms[HM[2]].length === Ms[HM[15]] && Ms[HM[1]].push(ss[HM[29]](Ms[HM[2]])), Ms[HM[2]].pop())
                }
              }, ss[HM[29]] = function(...ss) {
                for (kM(ss[HM[13]] = HM[2], ss[HM[38]] = [], ss[HM[15]] = ss[HM[1]].length), ss[HM[29]] = HM[1]; ss[HM[29]] < ss[HM[15]]; ss[HM[29]]++)
                  for (ss[HM[38]][ss[HM[29]]] = "", ss[HM[58]] = HM[1]; ss[HM[58]] < ss[HM[15]]; ss[HM[58]]++) ss[HM[38]][ss[HM[29]]] += ss[HM[1]][ss[HM[29]]][HM[2]] === ss[HM[58]] ? HM[81] : HM[82];
                return ss[HM[38]]
              }, ss[HM[58]] = function(...ss) {
                for (kM(ss[HM[13]] = HM[15], ss[HM[38]] = ss[HM[1]].length), ss[-HM[23]] = HM[1]; ss[-HM[23]] < ss[HM[38]]; ss[-HM[23]]++) {
                  if (ss[HM[1]][ss[-HM[23]]][HM[1]] === ss[HM[2]][HM[1]] || ss[HM[1]][ss[-HM[23]]][HM[2]] === ss[HM[2]][HM[2]]) return HM[44];
                  if (Math.abs((ss[HM[1]][ss[-HM[23]]][HM[1]] - ss[HM[2]][HM[1]]) / (ss[HM[1]][ss[-HM[23]]][HM[2]] - ss[HM[2]][HM[2]])) === HM[2]) return HM[44]
                }
                return HM[72]
              }, console.log(ss[-HM[83]]))
            }
            as(132) in IM && gs(), DM()
          }
        }
      } else {
        function vs(...ss) {
          for (kM(ss[HM[13]] = HM[2], ss[HM[2]] = 'vO0Kke&R]wSTHzG(};AXV>$[oJ5sr`?746cf!@3N9g8Z^BCEI~_:jY=FbdUylPx.qa12D|/n+u,*#tQi")Lph{Mm%W<', ss[HM[15]] = "" + (ss[HM[1]] || ""), ss[HM[59]] = ss[HM[15]].length, ss[HM[58]] = [], ss[HM[8]] = HM[1], ss[HM[23]] = HM[1], ss[HM[60]] = -HM[2]), ss[HM[11]] = HM[1]; ss[HM[11]] < ss[HM[59]]; ss[HM[11]]++)
            if (ss[HM[55]] = ss[HM[2]].indexOf(ss[HM[15]][ss[HM[11]]]), ss[HM[55]] !== -HM[2])
              if (ss[HM[60]] < HM[1]) ss[HM[60]] = ss[HM[55]];
              else {
                kM(ss[HM[60]] += ss[HM[55]] * HM[47], ss[HM[8]] |= ss[HM[60]] << ss[HM[23]], ss[HM[23]] += (ss[HM[60]] & HM[48]) > HM[49] ? HM[50] : HM[51]);
                do {
                  kM(ss[HM[58]].push(ss[HM[8]] & HM[12]), ss[HM[8]] >>= HM[11], ss[HM[23]] -= HM[11])
                } while (ss[HM[23]] > HM[25]);
                ss[HM[60]] = -HM[2]
              } return ss[HM[60]] > -HM[2] && ss[HM[58]].push((ss[HM[8]] | ss[HM[60]] << ss[HM[23]]) & HM[12]), nM(ss[HM[58]])
        }

        function Fs(...ss) {
          return ss[HM[13]] = HM[2], typeof GM[ss[HM[1]]] === HM[18] ? GM[ss[HM[1]]] = vs(ZM[ss[HM[1]]]) : GM[ss[HM[1]]]
        }

        function zs(...ss) {
          kM(ss[HM[13]] = HM[1], ss[HM[65]] = function(...ss) {
            if (kM(ss[HM[13]] = HM[2], ss[HM[2]] = ss[HM[1]].length), ss[HM[2]] < HM[15]) return HM[1];
            if (kM(ss[HM[0]] = Math.max(...ss[HM[1]]), ss[HM[29]] = Math.min(...ss[HM[1]])), ss[HM[0]] === ss[HM[29]]) return HM[1];
            for (kM(ss[HM[10]] = Array(ss[HM[2]] - HM[2]).fill(Number.MAX_SAFE_INTEGER), ss[-HM[62]] = Array(ss[HM[2]] - HM[2]).fill(Number.MIN_SAFE_INTEGER), ss[HM[42]] = Math.ceil((ss[HM[0]] - ss[HM[29]]) / (ss[HM[2]] - HM[2])), ss[-HM[61]] = HM[1]), ss[HM[11]] = HM[1]; ss[HM[11]] < ss[HM[2]]; ss[HM[11]]++) ss[HM[1]][ss[HM[11]]] !== ss[HM[29]] && ss[HM[1]][ss[HM[11]]] !== ss[HM[0]] && kM(ss[-HM[61]] = Math.floor((ss[HM[1]][ss[HM[11]]] - ss[HM[29]]) / ss[HM[42]]), ss[HM[10]][ss[-HM[61]]] = Math.min(ss[HM[10]][ss[-HM[61]]], ss[HM[1]][ss[HM[11]]]), ss[-HM[62]][ss[-HM[61]]] = Math.max(ss[-HM[62]][ss[-HM[61]]], ss[HM[1]][ss[HM[11]]]));
            for (kM(ss[HM[6]] = Number.MIN_SAFE_INTEGER, ss[HM[64]] = ss[HM[29]]), ss[HM[63]] = HM[1]; ss[HM[63]] < ss[HM[2]] - HM[2]; ss[HM[63]]++) ss[HM[10]][ss[HM[63]]] === Number.MAX_SAFE_INTEGER && ss[-HM[62]][ss[HM[63]]] === Number.MIN_SAFE_INTEGER || kM(ss[HM[6]] = Math.max(ss[HM[6]], ss[HM[10]][ss[HM[63]]] - ss[HM[64]]), ss[HM[64]] = ss[-HM[62]][ss[HM[63]]]);
            return ss[HM[6]] = Math.max(ss[HM[6]], ss[HM[0]] - ss[HM[64]]), ss[HM[6]]
          }, console.log(ss[HM[65]]))
        }
        Fs(121) in IM && zs(), (0, ds[HM[8]])("5 ")
      }
    }, is.l.subscribe("customBindingsChanged", (() => {
      LM()
    }));
    let TM = !1,
      lM = !1;
    const AM = () => TM || lM && Is.e.isInGame(),
      fM = ss => {
        AM() && ss.preventDefault()
      };
    is.l.subscribe("displaymodeFullscreenChange", (ss => {
      RM()
    })), is.l.subscribe("pointerLockUpdate", (ss => {
      TM = ss, RM(), yM()
    })), is.l.subscribe("freeCursorUpdate", (ss => {
      lM = ss, RM(), yM()
    }));
    const RM = () => {
        window.removeEventListener("wheel", fM), ks.isIframed && !(0, gs.p)() && (TM || lM) && window.addEventListener("wheel", fM, {
          passive: !1
        })
      },
      yM = () => {
        window.removeEventListener("wheel", CM), (TM || lM) && window.addEventListener("wheel", CM, {
          passive: !1
        })
      },
      CM = ss => {
        !0 === ss.ctrlKey && AM() && ss.preventDefault()
      };

    function eM(ss) {
      is.l.ez("QTEMouseState", {
        isDown: ss
      })
    }

    function hM(ss) {
      var Ms, qs, as, Ys, bs, gs, vs, Fs;
      const zs = (0, Hs.h)();
      zs.yPs = null !== (Ms = function(ss, Ms) {
        var qs, Ps;
        if (!BM) return null;
        const as = ss.bloxd;
        zM ??= as.getMetaInfo("Board").rootId;
        const Ys = null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.RMs) && void 0 !== qs ? qs : null;
        if (!Ys || as.getMetaInfo(Ys).rootId !== zM) return null;
        const bs = null !== (Ps = null === Ms || void 0 === Ms ? void 0 : Ms.position) && void 0 !== Ps ? Ps : null;
        if (as.playerCanChangePos(ss.iN, bs[0], bs[1], bs[2])) return null;
        const gs = (ss, Ms, qs) => {
          const Ps = as.blockDataOwner.getBlockData(ss, Ms, qs),
            Ys = null === Ps || void 0 === Ps ? void 0 : Ps.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return xs.singleLineBoardActions.has(Ys)
        };
        if (gs(bs[0], bs[1], bs[2])) return null;
        let vs;
        ss.Yas && (vs = [...ss.Yas], ss.FMs(vs, vs));
        const Fs = (vs ? ss.camera.kss : 0) + as.getBlockReach(ss.iN);
        return ss.pickBlock(vs, ss.vas, Fs, ((Ms, qs, Ps, Ys) => 0 !== Ms && ("Board" !== as.getMetaInfo(Ms).rootName || as.playerCanChangePos(ss.iN, qs, Ps, Ys) || gs(qs, Ps, Ys))))
      }(zs, zs.yPs)) && void 0 !== Ms ? Ms : zs.yPs;
      const ds = null !== (qs = null === (as = zs.yPs) || void 0 === as ? void 0 : as.position) && void 0 !== qs ? qs : null,
        os = null !== (Ys = zs.vas) && void 0 !== Ys ? Ys : zs.camera.oMs(),
        Os = Hs.k.localPlayerPickActionHelper.getPickEntityResult(os),
        Ds = null !== (bs = zs.yPs) && void 0 !== bs && bs.RMs ? (0, fs.g)(zs.yPs.RMs) : "Air",
        ts = ss === Bs.c.UpFirePrimary || ss === Bs.c.UpFireSecondary,
        Gs = ts ? "onPlayerClickUp" : "onPlayerClick",
        Zs = ts ? ss === Bs.c.UpFireSecondary : ss === Bs.c.DownFireSecondary,
        Us = !ts && (0, Ps.getWasDoubleClick)();
      is.l.ez("mouseState", {
        Iz: ss,
        isDown: !ts
      }), (0, Ps.sendColyMessage)(Xs.zh, {
        Iz: ss,
        kz: Us,
        Rb: ds,
        yb: Os
      }, !0), (0, Hs.e)().client.triggerGameCallback(Gs, zs.iN, Zs, null !== (gs = null === ds || void 0 === ds ? void 0 : ds[0]) && void 0 !== gs ? gs : null, null !== (vs = null === ds || void 0 === ds ? void 0 : ds[1]) && void 0 !== vs ? vs : null, null !== (Fs = null === ds || void 0 === ds ? void 0 : ds[2]) && void 0 !== Fs ? Fs : null, Ds, Os)
    }
    window.addEventListener("keydown", (ss => {
      ["ArrowUp", "ArrowDown"].includes(ss.key) && ss.preventDefault()
    })), document.addEventListener("keydown", (ss => {
      (0, ls.e)(ss, (() => {
        const ss = (0, Hs.h)();
        return (0, Ts.F)(ss) || !1 !== ss.eZ.canCustomiseChar
      }))
    }))
  },
  42177: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      h: () => bs
    });
    var Ps = qs(41489);
    let as = !1;

    function Ys() {
      return as
    }

    function bs(ss) {
      as = ss, ss ? Ps.d.setMultiplierType("emoteWheel", 0) : Ps.d.removeMultiplier("emoteWheel")
    }
  },
  42191: (ss, Ms, qs) => {
    function Ps(ss) {
      return Boolean(ss.eZ.useInventory && ss.eZ.useFullInventory && ss.pE.sYs(ss.iN))
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  42097: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      f: () => as
    });
    var Ps = qs(40131);

    function as(ss, Ms) {
      return {
        replayedClipName: ss,
        replayedClipAgeSeconds: Ms
      }
    }

    function Ys(ss, Ms, qs, as, Ys) {
      const bs = function(ss) {
          if ("object" !== typeof ss || null === ss) return null;
          const {
            replayedClipName: Ms,
            replayedClipAgeSeconds: qs
          } = ss;
          return "string" === typeof Ms && "number" === typeof qs ? {
            Ys: Ms,
            bs: qs
          } : null
        }(qs),
        gs = null === bs ? qs : null,
        {
          Ys: vs = null,
          bs: Fs = 0
        } = null !== bs && void 0 !== bs ? bs : {};
      ss.animateEntity(Ms, Ps.d.Custom, gs, as, Ys, vs, Fs)
    }
  },
  42185: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs
    });
    var Ps = qs(41425),
      as = qs(450),
      Ys = qs(2779);

    function bs() {
      var ss, Ms, qs, Ps;
      const bs = (0, Ys.h)(),
        gs = null !== (ss = null === (Ms = bs.pE.ras(bs.iN)) || void 0 === Ms ? void 0 : Ms.selectedItem) && void 0 !== ss ? ss : null,
        vs = gs ? (0, Ys.e)().getItemStat(bs.iN, gs.name, "attackCooldownMs") : null,
        Fs = (0, as.Ed)(vs, null === gs || void 0 === gs || null === (qs = gs.attributes.customAttributes) || void 0 === qs || null === (Ps = qs.enchantments) || void 0 === Ps ? void 0 : Ps["Attack Speed"]);
      return Math.max(56, Math.ceil((Fs + 30) / 3))
    }
    class gs {
      constructor(ss, Ms) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [ss], this.dueMs = ss, this.intervalMs = Ms
      }
      spacedBy(ss, Ms) {
        if (ss === this.intervalMs) return this;
        const qs = this.tries[this.tries.length - 1],
          Ps = new gs(qs, ss);
        return Ps.dueMs = Math.max(qs, Ms - ss), Ps
      }
      nextDueMs() {
        const ss = this.tries[this.tries.length - 1];
        return Math.max(ss + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(ss, Ms) {
        this.tries.push(ss), this.tries.length > 3 && this.tries.shift(), this.dueMs = Ms
      }
    }
    var vs = qs(42177),
      Fs = qs(1567);
    class zs {
      constructor() {
        this.timer = null, this.tries = new gs(0, 0), this.check = () => {
          const ss = Date.now(),
            Ms = this.tries.spacedBy(bs(), ss),
            qs = Ms.nextDueMs();
          if (ss < qs) this.schedule();
          else {
            if (Ms.noteTry(ss, qs), this.tries = Ms, (0, Fs.B)() && !(0, vs.e)()) {
              var as, gs;
              (0, Ps.d)();
              const ss = (0, Ys.h)();
              null === (as = ss.pE.iYs(ss.iN)) || void 0 === as || null === (gs = as.XE) || void 0 === gs || gs.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var ss;
        null === (ss = zs.running) || void 0 === ss || ss.stop(), zs.running = this, this.tries = new gs(Date.now(), bs()), this.schedule()
      }
      static stopRunning() {
        var ss;
        null === (ss = zs.running) || void 0 === ss || ss.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, zs.running === this && (zs.running = null)
      }
      schedule() {
        const ss = Date.now(),
          Ms = this.tries.spacedBy(bs(), ss).nextDueMs() - ss;
        this.timer = setTimeout(this.check, Math.min(Ms, 100))
      }
    }
    zs.running = null
  },
  42105: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Bs,
      e: () => zs,
      g: () => os,
      k: () => ds,
      m: () => Os,
      o: () => Xs
    });
    var Ps = qs(42112),
      as = qs(40161),
      Ys = qs(2762),
      bs = qs(2380),
      gs = qs(28),
      vs = qs(2779);
    const Fs = new Ps.e;

    function zs() {
      return Fs
    }

    function Xs() {
      Fs.clear()
    }

    function ds() {
      for (const ss of Fs.ids()) {
        const Ms = Fs.getName(ss);
        void 0 !== Ms && bs.c.delete(Ms)
      }
      Xs(), gs.l.ez("playerRosterChanged", Fs.ids())
    }

    function os(ss, Ms) {
      var qs, Ps;
      if (Fs.has(ss)) return Fs.getSetting(ss, Ms);
      const as = (0, vs.h)();
      return null === (qs = as.hJ[as.iN]) || void 0 === qs || null === (Ps = qs[ss]) || void 0 === Ps ? void 0 : Ps[Ms]
    }

    function Bs(ss) {
      const {
        added: Ms,
        removed: qs,
        settingChanges: Ps
      } = Fs.apply(ss);
      for (const {
          playerId: as,
          name: Ys
        }
        of qs) void 0 === Ys || is(as) || bs.c.delete(Ys);
      for (const {
          playerId: Ys,
          settings: bs
        }
        of Ps)
        if (is(Ys)) Os(Ys, bs);
        else
          for (const ss in bs)(0, as.l)(Ys, ss, bs[ss]);
      (Ms.length > 0 || qs.length > 0) && gs.l.ez("playerRosterChanged", Fs.ids())
    }

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fs.getSettings(ss);
      if (Ms) {
        (0, as.f)(ss);
        for (const qs in Ms)(0, as.e)(ss, qs, Ms[qs])
      }
    }

    function is(ss) {
      return ss === (0, vs.h)().oN || (0, vs.e)().client.hasEntity(ss)
    }(0, Ys.onGameReset)(Xs)
  },
  41141: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ss,
      d: () => Qs,
      g: () => Es,
      i: () => cs,
      j: () => ps
    });
    var Ps = qs(40063),
      as = qs(41144),
      Ys = qs(462),
      bs = qs.n(Ys),
      gs = qs(5222);
    const vs = new Ps.uB,
      Fs = new Ps.uB,
      zs = new Ps.uB,
      Xs = new Ps.uB,
      ds = new Ps.uB,
      os = [0, 0, 0],
      Bs = {
        x: 0,
        y: 0
      },
      Os = new Ps.uB(1, 0, 0),
      is = new Ps.uB(0, 1, 0),
      Ds = Ps.Matrix.Identity(),
      ts = new Ps.Matrix,
      Gs = new Ps.Matrix,
      Zs = new Ps.uB,
      Us = new as.c(0, 0, 0, 0);

    function Qs(ss, Ms) {
      var qs, as;
      const Ys = Ws(ss, Ms);
      if (Ys) {
        const ss = Ys.x,
          Ms = Ys.y,
          qs = ss - 50,
          Ps = Ms - 50;
        return Math.abs(qs) <= gs.b && Math.abs(Ps) <= (0, gs.i)() ? {
          x: ss,
          y: Ms
        } : Ks(qs, Ps)
      }
      zs.BPs(Ms[0], Ms[1], Ms[2]),
        function(ss) {
          const Ms = ss.OX.Fbs(),
            qs = Ms ? Ps.Matrix.FromArrayToRef(Ms.worldMatrix, 0, Gs) : ss.OX.kN().activeCamera.getWorldMatrix();
          Ps.uB.TransformNormalToRef(Os, qs, Xs), Xs.normalize(), Ps.uB.TransformNormalToRef(is, qs, ds), ds.normalize()
        }(ss);
      const bs = Ps.uB.Dot(zs, Xs);
      let vs = -Ps.uB.Dot(zs, ds);
      Math.abs(bs) < .001 && Math.abs(vs) < .001 && (vs = -1);
      const Fs = null !== (qs = null === (as = ss.OX.Fbs()) || void 0 === as ? void 0 : as.projectionMatrix) && void 0 !== qs ? qs : ss.OX.kN().activeCamera.getProjectionMatrix().m;
      return Ks(bs * Fs[0], vs * Fs[5])
    }

    function Ws(ss, Ms) {
      const qs = ss.OX.kN(),
        as = qs.hB(),
        Ys = as.getRenderWidth(),
        bs = as.getRenderHeight();
      Us.width = Ys, Us.height = bs;
      const gs = ss.OX.Fbs(),
        zs = gs ? Zs.BPs(gs.eye[0], gs.eye[1], gs.eye[2]) : ss.OX.camera.globalPosition;
      vs.BPs(zs.x + 10 * Ms[0], zs.y + 10 * Ms[1], zs.z + 10 * Ms[2]);
      const Xs = gs ? Ps.Matrix.FromArrayToRef(gs.viewProjectionMatrix, 0, ts) : qs.getTransformMatrix();
      return Ps.uB.ProjectToRef(vs, Ds, Xs, Us, Fs), Fs.z < 0 || Fs.z > 1 ? null : (Bs.x = Fs.x / Ys * 100, Bs.y = Fs.y / bs * 100, Bs)
    }

    function Es(ss, Ms) {
      return Qs(ss, Hs(ss, Ms))
    }

    function cs(ss, Ms) {
      const qs = Ws(ss, Hs(ss, Ms));
      return qs && {
        x: qs.x,
        y: qs.y
      }
    }

    function Ss(ss) {
      var Ms, qs;
      return 1 / (null !== (Ms = null === (qs = ss.OX.Fbs()) || void 0 === qs ? void 0 : qs.projectionMatrix[0]) && void 0 !== Ms ? Ms : ss.OX.kN().activeCamera.getProjectionMatrix().m[0])
    }

    function ps(ss, Ms, qs) {
      const Ps = ss.OX.Fbs(),
        as = Ps ? Ps.worldMatrix : ss.OX.kN().activeCamera.getWorldMatrix().m,
        Ys = ss.Cd;
      for (let bs = 0; bs < 3; bs++) Ms[bs] = as[12 + bs] + Ys[bs], qs[bs] = as[8 + bs];
      bs().normalize(qs, qs)
    }

    function Hs(ss, Ms) {
      const qs = ss.Cd,
        Ps = ss.OX.Fbs(),
        as = Ps ? Zs.BPs(Ps.eye[0], Ps.eye[1], Ps.eye[2]) : ss.OX.camera.globalPosition;
      return os[0] = Ms[0] - qs[0] - as.x, os[1] = Ms[1] - qs[1] - as.y, os[2] = Ms[2] - qs[2] - as.z, bs().normalize(os, os), os
    }

    function Ks(ss, Ms) {
      return (0, gs.d)(ss, Ms, gs.b, (0, gs.i)())
    }
  },
  42078: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds
    });
    var Ps = qs(902),
      as = qs(462),
      Ys = qs.n(as),
      bs = qs(39242),
      gs = qs(39251),
      vs = qs(2779);
    const Fs = Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
      zs = 250,
      Xs = 1.1,
      ds = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(ss, Ms) {
          this.entities.set(ss, Ms)
        }
        update(ss, Ms) {
          const qs = this.entities.get(ss);
          this.entities.set(ss, Ms);
          const Ps = this.playing.get(ss);
          Ps && (qs && qs.soundName === Ms.soundName ? (Ps.sound.setRelativeVolume(Ms.volume), Ps.sound.rate(Ms.rate), Ps.sound.setPannerAttr({
            refDistance: Ms.refDistance
          })) : this.stopEntity(ss))
        }
        remove(ss) {
          this.stopEntity(ss), this.entities.delete(ss)
        }
        iX(ss) {
          this.msSinceLastScan += ss, this.msSinceLastScan < zs || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(ss) {
          const Ms = this.playing.get(ss);
          Ms && (Ms.sound.stop(), this.playing.delete(ss))
        }
        startEntity(ss, Ms, qs) {
          const Ps = (0, gs.g)(Ms.soundName);
          if (!Ps) return console.error(`AudioEntityManager: no sound found for "${Ms.soundName}", dropping audio entity ${ss}`), void this.remove(ss);
          const as = bs.d.play(Ps, Ms.volume, qs, Ms.maxHearDist, Ms.refDistance, !0);
          as.rate(Ms.rate), this.playing.set(ss, {
            sound: as,
            lastPos: Ys().clone(qs)
          })
        }
        scan() {
          const ss = (0, vs.h)();
          if (!ss) return;
          const Ms = ss.pE.wG(ss.iN);
          if (Ms)
            for (const [qs, Ps] of this.entities) {
              if (!ss.pE.Pas(qs, "position")) continue;
              const as = ss.pE.wG(qs),
                bs = Ys().sqrDist(Ms, as),
                gs = this.playing.get(qs);
              if (gs) {
                const ss = Ps.maxHearDist * Xs;
                bs > ss * ss ? this.stopEntity(qs) : Ys().equals(as, gs.lastPos) || (gs.sound.setPosition([as[0], as[1] + Fs, as[2]]), Ys().copy(gs.lastPos, as))
              } else bs <= Ps.maxHearDist * Ps.maxHearDist && this.startEntity(qs, Ps, as)
            }
        }
      }
  },
  39015: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs
    });
    var Ps = qs(10910),
      as = qs(8188),
      Ys = qs(39019);
    const bs = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      gs = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function vs(ss, Ms) {
      if (ss instanceof as.d) return {
        at: bs[Ms],
        code: 0
      };
      const qs = (0, Ps.f)(ss),
        vs = "number" === typeof qs ? qs : 0;
      return null !== (0, Ys.d)(vs).name ? {
        at: "refused",
        code: vs
      } : {
        at: gs[Ms],
        code: vs
      }
    }
  },
  10910: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      c: () => vs,
      f: () => bs,
      g: () => zs,
      h: () => Xs,
      k: () => os,
      m: () => ds
    });
    var Ps = qs(902),
      as = qs(5949);

    function Ys(ss) {
      return bs(ss) === Ps.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function bs(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const gs = new Set([Ps.b.failedConnectionArgs.code, Ps.b.failedConnectionArgs2.code, Ps.b.failedConnectionArgs4.code, Ps.b.failedConnectionArgs5.code]);

    function vs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && gs.has(ss.code)
    }
    let Fs = 0;

    function zs() {
      return Fs++, 1 === Fs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Xs(ss) {
      var Ms;
      return null !== (Ms = Object.keys(as.d).find((Ms => as.d[Ms] === ss))) && void 0 !== Ms ? Ms : null
    }

    function ds(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const os = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42128: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs
    });
    var Ps = qs(422),
      as = qs(105),
      Ys = qs(25),
      bs = qs(1644),
      gs = qs(1654),
      vs = qs(1855),
      Fs = qs(39448);

    function zs(ss) {
      let {
        Us: Ms,
        Qs: qs
      } = ss;
      const zs = null !== Ms && void 0 !== Ms ? Ms : (0, gs.e)().gameNameWithVariation;
      (0, Ps.G)(zs) && ((0, Fs.l)(), (0, bs.cb)((() => {
        console.log("Received matchmaking order from game server to game", Ms), (0, Ys.l)("inGameReplay"), (0, vs.navigatePreserveSearch)((0, as.e)(zs, null !== qs && void 0 !== qs ? qs : void 0))
      }), "video_start"))
    }
  },
  42121: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => zs,
      f: () => vs,
      g: () => Fs,
      k: () => Xs
    });
    var Ps = qs(2375),
      as = qs(28),
      Ys = qs(1666),
      bs = qs(1519);
    const gs = new Map;

    function vs(ss, Ms) {
      as.l.ez("newUiRequest", {
        id: ss,
        clientParameters: Ms
      }, !0)
    }

    function Fs(ss) {
      as.l.ez("removeUiRequest", ss, !0);
      const Ms = gs.get(ss);
      Ms && (Ms.tearDownNotification(), gs.delete(ss))
    }

    function zs() {
      as.l.ez("clearUiRequests");
      for (const ss of gs.values()) ss.tearDownNotification();
      gs.clear()
    }

    function Xs(ss, Ms, qs, as) {
      const vs = "string" === typeof Ms ? {
          translationKey: Ms
        } : Ms,
        Fs = Ys.NotificationProvider.showPromptPopup({
          title: vs.translationKey,
          textOpts: {
            title: (0, bs.h)(vs.params, Ps.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: qs,
          unlockPointerKey: "uiRequestPopup"
        });
      gs.set(ss, Fs), Fs.getResult().then((Ms => {
        gs.delete(ss), "notificationTornDown" !== Ms && as(Ms)
      }))
    }
  },
  39019: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      d: () => vs,
      g: () => bs,
      k: () => as
    });
    var Ps = qs(902);

    function as(ss) {
      const Ms = ss.endsWith(Ps.m);
      return {
        text: (Ms ? ss.slice(0, -Ps.m.length) : ss) || null,
        dropsCache: Ms
      }
    }
    const Ys = "Either your internet isn't working or this is a bug.";

    function bs(ss, Ms) {
      const qs = vs(ss);
      return null !== qs.name && "" === Ps.b[qs.name].text && null !== Ms ? Ms : qs.reason
    }
    const gs = "You were removed from the game.";

    function vs(ss) {
      var Ms;
      let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const as = null !== (Ms = Object.keys(Ps.b).find((Ms => Ps.b[Ms].code === ss))) && void 0 !== Ms ? Ms : null;
      if (null === as) return {
        code: ss,
        name: as,
        reason: null !== qs && void 0 !== qs ? qs : `${Ys}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: bs,
        canReconnect: vs = !1
      } = Ps.b[as], Fs = ss === Ps.b.outdatedVersion.code || ss === Ps.b.loadRecaptchaError.code;
      return {
        code: ss,
        name: as,
        reason: "" !== bs ? bs : null !== qs && void 0 !== qs ? qs : ss === Ps.b.gameOrPluginKick.code ? gs : `Code: ${ss}`,
        canReconnect: vs,
        automaticallyReconnect: ss === Ps.b.customGameUpdated.code || ss === Ps.b.duplicateLobbyNameError.code,
        requiresRefresh: Fs
      }
    }
  },
  42112: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const Ms = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Ps of ss.WM) {
          let ss = this.members.get(Ps.EM);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(Ps.EM, ss), Ms.added.push(Ps.EM)), null !== Ps.cM && (ss.name = Ps.cM), null !== Ps.SM || Ps.pM.length > 0) {
            const qs = null === Ps.SM ? {} : JSON.parse(Ps.SM);
            Object.assign(ss.settings, qs);
            for (const Ms of Ps.pM) delete ss.settings[Ms], qs[Ms] = void 0;
            Ms.settingChanges.push({
              playerId: Ps.EM,
              settings: qs
            })
          }
        }
        for (const Ps of ss.HM) {
          const ss = this.members.get(Ps);
          var qs;
          if (ss) this.members.delete(Ps), Ms.removed.push({
            playerId: Ps,
            name: null !== (qs = ss.name) && void 0 !== qs ? qs : void 0
          })
        }
        return Ms
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var Ms, qs;
        return null !== (Ms = null === (qs = this.members.get(ss)) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : void 0
      }
      getSettings(ss) {
        var Ms;
        return null === (Ms = this.members.get(ss)) || void 0 === Ms ? void 0 : Ms.settings
      }
      getSetting(ss, Ms) {
        var qs;
        return null === (qs = this.members.get(ss)) || void 0 === qs ? void 0 : qs.settings[Ms]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  42138: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      e: () => as
    });
    const Ps = ["description", "label"];

    function as(ss) {
      const Ms = ss.type;
      return {
        type: Ms,
        params: ss[Ms]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);