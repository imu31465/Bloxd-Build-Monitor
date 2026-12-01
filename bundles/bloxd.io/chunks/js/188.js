export const id = 188;
export const ids = [188];
export const modules = {
  41445: (rr, Lr, tr) => {
    function pr(rr) {
      return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  41378: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(33),
      sr = tr(2266);

    function Kr(rr) {
      let {
        taskId: Lr,
        progress: tr
      } = rr;
      const pr = sr.e.get("_tasks");
      null !== pr && void 0 !== pr && pr[Lr] && sr.e.apply({
        _tasks: {
          ...pr,
          [Lr]: {
            ...pr[Lr],
            progress: tr
          }
        }
      })
    }
    pr.l.subscribe("clientTaskProgress", (rr => {
      Kr(rr)
    }))
  },
  41314: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pt,
      f: () => Lt,
      j: () => tt
    });
    var pr = tr(2587),
      sr = tr(160),
      Kr = tr(192),
      Cr = tr(677),
      br = tr(50),
      kr = tr(2600),
      Sr = tr(2704),
      Rr = tr(2669),
      Nr = tr(1362);
    const yr = new WeakMap;
    class qr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          Nyr: !0
        };
        this.callbacks = Lr, this.options = tr, this.KKr = void 0, this.sessionId = void 0, this.yE = [], this.yyr = !1, this.oB = !1, this.qyr = void 0, this.pE = 0, this.Rkr = 0, this.Byr = (rr, Lr) => {
          if (this.oB) return;
          const tr = Number(rr);
          this.yyr ? this.ayr(tr, Lr) : this.yE.push({
            id: tr,
            payload: Lr
          })
        }, this.dispose = () => {
          this.oB || (this.oB = !0, yr.delete(this), this.yE.length = 0, this.qyr())
        }, this.KKr = rr, this.sessionId = rr.sessionId, yr.set(this, []), this.qyr = this.eyr()
      }
      Zyr(rr) {
        this.qyr(), this.KKr = rr, this.sessionId = rr.sessionId, this.pE = 0, this.Rkr = 0, this.qyr = this.eyr()
      }
      get mH() {
        return this.Rkr
      }
      eyr() {
        const rr = this.KKr.Ve("*", this.Byr);
        return this.options.Nyr && this.KKr.uH(this.dispose), rr
      }
      ayr(rr, Lr) {
        try {
          (0, Sr.nc)(rr) && (Lr = (0, Sr.c)(rr, Rr.BN.from(Lr)));
          const tr = yr.get(this)[rr];
          if ("function" !== typeof tr) {
            if (this.callbacks.vyr) return void this.callbacks.vyr(rr, Lr);
            throw new Error(`No onMessage handler registered for message id ${rr}`)
          }
          tr(Lr)
        } catch (tr) {
          this.callbacks.wyr(`Error in onMessage ${rr} with payload ${JSON.stringify(Lr)}`, tr)
        } finally {
          this.pE++
        }
      }
      xyr() {
        for (const {
            id: rr,
            payload: Lr
          }
          of this.yE) {
          if (this.oB) break;
          this.ayr(rr, Lr)
        }
        this.yE.length = 0
      }
      fn() {
        return this.oB
      }
      jyr() {
        if (this.yyr || this.oB) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          Ve: (rr, Lr) => {
            if (this.yyr || this.oB) throw new Error("Trying to call onMessage after registration finished");
            this.Ve(rr, Lr)
          },
          finishRegistration: () => {
            if (this.oB) throw new Error("Cannot finish message registration after disposal");
            this.yyr = !0, this.xyr()
          }
        }
      }
      Ve(rr, Lr) {
        var tr, pr;
        null === (tr = (pr = this.callbacks).gyr) || void 0 === tr || tr.call(pr);
        const sr = yr.get(this);
        for (; rr > sr.length;) sr[sr.length] = null;
        sr[rr] = Lr
      }
      send(rr, Lr) {
        this.cyr(), (0, Nr.A)(Lr) ? this.KKr.WE(rr, Lr) : this.KKr.send(rr, Lr)
      }
      cyr() {
        var rr, Lr;
        (this.Rkr++, 5 === Br++) && (!1 !== (null === (rr = (Lr = this.callbacks).gyr) || void 0 === rr ? void 0 : rr.call(Lr)) && (Br = 0))
      }
      ze() {
        this.dispose(), this.KKr.ze()
      }
      leave() {
        this.dispose(), this.KKr.leave()
      }
    }
    let Br = 0;
    var ar = tr(2608);
    class er extends qr {
      constructor(rr) {
        super(rr, {
          gyr: () => ((0, br.o)(!0) && (0, pr.DH)(), !br.n),
          wyr: (rr, Lr) => {
            var tr;
            null === (tr = (0, kr.g)()) || void 0 === tr || tr.Ia(rr, Lr)
          }
        }, {
          Nyr: !1
        }), (0, ar.f)(rr)
      }
      qE(rr, Lr) {
        return !!(0, ar.j)((0, ar.c)(), this.KKr, rr, Lr) && (this.cyr(), !0)
      }
      Zyr(rr) {
        this.fyr(), super.Zyr(rr), (0, ar.f)(rr)
      }
      ze() {
        super.ze(), this.fyr()
      }
      fyr() {
        this.KKr.Xw.gN.UW = void 0
      }
    }
    var Zr = tr(33),
      vr = tr(2266),
      wr = tr(1995),
      xr = tr(38686),
      jr = tr(41321),
      gr = tr(40266),
      cr = tr(40049),
      lr = tr(674),
      fr = tr(40666);

    function ur(rr, Lr, tr) {
      const pr = function(rr) {
          const Lr = new Int32Array(rr.length * fr.f);
          return rr.forEach(((rr, tr) => {
            const pr = tr * fr.f;
            if (4 === rr.length) {
              const [tr, sr, Kr, Cr] = rr;
              Lr.set([tr, sr, Kr, tr, sr, Kr, Cr], pr)
            } else {
              const [tr, sr, Kr, Cr, br, kr, Sr] = rr;
              Lr.set([tr, Kr, br, sr, Cr, kr, Sr], pr)
            }
          })), Lr
        }(tr),
        sr = (Lr, tr, pr, sr) => {
          rr.setBlockNoMulti(Lr, tr, pr, sr, !0)
        };
      rr.client.gameRecorder.isCapturing() ? (0, fr.lb)(pr, (0, fr.ib)(pr), sr) : rr.My.hN.uD(pr, {
        l_: sr,
        isHookId: Lr => rr.blockChangeHasHooks(Lr),
        watched: () => function(rr, Lr, tr) {
          const pr = [],
            sr = (rr, Lr, tr) => {
              pr.push(rr, Lr, tr)
            },
            Kr = new Set;
          for (let Cr = 0; Cr < tr.length; Cr += fr.f)
            for (let Lr = (0, lr.db)(tr[Cr]); Lr <= (0, lr.db)(tr[Cr + 3]); Lr++)
              for (let pr = (0, lr.db)(tr[Cr + 1]); pr <= (0, lr.db)(tr[Cr + 4]); pr++)
                for (let br = (0, lr.db)(tr[Cr + 2]); br <= (0, lr.db)(tr[Cr + 5]); br++) {
                  const tr = `${Lr}|${pr}|${br}`;
                  Kr.has(tr) || (Kr.add(tr), rr.blockDataOwner.forEachDataCell(Lr, pr, br, sr))
                }
          return Lr.forEachCell(sr), Int32Array.from(pr)
        }(rr, Lr, pr)
      }), rr.My.rpr()
    }

    function Hr(rr) {
      rr.msr = new Set, rr.Vsr = new Set, rr.Gsr = new Set, rr.zsr = new Set, rr.Qsr = [], rr.rKr = [], rr.S_ = new Set, rr.ur = [], rr.R_ = []
    }
    class Er {
      constructor(rr) {
        this.My = rr
      }
      register(rr) {
        const Lr = this.My,
          tr = (0, kr.d)();
        rr.Ve(Sr.Z, (rr => {
          Lr.hN.msr.add(rr), Lr.hN.Vsr.delete(rr)
        })), rr.Ve(Sr.db, (rr => {
          Lr.hN.Vsr.add(rr), Lr.hN.msr.delete(rr)
        })), rr.Ve(Sr.ee, (rr => {
          Lr.hN.Vsr.delete(rr), Lr.hN.msr.delete(rr)
        })), rr.Ve(Sr.cb, (rr => {
          Lr.hN.Gsr.add(rr), Lr.hN.zsr.delete(rr)
        })), rr.Ve(Sr.jb, (rr => {
          Lr.hN.zsr.add(rr), Lr.hN.Gsr.delete(rr)
        })), rr.Ve(Sr.he, (rr => {
          Lr.hN.zsr.delete(rr), Lr.hN.Gsr.delete(rr)
        })), rr.Ve(Sr.bb, (rr => {
          (0, Nr.eb)(rr, Lr.hN.rKr), (0, Nr.eb)(rr, Lr.hN.Qsr), Lr.hN.Qsr.push(rr)
        })), rr.Ve(Sr.hb, (rr => {
          (0, Nr.eb)(rr, Lr.hN.Qsr), (0, Nr.eb)(rr, Lr.hN.rKr), Lr.hN.rKr.push(rr)
        })), rr.Ve(Sr.ge, (rr => {
          (0, Nr.eb)(rr, Lr.hN.Qsr), (0, Nr.eb)(rr, Lr.hN.rKr)
        })), rr.Ve(Sr.Nf, (rr => {
          let {
            Ir: tr,
            Xr: pr
          } = rr;
          pr ? Lr.hN.S_.delete(tr) : Lr.hN.S_.add(tr)
        })), rr.Ve(Sr.Kf, (rr => {
          let {
            ur: pr,
            Hr: sr
          } = rr;
          tr.updateWalkThroughRect(Lr.EX, pr, sr)
        })), (0, pr.onGameResetOnce)((() => {
          Hr(Lr.hN)
        })), rr.Ve(Sr.kc, (rr => {
          gr.b.applyServerUpdate(rr)
        })), rr.Ve(Sr.nb, (rr => {
          tr.applyServerBlocks((() => {
            ! function(rr, Lr) {
              for (const {
                  Dt: tr,
                  Tt: pr
                }
                of Lr) {
                const Lr = cr.e[pr];
                if (Lr) {
                  const {
                    compX: pr,
                    compY: sr,
                    compZ: Kr,
                    mainMultiblock: Cr
                  } = Lr;
                  rr.rZ(tr[0] - pr, tr[1] - sr, tr[2] - Kr, Cr)
                }
              }
              for (const {
                  Dt: tr,
                  Tt: pr,
                  Jt: sr
                }
                of Lr) rr.setBlockNoMulti(tr[0], tr[1], tr[2], pr, !0), rr.blockDataOwner.setBlockData(tr[0], tr[1], tr[2], null === sr ? void 0 : JSON.parse(sr)), rr.blockAdded(tr[0], tr[1], tr[2], pr)
            }(tr, rr)
          })), Zr.l.qN("changeBlockFail", rr), Zr.l.qN("blockChangeRefused"), tr.client.triggerGameCallback("onChangeBlockFail", rr), Zr.l.qN("EditBoard", {
            pos: null
          }), Zr.l.qN("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const sr = rr => {
          tr.applyServerBlocks((() => {
            ur(tr, gr.b, rr)
          }))
        };
        rr.Ve(Sr.Jb, sr), rr.Ve(Sr.Zb, sr), rr.Ve(Sr.Df, (rr => {
          let {
            ys: Lr,
            qs: pr
          } = rr;
          if (tr.K8(Lr[0], Lr[1], Lr[2])) {
            const rr = (0, kr.d)().Xx(Lr[0], Lr[1], Lr[2]);
            (0, kr.d)().updateMailboxContents(Lr[0], Lr[1], Lr[2], rr, pr)
          }
        })), rr.Ve(Sr.Be, (rr => {
          let {
            pos: Lr,
            data: pr
          } = rr;
          tr.blockDataOwner.setBlockData(Lr[0], Lr[1], Lr[2], pr), tr.blockAdded(Lr[0], Lr[1], Lr[2], tr.Xx(Lr[0], Lr[1], Lr[2]))
        }))
      }
    }
    var Yr = tr(39349),
      Fr = tr(38581),
      ir = tr(40298),
      nr = tr(40161),
      Dr = tr(40317);
    class Tr {
      constructor(rr, Lr) {
        this.My = rr, this.setUpQueuedEntity = Lr
      }
      register(rr) {
        const Lr = this.My,
          tr = (0, kr.d)();
        rr.Ve(Sr.X, (rr => {
          let {
            rr: Lr,
            Lr: tr
          } = rr;
          this.setUpQueuedEntity(Lr), Lr = (0, Fr.d)(Lr), (0, kr.d)().client.gameRecorder.recordBulletShot(Lr, tr), Zr.l.qN(`bulletShot|${Lr}`, {
            bulletDirections: tr
          })
        })), rr.Ve(Sr.lc, (rr => {
          let {
            CL: Lr,
            bL: tr
          } = rr;
          Zr.l.qN("damagedByOtherPlayer", {
            CL: Lr,
            direction: tr
          }, !0)
        })), rr.Ve(Sr.Ad, (rr => {
          Zr.l.qN("playerKilled", rr, !0), (0, Fr.i)(rr.killerEId) && !(0, Fr.i)(rr.deadEId) && Zr.l.qN("sessionReplayPlayerKill", {
            killstreak: rr.killstreak
          }), (0, kr.d)().client.gameRecorder.recordPlayerKilled(rr.deadEId, rr.killerEId, rr.withItem, rr.killstreak)
        })), rr.Ve(Sr.Pb, (rr => {
          Zr.l.qN("customKillfeed", rr, !0), (0, kr.d)().client.gameRecorder.recordCustomKillfeed(rr.killer, rr.victim, rr.withItem)
        })), rr.Ve(Sr.Kd, (rr => {
          let {
            er: tr,
            Zr: pr
          } = rr;
          this.setUpQueuedEntity(tr);
          const sr = Lr.vY.csr(tr);
          null !== sr && void 0 !== sr && sr.isGun() && sr.reload(Date.now(), pr)
        })), rr.Ve(Sr.ye, (rr => {
          let {
            LL: tr,
            tL: pr
          } = rr;
          const sr = pr ? (0, Dr.g)(Lr, pr) : void 0;
          Zr.l.qN("sendHitmarker", {
            LL: tr,
            screenPos: sr
          }, !0)
        })), rr.Ve(Sr.Lc, (rr => {
          let {
            Ts: pr,
            Ws: sr,
            os: Kr,
            Os: Cr,
            ds: br,
            Is: kr,
            Xs: Sr
          } = rr;
          this.setUpQueuedEntity(pr), pr = (0, Fr.d)(pr);
          const Rr = Lr.vY.esr(pr);
          if (Rr && (Rr.lastHurtTime = performance.now()), (0, ir.playRigHurt)(Lr, pr, kr), Zr.l.qN("lifeformHurt", {
              eId: pr,
              Xs: Sr
            }), sr) {
            const rr = (0, Dr.g)(Lr, sr.tL);
            Zr.l.qN("yourAttackHit", {
              LL: Cr,
              screenPos: rr,
              hitSelf: pr === Lr.EX
            })
          }
          pr === Lr.EX && (tr.shakePlayerCamera(pr, br / 40, 200), Zr.l.qN("closeShopOnDamaged", null), Zr.l.qN("damagedByOtherPlayer", {
            CL: null,
            direction: kr,
            ds: br
          }, !0));
          const Nr = Lr.vY.ZH(pr);
          if (Nr && (Kr || Cr)) {
            const rr = [Nr[0], Nr[1] + 1, Nr[2]];
            Kr && (0, nr.l)(Lr, nr.v, rr, 15), Cr && (0, nr.l)(Lr, nr.o, rr, 10)
          }
        })), rr.Ve(Sr.Kc, (rr => {
          let {
            Ot: tr,
            dt: pr,
            Xt: sr
          } = rr;
          (0, Yr.b)(Lr).setHealthFrac((0, Fr.d)(tr), sr), Zr.l.qN("lifeformHealthChanged", {
            eId: (0, Fr.d)(tr),
            dt: pr,
            Xt: sr
          })
        })), rr.Ve(Sr.T, (rr => {
          let {
            pL: tr,
            sL: pr
          } = rr;
          (0, kr.d)().playerAttacked(Lr.EX, tr, pr)
        })), rr.Ve(Sr.tb, (() => {
          const rr = Lr.vY.csr(Lr.EX);
          null !== rr && void 0 !== rr && rr.isChargeable() && rr.finishCharging(!1, Date.now())
        })), rr.Ve(Sr.Wb, (rr => {
          let {
            Rr: Lr,
            Nr: tr,
            yr: pr,
            qr: sr,
            Br: Kr,
            ar: Cr
          } = rr;
          Lr = (0, Fr.d)(Lr), (0, kr.d)().client.updateEffect(Lr, tr, {
            displayName: pr,
            icon: sr,
            duration: Kr,
            level: Cr
          })
        })), rr.Ve(Sr.Od, (rr => {
          let {
            Rr: Lr,
            Nr: tr
          } = rr;
          Lr = (0, Fr.d)(Lr), (0, kr.d)().client.removeEffect(Lr, tr)
        })), rr.Ve(Sr.vf, (rr => {
          Zr.l.qN("ttbEffectMultiplier", rr)
        }))
      }
    }
    var Jr = tr(41347),
      Wr = tr(39341),
      Pr = tr(3175),
      or = tr(40324),
      Or = tr(38562),
      Ar = tr(38565),
      dr = tr(39256),
      Ir = tr(39376),
      Xr = tr(40333),
      Mr = tr(41350);
    class hr {
      constructor(rr, Lr) {
        this.My = rr, this.setUpQueuedEntity = Lr
      }
      register(rr) {
        const Lr = this.My,
          tr = (0, kr.d)();
        rr.Ve(Sr.Zc, (rr => {
          let {
            eId: tr,
            settings: pr
          } = rr;
          (0, Ir.d)(tr);
          for (const Lr in pr)(0, Ir.b)(tr, Lr, pr[Lr]);
          if ("canSee" in pr && Lr.vY.qpr(tr, "hidingMeshManager")) {
            const rr = Lr.vY.getState(tr, "hidingMeshManager");
            rr.canSee = (0, Xr.e)("canSee", pr.canSee), rr._forceUpdate = !0
          }
        })), rr.Ve(Sr.J, (rr => {
          let {
            VK: tr,
            zK: pr,
            animationScript: sr,
            UK: Kr,
            rC: Cr,
            tC: br,
            pC: Sr
          } = rr;
          tr = (0, Fr.d)(tr);
          const Rr = null === sr && null !== br ? (0, Jr.f)(br, Sr) : sr;
          (0, kr.d)().client.gameRecorder.recordAnimateEntity(tr, pr, Rr, Kr, Cr), (0, Yr.b)(Lr).animations.animateEntity(tr, pr, sr, Kr, Cr, br, Sr), null !== sr || tr === Lr.EX && pr === Wr.f.Emote && (0, kr.d)().client.cameraController.endTemporaryThirdPerson()
        })), rr.Ve(Sr.ve, (rr => {
          (0, Mr.c)(rr)
        })), rr.Ve(Sr.yd, (rr => {
          for (const Lr of rr)(0, or.x)(Lr);
          Zr.l.qN("playerCosmeticsUpdated", rr, !0)
        })), rr.Ve(Sr.P, (rr => {
          for (const tr of rr)(0, dr.d)(Lr, tr)
        })), rr.Ve(Sr.bd, (rr => {
          (0, nr.n)(Lr, (0, Nr.o)(rr))
        })), rr.Ve(Sr.dd, (rr => {
          Pr.e[rr.RK] ? (0, nr.n)(Lr, {
            ...Pr.e[rr.RK],
            pos1: rr.pos1,
            pos2: rr.pos2
          }) : console.error(`Unknown preset id: ${rr.RK}`)
        })), rr.Ve(Sr.ud, (rr => {
          var Lr, tr;
          let {
            YK: pr,
            FK: sr,
            iK: Kr,
            nK: Cr
          } = rr, {
            TK: br,
            JK: Sr
          } = null !== Cr && void 0 !== Cr ? Cr : {};
          const {
            DK: Rr
          } = null !== Cr && void 0 !== Cr ? Cr : {};
          br = null !== (Lr = br) && void 0 !== Lr ? Lr : void 0, Sr = null !== (tr = Sr) && void 0 !== tr ? tr : void 0, "string" === typeof Rr && this.setUpQueuedEntity(Rr), (0, kr.d)().client.gameRecorder.recordPlaySound(pr, sr, Kr, Cr), Or.c.play((0, Ar.e)(pr), sr, Rr, br, Sr).rate(Kr)
        })), rr.Ve(Sr.Ef, (rr => {
          for (const Lr in rr) {
            const pr = rr[Lr];
            for (const rr in pr) tr.client.meshCreator.handleParticleSystemUpdate(Lr, rr, pr[rr])
          }
        }))
      }
    }
    var mr = tr(40027),
      Gr = tr(39987);
    class Qr {
      constructor(rr) {
        this.My = rr
      }
      register(rr) {
        const Lr = this.My,
          tr = (0, kr.d)();

        function pr() {
          return Lr.vY.psr(Lr.EX)
        }
        rr.Ve(Sr.vc, (rr => {
          let {
            Ms: tr,
            hs: pr,
            Gs: sr,
            Qs: Kr,
            Vs: Cr,
            zs: br,
            Us: kr,
            rK: Sr,
            LK: Rr
          } = rr;
          if (!Lr.vY.qpr(tr, "itemState")) return void(0, mr.m)(Lr, tr, [Cr, br, kr], pr, {
            amount: sr,
            attributes: JSON.parse(Kr),
            rK: Sr,
            size: Rr
          });
          const Nr = Lr.vY.getState(tr, "itemState");
          Nr.amount = sr, Nr.rK = Sr, Nr.creationTime = Date.now(), (0, Gr.setServerPosition)(Lr.vY.getState(tr, "smoothToServerPos"), Cr, br, kr)
        })), rr.Ve(Sr.kb, (rr => {
          (0, Yr.b)(Lr).setCantPickUp(rr, !0), Lr.vY.qpr(rr, "itemState") && (Lr.vY.getState(rr, "itemState").rK = !0)
        })), rr.Ve(Sr.de, (rr => {
          (0, Yr.b)(Lr).setCantPickUp(rr, !1), Lr.vY.qpr(rr, "itemState") && (Lr.vY.getState(rr, "itemState").rK = !1)
        })), rr.Ve(Sr.pd, (rr => {
          let {
            pickUpItems: Lr,
            pickUpAckSeq: tr
          } = rr;
          for (const {
              name: sr,
              amount: Kr,
              attributes: Cr
            }
            of Lr) pr().pickUpItem({
            name: sr,
            amount: Kr,
            typeObj: mr.x[sr],
            attributes: Cr
          });
          (0, kr.d)().client.inventoryPrediction.serverChangeApplied(tr)
        })), rr.Ve(Sr.Se, (rr => {
          let {
            index: tr,
            name: pr,
            amount: sr,
            attributes: Kr,
            setSlotAckSeq: Cr
          } = rr;
          const br = Lr.vY.ssr(Lr.EX);
          (tr < br.playerInventory.numSlots || br.Ct || br.inCreative) && br.setItemSlot(tr, pr, sr, Kr), (0, kr.d)().client.inventoryPrediction.serverChangeApplied(Cr)
        })), rr.Ve(Sr.uc, (rr => {
          (0, kr.d)().client.inventoryPrediction.acknowledge(rr)
        })), rr.Ve(Sr.F, (rr => {
          let {
            Mt: Lr,
            ht: tr,
            Gt: pr,
            Qt: sr
          } = rr;
          (0, kr.d)().client.itemDropPrediction.onActionItemDrops(Lr, tr, pr, sr)
        })), rr.Ve(Sr.Gb, (rr => {
          pr().clearInventory(), (0, kr.d)().client.inventoryPrediction.serverChangeApplied(rr)
        })), rr.Ve(Sr.We, (rr => {
          Zr.l.qN("setSelectedInventorySlotI", rr, !0)
        })), rr.Ve(Sr.Ab, (rr => {
          let {
            zp: tr,
            Up: pr,
            rs: sr,
            Ls: Kr,
            ps: Cr,
            ss: br,
            Ks: Sr,
            Cs: Rr
          } = rr;
          const Nr = Lr.vY.ssr(Lr.EX);
          if (br) {
            const {
              Kt: rr,
              Nt: Lr
            } = Rr;
            return (0, kr.d)().client.inventoryPrediction.xtr(Lr, (() => {
              Nr.chestRefreshed(pr, sr, Kr, Sr, rr)
            })) && Zr.l.qN("chestToggleFromServer", !1, !0), void Zr.l.qN("chestRefreshedFromServer")
          }(tr || Nr.Ct) && (tr ? (Nr.chestOpened(pr, sr, Kr, Cr, Sr), null !== Cr && (0, kr.d)().client.ironChestPasskeyCache.onChestOpened(Kr, Cr)) : Nr.chestClosed(), Zr.l.qN("chestToggleFromServer", tr, !0))
        })), rr.Ve(Sr.Sb, (rr => {
          let {
            craftingRecipeItemName: pr,
            recipesForItem: sr
          } = rr;
          pr ? tr.craftingManager.editRecipesForPlayer(Lr.EX, pr, sr) : tr.craftingManager.resetAllPlayerRecipes(Lr.EX), Zr.l.qN("craftingRecipesEdited", {
            itemName: pr,
            recipesForItem: sr
          })
        })), rr.Ve(Sr.Ud, (rr => {
          let {
            tr: Lr,
            pr: tr,
            sr: sr
          } = rr;
          pr().removeItemName(Lr, tr), (0, kr.d)().client.inventoryPrediction.serverChangeApplied(sr)
        })), rr.Ve(Sr.Rd, (rr => {
          let {
            EK: pr
          } = rr;
          tr.craftingManager.removeRecipes(Lr.EX, pr), Zr.l.qN("craftingRecipesEdited", {
            itemName: pr,
            recipesForItem: []
          })
        }))
      }
    }
    var Vr = tr(7733),
      zr = tr(39842),
      Ur = tr(397),
      rL = tr.n(Ur),
      LL = tr(5653),
      tL = tr(39914),
      pL = tr(40496),
      sL = tr(39838);
    class KL {
      constructor(rr, Lr) {
        this.My = rr, this.setUpQueuedEntity = Lr
      }
      register(rr) {
        const Lr = this.My,
          tr = (0, kr.d)();
        rr.Ve(Sr.rf, (rr => {
          let {
            Vr: tr,
            zr: sr,
            Ur: Kr,
            rL: Cr
          } = rr;
          const br = [sr, Kr, Cr];
          Lr.vY.setPosition(Lr.EX, br), (0, pr.sendColyMessage)(Sr.ch, {
            fb: tr,
            ub: LL.g
          }), Zr.l.qN("localPlayerTeleported", {
            pos: br,
            isCorrection: !1
          })
        })), rr.Ve(Sr.jd, (rr => {
          let {
            hK: Lr,
            mK: tr,
            GK: pr,
            QK: sr
          } = rr;
          this.setUpQueuedEntity(Lr);
          const Kr = [tr, pr, sr];
          Zr.l.qN(`otherPlayerTeleported|${Lr}`, {
            pos: Kr
          })
        })), rr.Ve(Sr.Dd, (rr => {
          let {
            Bs: tr,
            es: sr,
            Zs: Kr,
            vs: Cr,
            ws: br,
            xs: kr,
            gs: Rr,
            ls: Nr,
            cs: yr,
            Ys: qr
          } = rr;
          const Br = [sr, Kr, Cr];
          Lr.vY.setPosition(Lr.EX, Br);
          const ar = Lr.vY.Fpr(Lr.EX),
            er = Lr.vY.y_(Lr.EX);
          rL().set(er.PU, 0, 0, 0), rL().set(er.hU, 0, 0, 0), rL().set(er.De, br, kr, Rr), er.R7(), ar._flying = null !== qr, qr ? (ar.flyAccel.Fs = qr.Fs, ar.flyAccel.Ds = qr.Ds) : ar.flyAccel.reset(), Nr && ar.movementType === Vr.j.GLIDING && (ar.Hs = Nr.Hs, rL().copy(ar.Es, Nr.Es)), (0, pr.sendColyMessage)(Sr.ch, {
            fb: tr,
            ub: LL.g
          }), Zr.l.qN("localPlayerTeleported", {
            pos: Br,
            isCorrection: !0
          })
        })), rr.Ve(Sr.Ze, (rr => {
          let {
            vehicleEId: Lr,
            overrides: tr
          } = rr;
          (0, kr.d)().applyRiddenVehicleSettingOverrides(Lr, tr)
        })), rr.Ve(Sr.Gf, (rr => {
          let {
            Kr: tr,
            Cr: pr,
            br: sr
          } = rr;
          const Kr = Lr.vY.Fpr(Lr.EX).physicsState.type === Vr.k.SLEEPING && tr === Vr.k.DEFAULT;
          (0, kr.d)().updatePositionAndPhysics(Lr.EX, {
            type: tr,
            tier: pr
          }, !0, sr), Kr && (0, kr.d)().updateHeldVehicleStatus()
        })), rr.Ve(Sr.rb, (rr => {
          let {
            kL: tr,
            RL: pr
          } = rr;
          Lr.vY.Lsr(Lr.EX).setPose(tr, pr)
        })), rr.Ve(Sr.De, (rr => {
          const {
            vN: tr,
            Tsr: pr
          } = (0, zr.c)([rr[0], rr[1], rr[2]]);
          sL.d.setLookDirection(Lr, tr, pr), (0, tL.v)(tr, pr);
          const sr = Lr.vY.Lsr(Lr.EX);
          sr && (sr.heading = tr)
        })), rr.Ve(Sr.He, (rr => {
          tr.client.cameraController.setCameraZoom(rr)
        })), rr.Ve(Sr.ff, (rr => {
          let {
            kr: pr,
            Sr: sr
          } = rr;
          tr.shakePlayerCamera(Lr.EX, pr, sr)
        })), rr.Ve(Sr.Cc, (rr => {
          Lr.vY.Lsr(Lr.EX).jumpMultiplier.setMultiplierType("jumpEffectAmount", rr)
        })), (0, pr.onGameResetOnce)((() => {
          Lr.vY.Lsr(Lr.EX).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), rr.Ve(Sr.N, (rr => {
          Lr.vY.y_(Lr.EX).applyImpulse(rr)
        })), rr.Ve(Sr.bf, (rr => {
          const tr = Lr.vY.y_(Lr.EX);
          rL().set(tr.PU, 0, 0, 0), rL().set(tr.hU, 0, 0, 0), rL().copy(tr.De, rr), tr.R7()
        })), (0, pr.onGameResetOnce)((() => {
          (0, pL.setFloatingYValue)(Lr.vY.getState(Lr.EX, "physics"), Lr.vY.A4(Lr.EX), null)
        })), rr.Ve(Sr.Xb, (rr => {
          let {
            Yt: tr,
            Ft: pr,
            nt: sr
          } = rr;
          const Kr = (0, Fr.d)(tr);
          if (Kr === Lr.EX) {
            const rr = Lr.vY.A4(Lr.EX).position;
            sr ??= Math.floor(rr[1]) - 1, (0, pL.setFloatingYValue)(Lr.vY.getState(Lr.EX, "physics"), Lr.vY.A4(Lr.EX), pr ? sr : null)
          }(0, Yr.b)(Lr).setFloating(Kr, pr, sr);
          const Cr = Lr.vY.getState(Kr, "floating");
          Cr && (Cr.isFloating = pr, Cr.nt = pr ? sr : null)
        }))
      }
    }

    function CL(rr, Lr, tr, pr, sr) {
      let Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!rr.vY.tsr(rr.EX)) return console.log("Got resync inven but don't have inven component"), void Lr.acknowledge(pr);
      Kr && console.error("Had to sync inven"), Lr.xtr(pr, sr) && tr.qN("chestToggleFromServer", !1, !0), tr.qN("syncedInvenFromServer")
    }
    var bL = tr(41363),
      kL = tr(10351),
      SL = tr(41367),
      RL = tr(2270);
    var NL = tr(5632);

    function yL(rr) {
      const Lr = rr.hN;
      let tr = 0,
        sr = -1,
        Cr = -1 / 0,
        br = null,
        kr = !0;
      const Rr = () => {
        if (++tr % 10 !== 0) return;
        const Rr = (0, pr.getLastReceivedPacketId)();
        if (Rr <= sr) return;
        const [Nr, yr, qr] = rr.vY.ZH(rr.EX), Br = ! function(rr) {
          var Lr;
          let tr = null === (Lr = rr.vY.osr(rr.EX)) || void 0 === Lr ? void 0 : Lr.nB;
          if (void 0 === tr) return !1;
          const pr = new Set;
          for (; void 0 !== tr && !pr.has(tr);) {
            var sr;
            pr.add(tr);
            const Lr = rr.vY.getState(tr, "smoothToServerPos"),
              Kr = Array.isArray(Lr) ? null : null === Lr || void 0 === Lr ? void 0 : Lr.serverPosition;
            if (Kr) {
              const Lr = rr.vY.ZH(tr);
              if (Math.abs(Lr[0] - Kr[0]) > 10 || Math.abs(Lr[1] - Kr[1]) > 10 || Math.abs(Lr[2] - Kr[2]) > 10) return !0
            }
            tr = null === (sr = rr.vY.osr(tr)) || void 0 === sr ? void 0 : sr.nB
          }
          return !1
        }(rr) && function(rr, Lr, tr, pr) {
          const sr = Kr.i.EN;
          for (let Kr = 0; Kr < rr.length; Kr++) {
            const Cr = rr[Kr];
            if (!(0, NL.f)(Lr, tr, pr, Cr[0] * sr, Cr[1] * sr, Cr[2] * sr)) return !1
          }
          return !0
        }(Lr.je.wN, Nr, yr, qr), ar = null === br || Math.abs(Nr - br[0]) > 8 || Math.abs(yr - br[1]) > 8 || Math.abs(qr - br[2]) > 8, er = !kr || ar || performance.now() - Cr >= 1e4;
        kr = Br, Br && er && (sr = Rr, Cr = performance.now(), br = [Nr, yr, qr], (0, pr.sendColyMessage)(Sr.Lg, {
          VR: Rr
        }))
      };
      return rr.on("ON", Rr), () => {
        rr.off("ON", Rr)
      }
    }
    var qL = tr(41373),
      BL = tr(1735),
      aL = tr(4133),
      eL = tr(2103),
      ZL = tr(4314),
      vL = tr(6062);
    class wL {
      constructor(rr, Lr, tr) {
        this.My = rr, this.gameNameWithVariation = Lr, this.connectionResume = tr, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        vL.b.reset(), (0, bL.b)()
      }
      startChunkReports() {
        const rr = function(rr) {
            let Lr = null,
              tr = -1 / 0,
              sr = null;
            const Kr = () => {
                sr = null;
                const Kr = Math.ceil(rr.GJ[0]),
                  Cr = Math.ceil(rr.GJ[1]);
                Lr && Lr[0] === Kr && Lr[1] === Cr || (Lr = [Kr, Cr], tr = performance.now(), (0, pr.sendColyMessage)(Sr.Ig, {
                  XR: Kr,
                  MR: Cr
                }))
              },
              Cr = () => {
                null === sr && (sr = setTimeout(Kr, Math.max(0, tr + 250 - performance.now())))
              };
            return Kr(), rr.on("addRemoveDistanceChanged", Cr), () => {
              rr.off("addRemoveDistanceChanged", Cr), null !== sr && (clearTimeout(sr), sr = null)
            }
          }(this.My.hN),
          Lr = yL(this.My);
        this.stopChunkReports = () => {
          rr(), Lr()
        }
      }
      restartChunkStreaming() {
        (0, tL.l)(this.My, (0, kr.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - qL.b)), this.startChunkReports()
      }
      register(rr) {
        const Lr = this.My,
          tr = (0, kr.d)();
        rr.Ve(Sr.Wc, (rr => {
          vr.e.applyNewClientOptions(rr)
        })), rr.Ve(Sr.qd, (rr => {
          aL.d.onReceiveColyseusPing(rr)
        })), rr.Ve(Sr.Ke, (rr => {
          let {
            key: Lr,
            value: tr
          } = rr;
          (0, wr.setCookie)(this.gameNameWithVariation, Lr, tr)
        })), rr.Ve(Sr.Pe, (rr => {
          Zr.l.qN("setDiscordReportKey", rr)
        })), (0, pr.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), rr.Ve(Sr.pc, (sr => {
          const {
            wt: Kr,
            xt: Cr
          } = sr;
          if ((0, pr.setAdjustment)(Cr), this.connectionResume.onInitialInfo(sr.jt, sr.gt), pr.offlineInputReplay.UH(sr.ct), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Kr);
            try {
              null === sr.lt && (0, kr.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), Hr(Lr.hN), vr.e.apply({
                shopInfo: null,
                _shopVersion: RL.d
              });
              const tr = Lr.vY.ssr(Lr.EX);
              tr.Ct && (tr.chestClosed(), Zr.l.qN("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), Zr.l.qN("initInfoReceived", rr)
            } finally {
              const rr = null === sr.lt ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = rr, this.connectionResume.onResumeInitialInfo(sr.lt, (() => {
                rr.endSeq = (0, kr.d)().client.inventoryPrediction.lastActionSeq
              })), null === rr && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Kr), Zr.l.qN("sessionReplayJoinTicket", sr.Et), eL.d.markAdmitted(), (0, tL.m)(Lr), Zr.l.qN("loadingScreenState", "loadingPage:loadingWorld"), Lr.BX = Kr, Lr.vY.qpr(Lr.EX, Lr.vY.names.entityName) && Lr.vY.rG(Lr.EX, Lr.vY.names.entityName), (0, kr.d)().setEntityName(Lr.BX, (0, kr.d)().getRawEntityName(Lr.EX)), Lr.Ue[Lr.BX] = {}, Lr.vY.Qm(Lr.EX, Lr.vY.names.entityName), Zr.l.qN("initInfoReceived", rr), this.startChunkReports(), tr.client.onServerConnectionFinalised()
        })), rr.Ve(Sr.te, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const rr = this.replayResume;
            if (this.replayResume = null, !rr) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: tr
            } = (0, kr.d)().client, {
              sync: sr
            } = rr, Kr = new Set(pr.offlineInputReplay.takeDroppedActions());
            if (sr) {
              var Cr;
              const pr = null !== (Cr = rr.endSeq) && void 0 !== Cr ? Cr : tr.lastActionSeq;
              tr.forget((rr => rr > sr.Nt && rr <= pr || Kr.has(rr))), CL(Lr, tr, Zr.l, sr.Nt, sr.load)
            } else tr.dropPending(), tr.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), rr.Ve(Sr.kf, (rr => {
          let {
            st: tr,
            Rt: pr,
            Nt: sr
          } = rr;
          const {
            inventoryPrediction: Kr
          } = (0, kr.d)().client, Cr = () => {
            Lr.vY.ssr(Lr.EX).loadFromString(tr)
          };
          this.replayResume && (this.replayResume.sync = {
            Nt: sr,
            load: Cr
          }), CL(Lr, Kr, Zr.l, sr, Cr, pr)
        })), rr.Ve(Sr.Jd, (rr => {
          let {
            type: Lr,
            location1: tr,
            location2: pr,
            location3: sr,
            score: Kr
          } = rr;
          (0, ZL.logProgressionEvent)({
            type: Lr,
            location1: tr,
            location2: pr,
            location3: sr,
            score: Kr
          })
        })), rr.Ve(Sr.se, (rr => {
          let {
            type: Lr,
            resourceType: tr,
            amount: pr,
            category: sr,
            itemName: Kr
          } = rr;
          (0, ZL.logResourceEvent)({
            type: Lr,
            resourceType: tr,
            amount: pr,
            category: sr,
            itemName: Kr
          })
        })), rr.Ve(Sr.Jc, (rr => {
          let {
            leaveEventType: Lr,
            category: tr,
            subCategory: pr,
            value: sr
          } = rr;
          (0, ZL.updateLeaveValue)({
            leaveEventType: Lr,
            category: tr,
            subCategory: pr,
            value: sr
          })
        })), rr.Ve(Sr.Mb, (rr => {
          let {
            cat1: Lr,
            cat2: tr,
            cat3: pr,
            value: sr
          } = rr;
          (0, ZL.logCustomAnalyticsEvent)({
            cat1: Lr,
            cat2: tr,
            cat3: pr,
            value: sr
          })
        })), rr.Ve(Sr.Dc, (rr => {
          (0, kr.d)().client.leaveGameUnwanted({
            reason: (0, kL.c)(rr),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, BL.navigatePreserveSearch)("/")
        })), rr.Ve(Sr.ze, (rr => {
          Zr.l.qN("serverUpdating", Date.now() + rr, !0)
        })), rr.Ve(Sr.Sc, SL.e), rr.Ve(Sr.Nc, (rr => {
          console.error(`[logErrorToConsole]: ${rr}`)
        }))
      }
    }
    var xL = tr(41378),
      jL = tr(41386),
      gL = tr(1190),
      cL = tr(38997),
      lL = tr(3638),
      fL = tr(5225);
    class uL {
      constructor(rr, Lr) {
        this.My = rr, this.clientApi = Lr
      }
      register(rr) {
        const Lr = this.My,
          tr = (0, kr.d)();
        rr.Ve(Sr.wb, (rr => {
          let {
            chatMsgId: Lr,
            worldCodeLineId: tr,
            content: pr,
            chatterEId: sr,
            chatterObjectsToReplay: Kr
          } = rr;
          Zr.l.qN("chat", {
            serverChatMsgId: Lr,
            worldCodeLineId: tr,
            content: pr,
            chatterEId: sr,
            chatterObjectsToReplay: Kr
          }, !0)
        })), rr.Ve(Sr.ub, (rr => {
          let {
            chatMsgId: Lr
          } = rr;
          Zr.l.qN("chatRemoved", Lr, !0)
        })), rr.Ve(Sr.uf, (rr => {
          Zr.l.qN("TopRightHelper", rr, !0)
        })), rr.Ve(Sr.nf, (rr => {
          (0, xL.c)(rr)
        })), rr.Ve(Sr.Fc, (rr => {
          let {
            category: Lr,
            timeframe: tr,
            data: pr
          } = rr;
          Zr.l.qN("leaderboardResponse", {
            category: Lr,
            timeframe: tr,
            data: pr
          })
        })), rr.Ve(Sr.jf, (() => {
          Zr.l.qN("showShopTutorial", null, !0)
        })), rr.Ve(Sr.Gd, (rr => {
          Zr.l.qN("progressBarUpdate", rr, !0)
        })), rr.Ve(Sr.sc, (rr => {
          Zr.l.qN("middleScreenBarInitiate", {
            duration: rr.Wt,
            Pt: rr.Pt,
            horizBarRemOffset: rr.ot
          }, !0)
        })), rr.Ve(Sr.Yd, (() => {
          Zr.l.qN("middleScreenBarRemove", !0)
        })), rr.Ve(Sr.Le, (rr => {
          let {
            id: Lr,
            position: tr,
            style: pr,
            NK: sr,
            qK: Kr
          } = rr;
          Zr.l.qN("setDirectionArrow", {
            id: Lr,
            position: tr,
            style: pr,
            text: (0, Sr.t)(sr),
            qK: Kr
          }, !0)
        })), rr.Ve(Sr.Fb, (rr => {
          let {
            id: Lr
          } = rr;
          Zr.l.qN("clearDirectionArrow", {
            id: Lr
          }, !0)
        })), rr.Ve(Sr.Kb, (rr => {
          (0, fL.onCosmeticPackGranted)(rr)
        })), rr.Ve(Sr.gd, (rr => {
          let {
            id: Lr,
            xp: tr
          } = rr;
          const {
            type: sr,
            params: Kr
          } = (0, jL.g)(tr), Cr = {
            ...Kr
          };
          for (const pr of jL.e) pr in Cr && Cr[pr] && (Cr[pr] = (0, Sr.t)(Cr[pr]));
          vL.b.queueQTE(Lr, sr, Cr).getResult().then((rr => {
            "boolean" === typeof rr && (0, pr.sendColyMessage)(Sr.Qi, {
              qteId: Lr,
              qteResponse: rr
            })
          }))
        })), rr.Ve(Sr._d, (rr => {
          vL.b.cancelQTE(rr)
        })), (0, pr.onGameResetOnce)((() => {
          vL.b.reset()
        })), rr.Ve(Sr.hd, (rr => {
          let {
            id: Lr,
            clientParameters: tr
          } = rr;
          (0, bL.d)(Lr, tr)
        })), rr.Ve(Sr.be, (rr => {
          (0, bL.e)(rr)
        })), rr.Ve(Sr.zf, (rr => {
          let {
            text: Lr,
            id: tr,
            destructive: sr
          } = rr;
          (0, bL.f)(tr, Lr, sr, (rr => {
            (0, pr.sendColyMessage)(Sr.dk, {
              Wb: tr,
              Pb: rr,
              ob: 5
            })
          }))
        })), rr.Ve(Sr.ld, (rr => {
          let {
            info: Lr
          } = rr;
          Zr.l.qN("overShopInfo", Lr, !0)
        })), rr.Ve(Sr.dc, (rr => {
          let {
            Tr: tr,
            Jr: pr
          } = rr;
          this.clientApi.openShop(Lr.EX, tr, pr)
        })), rr.Ve(Sr.bc, (rr => {
          let {
            Mr: Lr,
            Gr: tr,
            Qr: pr
          } = rr;
          Zr.l.qN("flyingMiddleMessage", {
            content: (0, Sr.t)(Lr),
            Gr: tr,
            Qr: pr
          }, !0)
        })), rr.Ve(Sr.Qf, (rr => {
          const Lr = rr === gL.c ? null : {
            message: `Currently loaded as variation: ${rr}`,
            type: "Warning"
          };
          Zr.l.qN("showPermanentBottomMessage", Lr, !0)
        })), rr.Ve(Sr.gc, (rr => {
          let {
            messageType: Lr,
            data: pr
          } = rr;
          (0, cL.f)(Lr) ? (0, cL.e)(Lr, pr) : ("freeCamPerms" === Lr && tr.client.freeCameraController.setPerms(pr.key, pr.value), tr.client.triggerGameCallback("onReceivedMessageFromServer", Lr, pr))
        })), rr.Ve(Sr.Hb, lL.e)
      }
    }
    class HL {
      constructor(rr, Lr, tr, pr) {
        this.gameNameWithVariation = rr, this.My = tr, this.connectionResume = pr, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new jr.b(Lr, this.My)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, pr.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      Zyr(rr) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new jr.b(rr, this.My), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(rr, Lr) {
        const tr = this.My,
          pr = rr => {
            this.stateReplicationHandler.setUpIfQueued(rr)
          };
        new wL(tr, this.gameNameWithVariation, this.connectionResume).register(rr), new Er(tr).register(rr), new Qr(tr).register(rr), new Tr(tr, pr).register(rr), new hr(tr, pr).register(rr), new uL(tr, Lr).register(rr), new KL(tr, pr).register(rr)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var EL = tr(41391),
      YL = tr(41398),
      FL = tr(713),
      iL = tr(2039);
    class nL {
      constructor(rr, Lr, tr, pr) {
        this.msgHandler = tr, this.listener = pr, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new EL.e({
          reconnect: rr,
          isLive: () => pr.isLive(),
          onReconnected: rr => {
            this.resumeOnRoom(rr)
          },
          onGaveUp: (rr, Lr) => {
            pr.onGaveUp(rr, Lr)
          },
          freeze: Lr,
          releaseSeat: Lr => {
            rr(Lr).then((rr => {
              rr.leave(!0)
            }), (rr => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", rr)
            }))
          }
        })
      }
      onInitialInfo(rr, Lr) {
        this.session.onInitialInfo(rr, Lr)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(rr, Lr) {
        if (this.session.onResuming(), null === rr) {
          try {
            (0, kr.d)().client.itemDropPrediction.reset()
          } catch (tr) {
            console.error("Error dropping the item drop predictions on resuming", tr)
          }
          return pr.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, kr.d)().client.itemDropPrediction.onResumeReplayOffered(), pr.offlineInputReplay.replayFrom(rr.ut, Lr)
      }
      onResumed(rr) {
        this.setSuspended(!1), (0, pr.resendBeacons)();
        try {
          rr()
        } catch (Lr) {
          console.error("Error completing the resume", Lr)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(rr) {
        const Lr = (0, FL.onVisitSessionGameServerConnected)((() => rr.connection.isOpen));
        rr.uH(Lr);
        const tr = new YL.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(rr, "silent"), rr.leave(!1))
        }));
        rr.onStateChange((() => {
          tr.heard()
        }));
        const pr = Lr => {
          Lr.persisted || rr.leave(!0)
        };
        window.addEventListener("pagehide", pr), rr.uH(((Lr, tr) => {
          if (rr === this.attachedRoom && this.listener.isLive()) return (0, Kr.m)(Lr) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${Lr}, reconnecting`), this.listener.onDropped(Lr, tr), void this.onConnectionDropped(rr, String(Lr))) : void this.listener.onRoomLeft(Lr, tr)
        })), this.attachedRoom = rr, this.detachRoomListeners = () => {
          Lr(), tr.dispose(), window.removeEventListener("pagehide", pr)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(rr) {
        rr !== this.suspended && (this.suspended = rr, (0, pr.setConnectionSuspended)(rr), (0, kr.d)().client.itemDropPrediction.setSuspended(rr))
      }
      detachRoom() {
        var rr;
        null === (rr = this.detachRoomListeners) || void 0 === rr || rr.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(rr, Lr) {
        (0, iL.reportClientError)("disconnect", "Left room", Lr), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), pr.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(rr.reconnectionToken)
      }
      resumeOnRoom(rr) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), rr.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Mr.l)(), pr.offlineInputReplay.onConnectionReplaced(), this.msgHandler.Zyr(rr), this.listener.onReconnected(rr), this.attachRoom(rr)
      }
    }
    var DL = tr(2683),
      TL = tr(2692),
      JL = tr(1516),
      WL = tr(1437),
      PL = tr(5922),
      oL = tr(4712),
      OL = tr(1446),
      AL = tr(39940),
      dL = tr(41405),
      IL = tr(10360),
      XL = tr(41407),
      ML = tr(1344),
      hL = tr(7747),
      mL = tr(38432),
      GL = tr(1972),
      QL = tr(4138),
      VL = tr(1518),
      zL = tr(1716);

    function UL(rr) {
      var Lr, tr;
      if ("object" !== typeof rr || null === rr) return {
        errType: typeof rr
      };
      const pr = rr;
      return {
        errType: null !== (Lr = null === (tr = rr.constructor) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : "",
        errName: "string" === typeof pr.name ? pr.name : "",
        eventType: "string" === typeof pr.type ? pr.type : "",
        errStack: "string" === typeof pr.stack ? pr.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function rt(rr) {
      if ("undefined" !== typeof ProgressEvent && rr instanceof ProgressEvent) return !0;
      if (!(rr instanceof Error)) return !1;
      const Lr = rr.code;
      return "ServerError" === rr.name && void 0 === Lr || "AbortError" === rr.name || "seat reservation expired." === rr.message || "early_leave" === rr.message
    }(0, ar.k)((rr => {
      (0, iL.reportClientError)("wasm_net", rr)
    }));
    let Lt = !0;

    function tt() {
      Lt = !1
    }
    class pt {
      constructor(rr) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.My = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = rr.gameNameWithVariation, this.lobbyName = rr.lobbyName, this.colyClient = rr.colyClient, this.userContext = rr.userContext
      }
      async connectToServer(rr, Lr, tr) {
        vr.e.reset(), rr.Ue = {
          [rr.EX]: {}
        }, rr.BX = void 0, (0, Mr.l)(), (0, kr.d)().removeAllEntityNames(), (0, kr.d)().setEntityName(rr.EX, this.userContext.getPlayerName()), (0, JL.o)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, GL.g)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Cr = performance.now();
        tr.aborted || (0, WL.G)("wasm_core_ready", Cr);
        const br = (0, XL.c)(this.userContext, (() => {
          const {
            roomName: pr,
            joinOptions: sr
          } = (0, xr.e)(this.userContext, this.gameNameWithVariation, this.lobbyName, Lr, (rr => oL.c.isUsingCustomGameTexturePack(rr)));
          return sr.joinAdHold = this.joinAdHold, sr.renderBackend = (0, QL.d)(rr.PN), (0, VL.q)((() => (0, QL.d)(rr.PN))), (0, dL.f)((() => this.colyClient.joinOrCreateUntil(tr, pr, sr)), tr)
        }));
        return Zr.l.qN("loadingScreenState", "loadingPage:joiningLobby"), await br.then((Lr => {
          if (this.joinedAt = performance.now(), (0, WL.G)("wasm_joined", this.joinedAt), this.My = rr, this.joinAdHold) {
            const rr = (0, GL.o)((() => {
              Lr.send(sr.g), (0, WL.y)(), eL.d.markJoinAdEnded()
            }));
            Lr.uH(rr), (0, pr.onGameResetOnce)(rr)
          }
          const tr = new er(Lr);
          this.connectionResume = new nL((rr => this.colyClient.reconnect(rr)), (Lr => {
            rr.MJ(Lr)
          }), tr, {
            isLive: () => (0, kr.d)().client.getMsgHandler() === tr,
            onDropped: (rr, Lr) => {
              (0, TL.j)(rr) || this.logUnrecognisedConnectionLoss(rr, void 0, {
                site: "drop",
                closeReason: null !== Lr && void 0 !== Lr ? Lr : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (rr, Lr) => {
              this.onRoomLeft(rr, Lr)
            },
            onReconnected: rr => {
              this.incomingMsgInitialisor.Zyr(rr), this.checkSendPath = (0, AL.d)(tr, rr, ar.m)
            },
            onGaveUp: (rr, Lr) => {
              this.onResumeGaveUp(rr, Lr)
            }
          }), this.connectionResume.attachRoom(Lr), (0, pr.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Kr = tr.send,
            Cr = tr.Ve,
            br = tr.KKr.send,
            Sr = tr.KKr.Ve,
            Rr = tr.ayr;
          this.checkSendPath = (0, AL.d)(tr, Lr, ar.m);
          const Nr = setInterval((() => {
            Kr === tr.send && Cr === tr.Ve && br === tr.KKr.send && Sr === tr.KKr.Ve && Rr === tr.ayr || tt(), this.checkSendPath()
          }), 1e4);
          return (0, pr.onGameResetOnce)((() => {
            clearInterval(Nr)
          })), {
            success: !0,
            successDetails: tr
          }
        })).catch((Lr => {
          if (tr.aborted && Lr === (0, ML.g)(tr)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (Lr instanceof hL.i) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: Lr.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, mL.c)(Lr, Lr.leg)
            }
          };
          rr.Ia(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${Lr.code}\n`, Lr);
          const pr = Lr.code;
          return pr === Kr.e.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Kr.e.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(pr, Lr.message, {
                site: "join",
                sinceJoinStart: (0, TL.c)(performance.now() - Cr),
                ...UL(Lr)
              }, rt(Lr)),
              rematch: (0, dL.b)(Lr),
              gameRefused: (0, IL.b)(Lr),
              joinFailure: (0, mL.c)(Lr, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(rr, Lr, tr) {
        Zr.l.qN("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new HL(this.gameNameWithVariation, Lr.KKr, rr, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const sr = Lr.jyr();
        this.incomingMsgInitialisor.setupOnMessageListeners(sr, tr), (0, pr.onConnectionToServerReady)(sr, Lr), this.joinAdHold && eL.d.markAdmissionAwaited(), sr.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(rr, Lr) {
        (0, OL.Xa)(new Error("Reconnect failed"), {
          ...(0, DL.o)(Lr),
          game: this.gameNameWithVariation
        }), (0, iL.reportClientError)("disconnect", "Reconnect failed", Lr.reason), (0, kr.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !rr,
          canPlayAgain: rr,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, BL.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, TL.c)(performance.now() - this.joinedAt)
      }
      onRoomLeft(rr, Lr) {
        var tr;
        if (rr === Kr.e.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${rr}`), rr === Kr.e.serverUpdating.code) return (0, iL.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, kr.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.My.Ia(`Kicked from server with code ${rr}`, new Error);
        const pr = Object.keys(Kr.e).find((Lr => Kr.e[Lr].code === rr));
        (0, iL.reportClientError)("disconnect", "Left room", null !== pr && void 0 !== pr ? pr : String(rr)), zL.c.leftGame(this.gameNameWithVariation, rr);
        const sr = this.onConnectionToServerLost(rr, void 0, {
          site: "leave",
          closeReason: null !== Lr && void 0 !== Lr ? Lr : "",
          sinceJoined: this.sinceJoined()
        });
        (0, kr.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${sr.reason}`,
          canReconnect: sr.canReconnect,
          requiresRefresh: sr.requiresRefresh,
          automaticallyReconnect: null !== (tr = sr.automaticallyReconnect) && void 0 !== tr && tr
        }), (0, BL.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, PL.z)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, BL.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(rr, Lr, tr) {
        var pr;
        let sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (pr = Lr) && void 0 !== pr && pr.endsWith(Kr.q) && (this.userContext.invalidateTrafficCode(), Lr = Lr.replace(Kr.q, "")), rr === Kr.e.outdatedVersion.code) return console.error("Outdated client with version ", Cr.c, ", refreshing page"), (0, wr.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (rr === Kr.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, wr.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Cr in Kr.e) {
          const {
            code: tr,
            text: pr,
            canReconnect: sr
          } = Kr.e[Cr];
          if (tr === rr) {
            console.log("matched known error", rr, "leaving game");
            return {
              reason: "" !== pr ? pr : Lr || `Code: ${rr}`,
              requiresRefresh: !1,
              canReconnect: sr,
              automaticallyReconnect: tr === Kr.e.customGameUpdated.code || tr === Kr.e.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, TL.f)(rr) || sr ? console.warn("Connection lost", rr, Lr) : this.logUnrecognisedConnectionLoss(rr, Lr, tr), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${rr}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: sr ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(rr, Lr, tr) {
        (0, OL.Xa)(new Error("Unrecognised connection loss"), {
          code: String(rr),
          cause: null !== Lr && void 0 !== Lr ? Lr : "",
          ...tr,
          game: this.gameNameWithVariation,
          ...(0, TL.l)()
        })
      }
    }
  },
  41321: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => mt,
      d: () => rp
    });
    var pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar, dr, Ir, Xr, Mr, hr, mr, Gr, Qr, Vr, zr, Ur, rL, LL, tL, pL, sL, KL, CL, bL, kL, SL, RL, NL, yL, qL, BL, aL, eL, ZL, vL, wL, xL, jL, gL, cL, lL, fL, uL, HL, EL, YL, FL, iL, nL, DL, TL, JL, WL, PL, oL, OL, AL, dL, IL, XL, ML, hL, mL, GL, QL, VL, zL = tr(33),
      UL = tr(39349),
      rt = tr(41336),
      Lt = tr(41338),
      tt = tr(10576),
      pt = tr(667),
      st = tr(663),
      Kt = tr(38635);
    let Ct = (pr = (0, tt.type)("number"), sr = (0, tt.type)("number"), Kr = (0, tt.type)("number"), Cr = (0, tt.type)("number"), br = (0, tt.type)("number"), kr = (0, tt.type)("number"), Sr = (0, tt.type)("string"), Rr = class extends tt.Schema {
        constructor() {
          super(...arguments), (0, rt.c)(this, "id", Nr, this), (0, rt.c)(this, "amount", yr, this), (0, rt.c)(this, "x", qr, this), (0, rt.c)(this, "y", Br, this), (0, rt.c)(this, "z", ar, this), (0, rt.c)(this, "size", er, this), (0, rt.c)(this, "attributes", Zr, this)
        }
      }, Nr = (0, Lt.d)(Rr.prototype, "id", [pr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), yr = (0, Lt.d)(Rr.prototype, "amount", [sr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qr = (0, Lt.d)(Rr.prototype, "x", [Kr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Br = (0, Lt.d)(Rr.prototype, "y", [Cr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ar = (0, Lt.d)(Rr.prototype, "z", [br], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), er = (0, Lt.d)(Rr.prototype, "size", [kr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Zr = (0, Lt.d)(Rr.prototype, "attributes", [Sr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), Rr),
      bt = (vr = (0, tt.type)("string"), wr = (0, tt.type)("string"), xr = class extends tt.Schema {
        constructor() {
          super(...arguments), (0, rt.c)(this, "itemName", jr, this), (0, rt.c)(this, "enchantmentTier", gr, this)
        }
      }, jr = (0, Lt.d)(xr.prototype, "itemName", [vr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), gr = (0, Lt.d)(xr.prototype, "enchantmentTier", [wr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), xr),
      kt = (cr = (0, tt.type)("string"), lr = (0, tt.type)("string"), fr = (0, tt.type)("number"), ur = (0, tt.type)("number"), Hr = (0, tt.type)("number"), Er = (0, tt.type)("float32"), Yr = (0, tt.type)("float32"), Fr = (0, tt.type)("float32"), ir = (0, tt.type)("string"), nr = (0, tt.type)(["number"]), Dr = (0, tt.type)("boolean"), Tr = class extends tt.Schema {
        constructor() {
          super(...arguments), (0, rt.c)(this, "type", Jr, this), (0, rt.c)(this, "name", Wr, this), (0, rt.c)(this, "x", Pr, this), (0, rt.c)(this, "y", or, this), (0, rt.c)(this, "z", Or, this), (0, rt.c)(this, "xRotation", Ar, this), (0, rt.c)(this, "yRotation", dr, this), (0, rt.c)(this, "zRotation", Ir, this), (0, rt.c)(this, "followingEId", Xr, this), (0, rt.c)(this, "followingOffset", Mr, this), (0, rt.c)(this, "shouldMatchFollowingEntityRotation", hr, this)
        }
      }, Jr = (0, Lt.d)(Tr.prototype, "type", [cr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Wr = (0, Lt.d)(Tr.prototype, "name", [lr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Pr = (0, Lt.d)(Tr.prototype, "x", [fr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), or = (0, Lt.d)(Tr.prototype, "y", [ur], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Or = (0, Lt.d)(Tr.prototype, "z", [Hr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ar = (0, Lt.d)(Tr.prototype, "xRotation", [Er], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), dr = (0, Lt.d)(Tr.prototype, "yRotation", [Yr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ir = (0, Lt.d)(Tr.prototype, "zRotation", [Fr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Xr = (0, Lt.d)(Tr.prototype, "followingEId", [ir], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Mr = (0, Lt.d)(Tr.prototype, "followingOffset", [nr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new tt.ArraySchema(0, 0, 0)
        }
      }), hr = (0, Lt.d)(Tr.prototype, "shouldMatchFollowingEntityRotation", [Dr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Tr),
      St = (mr = (0, tt.type)("float32"), Gr = (0, tt.type)("float32"), Qr = (0, tt.type)("boolean"), Vr = (0, tt.type)("boolean"), zr = (0, tt.type)("float32"), Ur = (0, tt.type)("boolean"), rL = (0, tt.type)("string"), LL = (0, tt.type)("string"), tL = (0, tt.type)("string"), pL = (0, tt.type)("string"), sL = (0, tt.type)(["number"]), KL = (0, tt.type)("number"), CL = (0, tt.type)({
        map: bt
      }), bL = class extends kt {
        constructor() {
          super(...arguments), (0, rt.c)(this, "scale", kL, this), (0, rt.c)(this, "speed", SL, this), (0, rt.c)(this, "jumping", RL, this), (0, rt.c)(this, "crouching", NL, this), (0, rt.c)(this, "cameraPitch", yL, this), (0, rt.c)(this, "armSwinging", qL, this), (0, rt.c)(this, "heldItemName", BL, this), (0, rt.c)(this, "heldItemEnchantmentTier", aL, this), (0, rt.c)(this, "pose", eL, this), (0, rt.c)(this, "ridingVehicleEId", ZL, this), (0, rt.c)(this, "meshOffset", vL, this), (0, rt.c)(this, "baseRenderHeading", wL, this), (0, rt.c)(this, "armour", xL, this)
        }
      }, kL = (0, Lt.d)(bL.prototype, "scale", [mr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), SL = (0, Lt.d)(bL.prototype, "speed", [Gr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), RL = (0, Lt.d)(bL.prototype, "jumping", [Qr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), NL = (0, Lt.d)(bL.prototype, "crouching", [Vr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), yL = (0, Lt.d)(bL.prototype, "cameraPitch", [zr], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qL = (0, Lt.d)(bL.prototype, "armSwinging", [Ur], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), BL = (0, Lt.d)(bL.prototype, "heldItemName", [rL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), aL = (0, Lt.d)(bL.prototype, "heldItemEnchantmentTier", [LL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), eL = (0, Lt.d)(bL.prototype, "pose", [tL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), ZL = (0, Lt.d)(bL.prototype, "ridingVehicleEId", [pL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), vL = (0, Lt.d)(bL.prototype, "meshOffset", [sL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new tt.ArraySchema(0, 0, 0)
        }
      }), wL = (0, Lt.d)(bL.prototype, "baseRenderHeading", [KL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), xL = (0, Lt.d)(bL.prototype, "armour", [CL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new tt.MapSchema
        }
      }), bL),
      Rt = (jL = (0, tt.type)("string"), gL = (0, tt.type)("string"), cL = (0, tt.type)("string"), lL = (0, tt.type)("uint8"), fL = class extends St {
        constructor() {
          super(...arguments), (0, rt.c)(this, "variation", uL, this), (0, rt.c)(this, "ownerDbId", HL, this), (0, rt.c)(this, "metaInfo", EL, this), (0, rt.c)(this, "aiState", YL, this)
        }
      }, uL = (0, Lt.d)(fL.prototype, "variation", [jL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), HL = (0, Lt.d)(fL.prototype, "ownerDbId", [gL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), EL = (0, Lt.d)(fL.prototype, "metaInfo", [cL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), YL = (0, Lt.d)(fL.prototype, "aiState", [lL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), fL);
    FL = (0, tt.type)("string"), iL = (0, tt.type)("string"), nL = (0, tt.type)("string"), DL = (0, tt.type)("string"), TL = class extends kt {
      constructor() {
        super(...arguments), (0, rt.c)(this, "meshKind", JL, this), (0, rt.c)(this, "meshOpts", WL, this), (0, rt.c)(this, "pose", PL, this), (0, rt.c)(this, "leaderboardTop", oL, this)
      }
    }, JL = (0, Lt.d)(TL.prototype, "meshKind", [FL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), WL = (0, Lt.d)(TL.prototype, "meshOpts", [iL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), PL = (0, Lt.d)(TL.prototype, "pose", [nL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), oL = (0, Lt.d)(TL.prototype, "leaderboardTop", [DL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function Nt(rr) {
      return Object.keys(tt.Metadata.getFields(rr))
    }
    const yt = Nt(Rt);
    for (const Lp of pt.p)
      if (!yt.includes(Lp)) throw new Error(`Mob Schema is missing a networked property: "${Lp}"`);
    const qt = Nt((OL = (0, tt.type)("string"), AL = (0, tt.type)("float32"), dL = (0, tt.type)("float32"), IL = (0, tt.type)("float32"), XL = (0, tt.type)("float32"), ML = class extends kt {
      constructor() {
        super(...arguments), (0, rt.c)(this, "soundName", hL, this), (0, rt.c)(this, "volume", mL, this), (0, rt.c)(this, "refDistance", GL, this), (0, rt.c)(this, "maxHearDist", QL, this), (0, rt.c)(this, "rate", VL, this)
      }
    }, hL = (0, Lt.d)(ML.prototype, "soundName", [OL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), mL = (0, Lt.d)(ML.prototype, "volume", [AL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), GL = (0, Lt.d)(ML.prototype, "refDistance", [dL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Kt.g
      }
    }), QL = (0, Lt.d)(ML.prototype, "maxHearDist", [IL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Kt.b
      }
    }), VL = (0, Lt.d)(ML.prototype, "rate", [XL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), ML));
    for (const Lp of st.j)
      if (!qt.includes(Lp)) throw new Error(`AudioEntity Schema is missing a replicated property: "${Lp}"`);
    var Bt = tr(40692),
      et = tr(1378),
      Zt = tr(674),
      vt = tr(40446),
      wt = tr(3190),
      xt = tr(388),
      jt = tr(39402),
      gt = tr(40324),
      ct = tr(3299),
      lt = tr(39376),
      ft = tr(40728),
      ut = tr(39830),
      Ht = tr(397),
      Et = tr.n(Ht),
      Yt = tr(40179),
      Ft = tr(39264),
      it = tr(40304),
      nt = tr(40340);
    class Dt {
      constructor(rr, Lr) {
        this.bloxd = rr, this.eId = Lr, this.My = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.oB = !1, this.My = rr.My
      }
      initClient(rr) {
        var Lr, tr, pr;
        this.colyseusEntity = rr, this.meshKind = rr.meshKind, this.meshOpts = rr.meshOpts, this.leaderboardTop = rr.leaderboardTop, this.My.vY.add([rr.x, rr.y, rr.z], 1, 1, null, null, !1, !1, this.eId), this.My.vY.Qm(this.eId, "smoothToServerPos");
        const sr = "Person" === this.meshKind;
        this.My.vY.Qm(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...sr ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: sr ? [{
            nodeName: "HeadMesh",
            softTolerance: ft.j,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = zL.l.subscribe(`otherEntitySettings|${this.eId}|canSee`, (rr => {
          this.updateHidingMeshMgr()
        }));
        const Kr = () => {
          const rr = this.My.vY.Gpr(this.eId);
          if (!rr) return;
          const Lr = (0, ut.j)(this.eId);
          if ("number" === typeof rr.XM) {
            var tr, pr, sr, Kr;
            const Cr = null === (tr = (0, ct.j)("head", null === (sr = this.getSpec()) || void 0 === sr || null === (Kr = sr.opts.textures) || void 0 === Kr ? void 0 : Kr.head)) || void 0 === tr || null === (pr = tr.personModel) || void 0 === pr ? void 0 : pr.fullBody;
            return this.My.PN.YM.setPickable(rr.XM, Lr && !Cr), void(0, Ft.updatePersonAttachmentPickability)(this.My, this.eId, Lr)
          }
          const Cr = rr.mesh;
          if (Cr)
            for (const br of [Cr, ...Cr.getChildMeshes(!1)]) "ye" in br && !br.name.startsWith("Cape|") && (br.ye = Lr)
        };
        this.canAttackSub = zL.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Kr), this.interactableSub = zL.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, Kr), this.overlayColourSub = zL.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (rr => {
          this.updateOverlayColour(rr)
        })), this.opacitySub = zL.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (rr => {
          this.updateOpacity(rr)
        })), this.zIndexSub = zL.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (rr => {
          this.updateZIndex(rr)
        }));
        const Cr = this.My.Ue[this.My.EX][this.eId];
        this.updateOverlayColour(null !== (Lr = null === Cr || void 0 === Cr ? void 0 : Cr.overlayColour) && void 0 !== Lr ? Lr : null), this.updateOpacity(null !== (tr = null === Cr || void 0 === Cr ? void 0 : Cr.opacity) && void 0 !== tr ? tr : 1), this.updateZIndex(null !== (pr = null === Cr || void 0 === Cr ? void 0 : Cr.zIndex) && void 0 !== pr ? pr : 0), this.multilineTextBoxSub = (0, lt.m)(this.My, this.eId)
      }
      onChangeClient(rr, Lr) {
        if ("xRotation" === rr || "yRotation" === rr || "zRotation" === rr)(0, lt.n)(this.My, this.eId, rr, Lr);
        else if ("pose" === rr) {
          const rr = this.My.vY.Lsr(this.eId);
          rr && (rr.pose = Lr || "standing")
        } else "meshKind" === rr || "meshOpts" === rr ? (this[rr] = Lr, this.queueMeshRebuild()) : "name" === rr && "" !== Lr ? this.updateHidingMeshMgr() : "leaderboardTop" === rr && (this.leaderboardTop = Lr, zL.l.qN(`leaderboardTop|${this.eId}`, Lr))
      }
      disposeClient() {
        this.oB = !0, this.My.vY.deleteEntity(this.eId), zL.l.unsubscribe(this.canSeeSub), zL.l.unsubscribe(this.canAttackSub), zL.l.unsubscribe(this.interactableSub), zL.l.unsubscribe(this.overlayColourSub), zL.l.unsubscribe(this.opacitySub), zL.l.unsubscribe(this.zIndexSub), zL.l.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var rr, Lr;
        return {
          canSee: null !== (rr = null === (Lr = this.My.Ue[this.My.EX][this.eId]) || void 0 === Lr ? void 0 : Lr.canSee) && void 0 !== rr && rr,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var rr, Lr, tr;
        const {
          My: pr
        } = this, {
          vY: sr
        } = pr, Kr = this.getCurrentHidingMeshMgrState();
        if ((0, xt.De)(this.previousHidingMeshManagerState, Kr)) return;
        if (this.previousHidingMeshManagerState = Kr, sr.rG(this.eId, "hidingMeshManager"), null === (rr = pr.Ue[pr.EX][this.eId]) || void 0 === rr || !rr.canSee) return;
        const Cr = this.getSpec();
        if (!Cr) return;
        const {
          type: br,
          opts: kr
        } = Cr;
        "Person" === br && (kr.textures = (0, ct.o)(kr.textures)), kr.eId = this.eId, sr.Qm(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var rr, Lr, tr;
            "Leaderboard" === br && (kr.leaderboardTop = this.leaderboardTop);
            const Kr = this.bloxd.client.meshCreator.getEntityMesh(br, kr, (rr => {
              var Lr, tr;
              if ("number" === typeof rr) {
                var sr, Kr, Cr;
                const Lr = pr.PN.YM;
                Lr.setEntityId(rr, this.eId);
                const tr = "Person" === br && (null === (sr = (0, ct.j)("head", null === (Cr = kr.textures) || void 0 === Cr ? void 0 : Cr.head)) || void 0 === sr || null === (Kr = sr.personModel) || void 0 === Kr ? void 0 : Kr.fullBody);
                return void Lr.setPickable(rr, (0, ut.j)(this.eId) && !tr)
              }
              const Sr = rr;
              for (const br of [Sr, ...Sr.getChildMeshes(!1)]) void 0 === br.ye || br.name.startsWith("Cape|") || (br.ye = (0, ut.j)(this.eId), br.metadata ??= new pr.PN.qe, br.metadata.eId = this.eId);
              this.updateOpacity(null !== (Lr = null === (tr = pr.Ue[pr.EX][this.eId]) || void 0 === tr ? void 0 : tr.opacity) && void 0 !== Lr ? Lr : 1)
            }));
            if (!Kr) return;
            const {
              XM: Cr,
              mesh: Sr,
              meshOffset: Rr,
              nameYOffset: Nr,
              modelLoaded: yr
            } = Kr;
            null === yr || void 0 === yr || yr.then((() => {
              var rr;
              (null === (rr = sr.Gpr(this.eId)) || void 0 === rr ? void 0 : rr.mesh) === Sr && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const qr = null === Cr ? null : pr.PN.YM.cKr(Cr, 0);
            if (sr.Qm(this.eId, sr.names.mesh, {
                XM: Cr,
                RKr: qr,
                mesh: Sr,
                hSr: !1,
                mSr: "Leaderboard" !== br,
                offset: Rr.slice(),
                MSr: "ParticleEmitter" === br && kr.followTargetMeshOffset ? rr => {
                  var Lr;
                  Et().copy(rr, Rr);
                  const tr = null === (Lr = sr.osr(this.eId)) || void 0 === Lr ? void 0 : Lr.nB,
                    pr = void 0 === tr ? null : sr.Lsr(tr);
                  if (pr) {
                    var Kr, Cr;
                    const Lr = this.bloxd.getEntityHeading(null !== (Kr = pr.ridingVehicleEId) && void 0 !== Kr ? Kr : tr, !0),
                      sr = Math.sin(Lr),
                      br = Math.cos(Lr);
                    rr[0] += pr.meshOffset[0] * br + pr.meshOffset[2] * sr, rr[1] += pr.meshOffset[1], rr[2] += pr.meshOffset[2] * br - pr.meshOffset[0] * sr;
                    const kr = null !== (Cr = pr.ridingVehicleEId) && void 0 !== Cr ? Cr : null;
                    null !== kr && (0, nt.e)(this.My, kr, rr)
                  }
                } : null
              }), "Person" === br) {
              var Br, ar, er, Zr;
              sr.Qm(this.eId, sr.names.meshAttachments, {
                personFullBody: null !== (Br = null === (ar = (0, ct.j)("head", null === (Zr = kr.textures) || void 0 === Zr ? void 0 : Zr.head)) || void 0 === ar || null === (er = ar.personModel) || void 0 === er ? void 0 : er.fullBody) && void 0 !== Br && Br
              });
              for (const rr of et.t) {
                var vr, wr, xr;
                const Lr = null === (vr = kr.textures) || void 0 === vr ? void 0 : vr[rr];
                Lr && null !== (wr = (0, ct.j)(rr, Lr)) && void 0 !== wr && null !== (xr = wr.attachments) && void 0 !== xr && xr.length && gt.b.Player.meshApi.updatePlayerCosmetic(this.eId, Cr, rr, Lr)
              }
              sr.Qm(this.eId, sr.names.moveState), sr.Qm(this.eId, "updateWalkingState", {
                XM: Cr,
                RKr: qr,
                walkingLegSwingDuration: ft.r
              }), sr.Qm(this.eId, "humanoidMesh", {
                XM: Cr,
                RKr: qr,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), sr.Qm(this.eId, "animator", {
                XM: Cr,
                RKr: qr,
                modelLifeformType: "Player"
              }), it.e.hasAnimation("Person") && sr.Qm(this.eId, "rigAnimation", {
                target: "Person",
                XM: Cr
              }), sr.Lsr(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === br && null !== Cr) {
              sr.Qm(this.eId, "animator", {
                XM: Cr,
                RKr: qr,
                modelLifeformType: null
              });
              const rr = (0, vt.t)(kr.blockName);
              null !== rr && sr.Qm(this.eId, "rigAnimation", {
                target: rr,
                XM: Cr
              })
            }
            sr.aRr(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Nr
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === kr.autoRotate && (sr.rG(this.eId, "meshRotation"), sr.Qm(this.eId, "autoRotate"));
            const {
              lineToEId: jr
            } = kr;
            (0, Zt.R)(jr) || sr.Qm(this.eId, "lineToEntity", {
              lineToEId: jr
            });
            const gr = pr.Ue[pr.EX][this.eId];
            this.updateOverlayColour(null !== (rr = null === gr || void 0 === gr ? void 0 : gr.overlayColour) && void 0 !== rr ? rr : null), this.updateOpacity(null !== (Lr = null === gr || void 0 === gr ? void 0 : gr.opacity) && void 0 !== Lr ? Lr : 1), this.updateZIndex(null !== (tr = null === gr || void 0 === gr ? void 0 : gr.zIndex) && void 0 !== tr ? tr : 0)
          },
          removeMeshComponent: () => {
            "Person" !== br && "BloxdBlock" !== br || sr.rG(this.eId, "rigAnimation"), sr.rG(this.eId, sr.names.mesh), sr.qpr(this.eId, sr.names.meshAttachments) && sr.rG(this.eId, sr.names.meshAttachments), sr.rG(this.eId, "entityName"), sr.rG(this.eId, "autoRotate"), sr.rG(this.eId, "lineToEntity"), "Person" === br ? (sr.rG(this.eId, sr.names.moveState), sr.rG(this.eId, "updateWalkingState"), sr.rG(this.eId, "humanoidMesh"), sr.rG(this.eId, "animator")) : "BloxdBlock" === br && sr.rG(this.eId, "animator")
          },
          hideDist: null !== (Lr = kr.hideDist) && void 0 !== Lr ? Lr : 80,
          movingHideDist: null !== (tr = kr.hideDist) && void 0 !== tr ? tr : 120,
          displayOutsideLoadedChunk: kr.hideDist > 100,
          immediatelyUpdate: !0,
          cC: "BloxdBlock" === br ? kr.blockName : br
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.oB || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, wt.h)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(rr) {
        var Lr, tr;
        if ("Person" !== this.meshKind) return;
        let pr = new jt.d(0, 0, 0, 0);
        if (null !== rr) {
          const Lr = (0, xt._)(rr);
          pr = new jt.d(Lr[0] / 255, Lr[1] / 255, Lr[2] / 255, .5)
        }
        const sr = null !== (Lr = null === (tr = this.My.vY.Gpr(this.eId)) || void 0 === tr ? void 0 : tr.XM) && void 0 !== Lr ? Lr : null;
        null !== sr && gt.b.Player.meshApi.updateMeshOverlayColour(sr, pr)
      }
      updateZIndex(rr) {
        var Lr;
        if ("Person" !== this.meshKind) return;
        const tr = null === (Lr = this.My.vY.Gpr(this.eId)) || void 0 === Lr ? void 0 : Lr.XM;
        "number" === typeof tr && this.My.PN.YM.setRenderingGroupId(tr, rr)
      }
      updateOpacity(rr) {
        const Lr = this.My.vY.Gpr(this.eId);
        Lr && ("number" !== typeof Lr.XM ? Lr.mesh && "ParticleEmitter" !== this.meshKind && (0, Yt.h)(Lr.mesh, rr) : gt.b.Player.meshApi.updateMeshOpacity(Lr.XM, rr))
      }
    }
    var Tt = tr(41327);
    class Jt {
      constructor(rr, Lr) {
        this.eId = Lr, this.My = void 0, this.schema = void 0, this.My = rr.My
      }
      initClient(rr) {
        this.schema = rr, this.My.vY.add([rr.x, rr.y, rr.z], .1, .1, null, null, !1, !1, this.eId), this.My.vY.Qm(this.eId, "smoothToServerPos"), Tt.d.add(this.eId, this.copyOpts())
      }
      onChangeClient(rr) {
        st.j.includes(rr) && Tt.d.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        Tt.d.remove(this.eId), this.My.vY.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: rr,
          volume: Lr,
          refDistance: tr,
          maxHearDist: pr,
          rate: sr
        } = this.schema;
        return {
          soundName: rr,
          volume: Lr,
          refDistance: tr,
          maxHearDist: pr,
          rate: sr
        }
      }
    }
    var Wt = tr(2587),
      Pt = tr(38581),
      ot = tr(7733),
      Ot = tr(40027),
      At = tr(2600),
      dt = tr(40373),
      It = tr(10535),
      Xt = tr(40734),
      Mt = tr(39987),
      ht = tr(2039);
    class mt {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.KKr = rr, this.My = Lr, this.setupBudgetMs = tr, this.now = pr, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.oB = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.sH = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const rr of this.promotedSetups) {
            this.promotedSetups.delete(rr);
            const Lr = this.queuedSetups.get(rr);
            Lr && (this.queuedSetups.delete(rr), this.timedSetup(Lr, rr))
          }
        }, this.createStateCallbacks = (0, It.getStateCallbacks)(rr), this.roomStateCallbacks = this.createStateCallbacks(rr.state), this.roomState = rr.state, this.setupBudgetLeftMs = tr, this.lastRefillMs = pr()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.KKr.onStateChange(this.setUpPromoted), this.My.on("beforeInputs", this.onFrame), this.My.on("ON", this.sH)
      }
      setUpQueuedEntities(rr) {
        var Lr;
        if ((null === (Lr = (0, At.d)().client.getMsgHandler()) || void 0 === Lr ? void 0 : Lr.KKr) !== this.KKr) return this.My.off("beforeInputs", this.onFrame), this.My.off("ON", this.sH), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (rr && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (Et().copy(Gt, this.My.vY.ZH(this.My.EX)); this.setupBudgetLeftMs > 0;) {
            const rr = this.nearestQueued(Gt);
            if (null === rr) return;
            this.setUpIfQueued(rr), this.setUpPromoted()
          }
      }
      nearestQueued(rr) {
        let Lr = null,
          tr = 1 / 0;
        return this.queuedSetups.forEach(((pr, sr) => {
          const Kr = function(rr, Lr) {
            return (Lr.x - rr[0]) ** 2 + (Lr.y - rr[1]) ** 2 + (Lr.z - rr[2]) ** 2
          }(rr, pr);
          (null === Lr || Kr < tr) && (Lr = sr, tr = Kr)
        })), Lr
      }
      setUpOrQueue(rr, Lr) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(rr, Lr) ? this.timedSetup(rr, Lr) : this.queuedSetups.set(Lr, rr)
      }
      mustSetUpNow(rr, Lr) {
        const tr = this.My.BX;
        if (Lr === tr) return !0;
        const pr = this.roomState.entities.get(tr);
        return !(!pr || pr.ridingVehicleEId !== Lr && pr.followingEId !== Lr) || (Qt(rr.type) === Bt.c || (0, At.d)().getFollowingEntities(Lr).length > 0)
      }
      setUpIfQueued(rr) {
        const Lr = this.queuedSetups.get(rr);
        Lr && (this.queuedSetups.delete(rr), this.timedSetup(Lr, rr))
      }
      promoteIfQueued(rr) {
        null !== rr && this.queuedSetups.has(rr) && this.promotedSetups.add(rr)
      }
      timedSetup(rr, Lr) {
        const tr = this.now();
        this.setupEntity(rr, Lr), this.setupBudgetLeftMs -= this.now() - tr
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.ZY(((rr, Lr) => {
          this.My.BX ? this.setUpOrQueue(rr, Lr) : this.deferEntitySetupUntilInitInfo(rr, Lr)
        })), this.roomStateCallbacks.entities.FW(((rr, Lr) => {
          const tr = this.deferredSetups.get(Lr);
          tr && (zL.l.unsubscribe(tr), this.deferredSetups.delete(Lr)), this.queuedSetups.delete(Lr), this.detach(Lr), (0, At.d)().client.disposeEntity(Lr)
        }))
      }
      deferEntitySetupUntilInitInfo(rr, Lr) {
        const tr = zL.l.Av("initInfoReceived", (() => {
          this.deferredSetups.delete(Lr), this.setUpOrQueue(rr, Lr)
        }));
        this.deferredSetups.set(Lr, tr), (0, Wt.onGameResetOnce)((() => {
          this.deferredSetups.get(Lr) === tr && (zL.l.unsubscribe(tr), this.deferredSetups.delete(Lr)), (0, At.d)().updatePositionAndPhysics(this.My.EX, {
            type: ot.k.DEFAULT,
            tier: null
          }, !0), (0, At.d)().takeHeldPlayerBodySize(this.My.EX);
          const rr = this.My.vY.Fpr(this.My.EX);
          rr && (rr.movementType = ot.j.NORMAL)
        }))
      }
      setupEntity(rr, Lr) {
        const tr = Lr === this.My.BX;
        if (tr)(0, At.d)().client.O4(this.My.EX, null, null);
        else {
          const {
            type: tr
          } = rr, pr = Qt(tr);
          if (void 0 === pr) return void
          function(rr, Lr) {
            const tr = String(rr);
            if (Vt.has(tr)) return;
            Vt.add(tr);
            const pr = tr.length > 80 ? `${tr.slice(0,80)}...` : tr,
              sr = `No client handler for entity type ${JSON.stringify(pr)}, so entity ${Lr} is not set up`;
            console.warn(sr), (0, ht.reportClientError)("uncaught", sr, "unknown_entity_type")
          }(tr, Lr);
          (0, At.d)().client.O4(Lr, rr, new pr((0, At.d)(), Lr, tr))
        }
        const pr = this.createStateCallbacks(rr);
        if (tr) return this.setupMapSchemaCallbacks(Lr, rr, pr, "armour"), this.setupScalarField(Lr, rr, pr, "scale"), this.setupScalarField(Lr, rr, pr, "ridingVehicleEId"), this.setupScalarField(Lr, rr, pr, "followingEId"), this.setupScalarField(Lr, rr, pr, "followingOffset"), void this.setupScalarField(Lr, rr, pr, "shouldMatchFollowingEntityRotation");
        for (const sr of Nt(rr.constructor)) rr[sr] instanceof tt.MapSchema ? this.setupMapSchemaCallbacks(Lr, rr, pr, sr) : this.setupScalarField(Lr, rr, pr, sr)
      }
      setupMapSchemaCallbacks(rr, Lr, tr, pr) {
        const sr = tr[pr],
          Kr = new Map;
        sr.ZY(((tr, sr) => {
          if (this.onEntityFieldChange(rr, Lr, pr, {
              key: sr,
              value: tr
            }), !(tr instanceof tt.Schema)) return;
          const Cr = this.createStateCallbacks(tr),
            br = [];
          for (const Kr of Nt(tr.constructor)) br.push(this.listenForFutureChanges(Cr, Kr, (() => {
            this.onEntityFieldChange(rr, Lr, pr, {
              key: sr,
              value: tr
            })
          })));
          Kr.set(sr, (() => {
            for (const rr of br) rr()
          }))
        })), sr.FW(((tr, sr) => {
          var Cr;
          null === (Cr = Kr.get(sr)) || void 0 === Cr || Cr(), Kr.delete(sr), this.onEntityFieldChange(rr, Lr, pr, {
            key: sr,
            value: null
          })
        })), this.addDetacher(rr, (() => {
          for (const rr of Kr.values()) rr();
          Kr.clear()
        }))
      }
      setupScalarField(rr, Lr, tr, pr) {
        this.onEntityFieldChange(rr, Lr, pr, Lr[pr]);
        const sr = this.listenForFutureChanges(tr, pr, (tr => {
          this.onEntityFieldChange(rr, Lr, pr, tr)
        }));
        this.addDetacher(rr, sr)
      }
      addDetacher(rr, Lr) {
        let tr = this.detachers.get(rr);
        tr || (tr = [], this.detachers.set(rr, tr)), tr.push(Lr)
      }
      detach(rr) {
        for (const tr of null !== (Lr = this.detachers.get(rr)) && void 0 !== Lr ? Lr : []) {
          var Lr;
          tr()
        }
        this.detachers.delete(rr)
      }
      listenForFutureChanges(rr, Lr, tr) {
        return rr.listen(Lr, tr, !1)
      }
      onEntityFieldChange(rr, Lr, tr, pr) {
        switch (tr) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(pr);
            const Lr = this.My.vY.Lsr((0, Pt.d)(rr));
            Lr && (Lr.ridingVehicleEId = pr);
            break
          }
          case "armour":
            this.handleArmourChange(rr, pr);
            break;
          case "followingEId":
            this.promoteIfQueued(pr), this.handleFollowingEIdChange(rr, Lr, pr);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(rr, tr, pr);
            break;
          case "scale":
            this.handleScaleChange(rr, pr);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(rr, pr);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(rr, pr);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(rr, pr);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(rr, tr, pr)
        }(0, At.d)().client.updateEntityField(rr, tr, pr)
      }
      handleArmourChange(rr, Lr) {
        var tr, pr;
        const {
          key: sr,
          value: Kr
        } = Lr;
        (0, gt.v)(rr, sr, null !== (tr = null === Kr || void 0 === Kr ? void 0 : Kr.itemName) && void 0 !== tr ? tr : null, null !== (pr = null === Kr || void 0 === Kr ? void 0 : Kr.enchantmentTier) && void 0 !== pr ? pr : null)
      }
      handleFollowingEIdChange(rr, Lr, tr) {
        const pr = (0, Pt.d)(rr),
          sr = pr === this.My.EX;
        if (this.My.vY.rG(pr, this.My.vY.names.aY), tr) this.My.vY.rG(pr, "smoothToServerPos"), this.My.vY.Qm(pr, this.My.vY.names.aY, {
          nB: (0, Pt.d)(tr),
          offset: Array.from(Lr.followingOffset),
          Osr: Lr.shouldMatchFollowingEntityRotation,
          Xsr: !0,
          Msr: (rr, pr) => {
            if (Et().copy(rr, Lr.followingOffset), Lr.ridingVehicleEId === tr) {
              const Lr = (0, Pt.d)(tr),
                sr = (0, At.d)().getEntityHeading(Lr, pr);
              Et().wa(rr, rr, Et().ZERO, sr)
            }
          }
        });
        else if (!sr) {
          this.My.vY.qpr(pr, "smoothToServerPos") || this.My.vY.Qm(pr, "smoothToServerPos");
          const rr = this.My.vY.getState(pr, "smoothToServerPos"),
            Lr = this.My.vY.A4(pr).position;
          (0, Mt.setServerPosition)(rr, Lr[0], Lr[1], Lr[2])
        }
      }
      handleRotationChange(rr, Lr, tr) {
        const pr = "xRotation" === Lr ? 0 : "yRotation" === Lr ? 1 : 2;
        for (const sr of (0, At.d)().getFollowingEntities(rr)) {
          const rr = this.My.vY.getState(sr, "meshRotation"),
            Lr = this.My.vY.osr(sr);
          rr && Lr.Osr && (rr.serverSetRotation[pr] = tr)
        }
      }
      handleScaleChange(rr, Lr) {
        const tr = (0, Pt.d)(rr);
        if (zL.l.qN(`entityScale|${tr}`, Lr), tr === this.My.EX) {
          var pr;
          (0, At.d)().removeFromEyeHeightCache(tr);
          const rr = this.My.vY.Fpr(this.My.EX),
            Lr = null !== (pr = null === rr || void 0 === rr ? void 0 : rr.physicsState) && void 0 !== pr ? pr : {
              type: ot.k.DEFAULT,
              tier: null
            };
          return void(0, At.d)().updatePositionAndPhysics(this.My.EX, Lr, !1)
        }
        const sr = (0, At.d)().getLifeformType(tr);
        if (null === sr) return;
        const {
          physicsBodyWidth: Kr,
          physicsBodyHeight: Cr
        } = (0, Xt.f)(Lr, sr);
        this.My.vY.Wsr(tr, Kr, Cr, Kr)
      }
      handleBaseRenderHeadingChange(rr, Lr) {
        const tr = this.My.vY.getState(rr, "meshRotation");
        tr && (tr.baseRenderRotation[1] = Lr);
        for (const pr of (0, At.d)().getFollowingEntities(rr)) {
          const rr = this.My.vY.getState(pr, "meshRotation"),
            tr = this.My.vY.osr(pr);
          rr && tr.Osr && (rr.baseRenderRotation[1] = Lr)
        }
      }
      handleFollowingOffsetChange(rr, Lr) {
        const tr = this.My.vY.osr((0, Pt.d)(rr));
        if (tr && tr.offset) {
          const rr = Lr ? Array.from(Lr) : Et().ZERO;
          tr.offset[0] = rr[0], tr.offset[1] = rr[1], tr.offset[2] = rr[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(rr, Lr) {
        const tr = this.My.vY.osr((0, Pt.d)(rr));
        tr && (tr.Osr = null === Lr || void 0 === Lr || Lr)
      }
      handlePositionChange(rr, Lr, tr) {
        if (this.My.vY.qpr(rr, "smoothToServerPos")) {
          const pr = this.My.vY.getState(rr, "smoothToServerPos");
          (0, Mt.setServerPositionAxis)(pr, zt[Lr], tr)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.ZY(((rr, Lr) => {
          this.allItems[Lr] = rr, (0, Ot.m)(this.My, Lr, [rr.x, rr.y, rr.z], rr.id, {
            amount: rr.amount,
            attributes: JSON.parse(rr.attributes),
            rK: (0, UL.b)(this.My).cantPickUpItem(Lr),
            size: rr.size,
            predictedAt: (0, At.d)().client.itemDropPrediction.onServerItemAdded(Lr)
          });
          const tr = this.createStateCallbacks(rr);
          for (const pr of Nt(Ct)) this.onItemFieldChange(Lr, pr, rr[pr]), this.addDetacher(Lr, this.listenForFutureChanges(tr, pr, (rr => {
            this.onItemFieldChange(Lr, pr, rr)
          })))
        })), this.roomStateCallbacks.items.FW(((rr, Lr) => {
          delete this.allItems[Lr], this.detach(Lr), (0, At.d)().client.itemDropPrediction.onServerItemRemoved(Lr), this.My.vY.qpr(Lr, this.My.vY.names.itemState) && this.My.vY.deleteEntity(Lr), (0, UL.b)(this.My).disposeEntity(Lr)
        }))
      }
      onItemFieldChange(rr, Lr, tr) {
        if (Lr in zt) {
          if (this.My.vY.qpr(rr, "itemState")) {
            const pr = this.My.vY.getState(rr, "smoothToServerPos");
            (0, Mt.setServerPositionAxis)(pr, zt[Lr], tr), (0, At.d)().client.itemDropPrediction.onServerItemMoved(rr)
          }
          return
        }
        if (!this.My.vY.qpr(rr, "itemState")) return;
        const pr = this.My.vY.getState(rr, "itemState");
        "amount" === Lr && tr !== pr.amount && (pr.creationTime = Date.now()), pr[Lr] = "attributes" === Lr ? JSON.parse(tr) : tr
      }
      dispose() {
        if (!this.oB) {
          this.oB = !0, this.My.off("beforeInputs", this.onFrame), this.My.off("ON", this.sH), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const rr of this.deferredSetups.values()) zL.l.unsubscribe(rr);
          this.deferredSetups.clear(), this.My.vY.rG(this.My.EX, this.My.vY.names.aY);
          for (const rr in this.allItems) this.My.vY.deleteEntity(rr), delete this.allItems[rr];
          for (const rr of [...this.detachers.keys()]) this.detach(rr);
          (0, UL.b)(this.My).clear();
          for (const rr of (0, At.d)().client.iterateEntityIds())(0, At.d)().client.disposeEntity(rr)
        }
      }
    }
    const Gt = [0, 0, 0];

    function Qt(rr) {
      if ("string" !== typeof rr) return;
      const Lr = rr.indexOf("|"),
        tr = -1 === Lr ? rr : rr.slice(0, Lr),
        pr = rp();
      return Object.hasOwn(pr, tr) ? pr[tr] : void 0
    }
    const Vt = new Set;
    const zt = {
      x: 0,
      y: 1,
      z: 2
    };
    let Ut = null;

    function rp() {
      return null !== Ut || (Ut = {
        ...Object.fromEntries(st.n.map((rr => {
          const {
            cC: Lr
          } = (0, dt.e)(rr);
          return [rr, Lr]
        }))),
        Pebble: Bt.c,
        Snowball: Bt.c,
        "Snowball Launcher": Bt.c,
        "Reinforced Pebble": Bt.c,
        Bullet: Bt.c,
        "Reinforced Ball": Bt.c,
        Ball: Bt.c,
        Mango: Bt.c,
        "Moonstone Orb": Bt.c,
        ...Object.fromEntries(pt.r.map((rr => [(0, xt.rc)(rr), Bt.c]))),
        Arrow: Bt.c,
        "Arrow of Speed": Bt.c,
        "Arrow of Poison": Bt.c,
        "Arrow of Slowness": Bt.c,
        "Arrow of Weakness": Bt.c,
        "Arrow of Knockback": Bt.c,
        "Arrow of Strength": Bt.c,
        "Arrow of Invisibility": Bt.c,
        "Arrow of Jumping": Bt.c,
        "Arrow of Defense": Bt.c,
        "Arrow of Instant Healing": Bt.c,
        "Arrow of Instant Damage": Bt.c,
        "Arrow of Regeneration": Bt.c,
        "Arrow of Haste": Bt.c,
        "Arrow of Shield": Bt.c,
        "Arrow of Double Jump": Bt.c,
        "Arrow of Heat Resistance": Bt.c,
        "Arrow of X-Ray Vision": Bt.c,
        "Arrow of Mining Yield": Bt.c,
        "Arrow of Brain Rot": Bt.c,
        "Arrow of Milk": Bt.c,
        Fireball: Bt.c,
        "Bouncy Bomb": Bt.c,
        RPG: Bt.c,
        "Obby RPG": Bt.c,
        "Super RPG": Bt.c,
        "Grenade Launcher": Bt.c,
        Iceball: Bt.c,
        Coconut: Bt.c,
        "Splash Speed Potion": Bt.c,
        "Splash Defense Potion": Bt.c,
        "Splash Strength Potion": Bt.c,
        "Splash Invisibility Potion": Bt.c,
        "Splash Jump Potion": Bt.c,
        "Splash Knockback Potion": Bt.c,
        "Splash Poison Potion": Bt.c,
        "Splash Speed Potion II": Bt.c,
        "Splash Defense Potion II": Bt.c,
        "Splash Strength Potion II": Bt.c,
        "Splash Jump Potion II": Bt.c,
        "Splash Knockback Potion II": Bt.c,
        "Splash Poison Potion II": Bt.c,
        "Splash Slowness Potion": Bt.c,
        "Splash Slowness Potion II": Bt.c,
        "Splash Weakness Potion": Bt.c,
        "Splash Weakness Potion II": Bt.c,
        "Splash Milk Potion": Bt.c,
        "Splash Instant Damage Potion": Bt.c,
        "Splash Instant Damage Potion II": Bt.c,
        "Splash Instant Healing Potion": Bt.c,
        "Splash Instant Healing Potion II": Bt.c,
        "Splash Regeneration Potion": Bt.c,
        "Splash Regeneration Potion II": Bt.c,
        "Splash Haste Potion": Bt.c,
        "Splash Haste Potion II": Bt.c,
        "Splash Shield Potion": Bt.c,
        "Splash Shield Potion II": Bt.c,
        "Splash Double Jump Potion": Bt.c,
        "Splash Heat Resistance Potion": Bt.c,
        "Splash X-Ray Vision Potion": Bt.c,
        "Splash Mining Yield Potion": Bt.c,
        "Splash Mining Yield Potion II": Bt.c,
        "Splash Brain Rot Potion": Bt.c,
        "Yellow Paintball Gun": Bt.c,
        "White Paintball Gun": Bt.c,
        "Red Paintball Gun": Bt.c,
        "Purple Paintball Gun": Bt.c,
        "Pink Paintball Gun": Bt.c,
        "Orange Paintball Gun": Bt.c,
        "Magenta Paintball Gun": Bt.c,
        "Lime Paintball Gun": Bt.c,
        "Light Gray Paintball Gun": Bt.c,
        "Light Blue Paintball Gun": Bt.c,
        "Green Paintball Gun": Bt.c,
        "Gray Paintball Gun": Bt.c,
        "Cyan Paintball Gun": Bt.c,
        "Brown Paintball Gun": Bt.c,
        "Blue Paintball Gun": Bt.c,
        "Black Paintball Gun": Bt.c,
        "Yellow Heavy Paintball Gun": Bt.c,
        "White Heavy Paintball Gun": Bt.c,
        "Red Heavy Paintball Gun": Bt.c,
        "Purple Heavy Paintball Gun": Bt.c,
        "Pink Heavy Paintball Gun": Bt.c,
        "Orange Heavy Paintball Gun": Bt.c,
        "Magenta Heavy Paintball Gun": Bt.c,
        "Lime Heavy Paintball Gun": Bt.c,
        "Light Gray Heavy Paintball Gun": Bt.c,
        "Light Blue Heavy Paintball Gun": Bt.c,
        "Green Heavy Paintball Gun": Bt.c,
        "Gray Heavy Paintball Gun": Bt.c,
        "Cyan Heavy Paintball Gun": Bt.c,
        "Brown Heavy Paintball Gun": Bt.c,
        "Blue Heavy Paintball Gun": Bt.c,
        "Black Heavy Paintball Gun": Bt.c,
        "Toxin Ball": Bt.c,
        "Splash Aura XP Potion": Bt.c,
        "Splash Aura XP Potion II": Bt.c,
        "Arrow of Aura XP": Bt.c,
        Firecracker: Bt.c,
        "Rainbow Firecracker": Bt.c,
        "White Firecracker": Bt.c,
        "Orange Firecracker": Bt.c,
        "Magenta Firecracker": Bt.c,
        "Light Blue Firecracker": Bt.c,
        "Yellow Firecracker": Bt.c,
        "Lime Firecracker": Bt.c,
        "Pink Firecracker": Bt.c,
        "Gray Firecracker": Bt.c,
        "Light Gray Firecracker": Bt.c,
        "Cyan Firecracker": Bt.c,
        "Purple Firecracker": Bt.c,
        "Blue Firecracker": Bt.c,
        "Brown Firecracker": Bt.c,
        "Green Firecracker": Bt.c,
        "Red Firecracker": Bt.c,
        "Black Firecracker": Bt.c,
        "Firecracker Pebble": Bt.c,
        "Rainbow Firecracker Pebble": Bt.c,
        "White Firecracker Pebble": Bt.c,
        "Orange Firecracker Pebble": Bt.c,
        "Magenta Firecracker Pebble": Bt.c,
        "Light Blue Firecracker Pebble": Bt.c,
        "Yellow Firecracker Pebble": Bt.c,
        "Lime Firecracker Pebble": Bt.c,
        "Pink Firecracker Pebble": Bt.c,
        "Gray Firecracker Pebble": Bt.c,
        "Light Gray Firecracker Pebble": Bt.c,
        "Cyan Firecracker Pebble": Bt.c,
        "Purple Firecracker Pebble": Bt.c,
        "Blue Firecracker Pebble": Bt.c,
        "Brown Firecracker Pebble": Bt.c,
        "Green Firecracker Pebble": Bt.c,
        "Red Firecracker Pebble": Bt.c,
        "Black Firecracker Pebble": Bt.c,
        "Blinding Pebble": Bt.c,
        Poop: Bt.c,
        "Wood Boomerang": Bt.c,
        "Stone Boomerang": Bt.c,
        "Iron Boomerang": Bt.c,
        "Gold Boomerang": Bt.c,
        "Diamond Boomerang": Bt.c,
        "Amethite Boomerang": Bt.c,
        "Magmasteel Boomerang": Bt.c,
        "Rubellite Boomerang": Bt.c,
        "Serpentite Boomerang": Bt.c,
        "Moonstone Boomerang": Bt.c,
        "67 Base Projectile": Bt.c,
        "67 Boosted Projectile": Bt.c,
        "Capitano Grenade": Bt.c,
        "Scatter Pellet": Bt.c,
        "Lucky Bomb": Bt.c,
        "Unlucky Bomb": Bt.c,
        "Swap Orb": Bt.c,
        Mesh: Dt,
        AudioEntity: Jt
      }), Ut
    }
  },
  41373: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      e: () => Cr
    });
    var pr = tr(674),
      sr = tr(39949);
    const Kr = 4e4;
    class Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = rr, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(rr, Lr, tr) {
        const Kr = (0, pr.db)(rr),
          Cr = (0, pr.db)(Lr),
          br = (0, pr.db)(tr),
          kr = this.now();
        if (Kr !== this.lastChunkX || Cr !== this.lastChunkY || br !== this.lastChunkZ) {
          this.lastChunkX = Kr, this.lastChunkY = Cr, this.lastChunkZ = br, this.lastChunkId = (0, sr.d)(Kr, Cr, br), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, kr);
          for (const [rr, Lr] of this.editedAt) {
            if (Lr >= kr - 3e5) break;
            this.editedAt.delete(rr)
          }
        } else this.editedAt.set(this.lastChunkId, kr)
      }
      chunksEditedSince(rr) {
        const Lr = [];
        for (const [tr, pr] of this.editedAt) pr >= rr && Lr.push(tr);
        return Lr
      }
    }
  },
  41409: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => BL,
      f: () => dL,
      g: () => nL,
      k: () => IL
    });
    var pr = tr(2587),
      sr = tr(10196),
      Kr = tr(38884),
      Cr = tr(38889),
      br = tr(1660),
      kr = tr(38562),
      Sr = tr(41327),
      Rr = tr(41314),
      Nr = tr(2704),
      yr = tr(40114),
      qr = tr(41417),
      Br = tr(1378),
      ar = tr(375),
      er = tr(33),
      Zr = tr(2266),
      vr = tr(107),
      wr = tr(50),
      xr = tr(2309),
      jr = tr(2203),
      gr = tr(4416);
    class cr {
      constructor(rr) {
        this.storeForMs = rr, this.clicks = new gr.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const rr = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < rr;) this.clicks.dequeue()
      }
      getNumClicksInMs(rr) {
        let Lr = 0;
        return this.clicks.forEach((tr => {
          tr > Date.now() - rr && Lr++
        })), Lr
      }
      getMaxClickSeparationInMs(rr) {
        if (0 === this.clicks.size) return this.storeForMs;
        let Lr = 0,
          tr = Date.now() - rr;
        this.clicks.forEach((pr => {
          pr < Date.now() - rr || (Lr = Math.max(Lr, Math.abs(pr - tr)), tr = pr)
        }));
        const pr = Math.abs(Date.now() - tr);
        return Math.max(Lr, pr)
      }
    }
    class lr {
      constructor(rr) {
        this.storeForMs = rr, this.clickDownDurations = new gr.c
      }
      registerClickDownDuration(rr) {
        this.clickDownDurations.enqueue({
          dur: rr,
          atTime: Date.now()
        });
        const Lr = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < Lr;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(rr) {
        if (rr > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let Lr = 0,
          tr = 0;
        return this.clickDownDurations.forEach((pr => {
          pr.atTime > Date.now() - rr && (Lr++, tr = Math.max(tr, pr.dur))
        })), `${Lr}:${tr}`
      }
    }
    var fr = tr(38707),
      ur = tr(41420),
      Hr = tr(26),
      Er = tr(2600),
      Yr = tr(1516),
      Fr = tr(3638),
      ir = tr(5568),
      nr = tr(144),
      Dr = tr(40382),
      Tr = tr(40635),
      Jr = tr(674),
      Wr = tr(38701),
      Pr = tr(12),
      or = tr(10657),
      Or = tr(1362),
      Ar = tr(192),
      dr = tr(41428),
      Ir = tr(41430),
      Xr = tr(41438),
      Mr = tr(40417),
      hr = tr(41452),
      mr = tr(40317),
      Gr = tr(4962),
      Qr = tr(1864),
      Vr = tr(3672),
      zr = tr(4217),
      Ur = tr(38535),
      rL = tr(38539),
      LL = tr(41445),
      tL = tr(40184);
    const pL = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function sL() {
      var rr, Lr;
      return !(null === (rr = (0, Er.d)().client) || void 0 === rr || null === (Lr = rr.freeCameraController) || void 0 === Lr || !Lr.movesFly())
    }

    function KL(rr) {
      const Lr = rr.on.bind(rr);
      rr.on = (rr, tr) => {
        xr.z.has(rr) ? Lr(rr, tr) : Lr(rr, (Lr => {
          var pr;
          return null !== (pr = (0, Er.d)().client) && void 0 !== pr && pr.isReplayMode() ? function(rr) {
            return rr in pL
          }(rr) && sL() ? tr(Lr) : void 0 : tr(Lr)
        }))
      }
    }
    const CL = 5e3,
      bL = 1;
    let kL, SL = bL,
      RL = 0;
    const NL = !0;
    let yL = NL;
    Zr.e.subscribe("_ignoreBasicBoards", (rr => {
      yL = rr
    })), (0, pr.onGameReset)((() => {
      yL = NL
    }));
    let qL = null;
    const BL = () => qL;
    let aL, eL, ZL;
    var vL, wL, xL, jL, gL, cL, lL, fL, uL;
    const HL = [2, 0, 1, 118, 3, 207, 139, 7, "e", 6, 5, 8, 255, "length", "undefined", void 0, 168, 235, 63, "fromCodePoint", 12, "push", 24, 40, "b", 206, 98, 137, 230, 91, 192, 8191, 88, 13, 14, "c", "d", "a", 238, 226, "i", 27, 107, 249, !1, null, !0, 54, 205, 133, "f", 225, "h", 229, 9];

    function EL(...rr) {
      return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = function(...rr) {
        for (iL(rr[HL[13]] = HL[2], rr[-HL[5]] = 'qO}UdIa57w1oR2jpxZ9fz~:ST!"Hb(FWY/E4l&DX@<={80yM;rCi6.#Jc_BkA>N`?$LhKvt^[s%Qn3mVPgG])+u*,|e', rr[HL[0]] = "" + (rr[HL[1]] || ""), rr[HL[4]] = rr[HL[0]].length, rr[HL[10]] = [], rr[HL[8]] = HL[1], rr[HL[9]] = HL[1], rr[HL[7]] = -HL[2]), rr[-HL[3]] = HL[1]; rr[-HL[3]] < rr[HL[4]]; rr[-HL[3]]++)
          if (rr[HL[6]] = rr[-HL[5]].indexOf(rr[HL[0]][rr[-HL[3]]]), rr[HL[6]] !== -HL[2])
            if (rr[HL[7]] < HL[1]) rr[HL[7]] = rr[HL[6]];
            else {
              iL(rr[HL[7]] += rr[HL[6]] * HL[29], rr[HL[8]] |= rr[HL[7]] << rr[HL[9]], rr[HL[9]] += (rr[HL[7]] & HL[31]) > HL[32] ? HL[33] : HL[34]);
              do {
                iL(rr[HL[10]].push(rr[HL[8]] & HL[12]), rr[HL[8]] >>= HL[11], rr[HL[9]] -= HL[11])
              } while (rr[HL[9]] > HL[7]);
              rr[HL[7]] = -HL[2]
            } return rr[HL[7]] > -HL[2] && rr[HL[10]].push((rr[HL[8]] | rr[HL[7]] << rr[HL[9]]) & HL[12]), YL(rr[HL[10]])
      }(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
    }

    function YL(...rr) {
      return rr[HL[13]] = HL[2], typeof jL !== HL[14] && jL ? (new jL).decode(new gL(rr[HL[1]])) : typeof cL !== HL[14] && cL ? cL.from(rr[HL[1]]).toString("utf-8") : uL(rr[HL[1]])
    }

    function FL() {}

    function iL() {
      iL = function() {}
    }

    function nL(rr) {
      function Lr() {
        return rr.vY.csr(rr.EX)
      }
      KL(rr.inputs.down), KL(rr.inputs.up);
      for (const pr of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const Lr = (Lr, tr) => {
          var sr, Kr;
          if (sL()) {
            var Cr;
            const sr = pL[pr];
            var br, kr;
            if (sr) null === (br = (0, Er.d)().client) || void 0 === br || null === (kr = br.freeCameraController) || void 0 === kr || kr.handlefreeCamKeyPress(sr, Lr, tr);
            return void(tr || null !== (Cr = (0, Er.d)().client) && void 0 !== Cr && Cr.isReplayMode() || (rr.vY.Fsr()[pr] = !1))
          }
          if (null !== (sr = (0, Er.d)().client) && void 0 !== sr && null !== (Kr = sr.freeCameraController) && void 0 !== Kr && Kr.isKeyPressOverriden(Lr)) return;
          rr.vY.Fsr()[pr] = tr
        };
        rr.inputs.down.on(pr, (rr => Lr(rr, !0))), rr.inputs.up.on(pr, (rr => Lr(rr, !1)))
      }
      rr.inputs.down.on("crouch", (() => {
        if (sL()) return;
        if (!rr.nH.canCrouch) return;
        const Lr = rr.vY.Fsr();
        Hr.d.get("clientEscMenuOptions").crouchIsToggle && (Lr.crouchToggled = !Lr.crouchToggled && !Lr.padSneakToggled), Lr.padSneakToggled = !1
      }));
      const tr = () => {
        const rr = Lr();
        rr.isGun() && rr.inaccuracyCalculator.jump()
      };
      rr.inputs.down.on("jump", (rr => {
        sL() || (tr(), aL(rr))
      }));
      for (const pr of xr.l) rr.inputs.down.on(pr, (rr => {
        var Lr, tr;
        null !== (Lr = (0, Er.d)().client) && void 0 !== Lr && null !== (tr = Lr.freeCameraController) && void 0 !== tr && tr.handlefreeCamKeyPress(pr, rr, !0) && (rr.preventDefault(), rr.stopPropagation())
      })), rr.inputs.up.on(pr, (rr => {
        var Lr, tr;
        null !== (Lr = (0, Er.d)().client) && void 0 !== Lr && null !== (tr = Lr.freeCameraController) && void 0 !== tr && tr.handlefreeCamKeyPress(pr, rr, !1) && (rr.preventDefault(), rr.stopPropagation())
      }));
      rr.inputs.down.on("recordGame", (() => {
        var rr, Lr;
        null === (rr = (0, Er.d)().client) || void 0 === rr || null === (Lr = rr.gameRecorder) || void 0 === Lr || Lr.toggleRecording()
      })), rr.inputs.down.on("recordClip", (() => {
        var rr, Lr;
        (0, fr.c)() || null === (rr = (0, Er.d)().client) || void 0 === rr || null === (Lr = rr.gameRecorder) || void 0 === Lr || Lr.saveClip()
      }));
      for (const pr of xr.z) rr.inputs.down.on(pr, (() => {
        var rr;
        if ((0, ur.d)()) return;
        if ("replayViewerOpen" === pr) return void er.l.qN("replayViewer|requested", "toggle");
        const Lr = null === (rr = (0, Er.d)().client) || void 0 === rr ? void 0 : rr.gameReplayer;
        ((0, fr.c)() || null !== Lr && void 0 !== Lr && Lr.isReplayMode()) && (null === Lr || void 0 === Lr || Lr.handleAction(pr))
      }));
      const br = new cr(3e4),
        yr = new lr(4e4);
      let qr = 0;
      const wr = rr => {
          let Lr = 0,
            tr = null;
          const pr = Lr => null !== Lr && Lr === tr && (tr = null, rr(), !0);
          return {
            press: () => (Lr++, (0, dr.c)() || (pr(tr), tr = Lr), Lr),
            owns: rr => rr === tr,
            release: pr
          }
        },
        gr = (rr, tr) => {
          tr && IL(Br.d.TouchDownFirePrimary), rr ? or() : ((0, Tr.e)(), Lr().xKr()), tr || IL(Br.d.DownFirePrimary), dL(!0), br.click();
          const sr = br.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Kr = br.getMaxClickSeparationInMs(1e4) < 20,
            Cr = br.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (sr || Kr || Cr) {
            let rr;
            if (sr) rr = 30;
            else if (Kr) rr = 50;
            else {
              if (!Cr) throw new Error("???");
              rr = 70
            }(0, pr.sendColyMessage)(Nr.sk, rr)
          }
        },
        ir = new Ir.c,
        nr = wr((() => {
          Ir.c.stopRunning();
          const rr = Date.now() - qr;
          yr.registerClickDownDuration(rr), Lr().ZKr(), IL(Br.d.UpFirePrimary), dL(!1);
          const tr = yr.clickDownDurationsCheck(4e4);
          (0, pr.sendColyMessage)(Nr.Mg, tr)
        }));
      let Dr = 0;
      rr.inputs.down.on("primary-fire", (function(rr) {
        Dr = nr.press(), nr.owns(Dr) && (qr = Date.now(), Math.abs(performance.now() - rr.timeStamp) > 5e3 || (gr(rr.altKey, "changedTouches" in rr), aL(rr)))
      })), rr.inputs.up.on("primary-fire", (function(rr) {
        nr.release(Dr) && aL(rr, !0)
      }));
      const Jr = () => {
          Lr().Cyr(), IL(Br.d.DownFireSecondary), dL(!0), rr.ztr && !rr.ztr.position && (0, Rr.j)()
        },
        Wr = wr((() => {
          Lr().eKr(), IL(Br.d.UpFireSecondary), dL(!1)
        }));
      let Pr = 0;
      rr.inputs.down.on("alt-fire", (function(rr) {
        Pr = Wr.press(), Wr.owns(Pr) && (Jr(), aL(rr))
      })), rr.inputs.up.on("alt-fire", (function(rr) {
        Wr.release(Pr) && aL(rr, !0)
      }));
      const or = () => Lr().Ryr();
      rr.inputs.down.on("mid-fire", (() => {
        (0, dr.c)() || or()
      }));
      const hr = rr => {
          (0, pr.sendColyMessage)(Nr.Zh, rr, !0)
        },
        kL = rr => {
          (0, pr.sendColyMessage)(Nr.bi, {
            GS: rr,
            QS: NL()
          }, !0)
        };
      for (const pr of ["SpecialAction1", "SpecialAction2"]) rr.inputs.down.on(pr, (() => {
        hr(pr)
      })), rr.inputs.up.on(pr, (() => {
        kL(pr)
      }));
      const RL = () => {
        const rr = Lr();
        rr.isGun() && rr.reload(Date.now())
      };
      rr.inputs.down.on("ReloadGun", RL);
      const NL = () => {
        let Lr = "a";
        return rr.physics.testSolid.toString().includes("Nq") || (Lr = "b"), Lr
      };
      rr.inputs.down.on("OpenInventory", (rr => {
        (0, Qr.F)() || rr.preventDefault(), (0, Qr.Q)(rr, "inventory", (0, Xr.e)((0, Er.g)()))
      })), rr.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const yL = rr => {
        er.l.qN("DropItemKeyPressed", rr)
      };
      rr.inputs.down.on("DropItem", (() => {
        yL(rr.vY.Fsr().crouch)
      })), rr.inputs.down.on("OpenShop", (Lr => {
        (0, fr.c)() || "inGame" === Hr.d.get("gameState") && (0, Qr.P)(Lr, ar.o.SHOP, !(0, sr.d)(rr.nH.shopInfo))
      })), rr.inputs.down.on("OpenLobbyLeaderboard", (Lr => {
        (0, fr.c)() || "inGame" === Hr.d.get("gameState") && (0, Qr.U)(Lr, (0, LL.d)(rr.nH), (0, Vr.t)())
      })), rr.inputs.down.on("HideUi", (() => {
        er.l.qN("showUi", !1)
      })), rr.inputs.up.on("HideUi", (() => {
        er.l.qN("showUi", !0)
      }));
      const BL = rr => {
        0 === rr && (rr = 10), er.l.qN("setSelectedInventorySlotI", rr - 1), er.l.qN("numkeyPressed", rr)
      };
      for (let pr = 1; pr <= 10; pr++) rr.inputs.down.on("HotBarSlot" + pr.toString(), (() => {
        BL(pr)
      }));
      rr.inputs.down.on("OpenTasksAndLeaderboard", (Lr => {
        const tr = (0, Vr.v)();
        tr ? (0, Qr.V)(Lr, !0, tr) : (0, Qr.Q)(Lr, "retentionFeatures", !(!rr.nH._tasks && !rr.nH._availableLeaderboards))
      })), rr.inputs.down.on("OpenCodeEditor", (Lr => {
        (0, Qr.V)(Lr, (0, Fr.b)((0, Yr.b)()), (() => {
          (0, Fr.d)(rr.vY.ZH(rr.EX))
        }))
      })), rr.inputs.bind("ToggleFullCoordinateOverlay", "F3"), rr.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        er.l.qN("toggleFullCoordinateOverlay")
      }));
      const ZL = () => {
        (0, Er.d)().client.cameraController.swapCameraZoom()
      };
      rr.inputs.down.on("SwapCameraZoom", ZL), rr.inputs.down.on("OpenInviteLink", (rr => {
        (0, Qr.Q)(rr, "inviteLink", vr.featureFlags.canUseInviteLinks)
      })), rr.inputs.bind("Y", "KeyY"), rr.inputs.down.on("Y", (rr => {
        (0, fr.c)() || er.l.qN("YKeyPressed")
      })), rr.inputs.bind("X", "KeyX"), rr.inputs.down.on("X", (rr => {
        (0, fr.c)() || er.l.qN("XKeyPressed")
      })), rr.inputs.down.on("OpenEmoteWheel", (() => {
        er.l.qN("requestEmoteWheelHoldOpen")
      })), rr.inputs.up.on("OpenEmoteWheel", (() => {
        er.l.qN("requestEmoteWheelHoldRelease")
      })), rr.inputs.down.on("Zoom", (() => {
        "inGame" === Hr.d.get("gameState") && (0, Er.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), rr.inputs.up.on("Zoom", (() => {
        (0, Er.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), DL();
      const vL = rr => function() {
        return eL(), rr(...arguments)
      };

      function wL(rr) {
        "inGame" !== Hr.d.get("gameState") || (0, Qr.v)() || (er.l.qN("ctrlCrouchWithoutFullscreen"), rr.preventDefault())
      }
      qL = {
        primaryFireDown: vL((rr => {
          const Lr = nr.press();
          return nr.owns(Lr) && (qr = Date.now(), gr(!1, !1), rr && ir.start()), Lr
        })),
        primaryFireUp: vL((rr => {
          nr.release(rr)
        })),
        altFireDown: vL((() => {
          const rr = Wr.press();
          return Wr.owns(rr) && Jr(), rr
        })),
        altFireUp: vL((rr => {
          Wr.release(rr)
        })),
        jumpDown: vL(tr),
        specialActionDown: vL(hr),
        specialActionUp: vL(kL),
        reloadGun: vL(RL),
        dropItem: vL(yL),
        swapCameraZoom: vL(ZL),
        zoom: vL((rr => {
          (0, Er.d)().client.cameraController.setZoomKeyHeld("pad", rr)
        })),
        pickBlock: vL(or)
      }, rr.inputs.down.on("ctrlCrouch", wL), rr.inputs.up.on("ctrlCrouch", wL), rr.inputs.bind("ctrlCrouch", "ControlLeft");
      const xL = rr => {
        "inGame" === Hr.d.get("gameState") && rr.ctrlKey && !(0, Qr.v)() && rr.preventDefault()
      };
      document.addEventListener("keydown", xL), document.addEventListener("keyup", xL), document.addEventListener("keypress", xL), rr.inputs.bind("Alt", "AltLeft", "AltRight"), rr.inputs.down.on("Alt", (rr => {
        rr.preventDefault()
      }));
      const jL = Lr => (0, mr.k)(rr, Lr),
        gL = Lr => (0, mr.m)(rr, Lr),
        cL = [0, 0, 0],
        lL = [0, 0, 1];
      rr.on("afterRender", (Lr => {
        rL.l.frame(Lr, rr.camera.heading, rr.camera.pitch, rL.g.drawn), (0, Kr.d)(rr.camera.heading), (0, Cr.g)(rr.camera.heading), (0, mr.o)(rr, cL, lL), (0, Er.d)().client.triggerGameCallback("onAfterRender", Lr, {
          cameraHeading: rr.camera.heading,
          cameraPitch: rr.camera.pitch,
          cameraPosition: cL,
          cameraDirection: lL,
          tanHalfFovX: (0, mr.d)(rr),
          tanHalfFovY: Math.tan(rr.PN.nrr().fov / 2),
          screenBandPct: {
            x: Gr.d,
            y: (0, Gr.m)()
          },
          projectWorldPosToScreenPos: jL,
          projectWorldPosToViewport: gL
        })
      })), rr.camera.hA = (0, Ur.startLookDebug)("js"), rr.inputs.yX = Ur.noteLookDroppedCopy, (0, zr.t)("remesh") && (0, tL.i)(rr), rr.on("beforeInputs", (() => {
        if ((0, ur.d)()) return rr.inputs.K9.dx = 0, void(rr.inputs.K9.dy = 0);
        if (rr.camera.K9.dx += rr.inputs.K9.dx, rr.camera.K9.dy += rr.inputs.K9.dy, 0 !== rr.inputs.K9.dx || 0 !== rr.inputs.K9.dy) {
          rr.vY.getState(rr.EX, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        rr.inputs.K9.dx = 0, rr.inputs.K9.dy = 0
      }));
      let fL = 0;
      const uL = [0, 0, 0],
        HL = [0, 0, 0],
        EL = {
          base: uL,
          max: HL
        },
        YL = rr => {
          const Lr = Ar.i.droppedBlockSize / 2;
          return [0, 1, 2].every((tr => rr[tr] >= uL[tr] - Lr && rr[tr] <= HL[tr] + Lr))
        };
      rr.on("ON", (function(Lr) {
        er.l.qN("noaTick", Lr);
        const tr = (0, Er.d)().client;
        if (tr.triggerGameCallback("ON", Lr), tr.isClientGameSessionActive()) try {
          Sr.d.ON(Lr)
        } catch (Cr) {
          console.error("Error ticking audio entities", Cr)
        }
        if (!rr.vY.jsr(rr.EX).isAlive) return;
        Date.now() - fL > 9e3 && (! function() {
          const rr = (0, Er.g)();
          "number" === typeof rr.nH.speedMultiplier && "number" === typeof rr.nH.jumpAmount && (0, pr.sendColyMessage)(Nr.Ai, {
            fC: (0, Or.e)(rr.nH.speedMultiplier),
            uC: (0, Or.c)(rr.nH.jumpAmount),
            HC: (0, Or.e)(rr.nH.crouchingSpeed),
            YC: (0, Or.e)(rr.nH.walkingSpeed),
            FC: (0, Or.e)(rr.nH.runningSpeed),
            iC: (0, Or.c)(rr.Xtr),
            nC: rr.vY.Fpr(rr.EX).jumpForce,
            DC: rr.vY.A4(1).width,
            TC: rr.vY.A4(1).height,
            JC: rr.vY.y_(1).JC
          }, !0)
        }(), fL = Date.now());
        const sr = rr.vY.Fsr();
        if ((sr.jump || sr.forward || sr.backward || sr.left || sr.right || sr.sprint) && er.l.qN("usedKeyboard"), rr.vY.Ksr(rr.EX) && !0 === rr.nH.canPickUpItems) {
          const Lr = rr.vY.ZH(rr.EX),
            tr = (0, jr.q)(SL),
            sr = (0, jr.t)(SL);
          uL[0] = Lr[0] - tr, uL[1] = Lr[1] - .6 * sr, uL[2] = Lr[2] - tr, HL[0] = Lr[0] + tr, HL[1] = Lr[1] + Ar.i.xZ + .6 * sr, HL[2] = Lr[2] + tr;
          const Kr = rr.vY.eRr(EL, rr.vY.names.autoRotate),
            {
              itemDropPrediction: Cr
            } = (0, Er.d)().client,
            br = pr.offlineInputReplay.holdsInput();
          if (Kr.length > 0)
            for (const Sr of Kr) {
              const Lr = rr.vY.getState(Sr, "itemState");
              if (void 0 === Lr || Date.now() - Lr.creationTime < 500) continue;
              let tr = Sr,
                sr = null;
              if (Lr.rK) {
                const rr = Cr.pickupTarget(Sr, YL, br);
                if (null === rr) continue;
                ({
                  uR: tr,
                  YR: sr
                } = rr)
              }
              const Kr = rr.vY.getState(tr, "itemState");
              if (Kr.rK && null === sr) continue;
              let yr = 0,
                qr = null,
                Br = !1;
              if (0 === Kr.amount) Br = !0;
              else {
                const {
                  amountPickedUp: Lr
                } = rr.vY.psr(rr.EX).pickUpItem({
                  name: Kr.name,
                  typeObj: Kr.typeObj,
                  amount: Kr.amount,
                  attributes: Kr.attributes
                });
                if (yr = Lr, 0 === yr) continue;
                qr = Mr.e.pickUp(Kr, yr), Kr.amount -= yr, Kr.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Kr.amount ? Br = !0 : Kr.creationTime = Date.now() + CL
              }
              const ar = (0, Er.d)().client.inventoryPrediction.record(qr);
              (0, pr.sendColyMessage)(Nr.Rh, {
                uR: null === sr ? tr : "",
                HR: yr,
                ER: Rr.f,
                WC: ar,
                YR: sr
              }, !0), Br && (br && Cr.onPickedUpOffline(tr, ar, sr), null === sr && rr.vY.deleteEntity(tr));
              kr.c.play("pickUp", Ar.i.pickupSoundVol).rate(1 + Math.random() * Ar.i.pickupSoundRateVariation)
            }
        }
        if (!rr.vY.Gpr(rr.EX)) return;
        const Kr = rr.inputs.K9.Wpr;
        if (0 !== Kr) {
          const Lr = Kr > 0 ? 1 : -1;
          rr.inputs.state["mid-fire"] || rr.inputs.state.Alt || !rr.nH.useInventory ? (rr.inputs.state["mid-fire"] && er.l.qN("requestEmoteWheelClose"), (0, Er.d)().client.cameraController.handleScrollZoom(Lr)) : er.l.qN("ScrollInventorySlot", Lr)
        }
      })), Zr.e.subscribe("droppedItemScale", (rr => {
        SL = "number" === typeof rr && isFinite(rr) ? rr : bL
      }))
    }

    function DL() {
      const rr = (0, Er.g)();
      if (rr)
        for (const Lr in xr.u) {
          rr.inputs.unbind(Lr);
          for (const tr of xr.u[Lr]) rr.inputs.bind(Lr, tr)
        }
    }
    iL(vL = {}, wL = ["E%LYm%q", "]0Jw$[w5X2:;)4~bd##WdNMO#fIKGrX!|cd5sV#}+BY$|A7D>N@rU[#}U", "Jk630`i5no%3JHPXw(EiVDm@bkxKOA^Wr^vJb", 'vNOHHs3vA7sPI;uEDwLY|n_+QoD1r[n"U`C72', "#U@FW^!4Z9&T3lq{[q", "k$>5PlK9LwWJcUaf=(t^EPDPJ2b;SjN=oYS/,]|SyL~;|l0XpO", "t;raq%}7ZRnrTMwf@^usmCW<A$oJkj#b^ZG7pn52,$fGO", "`#6%sA*ZW`u(SCWFGts#)N,y2kc5/[=!4a4(F^s_4#uh@H+bf@|iKVq", "F$[rfNq", "VbYsytABMLfVB!2fI^|7o%1T^2r", 'K0@aRv=?GAdKokFF%cRJ$[QOI#+%=2zE>@a5^Vr4a1NcC2%!""Fd', "@iGipCwQcB}x)pu@fA{(VvL9fR|?6pLZ#U>W~@q", "&A^w7AM+Y9CnfUo", 'zz&1Iv!4Lw6b3dwW!SuW@QvvxAbH0;@"RO', '8Kl3MKo<ppxSagqSkKWwn]+4(kV`X"F4E(s#rcal}ppF]}', "^a0%9glTwBcj)kT=`&}", 'zz!HVNO.RkRKZ[x"2`(%vJ%@;`CLsT!b~^}', "odSw~n$<7$699I", "5#5wMG!MMc}x9IY9tNE[plJ59A;sx^OS", "f#Tw8`4`PAqKj>ubz(7a9]=@1jo;@kEFDUYr^J_Oa2cn^D3Hc^}", "X_8%~+{4oz^AO", "^oN6xgZ!Z_$j6UPH?@d%g0O2Qo", '^ZFJun}l4#(BHj/Z[$n3"kTlAcVh(I', '}Lu^(>17CR1U@]$&EiZQ8K2<y7d>L2Rf>#.WqlET0jV.=&ZH"$ur~^BTI', "g&Omnl2O/9@PggnDJ_D6U.B@ZA<P2;8Xf^[r|_uK3oh3QD%!SaFd3]q", "XNwm5%;@RNi~@Ui<", "4;)(lKIOA.5iVjv9zy.W]kZM)_vtSCk=eX.5", "}r@a!@/vVpW14j_(`ZwHXGMO", '}L5FVgw!m7;nkD+@8RKI(619>9)3Et"lj@*bE+Xgg`CWLr{Xr&}', "NN%(,khO", '(KGIWsh_]RWB/xs"kK05/sqlG_qaO[FZYwVd', "Fw6(OXv2vBwzUD{Dk$h(hEifgwl[d[2", 'R_%YTkERiA@Ur[$&VkSni`o.@z}GAkp"_ZtJqASvDBYW%v$SO#GI7l7l7$>kO', "IS01~]@6O#Sz$;W=O~C[FMw5qAF6aIESAbaJOuKya", '{"a6VN1tJ2isC&A=s$[rTnYFm./H;H3X%;SmtN^2y7fV_x+<rq', 'yw/i"D45a2LrQjK&`#41', ",zi[MG[a)?YNVDwfL;5aoC~2sZ", '?E`nkt!5:fCs[l[D`;Vb"kE}F`~nW^`SBj#J_3)6r`5QJHNSsaU', ",UrHAtQO", "{i0d8ccFyoRxlUEl:@Sw/M}F/9|%W}*xY#65v[Ely7", 'B@TrQv"lHZdMD2@&uUN54#Z!URq^kUoz6i7#RCq', "7KWw+6Qva1", "2@ZFNEr52L].kj*@j`;iUyj7/RUiaIy@ck}", "_k_ilmq", "@au^e_^(T$@;=2vfCiD5+kERx~HJ2[?=!(tJ`yN9M`J`pDD!4(qaH", "Da7FqB*<S??tqAc=5YuWk.r2MRi", '6;tb1Cffz?[PhH^f6Rc#9l"Fo$yNE&OTyN^dTkq', "&S#5IEh(d", 'I"Vw^C*+@z<Jzkx@p{v5(>*4V7^dqpq(YK}', '8K,s5VzP6?}Q2>pHy"=Y.Xg5i?GhjIFSdLVbvV:Tv2V.1&<W', "fAOm{c#FO9lWE!FFA^4Y!mPR!$wwhD4W+kLIVC(fM~Br7H9z~O", "xiKCqV<+;R(5/x.baAK(%gvSeN6n0>w", 'Z_gij%86bj8N]tOW&Aa5fk}7zwG9{ju<Vov"a%ERkkbv7^bl.Rb(R', '%oCY/KjlV`TJ{}F49RTF/>f4o$4T@]z@yz;#P^z}U?YV&[5WL@O#oNGRN7"', "~YwHaAg2CAdMuv*Es=,rUV|S5", "&ADwtA^v4wgp)M{DjY(W%l&MTzRQGr!SadhI)Ni2|N%9^tZHWO", "^UDbKlYR`A*(bMT4es;ry>G@Ow/Uagjz0i0%6316b$scO", "%k65N)wft?+R#&YSj@:b*^05OLLs:DS4DaXwYkD9p9ct!gbFviRWR", "XRL7l#$Sd2/", "Fy4(@PDFBz;rKH.H+!EQK%s(q9CPE!zENEh.vJ<5LRE[WU", '3WSw4>nB)?ZNC2vW1@Ys7ge6HNMdjgx"*a"QXQO!9`n9Qt4Z)jK.P^q', "VkB7VDI2P.@s8;c=F_y6.i?u71", 'A^KJ4sSMbk>9}!0"XNXrfko!&29Vo}%WTij/cy~f`p(EJB^DCq', "V&Xr<&J58./[q", '}LXFW6KTK2"$AkJ4.^L.MKV(HkBcuvKF{aMb2', "rE3%q[vva?Ua4C)@ut_#nvR9ufR>D>X&]t.6zNq", "xAm^ciI5y.9EqpG@xiG.=sq", 'Gtg7W#JMxR]7=!^!{K>6~^_QqA~WOl"<0a]Y3CQ`M~az&d', "#E`d:CSvm7K9lH+@=RS6{c6y4_$!^BOSecH1*6RTRk6d]ti<q#cs,6[6U", "4i&1&K=}v?,([URD3aU", '8^v1&&FP0o37H}_=X#ci]^|V.2Oa@Hf@9R|a7Jg<^25a#rQ"k$7Q~', "i&`dIlXg7zUx(x!(7R*d^lP@q9U2bMH==_4Yf", "pY~%/Pa7+?kP8kPE2dDb84{2y~H1UGkZ7rwH!MC6wzrcUG$S#a:JZ6_(LpD", "3N4%dA|ZLfc4cpv9?S}", "Li;HUg3<]fqm5U*EDK61WsJMiAVrI[lTULS#<sx6Ew@J5D49$;S6z", "?sFW)D+S%k}E@HSExALI?Jk24R=5]j$F?b6%HkO!wZ1z[kQX9R}", "gcFW>Xo<a", 'wSEiZ]!g5JfazpR"sKN5^v*Zm`@6sTDWuXsiJX]5QN_', ".E?w/Mp!?`Ns`j.4hS@#^Cb7>.5Vhj?Za%^nD+$25", "eo*6l#ET`AR2ijrEKN%iitw!b$oH_dRD6^<Y4s/_1J9F2xOlZaU", 'Z"Q(pC^2WpjH{jx@Kaca:', "5^WsaVs<V`s.dU7!l(Sbg^!(MpKAVDlDH#h7P6q", "3c5FLNO<{cDn~A`Zk$QI)DGB]#;", "ek?w7C`i&2Qr{D:E", "|k~5U%wfj~R;4B4F4;m5v;8y7z=ZgP+@cUj5&PGBE#>cYk6@jp@w", "bKh1*^=y8ZH[KUX&cS?wBAff%zB6egr@mq", "0ZXbC3IQtB[4&dWZl{&1<s[TO9#9)]7fmkv5", '3$2n1u1Fq_lVv2rH1`v"E#`2rA7SdHvTBER%b+KRaJLj%v~4Ak9i"+2O', "=aSdslE?O_t4L!>=BNb(UEdFI", "ub{3|k,EO_Uwv[GEJ#}", 'RdTwsN}=A7@sX}qSGiH1u_zy<Zgyp"%"EA:d', "F#qQeD(MF9Cj_;1", "sWX6quJ5$RD1O", "*ixQ^AI.ORB~?HkSGUSrA.g5jpaE{GKDq`^#xJvSy7qawAk=9_cw", "{i/[mN%uqL.", "~pZiVJ|4CfgpiBdTb&EHfN?yI", 'TSA(J)[9IBD1P]p"aO', "gUA1wVq", '*ZTaaVuu~fn%Vj%XR"y5:', "dLL.p]f5I", "&Uk3l>gO(9#WXtZ@%$DrkE%aMLPY%g4&q_vJWs<5=jk6:>7", "[cK.r)Ylq93y=2Flx{F6`ASMxAoJJtw", "6E[r+v.(6fDb?HZzms21cBJ2~BqG4DtTmZrHX#;}", "e7d%}ykSrL0~kjaf.i}", "bp^rlKU2{N`4n^):^z&1U[h_kN7$*}~@JK#6dE8@eZI}y&$l+W)I?X?al?#", "{Rtn9vR7;`g!UGO{U_D6e]!58j8L8HGH3k5#4#wO", 'DSJnqyPT}w$PfG{D6"YaF6q', "yaydavNa{$IS]j,:@Z}", '2~9KXA"<', "iKi1iiA}", "BhQ?Jeqy", "Lmpopr$y", "<cE_^TSC", "`Wq$%b)3", "}v:~_@,3", "OM7Vy@D", "WF:~~@#3", "?(X60rLu", "dW|bW&eS", "BuxE", "gyc`Gnwe"]), iL(xL = function() {
      var rr, Lr, tr, pr = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      iL(rr = void 0, Lr = []);
      try {
        iL(rr = Object, Lr[HL[21]]("".__proto__.constructor.name))
      } catch (gL) {}
      rr: for (tr = HL[1]; tr < pr[HL[13]]; tr++) try {
        var sr;
        for (rr = pr[tr](), sr = HL[1]; sr < Lr[HL[13]]; sr++)
          if (typeof rr[Lr[sr]] === HL[14]) continue rr;
        return rr
      } catch (gL) {}
      return rr || this
    }() || {}, jL = xL.TextDecoder, gL = xL.Uint8Array, cL = xL.BN, lL = xL.String || String, fL = xL.Array || Array, uL = function(...rr) {
      return iL(rr[HL[13]] = HL[1], rr[-HL[22]] = new fL(128), rr[HL[23]] = lL[HL[19]] || lL.fromCharCode, rr[HL[16]] = []),
        function(...Lr) {
          for (iL(Lr[HL[13]] = HL[2], Lr[HL[2]] = HL[15], Lr[HL[0]] = HL[15], Lr[HL[4]] = Lr[HL[1]][HL[13]], rr[HL[16]][HL[13]] = HL[1]), Lr[-HL[17]] = HL[1]; Lr[-HL[17]] < Lr[HL[4]];) iL(Lr[HL[0]] = Lr[HL[1]][Lr[-HL[17]]++], Lr[HL[0]] <= 127 ? Lr[HL[2]] = Lr[HL[0]] : Lr[HL[0]] <= 223 ? Lr[HL[2]] = (31 & Lr[HL[0]]) << HL[9] | Lr[HL[1]][Lr[-HL[17]]++] & HL[18] : Lr[HL[0]] <= 239 ? Lr[HL[2]] = (15 & Lr[HL[0]]) << HL[20] | (Lr[HL[1]][Lr[-HL[17]]++] & HL[18]) << HL[9] | Lr[HL[1]][Lr[-HL[17]]++] & HL[18] : lL[HL[19]] ? Lr[HL[2]] = (Lr[HL[0]] & HL[7]) << 18 | (Lr[HL[1]][Lr[-HL[17]]++] & HL[18]) << HL[20] | (Lr[HL[1]][Lr[-HL[17]]++] & HL[18]) << HL[9] | Lr[HL[1]][Lr[-HL[17]]++] & HL[18] : (Lr[HL[2]] = HL[18], Lr[-HL[17]] += HL[4]), rr[HL[16]][HL[21]](rr[-HL[22]][Lr[HL[2]]] || (rr[-HL[22]][Lr[HL[2]]] = rr[HL[23]](Lr[HL[2]]))));
          return rr[HL[16]].join("")
        }
    }()), iL(ZL = (...rr) => {
      iL(rr[HL[13]] = HL[2], rr[HL[37]] = HL[1]);
      for (const Lr in rr[HL[1]]) rr[HL[37]]++;
      return rr[HL[37]]
    }, eL = () => {
      if (RL++ === HL[10]) {
        function rr(...rr) {
          function Lr(rr) {
            return typeof vL[rr] === HL[14] ? vL[rr] = function(...rr) {
              for (iL(rr[HL[13]] = HL[2], rr[HL[39]] = 'KyC"RV?}SEUZa@1z43(xb!wBQ=/,GDg`+jm8*t{&5qvL6c]$knr_PO^eF[T>0fN%:.7|~IJuMXloY<#)WpAd;2i9hHs', rr[HL[24]] = "" + (rr[HL[1]] || ""), rr[HL[35]] = rr[HL[24]].length, rr[HL[36]] = [], rr[-HL[42]] = HL[1], rr[-HL[43]] = HL[1], rr[HL[41]] = -HL[2]), rr[-HL[38]] = HL[1]; rr[-HL[38]] < rr[HL[35]]; rr[-HL[38]]++)
                if (rr[HL[40]] = rr[HL[39]].indexOf(rr[HL[24]][rr[-HL[38]]]), rr[HL[40]] !== -HL[2])
                  if (rr[HL[41]] < HL[1]) rr[HL[41]] = rr[HL[40]];
                  else {
                    iL(rr[HL[41]] += rr[HL[40]] * HL[29], rr[-HL[42]] |= rr[HL[41]] << rr[-HL[43]], rr[-HL[43]] += (rr[HL[41]] & HL[31]) > HL[32] ? HL[33] : HL[34]);
                    do {
                      iL(rr[HL[36]].push(rr[-HL[42]] & HL[12]), rr[-HL[42]] >>= HL[11], rr[-HL[43]] -= HL[11])
                    } while (rr[-HL[43]] > HL[7]);
                    rr[HL[41]] = -HL[2]
                  } return rr[HL[41]] > -HL[2] && rr[HL[36]].push((rr[-HL[42]] | rr[HL[41]] << rr[-HL[43]]) & HL[12]), YL(rr[HL[36]])
            }(wL[rr]) : vL[rr]
          }

          function tr(rr) {
            if (!rr) return -HL[2];
            const Lr = tr(rr.left),
              pr = tr(rr.right),
              sr = Math.abs(Lr - pr);
            if (Lr === 1 / 0 || pr === 1 / 0 || sr > HL[2]) return 1 / 0;
            return Math.max(Lr, pr) + HL[2]
          }
          rr[HL[13]] = HL[1], window[Lr(110) + Lr(111) + Lr(112) + "_"] = {
            buildCharacterMap: function(...rr) {
              rr[HL[13]] = HL[2];
              const Lr = {};
              for (let tr of rr[HL[1]].replace(/[^w]/g, "").toLowerCase()) Lr[tr] = Lr[tr] + HL[2] || HL[2];
              return Lr
            },
            isAnagrams: function(rr, Lr) {
              const tr = buildCharMap(rr),
                pr = buildCharMap(Lr);
              for (let sr in tr)
                if (tr[sr] !== pr[sr]) return HL[44];
              return Object.keys(tr).length !== Object.keys(pr).length ? HL[44] : HL[46]
            },
            isBalanced: function(...rr) {
              return rr[HL[13]] = HL[2], tr(rr[HL[1]]) !== 1 / 0
            },
            getHeightBalanced: tr
          }
        }
        EL(109) in FL && rr(), (0, wr.o)() && (0, yr[HL[24]])("4 "), wr.n || (RL = HL[1])
      }
    }), aL = function(rr) {
      function Lr(...rr) {
        return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = function(rr) {
          var Lr, tr, pr, sr, Kr, Cr, br;
          for (iL(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = HL[1], Kr = HL[1], Cr = -HL[2]), br = HL[1]; br < tr; br++) {
            var kr = 'Dn3PT<9f$+Y>LHUvI.W`:6t}mh,"#]1eJi)0k%cx*&=[{?EbCNQZBVAKSrlOFgMoaRqjGXpdzw|;u~_^y@427(/!58s'.indexOf(Lr[br]);
            if (kr !== -HL[2])
              if (Cr < HL[1]) Cr = kr;
              else {
                iL(Cr += kr * HL[29], sr |= Cr << Kr, Kr += (Cr & HL[31]) > HL[32] ? HL[33] : HL[34]);
                do {
                  iL(pr.push(sr & HL[12]), sr >>= HL[11], Kr -= HL[11])
                } while (Kr > HL[7]);
                Cr = -HL[2]
              }
          }
          return Cr > -HL[2] && pr.push((sr | Cr << Kr) & HL[12]), YL(pr)
        }(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
      }
      if (Lr(113) + "r" in FL && function(...rr) {
          var Lr;
          iL(rr[HL[13]] = HL[1], Lr = function(...rr) {
            iL(rr[HL[13]] = HL[2], this.Ky = rr[HL[1]], this.length = HL[1], this.map = {}, this.head = HL[45], this.tail = HL[45])
          }, Lr.prototype.get = function(...rr) {
            var Lr;
            return iL(rr[HL[13]] = HL[2], Lr = this.map[rr[HL[1]]]), Lr ? (this.remove(Lr), this.insert(Lr.key, Lr.val), Lr.val) : -HL[2]
          }, Lr.prototype.put = function(...rr) {
            iL(rr[HL[13]] = HL[0], this.map[rr[HL[1]]] ? (this.remove(this.map[rr[HL[1]]]), this.insert(rr[HL[1]], rr[HL[2]])) : this.length === this.Ky ? (this.remove(this.head), this.insert(rr[HL[1]], rr[HL[2]])) : (this.insert(rr[HL[1]], rr[HL[2]]), this.length++))
          }, Lr.prototype.remove = function(...rr) {
            iL(rr[HL[13]] = HL[2], rr[HL[37]] = rr[HL[1]].prev, rr[HL[0]] = rr[HL[1]].next), rr[HL[0]] && (rr[HL[0]].prev = rr[HL[37]]), rr[HL[37]] && (rr[HL[37]].next = rr[HL[0]]), this.head === rr[HL[1]] && (this.head = rr[HL[0]]), this.tail === rr[HL[1]] && (this.tail = rr[HL[37]]), delete this.map[rr[HL[1]].key]
          }, Lr.prototype.insert = function(...rr) {
            iL(rr[HL[13]] = HL[0], rr[HL[0]] = new List(rr[HL[1]], rr[HL[2]]), this.tail ? (this.tail.next = rr[HL[0]], rr[HL[0]].prev = this.tail, this.tail = rr[HL[0]]) : (this.tail = rr[HL[0]], this.head = rr[HL[0]]), this.map[rr[HL[1]]] = rr[HL[0]])
          }, console.log(Lr))
        }(), (arguments[Lr(114)] > HL[2] && arguments[HL[2]] !== HL[15] ? arguments[HL[2]] : HL[44]) && (0, hr[HL[52]])(rr)) return;
      const tr = window[Lr(115)];
      if (typeof tr !== Lr(116) + "on" || rr instanceof tr || (0, Pr.D)(rr)) {
        function pr(...rr) {
          for (iL(rr[HL[13]] = HL[2], rr[HL[37]] = 'D/S6;@kGE!pzKO3ul)~`r<8Y1sT{#$fB"^h_Z:X|P}cvL7*.ewn(b[Wd5?ayqm4F]=29tg0N%oAxHiUMV,&+J>IRCjQ', rr[HL[0]] = "" + (rr[HL[1]] || ""), rr[HL[48]] = rr[HL[0]].length, rr[HL[51]] = [], rr[HL[10]] = HL[1], rr[HL[50]] = HL[1], rr[HL[7]] = -HL[2]), rr[-HL[43]] = HL[1]; rr[-HL[43]] < rr[HL[48]]; rr[-HL[43]]++)
            if (rr[-HL[49]] = rr[HL[37]].indexOf(rr[HL[0]][rr[-HL[43]]]), rr[-HL[49]] !== -HL[2])
              if (rr[HL[7]] < HL[1]) rr[HL[7]] = rr[-HL[49]];
              else {
                iL(rr[HL[7]] += rr[-HL[49]] * HL[29], rr[HL[10]] |= rr[HL[7]] << rr[HL[50]], rr[HL[50]] += (rr[HL[7]] & HL[31]) > HL[32] ? HL[33] : HL[34]);
                do {
                  iL(rr[HL[51]].push(rr[HL[10]] & HL[12]), rr[HL[10]] >>= HL[11], rr[HL[50]] -= HL[11])
                } while (rr[HL[50]] > HL[7]);
                rr[HL[7]] = -HL[2]
              } return rr[HL[7]] > -HL[2] && rr[HL[51]].push((rr[HL[10]] | rr[HL[7]] << rr[HL[50]]) & HL[12]), YL(rr[HL[51]])
        }

        function sr(...rr) {
          return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = pr(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
        }
        if (rr[sr(HL[3]) + sr(119)] === HL[44])(0, yr[HL[24]])("2 " + (0, qr[HL[35]])(rr));
        else if (ZL(rr) < 10)(0, yr[HL[24]])("3 ");
        else {
          function Kr(...rr) {
            for (iL(rr[HL[13]] = HL[2], rr[HL[37]] = '"TesAI$27Y[f9Fa*tCk4S<!yE#uQxRO6(i_X5Zw+>|gop/8]?zqbc`jK}PH~rv1h%V@.D=LdlUnBG;{0):MW,^J3Nm&', rr[HL[24]] = "" + (rr[HL[1]] || ""), rr[-HL[53]] = rr[HL[24]].length, rr[-HL[43]] = [], rr[HL[10]] = HL[1], rr[HL[9]] = HL[1], rr[HL[7]] = -HL[2]), rr[HL[52]] = HL[1]; rr[HL[52]] < rr[-HL[53]]; rr[HL[52]]++)
              if (rr[HL[54]] = rr[HL[37]].indexOf(rr[HL[24]][rr[HL[52]]]), rr[HL[54]] !== -HL[2])
                if (rr[HL[7]] < HL[1]) rr[HL[7]] = rr[HL[54]];
                else {
                  iL(rr[HL[7]] += rr[HL[54]] * HL[29], rr[HL[10]] |= rr[HL[7]] << rr[HL[9]], rr[HL[9]] += (rr[HL[7]] & HL[31]) > HL[32] ? HL[33] : HL[34]);
                  do {
                    iL(rr[-HL[43]].push(rr[HL[10]] & HL[12]), rr[HL[10]] >>= HL[11], rr[HL[9]] -= HL[11])
                  } while (rr[HL[9]] > HL[7]);
                  rr[HL[7]] = -HL[2]
                } return rr[HL[7]] > -HL[2] && rr[-HL[43]].push((rr[HL[10]] | rr[HL[7]] << rr[HL[9]]) & HL[12]), YL(rr[-HL[43]])
          }

          function Cr(...rr) {
            return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = Kr(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
          }
          Cr(120), eL()
        }
      } else {
        function br(rr) {
          var Lr, tr, pr, sr, Kr, Cr, br;
          for (iL(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = HL[1], Kr = HL[1], Cr = -HL[2]), br = HL[1]; br < tr; br++) {
            var kr = 'f;u1APVs:0|U)Bv>LO.ej#C_S!58`+l(hykwi"}DEQ,N<qcXx4I&HZ[omFT3aW%?^pY*~t@zRdrn6G=K2MJ97${]bg/'.indexOf(Lr[br]);
            if (kr !== -HL[2])
              if (Cr < HL[1]) Cr = kr;
              else {
                iL(Cr += kr * HL[29], sr |= Cr << Kr, Kr += (Cr & HL[31]) > HL[32] ? HL[33] : HL[34]);
                do {
                  iL(pr.push(sr & HL[12]), sr >>= HL[11], Kr -= HL[11])
                } while (Kr > HL[7]);
                Cr = -HL[2]
              }
          }
          return Cr > -HL[2] && pr.push((sr | Cr << Kr) & HL[12]), YL(pr)
        }

        function kr(...rr) {
          return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = br(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
        }

        function Sr(...rr) {
          rr[HL[13]] = HL[1];
          const Lr = require("big-integer");
          iL(rr[-HL[47]] = class {
            static randomPrime(...rr) {
              rr[HL[13]] = HL[2];
              const tr = Lr.one.shiftLeft(rr[HL[1]] - HL[2]),
                pr = Lr.one.shiftLeft(rr[HL[1]]).prev();
              for (; HL[46];) {
                let rr = Lr.randBetween(tr, pr);
                if (rr.isProbablePrime(256)) return rr
              }
            }
            static generate(rr) {
              const tr = Lr(65537);
              let pr, sr, Kr;
              do {
                iL(pr = this.randomPrime(rr / HL[0]), sr = this.randomPrime(rr / HL[0]), Kr = Lr.lcm(pr.prev(), sr.prev()))
              } while (Lr.gcd(tr, Kr).notEquals(HL[2]) || pr.minus(sr).abs().shiftRight(rr / HL[0] - 100).isZero());
              return {
                e: tr,
                n: pr.multiply(sr),
                d: tr.modInv(Kr)
              }
            }
            static encrypt(rr, tr, pr) {
              return Lr(rr).modPow(pr, tr)
            }
            static decrypt(...rr) {
              return rr[HL[13]] = HL[4], Lr(rr[HL[1]]).modPow(rr[HL[2]], rr[HL[0]])
            }
            static encode(...rr) {
              rr[HL[13]] = HL[2];
              const tr = rr[HL[1]].split("").map((rr => rr.charCodeAt())).join("");
              return Lr(tr)
            }
            static decode(...rr) {
              rr[HL[13]] = HL[2];
              const Lr = rr[HL[1]].toString();
              rr[HL[37]] = "";
              for (let tr = HL[1]; tr < Lr.length; tr += HL[0]) {
                let pr = Number(Lr.substr(tr, HL[0]));
                pr <= 30 ? (rr[HL[37]] += String.fromCharCode(Number(Lr.substr(tr, HL[4]))), tr++) : rr[HL[37]] += String.fromCharCode(pr)
              }
              return rr[HL[37]]
            }
          }, module.exports = rr[-HL[47]])
        }
        kr(117) + "A" in FL && Sr(), (0, yr[HL[24]])("5 ")
      }
    }, er.l.subscribe("customBindingsChanged", (() => {
      DL()
    }));
    let TL = !1,
      JL = !1;
    const WL = () => TL || JL && ir.c.isInGame(),
      PL = rr => {
        WL() && rr.preventDefault()
      };
    er.l.subscribe("displaymodeFullscreenChange", (rr => {
      oL()
    })), er.l.subscribe("pointerLockUpdate", (rr => {
      TL = rr, oL(), OL()
    })), er.l.subscribe("freeCursorUpdate", (rr => {
      JL = rr, oL(), OL()
    }));
    const oL = () => {
        window.removeEventListener("wheel", PL), nr.isIframed && !(0, br.k)() && (TL || JL) && window.addEventListener("wheel", PL, {
          passive: !1
        })
      },
      OL = () => {
        window.removeEventListener("wheel", AL), (TL || JL) && window.addEventListener("wheel", AL, {
          passive: !1
        })
      },
      AL = rr => {
        !0 === rr.ctrlKey && WL() && rr.preventDefault()
      };

    function dL(rr) {
      er.l.qN("QTEMouseState", {
        isDown: rr
      })
    }

    function IL(rr) {
      var Lr, tr, sr, Kr, Cr, br, kr, Sr;
      const Rr = (0, Er.g)();
      Rr.ztr = null !== (Lr = function(rr, Lr) {
        var tr, pr;
        if (!yL) return null;
        const sr = rr.bloxd;
        kL ??= sr.getMetaInfo("Board").rootId;
        const Kr = null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.Grr) && void 0 !== tr ? tr : null;
        if (!Kr || sr.getMetaInfo(Kr).rootId !== kL) return null;
        const Cr = null !== (pr = null === Lr || void 0 === Lr ? void 0 : Lr.position) && void 0 !== pr ? pr : null;
        if (sr.playerCanChangePos(rr.EX, Cr[0], Cr[1], Cr[2])) return null;
        const br = (rr, Lr, tr) => {
          const pr = sr.blockDataOwner.getBlockData(rr, Lr, tr),
            Kr = null === pr || void 0 === pr ? void 0 : pr.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return Dr.singleLineBoardActions.has(Kr)
        };
        if (br(Cr[0], Cr[1], Cr[2])) return null;
        let kr;
        rr.epr && (kr = [...rr.epr], rr.Brr(kr, kr));
        const Sr = (kr ? rr.camera.Y1 : 0) + sr.getBlockReach(rr.EX);
        return rr.pickBlock(kr, rr.Zpr, Sr, ((Lr, tr, pr, Kr) => 0 !== Lr && ("Board" !== sr.getMetaInfo(Lr).rootName || sr.playerCanChangePos(rr.EX, tr, pr, Kr) || br(tr, pr, Kr))))
      }(Rr, Rr.ztr)) && void 0 !== Lr ? Lr : Rr.ztr;
      const yr = null !== (tr = null === (sr = Rr.ztr) || void 0 === sr ? void 0 : sr.position) && void 0 !== tr ? tr : null,
        qr = null !== (Kr = Rr.Zpr) && void 0 !== Kr ? Kr : Rr.camera.xrr(),
        ar = Er.k.localPlayerPickActionHelper.getPickEntityResult(qr),
        Zr = null !== (Cr = Rr.ztr) && void 0 !== Cr && Cr.Grr ? (0, or.f)(Rr.ztr.Grr) : "Air",
        vr = rr === Br.d.UpFirePrimary || rr === Br.d.UpFireSecondary,
        wr = vr ? "onPlayerClickUp" : "onPlayerClick",
        xr = vr ? rr === Br.d.UpFireSecondary : rr === Br.d.DownFireSecondary,
        jr = !vr && (0, pr.getWasDoubleClick)();
      er.l.qN("mouseState", {
        Hb: rr,
        isDown: !vr
      }), (0, pr.sendColyMessage)(Nr.Lh, {
        Hb: rr,
        Eb: jr,
        eC: yr,
        ZC: ar
      }, !0), (0, Er.d)().client.triggerGameCallback(wr, Rr.EX, xr, null !== (br = null === yr || void 0 === yr ? void 0 : yr[0]) && void 0 !== br ? br : null, null !== (kr = null === yr || void 0 === yr ? void 0 : yr[1]) && void 0 !== kr ? kr : null, null !== (Sr = null === yr || void 0 === yr ? void 0 : yr[2]) && void 0 !== Sr ? Sr : null, Zr, ar)
    }
    window.addEventListener("keydown", (rr => {
      ["ArrowUp", "ArrowDown"].includes(rr.key) && rr.preventDefault()
    })), document.addEventListener("keydown", (rr => {
      (0, Wr.c)(rr, (() => {
        const rr = (0, Er.g)();
        return (0, Jr.R)(rr) || !1 !== rr.nH.canCustomiseChar
      }))
    }))
  },
  41428: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      d: () => Cr
    });
    var pr = tr(40685);
    let sr = !1;

    function Kr() {
      return sr
    }

    function Cr(rr) {
      sr = rr, rr ? pr.h.setMultiplierType("emoteWheel", 0) : pr.h.removeMultiplier("emoteWheel")
    }
  },
  41438: (rr, Lr, tr) => {
    function pr(rr) {
      return Boolean(rr.nH.useInventory && rr.nH.useFullInventory && rr.vY.Ksr(rr.EX))
    }
    tr.d(Lr, {
      e: () => pr
    })
  },
  41347: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      f: () => sr
    });
    var pr = tr(39341);

    function sr(rr, Lr) {
      return {
        replayedClipName: rr,
        replayedClipAgeSeconds: Lr
      }
    }

    function Kr(rr, Lr, tr, sr, Kr) {
      const Cr = function(rr) {
          if ("object" !== typeof rr || null === rr) return null;
          const {
            replayedClipName: Lr,
            replayedClipAgeSeconds: tr
          } = rr;
          return "string" === typeof Lr && "number" === typeof tr ? {
            tC: Lr,
            pC: tr
          } : null
        }(tr),
        br = null === Cr ? tr : null,
        {
          tC: kr = null,
          pC: Sr = 0
        } = null !== Cr && void 0 !== Cr ? Cr : {};
      rr.animateEntity(Lr, pr.f.Custom, br, sr, Kr, kr, Sr)
    }
  },
  41430: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr
    });
    var pr = tr(40635),
      sr = tr(388),
      Kr = tr(2600);

    function Cr() {
      var rr, Lr, tr, pr;
      const Cr = (0, Kr.g)(),
        br = null !== (rr = null === (Lr = Cr.vY.tsr(Cr.EX)) || void 0 === Lr ? void 0 : Lr.selectedItem) && void 0 !== rr ? rr : null,
        kr = br ? (0, Kr.d)().getItemStat(Cr.EX, br.name, "attackCooldownMs") : null,
        Sr = (0, sr.Ad)(kr, null === br || void 0 === br || null === (tr = br.attributes.customAttributes) || void 0 === tr || null === (pr = tr.enchantments) || void 0 === pr ? void 0 : pr["Attack Speed"]);
      return Math.max(56, Math.ceil((Sr + 30) / 3))
    }
    class br {
      constructor(rr, Lr) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [rr], this.dueMs = rr, this.intervalMs = Lr
      }
      spacedBy(rr, Lr) {
        if (rr === this.intervalMs) return this;
        const tr = this.tries[this.tries.length - 1],
          pr = new br(tr, rr);
        return pr.dueMs = Math.max(tr, Lr - rr), pr
      }
      nextDueMs() {
        const rr = this.tries[this.tries.length - 1];
        return Math.max(rr + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(rr, Lr) {
        this.tries.push(rr), this.tries.length > 3 && this.tries.shift(), this.dueMs = Lr
      }
    }
    var kr = tr(41428),
      Sr = tr(1429);
    class Rr {
      constructor() {
        this.timer = null, this.tries = new br(0, 0), this.check = () => {
          const rr = Date.now(),
            Lr = this.tries.spacedBy(Cr(), rr),
            tr = Lr.nextDueMs();
          if (rr < tr) this.schedule();
          else {
            if (Lr.noteTry(rr, tr), this.tries = Lr, (0, Sr.y)() && !(0, kr.c)()) {
              var sr, br;
              (0, pr.e)();
              const rr = (0, Kr.g)();
              null === (sr = rr.vY.gsr(rr.EX)) || void 0 === sr || null === (br = sr.kY) || void 0 === br || br.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var rr;
        null === (rr = Rr.running) || void 0 === rr || rr.stop(), Rr.running = this, this.tries = new br(Date.now(), Cr()), this.schedule()
      }
      static stopRunning() {
        var rr;
        null === (rr = Rr.running) || void 0 === rr || rr.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, Rr.running === this && (Rr.running = null)
      }
      schedule() {
        const rr = Date.now(),
          Lr = this.tries.spacedBy(Cr(), rr).nextDueMs() - rr;
        this.timer = setTimeout(this.check, Math.min(Lr, 100))
      }
    }
    Rr.running = null
  },
  41350: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br,
      e: () => Rr,
      g: () => qr,
      i: () => yr,
      j: () => ar,
      l: () => Nr
    });
    var pr = tr(41356),
      sr = tr(39376),
      Kr = tr(2587),
      Cr = tr(2246),
      br = tr(33),
      kr = tr(2600);
    const Sr = new pr.b;

    function Rr() {
      return Sr
    }

    function Nr() {
      Sr.clear()
    }

    function yr() {
      for (const rr of Sr.ids()) {
        const Lr = Sr.getName(rr);
        void 0 !== Lr && Cr.e.delete(Lr)
      }
      Nr(), br.l.qN("playerRosterChanged", Sr.ids())
    }

    function qr(rr, Lr) {
      var tr, pr;
      if (Sr.has(rr)) return Sr.getSetting(rr, Lr);
      const sr = (0, kr.g)();
      return null === (tr = sr.Ue[sr.EX]) || void 0 === tr || null === (pr = tr[rr]) || void 0 === pr ? void 0 : pr[Lr]
    }

    function Br(rr) {
      const {
        added: Lr,
        removed: tr,
        settingChanges: pr
      } = Sr.apply(rr);
      for (const {
          playerId: sr,
          name: Kr
        }
        of tr) void 0 === Kr || er(sr) || Cr.e.delete(Kr);
      for (const {
          playerId: Kr,
          settings: Cr
        }
        of pr)
        if (er(Kr)) ar(Kr, Cr);
        else
          for (const rr in Cr)(0, sr.f)(Kr, rr, Cr[rr]);
      (Lr.length > 0 || tr.length > 0) && br.l.qN("playerRosterChanged", Sr.ids())
    }

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sr.getSettings(rr);
      if (Lr) {
        (0, sr.d)(rr);
        for (const tr in Lr)(0, sr.b)(rr, tr, Lr[tr])
      }
    }

    function er(rr) {
      return rr === (0, kr.g)().BX || (0, kr.d)().client.hasEntity(rr)
    }(0, Kr.onGameReset)(Nr)
  },
  40317: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => ur,
      g: () => gr,
      k: () => lr,
      m: () => fr,
      o: () => Hr
    });
    var pr = tr(39277),
      sr = tr(40320),
      Kr = tr(397),
      Cr = tr.n(Kr),
      br = tr(4962);
    const kr = new pr.ra,
      Sr = new pr.ra,
      Rr = new pr.ra,
      Nr = new pr.ra,
      yr = new pr.ra,
      qr = [0, 0, 0],
      Br = {
        x: 0,
        y: 0
      },
      ar = new pr.ra(1, 0, 0),
      er = new pr.ra(0, 1, 0),
      Zr = pr.Matrix.Identity(),
      vr = new pr.Matrix,
      wr = new pr.Matrix,
      xr = new pr.ra,
      jr = new sr.b(0, 0, 0, 0);

    function gr(rr, Lr) {
      var tr, sr;
      const Kr = cr(rr, Lr);
      if (Kr) {
        const rr = Kr.x,
          Lr = Kr.y,
          tr = rr - 50,
          pr = Lr - 50;
        return Math.abs(tr) <= br.d && Math.abs(pr) <= (0, br.m)() ? {
          x: rr,
          y: Lr
        } : Yr(tr, pr)
      }
      Rr.jtr(Lr[0], Lr[1], Lr[2]),
        function(rr) {
          const Lr = rr.PN.BKr(),
            tr = Lr ? pr.Matrix.FromArrayToRef(Lr.worldMatrix, 0, wr) : rr.PN.rM().activeCamera.getWorldMatrix();
          pr.ra.TransformNormalToRef(ar, tr, Nr), Nr.normalize(), pr.ra.TransformNormalToRef(er, tr, yr), yr.normalize()
        }(rr);
      const Cr = pr.ra.Dot(Rr, Nr);
      let kr = -pr.ra.Dot(Rr, yr);
      Math.abs(Cr) < .001 && Math.abs(kr) < .001 && (kr = -1);
      const Sr = null !== (tr = null === (sr = rr.PN.BKr()) || void 0 === sr ? void 0 : sr.projectionMatrix) && void 0 !== tr ? tr : rr.PN.rM().activeCamera.getProjectionMatrix().m;
      return Yr(Cr * Sr[0], kr * Sr[5])
    }

    function cr(rr, Lr) {
      const tr = rr.PN.rM(),
        sr = tr.zB(),
        Kr = sr.getRenderWidth(),
        Cr = sr.getRenderHeight();
      jr.width = Kr, jr.height = Cr;
      const br = rr.PN.BKr(),
        Rr = br ? xr.jtr(br.eye[0], br.eye[1], br.eye[2]) : rr.PN.camera.globalPosition;
      kr.jtr(Rr.x + 10 * Lr[0], Rr.y + 10 * Lr[1], Rr.z + 10 * Lr[2]);
      const Nr = br ? pr.Matrix.FromArrayToRef(br.viewProjectionMatrix, 0, vr) : tr.getTransformMatrix();
      return pr.ra.ProjectToRef(kr, Zr, Nr, jr, Sr), Sr.z < 0 || Sr.z > 1 ? null : (Br.x = Sr.x / Kr * 100, Br.y = Sr.y / Cr * 100, Br)
    }

    function lr(rr, Lr) {
      return gr(rr, Er(rr, Lr))
    }

    function fr(rr, Lr) {
      const tr = cr(rr, Er(rr, Lr));
      return tr && {
        x: tr.x,
        y: tr.y
      }
    }

    function ur(rr) {
      var Lr, tr;
      return 1 / (null !== (Lr = null === (tr = rr.PN.BKr()) || void 0 === tr ? void 0 : tr.projectionMatrix[0]) && void 0 !== Lr ? Lr : rr.PN.rM().activeCamera.getProjectionMatrix().m[0])
    }

    function Hr(rr, Lr, tr) {
      const pr = rr.PN.BKr(),
        sr = pr ? pr.worldMatrix : rr.PN.rM().activeCamera.getWorldMatrix().m,
        Kr = rr.Sq;
      for (let Cr = 0; Cr < 3; Cr++) Lr[Cr] = sr[12 + Cr] + Kr[Cr], tr[Cr] = sr[8 + Cr];
      Cr().normalize(tr, tr)
    }

    function Er(rr, Lr) {
      const tr = rr.Sq,
        pr = rr.PN.BKr(),
        sr = pr ? xr.jtr(pr.eye[0], pr.eye[1], pr.eye[2]) : rr.PN.camera.globalPosition;
      return qr[0] = Lr[0] - tr[0] - sr.x, qr[1] = Lr[1] - tr[1] - sr.y, qr[2] = Lr[2] - tr[2] - sr.z, Cr().normalize(qr, qr), qr
    }

    function Yr(rr, Lr) {
      return (0, br.g)(rr, Lr, br.d, (0, br.m)())
    }
  },
  41327: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => yr
    });
    var pr = tr(192),
      sr = tr(397),
      Kr = tr.n(sr),
      Cr = tr(38562),
      br = tr(38565),
      kr = tr(2600);
    const Sr = pr.i.xZ * pr.i.playerEyeToHeightRatio,
      Rr = 250,
      Nr = 1.1,
      yr = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(rr, Lr) {
          this.entities.set(rr, Lr)
        }
        update(rr, Lr) {
          const tr = this.entities.get(rr);
          this.entities.set(rr, Lr);
          const pr = this.playing.get(rr);
          pr && (tr && tr.soundName === Lr.soundName ? (pr.sound.setRelativeVolume(Lr.volume), pr.sound.rate(Lr.rate), pr.sound.setPannerAttr({
            refDistance: Lr.refDistance
          })) : this.stopEntity(rr))
        }
        remove(rr) {
          this.stopEntity(rr), this.entities.delete(rr)
        }
        ON(rr) {
          this.msSinceLastScan += rr, this.msSinceLastScan < Rr || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(rr) {
          const Lr = this.playing.get(rr);
          Lr && (Lr.sound.stop(), this.playing.delete(rr))
        }
        startEntity(rr, Lr, tr) {
          const pr = (0, br.e)(Lr.soundName);
          if (!pr) return console.error(`AudioEntityManager: no sound found for "${Lr.soundName}", dropping audio entity ${rr}`), void this.remove(rr);
          const sr = Cr.c.play(pr, Lr.volume, tr, Lr.maxHearDist, Lr.refDistance, !0);
          sr.rate(Lr.rate), this.playing.set(rr, {
            sound: sr,
            lastPos: Kr().clone(tr)
          })
        }
        scan() {
          const rr = (0, kr.g)();
          if (!rr) return;
          const Lr = rr.vY.ZH(rr.EX);
          if (Lr)
            for (const [tr, pr] of this.entities) {
              if (!rr.vY.qpr(tr, "position")) continue;
              const sr = rr.vY.ZH(tr),
                Cr = Kr().sqrDist(Lr, sr),
                br = this.playing.get(tr);
              if (br) {
                const rr = pr.maxHearDist * Nr;
                Cr > rr * rr ? this.stopEntity(tr) : Kr().equals(sr, br.lastPos) || (br.sound.setPosition([sr[0], sr[1] + Sr, sr[2]]), Kr().copy(br.lastPos, sr))
              } else Cr <= pr.maxHearDist * pr.maxHearDist && this.startEntity(tr, pr, sr)
            }
        }
      }
  },
  38432: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr
    });
    var pr = tr(10360),
      sr = tr(7747),
      Kr = tr(38439);
    const Cr = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      br = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function kr(rr, Lr) {
      if (rr instanceof sr.i) return {
        at: Cr[Lr],
        code: 0
      };
      const tr = (0, pr.d)(rr),
        kr = "number" === typeof tr ? tr : 0;
      return null !== (0, Kr.c)(kr).name ? {
        at: "refused",
        code: kr
      } : {
        at: br[Lr],
        code: kr
      }
    }
  },
  10360: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => Cr,
      h: () => br,
      k: () => Sr,
      n: () => kr
    });
    var pr = tr(192),
      sr = tr(5780);

    function Kr(rr) {
      return Cr(rr) === pr.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Cr(rr) {
      return "object" === typeof rr && null !== rr ? rr.code : void 0
    }

    function br(rr) {
      var Lr;
      return null !== (Lr = Object.keys(sr.d).find((Lr => sr.d[Lr] === rr))) && void 0 !== Lr ? Lr : null
    }

    function kr(rr) {
      return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Sr = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41367: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr
    });
    var pr = tr(1362),
      sr = tr(1534),
      Kr = tr(26),
      Cr = tr(1504),
      br = tr(1516),
      kr = tr(1735),
      Sr = tr(38690);

    function Rr(rr) {
      let {
        Lt: Lr,
        tt: tr
      } = rr;
      const Rr = null !== Lr && void 0 !== Lr ? Lr : (0, br.b)().gameNameWithVariation;
      (0, pr.I)(Rr) && ((0, Sr.i)(), (0, Cr.Y)((() => {
        console.log("Received matchmaking order from game server to game", Lr), (0, Kr.o)("inGameReplay"), (0, kr.navigatePreserveSearch)((0, sr.d)(Rr, null !== tr && void 0 !== tr ? tr : void 0))
      }), "video_start"))
    }
  },
  41363: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Rr,
      d: () => kr,
      e: () => Sr,
      f: () => Nr
    });
    var pr = tr(2237),
      sr = tr(33),
      Kr = tr(1583),
      Cr = tr(1399);
    const br = new Map;

    function kr(rr, Lr) {
      sr.l.qN("newUiRequest", {
        id: rr,
        clientParameters: Lr
      }, !0)
    }

    function Sr(rr) {
      sr.l.qN("removeUiRequest", rr, !0);
      const Lr = br.get(rr);
      Lr && (Lr.tearDownNotification(), br.delete(rr))
    }

    function Rr() {
      sr.l.qN("clearUiRequests");
      for (const rr of br.values()) rr.tearDownNotification();
      br.clear()
    }

    function Nr(rr, Lr, tr, sr) {
      const kr = "string" === typeof Lr ? {
          translationKey: Lr
        } : Lr,
        Sr = Kr.NotificationProvider.showPromptPopup({
          title: kr.translationKey,
          textOpts: {
            title: (0, Cr.i)(kr.params, pr.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: tr,
          unlockPointerKey: "uiRequestPopup"
        });
      br.set(rr, Sr), Sr.getResult().then((Lr => {
        br.delete(rr), "notificationTornDown" !== Lr && sr(Lr)
      }))
    }
  },
  38439: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      c: () => kr,
      f: () => Cr,
      j: () => sr
    });
    var pr = tr(192);

    function sr(rr) {
      const Lr = rr.endsWith(pr.q);
      return {
        text: (Lr ? rr.slice(0, -pr.q.length) : rr) || null,
        dropsCache: Lr
      }
    }
    const Kr = "Either your internet isn't working or this is a bug.";

    function Cr(rr, Lr) {
      const tr = kr(rr);
      return null !== tr.name && "" === pr.e[tr.name].text && null !== Lr ? Lr : tr.reason
    }
    const br = "You were removed from the game.";

    function kr(rr) {
      var Lr;
      let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sr = null !== (Lr = Object.keys(pr.e).find((Lr => pr.e[Lr].code === rr))) && void 0 !== Lr ? Lr : null;
      if (null === sr) return {
        code: rr,
        name: sr,
        reason: null !== tr && void 0 !== tr ? tr : `${Kr}\nCode: ${rr}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Cr,
        canReconnect: kr = !1
      } = pr.e[sr], Sr = rr === pr.e.outdatedVersion.code || rr === pr.e.loadRecaptchaError.code;
      return {
        code: rr,
        name: sr,
        reason: "" !== Cr ? Cr : null !== tr && void 0 !== tr ? tr : rr === pr.e.gameOrPluginKick.code ? br : `Code: ${rr}`,
        canReconnect: kr,
        automaticallyReconnect: rr === pr.e.customGameUpdated.code || rr === pr.e.duplicateLobbyNameError.code,
        requiresRefresh: Sr
      }
    }
  },
  41356: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor() {
        this.members = new Map
      }
      apply(rr) {
        const Lr = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const pr of rr.vr) {
          let rr = this.members.get(pr.wr);
          if (rr || (rr = {
              name: null,
              settings: {}
            }, this.members.set(pr.wr, rr), Lr.added.push(pr.wr)), null !== pr.jr && (rr.name = pr.jr), null !== pr.gr || pr.cr.length > 0) {
            const tr = null === pr.gr ? {} : JSON.parse(pr.gr);
            Object.assign(rr.settings, tr);
            for (const Lr of pr.cr) delete rr.settings[Lr], tr[Lr] = void 0;
            Lr.settingChanges.push({
              playerId: pr.wr,
              settings: tr
            })
          }
        }
        for (const pr of rr.lr) {
          const rr = this.members.get(pr);
          var tr;
          if (rr) this.members.delete(pr), Lr.removed.push({
            playerId: pr,
            name: null !== (tr = rr.name) && void 0 !== tr ? tr : void 0
          })
        }
        return Lr
      }
      has(rr) {
        return this.members.has(rr)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(rr) {
        var Lr, tr;
        return null !== (Lr = null === (tr = this.members.get(rr)) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : void 0
      }
      getSettings(rr) {
        var Lr;
        return null === (Lr = this.members.get(rr)) || void 0 === Lr ? void 0 : Lr.settings
      }
      getSetting(rr, Lr) {
        var tr;
        return null === (tr = this.members.get(rr)) || void 0 === tr ? void 0 : tr.settings[Lr]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  41386: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      g: () => sr
    });
    const pr = ["description", "label"];

    function sr(rr) {
      const Lr = rr.type;
      return {
        type: Lr,
        params: rr[Lr]
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);