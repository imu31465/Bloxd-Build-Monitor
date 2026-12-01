export const id = 288;
export const ids = [288];
export const modules = {
  40780: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(40787);
    const sr = [0, 0, 0];
    class Kr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr;
        this.pool = rr, this.origin = Lr, this.count = 0, this.free = []
      }
      take() {
        var rr;
        const Lr = null !== (rr = this.free.pop()) && void 0 !== rr ? rr : this.count++;
        return Lr >= this.pool.Ky && this.pool.grow(Math.max(2 * this.pool.Ky, Lr + 1)), this.hide(Lr), Lr
      }
      release(rr) {
        this.hide(rr), this.free.push(rr)
      }
      write(rr, Lr, tr, sr) {
        const {
          records: Kr
        } = this.pool, {
          origin: Cr
        } = this, br = rr * pr.d;
        Kr[br] = Lr - Cr[0], Kr[br + 1] = tr - Cr[1], Kr[br + 2] = sr - Cr[2], Kr[br + pr.f] = 0, this.pool.markDirty(rr)
      }
      hide(rr) {
        this.pool.records[rr * pr.d + pr.f] = 1, this.pool.markDirty(rr)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Cr {
      constructor(rr, Lr, tr) {
        this.api = rr, this.model = Lr, this.initialCapacity = tr, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(rr) {
        let Lr = this.kinds.get(rr);
        if (void 0 === Lr) {
          const tr = this.api.createInstancePool({
            ...this.model,
            item: rr
          }, this.initialCapacity);
          null === tr || void 0 === tr || tr.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Lr = tr && new Kr(tr, this.origin), this.kinds.set(rr, Lr)
        }
        return Lr
      }
      follow(rr) {
        const {
          origin: Lr
        } = this;
        if (Math.abs(rr[0] - Lr[0]) <= 512 && Math.abs(rr[1] - Lr[1]) <= 512 && Math.abs(rr[2] - Lr[2]) <= 512) return !1;
        Lr[0] = Math.floor(rr[0]), Lr[1] = Math.floor(rr[1]), Lr[2] = Math.floor(rr[2]);
        for (const tr of this.kinds.values()) null === tr || void 0 === tr || tr.pool.setOrigin(Lr[0], Lr[1], Lr[2]);
        return !0
      }
      commit() {
        for (const rr of this.kinds.values()) null === rr || void 0 === rr || rr.commit()
      }
      dispose() {
        for (const rr of this.kinds.values()) null === rr || void 0 === rr || rr.dispose();
        this.kinds.clear()
      }
    }
  },
  40800: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      g: () => br,
      h: () => kr
    });
    const pr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sr = [0, 1, 2, 0, 2, 3],
      Kr = [4, 5];

    function Cr(rr, Lr, tr, pr, sr) {
      for (let Cr = 0; Cr < 6; Cr++) Kr.includes(Cr) === sr && Sr(rr, Lr, tr, pr, Cr)
    }

    function br(rr, Lr, tr, pr) {
      for (let sr = 0; sr < 6; sr++) Sr(rr, Lr, tr, pr, sr)
    }

    function kr(rr, Lr, tr, Kr, Cr) {
      for (let br = 0; br < 6; br++)
        for (const kr of [0, 1]) {
          const [Sr, Rr, Nr] = [kr + 2, kr + 1, (kr + 3) % 4], yr = rr.length / 3;
          for (const [Lr, sr] of [
              [kr, Rr],
              [Sr, Rr],
              [Sr, Nr],
              [kr, Nr]
            ])
            for (let kr = 0; kr < 3; kr++) {
              const Sr = pr[3 * (4 * br + Lr) + kr],
                Rr = pr[3 * (4 * br + sr) + kr];
              rr.push((Sr + (Rr - Sr) * Cr) * Kr / 2 + tr[kr])
            }
          for (const rr of sr) Lr.push(yr + rr)
        }
    }

    function Sr(rr, Lr, tr, Kr, Cr) {
      let [br, kr, Sr] = tr, [Rr, Nr, yr] = Kr;
      const qr = rr.length / 3;
      for (let sr = 4 * Cr; sr < 4 * Cr + 4; sr++) rr.push(pr[3 * sr] * Rr / 2 + br, pr[3 * sr + 1] * Nr / 2 + kr, pr[3 * sr + 2] * yr / 2 + Sr);
      for (const pr of sr) Lr.push(qr + pr)
    }
  },
  40751: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => yv
    });
    var pr = tr(72);
    const sr = [{
        nameKey: "tierBurner",
        cost: [],
        islandRadius: 11.5,
        machineAllowance: 16,
        beltAllowance: 64,
        newDeposits: [],
        unlocks: [],
        reward: null
      }, {
        nameKey: "tierCurrent",
        cost: [{
          item: "Iron Bar",
          amount: 40
        }, {
          item: "Glass",
          amount: 12
        }, {
          item: "Copper Bar",
          amount: 10
        }],
        islandRadius: 17,
        machineAllowance: 40,
        beltAllowance: 256,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [-14, 0, 4]
        }],
        unlocks: ["Parts Bench", "Generator", "Wire Mill", "Press", "Motor", "Splitter", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Iron Hammer"],
        reward: null
      }, {
        nameKey: "tierPrecision",
        cost: [{
          item: "Motor",
          amount: 8
        }, {
          item: "Copper Wire",
          amount: 32
        }, {
          item: "Iron Plate",
          amount: 32
        }, {
          item: "Gold Bar",
          amount: 4
        }, {
          item: "Relay Coil",
          amount: 2
        }],
        islandRadius: 24,
        machineAllowance: 80,
        beltAllowance: 384,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [16, 0, -14]
        }, {
          block: "Coal Deposit",
          offset: [-20, 0, 10]
        }],
        unlocks: ["Alloy Kiln", "Electric Drill", "Assembler", "Power Coupler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Logic Board", "Machine Hull", "Ore Lens", "Vein Breaker", "Arc Caster"],
        reward: null
      }, {
        nameKey: "tierVoltaic",
        cost: [{
          item: "Logic Board",
          amount: 12
        }, {
          item: "Steel Bar",
          amount: 48
        }, {
          item: "Motor",
          amount: 16
        }, {
          item: "Raw Voltite",
          amount: 8
        }, {
          item: "Diamond",
          amount: 2
        }],
        islandRadius: 32,
        machineAllowance: 140,
        beltAllowance: 512,
        newDeposits: [{
          block: "Iron Deposit",
          offset: [-22, 0, -20]
        }, {
          block: "Voltite Deposit",
          offset: [26, 0, 12]
        }],
        unlocks: ["Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Voltite Cell", "Sky Pack", "Charge Vault", "Homing Beacon", "Pull Charm"],
        reward: null
      }, {
        nameKey: "tierStarforge",
        cost: [{
          item: "Voltite Cell",
          amount: 12
        }, {
          item: "Logic Board",
          amount: 16
        }, {
          item: "Machine Hull",
          amount: 8
        }, {
          item: "Steel Bar",
          amount: 128
        }, {
          item: "Moonstone",
          amount: 4
        }, {
          item: "Diamond",
          amount: 4
        }],
        islandRadius: 42,
        machineAllowance: 220,
        beltAllowance: 768,
        newDeposits: [{
          block: "Copper Deposit",
          offset: [30, 0, 22]
        }, {
          block: "Stone Deposit",
          offset: [-36, 0, 8]
        }],
        unlocks: ["Crystal Vat", "Star Alloy", "Comet Core", "Starbore Drill", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"],
        reward: null
      }, {
        nameKey: "tierStage1",
        stage: 1,
        cost: [{
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 46,
        machineAllowance: 248,
        beltAllowance: 912,
        newDeposits: [],
        unlocks: ["Belt Tunnel"],
        reward: null
      }, {
        nameKey: "tierStage2",
        stage: 2,
        cost: [{
          item: "Star Alloy",
          amount: 12
        }, {
          item: "Diamond",
          amount: 6
        }, {
          item: "Voltite Cell",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 1
        }],
        charge: {
          items: [{
            item: "Iron Plate",
            amount: 60
          }, {
            item: "Copper Wire",
            amount: 120
          }],
          powerPerS: 0,
          seconds: 90
        },
        islandRadius: 50,
        machineAllowance: 280,
        beltAllowance: 1072,
        newDeposits: [{
          block: "Gold Deposit",
          offset: [-8, 0, 46]
        }],
        unlocks: [],
        reward: "Iron Trophy"
      }, {
        nameKey: "tierStage3",
        stage: 3,
        cost: [{
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Logic Board",
          amount: 48
        }, {
          item: "Motor",
          amount: 32
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Logic Board",
            amount: 20
          }],
          powerPerS: 0,
          seconds: 120
        },
        islandRadius: 54,
        machineAllowance: 316,
        beltAllowance: 1248,
        newDeposits: [],
        unlocks: [],
        reward: "Gold Trophy"
      }, {
        nameKey: "tierStage4",
        stage: 4,
        cost: [{
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Diamond",
          amount: 12
        }, {
          item: "Moonstone",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Voltite Cell",
            amount: 20
          }],
          powerPerS: 200,
          seconds: 120
        },
        islandRadius: 58,
        machineAllowance: 356,
        beltAllowance: 1440,
        newDeposits: [],
        unlocks: [],
        reward: "Diamond Trophy"
      }, {
        nameKey: "tierStage5",
        stage: 5,
        cost: [{
          item: "Star Alloy",
          amount: 32
        }, {
          item: "Voltite Cell",
          amount: 64
        }, {
          item: "Machine Hull",
          amount: 20
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Star Alloy",
            amount: 10
          }, {
            item: "Voltite Cell",
            amount: 10
          }, {
            item: "Steel Bar",
            amount: 60
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 62,
        machineAllowance: 400,
        beltAllowance: 1648,
        newDeposits: [],
        unlocks: ["Forge Hopper", "Starframe"],
        reward: "Moonstone Trophy"
      }, {
        nameKey: "tierIsotope",
        reactorTier: 1,
        cost: [{
          item: "Uranium Grit",
          amount: 256
        }, {
          item: "Star Alloy",
          amount: 8
        }, {
          item: "Comet Core",
          amount: 3
        }, {
          item: "Glass",
          amount: 16
        }],
        charge: {
          items: [{
            item: "Uranium Grit",
            amount: 24
          }, {
            item: "Star Alloy",
            amount: 4
          }],
          powerPerS: 200,
          seconds: 180
        },
        islandRadius: 66,
        machineAllowance: 448,
        beltAllowance: 1872,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [45, 0, 44]
        }, {
          block: "Uranium Deposit",
          offset: [-44, 0, -45]
        }],
        unlocks: ["Atomic Bench", "Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Heat Exchanger", "Synthesizer", "Containment Plate", "Battery Cell"],
        reward: null
      }, {
        nameKey: "tierFission",
        reactorTier: 2,
        cost: [{
          item: "Uranium Pellet",
          amount: 16
        }, {
          item: "Heat Exchanger",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 2
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 6
          }],
          powerPerS: 300,
          seconds: 120
        },
        islandRadius: 70,
        machineAllowance: 500,
        beltAllowance: 2112,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [0, 0, 67]
        }],
        unlocks: ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Jet Chestplate", "Mob Farm", "Mob Cage"],
        reward: null
      }, {
        nameKey: "tierCritical",
        reactorTier: 3,
        cost: [{
          item: "Uranium Pellet",
          amount: 24
        }, {
          item: "Spent Pellet",
          amount: 8
        }, {
          item: "Star Alloy",
          amount: 24
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Uranium Pellet",
            amount: 4
          }],
          powerPerS: 2e3,
          seconds: 120
        },
        islandRadius: 74,
        machineAllowance: 556,
        beltAllowance: 2368,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [71, 0, 0]
        }],
        unlocks: ["Express Belt", "Fast Loader", "Advanced Coupler", "Dense Silo", "Uranium Glass", "Glow Lamp", "Reactor Blueprint", "Coolant Mixer"],
        reward: null
      }, {
        nameKey: "tierCollider",
        reactorTier: 4,
        cost: [{
          item: "Plutonium Pellet",
          amount: 2
        }, {
          item: "Battery Cell",
          amount: 4
        }, {
          item: "Star Alloy",
          amount: 16
        }, {
          item: "Glow Dust",
          amount: 16
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Glow Dust",
            amount: 4
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 78,
        machineAllowance: 616,
        beltAllowance: 2640,
        newDeposits: [{
          block: "Uranium Deposit",
          offset: [53, 0, -53]
        }],
        unlocks: ["Collider", "Laser", "Focus Lens", "Wireless Terminal", "Comet Beacon"],
        reward: null
      }, {
        nameKey: "tierNovaCore",
        reactorTier: 5,
        cost: [{
          item: "Nova Matter",
          amount: 8
        }, {
          item: "Uranium Pellet",
          amount: 32
        }, {
          item: "Plutonium Pellet",
          amount: 6
        }, {
          item: "Comet Core",
          amount: 3
        }],
        charge: {
          items: [{
            item: "Spent Pellet",
            amount: 4
          }, {
            item: "Plutonium Pellet",
            amount: 1
          }],
          powerPerS: 1e4,
          seconds: 120
        },
        islandRadius: 80,
        machineAllowance: 680,
        beltAllowance: 2928,
        newDeposits: [],
        unlocks: ["Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool", "Nova Coupler", "Pocket Terminal", "Atomic Bomb", "Nova Wrench", "Nova Bomb"],
        reward: "Deposit Seed (Uranium)"
      }],
      Kr = 10;
    let Cr = !0;

    function br() {
      return Cr
    }

    function kr(rr) {
      Cr = rr
    }
    const Sr = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Rr() {
      return Cr ? sr.length : Kr
    }

    function Nr(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = sr[rr - 1]) || void 0 === tr ? void 0 : tr.reactorTier) && void 0 !== Lr ? Lr : 0
    }

    function yr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nr(rr) > 0;
      return tr && !Cr ? "hidden" : rr <= Lr ? "open" : tr ? Lr < 5 ? "hidden" : Lr < Kr ? "teaser" : "locked" : "locked"
    }

    function qr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: pr,
        n: sr
      } = er(rr);
      return {
        key: Lr[pr],
        params: {
          [pr]: tr ? String(sr) : sr
        }
      }
    }
    const Br = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function ar(rr, Lr) {
      return Nr(rr) > 0 && Lr < Kr
    }

    function er(rr) {
      const Lr = Nr(rr);
      if (Lr > 0) return {
        kind: "atomic",
        n: Lr,
        short: `A${Lr}`
      };
      const tr = function(rr) {
        return rr >= 6 && rr <= 10 ? rr - 6 + 1 : 0
      }(rr);
      return tr > 0 ? {
        kind: "stage",
        n: tr,
        short: `S${tr}`
      } : {
        kind: "tier",
        n: rr,
        short: String(rr)
      }
    }

    function Zr(rr) {
      return sr[Math.max(1, Math.min(rr, sr.length)) - 1]
    }

    function vr(rr, Lr) {
      return rr < Lr ? function(rr) {
        var Lr;
        return null !== (Lr = sr[rr]) && void 0 !== Lr ? Lr : null
      }(rr) : null
    }
    const wr = "baf2coresubmit",
      xr = "baf2corebankpause",
      jr = "baf2coredeposit",
      gr = "baf2corechargepause";

    function cr(rr) {
      var Lr;
      return null !== (Lr = rr.baf2CoreOpen) && void 0 !== Lr ? Lr : Kr
    }
    const lr = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function fr(rr) {
      return lr.includes(rr)
    }
    const ur = (rr, Lr) => Lr.map((Lr => [Lr, [rr]])),
      Hr = Object.fromEntries([...ur("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...ur("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...ur("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...ur("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...ur("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...ur("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...ur("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...ur("Parts Bench", ["Focus Lens"]), ...ur("Machine Bench", ["Laser", "Collider"]), ...ur("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...ur("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...ur("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...ur("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...ur("Tool Bench", ["Mob Cage"]), ...ur("Tool Bench", ["Pocket Terminal"]), ...ur("Tool Bench", ["Comet Beacon"]), ...ur("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Er(rr) {
      var Lr;
      return null !== (Lr = Hr[rr]) && void 0 !== Lr ? Lr : ["Workbench"]
    }

    function Yr(rr) {
      return Er(rr)[0]
    }
    sr.slice(1).map(((rr, Lr) => `Core Tier ${Lr+2}`));
    var Fr = tr(10657);
    const ir = ["on", "hud", "off"];

    function nr(rr) {
      return "on" === rr
    }
    var Dr = tr(388);
    const Tr = "Mob Farm",
      Jr = {
        Pig: 1,
        Cow: 1,
        Sheep: 1,
        Deer: 1,
        Stag: 1,
        "Draugr Zombie": 2,
        "Draugr Skeleton": 2,
        "Cave Golem": 3,
        "Magma Golem": 3
      },
      Wr = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Pr = {
        1: 20,
        2: 60,
        3: 120
      },
      or = "baf2farmvoid",
      Or = "Caged ",
      Ar = " Spawner Block";

    function dr(rr) {
      return `lifeform:${(0,Dr.Te)(rr)}`
    }

    function Ir(rr) {
      if (!rr) return null;
      if (rr.startsWith(Or)) {
        const Lr = rr.slice(6);
        return Wr.includes(Lr) ? Lr : null
      }
      if (rr.endsWith(Ar)) {
        const Lr = rr.slice(0, -14);
        return void 0 !== Jr[Lr] ? Lr : null
      }
      return null
    }

    function Xr(rr) {
      return !0 === rr.mobFarm
    }

    function Mr(rr, Lr) {
      return Pr[Jr[Lr]] * rr.opMs / 1e3
    }
    const hr = new Map;
    const mr = "baf2islands",
      Gr = "baf2islandnew";

    function Qr(rr) {
      const Lr = sr.findIndex((Lr => Lr.unlocks.includes(rr)));
      return Lr < 0 ? 1 : Lr + 1
    }

    function Vr(rr) {
      return Math.floor(rr).toLocaleString("en-US")
    }
    var zr = tr(40681);
    const Ur = "baf2terminaltake",
      rL = "baf2terminalput",
      LL = ["one", "stack", "fill"];

    function tL(rr, Lr, tr) {
      return `${Ur} ${rr} ${Lr} ${tr}`
    }

    function pL(rr, Lr, tr) {
      return `${rL} ${rr} ${Lr} ${tr}`
    }

    function sL(rr) {
      return `${rL} ${rr}`
    }
    const KL = [
      [`${Ur} `, "take"],
      [`${rL} `, "put"]
    ];

    function CL(rr) {
      const Lr = KL.find((Lr => {
        let [tr] = Lr;
        return rr.startsWith(tr)
      }));
      if (!Lr) return null;
      const [tr, pr] = Lr, [sr, Kr, ...Cr] = rr.slice(tr.length).trim().split(" "), br = Number(sr);
      if (!Number.isSafeInteger(br) || br <= 0) return null;
      if ("put" === pr && void 0 === Kr) return {
        kind: "putAll",
        seq: br
      };
      const kr = function(rr) {
        if (LL.includes(rr)) return rr;
        const Lr = Number(rr);
        return /^\d+$/.test(rr) && Number.isSafeInteger(Lr) && Lr > 0 ? Lr : null
      }(null !== Kr && void 0 !== Kr ? Kr : "");
      return null === kr || 0 === Cr.length ? null : {
        kind: pr,
        seq: br,
        mode: kr,
        item: Cr.join(" ")
      }
    }

    function bL(rr, Lr) {
      const tr = "number" === typeof rr ? rr : "one" === rr ? 1 : "stack" === rr ? 99 : Lr;
      return Math.min(Lr, tr)
    }

    function kL(rr, Lr) {
      const tr = rr => "number" === typeof rr ? rr : "one" === rr ? 1 : 99;
      return "fill" === rr || "fill" === Lr ? "fill" : tr(rr) + tr(Lr)
    }

    function SL(rr, Lr) {
      const tr = CL(rr),
        pr = CL(Lr),
        sr = tr && pr ? function(rr, Lr) {
          return "take" === rr.kind || "take" === Lr.kind ? "take" === rr.kind && "take" === Lr.kind && rr.item === Lr.item ? {
            ...Lr,
            mode: kL(rr.mode, Lr.mode)
          } : null : "putAll" === rr.kind || "putAll" === Lr.kind ? {
            kind: "putAll",
            seq: Lr.seq
          } : rr.item === Lr.item ? {
            ...Lr,
            mode: kL(rr.mode, Lr.mode)
          } : null
        }(tr, pr) : null;
      return sr ? "putAll" === (Kr = sr).kind ? sL(Kr.seq) : "put" === Kr.kind ? pL(Kr.seq, Kr.mode, Kr.item) : tL(Kr.seq, Kr.mode, Kr.item) : null;
      var Kr
    }
    const RL = "baf2rx";

    function NL(rr, Lr) {
      for (var tr = arguments.length, pr = new Array(tr > 2 ? tr - 2 : 0), sr = 2; sr < tr; sr++) pr[sr - 2] = arguments[sr];
      return [RL, rr[0], rr[1], rr[2], Lr, ...pr].join(" ")
    }
    const yL = 2,
      qL = 4,
      BL = 8,
      aL = 16,
      eL = 32,
      ZL = 64,
      vL = 128,
      wL = 256,
      xL = 512,
      jL = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      gL = [{
        item: "Raw Voltite",
        chance: .545
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }, {
        item: "Comet Shard",
        chance: .0025
      }, {
        item: "Dusk Moss",
        chance: .0025
      }];
    const cL = "Biomass",
      lL = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function fL(rr) {
      return {
        input: cL,
        inputAmount: 1,
        output: rr,
        outputAmount: 1
      }
    }
    const uL = "baf2synth",
      HL = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      EL = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      YL = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      FL = function(rr, Lr) {
        return {
          input: rr,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Lr,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      iL = function(rr, Lr) {
        return {
          ...FL(rr, Lr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      nL = EL.map((rr => iL(rr, "Biomass", 2))),
      DL = {
        "Burner Drill": {
          kind: "Burner Drill",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: []
        },
        Crusher: {
          kind: "Crusher",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [FL("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), FL("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), FL("Raw Gold", "Gold Grit", 2), FL("Messy Stone", "Sand"), FL("Gravel", "Sand"), FL("Raw Voltite", "Voltite Dust", 2), FL("Moonstone", "Moonstone Dust", 4), FL("Wheat Seeds", "Fertiliser"), FL("Raw Uranium", "Uranium Grit", 2), iL("Mossy Messy Stone", "Sand"), ...nL],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [FL("Iron Grit", "Iron Bar"), FL("Copper Grit", "Copper Bar"), FL("Gold Grit", "Gold Bar"), FL("Raw Iron", "Iron Bar"), FL("Raw Copper", "Copper Bar"), FL("Raw Gold", "Gold Bar"), FL("Sand", "Glass"), FL("Messy Stone", "Stone"), ...Dr.rd.map((rr => FL(rr, "Charcoal", 1, 4))), FL("Wheat", "Bread", 1, 2), ...EL.map(((rr, Lr) => iL(rr, YL[Lr])))],
          couplable: !0
        },
        Generator: {
          kind: "Generator",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Coal", "Charcoal"],
          powerMade: 80
        },
        Press: {
          kind: "Press",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [FL("Iron Bar", "Iron Plate"), FL("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [FL("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [FL("Iron Grit", "Steel Bar", 1, 2)],
          fuels: ["Coal", "Charcoal"],
          couplable: !0
        },
        "Electric Drill": {
          kind: "Electric Drill",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 16
        },
        Assembler: {
          kind: "Assembler",
          opMs: 6e3,
          inputSlot: null,
          inputSlots: [0, 1, 2, 3],
          fuelSlot: null,
          outputSlots: [4, 5, 6],
          recipes: [],
          powerPerOp: 48,
          bench: null
        },
        "Tree Cutter": {
          kind: "Tree Cutter",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [1, 2, 3],
          recipes: [],
          treeCutter: !0
        },
        "Volt Engine": {
          kind: "Volt Engine",
          opMs: 4e3,
          inputSlot: null,
          fuelSlot: 0,
          outputSlots: [],
          recipes: [],
          fuels: ["Voltite Cell"],
          powerMade: 400
        },
        "Deep Drill": {
          kind: "Deep Drill",
          opMs: 1e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 24
        },
        "Shatter Mill": {
          kind: "Shatter Mill",
          opMs: 1e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [FL("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), FL("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), FL("Raw Gold", "Gold Grit", 3), FL("Raw Voltite", "Voltite Dust", 3), FL("Messy Stone", "Sand", 2), FL("Gravel", "Sand", 2), FL("Moonstone", "Moonstone Dust", 6), FL("Raw Uranium", "Uranium Grit", 3), iL("Mossy Messy Stone", "Sand", 2), ...nL],
          powerPerOp: 24
        },
        "Sky Tap": {
          kind: "Sky Tap",
          opMs: 12e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [0, 1, 2],
          recipes: [],
          powerPerOp: 72,
          table: jL
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [FL("Coal", "Diamond", 1, 24), FL("Voltite Dust", "Moonstone", 1, 12)],
          powerPerOp: 1200
        },
        Recycler: {
          kind: "Recycler",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 48,
          recycles: !0
        },
        "Crop Harvester": {
          kind: "Crop Harvester",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 16,
          field: !0
        },
        "Mob Farm": {
          kind: "Mob Farm",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3, 4, 5, 6],
          recipes: [],
          powerPerOp: 240,
          mobFarm: !0
        },
        ...zr.j
      },
      TL = {
        Crusher: [FL("Spent Pellet", "Glow Dust"), FL("Wheat Seeds", "Biomass"), FL("Wheat", "Biomass"), FL("Dead Bush", "Biomass"), FL("Dusk Moss", "Biomass"), FL("Rotten Flesh", "Biomass"), FL("Bone", "Biomass", 2)],
        "Shatter Mill": [FL("Spent Pellet", "Glow Dust"), FL("Wheat Seeds", "Biomass"), FL("Wheat", "Biomass"), FL("Dead Bush", "Biomass"), FL("Dusk Moss", "Biomass"), FL("Rotten Flesh", "Biomass"), FL("Bone", "Biomass", 2), ...Dr.rd.map((rr => FL(rr, "Biomass")))],
        Smelter: [FL("Biomass", "Fertiliser", 2)],
        Press: [FL("Coal", "Graphite", 1, 4)]
      },
      JL = "Power Coupler",
      WL = "Advanced Coupler",
      PL = "Nova Coupler",
      oL = [{
        item: JL,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: WL,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: PL,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const OL = new Map;

    function AL(rr) {
      var Lr, tr;
      return null !== (Lr = null !== (tr = rr.fuelSlot) && void 0 !== tr ? tr : rr.couplerSlot) && void 0 !== Lr ? Lr : null
    }

    function dL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!rr.couplable) throw new Error(`${rr.kind} takes no Power Coupler`);
      let tr = OL.get(rr);
      tr || (tr = [], OL.set(rr, tr));
      let pr = tr[Lr];
      if (!pr) {
        var sr;
        const {
          divisor: Kr,
          powerPerS: Cr
        } = oL[Lr - 1], br = rr.opMs / Kr, kr = void 0 !== rr.fluidMade || void 0 !== rr.cryoMade ? rr.powerPerOp : Cr * br / 1e3;
        pr = {
          ...rr,
          fuelSlot: null,
          couplerSlot: null !== (sr = AL(rr)) && void 0 !== sr ? sr : void 0,
          opMs: br,
          powerPerOp: kr,
          coupled: !0
        }, Lr > 1 && (pr = {
          ...pr,
          couplerLevel: Lr
        }), tr[Lr] = pr
      }
      return pr
    }
    const IL = new Map;
    const XL = new Map;

    function ML(rr, Lr) {
      if (null === Lr || (tr = Lr, !lL.includes(tr))) return rr;
      var tr;
      let pr = XL.get(Lr);
      return pr || (pr = {
        ...rr,
        recipes: [fL(Lr)]
      }, XL.set(Lr, pr)), pr
    }

    function hL(rr) {
      return !0 === rr.synth
    }
    const mL = (rr, Lr, tr, pr) => ({
        output: rr,
        outputAmount: Lr,
        tier: tr,
        inputs: pr.map((rr => {
          let [Lr, tr] = rr;
          return {
            item: Lr,
            amount: tr
          }
        }))
      }),
      GL = Object.fromEntries([mL("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), mL("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), mL("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), mL("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), mL("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), mL("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), mL("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), mL("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), mL("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), mL("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), mL("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), mL("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), mL("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), mL("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), mL("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), mL("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), mL("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), mL("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), mL("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), mL("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), mL("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), mL("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), mL("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), mL("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), mL("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), mL("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), mL("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), mL("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), mL("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), mL("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((rr => [rr.output, rr]))),
      QL = new Map;

    function VL(rr, Lr) {
      let tr = DL[rr];
      if (Lr.atomic && (tr = function(rr) {
          const Lr = TL[rr.kind];
          if (!Lr) return rr;
          let tr = IL.get(rr.kind);
          if (!tr) {
            const pr = new Set(Lr.map((rr => rr.input))),
              sr = rr.recipes.filter((rr => !pr.has(rr.input)));
            tr = {
              ...rr,
              recipes: [...sr, ...Lr]
            }, IL.set(rr.kind, tr)
          }
          return tr
        }(tr)), tr.synth) return ML(tr, Lr.taught);
      if (Lr.coupled && tr.couplable) return dL(tr, Lr.level);
      const pr = tr.inputSlots && null !== Lr.taught ? GL[Lr.taught] : void 0;
      if (!pr) return tr;
      const sr = `${rr}|${pr.output}`;
      let Kr = QL.get(sr);
      return Kr || (Kr = {
        ...tr,
        bench: pr
      }, QL.set(sr, Kr)), Kr
    }
    const zL = ["Diamond", "Moonstone"];

    function UL(rr) {
      return new Set(rr.flatMap((rr => rr.bonus ? [rr.output, rr.bonus.item] : [rr.output])).filter((rr => !zL.includes(rr))))
    }
    const rt = Object.values(DL).flatMap((rr => rr.recipes));
    UL(rt.filter((rr => !0 !== rr.nuclear))), UL([...rt.filter((rr => !0 === rr.nuclear)), ...Object.values(TL).flat()]);

    function Lt(rr) {
      return null === rr.inputSlot && void 0 === rr.inputSlots && void 0 === rr.powerMade && void 0 === rr.fluidMade && !rr.treeCutter && void 0 === rr.table
    }

    function tt(rr) {
      return !0 === rr.treeCutter
    }
    const pt = ["Voltite Cell"];

    function st(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = rr.fuels) || void 0 === tr ? void 0 : tr.some((rr => pt.includes(rr)))) && void 0 !== Lr && Lr
    }
    const Kt = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Dr.rd.map((rr => [rr, 8e3]))),
        ...Object.fromEntries(Dr.ae.map((rr => [rr, 2e3]))),
        "Voltite Cell": 12e4
      },
      Ct = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      bt = {
        "Uranium Deposit": 4e3
      };

    function kt(rr) {
      var Lr;
      return null !== (Lr = Object.keys(Ct).find((Lr => Ct[Lr] === rr))) && void 0 !== Lr ? Lr : null
    }

    function St(rr) {
      return HL.includes(rr)
    }

    function Rt(rr) {
      return !0 !== rr.nuclear || br()
    }
    var Nt = tr(375);
    var yt = tr(10720),
      qt = tr(10666),
      Bt = tr(10728),
      et = tr(10716);
    const Zt = "Reactor Controller",
      vt = "Reactor Port",
      wt = "Battery Cell",
      xt = ["fuel", "water", "waste"],
      jt = {
        fuel: vt,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      gt = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      ct = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      lt = "Reactor Frame",
      ft = "Reactor Glass",
      ut = {
        edge: [lt],
        cap: [ft, vt],
        wall: [ft, vt],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Zt]
      },
      Ht = {
        edge: [wt],
        cap: [wt],
        wall: [wt],
        inside: [wt],
        ctrl: [wt]
      },
      Et = ["edge", "cap", "wall", "inside"],
      Yt = ["Reactor Slag"];

    function Ft(rr) {
      return Yt.includes(it(rr))
    }

    function it(rr) {
      const Lr = rr.indexOf("|");
      return Lr < 0 ? rr : rr.slice(0, Lr)
    }

    function nt(rr) {
      return it(rr) === Zt ? "reactor" : null
    }

    function Dt(rr) {
      return it(rr) !== vt ? null : rr.endsWith("|Water") ? "water" : rr.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Tt(rr) {
      const Lr = Dt(rr);
      return null === Lr ? null : Pt(jt[xt[(xt.indexOf(Lr) + 1) % xt.length]], function(rr) {
        return rr.includes(Jt)
      }(rr))
    }
    const Jt = "|meta|rot1|Formed",
      Wt = new Set([lt, ft, vt]);

    function Pt(rr, Lr) {
      var tr;
      const pr = it(rr);
      if (!Wt.has(pr)) return rr;
      if (pr !== vt) return Lr ? pr + Jt : pr;
      const sr = null !== (tr = Dt(rr)) && void 0 !== tr ? tr : "fuel";
      return Lr ? "fuel" === sr ? pr + Jt : `${pr}${Jt}|${"water"===sr?"Water":"Waste"}` : jt[sr]
    }

    function ot(rr, Lr) {
      const tr = sp(rr, Lr);
      if ("Air" === tr) return !1;
      const pr = "reactor" === rr ? ut : Ht;
      return Et.some((rr => pr[rr].includes(tr))) || "reactor" === rr && Yt.includes(tr)
    }

    function Ot(rr) {
      return ct[rr]
    }

    function At(rr) {
      var Lr;
      return null !== (Lr = gt[rr]) && void 0 !== Lr ? Lr : gt[1]
    }

    function dt(rr) {
      const [Lr, , tr] = At(rr);
      return [tr, 0, -Lr]
    }

    function It(rr, Lr, tr, pr, sr, Kr) {
      return {
        ctrl: [rr[0], rr[1], rr[2]],
        rot: gt[Lr] ? Lr : 1,
        w: tr,
        h: pr,
        d: sr,
        cu: Kr[0],
        cv: Kr[1]
      }
    }

    function Xt(rr, Lr) {
      return "reactor" === rr ? [Math.floor((Lr - 1) / 2), 0] : [0, 0]
    }

    function Mt(rr, Lr, tr, pr, sr) {
      let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr.rot;
      if (tr === rr.w && pr === rr.h && sr === rr.d && Kr === rr.rot) return rr;
      const [Cr] = Xt(Lr, rr.w);
      if (rr.cu === Cr && rr.cv <= 1) return It(rr.ctrl, Kr, tr, pr, sr, Xt(Lr, tr));
      const br = (rr, Lr) => Math.max(1, Math.min(Lr, rr));
      return It(rr.ctrl, Kr, tr, pr, sr, [br(rr.cu, tr - 2), 0 === rr.cv ? 0 : br(rr.cv, pr - 2)])
    }
    const ht = 11,
      mt = 2 * ht + 1;
    new Uint8Array(mt * mt * mt);

    function Gt(rr) {
      return rr.w * rr.h * rr.d
    }

    function Qt(rr) {
      const Lr = dt(rr.rot);
      return [rr.ctrl[0] - Lr[0] * rr.cu, rr.ctrl[1] - rr.cv, rr.ctrl[2] - Lr[2] * rr.cu]
    }

    function Vt(rr) {
      return rr.cv * rr.d * rr.w + rr.cu
    }

    function zt(rr, Lr) {
      const tr = Lr % rr.w,
        pr = Math.floor(Lr / rr.w) % rr.d;
      return [tr, Math.floor(Lr / (rr.w * rr.d)), pr]
    }

    function Ut(rr, Lr) {
      const [tr, pr, sr] = zt(rr, Lr), Kr = Qt(rr), Cr = At(rr.rot), br = dt(rr.rot);
      return [Kr[0] + br[0] * tr - Cr[0] * sr, Kr[1] + pr, Kr[2] + br[2] * tr - Cr[2] * sr]
    }

    function rp(rr, Lr) {
      const tr = Qt(rr),
        pr = At(rr.rot),
        sr = dt(rr.rot),
        Kr = Lr[0] - tr[0],
        Cr = Lr[2] - tr[2],
        br = Kr * sr[0] + Cr * sr[2],
        kr = -(Kr * pr[0] + Cr * pr[2]),
        Sr = Lr[1] - tr[1];
      return br < 0 || br >= rr.w || Sr < 0 || Sr >= rr.h || kr < 0 || kr >= rr.d ? -1 : (Sr * rr.d + kr) * rr.w + br
    }

    function Lp(rr, Lr) {
      if (Lr === Vt(rr)) return "ctrl";
      const [tr, pr, sr] = zt(rr, Lr), Kr = 0 === pr || pr === rr.h - 1, Cr = Number(0 === tr || tr === rr.w - 1) + Number(Kr) + Number(0 === sr || sr === rr.d - 1);
      return Cr >= 2 ? "edge" : 1 === Cr ? Kr ? "cap" : "wall" : "inside"
    }

    function tp(rr, Lr) {
      const [tr, pr, sr] = zt(rr, Lr);
      return 0 === tr || tr === rr.w - 1 || 0 === pr || pr === rr.h - 1 || 0 === sr || sr === rr.d - 1 ? -1 : ((pr - 1) * (rr.d - 2) + (sr - 1)) * (rr.w - 2) + (tr - 1)
    }

    function pp(rr, Lr) {
      const tr = rr.w - 2,
        pr = rr.d - 2,
        sr = Lr % tr + 1,
        Kr = Math.floor(Lr / tr) % pr + 1;
      return ((Math.floor(Lr / (tr * pr)) + 1) * rr.d + Kr) * rr.w + sr
    }

    function sp(rr, Lr) {
      const tr = it(Lr);
      return "reactor" === rr && tr === Zt ? lt : tr
    }

    function Kp(rr, Lr, tr) {
      const pr = "ctrl" === Lr ? it(tr) : sp(rr, tr);
      return ("reactor" === rr ? ut : Ht)[Lr].includes(pr) ? "ok" : "Air" === pr ? "missing" : ot(rr, tr) ? "wrong" : "blocked"
    }

    function Cp(rr, Lr) {
      return "battery" === rr ? wt : "inside" === Lr ? null : function(rr, Lr) {
        if ("inside" === Lr || "ctrl" === Lr || "battery" === rr) return null;
        return "edge" === Lr ? lt : ft
      }(rr, Lr)
    }
    const bp = {
        LASER_DRAW: 5e3,
        FOCUS_BY_LASERS: [0, 1e3, 2500, 5e3, 8e3],
        NOVA_FOCUS: 48e4,
        NOVA_SA: 16,
        NOVA_GD: 4,
        SA_CAP: 128,
        GD_CAP: 32,
        OUT_CAP: 16,
        MIN_SPOTS: 2,
        LASER_D: 3,
        RESERVE_MIN: 8e3,
        RESERVE_CAP_SHARE: .5,
        SHORT_BACKOFF_MS: 5e3,
        BEAM_OFF_MS: 7e3,
        HIT_MS: 250,
        HIT_HP: 10,
        WARN_CLEAR_MS: 1e4,
        GHOST_REACH: 12,
        MAX_PER_ISLAND: 8
      },
      kp = "Collider",
      Sp = "Laser",
      Rp = "Star Alloy",
      Np = "Glow Dust",
      yp = [kp, "_Collider Focus"];

    function qp(rr) {
      return yp.indexOf(it(rr))
    }

    function Bp(rr) {
      return it(rr) === Sp
    }

    function ap(rr) {
      return [
        [rr[0], rr[1], rr[2]],
        [rr[0], rr[1] + 1, rr[2]]
      ]
    }
    const ep = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Zp(rr, Lr, tr) {
      const pr = ep[Lr];
      return [rr[0] + pr[0] * tr, rr[1], rr[2] + pr[2] * tr]
    }

    function vp(rr, Lr) {
      if (Lr[1] !== rr[1]) return null;
      const tr = Lr[0] - rr[0],
        pr = Lr[2] - rr[2];
      if (0 !== tr === (0 !== pr)) return null;
      const sr = Math.abs(tr + pr);
      if (sr > bp.LASER_D) return null;
      return {
        dir: pr < 0 ? 0 : tr > 0 ? 1 : pr > 0 ? 2 : 3,
        gb: sr
      }
    }

    function wp(rr, Lr, tr) {
      const pr = Lr => Math.abs(rr[0] - Lr[0]) <= 1 && Math.abs(rr[1] - Lr[1]) <= 1;
      return pr(Lr) || pr(tr)
    }

    function xp(rr, Lr) {
      return function(rr, Lr, tr, pr) {
        return [0, 1, 2, 3].map((sr => {
          for (let Kr = 1; Kr <= bp.LASER_D; Kr++) {
            const Cr = Zp(rr, sr, Kr);
            if (wp([Cr[0], Cr[2]], Lr, tr) || !pr(Cr)) return !1
          }
          return !0
        }))
      }(ap(rr)[1], Lr.spawnXZ, Lr.coreXZ, (rr => rr[1] >= yt.u && rr[1] < yt.u + yt.x && rr[0] >= Lr.minXZ[0] && rr[0] <= Lr.maxXZ[0] && rr[2] >= Lr.minXZ[1] && rr[2] <= Lr.maxXZ[1]))
    }
    const jp = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function gp(rr) {
      return Math.max(48 + 16 * rr, Zr(rr).machineAllowance)
    }
    const cp = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function lp(rr) {
      const Lr = rr.split("|")[0];
      return cp.includes(Lr) ? "Solar Panel" : Lr === Bt.e ? "Fluid Pipe" : qp(Lr) >= 0 ? "Collider" : (tr = Lr, jp.includes(tr) ? Lr : null);
      var tr
    }
    const fp = "buildAFactory2Game:solarPanelDescription";
    const Hp = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Ep(rr, Lr) {
      var tr;
      return null !== (tr = Hp.find((tr => {
        var pr;
        return (null !== (pr = rr.level(tr)) && void 0 !== pr ? pr : 0) >= Lr
      }))) && void 0 !== tr ? tr : null
    }
    const Yp = "buildAFactory2Game:";
    let Fp = null;
    const ip = {
        Workbench: "lookWorkbench",
        Furnace: "lookFurnace",
        Chest: "lookChest",
        Stone: "lookStone",
        "Messy Stone": "lookMessyStone",
        Gravel: "lookGravel",
        Sand: "lookSand",
        "Tilled Soil": "lookTilledSoil",
        "Fertilised Soil": "lookFertilisedSoil",
        "Wheat Seeds": "lookWheatGrowing",
        Wheat: "lookWheatRipe",
        "Loot Chest": "lookRuinChest"
      },
      np = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Dp = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Tp = {
        "Loot Chest": `${Yp}lookRuinChestName`
      };

    function Jp(rr, Lr) {
      var tr, pr, sr;
      let Kr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr;
      if ("Solar Panel" === lp(Lr)) return {
        name: (0, Dr.df)(rr.displayName("Solar Panel")),
        detail: fp,
        detailItem: null
      };
      const Cr = Lr.endsWith(" Ore"),
        kr = (Fp ??= new Set([...Object.keys((0, qt.e)()), ...Object.keys((0, Bt.p)())].map((rr => rr.split("|")[0]))), Fp).has(Lr),
        Sr = Cr || kr ? null : function(rr) {
          var Lr;
          return rr.endsWith(" Log") && !rr.startsWith("Barkless ") ? "lookLog" : rr.endsWith(" Sapling") ? "lookSapling" : rr.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Lr = ip[rr]) && void 0 !== Lr ? Lr : null
        }(Lr);
      if (!rr.isBlock(Lr) || !Cr && !kr && null === Sr) return null;
      const Rr = null !== (tr = Tp[Lr]) && void 0 !== tr ? tr : (0, Dr.mc)(Lr, null !== (pr = rr.displayName(Kr)) && void 0 !== pr ? pr : rr.displayName(Lr));
      if (null !== Sr) return {
        name: Rr,
        detail: `${Yp}${Sr}`,
        detailItem: null
      };
      const Nr = null !== (sr = np[Lr]) && void 0 !== sr ? sr : br() ? Dp[Lr] : void 0;
      if (kr && void 0 !== Nr) return {
        name: Rr,
        detail: `${Yp}${Nr}`,
        detailItem: null
      };
      const yr = Ct[Lr];
      if (void 0 !== yr) return {
        name: Rr,
        detail: `${Yp}lookDeposit`,
        detailItem: (0, Dr.mc)(yr, rr.displayName(yr))
      };
      const qr = rr.harvestLevel(Lr);
      if (Cr && "rock" === rr.harvestType(Lr) && 0 !== qr) {
        const Lr = Ep(rr, null !== qr && void 0 !== qr ? qr : 0);
        if (Lr === Hp[0]) return {
          name: Rr,
          detail: `${Yp}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Lr) return {
          name: Rr,
          detail: `${Yp}lookPickaxe`,
          detailItem: (0, Dr.mc)(Lr, rr.displayName(Lr))
        }
      }
      return {
        name: Rr,
        detail: (0, Dr.df)(rr.description(Lr)),
        detailItem: null
      }
    }

    function Wp(rr) {
      return rr < yt.u - 24
    }
    const Pp = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const op = "Wrench",
      Op = "Nova Wrench";

    function Ap(rr) {
      return rr === op || rr === Op
    }
    const dp = [...yt.Q, "Belt Lift", "Belt Drop"];
    const Ip = ["Belt Lift", "Belt Drop"],
      Xp = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Mp(rr) {
      return rr.split("|")[0]
    }

    function hp(rr) {
      const Lr = /\|rot(\d)/.exec(rr);
      return Lr ? Number(Lr[1]) : 1
    }

    function mp(rr) {
      return rr % 4 + 1
    }

    function Gp(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Lr && "" === tr ? rr : `${rr}|meta|rot${Lr}${tr}`
    }

    function Qp(rr) {
      return Mp(rr) === yt.H ? (0, yt.W)(rr) ? "gateRight" : "gateLeft" : (0, yt.cb)(rr)
    }

    function Vp(rr) {
      const Lr = Mp(rr),
        tr = hp(rr);
      if (yt.Q.includes(Lr)) return (0, yt.S)(Lr, mp(tr), null);
      if (Lr === yt.j) return (0, yt.hb)(mp(tr), (0, yt._)(rr));
      if (Lr === yt.K) {
        const pr = Xp[(0, yt.cb)(rr)];
        return null === pr ? Gp(Lr, mp(tr)) : Gp(Lr, tr, yt.N[pr])
      }
      return Lr === yt.H ? (0, yt.W)(rr) ? Gp(Lr, mp(tr)) : Gp(Lr, tr, yt.q) : et.d.includes(Lr) && !Ip.includes(Lr) || St(Lr) ? Gp(Lr, mp(tr)) : null
    }

    function zp(rr) {
      return et.d.includes(rr) || St(rr) || null !== lp(rr)
    }

    function Up(rr) {
      return "Solar Panel" === lp(rr)
    }
    const rs = "buildAFactory2Game:",
      Ls = {
        leftFront: `${rs}lookSplitDetail_leftFront`,
        frontRight: `${rs}lookSplitDetail_frontRight`,
        gateRight: `${rs}lookGateDetail_gateRight`
      };

    function ts(rr, Lr) {
      var tr;
      let pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sr = Qp(rr),
        Kr = null === sr ? null : `${rs}${sr.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${sr}`,
        Cr = null === sr ? null : null !== (tr = Ls[sr]) && void 0 !== tr ? tr : null;
      if (Ap(Lr) && pr) {
        const tr = Mp(rr);
        return Lr === Op && br() && function(rr) {
          return dp.includes(Mp(rr))
        }(rr) ? {
          mode: Kr,
          detail: Cr,
          next: `${rs}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Kr,
          detail: Cr,
          next: zp(tr) && !Up(tr) ? `${rs}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const kr = Ap(Lr) ? Vp(rr) : null;
      if (null === kr) return {
        mode: Kr,
        detail: Cr,
        next: null,
        nextState: null
      };
      const Sr = Qp(kr);
      return null === Sr || hp(kr) !== hp(rr) ? {
        mode: Kr,
        detail: Cr,
        next: `${rs}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Kr,
        detail: Cr,
        next: `${rs}lookWrenchNext`,
        nextState: `${rs}lookWrenchState_${Sr}`
      }
    }
    const ps = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const ss = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Ks(rr) {
      return [0, 1, 2, 3].map((Lr => 0 !== (rr & 1 << Lr)))
    }

    function Cs(rr) {
      const Lr = [];
      for (let tr = 8; tr + 2 < rr.length; tr += 3) Lr.push([rr[tr], rr[tr + 1], rr[tr + 2]]);
      return {
        focus: [rr[0], rr[1], rr[2]],
        lasers: Ks(rr[3]),
        open: Ks(rr[4]),
        live: Ks(rr[5]),
        on: 1 === rr[6],
        state: ss[rr[7]],
        blockers: Lr
      }
    }
    const bs = "Arc Caster",
      ks = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Ss = (Object.values(ks), "Jet Chestplate"),
      Rs = "Nova Jet Chestplate",
      Ns = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      ys = Object.values(Ns);

    function qs(rr, Lr, tr) {
      return Math.min(function(rr) {
        return br() && Nr(rr) >= 5 ? 20 : 10
      }(tr), Math.floor(function(rr, Lr) {
        return Math.max(0, rr) + (br() ? Math.max(0, Lr) : 0)
      }(rr, Lr) / 5))
    }

    function Bs(rr, Lr, tr) {
      const pr = qs(Lr, tr, rr),
        sr = Nr(rr),
        Kr = (sr >= 3 ? 55 : sr >= 1 ? 50 : rr >= 8 ? 45 : 30) + pr,
        Cr = Math.max(100 + pr, 2 * Kr);
      return {
        arcDamage: Kr,
        arcPierce: rr >= 7 ? 2 : 1,
        arcChain: rr >= 10,
        barrierMax: (sr >= 4 ? 100 : sr >= 2 ? 90 : rr >= 9 ? 80 : rr >= 6 ? 60 : 40) + 5 * pr,
        barrierRegenPerS: sr >= 5 ? 20 : rr >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * pr,
        novaShieldRegenPerS: 32,
        bladeDamage: Cr,
        bladePunch: Math.round(.5 * Cr),
        forgeRank: pr
      }
    }
    const as = {
      6: "gearPerkStage1",
      7: "gearPerkStage2",
      8: "gearPerkStage3",
      9: "gearPerkStage4",
      10: "gearPerkStage5",
      11: "gearPerkAtomic1",
      12: "gearPerkAtomic2",
      13: "gearPerkAtomic3",
      14: "gearPerkAtomic4",
      15: "gearPerkAtomic5"
    };
    var es = tr(38979),
      Zs = tr(3677),
      vs = tr(3672),
      ws = tr(26),
      xs = tr(1864),
      gs = tr(1218),
      cs = tr.n(gs);

    function ls(rr) {
      return !0 === rr.field
    }
    const fs = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function us(rr) {
      return fs.has(rr) ? `buildAFactory2Game:itemPlural_${(0,Dr.Te)(rr)}` : null
    }
    var Hs = tr(1317),
      Es = tr(1554),
      Ys = tr(2227),
      Fs = tr(2207),
      is = tr(1627),
      ns = tr(38976),
      Ds = tr(33),
      Ts = tr(38971);
    const Ws = "baf2QuestView",
      Ps = "baf2PlayerY",
      os = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Os {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = rr, this.view = {
          name: null,
          rows: [],
          reward: null,
          goal: null,
          pulse: 0,
          itemNames: {},
          side: null,
          sideCameUpAt: 0,
          tier: null,
          core: null,
          chapters: null,
          also: [],
          depth: null,
          tutorial: "on",
          tutorialKnown: !1
        }, this.pickedTutorial = null, this.pickSeq = 0, this.serverTutorial = "on", this.pickTimer = null, this.clearTimer = null, this.sidesSeen = new Set, this.playerY = null
      }
      get() {
        return this.view
      }
      set(rr, Lr) {
        var tr, pr, sr, Kr, Cr, br, kr, Sr;
        const Rr = JSON.stringify(rr.baf2QuestName) === JSON.stringify(this.view.name),
          Nr = new Set(this.view.rows.filter((rr => rr.done)).map((rr => rr.id))),
          yr = new Set(this.view.rows.filter((rr => rr.justFinished)).map((rr => rr.id))),
          qr = rr.baf2QuestSide,
          Br = null !== qr && !0 === rr.baf2QuestSideFocus;
        let ar = !1,
          er = 0;
        const Zr = rr.baf2QuestSteps.map((rr => {
            const Lr = Gs(rr, os.has(rr[0]) ? rr[0] : "" + er++),
              tr = Rr && Lr.done && !Nr.has(Lr.id);
            return Lr.justFinished = tr || Rr && Lr.done && yr.has(Lr.id), ar ||= tr, Lr
          })),
          vr = ms(Zr);
        vr >= 0 && !Br && (Zr[vr].current = !0);
        const wr = !Rr && null !== rr.baf2QuestName,
          xr = JSON.stringify(qr && [qr[0], qr[1]]),
          jr = xr === JSON.stringify(null !== (tr = null === (pr = this.view.side) || void 0 === pr ? void 0 : pr.name) && void 0 !== tr ? tr : null),
          gr = null !== qr && !this.sidesSeen.has(xr);
        gr && this.sidesSeen.add(xr), this.serverTutorial = null !== (sr = rr.baf2QuestTutorial) && void 0 !== sr ? sr : "on", (null !== (Kr = rr.baf2QuestTutorialSeq) && void 0 !== Kr ? Kr : 0) >= this.pickSeq && this.endPick();
        const cr = !Rr || !jr || rr.baf2QuestTier !== this.view.tier;
        this.view = {
          name: rr.baf2QuestName,
          rows: Zr,
          reward: rr.baf2QuestReward,
          goal: rr.baf2QuestGoal,
          pulse: this.view.pulse + (ar || wr ? 1 : 0),
          itemNames: Lr,
          side: qr && {
            name: [qr[0], qr[1]],
            row: {
              ...Gs(qr[2], "side"),
              current: Br
            },
            goal: null !== (Cr = qr[3]) && void 0 !== Cr ? Cr : null
          },
          sideCameUpAt: gr ? Date.now() : this.view.sideCameUpAt,
          tier: rr.baf2QuestTier,
          core: rr.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (br = rr.baf2QuestAlso) && void 0 !== br ? br : [],
          depth: null !== (kr = rr.baf2QuestDepth) && void 0 !== kr ? kr : null,
          tutorial: null !== (Sr = this.pickedTutorial) && void 0 !== Sr ? Sr : this.serverTutorial,
          tutorialKnown: !0
        }, this.qN(), ar && this.scheduleClear(), cr && this.requestBook()
      }
      setTutorial(rr) {
        return this.endPick(), this.pickedTutorial = rr, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.qN()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: rr
        }, this.qN(), this.pickSeq
      }
      onPlayerY(rr) {
        const Lr = Math.floor(rr);
        Lr !== this.playerY && (this.playerY = Lr, this.view.depth && Ds.l.qN(Ps, Lr))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(rr) {
        this.view = {
          ...this.view,
          chapters: rr.baf2BookChapters
        }, this.qN()
      }
      dispose() {
        this.stopClear(), this.endPick()
      }
      endPick() {
        this.pickedTutorial = null, null !== this.pickTimer && (clearTimeout(this.pickTimer), this.pickTimer = null)
      }
      stopClear() {
        null !== this.clearTimer && (clearTimeout(this.clearTimer), this.clearTimer = null)
      }
      scheduleClear() {
        this.stopClear(), this.clearTimer = setTimeout((() => {
          this.clearTimer = null, this.view = {
            ...this.view,
            rows: this.view.rows.map((rr => rr.justFinished ? {
              ...rr,
              justFinished: !1
            } : rr))
          }, this.qN()
        }), 2400)
      }
      qN() {
        Ds.l.qN(Ws, this.view, !0)
      }
    }

    function As(rr, Lr) {
      return rr.sideCameUpAt > 0 && Lr - rr.sideCameUpAt < 2400
    }

    function ds(rr) {
      return (null === rr.name || Is(rr)) && null === rr.side && null !== rr.chapters
    }

    function Is(rr) {
      var Lr;
      return "quest_forgeOngoing" === (null === (Lr = rr.name) || void 0 === Lr ? void 0 : Lr[0])
    }

    function Xs(rr) {
      return rr.filter((rr => !os.has(rr.key)))
    }

    function Ms(rr) {
      return rr.key.startsWith("stepCraft")
    }

    function hs(rr, Lr) {
      const tr = new Set,
        pr = rr.side ? [...rr.rows, rr.side.row] : rr.rows;
      for (const Kr of pr)
        if (!Kr.done) {
          !Kr.item || Lr && !Ms(Kr) || tr.add(Kr.item);
          for (const [rr, Lr, pr] of null !== (sr = Kr.chips) && void 0 !== sr ? sr : []) {
            var sr;
            Lr < pr && tr.add(rr)
          }
        } return tr
    }

    function ms(rr) {
      const Lr = rr.findIndex((rr => !rr.done && !rr.away));
      return Lr >= 0 ? Lr : rr.findIndex((rr => !rr.done))
    }

    function Gs(rr, Lr) {
      let [tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr] = rr;
      return {
        id: Lr,
        key: tr,
        params: pr,
        item: sr,
        amount: Kr,
        total: Cr,
        done: br,
        chips: null !== kr && void 0 !== kr ? kr : null,
        current: !1,
        away: !0 === Sr,
        madeFor: null !== Rr && void 0 !== Rr ? Rr : [],
        also: null !== Nr && void 0 !== Nr ? Nr : [],
        justFinished: !1
      }
    }
    const Qs = "baf2QuestItems",
      Vs = new Set;
    let zs = new Set,
      Us = null;

    function rK(rr) {
      const Lr = nr(rr.tutorial),
        tr = Lr ? hs(rr, !0) : Vs;
      "inventory" === ws.d.get("openInGameMenuName") ? (Us = null, (0, Ts.y)(tr)) : Us = tr;
      const pr = Lr ? hs(rr, !1) : Vs;
      (0, ns.e)(pr, zs) || (zs = pr, Ds.l.qN(Qs, zs))
    }

    function LK() {
      return (0, is.c)(Qs, (() => zs))
    }
    var tK = tr(40755);
    const pK = [{
      item: "Relay Coil",
      amount: 1,
      weight: 25,
      fromTier: 1,
      untilTier: 2,
      prize: !0
    }, {
      item: "Iron Bar",
      amount: 4,
      weight: 12,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Bar",
      amount: 4,
      weight: 14,
      fromTier: 1,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Copper Wire",
      amount: 6,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Iron Plate",
      amount: 3,
      weight: 12,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Gold Bar",
      amount: 2,
      weight: 10,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Motor",
      amount: 1,
      weight: 8,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 2
      }
    }, {
      item: "Deposit Seed (Copper)",
      amount: 1,
      weight: 4,
      fromTier: 2,
      later: {
        tier: 3,
        weight: 6
      },
      prize: !0
    }, {
      item: "Steel Bar",
      amount: 2,
      weight: 2,
      fromTier: 3
    }, {
      item: "Logic Board",
      amount: 1,
      weight: 6,
      fromTier: 3
    }, {
      item: "Raw Voltite",
      amount: 2,
      weight: 10,
      fromTier: 3,
      later: {
        tier: 4,
        weight: 3
      }
    }, {
      item: "Machine Hull",
      amount: 1,
      weight: 4,
      fromTier: 3
    }, {
      item: "Diamond",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Gold)",
      amount: 1,
      weight: 6,
      fromTier: 3,
      prize: !0
    }, {
      item: "Deposit Seed (Voltite)",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Voltite Cell",
      amount: 1,
      weight: 4,
      fromTier: 4
    }, {
      item: "Dusk Moss",
      amount: 1,
      weight: 6,
      fromTier: 4,
      prize: !0
    }, {
      item: "Moonstone",
      amount: 1,
      weight: 12,
      fromTier: 4,
      later: {
        tier: 5,
        weight: 6
      },
      prize: !0
    }, {
      item: "Comet Shard",
      amount: 2,
      weight: 12,
      fromTier: 5,
      prize: !0
    }];

    function sK(rr, Lr) {
      return [`Deposit Seed (${rr})`, {
        item: Ct[`${rr} Deposit`],
        amount: Lr
      }]
    }
    const KK = Object.fromEntries([sK("Coal", 8), sK("Iron", 8), sK("Copper", 8), sK("Gold", 6), sK("Voltite", 4), sK("Uranium", 4)]),
      CK = "Relay Coil",
      bK = new Map;

    function kK(rr) {
      let Lr = bK.get(rr);
      if (!Lr) {
        const tr = Math.max(1, rr);
        Lr = pK.filter((rr => {
          var Lr;
          return tr >= rr.fromTier && tr <= (null !== (Lr = rr.untilTier) && void 0 !== Lr ? Lr : 1 / 0)
        })).map((rr => rr.later && tr >= rr.later.tier ? {
          ...rr,
          weight: rr.later.weight
        } : rr)), bK.set(rr, Lr)
      }
      return Lr
    }

    function SK(rr) {
      return kK(rr).some((rr => {
        let {
          item: Lr
        } = rr;
        return Lr === CK
      }))
    }

    function RK(rr) {
      return rr.startsWith("Deposit Seed (")
    }

    function NK(rr, Lr) {
      const tr = kK(rr);
      return Lr ? tr.filter((rr => Lr(rr.item))) : tr
    }

    function yK(rr) {
      return rr.reduce(((rr, Lr) => rr + Lr.weight), 0)
    }

    function qK(rr, Lr) {
      const tr = NK(rr, Lr),
        pr = yK(tr);
      return tr.map((rr => ({
        find: rr,
        chance: rr.weight / pr
      })))
    }
    const BK = 6e4,
      aK = new Intl.NumberFormat("en-US");

    function eK(rr, Lr) {
      const tr = rr >= 10 ? Math.round(rr) : Math.round(10 * rr) / 10;
      return 0 === tr ? "0" : `${Lr}${aK.format(tr)}`
    }

    function ZK(rr) {
      return rr < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? aK.format(rr) : rr < 1e6 ? `${rr<1e5?Math.floor(rr/100)/10:Math.floor(rr/1e3)}k` : Math.floor(rr / 1e5) / 10 + "M"
    }

    function vK(rr) {
      return rr < 0 ? "\u2212" + -rr : String(rr)
    }

    function wK(rr, Lr) {
      const tr = Math.max(1, Math.round(Lr));
      if (tr < 60) return rr("buildAFactory2Game:durationSeconds", {
        seconds: String(tr)
      });
      const pr = Math.round(tr / 60);
      if (pr < 60) return rr("buildAFactory2Game:durationMinutes", {
        minutes: String(pr)
      });
      const sr = String(Math.floor(pr / 60));
      return pr % 60 === 0 ? rr("buildAFactory2Game:durationWholeHours", {
        hours: sr
      }) : rr("buildAFactory2Game:durationHours", {
        hours: sr,
        minutes: String(pr % 60)
      })
    }
    var xK = tr(40764),
      jK = tr(1423);

    function gK(rr, Lr) {
      return null !== rr && rr > Lr + 1
    }

    function cK(rr) {
      const Lr = 100 * rr;
      return String(Lr <= 0 || Lr >= 1 ? Math.round(Lr) : Math.max(.1, Math.round(10 * Lr) / 10))
    }

    function lK(rr) {
      let {
        item: Lr,
        amount: tr
      } = rr;
      return (0, jK.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, jK.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, jK.jsx)(Ys.b, {
            itemName: Lr,
            amount: 0
          })
        }), tr > 1 && (0, jK.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", tr]
        })]
      })
    }

    function fK(rr) {
      let {
        label: Lr,
        names: tr
      } = rr;
      const [sr, Kr] = (0, pr.useState)(!1), Cr = tr.join(" / ");
      return (0, jK.jsxs)(jK.Fragment, {
        children: [(0, jK.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Cr,
          "aria-expanded": sr,
          onClick: () => {
            Kr(!sr)
          },
          children: Lr
        }), sr && (0, jK.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Cr
        })]
      })
    }

    function uK(rr) {
      let {
        tier: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)(), {
        key: pr,
        params: sr
      } = qr(Lr, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Kr = tr(`buildAFactory2Game:${pr}`, sr);
      return (0, jK.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, jK.jsx)(Es.d, {
          name: "lock"
        }), Kr]
      })
    }
    const HK = (0, pr.createContext)(null);

    function EK() {
      const {
        t: rr
      } = (0, Hs.z)(), Lr = (0, pr.useContext)(HK);
      return (0, pr.useEffect)((() => null === Lr || void 0 === Lr ? void 0 : Lr()), [Lr]), (0, jK.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: rr("buildAFactory2Game:recipeForQuest"),
        "aria-label": rr("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function YK(rr) {
      let {
        title: Lr,
        count: tr,
        children: sr,
        startOpen: Kr = !0
      } = rr;
      const {
        t: Cr
      } = (0, Hs.z)(), [br, kr] = (0, pr.useState)((() => Kr && !(0, xK.e)())), [Sr, Rr] = (0, pr.useState)(0), Nr = (0, pr.useCallback)((() => (Rr((rr => rr + 1)), () => {
        Rr((rr => rr - 1))
      })), []);
      return (0, jK.jsxs)("div", {
        className: cs()("Baf2Recipes", {
          Open: br
        }),
        children: [(0, jK.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            kr(!br)
          },
          "aria-expanded": br,
          children: [Cr("buildAFactory2Game:recipesToggle", {
            title: Lr,
            count: String(tr)
          }), (0, jK.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: br ? "\u25be" : "\u25b8"
          })]
        }), br && (0, jK.jsxs)(HK.Provider, {
          value: Nr,
          children: [(0, jK.jsx)("ul", {
            className: "Baf2RecipeList",
            children: sr
          }), Sr > 0 && (0, jK.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, jK.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Cr("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const FK = "buildAFactory2Game:",
      iK = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const nK = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      DK = {
        "Uranium Grit": Kr,
        "Raw Uranium": Kr
      };

    function TK(rr) {
      var Lr;
      return null !== (Lr = DK[rr]) && void 0 !== Lr ? Lr : Math.max(Qr(rr), nK[rr] ? Qr(nK[rr]) : 1, function(rr) {
        const Lr = sr.findIndex((Lr => Lr.cost.some((Lr => Lr.item === rr))));
        return Lr > Kr ? Lr : 1
      }(rr))
    }

    function JK(rr, Lr) {
      return WK(Lr) ? TK(Lr) : function(rr) {
        if (iK.has(rr)) return 1;
        const Lr = sr.findIndex((Lr => Lr.newDeposits.some((Lr => {
          let {
            block: tr
          } = Lr;
          return tr === rr
        }))));
        return Lr < 0 ? 1 : Lr + 1
      }(rr)
    }

    function WK(rr) {
      return rr in DK || Nr(TK(rr)) > 0
    }

    function PK(rr, Lr) {
      return VL(rr, {
        coupled: !1,
        taught: null,
        atomic: br() && Lr >= 11
      }).recipes
    }

    function oK(rr, Lr) {
      const tr = yr(rr, Lr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nr(rr) > 0);
      return "open" === tr || "locked" === tr
    }

    function OK(rr, Lr) {
      return rr.map(((rr, tr) => ({
        value: rr,
        idx: tr,
        tier: Lr(rr)
      }))).sort(((rr, Lr) => rr.tier - Lr.tier || rr.idx - Lr.idx)).map((rr => {
        let {
          value: Lr
        } = rr;
        return Lr
      }))
    }

    function AK(rr, Lr, tr) {
      const pr = yr(rr, Lr);
      if ("hidden" === pr || "open" === pr) return null;
      if ("teaser" === pr) return {
        tag: {
          translationKey: `${FK}${tr?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${FK}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const sr = qr(rr, {
          tier: tr ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Kr = qr(rr, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${FK}${sr.key}`,
          params: sr.params
        },
        reason: {
          translationKey: `${FK}${Kr.key}`,
          params: Kr.params
        }
      }
    }

    function dK(rr) {
      return !RK(rr)
    }

    function IK(rr) {
      let {
        seconds: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)();
      return (0, jK.jsx)(YK, {
        title: tr("buildAFactory2Game:recipesCuts", {
          seconds: Lr
        }),
        count: 1,
        children: (0, jK.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jK.jsx)(lK, {
            item: "Maple Sapling",
            amount: 1
          }), (0, jK.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jK.jsx)(lK, {
            item: "Maple Log",
            amount: 1
          }), (0, jK.jsx)("span", {
            className: "Baf2RecipeName",
            children: tr("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function XK(rr) {
      let {
        fertilised: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)();
      return (0, jK.jsxs)(YK, {
        title: tr("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, jK.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jK.jsx)(lK, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jK.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jK.jsx)(lK, {
            item: "Wheat",
            amount: 1
          }), (0, jK.jsx)(lK, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jK.jsx)("span", {
            className: "Baf2RecipeName",
            children: tr("buildAFactory2Game:recipeField")
          })]
        }), (0, jK.jsxs)("li", {
          className: cs()("Baf2Recipe", {
            InUse: Lr
          }),
          children: [(0, jK.jsx)(lK, {
            item: "Fertiliser",
            amount: 1
          }), (0, jK.jsx)("span", {
            className: "Baf2RecipeName",
            children: tr("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function MK(rr) {
      let {
        tier: Lr,
        seconds: tr
      } = rr;
      const {
        t: pr
      } = (0, Hs.z)(), sr = function(rr) {
        return rr >= 5 ? gL : jL
      }(Lr);
      return (0, jK.jsx)(YK, {
        title: pr("buildAFactory2Game:recipesBringsUp", {
          seconds: tr
        }),
        count: sr.length,
        children: sr.map((rr => {
          let {
            item: Lr,
            chance: tr
          } = rr;
          return (0, jK.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jK.jsx)(lK, {
              item: Lr,
              amount: 1
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tK.g)(pr, Lr)
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: pr("buildAFactory2Game:recipeChance", {
                percent: cK(tr)
              })
            })]
          }, Lr)
        }))
      })
    }

    function hK(rr) {
      let {
        tier: Lr,
        seconds: tr,
        noSeeds: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), Kr = LK(), Cr = qK(Lr, pr ? dK : void 0), br = pr && qK(Lr).length > Cr.length, kr = SK(Lr);
      return (0, jK.jsxs)(YK, {
        title: sr("buildAFactory2Game:recipesRecycles", {
          seconds: tr
        }),
        count: Cr.length,
        children: [Cr.map((rr => {
          let {
            find: Lr,
            chance: tr
          } = rr;
          return (0, jK.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Kr.has(Lr.item) && (0, jK.jsx)(EK, {}), (0, jK.jsx)(lK, {
              item: Lr.item,
              amount: Lr.amount
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tK.g)(sr, Lr.item)
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: sr("buildAFactory2Game:recipeChance", {
                percent: cK(tr)
              })
            })]
          }, Lr.item)
        })), br && (0, jK.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jK.jsx)("span", {
            className: "Baf2RecipeName",
            children: sr("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), kr && (0, jK.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jK.jsx)("span", {
            className: "Baf2RecipeName",
            children: sr("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function mK(rr) {
      let {
        tier: Lr,
        seconds: tr
      } = rr;
      const {
        t: pr
      } = (0, Hs.z)(), sr = Object.entries(KK).filter((rr => {
        let [, {
          item: tr
        }] = rr;
        return oK(TK(tr), Lr, WK(tr))
      }));
      return (0, jK.jsx)(YK, {
        title: pr("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: tr
        }),
        count: sr.length,
        children: sr.map((rr => {
          let [Lr, {
            item: tr,
            amount: sr
          }] = rr;
          return (0, jK.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jK.jsx)(lK, {
              item: Lr,
              amount: 1
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jK.jsx)(lK, {
              item: tr,
              amount: sr
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tK.g)(pr, tr)
            })]
          }, Lr)
        }))
      })
    }

    function GK(rr) {
      let {
        tier: Lr,
        seconds: tr
      } = rr;
      const {
        t: pr
      } = (0, Hs.z)(), sr = LK(), Kr = OK(Object.entries(Ct).filter((rr => {
        let [tr, pr] = rr;
        return oK(JK(tr, pr), Lr, WK(pr))
      })), (rr => {
        let [Lr, tr] = rr;
        return JK(Lr, tr)
      }));
      return (0, jK.jsx)(YK, {
        title: pr("buildAFactory2Game:recipesDigs", {
          seconds: tr
        }),
        count: Kr.length,
        children: Kr.map((rr => {
          let [tr, Kr] = rr;
          const Cr = JK(tr, Kr),
            br = Cr > Lr ? Cr : null,
            kr = bt[tr],
            Sr = null === br && sr.has(Kr);
          return (0, jK.jsxs)("li", {
            className: cs()("Baf2Recipe", {
              Locked: null !== br,
              Far: gK(br, Lr)
            }),
            children: [Sr && (0, jK.jsx)(EK, {}), (0, jK.jsx)(lK, {
              item: tr,
              amount: 1
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jK.jsx)(lK, {
              item: Kr,
              amount: 1
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tK.g)(pr, Kr)
            }), void 0 !== kr && (0, jK.jsx)("span", {
              className: "Baf2RecipeMore",
              children: pr("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / kr)
              })
            }), null !== br && (0, jK.jsx)(uK, {
              tier: br
            })]
          }, tr)
        }))
      })
    }

    function QK(rr) {
      var Lr;
      let {
        def: tr,
        seconds: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)();
      return (0, jK.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jK.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Lr = tr.fuels) && void 0 !== Lr ? Lr : []).map((rr => (0, jK.jsx)(lK, {
            item: rr,
            amount: 1
          }, rr))), (0, jK.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jK.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jK.jsx)(Es.d, {
              name: "bolt"
            }), sr("buildAFactory2Game:recipePower", {
              power: Vr(tr.powerMade),
              seconds: pr
            })]
          })]
        })
      })
    }

    function VK(rr) {
      let {
        def: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)();
      return (0, jK.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jK.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jK.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jK.jsx)(Es.d, {
              name: "bolt"
            }), tr("buildAFactory2Game:recipeMixer", {
              cryo: eK((0, zr.J)(Lr, Lr.cryoMade), "")
            })]
          })
        })
      })
    }

    function zK(rr) {
      let {
        def: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)();
      return (0, jK.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jK.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jK.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jK.jsx)(Es.d, {
              name: "bolt"
            }), tr("buildAFactory2Game:recipeCondenser", {
              power: eK((0, zr.J)(Lr, Lr.powerPerOp), ""),
              water: eK((0, zr.J)(Lr, Lr.fluidMade), "")
            })]
          })
        })
      })
    }

    function UK(rr) {
      let {
        kind: Lr,
        def: tr,
        input: pr,
        tier: sr,
        noSeeds: Kr = !1
      } = rr;
      const Cr = String(tr.opMs / 1e3);
      return tt(tr) ? (0, jK.jsx)(IK, {
        seconds: Cr
      }) : tr.field ? (0, jK.jsx)(XK, {
        fertilised: null !== pr
      }) : tr.table ? (0, jK.jsx)(MK, {
        tier: sr,
        seconds: Cr
      }) : tr.recycles ? (0, jK.jsxs)(jK.Fragment, {
        children: [(0, jK.jsx)(hK, {
          tier: sr,
          seconds: Cr,
          noSeeds: Kr
        }), (0, jK.jsx)(mK, {
          tier: sr,
          seconds: Cr
        })]
      }) : Lt(tr) ? (0, jK.jsx)(GK, {
        tier: sr,
        seconds: Cr
      }) : void 0 !== tr.fluidMade ? (0, jK.jsx)(zK, {
        def: tr
      }) : void 0 !== tr.cryoMade ? (0, jK.jsx)(VK, {
        def: tr
      }) : void 0 !== tr.powerMade ? (0, jK.jsx)(QK, {
        def: tr,
        seconds: Cr
      }) : (0, jK.jsx)(rC, {
        kind: Lr,
        input: pr,
        tier: sr,
        seconds: Cr
      })
    }

    function rC(rr) {
      let {
        kind: Lr,
        input: tr,
        tier: pr,
        seconds: sr
      } = rr;
      const {
        t: Kr
      } = (0, Hs.z)(), Cr = LK(), br = OK(function(rr) {
        const Lr = new Map;
        for (const sr of rr) {
          var tr, pr;
          const rr = [sr.output, sr.outputAmount, sr.inputAmount, null === (tr = sr.bonus) || void 0 === tr ? void 0 : tr.item, null === (pr = sr.bonus) || void 0 === pr ? void 0 : pr.chance].join("|"),
            Kr = Lr.get(rr);
          Kr ? Kr.inputs.push(sr.input) : Lr.set(rr, {
            inputs: [sr.input],
            inputAmount: sr.inputAmount,
            output: sr.output,
            outputAmount: sr.outputAmount,
            bonus: sr.bonus
          })
        }
        return [...Lr.values()]
      }(PK(Lr, pr).filter(Rt)), (rr => TK(rr.output))).filter((rr => oK(TK(rr.output), pr, WK(rr.output))));
      return (0, jK.jsx)(YK, {
        title: Kr("buildAFactory2Game:recipesEach", {
          seconds: sr
        }),
        count: br.length,
        children: br.map((rr => {
          const Lr = null !== tr && rr.inputs.includes(tr),
            sr = rr.inputs.length > 3 ? [Lr ? tr : rr.inputs[0]] : rr.inputs,
            br = TK(rr.output) > pr ? TK(rr.output) : null,
            kr = null === br && Cr.has(rr.output);
          return (0, jK.jsxs)("li", {
            className: cs()("Baf2Recipe", {
              InUse: Lr,
              Locked: null !== br,
              Far: gK(br, pr)
            }),
            children: [kr && (0, jK.jsx)(EK, {}), sr.map(((Lr, tr) => (0, jK.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [tr > 0 && (0, jK.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, jK.jsx)(lK, {
                item: Lr,
                amount: rr.inputAmount
              })]
            }, Lr))), sr.length < rr.inputs.length && (0, jK.jsx)(fK, {
              label: Kr("buildAFactory2Game:recipeMore", {
                count: String(rr.inputs.length - sr.length)
              }),
              names: rr.inputs.filter((rr => !sr.includes(rr))).map((rr => (0, tK.g)(Kr, rr)))
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jK.jsx)(lK, {
              item: rr.output,
              amount: rr.outputAmount
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tK.g)(Kr, rr.output)
            }), rr.bonus && (0, jK.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Kr("buildAFactory2Game:recipeBonus", {
                percent: cK(rr.bonus.chance)
              }), (0, jK.jsx)(lK, {
                item: rr.bonus.item,
                amount: 1
              })]
            }), null !== br && (0, jK.jsx)(uK, {
              tier: br
            })]
          }, `${rr.output}|${rr.inputs[0]}`)
        }))
      })
    }

    function LC(rr) {
      let {
        taught: Lr,
        tier: tr
      } = rr;
      const {
        t: pr
      } = (0, Hs.z)(), sr = LK(), Kr = OK(Object.values(GL), (rr => rr.tier)).filter((rr => oK(rr.tier, tr)));
      return (0, jK.jsx)(YK, {
        title: pr("buildAFactory2Game:benchCanMake"),
        count: Kr.length,
        startOpen: !1,
        children: Kr.map((rr => {
          const Kr = rr.tier > tr,
            Cr = !Kr && sr.has(rr.output);
          return (0, jK.jsxs)("li", {
            className: cs()("Baf2Recipe", {
              InUse: rr.output === Lr,
              Locked: Kr,
              Far: gK(Kr ? rr.tier : null, tr)
            }),
            children: [Cr && (0, jK.jsx)(EK, {}), (0, jK.jsx)(lK, {
              item: rr.output,
              amount: rr.outputAmount
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tK.g)(pr, rr.output)
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), rr.inputs.map((rr => (0, jK.jsx)(lK, {
              item: rr.item,
              amount: rr.amount
            }, rr.item))), Kr && (0, jK.jsx)(uK, {
              tier: rr.tier
            })]
          }, rr.output)
        }))
      })
    }
    var tC, pC, sC, KC, CC;
    const bC = DL.Generator,
      kC = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      SC = 1e3 * (null !== (tC = bC.powerMade) && void 0 !== tC ? tC : 0) / bC.opMs,
      RC = Math.min(...(null !== (pC = bC.fuels) && void 0 !== pC ? pC : []).map((rr => Kt[rr]))) / 1e3,
      NC = DL["Volt Engine"],
      yC = 1e3 * (null !== (sC = NC.powerMade) && void 0 !== sC ? sC : 0) / NC.opMs,
      qC = Kt[null !== (KC = null === (CC = NC.fuels) || void 0 === CC ? void 0 : CC[0]) && void 0 !== KC ? KC : ""] / 1e3;

    function BC(rr) {
      let {
        item: Lr,
        label: tr,
        value: pr,
        note: sr,
        dim: Kr
      } = rr;
      return (0, jK.jsxs)("li", {
        className: cs()("Baf2PowerRow", {
          Dim: Kr
        }),
        children: [(0, jK.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, jK.jsx)(Ys.b, {
            itemName: Lr,
            amount: 0
          })
        }), (0, jK.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, jK.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: tr
          }), sr && (0, jK.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: sr
          })]
        }), (0, jK.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: pr
        })]
      })
    }

    function aC(rr, Lr, tr, pr) {
      var sr;
      const Kr = void 0 === pr ? DL[rr] : function(rr, Lr) {
          if (null === Lr) return rr;
          let tr = hr.get(Lr);
          return tr || (tr = {
            ...rr,
            powerPerOp: Mr(rr, Lr),
            farmMob: Lr
          }, hr.set(Lr, tr)), tr
        }(DL[rr], pr),
        Cr = Lr && Kr.couplable ? dL(Kr, tr) : Kr;
      return 1e3 * (null !== (sr = Cr.powerPerOp) && void 0 !== sr ? sr : 0) / Cr.opMs
    }

    function eC(rr) {
      var Lr, tr, pr, sr, Kr, Cr, br, kr;
      let {
        message: Sr
      } = rr;
      const {
        t: Rr
      } = (0, Hs.z)(), Nr = (rr, Lr) => Rr("buildAFactory2Game:powerPerSecond", {
        rate: eK(rr, Lr)
      }), [yr, qr] = Sr.baf2PowerGenerators, Br = Sr.baf2PowerGeneratorFuel, ar = Sr.baf2PowerSunPanels, er = null !== (Lr = Sr.baf2PowerSunShare) && void 0 !== Lr ? Lr : 1, Zr = Sr.baf2PowerVaults, vr = Sr.baf2PowerUsers, [wr, xr] = null !== (tr = Sr.baf2PowerEngines) && void 0 !== tr ? tr : [0, 0], jr = null !== (pr = Sr.baf2PowerEngineCells) && void 0 !== pr ? pr : 0, gr = null !== (sr = Sr.baf2PowerPads) && void 0 !== sr ? sr : 0, cr = null !== (Kr = Sr.baf2PowerCharge) && void 0 !== Kr ? Kr : 0, [lr, fr] = null !== (Cr = Sr.baf2PowerReactors) && void 0 !== Cr ? Cr : [0, 0], [ur, Hr] = null !== (br = Sr.baf2PowerBatteries) && void 0 !== br ? br : [0, 0];
      let Er = Rr("buildAFactory2Game:powerEngineCells", {
        amount: String(jr)
      });
      jr > 0 && xr > 0 && (Er = Rr("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(jr),
        time: wK(Rr, jr * qC / xr)
      }));
      let Yr = Rr("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Br)
      });
      Br > 0 && qr > 0 && (Yr = Rr("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Br),
        time: wK(Rr, Br * RC / qr)
      }));
      const Fr = yr + wr + ar + lr;
      return (0, jK.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, jK.jsxs)("section", {
          children: [(0, jK.jsxs)("h3", {
            children: [Rr("buildAFactory2Game:powerMaking"), (0, jK.jsx)("span", {
              children: Nr(Sr.baf2PowerMadePerS, "+")
            })]
          }), (0, jK.jsxs)("ul", {
            children: [0 === Fr && (0, jK.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Rr("buildAFactory2Game:powerNoMakers")
            }), yr > 0 && (0, jK.jsx)(BC, {
              item: "Generator",
              label: `${(0,tK.g)(Rr,"Generator")} \xd7${yr}`,
              note: `${Rr("buildAFactory2Game:powerRunning",{amount:String(qr)})} \xb7 ${Yr}`,
              value: Nr(qr * SC, "+"),
              dim: 0 === qr
            }), wr > 0 && (0, jK.jsx)(BC, {
              item: "Volt Engine",
              label: `${(0,tK.g)(Rr,"Volt Engine")} \xd7${wr}`,
              note: `${Rr("buildAFactory2Game:powerRunning",{amount:String(xr)})} \xb7 ${Er}`,
              value: Nr(xr * yC, "+"),
              dim: 0 === xr
            }), ar > 0 && (0, jK.jsx)(BC, {
              item: "Solar Panel",
              label: `${(0,tK.g)(Rr,"Solar Panel")} \xd7${ar}`,
              note: Rr(er < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Nr(4 * ar * er, "+")
            }), lr > 0 && (0, jK.jsx)(BC, {
              item: "Reactor Frame",
              label: `${Rr("buildAFactory2Game:powerReactors")} \xd7${lr}`,
              note: Rr("buildAFactory2Game:powerRunning", {
                amount: String(fr)
              }),
              value: Nr(null !== (kr = Sr.baf2PowerReactorPerS) && void 0 !== kr ? kr : 0, "+"),
              dim: 0 === fr
            })]
          })]
        }), (0, jK.jsxs)("section", {
          children: [(0, jK.jsxs)("h3", {
            children: [Rr("buildAFactory2Game:powerStorage"), (0, jK.jsx)("span", {
              children: Vr(Sr.baf2PowerCap)
            })]
          }), (Zr > 0 || ur > 0) && (0, jK.jsxs)("ul", {
            children: [Zr > 0 && (0, jK.jsx)(BC, {
              item: "Charge Vault",
              label: `${(0,tK.g)(Rr,"Charge Vault")} \xd7${Zr}`,
              value: `+${Vr(8e3*Zr)}`
            }), ur > 0 && (0, jK.jsx)(BC, {
              item: "Battery Cell",
              label: `${Rr("buildAFactory2Game:powerBatteries")} \xd7${ur}`,
              value: `+${Vr(Hr)}`
            })]
          })]
        }), (0, jK.jsxs)("section", {
          children: [(0, jK.jsxs)("h3", {
            children: [Rr("buildAFactory2Game:powerUsing"), (0, jK.jsx)("span", {
              children: Nr(Sr.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, jK.jsxs)("ul", {
            children: [0 === vr.length && 0 === gr && 0 === cr && (0, jK.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Rr("buildAFactory2Game:powerNoUsers")
            }), vr.map((rr => {
              let [Lr, tr, pr, sr, Kr = 1, Cr] = rr, br = tr ? Rr(kC[Kr - 1], {
                name: (0, tK.g)(Rr, Lr)
              }) : (0, tK.g)(Rr, Lr);
              return void 0 !== Cr && (br = Rr("buildAFactory2Game:powerFarmName", {
                name: br,
                mob: Rr(dr(Cr))
              })), (0, jK.jsx)(BC, {
                item: Lr,
                label: `${br} \xd7${pr}`,
                note: Rr("buildAFactory2Game:powerRunning", {
                  amount: String(sr)
                }),
                value: sr > 0 ? Nr(sr * aC(Lr, tr, Kr, Cr), "\u2212") : Rr("buildAFactory2Game:powerIdle"),
                dim: 0 === sr
              }, `${Lr}|${tr}|${Kr}|${Cr}`)
            })), gr > 0 && (0, jK.jsx)(BC, {
              item: "Charging Pad",
              label: `${(0,tK.g)(Rr,"Charging Pad")} \xd7${gr}`,
              value: Rr("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), cr > 0 && (0, jK.jsx)(BC, {
              item: "Homestead Core",
              label: Rr("buildAFactory2Game:powerCharge"),
              value: Nr(cr, "\u2212")
            }), Sr.baf2PowerStarved > 0 && (0, jK.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, jK.jsx)(Es.d, {
                name: "triangle-exclamation"
              }), Rr("buildAFactory2Game:powerStarved", {
                amount: String(Sr.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var ZC = tr(5671),
      vC = tr(1678);
    class wC {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(rr) {
        this.message = rr;
        for (const Lr of this.listeners) Lr()
      }
      get() {
        return this.message
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }
    class xC extends wC {}

    function jC(rr, Lr) {
      const tr = () => {
          const tr = rr.get();
          if (!tr || !Lr) return tr;
          const [pr, sr, Kr] = tr.baf2PowerAt;
          return pr === Lr[0] && sr === Lr[1] && Kr === Lr[2] ? tr : null
        },
        [sr, Kr] = (0, pr.useState)(tr);
      return (0, pr.useEffect)((() => (Kr(tr()), rr.subscribe((() => {
        Kr(tr())
      })))), [rr, ...null !== Lr && void 0 !== Lr ? Lr : []]), sr
    }

    function gC(rr) {
      return {
        stored: rr.baf2PowerStored,
        cap: rr.baf2PowerCap,
        madePerS: rr.baf2PowerMadePerS,
        usedPerS: rr.baf2PowerUsedPerS
      }
    }

    function cC(rr) {
      let {
        stored: Lr,
        cap: tr
      } = rr;
      return (0, jK.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, jK.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Lr/Math.max(1,tr))}%`
          }
        })
      })
    }

    function lC(rr) {
      let {
        figures: Lr,
        labelled: tr = !1
      } = rr;
      const {
        t: pr
      } = (0, Hs.z)(), sr = Lr.madePerS - Lr.usedPerS, {
        text: Kr,
        draining: Cr
      } = function(rr, Lr) {
        let {
          stored: tr,
          cap: pr,
          madePerS: sr,
          usedPerS: Kr
        } = Lr;
        const Cr = sr - Kr;
        return tr >= pr ? {
          text: rr("buildAFactory2Game:powerFull"),
          draining: !1
        } : Cr > .05 ? {
          text: rr("buildAFactory2Game:powerFullIn", {
            time: wK(rr, (pr - tr) / Cr)
          }),
          draining: !1
        } : Cr < -.05 ? {
          text: rr("buildAFactory2Game:powerEmptyIn", {
            time: wK(rr, tr / -Cr)
          }),
          draining: !0
        } : {
          text: rr("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(pr, Lr);
      return (0, jK.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, jK.jsx)(cC, {
          stored: Lr.stored,
          cap: Lr.cap
        }), (0, jK.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, jK.jsx)("span", {
            children: pr(tr ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Vr(Lr.stored),
              cap: Vr(Lr.cap)
            })
          }), (0, jK.jsxs)("span", {
            className: cs()("Baf2PowerNet", {
              Draining: Cr
            }),
            children: [pr("buildAFactory2Game:powerPerSecond", {
              rate: eK(Math.abs(sr), sr < 0 ? "\u2212" : "+")
            }), " \xb7 ", Kr]
          })]
        })]
      })
    }

    function fC(rr) {
      let {
        stored: Lr,
        cap: tr,
        rates: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)();
      return pr ? (0, jK.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jK.jsx)(lC, {
          figures: {
            stored: Lr,
            cap: tr,
            madePerS: pr[0],
            usedPerS: pr[1]
          },
          labelled: !0
        })
      }) : (0, jK.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jK.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, jK.jsx)(cC, {
            stored: Lr,
            cap: tr
          }), (0, jK.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, jK.jsx)("span", {
              children: sr("buildAFactory2Game:powerStoredLabelled", {
                stored: Vr(Lr),
                cap: Vr(tr)
              })
            })
          })]
        })
      })
    }

    function uC(rr) {
      let {
        store: Lr,
        close: tr
      } = rr;
      const {
        t: pr
      } = (0, Hs.z)(), sr = jC(Lr);
      return (0, jK.jsx)(ZC.d, {
        close: tr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jK.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              children: [(0, jK.jsx)("h2", {
                id: "baf2PowerTitle",
                children: pr("buildAFactory2Game:powerTitle")
              }), (0, jK.jsx)("p", {
                children: pr("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, jK.jsx)(vC.i, {
              onClick: tr
            })]
          }), sr && (0, jK.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, jK.jsx)(lC, {
              figures: gC(sr)
            }), (0, jK.jsx)(eC, {
              message: sr
            })]
          })]
        })
      })
    }

    function HC(rr) {
      var Lr;
      let {
        kind: tr,
        def: sr,
        Ls: Kr,
        power: Cr,
        stored: br,
        cap: kr
      } = rr;
      const {
        t: Sr
      } = (0, Hs.z)(), Rr = jC(Cr, Kr), [Nr, yr] = (0, pr.useState)(!1);
      return (0, jK.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, jK.jsx)(UK, {
          kind: tr,
          def: sr,
          input: null,
          tier: null !== (Lr = null === Rr || void 0 === Rr ? void 0 : Rr.baf2PowerTier) && void 0 !== Lr ? Lr : 1
        }), (0, jK.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Sr("buildAFactory2Game:powerTitle")
        }), Rr && (0, jK.jsx)(lC, {
          figures: gC(Rr)
        }), !Rr && (0, jK.jsx)(fC, {
          stored: br,
          cap: kr,
          rates: null
        }), Rr && (0, jK.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            yr(!Nr)
          },
          "aria-expanded": Nr,
          children: Sr(Nr ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Rr && Nr && (0, jK.jsx)(eC, {
          message: Rr
        })]
      })
    }
    const EC = 2500,
      YC = 17500,
      FC = `${jr} `;
    const iC = ["plan", "throttle"];

    function nC(rr) {
      if (rr.startsWith(`${uL} `)) return rr.slice(0, rr.lastIndexOf(" "));
      const Lr = rr.split(" ");
      return Lr[0] === RL && iC.includes(Lr[4]) ? Lr.slice(0, 5).join(" ") : null
    }
    class DC {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = rr, this.now = Lr, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.Rkr = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = Lr()
      }
      enqueue(rr) {
        this.queue(rr, this.nextTicket());
        const Lr = this.Rkr + this.pending.length;
        return this.flush(), Lr
      }
      track(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tr = this.nextTicket();
        if (!Lr.urgent) return this.queue(rr, tr), this.flush(), tr;
        const {
          supersedes: pr
        } = Lr;
        for (let Kr = this.pending.length - 1; Kr >= this.urgent; Kr--) {
          const Lr = this.pending[Kr];
          (Lr.command === rr || null !== pr && void 0 !== pr && pr(Lr.command)) && (this.pending.splice(Kr, 1), this.markLeft(Lr.tickets))
        }
        const sr = this.pending.findIndex((Lr => {
          let {
            command: tr
          } = Lr;
          return tr === rr
        }));
        return -1 !== sr ? this.pending[sr].tickets.push(tr) : (this.pending.splice(this.urgent, 0, {
          command: rr,
          tickets: [tr]
        }), this.urgent += 1), this.flush(), tr
      }
      leftAt(rr) {
        const Lr = this.leftTimes.get(rr);
        return void 0 !== Lr ? Lr : this.pending.some((Lr => {
          let {
            tickets: tr
          } = Lr;
          return tr.includes(rr)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let rr = !0;
        return () => {
          rr && (rr = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(rr) {
        var Lr;
        return (null === (Lr = this.pending.at(-1)) || void 0 === Lr ? void 0 : Lr.command) === rr
      }
      sent() {
        return this.Rkr
      }
      clear() {
        for (const {
            tickets: rr
          }
          of this.pending) this.markLeft(rr);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(rr) {
        const Lr = this.now();
        for (const tr of rr) this.leftTimes.set(tr, Lr);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(rr, Lr) {
        const tr = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === tr || void 0 === tr ? void 0 : tr.command) === rr) return void(! function(rr) {
          return rr === gr || rr.startsWith(`${xr} `) || rr.startsWith(`${or} `)
        }(rr) ? tr.tickets.push(Lr) : (this.pending.pop(), this.markLeft([...tr.tickets, Lr])));
        const pr = void 0 === tr ? null : SL(tr.command, rr);
        if (null !== pr && void 0 !== tr) return tr.command = pr, void tr.tickets.push(Lr);
        const sr = nC(rr);
        if (null !== sr && void 0 !== tr && nC(tr.command) === sr) return tr.command = rr, void tr.tickets.push(Lr);
        if (null !== tr && void 0 !== tr && tr.command.startsWith(FC) && rr.startsWith(FC)) {
          const pr = rr.slice(FC.length);
          if (tr.command.slice(FC.length).split(",").includes(pr)) return void tr.tickets.push(Lr);
          const sr = `${tr.command},${pr}`;
          if (sr.length <= 119) return tr.command = sr, void tr.tickets.push(Lr)
        }
        this.pending.push({
          command: rr,
          tickets: [Lr]
        })
      }
      flush() {
        const rr = this.now();
        for (this.tokens = Math.min(5, this.tokens + (rr - this.refilledAt) / EC), this.refilledAt = rr; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.Rkr += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: rr,
            tickets: Lr
          } = this.pending.shift();
          this.markLeft(Lr), this.send(rr)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * EC)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class TC {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new DC(rr, Lr)
      }
      send(rr) {
        return this.queue.enqueue(rr)
      }
      sent() {
        return this.queue.sent()
      }
      track(rr, Lr) {
        return this.queue.track(rr, Lr)
      }
      leftAt(rr) {
        return this.queue.leftAt(rr)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(rr) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = Lr, this.send(rr), this.islandEdits.count
      }
      syncIslandEdits(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: tr
        } = this, pr = Lr - tr.lastAtMs < YC;
        tr.count = pr ? Math.max(tr.count, rr) : rr
      }
      clear() {
        this.queue.clear()
      }
    }
    const JC = (0, pr.createContext)(null);

    function WC() {
      const rr = (0, pr.useContext)(JC);
      if (!rr) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return rr
    }

    function PC(rr, Lr) {
      return null !== Lr && void 0 !== Lr ? Lr : 1 === rr
    }

    function oC(rr, Lr) {
      return rr.every((rr => {
        var tr;
        let [pr, , sr] = rr;
        return !PC(sr, null === (tr = Lr.get(pr)) || void 0 === tr ? void 0 : tr.eN)
      }))
    }

    function OC(rr, Lr, tr) {
      if (0 === rr.size) return rr;
      const pr = new Map(rr);
      for (const [sr, Kr] of rr) {
        const rr = Lr.find((rr => {
          let [Lr] = rr;
          return Lr === sr
        }));
        (!rr || Kr.eN === (1 === rr[2]) || Kr.atMs < tr) && pr.delete(sr)
      }
      return pr
    }

    function AC(rr) {
      var Lr;
      let {
        Ls: tr,
        input: sr,
        drops: Kr,
        seconds: Cr
      } = rr;
      const {
        t: br
      } = (0, Hs.z)(), kr = WC(), [Sr, Rr] = (0, pr.useState)(new Map);
      (0, pr.useEffect)((() => {
        Kr && Rr((rr => OC(rr, Kr, Date.now() - YC)))
      }), [Kr]), (0, pr.useEffect)((() => {
        const rr = function(rr, Lr) {
          let tr = null;
          for (const {
              atMs: pr
            }
            of rr.values()) tr = null === tr ? pr : Math.min(tr, pr);
          return null === tr ? null : tr + Lr
        }(Sr, YC);
        if (null === rr || !Kr) return;
        const Lr = setTimeout((() => {
          Rr((rr => OC(rr, Kr, Date.now() - YC)))
        }), Math.max(0, rr - Date.now()) + 1);
        return () => {
          clearTimeout(Lr)
        }
      }), [Sr, Kr]);
      const Nr = Ir(sr),
        yr = null !== Nr && null !== Kr && oC(Kr, Sr),
        qr = function(rr, Lr, tr) {
          return null === rr || null === Lr || oC(Lr, tr) ? 0 : Pr[Jr[rr]]
        }(Nr, Kr, Sr);
      return (0, jK.jsxs)(YK, {
        title: br("buildAFactory2Game:farmDropsTitle", {
          seconds: Cr
        }),
        count: null !== (Lr = null === Kr || void 0 === Kr ? void 0 : Kr.length) && void 0 !== Lr ? Lr : 0,
        children: [qr > 0 && (0, jK.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: br("buildAFactory2Game:farmDropsPower", {
            power: String(qr)
          })
        }), (null === Nr || !Kr) && (0, jK.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: br("buildAFactory2Game:farmDropsEmpty")
        }), yr && (0, jK.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: br("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Nr && (null === Kr || void 0 === Kr ? void 0 : Kr.map((rr => {
          var Lr;
          let [pr, sr, Kr] = rr;
          const Cr = sr < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Nr = PC(Kr, null === (Lr = Sr.get(pr)) || void 0 === Lr ? void 0 : Lr.eN);
          return (0, jK.jsxs)("li", {
            className: cs()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Nr
            }),
            children: [(0, jK.jsx)(lK, {
              item: pr,
              amount: 1
            }), (0, jK.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tK.g)(br, pr)
            }), (0, jK.jsx)("span", {
              className: "Baf2FarmRate",
              children: br(Cr, {
                amount: String(sr)
              })
            }), (0, jK.jsx)("button", {
              type: "button",
              className: cs()("Baf2FarmToggle SmallTextBold", {
                Kept: Nr
              }),
              "aria-pressed": Nr,
              onClick: () => {
                Rr(new Map(Sr).set(pr, {
                  eN: !Nr,
                  atMs: Date.now()
                })), kr.send(function(rr, Lr, tr, pr) {
                  return `${or} ${rr} ${Lr} ${tr} ${pr}`
                }(tr[0], tr[1], tr[2], pr))
              },
              children: br(Nr ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, pr)
        })))]
      })
    }
    var dC;
    const IC = String(null !== (dC = DL.Synthesizer.waterPerOp) && void 0 !== dC ? dC : 0);

    function XC(rr) {
      let {
        Ls: Lr,
        taught: tr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), Kr = WC(), [Cr, br] = (0, pr.useState)(null);
      (0, pr.useEffect)((() => {
        null !== Cr && tr === Cr && br(null)
      }), [Cr, tr]);
      const kr = null !== Cr && void 0 !== Cr ? Cr : tr;
      let Sr = sr("buildAFactory2Game:synthPick");
      return null !== kr && (Sr = sr("buildAFactory2Game:synthGrows", {
        name: (0, tK.g)(sr, kr),
        input: (0, tK.g)(sr, cL),
        water: IC
      })), (0, jK.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, jK.jsx)("div", {
          className: cs()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === kr
          }),
          children: Sr
        }), (0, jK.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: lL.map(((rr, tr) => {
            const pr = (0, tK.g)(sr, rr),
              Cr = rr === kr;
            return (0, jK.jsx)("li", {
              children: (0, jK.jsx)("button", {
                type: "button",
                className: cs()("Baf2SynthTile", {
                  Selected: Cr
                }),
                title: pr,
                "aria-label": pr,
                "aria-pressed": Cr,
                onClick: () => {
                  Cr || (br(rr), Kr.send(`${uL} ${Lr[0]} ${Lr[1]} ${Lr[2]} ${tr}`))
                },
                children: (0, jK.jsx)(Ys.b, {
                  itemName: rr,
                  amount: 0
                })
              })
            }, rr)
          }))
        })]
      })
    }
    const MC = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function hC(rr) {
      let {
        kind: Lr,
        tier: tr,
        coupled: pr,
        level: sr,
        slot: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Hs.z)(), kr = Qr(JL);
      if (!pr && null !== tr && tr < kr) return (0, jK.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, jK.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, jK.jsx)(Es.d, {
            name: "lock"
          })
        }), (0, jK.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Cr("buildAFactory2Game:upgradeLocked")
        }), (0, jK.jsx)("span", {
          className: "Baf2TierTag",
          children: Cr("buildAFactory2Game:tierTag", {
            tier: String(kr)
          })
        })]
      });
      const Sr = function(rr, Lr) {
          if (br() && "Crusher" !== rr && null !== Lr) {
            if (mC(PL, Lr)) return {
              item: PL,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (mC(WL, Lr)) return {
              item: WL,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: JL,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Lr, tr),
        Rr = Cr(pr ? MC[sr - 1] : Sr.emptyKey),
        Nr = null !== tr ? function(rr, Lr, tr, pr) {
          if (!br() || !tr || "Crusher" === rr || Lr < 10) return null;
          const sr = Qr(PL);
          if (pr < 3 && sr > 1 && (2 === pr || Lr >= sr)) return {
            tier: sr,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Kr = Qr(WL);
          if (1 === pr && Kr > 1) return {
            tier: Kr,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Lr, tr, pr, sr) : null;
      return (0, jK.jsxs)("div", {
        className: cs()("Baf2UpgradeSocket", {
          Fitted: pr
        }),
        children: [(0, jK.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [pr && Kr, !pr && (0, jK.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, jK.jsx)(Ys.b, {
              itemName: Sr.item,
              amount: 0
            })
          })]
        }), (0, jK.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, jK.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Cr("buildAFactory2Game:upgradeTitle")
          }), (0, jK.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Rr
          }), pr && sr >= 2 && "Crusher" === Lr && (0, jK.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Cr("buildAFactory2Game:couplerCrusherHint")
          }), Nr && null !== tr && tr < Nr.tier && (0, jK.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, jK.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, jK.jsx)(Es.d, {
                name: "lock"
              })
            }), Cr(Nr.lockedKey), (0, jK.jsx)("span", {
              className: "Baf2TierTag",
              children: Cr("buildAFactory2Game:tierTag", {
                tier: String(Nr.tier)
              })
            })]
          }), Nr && null !== tr && tr >= Nr.tier && (0, jK.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Cr(Nr.nextKey)
          })]
        })]
      })
    }

    function mC(rr, Lr) {
      const tr = Qr(rr);
      return tr > 1 && Lr >= tr
    }
    var GC = tr(39212);
    const QC = (0, zr.J)(DL.Condenser, DL.Condenser.fluidMade),
      VC = .05;
    class zC extends wC {}

    function UC(rr) {
      return eK(rr, "")
    }

    function rb(rr, Lr, tr) {
      return rr(Lr ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: tr
      })
    }

    function Lb(rr, Lr, tr, pr) {
      return tr <= VC && pr <= VC ? null : pr <= VC || tr <= VC ? rb(rr, Lr, pr <= VC ? eK(tr, "+") : eK(pr, "\u2212")) : rr(Lr ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: UC(tr),
        used: UC(pr)
      })
    }

    function tb(rr, Lr) {
      return Math.min(100, 100 * rr / Math.max(1, Lr))
    }

    function pb(rr) {
      let {
        stored: Lr,
        cap: tr,
        netPerS: pr,
        rates: sr,
        cryo: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Hs.z)(), br = function(rr, Lr, tr, pr) {
        return tr <= 0 ? rr("buildAFactory2Game:waterNoStorage") : Lr >= tr ? rr("buildAFactory2Game:powerFull") : pr > VC ? rr("buildAFactory2Game:powerFullIn", {
          time: wK(rr, (tr - Lr) / pr)
        }) : pr < -.05 ? Lr <= 0 ? rr("buildAFactory2Game:waterEmpty") : rr("buildAFactory2Game:powerEmptyIn", {
          time: wK(rr, Lr / -pr)
        }) : rr("buildAFactory2Game:powerSteady")
      }(Cr, Lr, tr, pr), kr = tr > 0 && Lr < tr && Math.abs(pr) <= VC, Sr = Cr(Kr ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Rr = null !== sr ? `${sr} \xb7 ${br}` : kr ? Sr : `${Sr} \xb7 ${br}`;
      return (0, jK.jsxs)(jK.Fragment, {
        children: [(0, jK.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, jK.jsx)("div", {
            style: {
              width: `${tb(Lr,tr)}%`
            }
          })
        }), (0, jK.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, jK.jsx)("span", {
            children: tr > 0 && Cr("buildAFactory2Game:powerStored", {
              stored: (0, zr.U)(Lr),
              cap: (0, zr.U)(tr)
            })
          }), (0, jK.jsx)("span", {
            className: cs()("Baf2WaterNet", {
              Draining: pr < -.05
            }),
            children: Rr
          })]
        })]
      })
    }

    function sb(rr) {
      let {
        water: Lr,
        at: tr,
        side: pr = null
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), Kr = WC(), [Cr, br, kr] = Lr;
      return (0, jK.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, jK.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, jK.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: sr(null === pr ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${pr}`)
          }), (0, jK.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Kr.send(`${zr.D} ${tr[0]} ${tr[1]} ${tr[2]}${"cryoOut"===pr?" cryo":""}`)
            },
            children: sr("buildAFactory2Game:waterDetails")
          })]
        }), (0, jK.jsx)(pb, {
          stored: Cr,
          cap: br,
          netPerS: kr,
          rates: rb(sr, "cryoOut" === pr, eK(Math.abs(kr), kr < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === pr
        })]
      })
    }

    function Kb(rr, Lr) {
      var tr, pr, sr;
      const Kr = !0 === Lr.baf2WaterCryo,
        Cr = null !== (tr = null === (pr = Lr.baf2WaterMakers.find((rr => rr[0] === (Kr ? zr.d : "Condenser")))) || void 0 === pr ? void 0 : pr[1]) && void 0 !== tr ? tr : 0,
        br = [],
        kr = (Lr, tr, pr) => {
          Lr > 0 && br.push(rr(1 === Lr ? tr : pr, {
            count: String(Lr)
          }))
        };
      return Kr ? kr(Cr, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : kr(Cr, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), kr(null !== (sr = Lr.baf2WaterPipes) && void 0 !== sr ? sr : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), kr(Lr.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), br.join(" \xb7 ")
    }

    function Cb(rr, Lr) {
      if (!0 === Lr.baf2WaterCryo) return function(rr, Lr) {
        const tr = DL[zr.d];
        switch (Lr.baf2WaterThis) {
          case "pipe":
            return {
              text: rr("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var pr;
            const [sr, Kr] = null !== (pr = Lr.baf2WaterThisRates) && void 0 !== pr ? pr : [(0, zr.J)(tr, tr.cryoMade), (0, zr.J)(tr, tr.powerPerOp)];
            return !0 === Lr.baf2WaterDriven ? {
              text: rr("buildAFactory2Game:cryoThisMixerDriven", {
                rate: UC(sr)
              }),
              bad: !1
            } : {
              text: rr("buildAFactory2Game:cryoThisMixer", {
                rate: UC(sr),
                power: UC(Kr)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: rr("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(rr, Lr);
      const tr = !0 === Lr.baf2WaterDriven,
        pr = DL.Condenser;
      switch (Lr.baf2WaterThis) {
        case "pipe":
          return {
            text: rr("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: rr("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: rr("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: rr("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: rr("buildAFactory2Game:waterThisTank", {
              tank: (0, zr.U)(zr.w),
              cap: (0, zr.U)(Lr.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var sr;
          const [Kr, Cr] = null !== (sr = Lr.baf2WaterThisRates) && void 0 !== sr ? sr : [QC, (0, zr.J)(pr, pr.powerPerOp)];
          return tr ? {
            text: rr("buildAFactory2Game:waterThisCondenserDriven", {
              rate: UC(Kr)
            }),
            bad: !1
          } : {
            text: rr("buildAFactory2Game:waterThisCondenser", {
              rate: UC(Kr),
              power: UC(Cr)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: rr("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function bb(rr, Lr) {
      const tr = Lr.baf2WaterMakers.some((rr => !0 === rr[5]));
      if (!0 === Lr.baf2WaterCryo) {
        const pr = Lr.baf2WaterUsedPerS - Lr.baf2WaterMadePerS,
          sr = tr || pr <= VC ? 0 : (0, zr.H)(pr);
        return 0 === sr ? null : sr > 1 ? rr("buildAFactory2Game:cryoNextMixers", {
          mixers: String(sr)
        }) : rr("buildAFactory2Game:cryoNextOne")
      }
      const pr = tr ? null : function(rr, Lr) {
        const tr = Lr - rr;
        return tr <= VC ? null : Math.ceil(tr / QC)
      }(Lr.baf2WaterMadePerS, Lr.baf2WaterUsedPerS);
      return null === pr ? null : pr > 1 ? rr("buildAFactory2Game:waterNextCondensers", {
        condensers: String(pr)
      }) : rr("buildAFactory2Game:waterNextOne")
    }

    function kb(rr) {
      let {
        item: Lr,
        label: tr,
        note: pr,
        value: sr,
        dim: Kr,
        bad: Cr
      } = rr;
      return (0, jK.jsxs)("li", {
        className: cs()("Baf2WaterRow", {
          Dim: Kr,
          Bad: Cr
        }),
        children: [(0, jK.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, jK.jsx)(Ys.b, {
            itemName: Lr,
            amount: 0
          })
        }), (0, jK.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, jK.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: tr
          }), pr && (0, jK.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: pr
          })]
        }), (0, jK.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: sr
        })]
      })
    }

    function Sb(rr) {
      return GC.p[rr] ? rr : "Reactor Port"
    }

    function Rb(rr) {
      let {
        message: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)(), pr = !0 === Lr.baf2WaterCryo, sr = (rr, Lr) => rb(tr, pr, eK(rr, Lr));
      return (0, jK.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, jK.jsxs)("section", {
          children: [(0, jK.jsxs)("h3", {
            children: [tr("buildAFactory2Game:waterMakes"), (0, jK.jsx)("span", {
              children: sr(Lr.baf2WaterMadePerS, "+")
            })]
          }), (0, jK.jsxs)("ul", {
            children: [0 === Lr.baf2WaterMakers.length && (0, jK.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: tr(pr ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Lr.baf2WaterMakers.map((rr => {
              let [Lr, pr, Kr, Cr, br, kr] = rr;
              const Sr = tr("buildAFactory2Game:powerRunning", {
                amount: String(Kr)
              });
              let Rr = br > 0 ? tr("buildAFactory2Game:waterMakerPower", {
                running: Sr,
                power: UC(br)
              }) : Sr;
              return kr && (Rr = tr(0 === Kr && Cr <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, jK.jsx)(kb, {
                item: Lr,
                label: `${(0,tK.g)(tr,Lr)} \xd7${pr}`,
                note: Rr,
                value: Kr > 0 || kr && Cr > 0 ? sr(Cr, "+") : tr("buildAFactory2Game:powerIdle"),
                dim: 0 === Kr && !kr,
                bad: kr
              }, Lr)
            }))]
          })]
        }), (0, jK.jsxs)("section", {
          children: [(0, jK.jsxs)("h3", {
            children: [tr("buildAFactory2Game:waterUses"), (0, jK.jsx)("span", {
              children: sr(Lr.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, jK.jsxs)("ul", {
            children: [0 === Lr.baf2WaterUsers.length && (0, jK.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: tr(pr ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Lr.baf2WaterUsers.map((rr => {
              let [Lr, pr, Kr, Cr] = rr;
              const br = GC.p[Lr] ? (0, tK.g)(tr, Lr) : Lr;
              return (0, jK.jsx)(kb, {
                item: Sb(Lr),
                label: pr > 1 ? `${br} \xd7${pr}` : br,
                note: Cr ? tr("buildAFactory2Game:waterPortFirst") : void 0,
                value: Kr > 0 ? sr(Kr, "\u2212") : tr("buildAFactory2Game:powerIdle"),
                dim: 0 === Kr
              }, Lr)
            }))]
          })]
        })]
      })
    }

    function Nb(rr) {
      var Lr, tr, sr, Kr, Cr;
      let {
        store: br,
        close: kr
      } = rr;
      const {
        t: Sr
      } = (0, Hs.z)(), Rr = function(rr) {
        const [Lr, tr] = (0, pr.useState)((() => rr.get()));
        return (0, pr.useEffect)((() => (tr(rr.get()), rr.subscribe((() => {
          tr(rr.get())
        })))), [rr]), Lr
      }(br), Nr = null !== (Lr = null === Rr || void 0 === Rr ? void 0 : Rr.baf2WaterStored) && void 0 !== Lr ? Lr : 0, yr = null !== (tr = null === Rr || void 0 === Rr ? void 0 : Rr.baf2WaterCap) && void 0 !== tr ? tr : 0, qr = null !== (sr = null === Rr || void 0 === Rr ? void 0 : Rr.baf2WaterMadePerS) && void 0 !== sr ? sr : 0, Br = null !== (Kr = null === Rr || void 0 === Rr ? void 0 : Rr.baf2WaterUsedPerS) && void 0 !== Kr ? Kr : 0, ar = null !== (Cr = null === Rr || void 0 === Rr ? void 0 : Rr.baf2WaterNetPerS) && void 0 !== Cr ? Cr : qr - Br, er = Rr && Cb(Sr, Rr), Zr = Rr && bb(Sr, Rr), vr = !0 === (null === Rr || void 0 === Rr ? void 0 : Rr.baf2WaterCryo);
      return (0, jK.jsx)(ZC.d, {
        close: kr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jK.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Rr && yr <= 0 ? (0, jK.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, jK.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, jK.jsx)(Ys.b, {
                  itemName: vr ? Bt.g : zr.l,
                  amount: 0
                })
              }), (0, jK.jsxs)("div", {
                children: [(0, jK.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Sr(vr ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Rr && (0, jK.jsx)("p", {
                  children: Kb(Sr, Rr)
                })]
              })]
            }), (0, jK.jsx)(vC.i, {
              onClick: kr
            })]
          }), Rr && er && (0, jK.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, jK.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, jK.jsx)(pb, {
                stored: Nr,
                cap: yr,
                netPerS: ar,
                cryo: vr,
                rates: Lb(Sr, vr, qr, Br)
              })
            }), (0, jK.jsx)("div", {
              className: cs()("Baf2WaterThis", {
                Bad: er.bad
              }),
              children: er.text
            }), Rr.baf2WaterDriven && (0, jK.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, jK.jsx)(Es.d, {
                name: "bolt"
              }), Sr(vr ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Zr && (0, jK.jsx)("p", {
              className: "Baf2WaterNext",
              children: Zr
            }), (0, jK.jsx)(Rb, {
              message: Rr
            })]
          })]
        })
      })
    }
    class yb {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(rr, Lr) {
        const tr = this.get(rr);
        tr && null === Lr.opLeftMs && null === Lr.fuelLeftMs && Lr.status === tr.status ? Lr = {
          ...Lr,
          opLeftMs: tr.opLeftMs,
          fuelLeftMs: tr.fuelLeftMs,
          burning: tr.burning
        } : this.updates++, this.pos = rr, this.view = Lr;
        for (const pr of this.listeners) pr()
      }
      get(rr) {
        return null !== this.pos && this.pos[0] === rr[0] && this.pos[1] === rr[1] && this.pos[2] === rr[2] ? this.view : null
      }
      forget(rr) {
        null !== this.get(rr) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function qb(rr, Lr, tr, pr) {
      return "noFuel" === Lr && pr && !st(DL[rr]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Lr && !0 === (null === tr || void 0 === tr ? void 0 : tr.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Lr && !0 === (null === tr || void 0 === tr ? void 0 : tr.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Lr && !0 === (null === tr || void 0 === tr ? void 0 : tr.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Lr && !0 === (null === tr || void 0 === tr ? void 0 : tr.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Bb(Lr, tr) ? "buildAFactory2Game:machineStatus_noInputShort" : function(rr, Lr) {
        const tr = DL[rr];
        if ("noFuel" === Lr && void 0 !== tr.fuels) return st(tr) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (tr.mobFarm && ("noInput" === Lr || "badInput" === Lr)) return `buildAFactory2Game:machineStatus_${Lr}MobFarm`;
        if ("outputFull" === Lr && (void 0 !== tr.table || tr.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Lr && hL(tr)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== tr.cryoMade && ("noInput" === Lr || "noOutlet" === Lr || "fluidFull" === Lr)) return `buildAFactory2Game:machineStatus_${Lr}Mixer`;
        return `buildAFactory2Game:machineStatus_${Lr}`
      }(rr, Lr)
    }

    function Bb(rr, Lr) {
      return "noInput" === rr && null !== Lr && void 0 !== Lr && Lr.input && Lr.inputShort ? {
        input: Lr.input,
        short: Lr.inputShort
      } : null
    }

    function ab(rr) {
      return ls(rr) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== rr.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function eb(rr) {
      const Lr = (0, Dr.Te)(rr);
      return `Baf2Pane Baf2Pane${Lr.charAt(0).toUpperCase()}${Lr.slice(1)}`
    }

    function Zb(rr, Lr) {
      const [tr, sr] = (0, pr.useState)((() => rr.get(Lr)));
      return (0, pr.useEffect)((() => {
        sr(rr.get(Lr));
        const tr = rr.subscribe((() => {
          sr(rr.get(Lr))
        }));
        return () => {
          tr(), rr.forget(Lr)
        }
      }), [rr, ...Lr]), tr
    }

    function vb(rr, Lr, tr, pr) {
      const sr = DL[rr],
        Kr = Lr && sr.couplable ? dL(sr, tr) : sr,
        Cr = null !== pr && Lt(Kr) ? function(rr, Lr) {
          var tr;
          return null !== (tr = null !== Lr && Lt(rr) ? bt[Lr] : void 0) && void 0 !== tr ? tr : rr.opMs
        }(Kr, kt(pr)) : Kr.opMs;
      return Cr === Kr.opMs ? Kr : {
        ...Kr,
        opMs: Cr
      }
    }

    function wb(rr) {
      let {
        running: Lr,
        opMs: tr,
        opLeftMs: pr,
        updateCount: sr
      } = rr;
      return (0, jK.jsx)("div", {
        className: cs()("Baf2MachineProgress", {
          Running: Lr
        }),
        children: (0, jK.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: tr / 1e3 + "s",
            animationDelay: null === pr ? void 0 : (pr - tr) / 1e3 + "s"
          }
        }, sr)
      })
    }

    function xb(rr) {
      let {
        running: Lr,
        leftMs: tr,
        periodMs: pr,
        updateCount: sr
      } = rr;
      const {
        t: Kr
      } = (0, Hs.z)(), Cr = Math.min(Math.max(null !== tr && void 0 !== tr ? tr : 0, 0), pr), br = Lr && Cr > 0, kr = Kr("buildAFactory2Game:machineBarFuel");
      return (0, jK.jsx)("div", {
        className: cs()("Baf2FuelBurn", {
          Draining: br
        }),
        role: "img",
        title: kr,
        "aria-label": kr,
        children: (0, jK.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: br ? {
            animationDuration: pr / 1e3 + "s",
            animationDelay: (Cr - pr) / 1e3 + "s"
          } : {
            transform: `scaleY(${Cr/pr})`
          }
        }, sr)
      })
    }

    function jb(rr, Lr, tr) {
      let [pr, sr] = tr;
      const Kr = 1 !== pr ? us(Lr) : null;
      return {
        amount: pr,
        have: sr,
        item: rr(Kr || (0, tK.e)(Lr))
      }
    }

    function gb(rr) {
      return Lt(rr) ? "buildAFactory2Game:machineBarMining" : tt(rr) ? "buildAFactory2Game:machineBarCutting" : void 0 !== rr.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function cb(rr) {
      var Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr, vr, wr;
      let {
        kind: xr,
        Ls: jr,
        store: gr,
        power: cr,
        renderSlot: lr
      } = rr;
      const {
        t: fr
      } = (0, Hs.z)(), ur = Zb(gr, jr), Hr = DL[xr], Er = null !== (Lr = null === ur || void 0 === ur ? void 0 : ur.coupled) && void 0 !== Lr && Lr, Yr = null !== (tr = null === ur || void 0 === ur ? void 0 : ur.couplerLevel) && void 0 !== tr ? tr : 1, Fr = vb(xr, Er, Yr, null !== (pr = null === ur || void 0 === ur || null === (sr = ur.dug) || void 0 === sr ? void 0 : sr.item) && void 0 !== pr ? pr : null), ir = null !== (Kr = null === ur || void 0 === ur ? void 0 : ur.status) && void 0 !== Kr ? Kr : null, nr = null !== (Cr = null === ur || void 0 === ur ? void 0 : ur.power) && void 0 !== Cr ? Cr : null, Dr = null !== (br = null === ur || void 0 === ur ? void 0 : ur.opLeftMs) && void 0 !== br ? br : null, Tr = null !== (kr = null === ur || void 0 === ur ? void 0 : ur.dug) && void 0 !== kr ? kr : null, Jr = null !== Tr && Lt(Hr) ? bt[null !== (Sr = kt(Tr.item)) && void 0 !== Sr ? Sr : ""] : void 0, Wr = void 0 === Jr ? null : 6e4 / Jr, Pr = null !== (Rr = null === ur || void 0 === ur ? void 0 : ur.powerCap) && void 0 !== Rr ? Rr : 4e3, or = null !== (Nr = null === ur || void 0 === ur ? void 0 : ur.tier) && void 0 !== Nr ? Nr : null, Or = void 0 !== Fr.powerMade, Ar = null !== Hr.fuelSlot ? lr(Hr.fuelSlot) : null, dr = AL(Hr), Ir = !Er && !0 === (null === ur || void 0 === ur ? void 0 : ur.fuelFed), Mr = !Er && !0 === (null === ur || void 0 === ur ? void 0 : ur.fuelFeeds), hr = null !== Hr.fuelSlot && !Er, mr = null !== (yr = null === ur || void 0 === ur ? void 0 : ur.fuelLeftMs) && void 0 !== yr ? yr : null, Gr = function(rr, Lr, tr) {
        var pr;
        const sr = null === Lr ? void 0 : Kt[Lr];
        return Math.max(null !== (pr = null !== sr && void 0 !== sr ? sr : tr) && void 0 !== pr ? pr : 0, rr.opMs)
      }(Fr, null !== (qr = null === ur || void 0 === ur ? void 0 : ur.burning) && void 0 !== qr ? qr : null, mr), Qr = null !== (Br = null === ur || void 0 === ur ? void 0 : ur.fuelKeep) && void 0 !== Br ? Br : null, Vr = null === ir ? null : qb(xr, ir, ur, Ir), zr = null === ir ? null : Bb(ir, ur);
      return (0, jK.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, jK.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jK.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: fr((0, tK.e)(xr))
          }), Tr && (0, jK.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [fr("Tree Cutter" === xr ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, jK.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jK.jsx)(Ys.b, {
                itemName: Tr.item,
                amount: 0
              })
            }), (0, jK.jsx)(Fs.c, {
              text: Tr.name
            })]
          }), null !== Wr && (0, jK.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: fr("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Wr)
            })
          }), (null === ur || void 0 === ur ? void 0 : ur.field) && (0, jK.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, jK.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jK.jsx)(Ys.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), fr("buildAFactory2Game:machineField", {
              planted: String(ur.field[0]),
              ripe: String(ur.field[1])
            })]
          }), (0, jK.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jK.jsxs)("div", {
              className: cs()("Baf2MachineColumn", {
                Baf2Burns: hr
              }),
              children: [null !== Fr.inputSlot && (0, jK.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, jK.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: fr(ab(Fr))
                }), lr(Fr.inputSlot)]
              }), null !== Hr.fuelSlot && !Er && (0, jK.jsxs)("div", {
                className: cs()("Baf2MachineSlot", {
                  Baf2FuelFed: Ir
                }),
                children: [(0, jK.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Ir && (0, jK.jsx)(Es.d, {
                    name: "fire"
                  }), fr("buildAFactory2Game:machineFuel")]
                }), (0, jK.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, jK.jsx)(xb, {
                    running: "running" === ir,
                    leftMs: mr,
                    periodMs: Gr,
                    updateCount: gr.updateCount
                  }), Ar]
                })]
              }), null !== Hr.fuelSlot && Er && (0, jK.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, jK.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: fr("buildAFactory2Game:machineFuel")
                }), (0, jK.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: fr("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": fr("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, jK.jsx)(Es.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, jK.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, jK.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: fr(gb(Fr))
              }), (0, jK.jsx)(wb, {
                running: "running" === ir,
                opMs: Fr.opMs,
                opLeftMs: Dr,
                updateCount: gr.updateCount
              })]
            }), Fr.outputSlots.length > 0 && (0, jK.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jK.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: fr("buildAFactory2Game:machineOutput")
              }), (0, jK.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Fr.outputSlots.map((rr => (0, jK.jsx)("div", {
                  children: lr(rr)
                }, rr)))
              })]
            }), null !== nr && Or && (0, jK.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, jK.jsx)("div", {
                style: {
                  height: 100 * nr / Pr + "%"
                }
              })
            })]
          }), hr && null !== Qr && (0, jK.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jK.jsx)(Es.d, {
              name: "arrows-rotate"
            }), fr(tt(Fr) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Qr)
            })]
          }), (Ir || Mr) && (0, jK.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jK.jsx)(Es.d, {
              name: "fire"
            }), fr(Ir ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Hr.couplable && (0, jK.jsx)(hC, {
            kind: xr,
            tier: or,
            coupled: Er,
            level: Yr,
            slot: dr === Hr.fuelSlot ? Ar : null !== dr ? lr(dr) : null
          }), null !== nr && !Or && !0 === (null === ur || void 0 === ur ? void 0 : ur.reactorPowered) && (0, jK.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: fr("buildAFactory2Game:machineReactorPowered")
          }), null !== nr && !Or && !0 !== (null === ur || void 0 === ur ? void 0 : ur.reactorPowered) && (0, jK.jsx)(fC, {
            stored: nr,
            cap: Pr,
            rates: null !== (ar = null === ur || void 0 === ur ? void 0 : ur.powerRates) && void 0 !== ar ? ar : null
          }), (null === ur || void 0 === ur ? void 0 : ur.water) && (0, jK.jsx)(sb, {
            water: ur.water,
            at: jr,
            side: ur.cryo ? "waterIn" : null
          }), (null === ur || void 0 === ur ? void 0 : ur.cryo) && (0, jK.jsx)(sb, {
            water: ur.cryo,
            at: jr,
            side: "cryoOut"
          }), null !== ur && void 0 !== ur && ur.inertCoupler ? (0, jK.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: fr("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, tK.g)(fr, ur.inertCoupler)
            })
          }) : null !== Vr && (0, jK.jsx)("div", {
            className: cs()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ir
            }),
            children: fr(Vr, zr ? jb(fr, zr.input, zr.short) : void 0)
          })]
        }), (0, jK.jsxs)("div", {
          className: cs()("Baf2MachineSide", {
            Baf2SynthSide: hL(Hr)
          }),
          children: [hL(Hr) && (0, jK.jsx)(XC, {
            Ls: jr,
            taught: null !== (er = null === ur || void 0 === ur ? void 0 : ur.taught) && void 0 !== er ? er : null
          }, jr.join(",")), Or && (0, jK.jsx)(HC, {
            kind: xr,
            def: Fr,
            Ls: jr,
            power: cr,
            stored: null !== nr && void 0 !== nr ? nr : 0,
            cap: Pr
          }), Xr(Hr) && (0, jK.jsx)(AC, {
            Ls: jr,
            input: null !== (Zr = null === ur || void 0 === ur ? void 0 : ur.input) && void 0 !== Zr ? Zr : null,
            drops: null !== (vr = null === ur || void 0 === ur ? void 0 : ur.farm) && void 0 !== vr ? vr : null,
            seconds: String(Fr.opMs / 1e3)
          }), !Or && !Xr(Hr) && !hL(Hr) && (0, jK.jsx)(UK, {
            kind: xr,
            def: Fr,
            input: null !== (wr = null === ur || void 0 === ur ? void 0 : ur.input) && void 0 !== wr ? wr : null,
            tier: null !== or && void 0 !== or ? or : 1,
            noSeeds: !0 === (null === ur || void 0 === ur ? void 0 : ur.noSeeds)
          })]
        })]
      })
    }

    function lb(rr, Lr, tr, pr) {
      var sr;
      const Kr = DL[rr],
        Cr = [Kr.inputSlot, Kr.fuelSlot, ...null !== (sr = Kr.inputSlots) && void 0 !== sr ? sr : []].filter((rr => null !== rr));
      return {
        render: sr => {
          let {
            Ls: Kr,
            renderSlot: Cr
          } = sr;
          return (0, jK.jsx)(JC.Provider, {
            value: pr,
            children: (0, jK.jsx)(cb, {
              kind: rr,
              Ls: Kr,
              store: Lr,
              power: tr,
              renderSlot: Cr
            })
          })
        },
        quickMoveRange: Cr.length > 0 ? [Math.min(...Cr), Math.max(...Cr) + 1] : [0, 0],
        className: eb(rr)
      }
    }
    const fb = "Assembler";

    function ub(rr) {
      var Lr, tr, pr, sr, Kr, Cr, br, kr, Sr;
      let {
        Ls: Rr,
        store: Nr,
        renderSlot: yr
      } = rr;
      const {
        t: qr
      } = (0, Hs.z)(), Br = Zb(Nr, Rr), ar = null !== (Lr = null === Br || void 0 === Br ? void 0 : Br.tier) && void 0 !== Lr ? Lr : 1, er = null !== (tr = null === Br || void 0 === Br ? void 0 : Br.taught) && void 0 !== tr ? tr : null, Zr = VL(fb, {
        coupled: !1,
        taught: er
      }), vr = null !== (pr = Zr.bench) && void 0 !== pr ? pr : null, wr = null !== (sr = null === Br || void 0 === Br ? void 0 : Br.status) && void 0 !== sr ? sr : null, xr = null !== (Kr = null === Br || void 0 === Br ? void 0 : Br.power) && void 0 !== Kr ? Kr : null, jr = null !== (Cr = null === Br || void 0 === Br ? void 0 : Br.powerCap) && void 0 !== Cr ? Cr : 4e3;
      return (0, jK.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, jK.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jK.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: qr((0, tK.e)(fb))
          }), vr && (0, jK.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [qr("buildAFactory2Game:benchMakes"), (0, jK.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, jK.jsx)(Ys.b, {
                itemName: vr.output,
                amount: 0
              })
            }), (null === Br || void 0 === Br ? void 0 : Br.taughtName) && (0, jK.jsx)(Fs.c, {
              text: Br.taughtName
            }), vr.outputAmount > 1 && (0, jK.jsxs)("span", {
              children: ["\xd7", vr.outputAmount]
            })]
          }), !vr && (0, jK.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: qr("buildAFactory2Game:benchTeachHint")
          }), (0, jK.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jK.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (br = Zr.inputSlots) && void 0 !== br ? br : []).map(((rr, Lr) => {
                const tr = null === vr || void 0 === vr ? void 0 : vr.inputs[Lr];
                return (0, jK.jsxs)("div", {
                  className: cs()("Baf2BenchInput", {
                    Spare: !tr
                  }),
                  children: [(0, jK.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [yr(rr), tr && (0, jK.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, jK.jsx)(Ys.b, {
                        itemName: tr.item,
                        amount: 0
                      })
                    })]
                  }), (0, jK.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: tr ? `\xd7${tr.amount}` : "\xa0"
                  })]
                }, rr)
              }))
            }), (0, jK.jsx)(wb, {
              running: "running" === wr,
              opMs: Zr.opMs,
              opLeftMs: null !== (kr = null === Br || void 0 === Br ? void 0 : Br.opLeftMs) && void 0 !== kr ? kr : null,
              updateCount: Nr.updateCount
            }), (0, jK.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jK.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: qr("buildAFactory2Game:machineOutput")
              }), (0, jK.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Zr.outputSlots.map((rr => (0, jK.jsx)("div", {
                  children: yr(rr)
                }, rr)))
              })]
            })]
          }), null !== xr && (0, jK.jsx)(fC, {
            stored: xr,
            cap: jr,
            rates: null !== (Sr = null === Br || void 0 === Br ? void 0 : Br.powerRates) && void 0 !== Sr ? Sr : null
          }), null !== wr && (0, jK.jsx)("div", {
            className: cs()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== wr
            }),
            children: qr(qb(fb, wr, Br, !1))
          }), vr && vr.inputs.length > 1 && (0, jK.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: qr("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, jK.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, jK.jsx)(LC, {
            taught: er,
            tier: ar
          }), vr && (0, jK.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: qr("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Hb(rr) {
      var Lr;
      const tr = null !== (Lr = DL[fb].inputSlots) && void 0 !== Lr ? Lr : [];
      return {
        render: Lr => {
          let {
            Ls: tr,
            renderSlot: pr
          } = Lr;
          return (0, jK.jsx)(ub, {
            Ls: tr,
            store: rr,
            renderSlot: pr
          })
        },
        quickMoveRange: [Math.min(...tr), Math.max(...tr) + 1],
        className: eb(fb)
      }
    }
    var Eb = tr(107),
      Yb = tr(1239),
      Fb = tr(3190);
    const ib = 600,
      nb = .5,
      Db = 4,
      Tb = 1200,
      Jb = 140,
      Wb = 100,
      Pb = 32,
      ob = 16,
      Ob = 100.5,
      Ab = 90,
      db = 1.5,
      Ib = 50;

    function Xb(rr) {
      switch (it(rr)) {
        case "Fuel Rod":
          return 1;
        case "Graphite Block":
          return 2;
        case "Coolant Channel":
          return 3;
        default:
          return 0
      }
    }
    const Mb = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function hb(rr) {
      const Lr = Math.ceil(60 * rr / Wb);
      return {
        fuel: Math.max(Pb, Lr),
        waste: Math.max(ob, Lr)
      }
    }

    function mb(rr, Lr, tr) {
      const [pr, sr, Kr] = [rr - 2, Lr - 2, tr - 2];
      return 2 * (pr * sr + sr * Kr + Kr * pr) * Jb
    }

    function Gb(rr, Lr, tr) {
      return Math.max(0, rr - 2) * Math.max(0, Lr - 2) * Math.max(0, tr - 2)
    }

    function Qb(rr, Lr) {
      const [tr, pr, sr] = rr, Kr = tr * pr * sr, Cr = new Float32Array(Kr);
      let br = 0,
        kr = 0,
        Sr = 0,
        Rr = 0,
        Nr = 0;
      const yr = (rr, Kr, Cr) => rr < 0 || rr >= tr || Kr < 0 || Kr >= pr || Cr < 0 || Cr >= sr ? 0 : Lr[(Kr * sr + Cr) * tr + rr];
      for (let er = 0; er < pr; er++)
        for (let rr = 0; rr < sr; rr++)
          for (let pr = 0; pr < tr; pr++) {
            const Kr = (er * sr + rr) * tr + pr,
              qr = Lr[Kr];
            if (1 === qr) {
              br++;
              let Lr = 0;
              for (const [tr, sr, Kr] of Mb) {
                const Cr = yr(pr + tr, er + sr, rr + Kr);
                1 !== Cr && 2 !== Cr || Lr++
              }
              Cr[Kr] = ib * (1 + nb * Math.min(Lr, Db)), Rr += Cr[Kr]
            } else if (2 === qr) kr++;
            else if (3 === qr) {
              Sr++;
              Mb.some((Lr => {
                let [tr, sr, Kr] = Lr;
                return 1 === yr(pr + tr, er + sr, rr + Kr)
              })) && (Nr += Tb)
            }
          }
      const qr = mb(tr + 2, pr + 2, sr + 2),
        Br = Math.min(Rr, Nr, qr),
        ar = br > 0 ? Rr * Wb / br : 0;
      return {
        rods: br,
        graphite: kr,
        channels: Sr,
        fuelHeat: Rr,
        cooling: Nr,
        size: qr,
        max: Br,
        vol: Kr,
        powerPerUnit: ar,
        pelletsPerMin: ar > 0 ? Br / ar * 60 : 0,
        waterPerS: Br * zr.s,
        rodHeat: Cr
      }
    }
    const Vb = 0,
      zb = 1,
      Ub = 6,
      rk = 7,
      Lk = 8;

    function tk(rr, Lr) {
      const [tr, pr, sr] = rr, Kr = new Uint8Array(tr * pr * sr), Cr = (rr, Kr, Cr) => rr < 0 || rr >= tr || Kr < 0 || Kr >= pr || Cr < 0 || Cr >= sr ? 0 : Lr[(Kr * sr + Cr) * tr + rr];
      for (let br = 0; br < pr; br++)
        for (let rr = 0; rr < sr; rr++)
          for (let pr = 0; pr < tr; pr++) {
            const kr = (br * sr + rr) * tr + pr,
              Sr = Lr[kr];
            if (1 === Sr) {
              let Lr = 0;
              for (const [tr, sr, Kr] of Mb) {
                const kr = Cr(pr + tr, br + sr, rr + Kr);
                Lr += 1 === kr || 2 === kr ? 1 : 0
              }
              Kr[kr] = zb + Math.min(Lr, Db)
            } else if (3 === Sr) {
              const Lr = Mb.some((Lr => {
                let [tr, sr, Kr] = Lr;
                return 1 === Cr(pr + tr, br + sr, rr + Kr)
              }));
              Kr[kr] = Lr ? Ub : rk
            } else 2 === Sr && (Kr[kr] = Lk)
          }
      return Kr
    }

    function pk(rr) {
      return rr.fuelHeat <= rr.cooling && rr.fuelHeat <= rr.size ? "fuel" : rr.cooling <= rr.size ? "cooling" : "size"
    }
    const sk = Ab;

    function Kk(rr, Lr, tr) {
      return Math.round(rr * Lr * tr * 25e3 * (1 + .25 * (Math.min(rr, Lr, tr) - 2)))
    }

    function Ck(rr) {
      return Math.max(0, Math.min(zr.g, rr))
    }

    function bk(rr, Lr, tr) {
      const pr = Lr * Ck(tr);
      return rr <= 0 ? 0 : pr > 0 ? Math.min(200, 100 * rr / pr) : 200
    }

    function kk(rr, Lr) {
      const tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? db : 1;
      return Math.min(rr.fuelHeat * tr, rr.cooling * Ck(Lr), rr.size * tr)
    }

    function Sk(rr) {
      return 2 + rr / 10
    }
    const Rk = "buildAFactory2Game:";

    function Nk(rr) {
      var Lr;
      return null !== (Lr = rr.baf2RxMood) && void 0 !== Lr ? Lr : function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const tr = [
          ["calm", 50],
          ["warm", sk],
          ["hot", Ob]
        ];
        for (const [pr, sr] of tr)
          if (rr < sr + (pr === Lr ? 3 : 0)) return pr;
        return "alarm"
      }(rr.baf2RxHeat)
    }
    const yk = 120;

    function qk(rr) {
      const Lr = rr.baf2RxState;
      if ("running" === Lr && rr.baf2RxHeat > Ob) return {
        label: `${Rk}rxState_tooHot`,
        tone: "bad",
        fix: `${Rk}rxFix_tooHot`
      };
      switch (Lr) {
        case "running":
          return {
            label: `${Rk}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Rk}rxState_idle`, tone: "off", fix: `${Rk}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Rk}rxState_scram`, tone: "off", fix: rr.baf2RxHeat < Ib ? `${Rk}rxFix_scramCool` : `${Rk}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Rk}rxState_${Lr}`, tone: "off", fix: `${Rk}rxFix_${Lr}`
          };
        case "melted":
          return {
            label: `${Rk}rxState_melted`, tone: "bad", fix: `${Rk}rxFix_melted`
          };
        default:
          return {
            label: `${Rk}rxState_${Lr}`, tone: "warn", fix: `${Rk}rxFix_${Lr}`
          }
      }
    }

    function Bk(rr) {
      const [Lr, tr, pr] = rr.baf2RxStats;
      return {
        fuelHeat: Lr,
        cooling: tr * (rr.baf2RxCryo ? Math.max(1, Ck(rr.baf2RxWater / 100)) : 1),
        size: pr
      }
    }

    function ak(rr) {
      var Lr;
      const tr = "idle" === rr.baf2RxState || "running" === rr.baf2RxState && rr.baf2RxHeat <= Ob || "scram" === rr.baf2RxState && rr.baf2RxHeat < Ib;
      if (0 === (rr.baf2RxFlags & xL) || !rr.baf2RxFormed || !tr) return null;
      const {
        fuelHeat: pr,
        cooling: sr,
        size: Kr
      } = Bk(rr), Cr = Math.min(pr, sr, Kr), br = pk({
        fuelHeat: pr,
        cooling: sr,
        size: Kr
      }), kr = "cooling" === br && !0 === rr.baf2RxCryoOpen && !rr.baf2RxCryo, Sr = null !== (Lr = rr.baf2RxCells) && void 0 !== Lr ? Lr : "", Rr = ("fuel" === br || "cooling" === br && !0 === rr.baf2RxCryo) && Sr.length > 0 && !Sr.includes(String(0)), Nr = kr ? "Cryo" : "scram" === rr.baf2RxState ? "Off" : "";
      return Cr < 12e3 ? {
        key: `${Rk}rxGrow_${Rr?"full":br}${Nr}`,
        amount: Cr
      } : null
    }

    function ek(rr, Lr) {
      return rr[0] === Lr[0] && rr[1] === Lr[1] && rr[2] === Lr[2]
    }

    function Zk(rr) {
      return [...rr].sort(((rr, Lr) => Number(Lr[2] < Lr[1]) - Number(rr[2] < rr[1])))
    }

    function vk(rr, Lr) {
      return Lr.some((Lr => {
        let [tr, pr] = Lr;
        return !(pr <= 0) && ["edge", "cap", "wall", "inside"].some((Lr => tr === Cp(rr, Lr)))
      }))
    }

    function wk(rr, Lr, tr) {
      const pr = rr.baf2RxFuel - rr.baf2RxPu > 0 ? tr : 0;
      return {
        full: rr.baf2RxWaste > Lr - 3,
        fullInS: pr > 0 ? Math.max(0, Lr - rr.baf2RxWaste) / pr : null
      }
    }
    const xk = {
      frame: {
        size: .4,
        colour: [.2, .24, .32],
        alpha: .55
      },
      casing: {
        size: .4,
        colour: [.9, .94, 1],
        alpha: .55
      },
      cell: {
        size: .35,
        colour: [1, .82, .3],
        alpha: .55
      },
      rod: {
        size: .3,
        colour: [.71, 1, .23],
        alpha: .55
      },
      channel: {
        size: .3,
        colour: [.25, .82, .94],
        alpha: .55
      },
      graphite: {
        size: .3,
        colour: [.12, .12, .14],
        alpha: .6
      },
      wrong: {
        size: 1.04,
        colour: [1, .22, .18],
        alpha: .35
      }
    };

    function jk(rr) {
      return gk[rr]
    }
    const gk = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function ck(rr) {
      let [Lr, tr, pr] = rr;
      return Math.ceil(mb(Lr, tr, pr) * zr.s)
    }

    function lk(rr, Lr) {
      return "battery" === rr ? Lr[0] * Lr[1] * Lr[2] : function(rr) {
        let [Lr, tr, pr] = rr;
        return Lr * tr * pr - Math.max(0, Lr - 2) * Math.max(0, tr - 2) * Math.max(0, pr - 2)
      }(Lr) - 1
    }

    function fk(rr) {
      const Lr = Math.max(0, rr);
      if (Lr < 10) return String(Math.round(10 * Lr) / 10);
      if (Lr < 1e4) return Math.round(Lr).toLocaleString("en-US");
      if (Lr < 1e6) return `${Lr<1e5?(Math.floor(Lr/100)/10).toFixed(1):Math.floor(Lr/1e3)}k`;
      const tr = Lr / 1e6;
      return `${tr<10?(Math.floor(100*tr)/100).toFixed(2):tr<100?(Math.floor(10*tr)/10).toFixed(1):Math.floor(tr)}M`
    }

    function uk(rr) {
      return rr <= 0 ? "0" : rr >= 10 ? String(Math.round(rr)) : rr.toFixed(rr >= 1 ? 1 : 2)
    }

    function Hk(rr) {
      const Lr = Ut(rr, 0),
        tr = Ut(rr, Gt(rr) - 1);
      return {
        lo: [Math.min(Lr[0], tr[0]), Math.min(Lr[1], tr[1]), Math.min(Lr[2], tr[2])],
        hi: [Math.max(Lr[0], tr[0]) + 1, Math.max(Lr[1], tr[1]) + 1, Math.max(Lr[2], tr[2]) + 1]
      }
    }

    function Ek(rr, Lr, tr) {
      const pr = [Lr[0] - rr[0], Lr[1] - rr[1], Lr[2] - rr[2]],
        sr = [(rr[0] + Lr[0]) / 2, (rr[1] + Lr[1]) / 2, (rr[2] + Lr[2]) / 2],
        Kr = [];
      for (let Cr = 0; Cr < 3; Cr++) {
        const br = (Cr + 1) % 3,
          kr = (Cr + 2) % 3;
        for (const Sr of [rr[br], Lr[br]])
          for (const Rr of [rr[kr], Lr[kr]]) {
            const rr = [0, 0, 0],
              Lr = [tr, tr, tr];
            rr[Cr] = sr[Cr], Lr[Cr] = pr[Cr] + tr, rr[br] = Sr, rr[kr] = Rr, Kr.push([rr, Lr])
          }
      }
      return Kr
    }
    const Yk = "buildAFactory2Game:",
      Fk = [`${Yk}colNorth`, `${Yk}colEast`, `${Yk}colSouth`, `${Yk}colWest`];

    function ik(rr, Lr) {
      const [tr, pr, sr] = rr.baf2ColAt;
      return `baf2col ${tr} ${pr} ${sr} ${Lr}`
    }

    function nk(rr) {
      return function(rr) {
        if (!Number.isFinite(rr)) return "";
        const Lr = Math.max(1, Math.round(rr));
        if (Lr < 60) return `${Lr}s`;
        const tr = Lr % 60;
        return 0 === tr ? Lr / 60 + "m" : `${Math.floor(Lr/60)}m ${tr}s`
      }(function(rr) {
        const Lr = bp.FOCUS_BY_LASERS[Math.max(0, Math.min(4, rr))];
        return Lr > 0 ? bp.NOVA_FOCUS / Lr : 1 / 0
      }(rr))
    }

    function Dk(rr) {
      const Lr = Math.abs(Math.round(rr));
      return Lr < 1e3 ? Math.round(rr).toLocaleString("en-US") : Lr < 1e6 ? `${Lr<1e5?(rr/1e3).toFixed(1).replace(/\.0$/,""):Math.round(rr/1e3)}k` : `${(rr/1e6).toFixed(Lr<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Tk(rr, Lr, tr) {
      if (qp(Lr) >= 0) {
        const Lr = function(rr, Lr) {
          return rr.find((rr => {
            let {
              focus: tr
            } = rr;
            return tr[0] === Lr[0] && tr[2] === Lr[2] && (Lr[1] === tr[1] || Lr[1] === tr[1] - 1)
          }))
        }(rr, tr);
        if (!Lr) return null;
        const sr = function(rr) {
          let Lr = 0,
            tr = 0;
          for (let pr = 0; pr < 4; pr++) Lr += rr.laser[pr] ? 1 : 0, tr += rr.live[pr] ? 1 : 0;
          return {
            lasers: Lr,
            live: tr,
            focusPerS: bp.FOCUS_BY_LASERS[tr],
            drawPerS: bp.LASER_DRAW * tr
          }
        }({
          laser: Lr.lasers,
          live: Lr.live
        });
        if (0 === sr.lasers || "noLasers" === Lr.state) return {
          key: `${Yk}lookColNoLasers`
        };
        if (0 === sr.live) return {
          key: `${Yk}lookColOff_blocked`
        };
        if (!(Lr.on && sr.live > 0) && ("running" !== (pr = Lr.state) && "slowed" !== pr)) return {
          key: `${Yk}lookColOff_${Lr.state}`
        };
        if (sr.live < sr.lasers) return {
          key: `${Yk}lookColLasersSome`,
          params: {
            lasers: String(sr.lasers),
            live: String(sr.live)
          }
        };
        const Kr = Lr.open.filter(Boolean).length;
        return Kr < 4 ? {
          key: `${Yk}lookColLasersSpots`,
          params: {
            live: String(sr.live),
            spots: String(Kr),
            time: nk(sr.live)
          }
        } : {
          key: `${Yk}lookColLasers`,
          params: {
            live: String(sr.live),
            time: nk(sr.live)
          }
        }
      }
      var pr;
      if (!Bp(Lr)) return null;
      const sr = function(rr, Lr) {
        for (const tr of rr) {
          const rr = vp(tr.focus, [Lr[0], Lr[1], Lr[2]]);
          if (rr && rr.gb === bp.LASER_D && tr.lasers[rr.dir]) return {
            entry: tr,
            dir: rr.dir
          }
        }
        return null
      }(rr, tr);
      if (!sr) return {
        key: `${Yk}lookLaserNoCollider`
      };
      const {
        entry: Kr,
        dir: Cr
      } = sr;
      return Kr.open[Cr] ? Kr.live[Cr] ? {
        key: Kr.on ? `${Yk}lookLaserFiring` : `${Yk}lookLaserReady`
      } : {
        key: `${Yk}lookLaserBlocked`
      } : {
        key: `${Yk}lookLaserClosed`
      }
    }

    function Jk(rr, Lr) {
      const tr = [];
      for (let pr = 1; pr < bp.LASER_D; pr++) rr & 1 << Lr * (bp.LASER_D - 1) + pr - 1 && tr.push(pr);
      return tr
    }
    const Wk = {
      firing: `${Yk}colSlotFiring`,
      ready: `${Yk}colSlotReady`,
      blocked: `${Yk}colSlotBlocked`,
      empty: `${Yk}colSlotEmpty`,
      closed: `${Yk}colSlotClosed`
    };

    function Pk(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Kr = Ks(rr),
        Cr = Ks(Lr),
        br = Ks(tr),
        kr = br.filter(Boolean).length,
        Sr = Kr.filter(Boolean).length,
        Rr = [0, 1, 2, 3].map((rr => Cr[rr] ? Kr[rr] ? br[rr] ? pr ? "firing" : "ready" : "blocked" : (rr => Jk(sr, rr).length > 0)(rr) ? "blocked" : "empty" : "closed")),
        Nr = Rr.indexOf("blocked"),
        yr = Nr < 0 && Sr > 0 ? Rr.indexOf("empty") : -1;
      return Rr.map(((rr, Lr) => {
        const tr = Lr === Nr ? {
          key: `${Yk}colSlotClear`
        } : Lr === yr ? {
          key: `${Yk}colSlotAdd`,
          params: {
            time: nk(Math.min(4, kr + 1))
          }
        } : null;
        return {
          dir: Lr,
          tone: rr,
          title: {
            key: "blocked" !== rr || Kr[Lr] ? Wk[rr] : `${Yk}colSlotGap`,
            keys: {
              dir: Fk[Lr]
            }
          },
          hint: tr
        }
      }))
    }

    function Ok(rr) {
      var Lr;
      return "noPower" === rr.baf2ColState && rr.baf2ColRxState ? qk({
        baf2RxState: rr.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Lr = rr.baf2ColRxHeat) && void 0 !== Lr ? Lr : 0
      }) : null
    }

    function Ak(rr) {
      const Lr = Ks(rr.baf2ColSpots).filter(Boolean).length,
        tr = Ks(rr.baf2ColLive);
      let pr = 0,
        sr = 0;
      return Ks(rr.baf2ColLasers).forEach(((rr, Lr) => {
        rr && (pr++, sr += tr[Lr] ? 0 : 1)
      })), sr > 0 ? {
        key: `${Yk}colSubSome`,
        params: {
          blocked: String(sr),
          lasers: String(pr)
        }
      } : Lr < 4 ? {
        key: `${Yk}colSubSpots`,
        params: {
          lasers: String(pr),
          spots: String(Lr)
        }
      } : {
        key: `${Yk}colSub`,
        params: {
          lasers: String(pr)
        }
      }
    }

    function dk(rr) {
      const Lr = Ok(rr);
      if ("idle" === rr.baf2ColRxState && Lr) return {
        key: `${Yk}colState_noPowerIdle`
      };
      if (Lr) return {
        key: `${Yk}colState_noPowerReactor`,
        keys: {
          state: Lr.label
        }
      };
      if ("noInput" !== rr.baf2ColState) return {
        key: `${Yk}colState_${rr.baf2ColState}`
      };
      const tr = String(Math.max(0, bp.NOVA_SA - rr.baf2ColSa)),
        pr = String(Math.max(0, bp.NOVA_GD - rr.baf2ColGd));
      return "0" !== tr && "0" !== pr ? {
        key: `${Yk}colState_noInput`,
        params: {
          sa: tr,
          gd: pr
        }
      } : "0" !== tr ? {
        key: `${Yk}colState_noStarAlloy`,
        params: {
          sa: tr
        }
      } : "0" !== pr ? {
        key: `${Yk}colState_noGlowDust`,
        params: {
          gd: pr
        }
      } : {
        key: `${Yk}colState_running`
      }
    }

    function Ik(rr) {
      return rr.baf2ColP < 0 ? `${Yk}colNext` : function(rr) {
        const Lr = rr.baf2ColState;
        return rr.baf2ColP >= 0 && ("blocked" === Lr || "noLasers" === Lr || "noPower" === Lr)
      }(rr) ? `${Yk}colStalled` : null === Xk(rr) ? `${Yk}colMaking` : `${Yk}colNovaIn`
    }

    function Xk(rr) {
      if (rr.baf2ColP < 0 || rr.baf2ColWant <= 0) return null;
      const Lr = rr.baf2ColFocusPerS * Math.min(1, rr.baf2ColDraw / rr.baf2ColWant);
      return Lr > 0 ? Math.max(0, bp.NOVA_FOCUS - rr.baf2ColP) / Lr : null
    }

    function Mk(rr, Lr) {
      const tr = [];
      for (let pr = 1; pr <= 3; pr++) {
        const sr = [rr[0], rr[1] - pr, rr[2]];
        if (!Lr(sr)) return tr;
        tr.push(sr)
      }
      return []
    }

    function hk(rr, Lr) {
      const tr = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let pr = 0; pr < 4; pr++) {
        const sr = pr,
          Kr = Zp(rr.focus, sr, bp.LASER_D);
        if (rr.lasers[pr] || !rr.open[pr] || !Lr(Kr)) continue;
        const Cr = [];
        for (let tr = 1; tr < bp.LASER_D; tr++) {
          const pr = Zp(rr.focus, sr, tr);
          Lr(pr) || Cr.push(pr)
        }
        tr.supports.push(...Mk(Kr, Lr)), 0 === Cr.length ? tr.free.push(Kr) : (tr.blocked.push(Kr), tr.gaps.push(...Cr))
      }
      return tr
    }
    const mk = bp.LASER_D - .25,
      Gk = 4,
      Qk = 2,
      Vk = 16;
    const zk = {
        colours: [
          [90, 255, 60],
          [30, 200, 40]
        ],
        alpha: .9,
        size: [.07, .14],
        life: [.8, 1.4],
        power: [.2, .45],
        lift: .5,
        spread: .35,
        count: 2,
        blendMode: Fb.f.Standard,
        soft: !0
      },
      Uk = {
        green: zk,
        pink: {
          ...zk,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function rS(rr, Lr) {
      const tr = {
        ...Lr.params
      };
      for (const [sr, Kr] of Object.entries(null !== (pr = Lr.keys) && void 0 !== pr ? pr : {})) {
        var pr;
        tr[sr] = rr(Kr)
      }
      return tr
    }
    const LS = "buildAFactory2Game:",
      tS = 2 * bp.LASER_D + 1,
      pS = bp.LASER_D;

    function sS(rr) {
      return rr(`${LS}colFocusTip`, {
        need: Dk(bp.NOVA_FOCUS)
      })
    }

    function KS(rr, Lr) {
      return rr(Lr.key, rS(rr, Lr))
    }

    function CS(rr) {
      const Lr = rr.getStatus();
      return {
        status: Lr,
        entry: Lr ? rr.entryAtRoot(Lr.baf2ColAt) : void 0
      }
    }

    function bS(rr, Lr) {
      return {
        left: 100 * (pS + rr) / tS + "%",
        top: 100 * (pS + Lr) / tS + "%"
      }
    }

    function kS(rr) {
      let {
        status: Lr,
        entry: tr
      } = rr;
      const pr = Ks(Lr.baf2ColLasers),
        sr = Ks(Lr.baf2ColSpots),
        Kr = Ks(Lr.baf2ColLive),
        Cr = !0 === (null === tr || void 0 === tr ? void 0 : tr.on),
        br = bp.LASER_D,
        kr = [];
      for (let qr = 0; qr < 4; qr++) {
        const [rr, , Lr] = ep[qr];
        if (Kr[qr]) {
          const tr = 100 * (br - 1) / tS,
            pr = rr + Lr > 0 ? 100 * (pS + 1) / tS : 100 * (pS - (br - 1)) / tS,
            sr = 100 * (pS + .35) / tS,
            Kr = 30 / tS,
            Sr = 0 !== rr ? {
              left: `${pr}%`,
              width: `${tr}%`,
              top: `${sr}%`,
              height: `${Kr}%`
            } : {
              top: `${pr}%`,
              height: `${tr}%`,
              left: `${sr}%`,
              width: `${Kr}%`
            };
          kr.push((0, jK.jsx)("i", {
            className: cs()("Baf2ColDiagramBeam", {
              Off: !Cr
            }),
            style: Sr
          }, `beam${qr}`))
        }
        const tr = pr[qr] ? "Baf2ColDiagramLaser" : sr[qr] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        kr.push((0, jK.jsx)("i", {
          className: tr,
          style: bS(rr * br, Lr * br)
        }, `spot${qr}`))
      }
      for (let qr = 0; qr < 4; qr++) {
        if (pr[qr] || !sr[qr]) continue;
        const [rr, , tr] = ep[qr];
        for (const pr of Jk(null !== (Sr = Lr.baf2ColGaps) && void 0 !== Sr ? Sr : 0, qr)) {
          var Sr;
          kr.push((0, jK.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: bS(rr * pr, tr * pr)
          }, `gap${qr},${pr}`))
        }
      }
      for (const [qr, , Br] of null !== (Rr = null === tr || void 0 === tr ? void 0 : tr.blockers) && void 0 !== Rr ? Rr : []) {
        var Rr, Nr, yr;
        const rr = qr - (null !== (Nr = null === tr || void 0 === tr ? void 0 : tr.focus[0]) && void 0 !== Nr ? Nr : 0),
          Lr = Br - (null !== (yr = null === tr || void 0 === tr ? void 0 : tr.focus[2]) && void 0 !== yr ? yr : 0);
        kr.push((0, jK.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: bS(rr, Lr)
        }, `block${rr},${Lr}`))
      }
      return (0, jK.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [kr, (0, jK.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function SS(rr) {
      let {
        status: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)(), pr = Ks(Lr.baf2ColLive).filter(Boolean).length;
      return (0, jK.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, jK.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: sS(tr),
          children: tr(`${LS}colLadder`)
        }), (0, jK.jsx)("ul", {
          children: [1, 2, 3, 4].map((rr => (0, jK.jsx)("li", {
            className: cs()({
              On: rr === pr
            }),
            children: tr(`${LS}colLadderChip`, {
              lasers: String(rr),
              time: nk(rr)
            })
          }, rr)))
        })]
      })
    }

    function RS(rr) {
      let {
        item: Lr,
        QS: tr,
        need: pr,
        cap: sr
      } = rr;
      const {
        t: Kr
      } = (0, Hs.z)(), Cr = Math.min(tr, pr);
      return (0, jK.jsxs)("li", {
        className: cs()("Baf2ColTile", {
          Short: tr < pr
        }),
        children: [(0, jK.jsx)(NS, {
          item: Lr
        }), (0, jK.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Kr(`${LS}colOutOf`, {
            amount: String(Cr),
            cap: String(pr)
          })
        }), (0, jK.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, jK.jsx)("i", {
            style: {
              width: 100 * Cr / pr + "%"
            }
          })
        }), tr > pr && (0, jK.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Kr(`${LS}colIntakeHeld`, {
            amount: String(tr),
            cap: String(sr)
          })
        })]
      })
    }

    function NS(rr) {
      let {
        item: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)();
      return (0, jK.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, jK.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, jK.jsx)(Ys.b, {
            itemName: Lr,
            amount: 0
          })
        }), (0, jK.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, tK.g)(tr, Lr)
        })]
      })
    }

    function yS(rr) {
      switch (rr.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function qS(rr) {
      var Lr, tr, sr;
      let {
        store: Kr,
        close: Cr
      } = rr;
      const {
        t: br
      } = (0, Hs.z)(), kr = WC(), {
        status: Sr,
        entry: Rr
      } = function(rr) {
        const [Lr, tr] = (0, pr.useState)((() => CS(rr)));
        return (0, pr.useEffect)((() => (tr(CS(rr)), rr.subscribe((() => {
          tr(CS(rr))
        })))), [rr]), Lr
      }(Kr), [Nr, yr] = (0, pr.useState)(null), qr = null === Sr || void 0 === Sr ? void 0 : Sr.baf2ColHold;
      (0, pr.useEffect)((() => {
        yr(null)
      }), [qr]);
      const Br = (0, pr.useRef)({
          p: -1,
          n: 0
        }),
        ar = null !== (Lr = null === Sr || void 0 === Sr ? void 0 : Sr.baf2ColP) && void 0 !== Lr ? Lr : -1;
      ar < Br.current.p && Br.current.n++, Br.current.p = ar;
      const er = (0, pr.useRef)(null),
        [Zr] = (0, pr.useState)((() => {
          return (rr = Kr.heldAtOpen()) === Rp || rr === Np ? {
            key: `${Yk}colBeltItIn`,
            item: rr
          } : null;
          var rr
        }));
      if (!Sr) return null;
      const vr = Sr.baf2ColMember,
        wr = Sr.baf2ColP >= 0,
        xr = function(rr, Lr) {
          if (rr.baf2ColP >= 0 && rr.baf2ColDraw > 0) {
            const Lr = rr.baf2ColWant > 0 ? Math.min(1, rr.baf2ColDraw / rr.baf2ColWant) : 0;
            return {
              focus: rr.baf2ColFocusPerS * Lr,
              draw: rr.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === rr.baf2ColState && Lr && Lr.draw > 0 ? {
            ...Lr,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Sr, er.current);
      er.current = xr.draw > 0 ? xr : null;
      const jr = "slowed" === Sr.baf2ColState || "noPower" === Sr.baf2ColState,
        gr = Xk(Sr),
        cr = null !== Nr && void 0 !== Nr ? Nr : Sr.baf2ColHold,
        lr = function(rr) {
          var Lr, tr;
          return "idle" === rr.baf2ColRxState ? null : null !== (Lr = null === (tr = Ok(rr)) || void 0 === tr ? void 0 : tr.fix) && void 0 !== Lr ? Lr : null
        }(Sr),
        fr = null === lr && null === Zr ? function(rr) {
          var Lr;
          const tr = rr.baf2ColSentTo;
          if (!tr) return null;
          const pr = null !== (Lr = rr.baf2ColSentHeld) && void 0 !== Lr ? Lr : null;
          return {
            key: null === pr ? `${Yk}colNovaSentToMachine` : `${Yk}colNovaSentTo`,
            target: tr,
            QS: pr
          }
        }(Sr) : null,
        ur = wr ? br(`${LS}colFocusOf`, {
          focus: Dk(Sr.baf2ColP),
          need: Dk(bp.NOVA_FOCUS)
        }) : null;
      return (0, jK.jsx)(ZC.d, {
        close: Cr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, jK.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, jK.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jK.jsx)(Ys.b, {
                  itemName: kp,
                  amount: 0
                })
              }), (0, jK.jsxs)("div", {
                children: [(0, jK.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, tK.g)(br, kp)
                }), (0, jK.jsx)("p", {
                  children: KS(br, Ak(Sr))
                })]
              })]
            }), (0, jK.jsx)(vC.i, {
              onClick: Cr
            })]
          }), (0, jK.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, jK.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, jK.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, jK.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: br(Ik(Sr), {
                    time: null === gr ? "" : wK(br, gr)
                  })
                }), (0, jK.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, jK.jsx)("i", {
                    style: {
                      width: (wr ? 100 * Sr.baf2ColP / bp.NOVA_FOCUS : 0) + "%"
                    }
                  }, Br.current.n)
                }), (0, jK.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, jK.jsxs)("span", {
                    title: sS(br),
                    children: [(0, jK.jsx)("b", {
                      children: Dk(xr.focus)
                    }), " ", br(`${LS}colFocusPerS`)]
                  }), (0, jK.jsxs)("span", {
                    className: cs()("Baf2ColDraw", {
                      Short: jr
                    }),
                    children: [(0, jK.jsx)(Es.d, {
                      name: "bolt"
                    }), jr ? br(`${LS}colDrawOf`, {
                      draw: Dk(Sr.baf2ColDraw),
                      want: Dk(Sr.baf2ColWant)
                    }) : br(`${LS}colPowerPerS`, {
                      rate: Dk(xr.draw)
                    })]
                  }), null !== ur && (0, jK.jsx)("span", {
                    className: "Soft",
                    children: ur
                  })]
                })]
              }), (0, jK.jsx)("p", {
                className: cs()("Baf2ColState", yS(Sr)),
                children: KS(br, dk(Sr))
              }), null !== lr && (0, jK.jsx)("p", {
                className: "Baf2ColStateFix",
                children: br(lr)
              }), null === lr && null !== Zr && (0, jK.jsx)("p", {
                className: "Baf2ColStateFix",
                children: br(Zr.key, {
                  item: (0, tK.g)(br, Zr.item)
                })
              }), fr && (0, jK.jsx)("p", {
                className: "Baf2ColStateFix",
                children: br(fr.key, {
                  target: (0, tK.g)(br, fr.target),
                  amount: String(null !== (tr = fr.QS) && void 0 !== tr ? tr : 0)
                })
              }), (0, jK.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, jK.jsx)(RS, {
                  item: Rp,
                  QS: Sr.baf2ColSa,
                  need: bp.NOVA_SA,
                  cap: bp.SA_CAP
                }), (0, jK.jsx)(RS, {
                  item: Np,
                  QS: Sr.baf2ColGd,
                  need: bp.NOVA_GD,
                  cap: bp.GD_CAP
                }), (0, jK.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, jK.jsx)(NS, {
                    item: "Nova Matter"
                  }), (0, jK.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: br(`${LS}colNovaHeld`, {
                      amount: String(Sr.baf2ColOut),
                      cap: String(bp.OUT_CAP)
                    })
                  }), vr && (0, jK.jsx)(vC.j, {
                    className: "Baf2ColTake",
                    disabled: 0 === Sr.baf2ColOut,
                    onClick: () => {
                      kr.send(ik(Sr, "take"))
                    },
                    children: br(`${LS}colTake`)
                  })]
                })]
              }), vr && (0, jK.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": cr,
                className: cs()("Baf2ColHold", {
                  On: cr
                }),
                onClick: rr => {
                  rr.detail > 0 && rr.currentTarget.blur(), yr(!cr), kr.send(ik(Sr, "hold " + (cr ? 0 : 1)))
                },
                children: [(0, jK.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, jK.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, jK.jsx)("b", {
                    children: br(`${LS}colHold`)
                  }), (0, jK.jsx)("span", {
                    children: br(`${LS}colHoldNote`)
                  })]
                })]
              })]
            }), (0, jK.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, jK.jsx)(kS, {
                status: Sr,
                entry: Rr
              }), (0, jK.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Pk(Sr.baf2ColLasers, Sr.baf2ColSpots, Sr.baf2ColLive, xr.beamsOn, null !== (sr = Sr.baf2ColGaps) && void 0 !== sr ? sr : 0).map((rr => (0, jK.jsxs)("li", {
                  className: rr.tone,
                  children: [(0, jK.jsx)("b", {
                    children: KS(br, rr.title)
                  }), null !== rr.hint && (0, jK.jsx)("span", {
                    children: KS(br, rr.hint)
                  })]
                }, rr.dir)))
              }), (0, jK.jsx)(SS, {
                status: Sr
              })]
            })]
          })]
        })
      })
    }
    const BS = "buildAFactory2Game:",
      aS = 36e5,
      eS = 864e5;

    function ZS(rr, Lr, tr) {
      return Math.max(0, Math.ceil((rr + Lr - Math.max(tr, rr)) / 1e3))
    }

    function vS(rr) {
      return rr.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function wS(rr) {
      return "Homestead" === rr
    }

    function xS(rr) {
      return function(rr) {
        let Lr = 0;
        for (const tr of rr) {
          const rr = /^Island ([1-9]\d{0,5})$/.exec(tr);
          rr && (Lr = Math.max(Lr, Number(rr[1])))
        }
        return `Island ${Lr+1}`
      }(rr.map((rr => rr.baf2IslandName)))
    }

    function jS(rr, Lr) {
      return function(rr) {
        return `${BS}islandsBlocked${rr[0].toUpperCase()}${rr.slice(1)}`
      }("degraded" === rr && 0 === Lr ? "stuck" : rr)
    }

    function gS(rr) {
      return rr.filter((rr => {
        var Lr;
        return !rr.baf2IslandActive && void 0 === rr.baf2IslandUnreadable && void 0 === (null === (Lr = rr.baf2IslandCoop) || void 0 === Lr ? void 0 : Lr.baf2CoopState)
      })).length
    }

    function cS(rr) {
      return "coopMoving" === rr || "coopUnreachable" === rr
    }

    function lS(rr, Lr) {
      const tr = Lr > 0;
      return {
        change: null === rr && !tr,
        switch: (null === rr || "degraded" === rr || cS(rr)) && !tr,
        rename: "loading" !== rr && "degraded" !== rr && "stuck" !== rr
      }
    }

    function fS(rr, Lr) {
      return void 0 === rr || "corrupt" === rr && Lr
    }
    const uS = YC;

    function HS(rr, Lr, tr) {
      if (null !== rr && void 0 !== rr && rr.untilGone) {
        var pr;
        return !("dismiss" === rr.untilGone && void 0 === (null === (pr = Lr.baf2IslandCoop) || void 0 === pr ? void 0 : pr.baf2CoopState)) && tr - rr.atMs < 32500
      }
      return void 0 !== rr && tr - rr.atMs < uS && Lr.baf2IslandName === rr.from
    }
    const ES = YC;

    function YS(rr) {
      return "core" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.core : "islands" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.backToCore : void 0
    }

    function FS(rr) {
      return `\0${rr}\0`
    }

    function iS(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pr = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Kr of Object.keys(tr)) pr[Kr] = FS(Kr);
      let sr = Object.keys(pr).length > 0 ? rr(Lr, pr) : rr(Lr);
      for (const [Kr, Cr] of Object.entries(tr)) sr = sr.split(FS(Kr)).join(Cr);
      return sr
    }

    function nS(rr, Lr) {
      return rr ? Lr ? "enabled" : "disabled" : "hidden"
    }
    const DS = {
      removed: `${BS}islandsCoopRemoved`,
      deleted: `${BS}islandsCoopDeleted`,
      notReady: `${BS}islandsCoopNotReady`,
      gone: `${BS}islandsCoopGone`
    };

    function TS(rr) {
      var Lr;
      return "member" !== (null === (Lr = rr.baf2IslandCoop) || void 0 === Lr ? void 0 : Lr.baf2CoopRole) && "newer" !== rr.baf2IslandUnreadable
    }

    function JS(rr, Lr, tr, pr, sr, Kr) {
      const Cr = rr.baf2IslandActive,
        br = rr.baf2IslandUnreadable,
        kr = rr.baf2IslandCoop,
        Sr = function(rr, Lr, tr) {
          return {
            switch: rr.switch && void 0 === Lr,
            delete: rr.change && fS(Lr, tr)
          }
        }(Lr, br, pr),
        Rr = Cr && void 0 !== kr && void 0 === kr.baf2CoopState && "coopUnreachable" === Kr,
        Nr = {
          switch: nS((!Cr || Rr) && void 0 === br, Rr || Sr.switch),
          switchLabel: Rr ? "tryAgain" : "switch",
          rename: nS(!0, Lr.rename),
          delete: nS(!Cr, Sr.delete),
          deleteWaits: !Cr && fS(br, pr),
          people: nS(void 0 !== rr.baf2IslandInvitable || sr && Cr && void 0 === br && void 0 === kr, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        yr = !Cr && Sr.delete;
      if (void 0 === kr) return tr ? {
        ...Nr,
        delete: nS(!Cr, !1),
        deleteWaits: !1,
        note: yr ? {
          key: `${BS}islandsCoopKeepOwn`
        } : null
      } : Nr;
      const qr = kr.baf2CoopState,
        Br = kr.baf2CoopMembers.length > 1,
        ar = {
          ...Nr,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== qr && "member" === kr.baf2CoopRole) return {
        ...ar,
        dismiss: nS(!0, Lr.rename),
        note: {
          key: DS[qr],
          names: {
            owner: kr.baf2CoopOwner
          }
        }
      };
      if (void 0 !== qr) {
        let rr = {
          key: `${BS}islandsCoopOwnLost`
        };
        return yr && Br ? rr = {
          key: `${BS}islandsCoopDeleteMembers`
        } : yr && tr && (rr = {
          key: `${BS}islandsCoopKeepOwn`
        }), {
          ...ar,
          delete: nS(!Cr, Sr.delete && !Br && !tr),
          deleteWaits: Nr.deleteWaits && !Br && !tr,
          note: rr
        }
      }
      if ("member" === kr.baf2CoopRole) return {
        ...Nr,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: nS(!0, Cr ? Lr.switch : Lr.rename)
      };
      const er = kr.baf2CoopManageHere;
      let Zr = null;
      var vr;
      er || Cr ? yr && Br ? Zr = {
        key: `${BS}islandsCoopDeleteMembers`
      } : yr && tr && (Zr = {
        key: `${BS}islandsCoopKeepOwn`
      }) : Zr = {
        key: null !== (vr = kr.baf2CoopLeft) && void 0 !== vr && vr.length ? `${BS}islandsCoopManageThereClaim` : `${BS}islandsCoopManageThere`
      };
      return {
        ...Nr,
        rename: nS(!0, Lr.rename && er),
        delete: nS(!Cr, Sr.delete && !Br && !tr),
        deleteWaits: Nr.deleteWaits && !Br && !tr,
        people: "enabled",
        peopleLabel: "players",
        unshare: nS(er && Cr && !Br, Lr.change),
        remove: er,
        note: Zr
      }
    }

    function WS(rr) {
      var Lr;
      const tr = rr.baf2IslandCoop;
      if ("owner" !== (null === tr || void 0 === tr ? void 0 : tr.baf2CoopRole) || void 0 !== tr.baf2CoopState || null === (Lr = tr.baf2CoopLeft) || void 0 === Lr || !Lr.length) return null;
      const pr = rr.baf2IslandActive && tr.baf2CoopManageHere;
      return {
        left: tr.baf2CoopLeft,
        claim: pr,
        goThere: !pr && tr.baf2CoopManageHere
      }
    }

    function PS(rr) {
      return rr.baf2CoopMembers.length >= rr.baf2CoopMax
    }

    function oS(rr, Lr, tr) {
      return void 0 !== rr && Lr < rr.answer && tr - rr.atMs < uS
    }
    const OS = "buildAFactory2Game:";

    function AS(rr, Lr) {
      return {
        onKeyDown: tr => {
          tr.stopPropagation(), tr.nativeEvent.isComposing || 229 === tr.nativeEvent.keyCode || ("Enter" === tr.key ? (tr.preventDefault(), rr()) : "Escape" === tr.key && (tr.preventDefault(), Lr()))
        }
      }
    }

    function dS(rr) {
      return {
        onKeyDown: Lr => {
          "Escape" !== Lr.key || Lr.nativeEvent.isComposing || (Lr.preventDefault(), Lr.stopPropagation(), rr())
        }
      }
    }

    function IS(rr) {
      rr.currentTarget.select()
    }

    function XS(rr, Lr) {
      (0, pr.useEffect)((() => {
        var tr;
        rr && (null === (tr = Lr.current) || void 0 === tr || tr.scrollIntoView({
          block: "nearest"
        }))
      }), [rr, Lr])
    }

    function MS(rr) {
      const [Lr, tr] = (0, pr.useState)(null);
      return (0, pr.useEffect)((() => {
        const Lr = document.querySelector(".UiRequests"),
          pr = rr.current;
        if (!Lr || !pr || "undefined" === typeof ResizeObserver) return;
        const sr = () => {
          const rr = Lr.getBoundingClientRect(),
            sr = pr.getBoundingClientRect(),
            Kr = pr.parentElement,
            Cr = Kr && parseFloat(getComputedStyle(Kr).paddingTop) || 0,
            br = function(rr, Lr, tr, pr) {
              if (!rr || rr.height <= 0 || rr.right <= Lr.left || rr.left >= Lr.right) return null;
              const sr = Math.max(pr, rr.bottom + 8);
              return {
                marginTop: Math.round(sr - pr),
                maxHeight: Math.max(0, Math.floor(tr - sr - pr))
              }
            }(rr, sr, window.innerHeight, Cr);
          tr((rr => (null === rr || void 0 === rr ? void 0 : rr.marginTop) === (null === br || void 0 === br ? void 0 : br.marginTop) && (null === rr || void 0 === rr ? void 0 : rr.maxHeight) === (null === br || void 0 === br ? void 0 : br.maxHeight) ? rr : br))
        };
        sr();
        const Kr = new ResizeObserver(sr);
        return Kr.observe(Lr), window.addEventListener("resize", sr), () => {
          Kr.disconnect(), window.removeEventListener("resize", sr)
        }
      }), [rr]), Lr
    }

    function hS() {
      (0, pr.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function mS(rr) {
      (0, pr.useEffect)((() => {
        var Lr;
        null === (Lr = rr.current) || void 0 === Lr || Lr.focus()
      }), [rr])
    }

    function GS(rr) {
      const [Lr, tr] = (0, pr.useState)(Date.now);
      return (0, pr.useEffect)((() => {
        const Lr = window.setInterval((() => {
          tr(Date.now())
        }), rr);
        return () => {
          window.clearInterval(Lr)
        }
      }), [rr]), Lr
    }

    function QS(rr) {
      let {
        tier: Lr,
        t: tr
      } = rr;
      const {
        kind: pr,
        short: sr
      } = er(Lr), Kr = qr(Lr, Br), Cr = tr(`${OS}${Kr.key}`, {
        ...Kr.params,
        name: tr(`${OS}${Zr(Lr).nameKey}`)
      });
      return (0, jK.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, jK.jsx)("span", {
          className: cs()("Baf2IslandTierPip", {
            Stage: "tier" !== pr
          }),
          "aria-hidden": "true",
          children: sr
        }), Cr]
      })
    }

    function VS(rr) {
      let {
        note: Lr,
        className: tr,
        t: pr
      } = rr;
      return (0, jK.jsx)("p", {
        className: cs()("Baf2IslandNote", tr),
        children: iS(pr, Lr.key, Lr.names, Lr.params)
      })
    }
    const zS = "buildAFactory2Game:";

    function US(rr) {
      let {
        message: Lr,
        arrivedAtMs: tr,
        close: sr,
        leave: Kr
      } = rr;
      const Cr = WC(),
        {
          t: br
        } = (0, Hs.z)(),
        kr = GS(1e3),
        Sr = (0, pr.useRef)(null);
      hS(), (0, pr.useEffect)((() => {
        var rr;
        null === (rr = Sr.current) || void 0 === rr || rr.focus()
      }), []);
      const Rr = ZS(tr, Lr.baf2TransferInMs, kr),
        Nr = tr + Lr.baf2TransferInMs - 1e3,
        [yr, qr] = (0, pr.useState)(null);
      (0, pr.useEffect)((() => {
        const rr = window.setTimeout((() => {
          qr(Nr)
        }), Math.max(0, Nr - Date.now()));
        return () => {
          window.clearTimeout(rr)
        }
      }), [Nr]);
      const Br = yr === Nr || kr >= Nr,
        ar = Lr.baf2TransferIsland,
        er = Lr.baf2TransferOwner;
      return (0, jK.jsx)(ZC.d, {
        close: sr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jK.jsxs)("section", {
          ref: Sr,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              children: [(0, jK.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === er ? iS(br, `${zS}islandsTransferOwn`, {
                  island: ar
                }) : iS(br, `${zS}islandsTransfer`, {
                  island: ar,
                  owner: er
                })
              }), (0, jK.jsx)("p", {
                children: Br ? br(`${zS}islandsTransferNow`) : br(`${zS}islandsTransferIn`, {
                  time: wK(br, Rr)
                })
              })]
            }), (0, jK.jsx)(vC.i, {
              ariaLabel: br(`${zS}islandsClose`),
              onClick: sr
            })]
          }), !Br && (0, jK.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, jK.jsx)("p", {
              className: "Baf2TransferNote",
              children: br(`${zS}islandsTransferNote`)
            }), (0, jK.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, jK.jsx)(vC.d, {
                onClick: () => {
                  Cr.send("baf2coopstay"), Kr()
                },
                children: br(`${zS}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var rR = tr(1669),
      LR = tr(1249),
      tR = tr.n(LR);
    const pR = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const sR = "buildAFactory2Game:",
      KR = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function CR(rr, Lr, tr) {
      return void 0 === Lr ? tr : "string" === typeof Lr ? Lr : Array.isArray(Lr) ? Lr.map((Lr => "string" === typeof Lr ? Lr : "translationKey" in Lr ? rr(Lr.translationKey) : "")).join("") : rr(Lr.translationKey)
    }

    function bR(rr) {
      const Lr = {};
      for (const [tr, pr] of Object.entries(null !== rr && void 0 !== rr ? rr : {})) Lr[tr] = pr < 0 ? vK(pr) : pr.toLocaleString("en-US");
      return Lr
    }

    function kR(rr, Lr) {
      const tr = Lr ? "touch" : "mouse";
      return {
        use: rr(`${sR}lookUse_${tr}`),
        Use: rr(`${sR}lookUseStart_${tr}`)
      }
    }
    const SR = (0, pr.memo)((function(rr) {
      let {
        item: Lr
      } = rr;
      return (0, jK.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, jK.jsx)(Ys.b, {
          itemName: Lr,
          amount: 0
        })
      })
    }));

    function RR(rr) {
      let {
        label: Lr,
        percent: tr,
        progress: pr
      } = rr;
      return (0, jK.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, jK.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Lr}: ${pr}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": tr,
          children: (0, jK.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${tr}%`
            }
          })
        }), (0, jK.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: pr
        })]
      })
    }

    function NR(rr) {
      let {
        chips: Lr
      } = rr;
      return (0, jK.jsx)("span", {
        className: "Baf2QuestChips",
        children: Lr.map((rr => {
          let [Lr, tr, pr] = rr;
          const sr = tr >= pr;
          return (0, jK.jsxs)("span", {
            className: cs()("Baf2QuestChip", {
              Met: sr
            }),
            children: [(0, jK.jsx)(SR, {
              item: Lr
            }), (0, jK.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: sr ? `\u2713${pr}` : `${tr}/${pr}`
            })]
          }, Lr)
        }))
      })
    }

    function yR(rr, Lr) {
      const {
        key: tr,
        params: pr
      } = qr(Lr, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return rr(`${sR}${tr}`, {
        ...pr,
        name: rr(`${sR}${Zr(Lr).nameKey}`)
      })
    }

    function qR(rr) {
      let {
        core: Lr,
        t: tr
      } = rr;
      const [pr, sr] = Lr, Kr = sr > 0 ? Math.floor(100 * pr / sr) : 100;
      return (0, jK.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": tr(`${sR}questCoreLabel`, {
          have: String(pr),
          need: String(sr)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Kr,
        children: [(0, jK.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: tr(`${sR}questCore`, {
            percent: String(Kr)
          })
        }), (0, jK.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, jK.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Kr}%`
            }
          })
        })]
      })
    }

    function BR(rr) {
      let {
        rows: Lr,
        t: tr
      } = rr;
      const pr = Lr.filter((rr => rr.done)).length;
      return (0, jK.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": tr(`${sR}questStepsProgress`, {
          done: String(pr),
          total: String(Lr.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Lr.length,
        "aria-valuenow": pr,
        children: Lr.map((rr => (0, jK.jsx)("span", {
          className: cs()("Baf2QuestSegment", {
            Done: rr.done,
            Current: rr.current
          })
        }, rr.id)))
      })
    }
    const aR = (0, pr.memo)(ZR, eR);

    function eR(rr, Lr) {
      const tr = tr => rr.view.itemNames[tr] === Lr.view.itemNames[tr];
      return rr.t === Lr.t && rr.extra === Lr.extra && (null === rr.row.item || tr(rr.row.item)) && rr.row.madeFor.every(tr) && rr.row.also.every(tr) && tR()(rr.row, Lr.row)
    }

    function ZR(rr) {
      let {
        row: Lr,
        view: tr,
        t: pr,
        extra: sr
      } = rr;
      const {
        isTouchScreen: Kr
      } = (0, ws.q)(["isTouchScreen"]), Cr = Lr.item ? function(rr, Lr, tr) {
        return 1 !== tr && pR.has(rr) ? us(Lr) : null
      }(Lr.key, Lr.item, Lr.total) : null, br = Cr ? pr(Cr) : Lr.item ? CR(pr, tr.itemNames[Lr.item], Lr.item) : "", kr = Lr.also.map((rr => CR(pr, tr.itemNames[rr], rr))), Sr = kr.join(", "), Rr = function(rr, Lr) {
        var tr;
        return Lr.length < 2 ? null !== (tr = Lr[0]) && void 0 !== tr ? tr : "" : rr(`${sR}listAnd`, {
          rest: Lr.slice(0, -1).join(rr(`${sR}listComma`)),
          last: Lr[Lr.length - 1]
        })
      }(pr, [br, ...kr]), Nr = pr(`${sR}${Lr.key}`, {
        ...kR(pr, Kr),
        ...bR(Lr.params),
        item: br,
        also: Sr,
        itemList: Rr,
        total: String(Lr.total)
      }), [yr, ...qr] = Nr.split("\n"), Br = Lr.total > 1 && !Lr.done && !Lr.away;
      return (0, jK.jsxs)("li", {
        className: cs()("Baf2QuestStep", {
          Done: Lr.done,
          Current: Lr.current,
          JustFinished: Lr.justFinished,
          Away: Lr.away
        }),
        children: [!Lr.done && null !== Lr.item && (0, jK.jsx)(SR, {
          item: Lr.item
        }), (Lr.done || null === Lr.item) && (0, jK.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Lr.done ? "\u2713" : "\u25cb"
        }), (0, jK.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jK.jsx)("strong", {
            children: yr
          }), qr.length > 0 && (0, jK.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: qr.join(" ")
          }), !Lr.done && Lr.madeFor.length > 0 && (0, jK.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: pr("buildAFactory2Game:questRowFor", {
              items: Lr.madeFor.map((rr => CR(pr, tr.itemNames[rr], rr))).join(" \u2192 ")
            })
          }), Br && (0, jK.jsx)(RR, {
            label: yr,
            percent: Math.round(100 * Lr.amount / Lr.total),
            progress: `${Lr.amount.toLocaleString("en-US")}/${Lr.total.toLocaleString("en-US")}`
          }), !Lr.done && !Lr.away && Lr.chips && Lr.chips.length > 0 && (0, jK.jsx)(NR, {
            chips: Lr.chips
          }), sr]
        })]
      })
    }
    const vR = "buildAFactory2Game:",
      wR = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      xR = {
        on: `${vR}tutorialButtonOn`,
        hud: `${vR}tutorialButtonHud`,
        off: `${vR}tutorialButtonOff`
      },
      jR = {
        on: `${vR}tutorialPickedOn`,
        hud: `${vR}tutorialPickedHud`,
        off: `${vR}tutorialPickedOff`
      };
    class gR {
      constructor(rr, Lr, tr) {
        this.commands = rr, this.quests = Lr, this.toasts = tr
      }
      next() {
        const rr = function(rr) {
            return ir[(ir.indexOf(rr) + 1) % ir.length]
          }(this.quests.get().tutorial),
          Lr = this.quests.setTutorial(rr);
        this.commands.send(`baf2tutorial ${rr} ${Lr}`), this.toasts.show({
          baf2ToastText: [(0, Dr.ze)({
            translationKey: jR[rr]
          }, Dr.P.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function cR(rr, Lr) {
      let [tr, pr] = Lr;
      return rr(`${sR}${tr}`, bR(pr))
    }

    function lR(rr) {
      let [Lr, tr] = rr;
      return Lr + JSON.stringify(tr)
    }

    function fR(rr) {
      let {
        goal: Lr,
        t: tr
      } = rr;
      return Lr ? (0, jK.jsx)("span", {
        className: "Baf2BookGoal",
        children: tr(`${sR}${Lr}`)
      }) : null
    }

    function uR(rr) {
      let {
        view: Lr,
        t: tr
      } = rr;
      if (!Lr.name) return null;
      const pr = Xs(Lr.rows);
      return (0, jK.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, jK.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: tr(`${sR}currentQuest`)
        }), (0, jK.jsx)("strong", {
          className: "Baf2BookTitle",
          children: cR(tr, Lr.name)
        }), (0, jK.jsx)(fR, {
          goal: Lr.goal,
          t: tr
        }), pr.length > 1 && (0, jK.jsx)(BR, {
          rows: pr,
          t: tr
        }), (0, jK.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Lr.rows.map((rr => (0, jK.jsx)(aR, {
            row: rr,
            view: Lr,
            t: tr
          }, rr.id)))
        }), Lr.reward && (0, jK.jsxs)("span", {
          className: "Baf2BookReward",
          children: [tr(`${sR}questReward`), (0, jK.jsx)(SR, {
            item: Lr.reward
          }), CR(tr, Lr.itemNames[Lr.reward], Lr.reward)]
        })]
      })
    }

    function HR(rr) {
      let {
        quest: Lr,
        upcoming: tr,
        t: pr
      } = rr;
      return (0, jK.jsxs)("li", {
        className: cs()("Baf2BookQuest", {
          Done: Lr[3],
          Upcoming: tr
        }),
        children: [(0, jK.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Lr[3] ? "\u2713" : "\u25cb"
        }), (0, jK.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, jK.jsx)("strong", {
            className: "Baf2BookTitle",
            children: cR(pr, Lr)
          }), (0, jK.jsx)(fR, {
            goal: Lr[2],
            t: pr
          })]
        })]
      })
    }

    function ER(rr) {
      let {
        done: Lr,
        total: tr,
        t: pr
      } = rr;
      const sr = tr > 0 ? Math.round(100 * Lr / tr) : 0,
        Kr = pr(`${sR}questBookChapterProgress`, {
          done: String(Lr),
          total: String(tr)
        });
      return (0, jK.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, jK.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Kr,
          "aria-valuemin": 0,
          "aria-valuemax": tr,
          "aria-valuenow": Lr,
          children: (0, jK.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${sr}%`
            }
          })
        }), (0, jK.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Kr
        })]
      })
    }

    function YR(rr) {
      let {
        view: Lr,
        tier: tr,
        quests: pr,
        t: sr
      } = rr;
      const Kr = tr === Lr.tier,
        Cr = (null !== pr && void 0 !== pr ? pr : []).filter((rr => !rr[4])),
        br = (null !== pr && void 0 !== pr ? pr : []).filter((rr => rr[4])),
        kr = Cr.filter((rr => rr[3])).length,
        Sr = Kr && Lr.name ? lR(Lr.name) : null,
        Rr = Cr.findIndex((rr => !rr[3] && lR(rr) === Sr));
      return (0, jK.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, jK.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, jK.jsx)("h3", {
            children: yR(sr, tr)
          }), Cr.length > 0 && (0, jK.jsx)(ER, {
            done: kr,
            total: Cr.length,
            t: sr
          }), Kr && Lr.core && (0, jK.jsx)(qR, {
            core: Lr.core,
            t: sr
          })]
        }), (0, jK.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === pr && Kr && (0, jK.jsx)(uR, {
            view: Lr,
            t: sr
          }), Cr.map(((rr, tr) => tr === Rr ? (0, jK.jsx)(uR, {
            view: Lr,
            t: sr
          }, lR(rr)) : (0, jK.jsx)(HR, {
            quest: rr,
            upcoming: !rr[3],
            t: sr
          }, lR(rr))))]
        }), Kr && Lr.side && (0, jK.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, jK.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: sr(`${sR}questSide`)
          }), (0, jK.jsx)("strong", {
            className: "Baf2BookTitle",
            children: cR(sr, Lr.side.name)
          }), (0, jK.jsx)(fR, {
            goal: Lr.side.goal,
            t: sr
          }), (0, jK.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, jK.jsx)(aR, {
              row: Lr.side.row,
              view: Lr,
              t: sr
            })
          })]
        }), br.length > 0 && (0, jK.jsxs)(jK.Fragment, {
          children: [(0, jK.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: sr(`${sR}questBookSidesDone`)
          }), (0, jK.jsx)("ol", {
            className: "Baf2BookQuests",
            children: br.map((rr => (0, jK.jsx)(HR, {
              quest: rr,
              upcoming: !1,
              t: sr
            }, lR(rr))))
          })]
        })]
      })
    }

    function FR(rr) {
      var Lr, tr, Kr;
      let {
        store: Cr,
        tutorial: br,
        close: kr
      } = rr;
      const {
        t: Sr
      } = (0, Hs.z)(), Nr = (0, rR.g)(Ws, Cr.get()), yr = null !== (Lr = Nr.tier) && void 0 !== Lr ? Lr : 1, [qr, Br] = (0, pr.useState)(null), Zr = (null === qr || void 0 === qr ? void 0 : qr.at) === yr ? qr.tier : yr, vr = (0, pr.useRef)(null), wr = null !== Nr.chapters;
      (0, pr.useEffect)((() => {
        var rr;
        vr.current && (vr.current.scrollTop = 0);
        const Lr = null === (rr = vr.current) || void 0 === rr ? void 0 : rr.querySelector(".Baf2BookQuest.Current");
        if (vr.current && Lr) {
          const rr = Lr.getBoundingClientRect().bottom - vr.current.getBoundingClientRect().bottom;
          rr > 0 && (vr.current.scrollTop += Math.min(rr, Lr.getBoundingClientRect().top - vr.current.getBoundingClientRect().top))
        }
      }), [Zr, wr]);
      const xr = null === (tr = Nr.chapters) || void 0 === tr ? void 0 : tr.find((rr => {
        let [Lr] = rr;
        return Lr === Zr
      }));
      return (0, jK.jsx)(ZC.d, {
        close: kr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jK.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: KR,
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Sr(`${sR}questBookTitle`)
            }), (0, jK.jsx)(vC.j, {
              className: "Baf2BookTutorialButton",
              disabled: !Nr.tutorialKnown,
              ariaLabel: Sr(xR[Nr.tutorial]),
              title: Sr(xR[Nr.tutorial]),
              onClick: () => {
                br.next()
              },
              children: (0, jK.jsx)(Es.d, {
                name: wR[Nr.tutorial]
              })
            }), (0, jK.jsx)(vC.i, {
              onClick: kr
            })]
          }), (0, jK.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Sr(`${sR}questBookChapters`),
            "data-pad-initial-area": !0,
            children: sr.slice(0, Rr()).map(((rr, Lr) => {
              const tr = Lr + 1,
                {
                  kind: pr,
                  short: sr
                } = er(tr),
                Kr = ar(tr, yr),
                Cr = Kr ? Sr(`${sR}coreAtomicHidden`) : yR(Sr, tr);
              return (0, jK.jsx)("li", {
                children: (0, jK.jsx)("button", {
                  type: "button",
                  className: cs()({
                    Stage: "tier" !== pr,
                    Atomic: "atomic" === pr,
                    Current: tr === yr,
                    Selected: tr === Zr
                  }),
                  disabled: tr > yr,
                  "aria-pressed": tr === Zr,
                  "aria-label": Cr,
                  title: Kr ? void 0 : Cr,
                  onClick: () => {
                    Br({
                      tier: tr,
                      at: yr
                    })
                  },
                  children: Kr ? "?" : sr
                })
              }, rr.nameKey)
            }))
          }), (0, jK.jsxs)("div", {
            ref: vr,
            className: "Baf2BookBody",
            children: [ds(Nr) && Zr === yr && (0, jK.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Sr(`${sR}questBookAllDone`)
            }), (0, jK.jsx)(YR, {
              view: Nr,
              tier: Zr,
              quests: null !== (Kr = null === xr || void 0 === xr ? void 0 : xr[1]) && void 0 !== Kr ? Kr : null,
              t: Sr
            })]
          })]
        })
      })
    }
    const iR = "buildAFactory2Game:";

    function nR(rr) {
      let {
        tiers: Lr,
        from: tr,
        tier: pr,
        shown: sr,
        iq: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Hs.z)(), br = Lr.map(((rr, Lr) => {
        const br = tr + Lr,
          {
            kind: kr,
            short: Sr
          } = er(br),
          Rr = ar(br, pr);
        return (0, jK.jsx)("li", {
          children: (0, jK.jsx)("button", {
            type: "button",
            className: cs()({
              Stage: "tier" !== kr,
              Silhouette: Rr,
              Reached: br <= pr,
              Current: br === pr,
              Next: br === pr + 1,
              Selected: br === sr
            }),
            disabled: Rr,
            "aria-pressed": br === sr,
            "aria-label": Rr ? Cr(`${iR}coreAtomicHidden`) : void 0,
            title: Rr ? void 0 : Cr(`${iR}${rr.nameKey}`),
            onClick: () => {
              Kr(br)
            },
            children: Rr ? "?" : Sr
          })
        }, rr.nameKey)
      }));
      return (0, jK.jsx)(jK.Fragment, {
        children: br
      })
    }

    function DR(rr) {
      let {
        id: Lr,
        label: tr,
        tiers: pr,
        from: sr,
        ...Kr
      } = rr;
      return (0, jK.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, jK.jsx)("span", {
          id: Lr,
          className: "Baf2CoreLadderLabel",
          children: tr
        }), (0, jK.jsx)("ol", {
          "aria-labelledby": Lr,
          children: (0, jK.jsx)(nR, {
            ...Kr,
            tiers: pr,
            from: sr
          })
        })]
      })
    }

    function TR(rr) {
      const {
        t: Lr
      } = (0, Hs.z)(), tr = sr.findIndex((rr => void 0 !== rr.stage)), pr = sr.findIndex((rr => void 0 !== rr.reactorTier)), Kr = tr < 0 ? sr : sr.slice(0, tr), Cr = tr < 0 ? [] : sr.slice(tr, pr < 0 ? void 0 : pr), kr = pr < 0 || !br() ? [] : sr.slice(pr);
      return (0, jK.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, jK.jsx)(DR, {
          ...rr,
          id: "baf2CoreTiersLabel",
          label: Lr(`${iR}coreTiersLabel`),
          tiers: Kr,
          from: 1
        }), Cr.length > 0 && (0, jK.jsx)(DR, {
          ...rr,
          id: "baf2CoreStagesLabel",
          label: Lr(`${iR}coreStagesLabel`),
          tiers: Cr,
          from: tr + 1
        }), kr.length > 0 && (0, jK.jsx)(DR, {
          ...rr,
          id: "baf2CoreAtomicLabel",
          label: Lr(`${iR}coreAtomicLabel`),
          tiers: kr,
          from: pr + 1
        })]
      })
    }
    const JR = "buildAFactory2Game:";

    function WR(rr) {
      let {
        item: Lr,
        itemNames: tr,
        children: pr
      } = rr;
      return (0, jK.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jK.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jK.jsx)(Ys.b, {
            itemName: Lr,
            amount: 0
          })
        }), (0, jK.jsx)(Fs.c, {
          text: tr[Lr]
        }), pr]
      })
    }

    function PR(rr) {
      const Lr = new Map;
      for (const {
          block: pr
        }
        of rr.newDeposits) {
        var tr;
        Lr.set(pr, (null !== (tr = Lr.get(pr)) && void 0 !== tr ? tr : 0) + 1)
      }
      return [...Lr]
    }

    function oR(rr) {
      let {
        value: Lr,
        label: tr,
        more: pr
      } = rr;
      return (0, jK.jsxs)("li", {
        children: [(0, jK.jsx)("strong", {
          children: Lr
        }), (0, jK.jsx)("span", {
          children: tr
        }), pr > 0 && (0, jK.jsxs)("em", {
          children: ["+", pr]
        })]
      })
    }

    function OR(rr) {
      let {
        items: Lr,
        itemNames: tr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), [Kr, Cr] = (0, pr.useState)(null), br = null !== Kr && Lr.includes(Kr) ? Kr : null;
      return (0, jK.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, jK.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: sr(`${JR}coreRewardUnlocks`)
        }), (0, jK.jsx)("ul", {
          children: Lr.map((rr => (0, jK.jsx)("li", {
            children: (0, jK.jsx)("button", {
              type: "button",
              className: cs()("Baf2PanelIcon", {
                Picked: rr === br
              }),
              title: (0, tK.g)(sr, rr),
              "aria-label": (0, tK.g)(sr, rr),
              "aria-pressed": rr === br,
              onClick: () => {
                Cr(rr === br ? null : rr)
              },
              children: (0, jK.jsx)(Ys.b, {
                itemName: rr,
                amount: 0
              })
            })
          }, rr)))
        }), (0, jK.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== br && (0, jK.jsxs)(jK.Fragment, {
            children: [(0, jK.jsx)(Fs.c, {
              text: tr[br]
            }), " \xb7 ", (0, jK.jsx)(Fs.c, {
              text: tr[Yr(br)]
            })]
          }), null === br && sr(`${JR}coreRecipeTap`)]
        })]
      })
    }

    function AR(rr) {
      var Lr, tr;
      let {
        def: pr,
        tier: sr,
        itemNames: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Hs.z)(), br = sr > 1 ? Zr(sr - 1) : void 0, kr = Math.round(2 * pr.islandRadius), Sr = br ? Math.round(2 * br.islandRadius) : kr, Rr = sr >= 3 ? gp(sr) : null;
      return (0, jK.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, jK.jsxs)("ul", {
          className: cs()("Baf2CoreStats", {
            Four: null !== Rr
          }),
          children: [(0, jK.jsx)(oR, {
            value: `${kr}\xd7${kr}`,
            label: Cr(`${JR}coreStatIsland`),
            more: kr - Sr
          }), (0, jK.jsx)(oR, {
            value: String(pr.machineAllowance),
            label: Cr(`${JR}coreStatMachines`),
            more: pr.machineAllowance - (null !== (Lr = null === br || void 0 === br ? void 0 : br.machineAllowance) && void 0 !== Lr ? Lr : pr.machineAllowance)
          }), (0, jK.jsx)(oR, {
            value: String(pr.beltAllowance),
            label: Cr(`${JR}coreStatBelts`),
            more: pr.beltAllowance - (null !== (tr = null === br || void 0 === br ? void 0 : br.beltAllowance) && void 0 !== tr ? tr : pr.beltAllowance)
          }), null !== Rr && (0, jK.jsx)(oR, {
            value: String(Rr),
            label: Cr(`${JR}coreStatStorage`),
            more: Rr - (br ? gp(sr - 1) : Rr)
          })]
        }), pr.reward && (0, jK.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jK.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Cr(`${JR}coreRewardItem`)
          }), (0, jK.jsx)(WR, {
            item: pr.reward,
            itemNames: Kr
          })]
        }), pr.newDeposits.length > 0 && (0, jK.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jK.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Cr(pr.newDeposits.length > 1 ? `${JR}coreRewardDeposits` : `${JR}coreRewardDeposit`)
          }), PR(pr).map((rr => {
            let [Lr, tr] = rr;
            return (0, jK.jsx)(WR, {
              item: Lr,
              itemNames: Kr,
              children: tr > 1 && ` \xd7${tr}`
            }, Lr)
          }))]
        }), pr.unlocks.length > 0 && (0, jK.jsx)(OR, {
          items: pr.unlocks,
          itemNames: Kr
        }), (0, jK.jsx)(dR, {
          tier: sr
        })]
      })
    }

    function dR(rr) {
      let {
        tier: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)(), pr = as[Lr];
      if (!pr) return null;
      const sr = Bs(Lr, 0, 0).barrierMax !== Bs(Lr - 1, 0, 0).barrierMax;
      return (0, jK.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jK.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jK.jsx)(Ys.b, {
            itemName: sr ? ks.Chestplate : bs,
            amount: 0
          })
        }), tr(`${JR}gearPerkLine`, {
          perk: tr(`${JR}${pr}`)
        })]
      })
    }

    function IR(rr, Lr) {
      return null === rr ? Lr : rr.value
    }

    function XR(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === rr || tr - rr.atMs >= pr ? null : sr(rr.value, Lr) ? rr.armed ? null : rr : rr.armed ? rr : {
        ...rr,
        armed: !0
      }
    }

    function MR(rr, Lr) {
      const tr = Lr.filter((Lr => {
        var tr;
        return !1 !== (null === (tr = rr.get(Lr)) || void 0 === tr ? void 0 : tr.value)
      }));
      for (const [pr, sr] of rr) sr.value && !Lr.includes(pr) && tr.push(pr);
      return tr
    }

    function hR(rr, Lr, tr, sr) {
      const [Kr, Cr] = (0, pr.useState)((() => new Map)), br = () => {
        Cr((Lr => function(rr, Lr, tr, pr) {
          var sr;
          let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            Cr = null;
          for (const [br, kr] of rr) {
            const sr = XR(kr, Lr(br), tr, pr, Kr);
            sr !== kr && (Cr ??= new Map(rr), null === sr ? Cr.delete(br) : Cr.set(br, sr))
          }
          return null !== (sr = Cr) && void 0 !== sr ? sr : rr
        }(Lr, rr, Date.now(), tr, sr)))
      };
      (0, pr.useEffect)((() => {
        br()
      }), [Lr, tr]), (0, pr.useEffect)((() => {
        if (0 === Kr.size) return;
        const rr = Math.min(...[...Kr.values()].map((rr => rr.atMs))),
          Lr = setTimeout(br, Math.max(0, rr + tr - Date.now()) + 1);
        return () => {
          clearTimeout(Lr)
        }
      }), [Kr, Lr, tr]);
      return [Kr, (Lr, tr) => {
        Cr((pr => {
          const Kr = new Map(pr);
          return Kr.set(Lr, function(rr, Lr, tr) {
            return {
              value: rr,
              atMs: tr,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(rr, Lr)
            }
          }(tr, rr(Lr), Date.now(), sr)), Kr
        }))
      }]
    }
    const mR = "buildAFactory2Game:";

    function GR(rr) {
      let {
        message: Lr,
        itemNames: tr
      } = rr;
      const sr = WC(),
        {
          t: Kr
        } = (0, Hs.z)(),
        [Cr, br] = (0, pr.useState)(!1),
        [kr, Sr] = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YC;
          const [tr, pr] = hR((Lr => rr.includes(Lr)), rr, Lr, Object.is);
          return [MR(tr, rr), pr]
        }(Lr.baf2CoreBankPaused),
        Rr = new Set(kr),
        Nr = [...Lr.baf2CoreBanked];
      for (const pr of Rr) Nr.some((rr => {
        let [Lr] = rr;
        return Lr === pr
      })) || Nr.push([pr, 0]);
      return 0 === Nr.length ? null : (0, jK.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, jK.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Cr,
          onClick: () => {
            br(!Cr)
          },
          children: [(0, jK.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Kr(`${mR}coreBankedLater`)
          }), (0, jK.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Nr.map((rr => {
              let [Lr, tr] = rr;
              const pr = Rr.has(Lr);
              return (0, jK.jsxs)("span", {
                className: cs()({
                  Paused: pr
                }),
                title: pr ? Kr(`${mR}coreBankPausedTag`) : void 0,
                children: [(0, jK.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, jK.jsx)(Ys.b, {
                    itemName: Lr,
                    amount: 0
                  })
                }), tr, pr && (0, jK.jsx)(Es.d, {
                  name: "pause"
                })]
              }, Lr)
            }))
          }), (0, jK.jsx)(Es.d, {
            name: Cr ? "angle-up" : "angle-down"
          })]
        }), Cr && (0, jK.jsxs)(jK.Fragment, {
          children: [(0, jK.jsx)("ul", {
            children: Nr.map((rr => {
              let [Lr, pr] = rr;
              const Cr = Rr.has(Lr);
              return (0, jK.jsxs)("li", {
                children: [(0, jK.jsxs)(WR, {
                  item: Lr,
                  itemNames: tr,
                  children: [(0, jK.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: pr
                  }), Cr && (0, jK.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Kr(`${mR}coreBankPausedTag`)
                  })]
                }), (0, jK.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, jK.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === pr,
                    onClick: () => {
                      sr.send(`baf2corewithdraw ${pr} ${Lr}`)
                    },
                    children: Kr(`${mR}coreTake`)
                  }), (0, jK.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      sr.send(`${xr} ${Lr}`), Sr(Lr, !Cr)
                    },
                    children: Kr(Cr ? `${mR}coreBankResume` : `${mR}coreBankStop`)
                  })]
                })]
              }, Lr)
            }))
          }), (0, jK.jsx)("p", {
            className: "Baf2CoreHint",
            children: Kr(`${mR}coreBankNote`)
          })]
        })]
      })
    }
    const QR = "buildAFactory2Game:";

    function VR(rr) {
      const Lr = Math.max(0, Math.floor(rr));
      return `${Math.floor(Lr/60)}:${String(Lr%60).padStart(2,"0")}`
    }

    function zR(rr) {
      let {
        item: Lr
      } = rr;
      return (0, jK.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, jK.jsx)(Ys.b, {
          itemName: Lr,
          amount: 0
        })
      })
    }

    function UR() {
      return (0, jK.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, jK.jsx)(Es.d, {
          name: "bolt"
        })
      })
    }

    function rN(rr) {
      let {
        charge: Lr,
        hint: tr,
        itemNames: pr
      } = rr;
      const sr = WC(),
        {
          t: Kr
        } = (0, Hs.z)(),
        [Cr, br, kr, Sr, Rr, Nr, yr] = Lr,
        [qr, Br] = function(rr) {
          var Lr;
          let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YC,
            pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [sr, Kr] = hR((() => rr), rr, tr, pr);
          return [IR(null !== (Lr = sr.get("")) && void 0 !== Lr ? Lr : null, rr), rr => {
            Kr("", rr)
          }]
        }(yr),
        ar = qr === yr ? Nr : !qr,
        er = Sr >= Rr,
        Zr = Cr.find((rr => {
          let [, Lr, tr] = rr;
          return tr < .9 * Lr
        }));
      let vr = `${QR}coreChargeWaiting`,
        wr = {};
      return er ? vr = `${QR}coreChargeDone` : qr ? vr = `${QR}coreChargeStopped` : ar && tr ? (vr = `${QR}${tr[0]}`, wr = {
        item: (0, tK.g)(Kr, tr[1])
      }) : ar && Zr ? (vr = `${QR}coreChargeShort`, wr = {
        item: (0, tK.g)(Kr, Zr[0])
      }) : ar && br > 0 && !kr ? vr = `${QR}coreChargePower` : ar && (vr = `${QR}coreChargeRunning`), (0, jK.jsxs)("div", {
        className: cs()("Baf2CoreCharge", {
          Waiting: !ar && !er,
          Done: er
        }),
        children: [(0, jK.jsxs)("h4", {
          children: [Kr(`${QR}coreChargeTitle`), (0, jK.jsx)("span", {
            children: Kr(`${QR}coreChargeProgress`, {
              done: VR(Sr),
              need: VR(Rr)
            })
          })]
        }), (0, jK.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, jK.jsx)("div", {
            style: {
              width: 100 * Math.min(Sr, Rr) / Rr + "%"
            }
          })
        }), (0, jK.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Cr.map((rr => {
            var Lr;
            let [tr, sr, Cr] = rr;
            const br = Cr >= .9 * sr;
            return (0, jK.jsxs)("li", {
              className: cs()({
                Done: br,
                Short: ar && !br
              }),
              children: [(0, jK.jsx)(zR, {
                item: tr
              }), (0, jK.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, jK.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jK.jsx)(Fs.c, {
                    text: null !== (Lr = pr[tr]) && void 0 !== Lr ? Lr : tr
                  }), (0, jK.jsx)("span", {
                    children: Kr(`${QR}coreChargeItem`, {
                      now: String(Cr),
                      need: String(sr)
                    })
                  })]
                }), (0, jK.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, jK.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Cr/sr)}%`
                    }
                  })
                })]
              })]
            }, tr)
          })), br > 0 && (0, jK.jsxs)("li", {
            className: cs()("Baf2CoreChargePower", {
              Short: ar && !kr
            }),
            children: [(0, jK.jsx)(UR, {}), (0, jK.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jK.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jK.jsx)("span", {
                  children: Kr(`${QR}coreChargePowerRow`, {
                    power: Vr(br)
                  })
                })
              })
            })]
          })]
        }), (0, jK.jsx)("p", {
          className: "Baf2CoreHint",
          children: Kr(vr, wr)
        }), !er && (ar || qr) && (0, jK.jsx)("button", {
          type: "button",
          className: cs()("Baf2CoreChargeToggle", {
            Stopped: qr
          }),
          onClick: () => {
            sr.send(gr), Br(!qr)
          },
          children: Kr(qr ? `${QR}coreChargeRestart` : `${QR}coreChargeStop`)
        })]
      })
    }

    function LN(rr) {
      let {
        charge: Lr,
        reached: tr,
        itemNames: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)();
      return (0, jK.jsxs)("div", {
        className: cs()("Baf2CoreCharge", {
          Done: tr
        }),
        children: [(0, jK.jsxs)("h4", {
          children: [sr(`${QR}coreChargeTitle`), (0, jK.jsx)("span", {
            children: sr(`${QR}coreChargeSpecTime`, {
              time: VR(Lr.seconds)
            })
          })]
        }), (0, jK.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Lr.items.map((rr => {
            var Lr;
            let {
              item: Kr,
              amount: Cr
            } = rr;
            return (0, jK.jsxs)("li", {
              className: cs()({
                Done: tr
              }),
              children: [(0, jK.jsx)(zR, {
                item: Kr
              }), (0, jK.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, jK.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jK.jsx)(Fs.c, {
                    text: null !== (Lr = pr[Kr]) && void 0 !== Lr ? Lr : Kr
                  }), (0, jK.jsx)("span", {
                    children: sr(`${QR}coreChargeSpecItem`, {
                      need: String(Cr)
                    })
                  })]
                })
              })]
            }, Kr)
          })), Lr.powerPerS > 0 && (0, jK.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, jK.jsx)(UR, {}), (0, jK.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jK.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jK.jsx)("span", {
                  children: sr(`${QR}coreChargePowerRow`, {
                    power: Vr(Lr.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const tN = "buildAFactory2Game:";

    function pN(rr) {
      let {
        def: Lr,
        reached: tr,
        banked: pr,
        itemNames: sr
      } = rr;
      const {
        t: Kr
      } = (0, Hs.z)();
      return (0, jK.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Lr.cost.map((rr => {
          let {
            item: Lr,
            amount: Cr
          } = rr;
          const br = tr ? 0 : pr(Lr);
          return (0, jK.jsx)("li", {
            children: (0, jK.jsx)(WR, {
              item: Lr,
              itemNames: sr,
              children: (0, jK.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: br > 0 ? Kr(`${tN}coreBankedFor`, {
                  amount: String(br),
                  total: String(Cr)
                }) : `\xd7${Cr}`
              })
            })
          }, Lr)
        }))
      })
    }

    function sN(rr, Lr) {
      if (Lr >= Rr()) return rr(`${tN}coreMaxTier`);
      const tr = Sr[Lr + 1];
      return tr && !tr.startsWith("upgradeCore") ? rr(`${tN}coreGateQuest`, {
        quest: rr(`${tN}quest_${tr}`)
      }) : rr(`${tN}coreGateClosed`)
    }

    function KN() {
      const {
        t: rr
      } = (0, Hs.z)(), Lr = WC(), tr = (0, pr.useRef)(null), sr = (0, pr.useRef)(Date.now());
      return XS(!0, tr), (0, jK.jsx)("div", {
        ref: tr,
        className: "Baf2CoreGrow",
        children: (0, jK.jsx)(vC.j, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - sr.current >= 600 && Lr.send(wr)
          },
          children: rr(`${tN}coreGrow`)
        })
      })
    }

    function CN(rr) {
      let {
        message: Lr,
        itemNames: tr,
        next: pr
      } = rr;
      const sr = WC(),
        {
          t: Kr
        } = (0, Hs.z)(),
        Cr = Lr.baf2CoreTier,
        br = Lr.baf2CoreReady,
        kr = Lr.baf2CoreNeeds.filter((rr => {
          let [, Lr, tr, pr] = rr;
          return pr > 0 && Lr < tr
        })),
        Sr = Lr.baf2CoreNeeds.every((rr => {
          let [, Lr, tr] = rr;
          return Lr >= tr
        })),
        Rr = Lr.baf2CoreKeep;
      return (0, jK.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, jK.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [br && (0, jK.jsx)(KN, {}), (0, jK.jsx)("h3", {
            children: Kr(`${tN}coreBring`)
          }), (0, jK.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Lr.baf2CoreNeeds.map((rr => {
              let [Lr, pr, Cr, br] = rr;
              return (0, jK.jsxs)("li", {
                className: cs()({
                  Done: pr >= Cr
                }),
                children: [(0, jK.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, jK.jsx)(Ys.b, {
                    itemName: Lr,
                    amount: 0
                  })
                }), (0, jK.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, jK.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, jK.jsx)(Fs.c, {
                      text: tr[Lr]
                    }), (0, jK.jsxs)("span", {
                      children: [pr, "/", Cr]
                    })]
                  }), (0, jK.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, jK.jsx)("div", {
                      style: {
                        width: 100 * pr / Cr + "%"
                      }
                    }), br > 0 && (0, jK.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * br / Cr + "%"
                      }
                    })]
                  })]
                }), br > 0 && pr < Cr && (0, jK.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    sr.send(`${jr} ${Lr}`)
                  },
                  children: Kr(`${tN}coreDeposit`, {
                    amount: String(br)
                  })
                })]
              }, Lr)
            }))
          }), Lr.baf2CoreCharge && (0, jK.jsx)(rN, {
            charge: Lr.baf2CoreCharge,
            hint: Lr.baf2CoreChargeHint,
            itemNames: tr
          }), !br && kr.length > 1 && (0, jK.jsx)(vC.j, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              sr.send(wr)
            },
            children: Kr(`${tN}coreHandOver`)
          }), !br && void 0 !== Rr && (0, jK.jsx)("p", {
            className: "Baf2CoreHint",
            children: Kr(`${tN}coreKeepRest`, {
              item: (0, tK.g)(Kr, Rr)
            })
          }), !br && !Sr && 0 === kr.length && void 0 === Rr && (0, jK.jsx)("p", {
            className: "Baf2CoreHint",
            children: Kr(`${tN}coreNothingHeld`)
          }), (0, jK.jsx)(GR, {
            message: Lr,
            itemNames: tr
          })]
        }), (0, jK.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jK.jsx)("h3", {
            children: Kr(`${tN}coreRewards`)
          }), (0, jK.jsx)(AR, {
            def: pr,
            tier: Cr + 1,
            itemNames: tr
          })]
        })]
      })
    }

    function bN(rr) {
      let {
        message: Lr,
        itemNames: tr,
        shown: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), Kr = Lr.baf2CoreTier, Cr = Zr(pr), br = pr <= Kr, kr = new Map(Lr.baf2CoreBanked), Sr = !vr(Kr, cr(Lr)) && pr === Kr;
      return (0, jK.jsxs)("div", {
        className: cs()("Baf2CoreBody", {
          Locked: !br
        }),
        children: [(0, jK.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jK.jsx)("h3", {
            children: sr(br ? `${tN}coreItTook` : `${tN}coreItNeeds`)
          }), 0 === Cr.cost.length && (0, jK.jsx)("p", {
            className: "Baf2CoreHint",
            children: sr(`${tN}coreTierStart`)
          }), Cr.cost.length > 0 && (0, jK.jsx)(pN, {
            def: Cr,
            reached: br,
            banked: rr => {
              var Lr;
              return function(rr, Lr, tr, pr) {
                let sr = rr;
                for (let Cr = Lr + 2; Cr <= tr; Cr++) {
                  var Kr;
                  const rr = Zr(Cr).cost.find((rr => rr.item === pr)),
                    Lr = Math.min(sr, null !== (Kr = null === rr || void 0 === rr ? void 0 : rr.amount) && void 0 !== Kr ? Kr : 0);
                  if (Cr === tr) return Lr;
                  sr -= Lr
                }
                return 0
              }(null !== (Lr = kr.get(rr)) && void 0 !== Lr ? Lr : 0, Kr, pr, rr)
            },
            itemNames: tr
          }), Cr.charge && (0, jK.jsx)(LN, {
            charge: Cr.charge,
            reached: br,
            itemNames: tr
          }), Sr && (0, jK.jsxs)(jK.Fragment, {
            children: [(0, jK.jsx)("p", {
              className: "Baf2CoreHint",
              children: sN(sr, Kr)
            }), (0, jK.jsx)(GR, {
              message: Lr,
              itemNames: tr
            })]
          })]
        }), (0, jK.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jK.jsx)("h3", {
            children: sr(br ? `${tN}coreGave` : `${tN}coreLockedRewards`)
          }), (0, jK.jsx)(AR, {
            def: Cr,
            tier: pr,
            itemNames: tr
          })]
        })]
      })
    }

    function kN(rr, Lr) {
      const {
        key: tr,
        params: pr
      } = qr(Lr - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return rr(`${tN}${tr}`, pr)
    }
    const SN = "buildAFactory2Game:",
      RN = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      NN = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function yN(rr) {
      let {
        view: Lr,
        close: tr,
        askIslands: sr
      } = rr;
      const {
        t: Kr
      } = (0, Hs.z)(), [Cr, br] = (0, pr.useState)(!1);
      (0, pr.useEffect)((() => {
        if (!Cr) return;
        const rr = window.setTimeout((() => {
          br(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(rr)
        }
      }), [Cr]);
      const {
        message: kr,
        itemNames: Sr
      } = Lr, Rr = kr.baf2CoreTier, Nr = Zr(Rr), yr = vr(Rr, cr(kr)), [ar, er] = kr.baf2CoreMachines, [wr, xr] = kr.baf2CoreBelts, jr = kr.baf2CoreStorage, gr = kr.baf2CoreReady, [lr, fr] = (0, pr.useState)(null), ur = (null === lr || void 0 === lr ? void 0 : lr.at) === Rr && lr.ready === gr ? lr.tier : yr ? Rr + 1 : Rr;
      let Hr = "coreTierLocked";
      ur <= Rr ? Hr = "coreTierReached" : ur === Rr + 1 && (Hr = "coreTierNext");
      const Er = Kr(`${SN}${Zr(ur).nameKey}`),
        Yr = ur === Rr + 1 ? yr : null,
        Fr = qr(ur, {
          tier: Hr,
          stage: RN[Hr],
          atomic: NN[Hr]
        }),
        ir = Kr(`${SN}${Fr.key}`, {
          ...Fr.params,
          name: Er
        }),
        nr = qr(Rr, Br),
        Dr = Kr(`${SN}${nr.key}`, {
          ...nr.params,
          name: Kr(`${SN}${Nr.nameKey}`)
        });
      return (0, jK.jsx)(ZC.d, {
        close: tr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, jK.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              children: [(0, jK.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Kr(`${SN}coreTitle`)
              }), void 0 !== kr.baf2CoreIslandName && (0, jK.jsx)("p", {
                className: "Baf2CoreIsland",
                children: kr.baf2CoreIslandName
              }), (0, jK.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, jK.jsx)("span", {
                  children: Dr
                }), (0, jK.jsx)("span", {
                  className: cs()({
                    Full: ar >= er
                  }),
                  children: Kr(`${SN}coreMachineCount`, {
                    amount: String(ar),
                    total: String(er)
                  })
                }), (0, jK.jsx)("span", {
                  className: cs()({
                    Full: wr >= xr
                  }),
                  children: Kr(`${SN}coreBeltCount`, {
                    amount: String(wr),
                    total: String(xr)
                  })
                }), void 0 !== jr && (0, jK.jsx)("span", {
                  className: cs()({
                    Full: jr[0] >= jr[1]
                  }),
                  children: Kr(`${SN}coreStorageCount`, {
                    amount: String(jr[0]),
                    total: String(jr[1])
                  })
                })]
              })]
            }), (0, jK.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [kr.baf2CoreIslands && (0, jK.jsx)(vC.d, {
                className: "Baf2CoreIslandsButton",
                disabled: Cr,
                onClick: () => {
                  br(!0), sr()
                },
                children: Kr(`${SN}islandsOpenButton`)
              }), (0, jK.jsx)(vC.i, {
                onClick: tr
              })]
            })]
          }), (0, jK.jsx)(TR, {
            tier: Rr,
            shown: ur,
            iq: rr => {
              fr({
                tier: rr,
                at: Rr,
                ready: gr
              })
            }
          }), (0, jK.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [ir, ur > Rr + 1 && (0, jK.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: kN(Kr, ur)
            })]
          }), 6 === ur && ur > Rr && (0, jK.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Kr(`${SN}coreStagesNote`)
          }), 11 === ur && ur > Rr && (0, jK.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Kr(`${SN}coreAtomicNote`)
          }), Yr && (0, jK.jsx)(CN, {
            message: kr,
            itemNames: Sr,
            next: Yr
          }), !Yr && (0, jK.jsx)(bN, {
            message: kr,
            itemNames: Sr,
            shown: ur
          })]
        })
      })
    }
    const qN = {
      stepDropToRuin: "ruin",
      stepDropToOldWorks: "works",
      stepCometDrop: "comet",
      stepIsotopeAfterComet: "comet",
      stepCometOwedReady: "owed",
      stepIsotopeReady: "owed",
      stepIsotopeAgain: "owed",
      stepIsotopeAgainHome: "owed",
      stepCometThenDig: "owed",
      stepDropToDig: "dig"
    };
    const BN = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: CK,
      nameKey: "item:relayCoil",
      useKey: "buildAFactory2Game:dropSalvageCoil",
      params: {
        amount: String(2)
      }
    }, {
      item: "Deposit Seed (Copper)",
      nameKey: "buildAFactory2Game:dropSalvageSeedName",
      useKey: "buildAFactory2Game:dropSalvageSeed"
    }];

    function aN(rr) {
      return rr.baf2DropCometOreOnly ? "dropCometOre" : rr.baf2DropCometIsotope ? "seed" === rr.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function eN(rr) {
      let {
        message: Lr,
        quests: tr,
        close: sr,
        leave: Kr
      } = rr;
      const Cr = WC(),
        {
          t: br
        } = (0, Hs.z)(),
        kr = (0, rR.g)(Ws, tr.get()),
        Sr = function(rr) {
          var Lr;
          if (!nr(rr.tutorial)) return null;
          const tr = rr.rows.find((rr => rr.current)),
            pr = tr ? qN[tr.key] : void 0;
          return null !== (Lr = null !== pr && void 0 !== pr ? pr : rr.side ? qN[rr.side.row.key] : void 0) && void 0 !== Lr ? Lr : null
        }(kr),
        Rr = null === kr.tier || SK(kr.tier),
        Nr = Rr ? BN : BN.filter((rr => {
          let {
            item: Lr
          } = rr;
          return Lr !== CK
        })),
        [yr, qr] = (0, pr.useState)(null),
        Br = null !== yr && void 0 !== yr ? yr : !Lr.baf2DropFoundSalvage && Rr,
        ar = Lr.baf2DropRuinDistance,
        er = Lr.baf2DropComet,
        Zr = Lr.baf2DropOldWorks,
        vr = Lr.baf2DropGrove,
        wr = function(rr) {
          return 2 + Number(void 0 !== rr.baf2DropComet) + Number(!!rr.baf2DropOwedComet || void 0 !== rr.baf2DropOwedWaitMinutes) + Number(void 0 !== rr.baf2DropDigDistance) + Number(void 0 !== rr.baf2DropOldWorks) + Number(void 0 !== rr.baf2DropGrove)
        }(Lr),
        xr = rr => {
          Cr.send(function(rr) {
            return `baf2drop ${rr}`
          }(rr)), Kr()
        };
      let jr = br("buildAFactory2Game:dropRuinNone");
      if (null !== ar) {
        let rr = Lr.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Lr.baf2DropRuinOldWorks && (rr = "dropRuinOldWorks");
        const tr = void 0 === Lr.baf2DropRuinCluster ? br("buildAFactory2Game:dropRuinOpen") : br("buildAFactory2Game:dropRuinCluster", {
          count: String(Lr.baf2DropRuinCluster)
        });
        jr = `${br(`buildAFactory2Game:${rr}`,{distance:String(ar)})} ${tr}`
      }
      let gr = br("buildAFactory2Game:dropBelowDescription");
      void 0 !== Lr.baf2DropBelowLook && (gr = br("buildAFactory2Game:dropBelowLook", {
        look: br(Lr.baf2DropBelowLook)
      }));
      const cr = "buildAFactory2Game:wildsRegion_survivorGrove" === Lr.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        lr = wK(br, 60 * function(rr) {
          const [Lr, tr] = (0, pr.useState)((() => Date.now())), [sr, Kr] = (0, pr.useState)(Lr);
          return (0, pr.useEffect)((() => {
            const rr = Date.now();
            tr(rr), Kr(rr)
          }), [rr]), (0, pr.useEffect)((() => {
            const rr = window.setInterval((() => {
              Kr(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(rr)
            }
          }), []), Math.max(1, rr.baf2DropRenewMinutes - Math.floor((sr - Lr) / 6e4))
        }(Lr)),
        fr = function(rr, Lr, tr) {
          return "ruin" === rr && !tr || "owed" === rr && !Lr.baf2DropOwedComet ? null : rr
        }(Sr, Lr, null !== ar),
        ur = function(rr) {
          for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
          return cs()("Baf2DropTile", ...tr, {
            Wanted: fr === rr
          })
        };
      return (0, jK.jsx)(ZC.d, {
        close: sr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jK.jsxs)("section", {
          className: cs()("Baf2Panel Baf2DropMap", {
            Many: wr >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              children: [(0, jK.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: br("buildAFactory2Game:dropMapTitle")
              }), (0, jK.jsx)("p", {
                children: br("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, jK.jsx)(vC.i, {
              onClick: sr
            })]
          }), (0, jK.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== er && (0, jK.jsxs)(vC.w, {
              className: ur("comet", "Baf2DropComet"),
              onClick: () => {
                xr("comet")
              },
              children: [(0, jK.jsx)("strong", {
                children: br("buildAFactory2Game:dropComet")
              }), (0, jK.jsx)("span", {
                children: br(`buildAFactory2Game:${aN(Lr)}`, {
                  distance: String(er)
                })
              })]
            }), Lr.baf2DropOwedComet && (0, jK.jsxs)(vC.w, {
              className: ur("owed", "Baf2DropComet"),
              onClick: () => {
                xr("owed")
              },
              children: [(0, jK.jsx)("strong", {
                children: br("buildAFactory2Game:dropOwedComet")
              }), (0, jK.jsx)("span", {
                children: Lr.baf2DropOwedIsotope ? br("buildAFactory2Game:dropOwedIsotopeDescription") : br("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Lr.baf2DropOwedWaitMinutes && (0, jK.jsxs)(vC.w, {
              className: ur("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, jK.jsx)("strong", {
                children: br("buildAFactory2Game:dropOwedComet")
              }), (0, jK.jsx)("span", {
                children: br("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Lr.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, jK.jsxs)(vC.d, {
              className: ur("below"),
              onClick: () => {
                xr("below")
              },
              children: [(0, jK.jsx)("strong", {
                children: br("buildAFactory2Game:dropBelow")
              }), (0, jK.jsx)("span", {
                children: gr
              })]
            }), void 0 !== Lr.baf2DropDigDistance && (0, jK.jsxs)(vC.n, {
              className: ur("dig"),
              onClick: () => {
                xr("dig")
              },
              children: [(0, jK.jsx)("strong", {
                children: br("buildAFactory2Game:dropDig")
              }), (0, jK.jsx)("span", {
                children: br("buildAFactory2Game:dropDigDescription", {
                  distance: String(Lr.baf2DropDigDistance),
                  y: vK(Lr.baf2DropDigY)
                })
              })]
            }), void 0 !== vr && (0, jK.jsxs)(vC.n, {
              className: ur("grove", "Baf2DropGrove"),
              onClick: () => {
                xr("grove")
              },
              children: [(0, jK.jsx)("strong", {
                children: br("buildAFactory2Game:dropGrove")
              }), (0, jK.jsx)("span", {
                children: br(`buildAFactory2Game:${cr}`, {
                  distance: String(vr)
                })
              })]
            }), (0, jK.jsxs)(vC.j, {
              className: ur("ruin"),
              disabled: null === ar,
              onClick: () => {
                xr("ruin")
              },
              children: [(0, jK.jsx)("strong", {
                children: br("buildAFactory2Game:dropRuin")
              }), (0, jK.jsx)("span", {
                children: jr
              })]
            }), void 0 !== Zr && (0, jK.jsxs)(vC.F, {
              className: ur("works"),
              onClick: () => {
                xr("works")
              },
              children: [(0, jK.jsx)("strong", {
                children: br("buildAFactory2Game:dropOldWorks")
              }), (0, jK.jsx)("span", {
                children: br("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Zr)
                })
              })]
            })]
          }), (0, jK.jsx)("p", {
            className: "Baf2DropRenew",
            children: br("buildAFactory2Game:dropRenew", {
              time: lr
            })
          }), (0, jK.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Br,
            onToggle: rr => {
              rr.currentTarget.open !== Br && qr(rr.currentTarget.open)
            },
            children: [(0, jK.jsx)("summary", {
              children: br("buildAFactory2Game:dropSalvageWhat")
            }), (0, jK.jsx)("p", {
              children: br("buildAFactory2Game:dropSalvageIntro")
            }), (0, jK.jsx)("ul", {
              children: Nr.map((rr => {
                let {
                  item: Lr,
                  nameKey: tr,
                  useKey: pr,
                  params: sr
                } = rr;
                return (0, jK.jsxs)("li", {
                  children: [(0, jK.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, jK.jsx)(Ys.b, {
                      itemName: Lr,
                      amount: 0
                    })
                  }), (0, jK.jsxs)("span", {
                    children: [(0, jK.jsx)("strong", {
                      children: br(tr)
                    }), ": ", br(pr, sr)]
                  })]
                }, Lr)
              }))
            })]
          })]
        })
      })
    }
    const ZN = "buildAFactory2Game:";

    function vN(rr, Lr) {
      return rr.sendIslandEdit(`baf2coopleave ${Lr.baf2IslandId}`)
    }

    function wN(rr) {
      let {
        card: Lr,
        canRename: tr,
        done: sr,
        t: Kr
      } = rr;
      const Cr = WC(),
        [br, kr] = (0, pr.useState)(Lr.baf2IslandName),
        Sr = vS(br),
        Rr = "" === Sr || wS(Sr),
        Nr = () => {
          !Rr && tr && (Sr !== Lr.baf2IslandName ? sr(Cr.sendIslandEdit(`baf2islandrename ${Lr.baf2IslandId} ${Sr}`)) : sr(null))
        },
        yr = () => {
          sr(null)
        };
      return (0, jK.jsxs)("div", {
        className: "Baf2IslandForm",
        ...dS(yr),
        children: [(0, jK.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Kr(`${ZN}islandsRenameLabel`), (0, jK.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: br,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: IS,
            onChange: rr => {
              kr(rr.target.value)
            },
            ...AS(Nr, yr)
          })]
        }), "" === Sr && (0, jK.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Kr(`${ZN}islandsRenameEmpty`)
        }), wS(Sr) && (0, jK.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Kr(`${ZN}islandsNameReserved`)
        }), (0, jK.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jK.jsx)(vC.n, {
            disabled: Rr || !tr,
            onClick: Nr,
            children: Kr(`${ZN}islandsRenameSave`)
          }), (0, jK.jsx)(vC.d, {
            onClick: yr,
            children: Kr(`${ZN}islandsCancel`)
          })]
        })]
      })
    }

    function xN(rr) {
      let {
        card: Lr,
        canDelete: tr,
        done: sr,
        t: Kr
      } = rr;
      const Cr = WC(),
        [br, kr] = (0, pr.useState)(""),
        Sr = function(rr, Lr) {
          return vS(rr).toLowerCase() === vS(Lr).toLowerCase()
        }(br, Lr.baf2IslandName),
        Rr = () => {
          Sr && tr && sr(Cr.sendIslandEdit(`baf2islanddelete ${Lr.baf2IslandId}`))
        },
        Nr = () => {
          sr(null)
        },
        yr = FS("name"),
        [qr, Br = ""] = Kr(`${ZN}islandsDeleteConfirm`, {
          name: yr
        }).split(yr);
      return (0, jK.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...dS(Nr),
        children: [(0, jK.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, jK.jsxs)("span", {
            children: [qr, (0, jK.jsx)("strong", {
              children: Lr.baf2IslandName
            }), Br]
          }), (0, jK.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: br,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: IS,
            onChange: rr => {
              kr(rr.target.value)
            },
            ...AS(Rr, Nr)
          })]
        }), WS(Lr) && (0, jK.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Kr(`${ZN}islandsDeleteLeftBack`)
        }), (0, jK.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jK.jsx)(vC.F, {
            disabled: !Sr || !tr,
            onClick: Rr,
            children: Kr(`${ZN}islandsDeleteForGood`)
          }), (0, jK.jsx)(vC.d, {
            onClick: Nr,
            children: Kr(`${ZN}islandsCancel`)
          })]
        })]
      })
    }

    function jN(rr) {
      let {
        members: Lr,
        t: tr
      } = rr;
      const pr = Lr.length;
      return (0, jK.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, jK.jsxs)("span", {
          children: [1 === pr ? tr(`${ZN}islandsPlayersOne`) : tr(`${ZN}islandsPlayers`, {
            count: String(pr)
          }), " "]
        }), Lr.map(((rr, Lr) => (0, jK.jsxs)("span", {
          className: cs()("Baf2IslandMember", {
            Here: rr.baf2MemberHere
          }),
          title: rr.baf2MemberHere ? tr(`${ZN}islandsPlayerHere`) : void 0,
          children: [rr.baf2MemberName, Lr < pr - 1 ? ", " : ""]
        }, rr.baf2MemberKey)))]
      })
    }

    function gN(rr) {
      let {
        card: Lr,
        answered: tr,
        nowMs: sr,
        t: Kr
      } = rr;
      const Cr = WC(),
        [br, kr] = (0, pr.useState)(new Map),
        Sr = WS(Lr);
      if (!Sr) return null;
      return (0, jK.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, jK.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Kr(`${ZN}islandsLeftTitle`)
        }), (0, jK.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Sr.left.map((rr => {
            const pr = rr.baf2LeftKey,
              Rr = oS(br.get(pr), tr, sr),
              Nr = function(rr) {
                return 1 === rr ? [`${BS}islandsLeftItemsOne`] : [`${BS}islandsLeftItems`, {
                  count: String(rr)
                }]
              }(rr.baf2LeftItems);
            return (0, jK.jsx)("li", {
              className: cs()("Baf2IslandPerson", {
                Pending: Rr
              }),
              children: (0, jK.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jK.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: rr.baf2LeftName
                }), (0, jK.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Kr(Nr[0], Nr[1])
                }), Sr.claim && (0, jK.jsx)(vC.n, {
                  className: "Baf2IslandPersonButton",
                  disabled: Rr,
                  onClick: () => {
                    (rr => {
                      const tr = Cr.sendIslandEdit(`baf2coopclaim ${Lr.baf2IslandId} ${rr}`);
                      kr((Lr => new Map(Lr).set(rr, {
                        atMs: Date.now(),
                        answer: tr
                      })))
                    })(pr)
                  },
                  children: Kr(`${ZN}islandsClaim`)
                })]
              })
            }, pr)
          }))
        }), Sr.goThere && (0, jK.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Kr(`${ZN}islandsClaimGoThere`)
        })]
      })
    }

    function cN(rr) {
      let {
        card: Lr,
        view: tr,
        blocked: sr,
        maxIslands: Kr,
        answered: Cr,
        nowMs: br,
        done: kr,
        openSocial: Sr,
        t: Rr
      } = rr;
      const Nr = WC(),
        [yr, qr] = (0, pr.useState)(new Map),
        [Br, ar] = (0, pr.useState)(new Map),
        [er, Zr] = (0, pr.useState)(null),
        vr = (0, pr.useRef)(null);
      mS(vr);
      const wr = Lr.baf2IslandId,
        xr = Lr.baf2IslandCoop,
        jr = null !== xr && void 0 !== xr && xr.baf2CoopMembers.some((rr => rr.baf2MemberKey === er)) ? er : null,
        gr = function(rr, Lr) {
          const tr = rr.baf2IslandCoop;
          return tr && PS(tr) || null !== Lr ? void 0 : rr.baf2IslandInvitable
        }(Lr, sr),
        cr = function(rr, Lr) {
          const tr = rr.baf2IslandCoop;
          return tr && PS(tr) ? {
            key: `${BS}islandsCoopFull`,
            params: {
              max: String(tr.baf2CoopMax)
            }
          } : void 0 !== rr.baf2IslandInvitable && null === Lr || tr && !tr.baf2CoopManageHere ? null : "degraded" === Lr || "stuck" === Lr ? {
            key: `${BS}islandsInviteNotLoaded`
          } : null === Lr || function(rr) {
            return "notHome" === rr || "wilds" === rr || "visiting" === rr
          }(Lr) || cS(Lr) ? {
            key: `${BS}islandsInviteGoThere`
          } : {
            key: `${BS}islandsInviteBusy`
          }
        }(Lr, sr),
        lr = () => {
          var rr;
          Zr(null), null === (rr = vr.current) || void 0 === rr || rr.focus()
        };
      return (0, jK.jsxs)("div", {
        ref: vr,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...dS(null === jr ? kr : lr),
        children: [xr && (0, jK.jsxs)(jK.Fragment, {
          children: [(0, jK.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Rr(`${ZN}islandsPlayersTitle`, {
              count: String(xr.baf2CoopMembers.length),
              max: String(xr.baf2CoopMax)
            })
          }), (0, jK.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: xr.baf2CoopMembers.map(((rr, Lr) => {
              const pr = rr.baf2MemberKey,
                sr = oS(yr.get(pr), Cr, br);
              return (0, jK.jsxs)("li", {
                className: cs()("Baf2IslandPerson", {
                  Pending: sr
                }),
                children: [(0, jK.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, jK.jsx)("span", {
                    className: cs()("Baf2IslandPersonName", {
                      Here: rr.baf2MemberHere
                    }),
                    children: rr.baf2MemberName
                  }), rr.baf2MemberHere && (0, jK.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Rr(`${ZN}islandsPlayerHere`)
                  }), 0 === Lr && (0, jK.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Rr(`${ZN}islandsPlayerOwner`)
                  }), tr.remove && Lr > 0 && !sr && jr !== pr && (0, jK.jsx)(vC.G, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var rr;
                      Zr(pr), null === (rr = vr.current) || void 0 === rr || rr.focus()
                    },
                    children: Rr(`${ZN}islandsRemove`)
                  })]
                }), jr === pr && (0, jK.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, jK.jsx)("p", {
                    children: iS(Rr, `${ZN}islandsRemoveConfirm`, {
                      player: rr.baf2MemberName
                    })
                  }), (0, jK.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, jK.jsx)(vC.F, {
                      onClick: () => {
                        (rr => {
                          const Lr = Nr.sendIslandEdit(`baf2coopremove ${wr} ${rr.baf2MemberKey}`);
                          qr((tr => new Map(tr).set(rr.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Lr
                          }))), lr()
                        })(rr)
                      },
                      children: Rr(`${ZN}islandsRemoveYes`)
                    }), (0, jK.jsx)(vC.d, {
                      onClick: lr,
                      children: Rr(`${ZN}islandsCancel`)
                    })]
                  })]
                })]
              }, pr)
            }))
          })]
        }), (void 0 !== gr || null !== cr) && (0, jK.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Rr(`${ZN}islandsInviteTitle`)
        }), !xr && (void 0 !== gr || null !== cr) && (0, jK.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Rr(`${ZN}islandsInviteShareNote`)
        }), 0 === (null === gr || void 0 === gr ? void 0 : gr.length) && (0, jK.jsx)(lN, {
          openSocial: Sr,
          t: Rr
        }), void 0 !== gr && gr.length > 0 && (0, jK.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: gr.map((rr => {
            const Lr = !0 === rr.baf2InvitableSent || oS(Br.get(rr.baf2InvitableId), Cr, br);
            return (0, jK.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, jK.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jK.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: rr.baf2InvitableName
                }), rr.baf2InvitableFull && !Lr && (0, jK.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Rr(`${ZN}islandsInviteTheirFull`, {
                    max: String(Kr)
                  })
                }), (Lr || !rr.baf2InvitableFull) && (0, jK.jsx)(vC.n, {
                  className: "Baf2IslandPersonButton",
                  disabled: Lr,
                  onClick: () => {
                    (rr => {
                      const Lr = Nr.sendIslandEdit(`baf2coopinvite ${wr} ${rr}`);
                      ar((tr => new Map(tr).set(rr, {
                        atMs: Date.now(),
                        answer: Lr
                      })))
                    })(rr.baf2InvitableId)
                  },
                  children: Rr(Lr ? `${ZN}islandsInvited` : `${ZN}islandsInvite`)
                })]
              })
            }, rr.baf2InvitableId)
          }))
        }), cr && (0, jK.jsx)(VS, {
          note: cr,
          t: Rr
        }), (0, jK.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jK.jsx)(vC.d, {
            onClick: kr,
            children: Rr(`${ZN}islandsDone`)
          })
        })]
      })
    }

    function lN(rr) {
      let {
        openSocial: Lr,
        t: tr
      } = rr;
      return (0, jK.jsxs)(jK.Fragment, {
        children: [(0, jK.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: tr(Lr ? `${ZN}islandsInviteNobody` : `${ZN}islandsInviteNobodyGuest`)
        }), Lr && (0, jK.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jK.jsx)(vC.d, {
            onClick: Lr,
            children: tr("socialBar:social")
          })
        })]
      })
    }

    function fN(rr) {
      let {
        className: Lr,
        text: tr,
        ConfirmButton: sr,
        confirmLabel: Kr,
        canConfirm: Cr,
        send: br,
        done: kr,
        t: Sr
      } = rr;
      const Rr = (0, pr.useRef)(null);
      mS(Rr);
      const Nr = () => {
        kr(null)
      };
      return (0, jK.jsxs)("div", {
        ref: Rr,
        tabIndex: -1,
        className: cs()("Baf2IslandForm", Lr),
        ...dS(Nr),
        children: [(0, jK.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: tr
        }), (0, jK.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jK.jsx)(sr, {
            disabled: !Cr,
            onClick: () => {
              Cr && kr(br())
            },
            children: Kr
          }), (0, jK.jsx)(vC.d, {
            onClick: Nr,
            children: Sr(`${ZN}islandsCancel`)
          })]
        })]
      })
    }

    function uN(rr) {
      return "hidden" !== rr
    }

    function HN(rr) {
      var Lr, tr;
      let {
        card: sr,
        keepOwn: Kr,
        blocked: Cr,
        maxIslands: br,
        serverNowMs: kr,
        nowMs: Sr,
        actions: Rr,
        full: Nr,
        waits: yr,
        answered: qr,
        mode: Br,
        setMode: ar,
        pending: er,
        onSent: Zr,
        switchTo: vr,
        leave: wr,
        coopOn: xr,
        openSocial: jr,
        t: gr
      } = rr;
      const cr = WC(),
        lr = sr.baf2IslandActive,
        fr = lr ? null : function(rr, Lr) {
          if (rr <= 0) return null;
          const tr = Lr - rr;
          if (tr < BK) return [`${BS}islandsPlayedJustNow`];
          if (tr < aS) return [`${BS}islandsPlayedMinutes`, {
            minutes: String(Math.floor(tr / BK))
          }];
          if (tr < eS) return [`${BS}islandsPlayedHours`, {
            hours: String(Math.floor(tr / aS))
          }];
          const pr = Math.floor(tr / eS);
          return 1 === pr ? [`${BS}islandsPlayedDay`] : [`${BS}islandsPlayedDays`, {
            days: String(pr)
          }]
        }(sr.baf2IslandLastPlayedMs, kr),
        ur = void 0 === (Hr = sr.baf2IslandItems) ? null : 0 === Hr ? [`${BS}islandsItemsNone`] : 1 === Hr ? [`${BS}islandsItemsOne`] : [`${BS}islandsItems`, {
          count: String(Hr)
        }];
      var Hr;
      const Er = function(rr) {
          return rr ? 1 === rr ? [`${BS}islandsWaitingOne`] : [`${BS}islandsWaiting`, {
            count: String(rr)
          }] : null
        }(sr.baf2IslandWaiting),
        Yr = sr.baf2IslandUnreadable,
        Fr = sr.baf2IslandCoop,
        ir = JS(sr, Rr, Kr, Nr, xr, Cr),
        nr = (0, pr.useRef)(null);
      XS(null !== Br, nr);
      const Dr = () => {
          var rr;
          ar(null), null === (rr = nr.current) || void 0 === rr || rr.focus()
        },
        Tr = (rr, Lr) => {
          Dr(), null !== rr && Zr(rr, Lr)
        },
        Jr = (rr, Lr) => gr(`${ZN}${rr}`, {
          time: wK(gr, Lr)
        });
      return (0, jK.jsxs)("li", {
        ref: nr,
        tabIndex: -1,
        className: cs()("Baf2IslandCard", {
          Active: lr,
          Pending: er,
          Shared: void 0 !== Fr
        }),
        children: [(0, jK.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, jK.jsx)("strong", {
            className: "Baf2IslandName",
            children: sr.baf2IslandName
          }), lr && (0, jK.jsx)("span", {
            className: "Baf2IslandBadge",
            children: gr(`${ZN}islandsOnThis`)
          }), Fr && (0, jK.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: gr(`${ZN}islandsShared`)
          })]
        }), "member" === (null === Fr || void 0 === Fr ? void 0 : Fr.baf2CoopRole) && (0, jK.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: iS(gr, `${ZN}islandsSharedBy`, {
            owner: Fr.baf2CoopOwner
          })
        }), void 0 !== Yr && (0, jK.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: gr("newer" === Yr ? `${ZN}islandsUnreadable` : `${ZN}islandsDamaged`)
        }), "corrupt" === Yr && Nr && (0, jK.jsx)("p", {
          className: "Baf2IslandStats",
          children: gr(`${ZN}islandsDamagedFull`)
        }), void 0 === Yr && (0, jK.jsxs)(jK.Fragment, {
          children: [(0, jK.jsx)(QS, {
            tier: sr.baf2IslandTier,
            t: gr
          }), (0, jK.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, jK.jsx)("span", {
              children: 1 === sr.baf2IslandQuestsDone ? gr(`${ZN}islandsQuestsDoneOne`) : gr(`${ZN}islandsQuestsDone`, {
                count: String(sr.baf2IslandQuestsDone)
              })
            }), (0, jK.jsx)("span", {
              children: 1 === sr.baf2IslandMachines ? gr(`${ZN}islandsMachinesOne`) : gr(`${ZN}islandsMachines`, {
                count: String(sr.baf2IslandMachines)
              })
            }), ur && (0, jK.jsx)("span", {
              children: gr(ur[0], ur[1])
            }), Er && (0, jK.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: gr(Er[0], Er[1])
            }), fr && (0, jK.jsx)("span", {
              children: gr(fr[0], fr[1])
            })]
          })]
        }), Fr && void 0 === Fr.baf2CoopState && "people" !== Br && (0, jK.jsx)(jN, {
          members: Fr.baf2CoopMembers,
          t: gr
        }), null === Br && (0, jK.jsx)(gN, {
          card: sr,
          answered: qr,
          nowMs: Sr,
          t: gr
        }), ir.note && (0, jK.jsx)(VS, {
          note: ir.note,
          className: cs()({
            Unreachable: void 0 !== (null === Fr || void 0 === Fr ? void 0 : Fr.baf2CoopState)
          }),
          t: gr
        }), "rename" === Br && (0, jK.jsx)(wN, {
          card: sr,
          canRename: "enabled" === ir.rename,
          done: Tr,
          t: gr
        }), "delete" === Br && (0, jK.jsx)(xN, {
          card: sr,
          canDelete: "enabled" === ir.delete,
          done: rr => {
            Tr(rr, Fr ? "delete" : void 0)
          },
          t: gr
        }), "people" === Br && (0, jK.jsx)(cN, {
          card: sr,
          view: ir,
          blocked: Cr,
          maxIslands: br,
          answered: qr,
          nowMs: Sr,
          done: Dr,
          openSocial: jr,
          t: gr
        }), "leave" === Br && (0, jK.jsx)(fN, {
          className: "Leave",
          text: iS(gr, `${ZN}islandsLeaveConfirm`, {
            island: sr.baf2IslandName,
            owner: null !== (Lr = null === (tr = sr.baf2IslandCoop) || void 0 === tr ? void 0 : tr.baf2CoopOwner) && void 0 !== Lr ? Lr : ""
          }),
          ConfirmButton: vC.F,
          confirmLabel: gr(`${ZN}islandsLeaveYes`),
          canConfirm: "enabled" === ir.leave,
          send: () => vN(cr, sr),
          done: rr => {
            Tr(rr, "leave"), null !== rr && lr && wr()
          },
          t: gr
        }), "unshare" === Br && (0, jK.jsx)(fN, {
          className: "Unshare",
          text: iS(gr, `${ZN}islandsStopSharingConfirm`, {
            island: sr.baf2IslandName
          }),
          ConfirmButton: vC.n,
          confirmLabel: gr(`${ZN}islandsStopSharing`),
          canConfirm: "enabled" === ir.unshare,
          send: () => cr.sendIslandEdit(`baf2coopunshare ${sr.baf2IslandId}`),
          done: rr => {
            Tr(rr), null !== rr && wr()
          },
          t: gr
        }), null === Br && !er && (0, jK.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": sr.baf2IslandName,
          children: [uN(ir.switch) && (0, jK.jsx)(vC.n, {
            disabled: "enabled" !== ir.switch,
            onClick: vr,
            children: "tryAgain" === ir.switchLabel ? gr(`${ZN}islandsTryAgain`) : yr.switch > 0 ? Jr("islandsSwitchIn", yr.switch) : gr(`${ZN}islandsSwitch`)
          }), uN(ir.rename) && (0, jK.jsx)(vC.d, {
            disabled: "enabled" !== ir.rename,
            onClick: () => {
              ar("rename")
            },
            children: gr(`${ZN}islandsRename`)
          }), uN(ir.people) && (0, jK.jsx)(vC.d, {
            disabled: "enabled" !== ir.people,
            onClick: () => {
              ar("people")
            },
            children: gr("players" === ir.peopleLabel ? `${ZN}islandsPlayersButton` : `${ZN}islandsInviteButton`)
          }), uN(ir.unshare) && (0, jK.jsx)(vC.d, {
            disabled: "enabled" !== ir.unshare,
            onClick: () => {
              ar("unshare")
            },
            children: gr(`${ZN}islandsStopSharing`)
          }), uN(ir.dismiss) && (0, jK.jsx)(vC.d, {
            disabled: "enabled" !== ir.dismiss,
            onClick: () => {
              Zr(vN(cr, sr), "dismiss"), lr && wr()
            },
            children: gr(`${ZN}islandsDismiss`)
          }), uN(ir.leave) && (0, jK.jsx)(vC.G, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ir.leave,
            onClick: () => {
              ar("leave")
            },
            children: lr && yr.switch > 0 ? Jr("islandsLeaveIn", yr.switch) : gr(`${ZN}islandsLeave`)
          }), uN(ir.delete) && (0, jK.jsx)(vC.G, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ir.delete,
            onClick: () => {
              ar("delete")
            },
            children: yr.change > 0 && ir.deleteWaits ? Jr("islandsDeleteIn", yr.change) : gr(`${ZN}islandsDelete`)
          })]
        })]
      })
    }
    const EN = "buildAFactory2Game:";

    function YN(rr) {
      let {
        invite: Lr,
        actions: tr,
        full: sr,
        maxIslands: Kr,
        waitSeconds: Cr,
        focus: br,
        focused: kr,
        join: Sr,
        decline: Rr,
        t: Nr
      } = rr;
      const [yr, qr] = (0, pr.useState)(!1), Br = (0, pr.useRef)(null);
      XS(yr, Br), (0, pr.useEffect)((() => {
        var rr;
        br && (qr(!0), null === (rr = Br.current) || void 0 === rr || rr.focus(), kr())
      }), [br, kr]);
      const ar = function(rr, Lr, tr, pr, sr) {
          return tr ? {
            join: !1,
            note: {
              key: `${BS}islandsJoinTooMany`,
              params: {
                max: String(pr)
              }
            }
          } : rr.baf2InvitePlayers >= sr ? {
            join: !1,
            note: {
              key: `${BS}islandsJoinFull`
            }
          } : {
            join: Lr.switch,
            note: null
          }
        }(Lr, tr, sr, Kr, 10),
        er = Lr.baf2InviteIsland,
        Zr = Lr.baf2InvitePlayers,
        vr = () => {
          var rr;
          qr(!1), null === (rr = Br.current) || void 0 === rr || rr.focus()
        },
        wr = Cr > 0 && null === ar.note ? Nr(`${EN}islandsJoinIn`, {
          time: wK(Nr, Cr)
        }) : Nr(`${EN}islandsJoin`);
      return (0, jK.jsxs)("li", {
        ref: Br,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...yr ? dS(vr) : {},
        children: [(0, jK.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, jK.jsx)("strong", {
            className: "Baf2IslandName",
            children: er
          })
        }), (0, jK.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: iS(Nr, `${EN}islandsInvitedBy`, {
            owner: Lr.baf2InviteOwner
          })
        }), (0, jK.jsx)(QS, {
          tier: Lr.baf2InviteTier,
          t: Nr
        }), (0, jK.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, jK.jsx)("span", {
            children: 1 === Zr ? Nr(`${EN}islandsPlayersCountOne`) : Nr(`${EN}islandsPlayersCount`, {
              count: String(Zr)
            })
          })
        }), ar.note && (0, jK.jsx)(VS, {
          note: ar.note,
          t: Nr
        }), yr && (0, jK.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: iS(Nr, `${EN}islandsJoinConfirm`, {
            island: er
          })
        }), !yr && (0, jK.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": er,
          children: [(0, jK.jsx)(vC.n, {
            disabled: !ar.join,
            onClick: () => {
              var rr;
              qr(!0), null === (rr = Br.current) || void 0 === rr || rr.focus()
            },
            children: wr
          }), (0, jK.jsx)(vC.d, {
            onClick: Rr,
            children: Nr(`${EN}islandsDecline`)
          })]
        }), yr && (0, jK.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jK.jsx)(vC.n, {
            disabled: !ar.join,
            onClick: Sr,
            children: Nr(`${EN}islandsJoinYes`)
          }), (0, jK.jsx)(vC.d, {
            onClick: vr,
            children: Nr(`${EN}islandsCancel`)
          })]
        })]
      })
    }

    function FN(rr) {
      let {
        invites: Lr,
        actions: tr,
        full: pr,
        maxIslands: sr,
        waitSeconds: Kr,
        focus: Cr,
        focused: br,
        leave: kr,
        declined: Sr,
        t: Rr
      } = rr;
      const Nr = WC();
      return (0, jK.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, jK.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Rr(`${EN}islandsInvitesTitle`)
        }), (0, jK.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Lr.map((rr => {
            const Lr = rr.baf2InviteId;
            return (0, jK.jsx)(YN, {
              invite: rr,
              actions: tr,
              full: pr,
              maxIslands: sr,
              waitSeconds: Kr,
              focus: Cr === Lr,
              focused: br,
              join: () => {
                Nr.send(`baf2coopaccept ${Lr}`), kr()
              },
              decline: () => {
                Nr.send(`baf2coopdecline ${Lr}`), Sr(Lr)
              },
              t: Rr
            }, Lr)
          }))
        })]
      })
    }
    const iN = "buildAFactory2Game:";

    function nN(rr) {
      let {
        cards: Lr,
        activeName: tr,
        canStart: sr,
        waitSeconds: Kr,
        leave: Cr,
        t: br
      } = rr;
      const kr = WC(),
        [Sr, Rr] = (0, pr.useState)(!1),
        [Nr, yr] = (0, pr.useState)(""),
        qr = (0, pr.useRef)(null);
      XS(Sr, qr), (0, pr.useEffect)((() => {
        var rr;
        Sr && (null === (rr = qr.current) || void 0 === rr || rr.focus())
      }), [Sr]);
      const Br = xS(Lr),
        ar = vS(Nr),
        er = wS(ar),
        Zr = () => {
          sr && !er && (kr.send("" === ar || ar === Br ? Gr : `${Gr} ${ar}`), Cr())
        },
        vr = () => {
          var rr;
          Rr(!1), null === (rr = qr.current) || void 0 === rr || rr.focus()
        };
      return (0, jK.jsxs)("li", {
        ref: qr,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Sr ? dS(vr) : {},
        children: [(0, jK.jsx)("strong", {
          className: "Baf2IslandName",
          children: br(`${iN}islandsNewTitle`)
        }), !Sr && (0, jK.jsx)("p", {
          className: "Baf2IslandStats",
          children: br(`${iN}islandsNewNote`)
        }), Sr && (0, jK.jsxs)(jK.Fragment, {
          children: [(0, jK.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: iS(br, `${iN}islandsNewConfirm`, {
              name: tr
            })
          }), (0, jK.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [br(`${iN}islandsNewNameLabel`), (0, jK.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Nr,
              placeholder: Br,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: IS,
              onChange: rr => {
                yr(rr.target.value)
              },
              ...AS(Zr, vr)
            })]
          }), er && (0, jK.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: br(`${iN}islandsNameReserved`)
          })]
        }), (0, jK.jsxs)("div", {
          className: cs()("Baf2IslandButtons", {
            Stacked: Sr
          }),
          children: [(0, jK.jsx)(vC.n, {
            disabled: !sr || Sr && er,
            onClick: () => {
              if (!Sr) return yr(Br), void Rr(!0);
              Zr()
            },
            children: Kr > 0 ? br(`${iN}islandsNewIn`, {
              time: wK(br, Kr)
            }) : br(Sr ? `${iN}islandsNewConfirmButton` : `${iN}islandsNew`)
          }), Sr && (0, jK.jsx)(vC.d, {
            onClick: vr,
            children: br(`${iN}islandsCancel`)
          })]
        })]
      })
    }

    function DN(rr) {
      var Lr, tr;
      let {
        message: sr,
        arrivedAtMs: Kr,
        close: Cr,
        leave: br,
        openSocial: kr
      } = rr;
      const Sr = WC(),
        {
          t: Rr
        } = (0, Hs.z)(),
        Nr = GS(1e3),
        [yr, qr] = (0, pr.useState)(null),
        [Br, ar] = (0, pr.useState)(new Map),
        [er, Zr] = (0, pr.useState)(new Set),
        vr = sr.baf2IslandCards,
        wr = function(rr, Lr, tr, pr) {
          return (null !== rr && void 0 !== rr ? rr : []).filter((rr => Lr + rr.baf2InviteLeftMs > tr && !pr.has(rr.baf2InviteId)))
        }(sr.baf2IslandsInvites, Kr, Nr, er),
        xr = wr.map((rr => rr.baf2InviteId)).join(" "),
        jr = (0, pr.useRef)(null),
        gr = MS(jr);
      hS(), (0, pr.useEffect)((() => {
        var rr, Lr;
        null !== (rr = jr.current) && void 0 !== rr && rr.contains(document.activeElement) || (null === (Lr = jr.current) || void 0 === Lr || Lr.focus())
      }), [sr, xr]), (0, pr.useEffect)((() => {
        ar((rr => function(rr, Lr, tr, pr) {
          const sr = new Map;
          for (const Kr of Lr) {
            const Lr = rr.get(Kr.baf2IslandId);
            Lr && (void 0 !== Lr.untilGone || pr < Lr.answer) && HS(Lr, Kr, tr) && sr.set(Kr.baf2IslandId, Lr)
          }
          return sr.size === rr.size ? rr : sr
        }(rr, sr.baf2IslandCards, Date.now(), sr.baf2IslandsAnswered)))
      }), [sr]);
      const cr = ZS(Kr, sr.baf2IslandsWaitMs, Nr),
        lr = sr.baf2IslandsBlocked,
        fr = lS(lr, cr),
        ur = function(rr, Lr) {
          const tr = lS(rr, 0);
          return {
            switch: tr.switch ? Lr : 0,
            change: tr.change ? Lr : 0
          }
        }(lr, cr),
        Hr = vr.length >= sr.baf2IslandsMax,
        Er = vr.length > 0,
        Yr = function(rr, Lr, tr) {
          return rr + Math.max(0, tr - Lr)
        }(sr.baf2IslandsNowMs, Kr, Nr),
        Fr = null !== (Lr = null === (tr = vr.find((rr => rr.baf2IslandActive))) || void 0 === tr ? void 0 : tr.baf2IslandName) && void 0 !== Lr ? Lr : "",
        ir = function(rr) {
          const Lr = rr.filter(TS).length;
          return Lr <= 1 && Lr < rr.length
        }(vr),
        nr = !0 === sr.baf2IslandsCoop,
        Dr = function(rr, Lr) {
          const tr = rr.find((rr => rr.baf2IslandActive)),
            pr = null === tr || void 0 === tr ? void 0 : tr.baf2IslandCoop;
          return tr && "member" === (null === pr || void 0 === pr ? void 0 : pr.baf2CoopRole) ? {
            key: `${BS}islandsKeepOwnMember`,
            names: {
              owner: pr.baf2CoopOwner,
              island: tr.baf2IslandName
            }
          } : {
            key: Lr ? `${BS}islandsKeepOwn` : `${BS}islandsKeepOwnSolo`
          }
        }(vr, nr),
        [Tr, Jr] = (0, pr.useState)(null);
      (0, pr.useEffect)((() => {
        void 0 !== sr.baf2IslandsFocusInvite && Jr(sr.baf2IslandsFocusInvite)
      }), [sr]);
      const Wr = (0, pr.useCallback)((() => {
          Jr(null)
        }), []),
        Pr = yr ? vr.find((rr => rr.baf2IslandId === yr.id)) : void 0,
        or = yr && Pr && "hidden" !== JS(Pr, fr, ir, Hr, nr, lr)[yr.mode] ? yr : null;
      return (0, jK.jsx)(ZC.d, {
        close: Cr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jK.jsxs)("section", {
          ref: jr,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: gr ? {
            marginTop: `${gr.marginTop}px`,
            maxHeight: `${gr.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              children: [(0, jK.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Rr(`${iN}islandsTitle`)
              }), Er && (0, jK.jsx)("p", {
                children: Rr(`${iN}islandsSubtitle`, {
                  count: String(vr.length),
                  max: String(sr.baf2IslandsMax)
                })
              })]
            }), (0, jK.jsx)(vC.i, {
              ariaLabel: Rr(`${iN}islandsClose`),
              onClick: Cr
            })]
          }), (0, jK.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== lr && (0, jK.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: iS(Rr, jS(lr, gS(vr)), {
                island: Fr
              })
            }), Er && wr.length > 0 && (0, jK.jsx)(FN, {
              invites: wr,
              actions: fr,
              full: Hr,
              maxIslands: sr.baf2IslandsMax,
              waitSeconds: ur.switch,
              focus: Tr,
              focused: Wr,
              leave: br,
              declined: rr => {
                Zr((Lr => new Set(Lr).add(rr)))
              },
              t: Rr
            }), Er && (0, jK.jsxs)(jK.Fragment, {
              children: [Hr && (0, jK.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Rr(`${iN}islandsFull`, {
                  max: String(sr.baf2IslandsMax)
                })
              }), (0, jK.jsx)("p", {
                className: "Baf2IslandsNote",
                children: iS(Rr, Dr.key, Dr.names)
              }), (0, jK.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [vr.map((rr => {
                  const Lr = rr.baf2IslandId;
                  return (0, jK.jsx)(HN, {
                    card: rr,
                    keepOwn: ir,
                    coopOn: nr,
                    openSocial: kr,
                    blocked: lr,
                    maxIslands: sr.baf2IslandsMax,
                    serverNowMs: Yr,
                    nowMs: Nr,
                    actions: fr,
                    full: Hr,
                    waits: ur,
                    answered: sr.baf2IslandsAnswered,
                    mode: (null === or || void 0 === or ? void 0 : or.id) === Lr ? or.mode : null,
                    setMode: rr => {
                      qr(null === rr ? null : {
                        id: Lr,
                        mode: rr
                      })
                    },
                    pending: HS(Br.get(Lr), rr, Nr),
                    onSent: (tr, pr) => {
                      ar((sr => {
                        const Kr = {
                          atMs: Date.now(),
                          from: rr.baf2IslandName,
                          answer: tr
                        };
                        return new Map(sr).set(Lr, pr ? {
                          ...Kr,
                          untilGone: pr
                        } : Kr)
                      }))
                    },
                    leave: br,
                    switchTo: () => {
                      Sr.send(`baf2islandswitch ${Lr}`), br()
                    },
                    t: Rr
                  }, Lr)
                })), !Hr && (0, jK.jsx)(nN, {
                  cards: vr,
                  activeName: Fr,
                  canStart: fr.change,
                  waitSeconds: ur.change,
                  leave: br,
                  t: Rr
                })]
              })]
            })]
          })]
        })
      })
    }
    var TN = tr(4556);
    const JN = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        ML: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      WN = Object.keys(JN),
      PN = new Set([...Object.keys(GL), ...[...DL.Press.recipes, ...DL["Wire Mill"].recipes].map((rr => rr.output))]),
      oN = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      ON = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      AN = / Bar$|Alloy$/,
      dN = /Porkchop|Beef|Mutton|Venison|Steak/,
      IN = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const XN = (0, pr.memo)((function(rr) {
      let {
        item: Lr,
        name: tr,
        amount: pr,
        selected: sr,
        small: Kr,
        onPick: Cr
      } = rr;
      return (0, jK.jsxs)("button", {
        type: "button",
        className: cs()("Baf2TermTile", {
          On: sr,
          Small: Kr
        }),
        "aria-label": `${tr}: ${pr}`,
        "aria-pressed": sr,
        onClick: () => {
          Cr(Lr)
        },
        children: [(0, jK.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, jK.jsx)(Ys.b, {
            itemName: Lr,
            amount: 0
          })
        }), (0, jK.jsx)("span", {
          className: "Baf2TermCount",
          children: ZK(pr, 1e4)
        }), !Kr && (0, jK.jsx)("span", {
          className: "Baf2TermName",
          children: tr
        })]
      })
    }));

    function MN(rr) {
      let {
        store: Lr,
        close: tr,
        send: sr
      } = rr;
      const {
        t: Kr
      } = (0, Hs.z)(), {
        isTouchScreen: Cr
      } = (0, ws.q)(["isTouchScreen"]);
      ! function(rr) {
        const [Lr, tr] = (0, pr.useState)(rr.version);
        (0, pr.useEffect)((() => (tr(rr.version), rr.subscribe((() => {
          tr(rr.version)
        })))), [rr])
      }(Lr);
      const [br, kr] = (0, pr.useState)("all"), [Sr, Rr] = (0, pr.useState)(!1), [Nr, yr] = (0, pr.useState)(""), [qr, Br] = (0, pr.useState)(""), [ar, er] = (0, pr.useState)(null), [Zr, vr] = (0, pr.useState)(!1), [wr, xr, jr] = function() {
        const rr = (0, pr.useRef)(null),
          [Lr, tr] = (0, pr.useState)(!1),
          sr = () => {
            const Lr = rr.current;
            tr(null !== Lr && Lr.scrollLeft + Lr.clientWidth < Lr.scrollWidth - 1)
          };
        return (0, pr.useEffect)(sr), (0, pr.useEffect)((() => {
          const Lr = rr.current;
          if (!Lr) return;
          const tr = new ResizeObserver(sr);
          return tr.observe(Lr), () => {
            tr.disconnect()
          }
        }), []), [rr, Lr, sr]
      }(), gr = (0, pr.useMemo)((() => new Map), [Kr]), cr = rr => {
        let Lr = gr.get(rr);
        return void 0 === Lr && (Lr = function(rr, Lr) {
          const tr = /^(.+) \((.+)\)$/.exec(rr);
          return tr ? Lr(tr[2], tr[1]) : rr
        }((0, tK.g)(Kr, rr), ((rr, Lr) => Kr("buildAFactory2Game:terminalTileKind", {
          kind: rr,
          base: Lr
        }))), gr.set(rr, Lr)), Lr
      }, lr = Lr.isReadOnly(), fr = Zr && !lr, ur = Lr.recent(), Hr = Lr.items(), Er = qr.trim().toLowerCase(), Yr = fr ? Lr.heldItems(ar) : ("recent" === br ? ur : Hr).filter((rr => {
        const Lr = cr(rr);
        return ("all" === br || "recent" === br || function(rr) {
          return RK(rr) ? "farm" : oN.test(rr) ? "nuclear" : AN.test(rr) ? "bars" : dN.test(rr) ? "farm" : ON.test(rr) ? "ML" : PN.has(rr) ? "parts" : IN.test(rr) ? "farm" : "other"
        }(rr) === br) && ("" === Er || Lr.toLowerCase().includes(Er)) && ("" === Nr || Lr.toUpperCase().startsWith(Nr))
      })), Fr = new Set(Hr.map((rr => cr(rr).charAt(0).toUpperCase()))), ir = rr => fr ? Lr.heldAmount(rr) : Lr.amount(rr), nr = !fr && "recent" !== br && ur.length > 0, Dr = function(rr, Lr) {
        return null !== rr && Lr.includes(rr) ? rr : null
      }(ar, nr ? [...Yr, ...ur] : Yr), Tr = null === Dr ? 0 : Lr.amount(Dr), Jr = null === Dr ? 0 : ir(Dr), Wr = (0, pr.useCallback)((rr => {
        er((Lr => Lr === rr ? null : rr))
      }), []), Pr = rr => Jr > 0 || fr && null === Dr && "fill" === rr && Yr.length > 0, or = fr ? [
        ["one", Kr("buildAFactory2Game:terminalStoreOne")],
        ["stack", Kr("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Kr(null === Dr ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Kr("buildAFactory2Game:terminalTakeOne")],
        ["stack", Kr("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Kr("buildAFactory2Game:terminalFill")]
      ], Or = fr ? Kr("buildAFactory2Game:terminalStoreEmpty") : "" !== Nr ? Kr("buildAFactory2Game:terminalEmptyLetter", {
        letter: Nr
      }) : "" !== Er ? Kr("buildAFactory2Game:terminalEmptySearch", {
        query: qr
      }) : Kr("buildAFactory2Game:terminalEmpty");
      return (0, jK.jsx)(ZC.d, {
        close: tr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, jK.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              children: [(0, jK.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Kr(Lr.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, jK.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, jK.jsx)("span", {
                  className: cs()({
                    Off: fr
                  }),
                  children: Kr("buildAFactory2Game:terminalSubtitle", {
                    count: String(Lr.siloCount())
                  })
                }), !lr && (0, jK.jsx)("span", {
                  className: cs()({
                    Off: !fr
                  }),
                  children: Kr("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !lr && (0, jK.jsx)(TN.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Kr("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Kr("buildAFactory2Game:terminalModeStore")
              }],
              value: fr ? "store" : "take",
              onChange: rr => {
                vr("store" === rr), er(null)
              },
              ariaLabel: Kr("buildAFactory2Game:terminalModes")
            }), (0, jK.jsx)(vC.i, {
              onClick: tr
            })]
          }), (0, jK.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, jK.jsxs)("div", {
              className: cs()("Baf2TermTools", {
                Hidden: fr
              }),
              children: [(0, jK.jsx)("div", {
                ref: wr,
                className: cs()("Baf2TermChips", {
                  MoreRight: xr
                }),
                onScroll: jr,
                children: Sr ? (0, jK.jsxs)(jK.Fragment, {
                  children: [(0, jK.jsx)("button", {
                    type: "button",
                    "aria-label": Kr("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Rr(!1), yr("")
                    },
                    children: "\u2190"
                  }), [...Fr].sort().map((rr => (0, jK.jsx)("button", {
                    type: "button",
                    className: cs()({
                      On: Nr === rr
                    }),
                    onClick: () => {
                      yr(Nr === rr ? "" : rr)
                    },
                    children: rr
                  }, rr)))]
                }) : (0, jK.jsxs)(jK.Fragment, {
                  children: [(0, jK.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Rr(!0)
                    },
                    children: Kr("buildAFactory2Game:terminalLetters")
                  }), WN.map((rr => (0, jK.jsx)("button", {
                    type: "button",
                    className: cs()({
                      On: br === rr
                    }),
                    onClick: () => {
                      kr(rr)
                    },
                    children: Kr(JN[rr])
                  }, rr)))]
                })
              }), !Cr && (0, jK.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: qr,
                placeholder: Kr("buildAFactory2Game:terminalSearch"),
                "aria-label": Kr("buildAFactory2Game:terminalSearch"),
                onChange: rr => {
                  Br(rr.target.value)
                },
                onKeyDown: rr => {
                  rr.stopPropagation()
                }
              }), (0, jK.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Kr("buildAFactory2Game:terminalResort"),
                title: Kr("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Lr.resort()
                },
                children: "\u21c5"
              })]
            }), nr && (0, jK.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, jK.jsx)("span", {
                children: Kr(JN.recent)
              }), ur.map((rr => (0, jK.jsx)(XN, {
                item: rr,
                name: cr(rr),
                amount: Lr.amount(rr),
                selected: Dr === rr,
                small: !0,
                onPick: Wr
              }, rr)))]
            }), (0, jK.jsx)("div", {
              className: "Baf2TermTiles",
              children: Yr.length > 0 ? Yr.map((rr => (0, jK.jsx)(XN, {
                item: rr,
                name: cr(rr),
                amount: ir(rr),
                selected: Dr === rr,
                onPick: Wr
              }, rr))) : (0, jK.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Or
              })
            }), (0, jK.jsxs)("div", {
              className: cs()("Baf2TermActions", {
                Hidden: fr && 0 === Yr.length
              }),
              children: [(0, jK.jsx)("span", {
                className: "Baf2TermPicked",
                children: lr ? (0, jK.jsxs)(jK.Fragment, {
                  children: [null !== Dr && Tr > 0 ? cr(Dr) : Kr("buildAFactory2Game:terminalVisiting"), (0, jK.jsx)("small", {
                    children: Kr("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Dr ? (0, jK.jsxs)(jK.Fragment, {
                  children: [cr(Dr), (0, jK.jsx)("small", {
                    children: Kr("buildAFactory2Game:terminalStored", {
                      amount: Tr.toLocaleString()
                    })
                  })]
                }) : Kr(fr ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !lr && or.map((rr => {
                let [tr, pr] = rr;
                const Kr = "fill" === tr ? vC.j : vC.d;
                return (0, jK.jsx)(Kr, {
                  className: "Baf2TermTake",
                  disabled: !Pr(tr),
                  onClick: () => {
                    (rr => {
                      Pr(rr) && sr(null === Dr ? Lr.putAll() : fr ? Lr.put(rr, Dr) : Lr.take(rr, Dr))
                    })(tr)
                  },
                  children: pr
                }, tr)
              }))]
            })]
          })]
        })
      })
    }

    function hN(rr) {
      let {
        kind: Lr,
        icon: tr,
        label: pr,
        number: sr,
        preview: Kr,
        note: Cr,
        tone: br = null,
        share: kr,
        onExplain: Sr
      } = rr;
      return (0, jK.jsxs)("button", {
        type: "button",
        className: cs()("NxLane", Lr, {
          Warn: "warn" === br,
          Danger: "danger" === br
        }),
        onClick: Sr,
        children: [(0, jK.jsxs)("span", {
          className: "NxLaneHead",
          children: [tr, (0, jK.jsx)("span", {
            className: "NxLaneLabel",
            children: pr
          })]
        }), (0, jK.jsxs)("span", {
          className: "NxLaneNum",
          children: [sr, Kr && (0, jK.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Kr]
          })]
        }), (0, jK.jsx)("span", {
          className: "NxLaneNote",
          children: Cr
        }), void 0 !== kr && (0, jK.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, kr)) + "%"
          }
        })]
      })
    }

    function mN(rr) {
      let {
        kind: Lr,
        step: tr,
        short: pr,
        planned: sr
      } = rr;
      return (0, jK.jsx)("i", {
        className: cs()("NxPipe", Lr, `Step${tr}`, {
          Short: pr,
          Planned: sr
        }),
        "aria-hidden": "true"
      })
    }

    function GN(rr) {
      let {
        max: Lr,
        bands: tr,
        ticks: pr,
        now: sr,
        settle: Kr,
        settleTone: Cr,
        onExplain: br
      } = rr;
      const kr = rr => Math.max(0, Math.min(Lr, rr)) / Lr * 100 + "%";
      let Sr = 0;
      return (0, jK.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: br,
        children: [(0, jK.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [tr.map((rr => {
            const Lr = {
              bottom: kr(Sr),
              height: `calc(${kr(rr.upTo)} - ${kr(Sr)})`
            };
            return Sr = rr.upTo, (0, jK.jsx)("i", {
              className: cs()("NxGaugeBand", rr.kind),
              style: Lr
            }, rr.kind)
          })), null !== sr && (0, jK.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: kr(sr)
            }
          }), void 0 !== Kr && null !== Kr && (0, jK.jsx)("i", {
            className: cs()("NxGaugeSettle", {
              Bad: "bad" === Cr
            }),
            style: {
              bottom: kr(Kr)
            }
          })]
        }), (0, jK.jsx)("span", {
          className: "NxGaugeTicks",
          children: pr.map((rr => (0, jK.jsx)("small", {
            style: {
              bottom: kr(rr)
            },
            children: rr
          }, rr)))
        })]
      })
    }

    function QN(rr) {
      const [Lr, tr] = (0, pr.useState)(null), [sr, Kr] = (0, pr.useState)((() => {
        try {
          return null === window.localStorage.getItem(rr)
        } catch {
          return !1
        }
      })), Cr = (0, pr.useRef)(null);
      (0, pr.useEffect)((() => () => {
        null !== Cr.current && clearTimeout(Cr.current)
      }), []);
      const br = (0, pr.useCallback)((Lr => {
          tr(Lr), Kr(!1);
          try {
            window.localStorage.setItem(rr, "1")
          } catch {}
          null !== Cr.current && clearTimeout(Cr.current), Cr.current = setTimeout((() => {
            Cr.current = null, tr(null)
          }), 5e3)
        }), [rr]),
        kr = (0, pr.useCallback)(((Lr, tr) => {
          const pr = `${rr}:${Lr}`;
          try {
            if (null !== window.localStorage.getItem(pr)) return;
            window.localStorage.setItem(pr, "1")
          } catch {
            return
          }
          br(tr)
        }), [br, rr]);
      return {
        explained: Lr,
        hinting: sr,
        explain: br,
        explainOnce: kr
      }
    }

    function VN(rr) {
      let {
        text: Lr,
        tone: tr,
        explained: pr
      } = rr;
      return (0, jK.jsxs)("p", {
        className: cs()("NxStatus", null === pr ? tr : "Explain"),
        "aria-live": "polite",
        children: [null !== pr && (0, jK.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== pr && void 0 !== pr ? pr : Lr]
      })
    }
    const zN = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function UN(rr, Lr) {
      const tr = Number(rr[Lr]);
      return 1 === tr || 2 === tr || 3 === tr ? tr : 0
    }

    function ry(rr) {
      return !!vk("reactor", rr.baf2RxNeed) || void 0 !== rr.baf2RxLayout && rr.baf2RxNeed.some((rr => {
        let [Lr, tr] = rr;
        return tr > 0 && zN.includes(Lr)
      }))
    }
    const Ly = "buildAFactory2Game:";

    function ty(rr) {
      let {
        status: Lr,
        store: tr,
        busy: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)();
      return function(rr) {
        return 0 !== (rr.baf2RxFlags & aL) && (!rr.baf2RxFormed || void 0 !== rr.baf2RxLayout)
      }(Lr) ? (0, jK.jsx)(vC.j, {
        disabled: !ry(Lr) || pr,
        onClick: () => {
          tr.tap("fill", (() => {
            tr.send("fill")
          }))
        },
        children: sr(void 0 !== Lr.baf2RxLayout ? `${Ly}rxFillLayout` : `${Ly}rxFill`)
      }) : null
    }

    function py(rr) {
      let {
        status: Lr,
        store: tr,
        readOnly: sr,
        bare: Kr = !1
      } = rr;
      const {
        t: Cr
      } = (0, Hs.z)(), br = Lr.baf2RxLayout, [kr, Sr, Rr] = Lr.baf2RxDims, Nr = (0, pr.useMemo)((() => {
        if (void 0 === br) return 0;
        const rr = Uint8Array.from(br, ((rr, Lr) => UN(br, Lr)));
        return Qb([kr - 2, Sr - 2, Rr - 2], rr).max
      }), [br, kr, Sr, Rr]);
      return void 0 === br ? null : (0, jK.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Kr && (0, jK.jsx)("span", {
          className: "Baf2RxHint",
          children: Cr(`${Ly}rxLayoutLine`, {
            amount: fk(Nr)
          })
        }), !sr && (0, jK.jsx)(vC.d, {
          onClick: () => {
            tr.send("layout", 0)
          },
          children: Cr(`${Ly}rxLayoutHide`)
        })]
      })
    }
    const sy = "buildAFactory2Game:",
      Ky = {
        off: {
          colour: "#6b717c",
          rows: ["........", "........", ".oo..oo.", "........", "........", "..oooo..", "........", "........"]
        },
        calm: {
          colour: "#5aa9ff",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", ".o....o.", "..oooo..", "........", "........"]
        },
        warm: {
          colour: "#ffb020",
          rows: ["........", ".oo..oo.", ".oo..oo.", "........", "........", ".oooooo.", "........", "........"]
        },
        hot: {
          colour: "#ff7a2b",
          rows: [".......w", "oo....ow", ".oo..oo.", "........", "..oooo..", ".o....o.", "........", "........"]
        },
        alarm: {
          colour: "#ff3b30",
          rows: ["o......o", ".oo..oo.", ".oo..oo.", "........", "..oooo..", "..o..o..", "..oooo..", "........"]
        }
      };

    function Cy(rr) {
      let {
        id: Lr,
        title: tr,
        body: pr,
        bodyParams: sr,
        yes: Kr,
        cancel: Cr,
        confirm: br
      } = rr;
      const {
        t: kr
      } = (0, Hs.z)();
      return (0, jK.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Lr,
        children: [(0, jK.jsx)("h3", {
          id: Lr,
          children: kr(tr)
        }), (0, jK.jsx)("p", {
          children: kr(pr, sr)
        }), (0, jK.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, jK.jsx)(vC.e, {
            onClick: Cr,
            children: kr(`${sy}rxCancel`)
          }), (0, jK.jsx)(vC.F, {
            onClick: br,
            children: kr(Kr)
          })]
        })]
      })
    }

    function by(rr) {
      const [Lr, tr] = (0, pr.useState)((() => rr.get()));
      return (0, pr.useEffect)((() => (tr(rr.get()), rr.subscribe((() => {
        tr(rr.get())
      })))), [rr]), Lr
    }

    function ky(rr) {
      let {
        kind: Lr,
        cap: tr,
        busy: sr = !1,
        whyNot: Kr = null,
        apart: Cr
      } = rr;
      const {
        t: br
      } = (0, Hs.z)(), [kr, Sr] = (0, pr.useState)(!1), Rr = null !== Kr, Nr = (0, pr.useRef)(null);
      if ((0, pr.useEffect)((() => {
          Rr && Sr(!1)
        }), [Rr]), (0, pr.useLayoutEffect)((() => {
          var rr;
          const Lr = null === (rr = Nr.current) || void 0 === rr ? void 0 : rr.firstElementChild;
          Rr ? null === Lr || void 0 === Lr || Lr.setAttribute("aria-disabled", "true") : sr || null === Lr || void 0 === Lr || Lr.removeAttribute("aria-disabled")
        })), !kr || Rr) return (0, jK.jsx)("span", {
        ref: Nr,
        className: "Baf2RxApartWrap",
        children: (0, jK.jsx)(vC.e, {
          disabled: sr,
          className: cs()({
            Baf2RxNotYet: Rr
          }),
          onClick: () => {
            Kr ? Kr() : Sr(!0)
          },
          children: br(`${sy}rxApart`)
        })
      });
      const yr = "battery" === Lr,
        qr = void 0 === tr ? `${sy}batApartConfirmBodyPlan` : `${sy}batApartConfirmBody`;
      return (0, jK.jsx)(Cy, {
        id: `baf2ApartTitle_${Lr}`,
        title: yr ? `${sy}batApartConfirmTitle` : `${sy}rxApartConfirmTitle`,
        body: yr ? qr : `${sy}rxApartConfirmBody`,
        bodyParams: void 0 === tr ? void 0 : {
          cap: tr
        },
        yes: `${sy}rxApart`,
        cancel: () => {
          Sr(!1)
        },
        confirm: () => {
          Sr(!1), Cr()
        }
      })
    }

    function Sy(rr) {
      let {
        mood: Lr,
        big: tr
      } = rr;
      const pr = Ky[Lr],
        sr = [];
      return pr.rows.forEach(((rr, Lr) => {
        for (let tr = 0; tr < rr.length; tr++) "." !== rr[tr] && sr.push((0, jK.jsx)("rect", {
          x: tr + 1,
          y: Lr + 1,
          width: 1,
          height: 1,
          fill: "w" === rr[tr] ? "#8fd3ff" : pr.colour
        }, `${tr},${Lr}`))
      })), (0, jK.jsxs)("svg", {
        className: cs()("Baf2RxFace", {
          Big: tr,
          Alarm: "alarm" === Lr
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, jK.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, jK.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), sr]
      })
    }

    function Ry(rr) {
      return eK(rr, "+").replace("+", "")
    }

    function Ny(rr) {
      let {
        kind: Lr,
        dims: tr,
        cap: pr,
        disabled: sr,
        compact: Kr,
        resize: Cr
      } = rr;
      const {
        t: br
      } = (0, Hs.z)(), {
        min: kr,
        max: Sr
      } = Ot(Lr), Rr = Math.min(pr, Sr), Nr = [`${sy}rxWide`, `${sy}rxTall`, `${sy}rxDeep`], yr = {
        w: String(tr[0]),
        h: String(tr[1]),
        d: String(tr[2]),
        blocks: String(lk(Lr, tr))
      };
      return (0, jK.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, jK.jsx)("div", {
          className: "Baf2RxSteppers",
          children: tr.map(((rr, Lr) => {
            const Kr = pr => {
                const sr = [tr[0], tr[1], tr[2]];
                sr[Lr] = rr + pr, Cr(sr)
              },
              yr = rr >= Rr;
            return (0, jK.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, jK.jsx)("button", {
                type: "button",
                "aria-label": br(`${sy}rxSmaller`),
                disabled: sr || rr <= kr,
                onClick: () => {
                  Kr(-1)
                },
                children: "\u2212"
              }), (0, jK.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [rr, (0, jK.jsx)("small", {
                  children: br(Nr[Lr])
                })]
              }), (0, jK.jsx)("button", {
                type: "button",
                "aria-label": br(`${sy}rxBigger`),
                disabled: sr || yr,
                onClick: () => {
                  Kr(1)
                },
                children: yr && pr < Sr ? "\ud83d\udd12" : "+"
              })]
            }, Nr[Lr])
          }))
        }), !Kr && (0, jK.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Lr ? br(`${sy}rxSizeLine`, {
            ...yr,
            water: String(ck(tr))
          }) : br(`${sy}batSizeLine`, yr)
        })]
      })
    }

    function yy(rr) {
      let {
        on: Lr,
        label: tr,
        disabled: pr,
        locked: sr,
        pending: Kr,
        toggle: Cr
      } = rr;
      return (0, jK.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Lr,
        disabled: pr,
        "aria-disabled": sr || void 0,
        className: cs()("Baf2RxSwitch", {
          On: Lr,
          Locked: sr,
          Pending: Kr
        }),
        onClick: Cr,
        children: [(0, jK.jsx)("span", {
          className: "Baf2RxKnob"
        }), tr]
      })
    }
    const qy = "buildAFactory2Game:",
      By = .95;

    function ay(rr, Lr) {
      return 0 !== (rr.baf2RxFlags & Lr)
    }

    function ey(rr) {
      return "cryo" === rr ? zr.p : zr.s
    }

    function Zy(rr) {
      var Lr, tr, pr, sr, Kr, Cr, br, kr, Sr;
      return rr.baf2RxCryo ? {
        oq: "cryo",
        usePerS: null !== (sr = rr.baf2RxCryoUse) && void 0 !== sr ? sr : 0,
        needPerS: null !== (Kr = rr.baf2RxCryoNeed) && void 0 !== Kr ? Kr : 0,
        inPerS: null !== (Cr = rr.baf2RxCryoIn) && void 0 !== Cr ? Cr : 0,
        stored: null !== (br = rr.baf2RxCryoStored) && void 0 !== br ? br : 0,
        makersShort: null !== (kr = rr.baf2RxMixersShort) && void 0 !== kr ? kr : 0,
        waterBeside: null !== (Sr = rr.baf2RxWaterUse) && void 0 !== Sr ? Sr : 0,
        pct: rr.baf2RxWater
      } : {
        oq: "water",
        usePerS: null !== (Lr = rr.baf2RxWaterUse) && void 0 !== Lr ? Lr : 0,
        needPerS: null !== (tr = rr.baf2RxWaterNeed) && void 0 !== tr ? tr : 0,
        inPerS: rr.baf2RxWaterIn,
        stored: rr.baf2RxWaterStored,
        makersShort: null !== (pr = rr.baf2RxCondensersShort) && void 0 !== pr ? pr : 0,
        waterBeside: 0,
        pct: rr.baf2RxWater
      }
    }

    function vy(rr) {
      const Lr = "running" === rr.baf2RxState || "idle" === rr.baf2RxState;
      return rr.baf2RxFormed && rr.baf2RxTarget !== rr.baf2RxThrottle && Lr ? wy(rr, rr.baf2RxTarget) : null
    }

    function wy(rr, Lr) {
      const [tr, pr, sr, , , , Kr, , Cr] = rr.baf2RxStats, br = ay(rr, qL), kr = Zy(rr), Sr = kr.pct / 100, {
        gen: Rr,
        out: Nr,
        load: yr
      } = function(rr, Lr, tr, pr) {
        const sr = tr ? db : 1,
          Kr = Math.min(rr.fuelHeat * sr * Math.max(0, Math.min(1, Lr)), rr.size * sr);
        return {
          gen: Kr,
          out: Kr,
          load: bk(Kr, rr.cooling, pr)
        }
      }({
        fuelHeat: tr,
        cooling: pr,
        size: sr
      }, Lr / 100, br, Sr), qr = Sk(Kr || Gb(...rr.baf2RxDims)), Br = rr.baf2RxHeat, ar = Math.abs(yr - Br), er = function(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zr.s;
        const Kr = tr ? db : 1,
          Cr = Math.min(rr.fuelHeat * Kr * Lr / 100, rr.size * Kr),
          br = Cr,
          kr = rr.fuelHeat * Kr,
          Sr = rr.cooling * Ck(pr.pct / 100),
          Rr = kr > 0 && Sr < rr.size * Kr ? Math.floor(100 * Sr / kr) : 100,
          Nr = Cr * sr - pr.inPerS;
        return {
          out: br,
          hotAbove: Rr >= 100 ? null : Math.max(0, Rr),
          waterSecs: pr.pct >= 100 && Nr > 1e-6 ? Math.max(0, pr.stored) / Nr : null
        }
      }({
        fuelHeat: tr,
        cooling: pr,
        size: sr
      }, Lr, br, {
        pct: kr.pct,
        inPerS: kr.inPerS,
        stored: kr.stored
      }, ey(kr.oq));
      return {
        pct: Lr,
        out: Nr,
        coolPerS: Rr * ey(kr.oq),
        pelletsPerMin: Cr > 0 ? Nr / Cr * 60 : 0,
        settle: yr,
        settleS: ar > 2 ? qr * Math.log(ar / 2) : 0,
        overheatS: yr > 100 && Br < 100 ? qr * Math.log((yr - Br) / (yr - 100)) : null,
        hotAbove: er.hotAbove,
        coolantSecs: er.waterSecs
      }
    }

    function xy(rr) {
      return rr.baf2RxThrottle <= 0 && "running" !== rr.baf2RxState ? 0 : wy(rr, rr.baf2RxTarget).pelletsPerMin / 60
    }

    function jy(rr, Lr) {
      if (rr <= 0 || Lr <= 0) return 0;
      const tr = rr / Lr;
      return tr < .25 ? 1 : tr < .5 ? 2 : tr < .8 ? 3 : 4
    }

    function gy(rr, Lr) {
      const tr = {};
      for (const [pr, sr] of Object.entries(Lr.params)) tr[pr] = "time" === pr ? wK(rr, sr) : "amount" === pr ? fk(sr) : String(Math.round(sr));
      return rr(Lr.key, tr)
    }

    function cy(rr, Lr) {
      return {
        key: `${qy}${rr}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Lr
      }
    }

    function ly(rr) {
      var Lr;
      const tr = ay(rr, qL),
        pr = "running" === rr.baf2RxState,
        sr = qk(rr),
        Kr = rr.baf2RxHeat;
      var Cr;
      if (pr && Kr > Ob) return {
        key: null !== (Cr = sr.fix) && void 0 !== Cr ? Cr : `${qy}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const br = pr ? wy(rr, rr.baf2RxTarget).coolantSecs : null,
        kr = "cryo" === Zy(rr).oq;
      if (null !== br && br >= 1 && br <= 30) return cy(kr ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Sr = hb(Gb(...rr.baf2RxDims)).waste,
        Rr = pr ? wk(rr, Sr, xy(rr)).fullInS : null;
      if (null !== Rr && Rr <= 120 && rr.baf2RxWaste >= .5 * Sr) return cy("rxWarnWaste", "warn");
      if (null !== br && br >= 1) return cy(kr ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: br
      });
      const Nr = "noWater" === rr.baf2RxState && Kr > Ob;
      if (rr.baf2RxDamage >= 1 && !Nr) return cy("rxDamagedHeals", "warn", {
        pct: rr.baf2RxDamage
      });
      if (rr.baf2RxCryoCut) return cy("rxFix_cryoCut", "warn");
      const yr = Zy(rr);
      if ("noWater" === rr.baf2RxState && "cryo" === yr.oq) return cy("noWater" === rr.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const qr = sr.fix === `${qy}rxFix_scramCool` || "idle" === rr.baf2RxState && rr.baf2RxTarget <= 0;
      if (qr && rr.baf2RxFuel <= 0) return cy("rxFix_noFuel", "warn");
      if (qr && rr.baf2RxWaterIn <= 0 && (null !== (Lr = rr.baf2RxCryoIn) && void 0 !== Lr ? Lr : 0) <= 0) return cy("rxFix_noWater", "warn");
      const Br = sr.fix === `${qy}rxFix_scramCool` ? ak(rr) : null;
      if (null !== Br) return {
        key: Br.key,
        params: {
          amount: Br.amount
        },
        tone: "info"
      };
      if ("running" !== rr.baf2RxState && "idle" !== rr.baf2RxState && null !== sr.fix) return {
        key: sr.fix,
        params: {},
        tone: "scram" === rr.baf2RxState ? "info" : Nr ? "bad" : "warn"
      };
      var ar;
      if ("idle" === rr.baf2RxState && rr.baf2RxTarget <= 0) return {
        key: null !== (ar = sr.fix) && void 0 !== ar ? ar : `${qy}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const er = rr.baf2RxCryoStarved;
      if ("cryo" === yr.oq && er && yr.needPerS > 0 && yr.usePerS < By * yr.needPerS) return cy("noWater" === er ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Zr = "cryo" === yr.oq,
        vr = yr.needPerS > 0 && yr.usePerS < By * yr.needPerS;
      if (Zr ? vr || yr.makersShort > 0 && yr.pct < 100 : yr.pct < 100) {
        const Lr = Zr && vr ? Math.floor(100 * yr.usePerS / yr.needPerS) : Math.min(100, yr.pct);
        if (yr.makersShort > 0) {
          return cy(`${Zr?"rxCryoShortLine":"rxWaterShortLine"}${1===yr.makersShort?"One":""}${!Zr&&rr.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Lr,
            count: yr.makersShort
          })
        }
        return cy(Zr ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Lr
        })
      }
      const wr = function(rr) {
        const [Lr, tr, pr] = rr.baf2RxStats, sr = Zy(rr), Kr = kk({
          fuelHeat: Lr,
          cooling: tr,
          size: pr
        }, "cryo" === sr.oq ? zr.g : 1, !0);
        return Math.max(0, Kr * ey(sr.oq) - sr.inPerS)
      }(rr);
      if (tr && wr > 0) return cy("cryo" === yr.oq ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(wr)
      });
      if (Kr >= sk) return cy("rxHotLine", "warn");
      const xr = wy(rr, rr.baf2RxTarget);
      var jr;
      if (null !== xr.overheatS) return cy("rxWillOverheat", "bad", {
        pct: rr.baf2RxTarget,
        time: xr.overheatS,
        safe: null !== (jr = xr.hotAbove) && void 0 !== jr ? jr : 100
      });
      if (Math.abs(xr.settle - Kr) >= 3) return cy("rxSettling", "info", {
        pct: rr.baf2RxTarget,
        heat: Math.round(xr.settle),
        time: xr.settleS
      });
      const gr = ak(rr);
      if (null !== gr) return {
        key: gr.key,
        params: {
          amount: gr.amount
        },
        tone: "info"
      };
      const cr = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Lr && ("running" !== Lr || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === rr.rods ? `${Rk}rxLimitNoRods` : `${Rk}rxLimit_${pk(rr)}`
      }({
        rods: rr.baf2RxStats[3],
        ...Bk(rr)
      }, rr.baf2RxState, rr.baf2RxOut >= By * rr.baf2RxMaxNow, !1);
      if (cr === `${qy}rxLimit_size`) {
        const [Lr, , tr, pr] = rr.baf2RxStats, sr = pr > 0 && Lr > 0 ? Math.ceil(tr / (Lr / pr) - 1e-9) : pr, Kr = rr.baf2RxDims.every((rr => rr >= Ot("reactor").max));
        if (sr < pr) return cy(Kr ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: sr,
          have: pr
        });
        if (Kr) return cy("rxLimit_sizeMax", "info")
      }
      return null !== cr ? {
        key: cr,
        params: {},
        tone: "info"
      } : cy("rxSteady", "ok", {
        pct: rr.baf2RxTarget
      })
    }

    function fy(rr) {
      var Lr;
      if (rr.melted) return cy("rxMeltedBody", "bad");
      if (-1 === rr.bad) return cy("rxFix_noRoom", "warn");
      if (rr.bad > 0) return cy(1 === rr.bad ? "rxBadOne" : "rxBad", "warn", {
        count: rr.bad
      });
      if (rr.left > 0) {
        const Lr = 1 === rr.left ? "One" : "";
        return cy(rr.canFill ? `rxPlanLeft${Lr}` : `rxPlanLeftNoFill${Lr}`, "info", {
          count: rr.left
        })
      }
      if (0 === rr.rods) return cy("rxLimitNoRods", "warn");
      const tr = null !== (Lr = rr.idle) && void 0 !== Lr ? Lr : 0;
      return tr > 0 ? cy(1 === tr ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: tr
      }) : cy("rxPlanReady", "ok")
    }

    function uy(rr) {
      return Math.floor(Math.max(0, rr[1] - 1) / 2)
    }

    function Hy(rr) {
      if (rr >= zb && rr < Ub) {
        const Lr = rr - zb;
        return {
          key: 0 === Lr ? `${qy}rxWhy_rodAlone` : 1 === Lr ? `${qy}rxWhy_rodOne` : `${qy}rxWhy_rod`,
          params: {
            count: String(Lr),
            heat: String(ib * (1 + nb * Lr))
          }
        }
      }
      return rr === Ub ? {
        key: `${qy}rxWhy_channel`,
        params: {
          amount: String(Tb)
        }
      } : rr === rk ? {
        key: `${qy}rxWhy_deadChannel`,
        params: {}
      } : rr === Lk ? {
        key: `${qy}rxWhy_graphite`,
        params: {}
      } : {
        key: `${qy}rxWhy_core`,
        params: {}
      }
    }
    const Ey = "buildAFactory2Game:";

    function Yy(rr, Lr) {
      return 0 !== (rr.baf2RxFlags & Lr)
    }

    function Fy(rr) {
      let {
        status: Lr,
        pending: tr,
        store: pr,
        explain: sr
      } = rr;
      const {
        t: Kr
      } = (0, Hs.z)(), Cr = Yy(Lr, yL), br = Lr.baf2RxTarget, kr = Lr.baf2RxThrottle, Sr = function(rr) {
        return {
          press: () => {
            rr.throttlePress()
          },
          drag: Lr => {
            rr.throttleDrag(Lr)
          },
          release: () => {
            rr.throttleRelease()
          }
        }
      }(pr), Rr = null === (Nr = wy(Lr, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Nr - 10),
        red: Nr
      };
      var Nr;
      return (0, jK.jsxs)("div", {
        className: cs()("Baf2RxThrottle", {
          Off: Cr
        }),
        onClick: () => {
          Cr && sr(`${Ey}rxWhy_startFirst`)
        },
        children: [(0, jK.jsx)("span", {
          className: "HideNarrow",
          children: Kr(`${Ey}rxThrottle`)
        }), (0, jK.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, jK.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: br,
            disabled: Cr,
            style: Cr ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Kr(`${Ey}rxThrottle`),
            onPointerDown: () => {
              Sr.press();
              const rr = () => {
                window.removeEventListener("pointerup", rr), window.removeEventListener("pointercancel", rr), Sr.release()
              };
              window.addEventListener("pointerup", rr), window.addEventListener("pointercancel", rr)
            },
            onKeyUp: Sr.release,
            onChange: rr => {
              Sr.drag(Number(rr.target.value))
            }
          }), (0, jK.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Rr.amber}%, #ffb020 ${Rr.amber}% ${Rr.red}%, #ff3b30 ${Rr.red}%)`
            },
            "aria-hidden": "true"
          }), (0, jK.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${kr}% + ${8*(1-kr/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, jK.jsxs)("b", {
          children: [`${br}%`, (0, jK.jsx)("i", {
            className: cs()("Baf2RxPendingDot", {
              On: tr
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function iy(rr) {
      let {
        status: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)(), pr = wy(Lr, Lr.baf2RxTarget), sr = Zy(Lr).oq, Kr = tr("cryo" === sr ? `${Ey}rxRateCryo` : `${Ey}rxRateWater`, {
        rate: Ry(pr.coolPerS)
      }), Cr = tr(`${Ey}rxChain`, {
        pct: String(Lr.baf2RxTarget),
        out: fk(pr.out),
        heat: String(Math.round(pr.settle)),
        coolant: Kr
      }), br = null !== pr.coolantSecs ? pr.coolantSecs >= 1 ? tr("cryo" === sr ? `${Ey}rxThrottleCryoOut` : `${Ey}rxThrottleWaterOut`, {
        time: wK(tr, pr.coolantSecs)
      }) : tr("cryo" === sr ? `${Ey}rxThrottleCryoDry` : `${Ey}rxThrottleWaterDry`) : null;
      return (0, jK.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Cr, null !== br ? (0, jK.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", br]
        }) : (0, jK.jsxs)("span", {
          children: [" \xb7 ", tr(`${Ey}rxChainPellets`, {
            amount: uk(pr.pelletsPerMin)
          })]
        })]
      })
    }

    function ny(rr) {
      let {
        view: Lr,
        store: tr,
        explain: sr,
        explainOnce: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Hs.z)(), {
        status: br
      } = Lr, [kr, Sr] = (0, pr.useState)(!1), Rr = Yy(br, yL), yr = Yy(br, qL), qr = !Yy(br, eL), Br = br.baf2RxHeat > 100;
      return (0, jK.jsxs)(jK.Fragment, {
        children: [(0, jK.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, jK.jsx)(Fy, {
            status: br,
            pending: Lr.throttlePending,
            store: tr,
            explain: sr
          }), (0, jK.jsx)(yy, {
            on: yr,
            label: yr ? Cr(`${Ey}rxOdLeft`, {
              time: wK(Cr, br.baf2RxOdLeft)
            }) : Cr(`${Ey}rxOverdrive`),
            locked: qr,
            pending: 0 !== (Lr.pendingFlags & qL),
            toggle: () => {
              qr ? sr(`${Ey}rxOverdriveTier`, {
                amount: String(Nr(13))
              }) : yr ? tr.setFlag(qL, !1) : Lr.odConfirmed ? tr.setFlag(qL, !0) : Sr(!0)
            }
          }), Rr || Lr.startGuard ? (0, jK.jsx)(vC.n, {
            disabled: Lr.busy.has("start") || Lr.startGuard,
            onClick: () => {
              tr.tap("start", (() => {
                tr.setFlag(yL, !1)
              }))
            },
            children: Cr(Lr.startGuard ? `${Ey}rxStarting` : `${Ey}rxStart`)
          }) : (0, jK.jsx)("span", {
            className: cs()("Baf2RxScram", {
              Pulse: Br
            }),
            children: (0, jK.jsx)(vC.F, {
              onClick: () => {
                tr.shutDown()
              },
              children: Cr(`${Ey}rxScram`)
            })
          })]
        }), (0, jK.jsx)(iy, {
          status: br
        }), kr && (0, jK.jsx)(Cy, {
          id: "baf2RxOdTitle",
          title: `${Ey}rxOdConfirmTitle`,
          body: `${Ey}rxOdConfirmBody`,
          yes: `${Ey}rxOdConfirm`,
          cancel: () => {
            Sr(!1)
          },
          confirm: () => {
            Sr(!1), tr.tap("odConfirm", (() => {
              tr.confirmOverdrive(), tr.setFlag(qL, !0)
            })), Kr(`${Ey}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Dy(rr) {
      let {
        view: Lr,
        store: tr,
        keepSize: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), {
        status: Kr
      } = Lr;
      return (0, jK.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, jK.jsx)(Ny, {
          kind: "reactor",
          dims: Lr.dims,
          cap: Kr.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: rr => {
            tr.resize(rr)
          }
        }), pr ? (0, jK.jsx)(vC.e, {
          onClick: pr,
          children: sr(`${Ey}rxKeepSize`)
        }) : (0, jK.jsxs)(jK.Fragment, {
          children: [(0, jK.jsx)(yy, {
            on: Lr.guide,
            label: sr(`${Ey}rxGuide`),
            toggle: () => {
              tr.toggleGuide()
            }
          }), Yy(Kr, vL) && (0, jK.jsx)(yy, {
            on: Lr.starter,
            label: sr(`${Ey}rxStarter`),
            toggle: () => {
              tr.toggleStarter()
            }
          }), (0, jK.jsx)(ty, {
            status: Kr,
            store: tr,
            busy: Lr.busy.has("fill")
          })]
        })]
      })
    }

    function Ty(rr) {
      let {
        need: Lr,
        kind: tr = "reactor",
        explain: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), Kr = Lr.length <= 3, Cr = Lr.reduce(((rr, Lr) => {
        let [, tr] = Lr;
        return rr + tr
      }), 0);
      return (0, jK.jsxs)("div", {
        className: cs()("Baf2RxParts", {
          Compact: !Kr
        }),
        onClick: () => {
          pr("battery" === tr ? `${Ey}batWhy_store` : `${Ey}rxShellHint`)
        },
        children: [Cr > 0 && (0, jK.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Cr ? sr(`${Ey}rxBlocksOne`) : sr(`${Ey}rxBlocks`, {
            blocks: String(Cr)
          })
        }), 0 === Lr.length ? (0, jK.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: sr("battery" === tr ? `${Ey}batPartsDone` : `${Ey}rxShellDone`)
        }) : Zk(Lr).map((rr => {
          let [Lr, tr, pr] = rr;
          const Cr = function(rr) {
            const Lr = gk[rr];
            if (void 0 === Lr) return null;
            const [tr, pr, sr] = xk[Lr].colour.map((rr => Math.round(255 * rr)));
            return `rgb(${tr}, ${pr}, ${sr})`
          }(Lr);
          return (0, jK.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, tK.g)(sr, Lr),
            children: [(0, jK.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Cr ? {
                visibility: "hidden"
              } : {
                background: Cr
              },
              title: sr(`${Ey}rxShopGhost`)
            }), (0, jK.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, jK.jsx)(Ys.b, {
                itemName: Lr,
                amount: 0
              })
            }), (0, jK.jsx)("span", {
              className: "Baf2RxChipName",
              children: Kr ? `${tr} ${br=(0,tK.g)(sr,Lr),br.replace(/^(Reactor|Battery) (?=\S)/,"")}` : tr
            }), pr >= tr ? (0, jK.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, jK.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Kr ? sr(`${Ey}rxShopShort`, {
                count: String(tr - pr)
              }) : "\u2212" + (tr - pr)
            })]
          }, Lr);
          var br
        }))]
      })
    }
    const Jy = "buildAFactory2Game:";

    function Wy(rr) {
      var Lr, tr, sr, Kr, Cr, br, kr;
      let {
        store: Sr,
        close: Rr
      } = rr;
      const {
        t: Nr
      } = (0, Hs.z)(), yr = WC(), qr = by(Sr), {
        explained: Br,
        explain: ar
      } = QN("baf2RxExplained"), er = (0, pr.useCallback)(((rr, Lr) => {
        ar(Nr(rr, Lr))
      }), [ar, Nr]), Zr = null === qr || void 0 === qr ? void 0 : qr.status, vr = !0 === (null === Zr || void 0 === Zr ? void 0 : Zr.baf2BatReadOnly), wr = rr => {
        Zr && yr.send(NL(Zr.baf2BatAt, rr))
      }, [xr, jr, gr] = null !== (Lr = null === qr || void 0 === qr ? void 0 : qr.dims) && void 0 !== Lr ? Lr : [0, 0, 0], cr = fk(null !== (tr = null === qr || void 0 === qr ? void 0 : qr.Ky) && void 0 !== tr ? tr : 0), lr = !0 === (null === Zr || void 0 === Zr ? void 0 : Zr.baf2BatFormed), fr = null !== (sr = null === Zr || void 0 === Zr ? void 0 : Zr.baf2BatStored) && void 0 !== sr ? sr : 0, ur = Math.max(1, null !== (Kr = null === Zr || void 0 === Zr ? void 0 : Zr.baf2BatIslandCap) && void 0 !== Kr ? Kr : 1), Hr = Math.min(100, 100 * fr / ur), Er = null === Zr || void 0 === Zr ? void 0 : Zr.baf2BatNetPerS, Yr = function(rr, Lr, tr) {
        return tr > 0 && Lr >= tr ? "full" : void 0 !== rr && rr >= .05 ? "charging" : void 0 !== rr && rr <= -.05 && Lr > 0 ? "draining" : "steady"
      }(Er, fr, null !== (Cr = null === Zr || void 0 === Zr ? void 0 : Zr.baf2BatIslandCap) && void 0 !== Cr ? Cr : 0), Fr = null !== (br = null === Zr || void 0 === Zr ? void 0 : Zr.baf2BatMadePerS) && void 0 !== br ? br : 0, ir = null !== (kr = null === Zr || void 0 === Zr ? void 0 : Zr.baf2BatUsedPerS) && void 0 !== kr ? kr : 0;
      let nr, Dr = {},
        Tr = "info";
      if (Zr)
        if (lr) "charging" === Yr ? (nr = `${Jy}batLine_charging`, Dr = {
          time: wK(Nr, (ur - fr) / Math.max(.05, null !== Er && void 0 !== Er ? Er : 0))
        }, Tr = "ok") : "draining" === Yr ? (nr = `${Jy}batLine_draining`, Dr = {
          time: wK(Nr, fr / Math.max(.05, -(null !== Er && void 0 !== Er ? Er : 0)))
        }, Tr = "warn") : nr = "full" === Yr ? `${Jy}batLine_full` : fr <= 0 && ir > 0 ? `${Jy}batLine_empty` : `${Jy}batLine_steady`;
        else {
          var Jr;
          const rr = fy({
            left: Zr.baf2BatNeed.reduce(((rr, Lr) => {
              let [, tr] = Lr;
              return rr + tr
            }), 0),
            bad: Zr.baf2BatBad,
            rods: 1,
            canFill: !0 === Zr.baf2BatCanFill,
            melted: !1
          });
          nr = rr.key, Dr = {
            count: String(null !== (Jr = rr.params.count) && void 0 !== Jr ? Jr : 0)
          }, Tr = rr.tone
        }
      else nr = `${Jy}batLine_steady`;
      const Wr = Math.max(Fr, ir, 1);
      return (0, jK.jsx)(ZC.d, {
        close: Rr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jK.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jK.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jK.jsx)(Ys.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, jK.jsxs)("div", {
                children: [(0, jK.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Nr(`${Jy}batTitle`)
                }), Zr && (0, jK.jsxs)("p", {
                  className: cs()("Baf2RxSubtitle", {
                    good: lr && "charging" === Yr,
                    warn: lr && "draining" === Yr
                  }),
                  children: [xr, "\xd7", jr, "\xd7", gr, " \xb7 ", Nr(lr ? `${Jy}batState_${Yr}` : `${Jy}rxSubPlanShort`)]
                })]
              })]
            }), (0, jK.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Zr && !vr && (0, jK.jsx)(ky, {
                kind: "battery",
                cap: lr ? cr : void 0,
                busy: null === qr || void 0 === qr ? void 0 : qr.busy.has("apart"),
                apart: () => {
                  Sr.tap("apart", (() => {
                    wr("apart")
                  }))
                }
              }), (0, jK.jsx)(vC.i, {
                onClick: Rr
              })]
            })]
          }), qr && Zr && (0, jK.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, jK.jsxs)("div", {
              className: cs()("Baf2RxFlow Baf2BatFlow", {
                Plan: !lr
              }),
              children: [(0, jK.jsx)(hN, {
                kind: "Power",
                label: Nr(`${Jy}batMade`),
                number: lr ? `\u26a1 ${fk(Fr)}/s` : "\u2014",
                note: Nr(`${Jy}batMadeNote`),
                share: lr ? Fr / Wr : void 0,
                onExplain: () => {
                  er(`${Jy}batWhy_made`)
                }
              }), (0, jK.jsx)(mN, {
                kind: "Power",
                step: lr ? jy(Fr, Wr) : 0,
                planned: !lr
              }), (0, jK.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  er(`${Jy}batWhy_store`)
                },
                children: [(0, jK.jsx)(GN, {
                  max: 100,
                  bands: [{
                    upTo: lr ? Hr : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, jK.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, jK.jsx)("b", {
                    className: "Baf2BatStored",
                    children: lr ? Nr(`${Jy}batStoredOf`, {
                      amount: fk(fr),
                      cap: fk(Zr.baf2BatIslandCap)
                    }) : Nr(`${Jy}batWillHold`, {
                      cap: cr
                    })
                  }), (0, jK.jsx)("span", {
                    children: Nr(`${Jy}batAdds`, {
                      cap: cr
                    })
                  }), lr && (0, jK.jsx)("small", {
                    children: Nr(`${Jy}batBreakNote`, {
                      cap: cr
                    })
                  })]
                })]
              }), (0, jK.jsx)(mN, {
                kind: "Power",
                step: lr ? jy(ir, Wr) : 0,
                planned: !lr
              }), (0, jK.jsx)(hN, {
                kind: "Power",
                label: Nr(`${Jy}batUsed`),
                number: lr ? `\u26a1 ${fk(ir)}/s` : "\u2014",
                note: Nr(`${Jy}batUsedNote`),
                share: lr ? ir / Wr : void 0,
                onExplain: () => {
                  er(`${Jy}batWhy_used`)
                }
              })]
            }), (0, jK.jsx)(VN, {
              text: Nr(nr, Dr),
              tone: Tr,
              explained: Br
            }), vr ? (0, jK.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Nr(`${Jy}rxNotYours`)
            }) : !lr && (0, jK.jsxs)(jK.Fragment, {
              children: [(0, jK.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, jK.jsx)(Ny, {
                  kind: "battery",
                  dims: qr.dims,
                  cap: Zr.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: rr => {
                    Sr.resize(rr)
                  }
                }), (0, jK.jsx)(yy, {
                  on: qr.guide,
                  label: Nr(`${Jy}rxGuide`),
                  toggle: () => {
                    Sr.toggleGuide()
                  }
                }), Zr.baf2BatCanFill && (0, jK.jsx)(vC.j, {
                  disabled: !vk("battery", Zr.baf2BatNeed) || qr.busy.has("fill"),
                  onClick: () => {
                    Sr.tap("fill", (() => {
                      wr("fill")
                    }))
                  },
                  children: Nr(`${Jy}rxFill`)
                })]
              }), (0, jK.jsx)(Ty, {
                need: Zr.baf2BatNeed,
                kind: "battery",
                explain: er
              })]
            })]
          })]
        })
      })
    }
    const Py = "buildAFactory2Game:",
      oy = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Oy(rr, Lr) {
      return rr === Vb ? null : Lr ? "#4a4440" : rr < Ub ? oy[rr - zb] : rr === Ub ? "#3fd0f0" : rr === rk ? "#2c3e4c" : "#55585e"
    }

    function Ay(rr) {
      let {
        inner: Lr,
        looks: tr,
        layer: pr,
        setLayer: sr,
        glow: Kr,
        melted: Cr,
        explain: br
      } = rr;
      const {
        t: kr
      } = (0, Hs.z)(), [Sr, Rr, Nr] = Lr, yr = Math.max(0, Math.min(Rr - 1, pr)), qr = [];
      for (let ar = 0; ar < Nr; ar++)
        for (let rr = 0; rr < Sr; rr++) {
          var Br;
          const Lr = null !== (Br = tr[(yr * Nr + ar) * Sr + rr]) && void 0 !== Br ? Br : Vb,
            pr = Oy(Lr, Cr),
            sr = Lr >= zb && Lr < Ub;
          qr.push(null === pr ? (0, jK.jsx)("circle", {
            cx: rr + .5,
            cy: ar + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${rr},${ar}`) : (0, jK.jsx)("rect", {
            x: rr + .06,
            y: ar + .06,
            width: .88,
            height: .88,
            fill: pr,
            opacity: sr && !Cr ? .5 + .5 * Kr : 1,
            onClick: rr => {
              rr.stopPropagation();
              const tr = Hy(Lr);
              br(tr.key, tr.params)
            }
          }, `${rr},${ar}`))
        }
      return (0, jK.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, jK.jsx)("svg", {
          className: cs()("Baf2RxMapGrid", {
            Melted: Cr
          }),
          viewBox: `0 0 ${Math.max(1,Sr)} ${Math.max(1,Nr)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": kr(`${Py}rxWhy_core`),
          onClick: () => {
            br(`${Py}rxWhy_core`, {})
          },
          children: qr
        }), Rr > 1 && (0, jK.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, jK.jsx)("button", {
            type: "button",
            "aria-label": kr(`${Py}rxLayerDown`),
            disabled: yr <= 0,
            onClick: () => {
              sr(yr - 1)
            },
            children: "\u25bc"
          }), (0, jK.jsxs)("span", {
            children: [(0, jK.jsx)("span", {
              className: "HideNarrow",
              children: kr(`${Py}rxLayer`, {
                n: String(yr + 1),
                of: String(Rr)
              })
            }), (0, jK.jsx)("span", {
              className: "ShowNarrow",
              children: kr(`${Py}rxLayerShort`, {
                n: String(yr + 1),
                of: String(Rr)
              })
            })]
          }), (0, jK.jsx)("button", {
            type: "button",
            "aria-label": kr(`${Py}rxLayerUp`),
            disabled: yr >= Rr - 1,
            onClick: () => {
              sr(yr + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const dy = "buildAFactory2Game:",
      Iy = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Ab,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: yk,
        kind: "red"
      }],
      Xy = [50, Ab, 100];

    function My(rr) {
      let {
        stats: Lr,
        t: tr,
        explain: pr
      } = rr;
      const sr = pk(Lr),
        Kr = Math.max(1, Lr.fuelHeat, Lr.cooling, Lr.size),
        Cr = [
          ["fuel", `${dy}rxBarRods`, Lr.fuelHeat],
          ["cooling", `${dy}rxBarCooling`, Lr.cooling],
          ["size", `${dy}rxBarSize`, Lr.size]
        ];
      return (0, jK.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          pr(`${dy}rxWhy_bars`)
        },
        children: [(0, jK.jsx)("span", {
          className: "Baf2RxMostLine",
          children: tr(`${dy}rxMost`, {
            amount: fk(Math.min(Lr.fuelHeat, Lr.cooling, Lr.size))
          })
        }), (0, jK.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Cr.map((rr => {
            let [Lr, pr, Cr] = rr;
            return (0, jK.jsxs)("span", {
              className: cs()("Baf2RxMostBar", Lr, {
                Low: Lr === sr
              }),
              children: [(0, jK.jsx)("small", {
                children: tr(pr)
              }), (0, jK.jsx)("i", {
                children: (0, jK.jsx)("b", {
                  style: {
                    width: 100 * Cr / Kr + "%"
                  }
                })
              })]
            }, Lr)
          }))
        })]
      })
    }

    function hy(rr) {
      var Lr;
      let {
        view: tr,
        heat: sr,
        settle: Kr,
        settleLine: Cr,
        settleBad: br,
        explain: kr
      } = rr;
      const {
        t: Sr
      } = (0, Hs.z)(), {
        status: Rr
      } = tr, Nr = Rr.baf2RxAt.join(","), [yr, qr] = (0, pr.useState)((() => uy(tr.inner)));
      (0, pr.useEffect)((() => {
        qr(uy(tr.inner))
      }), [Nr, tr.inner[1]]);
      const Br = null !== (Lr = tr.plan) && void 0 !== Lr ? Lr : Bk(Rr),
        ar = tr.plan ? tr.plan.powerPerUnit : Rr.baf2RxStats[8],
        er = null === sr ? null : "alarm" === (Zr = Nk(Rr)) ? "red" : "hot" === Zr ? "hot" : "warm" === Zr ? "warm" : "cold";
      var Zr;
      const vr = !Rr.baf2RxFormed && function(rr, Lr) {
          return 0 !== (rr.baf2RxFlags & Lr)
        }(Rr, BL),
        wr = Rr.baf2RxDamage,
        xr = Rr.baf2RxDamageTrend;
      return (0, jK.jsxs)("div", {
        className: cs()("Baf2RxCore", null !== er && void 0 !== er ? er : "plan"),
        children: [(0, jK.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, jK.jsx)(Ay, {
            inner: tr.inner,
            looks: tr.looks,
            layer: yr,
            setLayer: qr,
            glow: Rr.baf2RxFormed ? Rr.baf2RxThrottle / 100 : 1,
            melted: vr,
            explain: kr
          }), (0, jK.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              kr(`${dy}rxWhy_heat`)
            },
            children: [null !== sr ? (0, jK.jsxs)(jK.Fragment, {
              children: [(0, jK.jsx)("b", {
                children: Sr(`${dy}rxHeatPct`, {
                  pct: String(sr)
                })
              }), (0, jK.jsx)("span", {
                className: cs()("Baf2RxBand", er),
                children: Sr(`${dy}rxBand_${er}`)
              })]
            }) : (0, jK.jsx)("b", {
              children: Sr(`${dy}rxHeat`)
            }), null !== Cr && (0, jK.jsx)("span", {
              className: cs()("Baf2RxSettle", {
                Bad: br
              }),
              children: Cr
            }), wr >= 1 && (0, jK.jsxs)("span", {
              className: cs()("Baf2RxDamage", xr),
              children: [Sr(`${dy}rxDamageLine`, {
                pct: String(wr)
              }), " \xb7 ", Sr(`${dy}rxDamage_${xr}`), (0, jK.jsx)("i", {
                children: (0, jK.jsx)("b", {
                  style: {
                    width: `${Math.min(100,wr)}%`
                  }
                })
              })]
            })]
          }), (0, jK.jsx)(GN, {
            max: yk,
            bands: Iy,
            ticks: Xy,
            now: sr,
            settle: Kr,
            settleTone: br ? "bad" : null,
            onExplain: () => {
              kr(`${dy}rxWhy_heat`)
            }
          })]
        }), (0, jK.jsx)(My, {
          stats: Br,
          t: Sr,
          explain: kr
        }), ar > 0 && (0, jK.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            kr(`${dy}rxWhy_perPellet`)
          },
          children: Sr(`${dy}rxPerPellet`, {
            amount: fk(ar)
          })
        })]
      })
    }

    function my(rr, Lr) {
      var tr;
      if (!rr.baf2RxStore) return {
        note: Lr(`${dy}rxUpTo`, {
          amount: fk(rr.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [pr, sr] = rr.baf2RxStore, Kr = sr > 0 ? pr / sr : 0, Cr = String(Math.floor(100 * Kr)), br = null !== (tr = rr.baf2RxStoreNetPerS) && void 0 !== tr ? tr : 0, kr = function(rr) {
        var Lr, tr;
        const [pr, sr] = null !== (Lr = rr.baf2RxStore) && void 0 !== Lr ? Lr : [0, 0], Kr = null !== (tr = rr.baf2RxStoreNetPerS) && void 0 !== tr ? tr : 0;
        return sr > 0 && pr >= sr - 1 ? "running" === rr.baf2RxState ? `${qy}rxStoreFull` : `${qy}rxStoreFullOnly` : Kr > .05 ? `${qy}rxStoreLine` : Kr < -.05 ? "running" === rr.baf2RxState ? `${qy}rxStoreUsesMore` : `${qy}rxStoreDraining` : `${qy}rxStorePct`
      }(rr);
      return {
        note: Lr(kr, kr === `${dy}rxStoreLine` ? {
          pct: Cr,
          time: wK(Lr, (sr - pr) / br)
        } : {
          pct: Cr
        }),
        share: Kr
      }
    }

    function Gy(rr) {
      let {
        view: Lr,
        explain: tr,
        preview: pr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), {
        status: Kr
      } = Lr, Cr = hb(Gb(...Lr.dims)), br = xy(Kr), kr = Math.min(Math.round(Kr.baf2RxFuel), Cr.fuel), Sr = "running" === Kr.baf2RxState, Rr = Sr ? jy(Kr.baf2RxOut, Kr.baf2RxMaxNow) : 0, Nr = function(rr, Lr, tr) {
        const pr = Zy(rr),
          sr = "cryo" === pr.oq,
          Kr = tr ? tr.coolantSecs : pr.pct >= 100 && rr.baf2RxOut >= 1 ? wy(rr, rr.baf2RxThrottle).coolantSecs : null;
        let Cr, br = !1;
        if (pr.pct < 100) {
          const tr = 1 === pr.makersShort,
            Kr = !sr && rr.baf2RxCryoOpen ? "OrCryo" : "";
          Cr = pr.makersShort > 0 ? Lr(sr ? `${dy}rxCryoAddMixer${tr?"":"s"}` : `${dy}rxWaterAddCondenser${tr?"":"s"}${Kr}`, {
            count: String(pr.makersShort)
          }) : Lr(`${dy}rxWaterNeeds`, {
            rate: Ry(pr.needPerS)
          })
        } else if (null !== Kr) Cr = Lr(`${dy}rxWaterRunsOut`, {
          time: wK(Lr, Kr)
        });
        else if (pr.waterBeside > 0) Cr = Lr(`${dy}rxCryoPlusWater`, {
          rate: Ry(pr.waterBeside)
        });
        else {
          const rr = function(rr) {
            return rr.inPerS <= 0 ? "rxWaterNoSupply" : rr.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(pr);
          br = "rxWaterNoSupply" === rr, Cr = Lr(`${dy}${rr}`, {
            amount: fk(pr.stored)
          })
        }
        return {
          kind: sr ? "Cryo" : "Water",
          label: Lr(sr ? `${dy}rxCryo` : `${dy}rxWater`),
          number: `${Ry(pr.usePerS)}/s`,
          preview: tr ? `${Ry(tr.coolPerS)}/s` : null,
          note: Cr,
          tone: "noWater" === rr.baf2RxState ? "danger" : br ? "warn" : (kr = pr.pct, Sr = Kr, kr < 100 ? "danger" : null === Sr ? null : Sr < 300 ? "danger" : "warn"),
          share: pr.pct / 100,
          why: sr ? `${dy}rxWhy_cryo` : `${dy}rxWhy_water`,
          short: pr.pct < 100
        };
        var kr, Sr
      }(Kr, sr, pr), yr = wk(Kr, Cr.waste, br), qr = my(Kr, sr), Br = wy(Kr, Kr.baf2RxTarget), ar = Sr && Math.abs(Br.settle - Kr.baf2RxHeat) >= 3, er = pr ? pr.pelletsPerMin / 60 : null;
      return (0, jK.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, jK.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jK.jsx)(hN, {
            kind: "Fuel",
            label: sr(`${dy}rxFuel`),
            number: String(kr),
            preview: null !== er && er > 0 && Kr.baf2RxFuel > 0 ? wK(sr, Kr.baf2RxFuel / er) : null,
            note: Kr.baf2RxFuel <= 0 ? sr(`${dy}rxFuelEmpty`) : br > 0 ? sr(`${dy}rxFuelLeft`, {
              time: wK(sr, Kr.baf2RxFuel / br)
            }) : sr(1 === kr ? `${dy}rxFuelPellet` : `${dy}rxFuelPellets`),
            tone: "noFuel" === Kr.baf2RxState ? "danger" : Kr.baf2RxFuel < 2 ? "warn" : null,
            share: Kr.baf2RxFuel / Cr.fuel,
            onExplain: () => {
              tr(`${dy}rxWhy_fuel`)
            }
          }), (0, jK.jsx)(hN, {
            kind: Nr.kind,
            label: Nr.label,
            number: Nr.number,
            preview: Nr.preview,
            note: Nr.note,
            tone: Nr.tone,
            share: Nr.share,
            onExplain: () => {
              tr(Nr.why)
            }
          })]
        }), (0, jK.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jK.jsx)(mN, {
            kind: "Fuel",
            step: Rr,
            short: "noFuel" === Kr.baf2RxState
          }), (0, jK.jsx)(mN, {
            kind: Nr.kind,
            step: Rr,
            short: Nr.short || "noWater" === Kr.baf2RxState
          })]
        }), (0, jK.jsx)(hy, {
          view: Lr,
          heat: Kr.baf2RxHeat,
          settle: Math.min(yk, Br.settle),
          settleLine: ar ? sr(`${dy}rxHeatSettles`, {
            pct: String(Math.round(Br.settle)),
            time: wK(sr, Br.settleS)
          }) : null,
          settleBad: Br.settle > 100,
          explain: tr
        }), (0, jK.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jK.jsx)(mN, {
            kind: "Power",
            step: Rr
          }), (0, jK.jsx)(mN, {
            kind: "Waste",
            step: Sr && Kr.baf2RxFuel - Kr.baf2RxPu > 0 ? Rr : 0,
            short: yr.full
          })]
        }), (0, jK.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jK.jsx)(hN, {
            kind: "Power",
            label: sr(`${dy}rxPowerOut`),
            number: `\u26a1 ${fk(Kr.baf2RxOut)}/s`,
            preview: pr ? fk(pr.out) : null,
            note: qr.note,
            share: qr.share,
            onExplain: () => {
              tr(`${dy}rxWhy_power`)
            }
          }), (0, jK.jsx)(hN, {
            kind: "Waste",
            label: sr(`${dy}rxWaste`),
            number: `${Math.floor(Kr.baf2RxWaste)}/${Cr.waste}`,
            note: yr.full ? sr(`${dy}rxWasteFull`) : null !== yr.fullInS ? sr(`${dy}rxWasteFullIn`, {
              time: wK(sr, yr.fullInS)
            }) : sr(`${dy}rxWasteSpent`),
            tone: "wasteFull" === Kr.baf2RxState ? "danger" : yr.full ? "warn" : null,
            share: Kr.baf2RxWaste / Cr.waste,
            onExplain: () => {
              tr(`${dy}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Qy(rr) {
      let {
        view: Lr,
        explain: tr
      } = rr;
      const {
        t: pr
      } = (0, Hs.z)(), sr = Lr.plan;
      if (!sr) return null;
      const Kr = sr.fuelHeat <= 0 ? null : sr.cooling > 0 ? Math.min(yk, 100 * sr.fuelHeat / sr.cooling) : yk,
        Cr = pr(`${dy}rxPlanAtFull`);
      return (0, jK.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, jK.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jK.jsx)(hN, {
            kind: "Fuel",
            label: pr(`${dy}rxFuel`),
            number: pr(`${dy}rxPlanPerMin`, {
              amount: uk(sr.pelletsPerMin)
            }),
            note: pr(`${dy}rxPlanPellets`),
            onExplain: () => {
              tr(`${dy}rxWhy_fuel`)
            }
          }), (0, jK.jsx)(hN, {
            kind: "Water",
            label: pr(`${dy}rxWater`),
            number: `${Ry(sr.waterPerS)}/s`,
            note: Lr.status.baf2RxCryoOpen && sr.waterPerS > 0 ? pr(`${dy}rxPlanOrCryo`, {
              rate: Ry(kk(sr, zr.g) * zr.p)
            }) : Cr,
            onExplain: () => {
              tr(`${dy}rxWhy_water`)
            }
          })]
        }), (0, jK.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jK.jsx)(mN, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, jK.jsx)(mN, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, jK.jsx)(hy, {
          view: Lr,
          heat: null,
          settle: Kr,
          settleLine: null === Kr ? null : pr(`${dy}rxPlanHeat`, {
            pct: String(Math.round(Kr))
          }),
          settleBad: null !== Kr && Kr > 100,
          explain: tr
        }), (0, jK.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jK.jsx)(mN, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, jK.jsx)(mN, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, jK.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jK.jsx)(hN, {
            kind: "Power",
            label: pr(`${dy}rxPowerOut`),
            number: `\u26a1 ${fk(sr.max)}/s`,
            note: Cr,
            onExplain: () => {
              tr(`${dy}rxWhy_power`)
            }
          }), (0, jK.jsx)(hN, {
            kind: "Waste",
            label: pr(`${dy}rxWaste`),
            number: pr(`${dy}rxPlanPerMin`, {
              amount: uk(sr.pelletsPerMin)
            }),
            note: pr(`${dy}rxWasteSpent`),
            onExplain: () => {
              tr(`${dy}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Vy = "buildAFactory2Game:",
      zy = {
        key: `${Vy}rxWaiting`,
        params: {},
        tone: "info"
      };

    function Uy(rr, Lr) {
      return 0 !== (rr.baf2RxFlags & Lr)
    }

    function rq(rr) {
      var Lr, tr;
      let {
        store: sr,
        close: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Hs.z)(), br = by(sr), {
        explained: kr,
        hinting: Sr,
        explain: Rr,
        explainOnce: Nr
      } = QN("baf2RxExplained"), yr = (0, pr.useCallback)(((rr, Lr) => {
        Rr(Cr(rr, Lr))
      }), [Rr, Cr]), qr = (0, pr.useCallback)(((rr, Lr) => {
        Nr(rr, Cr(rr, Lr))
      }), [Nr, Cr]), [Br, ar] = (0, pr.useState)(!1), [er, Zr] = (0, pr.useState)(!1), vr = null === br || void 0 === br ? void 0 : br.status, wr = null === vr || void 0 === vr ? void 0 : vr.baf2RxAt.join(","), xr = !0 === (null === vr || void 0 === vr ? void 0 : vr.baf2RxFormed);
      (0, pr.useEffect)((() => {
        Zr(!1), ar(!1)
      }), [wr, xr]), (0, pr.useEffect)((() => (sr.opened(), () => {
        sr.closed()
      })), [sr]);
      const jr = void 0 !== vr && Uy(vr, ZL),
        gr = vr ? xr ? Nk(vr) : null !== br && void 0 !== br && br.plan ? function(rr, Lr) {
          if (rr <= 0) return "off";
          if (Lr <= 0) return "alarm";
          const tr = 100 * rr / Lr;
          return tr < 50 ? "calm" : tr < sk ? "warm" : tr <= 100 ? "hot" : "alarm"
        }(br.plan.fuelHeat, br.plan.cooling) : "off" : "off",
        cr = vr ? qk(vr) : null,
        lr = br ? br.waiting ? zy : xr ? ly(br.status) : function(rr) {
          var Lr, tr;
          const {
            status: pr
          } = rr;
          return fy({
            left: pr.baf2RxNeed.reduce(((rr, Lr) => {
              let [, tr] = Lr;
              return rr + tr
            }), 0),
            bad: pr.baf2RxBad,
            rods: null !== (Lr = null === (tr = rr.plan) || void 0 === tr ? void 0 : tr.rods) && void 0 !== Lr ? Lr : 0,
            canFill: Uy(pr, aL),
            melted: Uy(pr, BL),
            idle: rr.looks.reduce(((rr, Lr) => rr + (Lr === rk ? 1 : 0)), 0)
          })
        }(br) : null,
        fr = Sr && null !== lr && ("ok" === lr.tone || "info" === lr.tone),
        ur = vr ? function(rr) {
          const Lr = 0 !== (rr.baf2RxFlags & yL),
            tr = rr.baf2RxHeat < Ib;
          return 0 !== (rr.baf2RxFlags & BL) || tr && (Lr || !rr.baf2RxFormed) ? null : rr.baf2RxFormed && !Lr ? {
            key: `${Rk}rxApartScram`,
            params: {}
          } : {
            key: `${Rk}rxApartCooling`,
            params: {
              pct: String(Ib)
            }
          }
        }(vr) : null,
        [Hr, Er, Yr] = null !== (Lr = null === br || void 0 === br ? void 0 : br.dims) && void 0 !== Lr ? Lr : [0, 0, 0],
        Fr = `${Hr}\xd7${Er}\xd7${Yr}`;
      return (0, jK.jsx)(ZC.d, {
        close: Kr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jK.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, jK.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jK.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jK.jsx)(Sy, {
                mood: gr
              }), (0, jK.jsxs)("div", {
                children: [(0, jK.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Cr(`${Vy}rxTitle`)
                }), br && (0, jK.jsxs)("p", {
                  className: cs()("Baf2RxSubtitle", xr && (null === cr || void 0 === cr ? void 0 : cr.tone)),
                  children: [xr && !jr ? (0, jK.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Cr(`${Vy}rxChangeSize`),
                    onClick: () => {
                      if (!vr) return;
                      const rr = Uy(vr, yL);
                      var Lr;
                      (Lr = {
                        scram: rr,
                        heat: vr.baf2RxHeat
                      }).scram && Lr.heat < Ib ? ar(!0) : yr(rr ? `${Vy}rxResizeCooling` : `${Vy}rxResizeHot`, {
                        pct: String(Ib)
                      })
                    },
                    children: [Fr, " \u270e"]
                  }) : Fr, " \xb7 ", Cr(xr ? null !== (tr = null === cr || void 0 === cr ? void 0 : cr.label) && void 0 !== tr ? tr : `${Vy}rxState_running` : `${Vy}rxSubPlanShort`)]
                })]
              })]
            }), (0, jK.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [br && !jr && (0, jK.jsx)(ky, {
                kind: "reactor",
                busy: br.busy.has("apart"),
                whyNot: ur ? () => {
                  yr(ur.key, ur.params)
                } : null,
                apart: () => {
                  sr.tap("apart", (() => {
                    sr.send("apart")
                  }))
                }
              }), (0, jK.jsx)(vC.i, {
                onClick: Kr
              })]
            })]
          }), br && lr && (0, jK.jsxs)("div", {
            className: "Baf2RxBody",
            children: [xr ? (0, jK.jsx)(Gy, {
              view: br,
              explain: yr,
              preview: vy(br.status)
            }) : (0, jK.jsx)(Qy, {
              view: br,
              explain: yr
            }), (0, jK.jsx)(VN, {
              text: fr ? `${gy(Cr,lr)} ${Cr(`${Vy}rxTapHint`)}` : gy(Cr, lr),
              tone: lr.tone,
              explained: kr
            }), jr ? (0, jK.jsxs)(jK.Fragment, {
              children: [(0, jK.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Cr(`${Vy}rxNotYours`)
              }), (0, jK.jsx)(py, {
                status: br.status,
                store: sr,
                readOnly: !0
              })]
            }) : xr && !er ? (0, jK.jsxs)(jK.Fragment, {
              children: [(0, jK.jsx)(ny, {
                view: br,
                store: sr,
                explain: yr,
                explainOnce: qr
              }), void 0 !== br.status.baf2RxLayout && ry(br.status) && (0, jK.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, jK.jsx)(py, {
                  status: br.status,
                  store: sr,
                  readOnly: !1,
                  bare: !0
                }), (0, jK.jsx)(ty, {
                  status: br.status,
                  store: sr,
                  busy: br.busy.has("fill")
                })]
              })]
            }) : (0, jK.jsxs)(jK.Fragment, {
              children: [(0, jK.jsx)(Dy, {
                view: br,
                store: sr,
                keepSize: xr ? () => {
                  Zr(!1)
                } : void 0
              }), ek(br.dims, br.status.baf2RxDims) && (0, jK.jsx)(Ty, {
                need: br.status.baf2RxNeed,
                explain: yr
              }), (0, jK.jsx)(py, {
                status: br.status,
                store: sr,
                readOnly: !1
              })]
            }), Br && (0, jK.jsx)(Cy, {
              id: "baf2ResizeTitle",
              title: `${Vy}rxResizeConfirmTitle`,
              body: `${Vy}rxResizeConfirmBody`,
              yes: `${Vy}rxChangeSize`,
              cancel: () => {
                ar(!1)
              },
              confirm: () => {
                ar(!1), Zr(!0)
              }
            })]
          })]
        })
      })
    }
    class Lq {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(rr) {
        this.view = rr;
        for (const Lr of this.listeners) Lr()
      }
      get() {
        return this.view
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function tq(rr) {
      let {
        commands: Lr,
        store: tr,
        power: sr,
        water: Kr,
        reactor: Cr,
        battery: br,
        collider: kr,
        terminal: Sr,
        quests: Rr,
        tutorial: Nr,
        close: yr,
        leave: qr,
        askIslands: Br,
        showCore: ar,
        openSocial: er
      } = rr;
      const {
        userContext: Zr
      } = (0, Yb.b)(), vr = Eb.featureFlags.useSocialFeatures && Zr.isLoggedIn(), [wr, xr] = (0, pr.useState)((() => tr.get()));
      (0, pr.useEffect)((() => tr.subscribe((() => {
        xr(tr.get())
      }))), [tr]);
      const jr = "islands" === (null === wr || void 0 === wr ? void 0 : wr.kind) ? wr.backToCore : void 0;
      return (0, jK.jsxs)(JC.Provider, {
        value: Lr,
        children: ["core" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(yN, {
          view: wr.core,
          close: yr,
          askIslands: Br
        }), "dropMap" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(eN, {
          message: wr.dropMap,
          quests: Rr,
          close: yr,
          leave: qr
        }), "islands" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(DN, {
          message: wr.islands,
          arrivedAtMs: wr.arrivedAtMs,
          close: jr ? () => {
            ar(jr)
          } : yr,
          leave: qr,
          openSocial: vr ? er : null
        }), "quests" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(FR, {
          store: Rr,
          tutorial: Nr,
          close: yr
        }), "transfer" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(US, {
          message: wr.transfer,
          arrivedAtMs: wr.arrivedAtMs,
          close: yr,
          leave: qr
        }), "power" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(uC, {
          store: sr,
          close: yr
        }), "water" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(Nb, {
          store: Kr,
          close: yr
        }), "reactor" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(rq, {
          store: Cr,
          close: yr
        }), "battery" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(Wy, {
          store: br,
          close: yr
        }), "collider" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(qS, {
          store: kr,
          close: yr
        }), "terminal" === (null === wr || void 0 === wr ? void 0 : wr.kind) && (0, jK.jsx)(MN, {
          store: Sr,
          close: yr,
          send: rr => {
            Lr.send(rr)
          }
        })]
      })
    }
    var pq = tr(40768);

    function sq(rr, Lr) {
      return rr.distSq - Lr.distSq
    }
    class Kq {
      constructor() {
        this.list = [], this.pool = []
      }
      add(rr, Lr, tr, pr) {
        let sr = this.pool[this.list.length];
        sr || (sr = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Lr,
          liftRem: tr,
          dot: pr
        }, this.pool.push(sr)), sr.x = rr.x, sr.y = rr.y, sr.distSq = rr.distSq, sr.element = Lr, sr.liftRem = tr, sr.dot = pr, this.list.push(sr)
      }
    }
    class Cq {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = rr, this.sizes = new WeakMap, this.observer = new ResizeObserver((rr => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Lr of rr) {
            const rr = Lr.borderBoxSize[0];
            "dot" !== Lr.target.dataset.crowded && 0 !== rr.inlineSize && 0 !== rr.blockSize && this.sizes.set(Lr.target, {
              width: rr.inlineSize,
              height: rr.blockSize
            })
          }
        })), this.remPx = 16, this.eN = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.vx = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.vx)
      }
      observe(rr) {
        this.observer.observe(rr)
      }
      unobserve(rr) {
        this.observer.unobserve(rr)
      }
      run(rr) {
        const Lr = rr.list;
        Lr.sort(sq);
        const tr = this.pxPerVw,
          pr = this.pxPerVh;
        this.eN.length = 0, this.hud && this.eN.push(...this.hud.boxes(performance.now()));
        for (const Kr of Lr) {
          var sr;
          const rr = this.sizes.get(Kr.element);
          let Lr = "no";
          if (rr && rr.width > 0) {
            const sr = Kr.x * tr,
              Cr = Kr.y * pr - Kr.liftRem * this.remPx;
            this.fit(sr, Cr, rr.width, rr.height) || (Lr = Kr.dot && this.fit(sr, Cr, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (sr = Kr.element.dataset.crowded) && void 0 !== sr ? sr : "no") !== Lr && ("no" === Lr ? delete Kr.element.dataset.crowded : Kr.element.dataset.crowded = Lr), "hidden" !== Lr && (0, pq.b)(Kr.element, Kr.x, Kr.y)
        }
        Lr.length = 0
      }
      fit(rr, Lr, tr, pr) {
        const sr = rr - tr / 2,
          Kr = rr + tr / 2,
          Cr = Lr - pr,
          br = this.eN;
        for (let kr = 0; kr < br.length; kr += 4)
          if (sr < br[kr + 1] - 2 && Kr > br[kr] + 2 && Cr < br[kr + 3] - 2 && Lr > br[kr + 2] + 2) return !1;
        return br.push(sr, Kr, Cr, Lr), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.vx)
      }
    }
    const bq = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class kq {
      constructor() {
        this.cards = bq.map((rr => document.getElementsByClassName(rr))), this.watched = bq.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(rr) {
        rr - this.refreshedAt > 1e3 && (this.refreshedAt = rr, this.stale = !0);
        for (let tr = 0; tr < this.cards.length; tr++) {
          var Lr;
          const rr = null !== (Lr = this.cards[tr][0]) && void 0 !== Lr ? Lr : null;
          rr !== this.watched[tr] && this.watch(tr, rr)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let rr = 0; rr < this.watched.length; rr++) this.watch(rr, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const rr = this.list;
        rr.length = 0;
        for (const Lr of this.watched) {
          if (!Lr || Lr.closest(".NoRoom")) continue;
          const tr = Lr.getBoundingClientRect();
          let pr = tr.top,
            sr = tr.bottom;
          if (Lr === this.watched[0] && this.hud) {
            const rr = this.hud.getBoundingClientRect();
            pr = Math.max(pr, rr.top), sr = Math.min(sr, rr.bottom)
          }
          tr.width > 0 && sr > pr && rr.push(tr.left, tr.right, pr, sr)
        }
      }
      watch(rr, Lr) {
        const tr = this.watched[rr];
        var pr, sr;
        (tr && this.sizes.unobserve(tr), this.watched[rr] = Lr, this.stale = !0, Lr && this.sizes.observe(Lr), 0 === rr) && (null === (pr = this.hud) || void 0 === pr || pr.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (sr = null === Lr || void 0 === Lr ? void 0 : Lr.closest(".Baf2QuestHud")) && void 0 !== sr ? sr : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Sq = tr(40773);
    class Rq {
      constructor(rr) {
        this.onElement = rr, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(rr) {
        const Lr = [];
        for (let tr = 0; tr + 4 < rr.length; tr += 5) {
          const pr = [rr[tr], rr[tr + 1], rr[tr + 2]];
          Lr.push({
            key: pr.join(","),
            pos: pr,
            status: ps[rr[tr + 3]],
            kind: HL[rr[tr + 4]]
          })
        }
        this.markers = Lr, this.keys = new Set(Lr.map((rr => {
          let {
            key: Lr
          } = rr;
          return Lr
        }))), this.notify()
      }
      covers(rr) {
        return this.keys.has(rr)
      }
      get() {
        return this.markers
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      bind(rr) {
        let Lr = this.refs.get(rr);
        return Lr || (Lr = Lr => {
          const tr = this.elements.get(rr);
          var pr, sr;
          tr && (null === (pr = this.onElement) || void 0 === pr || pr.call(this, tr, !1));
          Lr ? (this.elements.set(rr, Lr), null === (sr = this.onElement) || void 0 === sr || sr.call(this, Lr, !0)) : (this.elements.delete(rr), this.refs.delete(rr))
        }, this.refs.set(rr, Lr)), Lr
      }
      onAfterRender(rr, Lr, tr) {
        for (const pr of this.markers) {
          const sr = this.elements.get(pr.key);
          if (!sr) continue;
          const Kr = (0, Sq.d)(sr, rr, Lr, pr.pos, 1.05, 24);
          Kr && tr.add(Kr, sr, .45, !0)
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    }
    const Nq = {
      noFuel: "Coal",
      outputFull: "Chest",
      noDeposit: "Iron Deposit",
      noPower: "Generator",
      noTree: "Maple Log",
      noSky: "Sky Tap",
      noCrops: "Wheat Seeds",
      noWater: "Fluid Tank",
      noOutlet: "Fluid Pipe"
    };
    const yq = (0, pr.memo)((function(rr) {
        let {
          status: Lr,
          kind: tr,
          bindRef: pr
        } = rr;
        const {
          t: sr
        } = (0, Hs.z)(), Kr = function(rr, Lr) {
          var tr;
          if ("noFuel" === rr) {
            var pr, sr;
            const rr = null === (pr = DL[Lr]) || void 0 === pr || null === (sr = pr.fuels) || void 0 === sr ? void 0 : sr.find((rr => pt.includes(rr)));
            return null !== rr && void 0 !== rr ? rr : Nq.noFuel
          }
          return void 0 !== (null === (tr = DL[Lr]) || void 0 === tr ? void 0 : tr.cryoMade) ? "noOutlet" === rr ? "Fluid Pipe" : "noInput" === rr ? "Biomass" : Nq[rr] : Nq[rr]
        }(Lr, tr);
        return (0, jK.jsxs)("div", {
          className: cs()("Baf2StallMarker", Lr),
          ref: pr,
          hidden: !0,
          children: [Kr && (0, jK.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, jK.jsx)(Ys.b, {
              itemName: Kr,
              amount: 0
            })
          }), (0, jK.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Lr ? "?" : "!"
          }), (0, jK.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: sr(`buildAFactory2Game:stallTag_${Lr}`)
          })]
        })
      })),
      qq = (0, pr.memo)((function(rr) {
        let {
          controller: Lr
        } = rr;
        const [tr, sr] = (0, pr.useState)((() => Lr.get()));
        return (0, pr.useEffect)((() => (sr(Lr.get()), Lr.subscribe((() => {
          sr(Lr.get())
        })))), [Lr]), (0, jK.jsx)("div", {
          className: "Baf2StallMarkers",
          children: tr.map((rr => (0, jK.jsx)(yq, {
            status: rr.status,
            kind: rr.kind,
            bindRef: Lr.bind(rr.key)
          }, rr.key)))
        })
      })),
      Bq = et.k + 150;
    class aq {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(rr, Lr) {
        const tr = Lr - rr;
        null === this.offset || tr < this.offset ? this.offset = tr : this.offset = Math.min(tr, this.offset + .02 * (Lr - this.sampledAt)), this.sampledAt = Lr
      }
      toLocal(rr) {
        var Lr;
        return rr + (null !== (Lr = this.offset) && void 0 !== Lr ? Lr : 0) + Bq
      }
    }
    var eq = tr(40780);
    const Zq = 15 * Math.PI / 180,
      vq = Math.SQRT2,
      wq = [4, 2];

    function xq(rr, Lr) {
      const tr = [1 / 0, 1 / 0, 1 / 0],
        pr = [-1 / 0, -1 / 0, -1 / 0];
      for (const kr of rr)
        for (let rr = 0; rr < 3; rr++) tr[rr] = Math.min(tr[rr], kr[rr]), pr[rr] = Math.max(pr[rr], kr[rr]);
      const sr = (tr[0] + pr[0]) / 2,
        Kr = (tr[1] + pr[1]) / 2,
        Cr = (tr[2] + pr[2]) / 2;
      let br = 0;
      for (const kr of rr) br = Math.max(br, Math.hypot(kr[0] - sr, kr[1] - Kr, kr[2] - Cr));
      return {
        x: sr,
        y: Kr,
        z: Cr,
        r: br + Lr
      }
    }

    function jq(rr, Lr, tr) {
      const pr = Lr.x - rr.x,
        sr = Lr.y - rr.y,
        Kr = Lr.z - rr.z,
        Cr = Math.sqrt(pr * pr + sr * sr + Kr * Kr);
      if (Cr <= Lr.r + 8) return 1;
      const br = Lr.r / Cr,
        kr = Math.sqrt(1 - br * br),
        Sr = kr < -rr.cosHalf,
        Rr = (pr * rr.dx + sr * rr.dy + Kr * rr.dz) / Cr;
      if (!Sr && Rr < rr.cosHalf * kr - rr.sinHalf * br) return 0;
      const Nr = tr * vq * rr.frameMs * rr.pxPerBlock / (Cr - Lr.r);
      for (let yr = 0; yr < wq.length; yr++)
        if (Nr * wq[yr] <= 1) return wq[yr];
      return 1
    }

    function gq(rr, Lr) {
      return {
        name: rr,
        at: Lr,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const cq = [0, 0, 0];

    function lq(rr, Lr, tr) {
      let [, pr, sr, Kr, Cr, br] = Lr;
      const kr = et.g * (null !== Cr && void 0 !== Cr ? Cr : 1),
        Sr = [];
      for (let qr = 0; qr < pr.length; qr += 3) Sr.push([pr[qr] + .5, pr[qr + 1] + .65, pr[qr + 2] + .5]);
      const Rr = [];
      for (let qr = 0; qr < Sr.length - 1; qr++) {
        const [rr, Lr] = [Sr[qr], Sr[qr + 1]];
        Rr.push([(rr[0] + Lr[0]) / 2, (rr[1] + Lr[1]) / 2, (rr[2] + Lr[2]) / 2])
      }
      const Nr = Sr.slice(1, -1),
        yr = new Uint8Array(Nr.length);
      for (const qr of null !== br && void 0 !== br ? br : []) yr[qr >> 1] |= 1 & qr ? 2 : 1;
      return {
        island: rr,
        length: Nr.length,
        loop: Kr,
        cellsPerMs: kr,
        edges: Rr,
        ge: Nr,
        bounds: xq([...Rr, ...Nr], .3),
        changed: !0,
        culled: !1,
        hide: yr,
        items: sr.map((rr => {
          let [Lr, pr] = rr;
          return gq(Lr, (0, et.A)(Lr, pr, tr, kr).at)
        }))
      }
    }

    function fq(rr, Lr) {
      const {
        items: tr
      } = rr;
      if (0 === tr.length) return;
      const pr = rr.length / rr.cellsPerMs,
        sr = Math.floor((Lr - tr[0].at) / pr) - 1;
      if (sr > 0)
        for (const Kr of tr) Kr.at += sr * pr
    }

    function uq(rr, Lr) {
      const tr = Math.min(Math.floor(Lr), rr.length - 1),
        pr = rr.hide[tr];
      return 0 !== pr && 0 !== (pr & (Lr - tr < .5 ? 1 : 2))
    }

    function Hq(rr, Lr) {
      const tr = Math.min(Math.floor(Lr), rr.length - 1),
        pr = Lr - tr,
        sr = pr < .5,
        Kr = sr ? rr.edges[tr] : rr.ge[tr],
        Cr = sr ? rr.ge[tr] : rr.edges[tr + 1],
        br = sr ? 2 * pr : 2 * pr - 1;
      cq[0] = Kr[0] + (Cr[0] - Kr[0]) * br, cq[1] = Kr[1] + (Cr[1] - Kr[1]) * br, cq[2] = Kr[2] + (Cr[2] - Kr[2]) * br
    }
    const Eq = Math.PI / 4;
    class Yq {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new aq, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
          x: 0,
          y: 0,
          z: 0,
          dx: 0,
          dy: 0,
          dz: 1,
          cosHalf: -1,
          sinHalf: 0,
          pxPerBlock: 0,
          frameMs: 0
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.vx = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(rr) {
        const Lr = performance.now();
        this.clock.sample(rr.baf2BeltLinesAt, Lr), this.queue(rr.baf2BeltLinesAt, rr, 0, null, null, 0), this.applyDue(Lr)
      }
      onMoves(rr) {
        const Lr = performance.now(),
          tr = rr.baf2BeltMovesAt;
        this.clock.sample(tr, Lr);
        for (const [pr, sr, Kr, Cr] of rr.baf2BeltMoveList) null === sr ? this.queue(tr - Kr, null, pr, null, null, null !== Cr && void 0 !== Cr ? Cr : 0) : this.queue(tr - Kr, null, pr, sr, null !== Cr && void 0 !== Cr ? Cr : null, 0);
        this.applyDue(Lr)
      }
      start(rr) {
        this.pool = new eq.d(rr, {
          scale: .3,
          yaw: Eq
        }, 64), this.vx(), window.addEventListener("resize", this.vx)
      }
      onAfterRender(rr) {
        const {
          pool: Lr
        } = this;
        if (!Lr) return;
        const tr = performance.now(),
          pr = tr - this.lastRenderAt;
        this.lastRenderAt = tr, pr < 100 && (this.frameMs += .1 * (pr - this.frameMs));
        const sr = tr + this.frameMs;
        this.applyDue(sr);
        const Kr = rr.cameraPosition,
          Cr = Lr.follow(Kr);
        this.setView(rr, Kr);
        const br = this.frame++;
        for (let kr = 0; kr < this.shown.length; kr++) {
          const rr = this.shown[kr],
            tr = jq(this.view, rr.bounds, rr.cellsPerMs),
            pr = rr.culled && 0 !== tr;
          if (rr.culled = 0 === tr, !Cr && !rr.changed && !pr && (0 === tr || (br + kr) % tr !== 0)) continue;
          rr.changed = !1, rr.loop && (fq(rr, sr), (0, et.v)(rr.items, rr.length, sr, rr.cellsPerMs));
          let Kr = rr.length;
          for (let br = 0; br < rr.items.length; br++) {
            const tr = rr.items[br],
              pr = (0, et.E)(tr.at, Kr, sr, rr.cellsPerMs);
            if (Kr = pr - et.p, uq(rr, pr)) {
              null === tr.kind || tr.hidden || (tr.kind.hide(tr.slot), tr.hidden = !0);
              continue
            }
            let kr = tr.kind;
            if (null === kr) {
              if (kr = Lr.kindOf(tr.name), null === kr) continue;
              tr.kind = kr, tr.slot = kr.take(), tr.hidden = !0, tr.drawn = NaN
            } else if (pr === tr.drawn && !tr.hidden && !Cr) continue;
            Hq(rr, pr), kr.write(tr.slot, cq[0], cq[1], cq[2]), tr.hidden = !1, tr.drawn = pr
          }
        }
        Lr.commit()
      }
      dispose() {
        var rr;
        window.removeEventListener("resize", this.vx), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (rr = this.pool) || void 0 === rr || rr.dispose(), this.pool = null
      }
      setView(rr, Lr) {
        const {
          cameraDir: tr,
          lastDir: pr
        } = this, sr = rr.cameraDirection;
        for (let Rr = 0; Rr < 3; Rr++) pr[Rr] = tr[Rr], tr[Rr] = sr[Rr];
        const Kr = tr[0] * pr[0] + tr[1] * pr[1] + tr[2] * pr[2],
          Cr = Number.isNaN(Kr) ? 0 : Math.acos(Math.min(1, Math.max(-1, Kr))),
          {
            width: br,
            height: kr
          } = this,
          Sr = rr.tanHalfFovX;
        ! function(rr, Lr, tr, pr, sr, Kr, Cr) {
          let br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          rr.x = Lr[0], rr.y = Lr[1], rr.z = Lr[2], rr.dx = tr[0], rr.dy = tr[1], rr.dz = tr[2];
          const kr = Math.min(Math.PI, Math.atan(Math.sqrt(pr * pr + sr * sr)) + Zq + br);
          rr.cosHalf = Math.cos(kr), rr.sinHalf = Math.sin(kr), rr.pxPerBlock = Kr / (2 * sr), rr.frameMs = Cr
        }(this.view, Lr, tr, Sr, Sr * kr / br, kr * window.devicePixelRatio, this.frameMs, Cr)
      }
      queue(rr, Lr, tr, pr, sr, Kr) {
        const Cr = Math.max(this.clock.toLocal(rr), this.lastPendingAt);
        this.lastPendingAt = Cr, this.pending.push({
          at: Cr,
          lines: Lr,
          line: tr,
          name: pr,
          pos: sr,
          idx: Kr
        })
      }
      applyDue(rr) {
        const {
          pending: Lr
        } = this;
        for (; this.pendingHead < Lr.length && Lr[this.pendingHead].at <= rr;) {
          const rr = Lr[this.pendingHead++];
          if (rr.lines) this.applyLines(rr.lines, rr.at), rr.lines = null;
          else {
            const Lr = this.lines.get(rr.line);
            Lr && this.applyMove(Lr, rr, rr.at)
          }
        }
        this.pendingHead === Lr.length ? (Lr.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Lr.length && (Lr.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(rr, Lr) {
        this.clearIsland(rr.baf2BeltIsland);
        for (const tr of rr.baf2BeltLineList) this.lines.set(tr[0], lq(rr.baf2BeltIsland, tr, Lr));
        this.shown = [...this.lines.values()]
      }
      applyMove(rr, Lr, tr) {
        let {
          name: pr,
          pos: sr,
          idx: Kr
        } = Lr;
        rr.changed = !0, rr.loop && (fq(rr, tr), (0, et.v)(rr.items, rr.length, tr, rr.cellsPerMs)), null !== pr && null !== sr ? (0, et.z)(rr.items, rr.length, gq(pr, tr), sr, tr, rr.cellsPerMs) : null !== pr ? rr.items.push(gq(pr, tr)) : rr.items.length > Kr && this.release((0, et.F)(rr.items, rr.length, tr, rr.cellsPerMs, Kr))
      }
      clearIsland(rr) {
        for (const [Lr, tr] of this.lines)
          if (tr.island === rr) {
            for (const rr of tr.items) this.release(rr);
            this.lines.delete(Lr)
          }
      }
      release(rr) {
        null !== rr.kind && (rr.kind.release(rr.slot), rr.kind = null, rr.slot = -1, rr.hidden = !0, rr.drawn = NaN)
      }
    }
    var Fq = tr(38839),
      iq = tr(40794);

    function nq(rr) {
      let {
        depth: Lr,
        store: tr,
        t: sr
      } = rr;
      const Kr = function(rr) {
        const [Lr, tr] = (0, pr.useState)(rr.lastPlayerY());
        return (0, rR.d)(Ps, tr), (0, pr.useEffect)((() => {
          tr(rr.lastPlayerY())
        }), [rr]), Lr
      }(tr);
      if (null === Kr) return null;
      const [Cr, br] = Lr, kr = Kr > Cr ? Cr : null !== br && Kr < br ? br : null, Sr = {
        y: vK(Kr),
        target: null === kr ? "" : vK(kr)
      };
      return (0, jK.jsx)("span", {
        className: cs()("Baf2QuestDepth", {
          Reached: null === kr
        }),
        children: sr(`${sR}${null===kr?"questDepthReached":"questDepth"}`, Sr)
      })
    }

    function Dq(rr) {
      let {
        also: Lr,
        view: tr,
        t: pr
      } = rr;
      return (0, jK.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, jK.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, jK.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jK.jsx)("strong", {
            children: pr(`${sR}questAlsoDownHere`)
          }), (0, jK.jsx)("span", {
            className: "Baf2QuestChips",
            children: Lr.map((rr => {
              let [Lr, sr, Kr, Cr] = rr;
              return (0, jK.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": pr(`${sR}questAlsoItem`, {
                  item: CR(pr, tr.itemNames[Lr], Lr),
                  have: String(sr),
                  need: String(Kr)
                }),
                children: [(0, jK.jsx)(SR, {
                  item: Lr
                }), (0, jK.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${sr}/${Kr}`
                }), null !== Cr && (0, jK.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: pr(`${sR}questAlsoDepth`, {
                    y: vK(Cr)
                  })
                })]
              }, Lr)
            }))
          })]
        })]
      })
    }
    var Tq = tr(4970),
      Jq = tr(2444);

    function Wq(rr) {
      let {
        expanded: Lr,
        inventoryOpen: tr,
        children: sr
      } = rr;
      const Kr = (0, pr.useRef)(null);
      return (0, pr.useEffect)((() => {
        const rr = Kr.current,
          Lr = null === rr || void 0 === rr ? void 0 : rr.closest(".RightElements"),
          pr = null === rr || void 0 === rr ? void 0 : rr.firstElementChild;
        if (!rr || !Lr || !pr) return;
        const sr = Jq.e.add(rr);
        let Cr = "";
        const br = (0, iq.c)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Lr, pr], (() => {
          const sr = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === sr.length) return;
          const Kr = Math.max(...sr.map((rr => rr.getBoundingClientRect().bottom))),
            br = Lr.getBoundingClientRect(),
            kr = tr ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (kr) {
            const Lr = parseFloat(getComputedStyle(pr).marginLeft) + parseFloat(getComputedStyle(pr).marginRight),
              tr = br.right - kr.getBoundingClientRect().right - 8 - Lr;
            rr.style.setProperty("--baf2-quest-room", `${tr}px`), rr.classList.toggle("NoRoom", tr < 150)
          } else rr.style.removeProperty("--baf2-quest-room"), rr.classList.remove("NoRoom");
          const Sr = Kr - br.top + 8,
            Rr = function(rr, Lr, tr) {
              const pr = Lr.getBoundingClientRect(),
                sr = rr.getBoundingClientRect(),
                Kr = (0, Tq.l)(sr.left, sr.right, pr.top + tr);
              if (null !== Kr && Kr < pr.bottom) return Kr - pr.top;
              return pr.height - (parseFloat(getComputedStyle(Lr).paddingBottom) || 0)
            }(rr, Lr, Sr) - 8,
            Nr = window.innerHeight / 2 - br.top,
            {
              top: yr,
              maxHeight: qr
            } = function(rr, Lr, tr, pr, sr) {
              const Kr = Math.min(tr, Math.max(0, Lr - rr)),
                Cr = sr ? rr : Math.max(rr, Math.min(pr - Kr / 2, Lr - Kr));
              return {
                top: Cr,
                maxHeight: Math.max(0, Lr - Cr)
              }
            }(Sr, Rr, function(rr) {
              const Lr = rr.firstElementChild,
                tr = Lr ? Lr.scrollHeight - Lr.clientHeight : 0;
              return rr.getBoundingClientRect().height + Math.max(0, tr)
            }(pr), Nr, (0, xK.e)()),
            Br = `${yr} ${qr} ${rr.classList.contains("NoRoom")}`;
          Br !== Cr && (Cr = Br, rr.style.top = `${yr}px`, rr.style.maxHeight = `${qr}px`, Jq.e.changed())
        }));
        return () => {
          br(), sr()
        }
      }), [tr]), (0, jK.jsx)("div", {
        ref: Kr,
        className: cs()("Baf2QuestHud", {
          Expanded: Lr
        }),
        children: sr
      })
    }

    function Pq(rr) {
      let {
        amount: Lr,
        t: tr
      } = rr;
      return (0, jK.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, jK.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, jK.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: tr(`${sR}questStepsDone`, {
            amount: String(Lr)
          })
        })]
      })
    }

    function oq(rr) {
      let {
        pulse: Lr
      } = rr;
      return 0 === Lr ? null : (0, jK.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Lr)
    }

    function Oq(rr) {
      var Lr;
      let {
        store: tr
      } = rr;
      const sr = (0, rR.g)(Ws, tr.get()),
        [Kr, Cr] = (0, pr.useState)(!1),
        {
          t: br
        } = (0, Hs.z)(),
        kr = (0, xK.g)(),
        {
          openInGameMenuName: Sr,
          openEverythingMenuName: Rr
        } = (0, ws.q)(["openInGameMenuName", "openEverythingMenuName"]),
        Nr = "inventory" === Sr && null === Rr,
        yr = null !== Sr && !Nr || null !== Rr;
      if (! function(rr) {
          return null !== rr.name || null !== rr.side
        }(sr) || yr || "off" === sr.tutorial) return null;
      const qr = Xs(sr.rows),
        Br = qr.filter((rr => rr.done)).length,
        ar = function(rr, Lr) {
          const tr = ms(rr);
          let pr = 0;
          return rr.filter(((rr, sr) => !!rr.justFinished || !(rr.done || sr < tr || pr > Lr) && (pr++, !0)))
        }(sr.rows, kr ? 0 : 2),
        er = kr ? ar : function(rr, Lr) {
          const tr = Lr.filter((rr => !rr.justFinished));
          if (tr.length < 2) return [...Lr];
          const pr = rr.indexOf(tr[0]),
            sr = rr.indexOf(tr[tr.length - 1]),
            Kr = new Set(Xs(rr));
          return rr.filter(((rr, tr) => Lr.includes(rr) || rr.done && Kr.has(rr) && tr > pr && tr < sr))
        }(sr.rows, ar),
        Zr = Kr ? sr.rows : er,
        vr = Kr || kr ? [] : function(rr, Lr) {
          const tr = new Array(Lr.length + 1).fill(0),
            pr = new Set(Xs(rr));
          let sr = 0;
          for (const Kr of rr) sr < Lr.length && Kr === Lr[sr] ? sr++ : Kr.done && pr.has(Kr) && tr[sr]++;
          return tr
        }(sr.rows, er),
        wr = Kr || er.length < sr.rows.length || null !== sr.reward,
        xr = Is(sr),
        jr = xr ? br(`${sR}questLineComplete`) : sr.tier ? yR(br, sr.tier) : br(`${sR}currentQuest`),
        gr = function(rr) {
          var Lr, tr;
          if (Is(rr)) return null;
          const pr = null === (Lr = rr.chapters) || void 0 === Lr ? void 0 : Lr.find((Lr => {
            let [tr] = Lr;
            return tr === rr.tier
          }));
          if (!pr) return null;
          const sr = pr[1].filter((rr => !rr[4]));
          if (0 === sr.length) return null;
          const Kr = null === (tr = rr.name) || void 0 === tr ? void 0 : tr[0],
            Cr = rr => sr.findIndex((Lr => Lr[0] === Kr && (!rr || !Lr[3]))),
            br = Cr(!0),
            kr = br >= 0 ? br : Cr(!1);
          if (kr >= 0) return [kr + 1, sr.length];
          const Sr = sr.filter((rr => rr[3])).length;
          return [Math.min(Sr + 1, sr.length), sr.length]
        }(sr);
      return (0, jK.jsx)(Fq.g, {
        placement: "topRight",
        children: (0, jK.jsx)(Wq, {
          expanded: Kr,
          inventoryOpen: Nr,
          children: (0, jK.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: KR,
            children: [null !== sr.name && (0, jK.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, jK.jsx)(oq, {
                pulse: sr.pulse
              }), (0, jK.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, jK.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [jr, gr && (0, jK.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": br(`${sR}questPlaceLabel`, {
                      n: String(gr[0]),
                      total: String(gr[1])
                    }),
                    children: br(`${sR}questPlace`, {
                      n: String(gr[0]),
                      total: String(gr[1])
                    })
                  }), sr.tier && sr.core && !xr && (0, jK.jsx)(qR, {
                    core: sr.core,
                    t: br
                  })]
                })
              }), (0, jK.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: br(`${sR}${sr.name[0]}`, bR(sr.name[1]))
              }), (qr.length > 1 || wr) && (0, jK.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [qr.length > 1 && (0, jK.jsx)(BR, {
                  rows: qr,
                  t: br
                }), wr && (0, jK.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Kr,
                  onClick: () => {
                    Cr(!Kr)
                  },
                  children: [(0, jK.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: br(`${sR}questStepsToggle`, {
                      done: String(Br),
                      total: String(qr.length)
                    })
                  }), (0, jK.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Kr ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, jK.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Zr.map(((rr, Lr) => {
                  var Kr;
                  const Cr = rr.current && sr.depth;
                  return (0, jK.jsxs)(pr.Fragment, {
                    children: [(null !== (Kr = vr[Lr]) && void 0 !== Kr ? Kr : 0) > 0 && (0, jK.jsx)(Pq, {
                      amount: vr[Lr],
                      t: br
                    }), (0, jK.jsx)(aR, {
                      row: rr,
                      view: sr,
                      t: br,
                      extra: Cr && (0, jK.jsx)(nq, {
                        depth: Cr,
                        store: tr,
                        t: br
                      })
                    })]
                  }, rr.id)
                })), (null !== (Lr = vr[Zr.length]) && void 0 !== Lr ? Lr : 0) > 0 && (0, jK.jsx)(Pq, {
                  amount: vr[Zr.length],
                  t: br
                }), sr.also.length > 0 && (0, jK.jsx)(Dq, {
                  also: sr.also,
                  view: sr,
                  t: br
                })]
              }), Kr && sr.reward && (0, jK.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [br(`${sR}questReward`), (0, jK.jsx)(SR, {
                  item: sr.reward
                }), CR(br, sr.itemNames[sr.reward], sr.reward)]
              })]
            }), sr.side && (0, jK.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [As(sr, Date.now()) && (0, jK.jsx)(oq, {
                pulse: sr.sideCameUpAt
              }), (0, jK.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: br(`${sR}questSide`)
              }), (0, jK.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: br(`${sR}${sr.side.name[0]}`, bR(sr.side.name[1]))
              }), (0, jK.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, jK.jsx)(aR, {
                  row: sr.side.row,
                  view: sr,
                  t: br
                })
              })]
            })]
          })
        })
      })
    }
    const Aq = "baf2ToastView";
    class dq {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = rr, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: rr,
          holdMs: Lr
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const rr = this.dropCovered();
          rr && this.show(rr.message, rr.holdMs)
        }), 250));
        const tr = this.dropCovered();
        null !== tr && (tr.holdMs > 0 || "baf2ToastCelebrate" === tr.message.baf2ToastStyle) && "baf2ToastCelebrate" !== rr.baf2ToastStyle && this.show(tr.message, tr.holdMs);
        const pr = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== rr.baf2ToastStyle && pr > 0) return this.pending = {
          message: rr,
          holdMs: Lr
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const rr = this.pending;
          this.pending = null, rr && this.present(rr.message, rr.holdMs)
        }), pr));
        this.present(rr, Lr)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(rr, Lr) {
        this.clearTimers(), this.pending = null;
        const tr = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: rr.baf2ToastText,
          style: rr.baf2ToastStyle,
          swapped: tr,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === rr.baf2ToastStyle ? 1500 : Lr), this.qN();
        const pr = Math.min(8e3, Math.max(1e3, rr.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), pr)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.qN(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.qN()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const rr = this.covering;
        return this.covering = null, rr
      }
      qN() {
        Ds.l.qN(Aq, this.view, !0)
      }
    }
    var Iq = tr(88);
    const Xq = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Mq(rr) {
      let {
        store: Lr
      } = rr;
      const tr = (0, rR.g)(Aq, Lr.get()),
        {
          openInGameMenuName: pr,
          openEverythingMenuName: sr
        } = (0, ws.q)(["openInGameMenuName", "openEverythingMenuName"]),
        Kr = tr && (0, jK.jsxs)("div", {
          className: cs()("Baf2Toast", Xq[tr.style], {
            Swapped: tr.swapped,
            Leaving: tr.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === tr.style && (0, jK.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, jK.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, jK.jsx)(Fs.c, {
              text: tr.text
            })
          })]
        }, tr.id);
      return null !== pr && null === sr ? (0, Iq.createPortal)((0, jK.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Kr
      }), document.body) : (0, jK.jsx)(Fq.g, {
        children: Kr
      })
    }
    const hq = "baf2AreaView";
    class mq {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.QS = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.QS = null
      }
      arrive(rr, Lr) {
        Lr && function(rr) {
          return "home" === rr.baf2AreaPlace && void 0 !== rr.baf2AreaNameText
        }(rr) ? this.QS = rr : this.show(rr)
      }
      release() {
        const rr = this.QS;
        null !== rr && this.show(rr)
      }
      show(rr) {
        this.clearTimer(), this.QS = null;
        const Lr = void 0 === rr.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: rr,
          ms: Lr
        }, this.qN(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.qN()
        }), Lr)
      }
      dispose() {
        this.clearTimer(), this.QS = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      qN() {
        Ds.l.qN(hq, this.view, !0)
      }
    }
    var Gq = tr(2441);

    function Qq(rr) {
      var Lr;
      let {
        store: tr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), Kr = (0, rR.g)(hq, tr.get()), [Cr, br] = (0, pr.useState)(null);
      if ((0, Gq.f)(Cr), !Kr) return null;
      const {
        area: kr
      } = Kr, Sr = kr.baf2AreaResetMinutes;
      return (0, jK.jsxs)("div", {
        ref: br,
        className: "Baf2AreaBanner",
        "data-baf2-place": kr.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Kr.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, jK.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), kr.baf2AreaHeading && (0, jK.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: sr(kr.baf2AreaHeading)
        }), (0, jK.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Lr = kr.baf2AreaNameText) && void 0 !== Lr ? Lr : sr(kr.baf2AreaName)
        }), kr.baf2AreaNote && (0, jK.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: sr(kr.baf2AreaNote)
        }), void 0 !== Sr && (0, jK.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: sr("buildAFactory2Game:areaWildsReset", {
            time: wK(sr, 60 * Sr)
          })
        })]
      }, Kr.id)
    }
    const Vq = "baf2GearGauge";
    class zq {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Ve(rr) {
        var Lr;
        if (this.clearLinger(), null === rr.gearPowerKind) return void this.set(null);
        const tr = "jetpack" === rr.gearPowerKind && (pr = rr.gearChargeState, sr = rr.gearCharge, "flying" === pr || "charging" === pr || "outOfCharge" === pr || "ceiling" === pr || "offPlot" === pr || "noPower" === pr && sr <= 0);
        var pr, sr;
        const Kr = !0 === (null === (Lr = this.view) || void 0 === Lr ? void 0 : Lr.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Cr = tr || "jetpack" === rr.gearPowerKind && Kr;
        this.set({
          gauge: rr,
          jetShown: Cr
        }), Cr && !tr && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(rr) {
        this.view = rr, Ds.l.qN(Vq, rr, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Uq = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function rB(rr) {
      let {
        store: Lr
      } = rr;
      const tr = (0, rR.g)(Vq, Lr.get());
      return tr ? "jetpack" === tr.gauge.gearPowerKind ? (0, jK.jsx)(LB, {
        view: tr
      }) : (0, jK.jsx)(tB, {
        gauge: tr.gauge
      }) : null
    }

    function LB(rr) {
      let {
        view: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)(), {
        gauge: pr
      } = Lr, sr = pr.gearChargeMax > 0 ? Math.max(0, Math.min(1, pr.gearCharge / pr.gearChargeMax)) : 0, Kr = Uq[pr.gearChargeState], Cr = Kr ? tr(Kr) : null;
      return (0, jK.jsxs)("div", {
        className: cs()("Baf2JetArc", {
          Shown: Lr.jetShown,
          Low: sr < .2,
          Warm: sr >= .2 && sr < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - sr)
        },
        "aria-hidden": !Lr.jetShown,
        children: [(0, jK.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, jK.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: pB,
            pathLength: 100
          }), (0, jK.jsx)("path", {
            className: "Baf2JetArcFill",
            d: pB,
            pathLength: 100
          })]
        }), (0, jK.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * sr), "%"]
        }), Cr && (0, jK.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Cr
        })]
      })
    }

    function tB(rr) {
      let {
        gauge: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)(), pr = function(rr, Lr) {
        switch (Lr.gearPowerKind) {
          case "skyPack":
            return rr("buildAFactory2Game:gearSkyPack", {
              charge: Lr.gearCharge,
              max: Lr.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return rr("buildAFactory2Game:gearIslandDraw", {
              power: Vr(Lr.gearIslandPower),
              cost: Vr(Lr.gearCostPerUse)
            });
          case "barrier":
            return rr("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Lr.gearCharge),
              max: Lr.gearChargeMax,
              power: Vr(Lr.gearIslandPower)
            });
          default:
            return null
        }
      }(tr, Lr);
      return null === pr ? null : (0, jK.jsx)(Fq.g, {
        children: (0, jK.jsx)("div", {
          className: cs()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Lr.gearChargeState || "outOfCharge" === Lr.gearChargeState
          }),
          role: "status",
          children: pr
        })
      })
    }
    const pB = (() => {
      const rr = rr => {
        const Lr = rr * Math.PI / 180;
        return `${(40*Math.cos(Lr)).toFixed(2)} ${(40*Math.sin(Lr)).toFixed(2)}`
      };
      return `M ${rr(160)} A 40 40 0 1 1 ${rr(380)}`
    })();
    class sB {
      constructor(rr) {
        this.onElement = rr, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Ve(rr) {
        let Lr = rr.baf2LabelsReset || rr.baf2LabelsIsland !== this.island;
        Lr && (this.labels.clear(), this.island = rr.baf2LabelsIsland);
        for (const [tr, pr, sr, Kr, Cr] of rr.baf2LabelsList) {
          const rr = `${tr},${pr},${sr}`,
            br = this.labels.get(rr);
          null === Kr ? Lr = this.labels.delete(rr) || Lr : br && br.item === Kr && (br.count === Cr || br.count >= 0 && Cr >= 0) ? br.count !== Cr && (br.count = Cr, this.writeCount(rr, Cr)) : (this.labels.set(rr, {
            key: rr,
            pos: [tr, pr, sr],
            item: Kr,
            count: Cr
          }), this.writeCount(rr, Cr), Lr = !0)
        }
        if (this.changes++, Lr) {
          this.snapshot = [...this.labels.values()];
          for (const rr of this.listeners) rr()
        }
      }
      bindCount(rr) {
        const Lr = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${rr}`;
        let tr = this.countRefs.get(Lr);
        return tr || (tr = tr => {
          var pr, sr;
          tr ? (this.countElements.set(Lr, tr), this.writeCount(rr, null !== (pr = null === (sr = this.labels.get(rr)) || void 0 === sr ? void 0 : sr.count) && void 0 !== pr ? pr : -1)) : (this.countElements.delete(Lr), this.countRefs.delete(Lr))
        }, this.countRefs.set(Lr, tr)), tr
      }
      setCountWords(rr) {
        this.countWords = rr;
        for (const [Lr, tr] of this.labels) this.writePart(`words|${Lr}`, rr(tr.count), tr.count)
      }
      writeCount(rr, Lr) {
        this.writePart(`bare|${rr}`, ZK(Lr), Lr), this.countElements.has(`words|${rr}`) && this.writePart(`words|${rr}`, this.countWords(Lr), Lr)
      }
      writePart(rr, Lr, tr) {
        const pr = this.countElements.get(rr);
        if (!pr || tr < 0) return;
        const sr = pr.firstChild;
        sr && 3 === sr.nodeType && !sr.nextSibling ? sr.nodeValue !== Lr && (sr.nodeValue = Lr) : pr.textContent !== Lr && (pr.textContent = Lr)
      }
      list() {
        return this.snapshot
      }
      at(rr) {
        return this.labels.get(`${rr[0]},${rr[1]},${rr[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      bind(rr) {
        let Lr = this.refs.get(rr);
        return Lr || (Lr = Lr => {
          const tr = this.elements.get(rr);
          var pr, sr;
          tr && (null === (pr = this.onElement) || void 0 === pr || pr.call(this, tr, !1));
          Lr ? (this.elements.set(rr, Lr), null === (sr = this.onElement) || void 0 === sr || sr.call(this, Lr, !0)) : (this.elements.delete(rr), this.refs.delete(rr))
        }, this.refs.set(rr, Lr)), Lr
      }
      onAfterRender(rr, Lr, tr, pr) {
        for (const sr of this.snapshot) {
          const Kr = this.elements.get(sr.key);
          if (!Kr) continue;
          if (pr(sr.key)) {
            (0, pq.c)(Kr, !0);
            continue
          }
          const Cr = (0, Sq.d)(Kr, rr, Lr, sr.pos, 1.1, 24);
          Cr && tr.add(Cr, Kr, 0, !1)
        }
      }
    }
    const KB = (0, pr.memo)((function(rr) {
        let {
          item: Lr
        } = rr;
        return (0, jK.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, jK.jsx)(Ys.b, {
            itemName: Lr,
            amount: 0
          })
        })
      })),
      CB = (0, pr.memo)((function(rr) {
        let {
          label: Lr,
          bindRef: tr,
          countRef: pr,
          wordsRef: sr
        } = rr;
        return (0, jK.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: tr,
          hidden: !0,
          children: [(0, jK.jsx)(KB, {
            item: Lr.item
          }), Lr.count >= 0 && (0, jK.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, jK.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: sr
            }), (0, jK.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: pr
            })]
          })]
        })
      })),
      bB = (0, pr.memo)((function(rr) {
        let {
          store: Lr
        } = rr;
        const {
          t: tr
        } = (0, Hs.z)(), [sr, Kr] = (0, pr.useState)((() => Lr.list()));
        return (0, pr.useEffect)((() => (Kr(Lr.list()), Lr.subscribe((() => {
          Kr(Lr.list())
        })))), [Lr]), (0, pr.useEffect)((() => {
          Lr.setCountWords((rr => tr("buildAFactory2Game:labelSiloCount", {
            count: ZK(rr)
          })))
        }), [Lr, tr]), (0, jK.jsx)("div", {
          className: "Baf2IslandLabels",
          children: sr.map((rr => -2 === rr.count ? null : (0, jK.jsx)(CB, {
            label: rr,
            bindRef: Lr.bind(rr.key),
            countRef: Lr.bindCount(rr.key),
            wordsRef: Lr.bindCount(rr.key, "words")
          }, rr.key)))
        })
      })),
      kB = {
        read: () => !0,
        write: () => {}
      };

    function SB(rr) {
      return `${rr[0]},${rr[1]},${rr[2]}`
    }

    function RB(rr) {
      let [Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr] = rr;
      const qr = void 0 === Nr || void 0 === yr ? function(rr) {
        return [Math.floor((rr - 1) / 2), 0]
      }(Kr) : [Nr, yr];
      return {
        kind: 0 === kr ? "reactor" : "battery",
        box: It([Lr, tr, pr], sr, Kr, Cr, br, qr),
        formed: 1 === Sr,
        level: Rr
      }
    }
    class NB {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kB;
        this.guideSetting = rr, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = rr.read()
      }
      Ve(rr) {
        var Lr;
        const tr = new Map;
        for (const pr of rr.baf2RxPlanList) {
          const rr = RB(pr);
          tr.set(SB(rr.box.ctrl), rr)
        }
        this.plans = tr, this.layouts = new Map((null !== (Lr = rr.baf2RxLayouts) && void 0 !== Lr ? Lr : []).map((rr => {
          let [Lr, tr, pr, sr] = rr;
          return [SB([Lr, tr, pr]), sr]
        }))), this.predicted.clear(), rr.baf2RxFormedAt && (this.formed = {
          ctrl: rr.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const pr of [...this.startersOff]) {
          const rr = tr.get(pr);
          rr && !rr.formed || this.startersOff.delete(pr)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((rr => this.planByKey(rr)))
      }
      planAt(rr) {
        return this.planByKey(SB(rr))
      }
      predictSize(rr, Lr) {
        this.predicted.set(SB(rr), Lr), this.changed()
      }
      unpredict(rr) {
        this.predicted.delete(SB(rr)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(rr) {
        var Lr;
        const tr = SB(rr);
        return this.predicted.has(tr) ? null : null !== (Lr = this.layouts.get(tr)) && void 0 !== Lr ? Lr : null
      }
      showsStarter(rr) {
        return !this.startersOff.has(SB(rr))
      }
      setStarter(rr, Lr) {
        const tr = SB(rr);
        Lr ? this.startersOff.delete(tr) : this.startersOff.add(tr), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(rr) {
        this.guide = rr, this.guideSetting.write(rr), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(rr) {
        const Lr = this.plans.get(rr);
        if (!Lr) return null;
        const tr = this.predicted.get(rr);
        return tr ? {
          ...Lr,
          box: Mt(Lr.box, Lr.kind, tr[0], tr[1], tr[2])
        } : Lr
      }
      changed() {
        this.version++;
        for (const rr of this.listeners) rr()
      }
    }
    var yB = tr(192);
    const qB = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function BB(rr, Lr, tr, pr) {
      const sr = rr.length / 3;
      for (let Kr = 0; Kr < qB.length / 3; Kr++) rr.push(qB[3 * Kr] * pr[0] / 2 + tr[0], qB[3 * Kr + 1] * pr[1] / 2 + tr[1], qB[3 * Kr + 2] * pr[2] / 2 + tr[2]);
      for (let Kr = sr; Kr < sr + 24; Kr += 4) Lr.push(Kr, Kr + 1, Kr + 2, Kr, Kr + 2, Kr + 3)
    }

    function aB(rr, Lr, tr) {
      const pr = Lr[0][0],
        sr = [],
        Kr = [];
      for (const [Cr, br] of Lr) BB(sr, Kr, [Cr[0] - pr[0], Cr[1] - pr[1], Cr[2] - pr[2]], br);
      return rr.createGameMesh({
        positions: sr,
        indices: Kr
      }, tr, pr)
    }

    function eB(rr, Lr) {
      const tr = rr.w - 2,
        pr = rr.d - 2;
      return 1 === function(rr, Lr, tr, pr) {
        const [sr, Kr, Cr] = rr;
        if (Number(sr <= 2) + Number(Kr <= 2) + Number(Cr <= 2) >= 2) return function(rr, Lr, tr) {
          return (rr + Lr + tr) % 2 === 0 ? 1 : 3
        }(Lr, tr, pr);
        const [br, kr] = sr >= Kr && sr >= Cr ? [tr, pr] : Kr >= Cr ? [Lr, pr] : [Lr, tr];
        return br % 2 === 0 && kr % 2 === 0 ? 1 : 3
      }([tr, rr.h - 2, pr], Lr % tr, Math.floor(Lr / (tr * pr)), Math.floor(Lr / tr) % pr) ? "rod" : "channel"
    }

    function ZB(rr, Lr, tr) {
      if ("reactor" !== rr.kind || rr.formed || !Lr) return !1;
      const pr = Gt(rr.box);
      for (let sr = 0; sr < pr; sr++) {
        const rr = tr(sr);
        if (null !== rr && Ft(rr)) return !1
      }
      return !0
    }

    function vB(rr, Lr, tr, pr, sr) {
      var Kr;
      let Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const br = Lp(rr.box, Lr),
        kr = Kp(rr.kind, br, tr);
      if ("wrong" === kr || "blocked" === kr) return "wrong";
      if (!sr) return null;
      if ("inside" === br && "reactor" === rr.kind && "Air" === it(tr)) {
        if (null !== Cr) {
          var Sr;
          const tr = zN[UN(Cr, tp(rr.box, Lr))];
          return tr && null !== (Sr = jk(tr)) && void 0 !== Sr ? Sr : null
        }
        if (pr) return eB(rr.box, tp(rr.box, Lr))
      }
      if ("missing" !== kr) return null;
      const Rr = Cp(rr.kind, br);
      return null === Rr ? null : null !== (Kr = jk(Rr)) && void 0 !== Kr ? Kr : null
    }
    const wB = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function xB(rr, Lr, tr) {
      const pr = tr => {
        const pr = Lr(Ut(rr.box, tr));
        return null !== pr && function(rr, Lr) {
          return "reactor" !== rr.kind || Lr !== Vt(rr.box) && "inside" !== Lp(rr.box, Lr)
        }(rr, tr) && "ok" !== Kp(rr.kind, Lp(rr.box, tr), pr)
      };
      if (tr) {
        const Kr = rp(rr.box, [Math.floor(tr[0]), Math.floor(tr[1]), Math.floor(tr[2])]);
        if (Kr >= 0 && (pr(Kr) || (sr = Kr, "reactor" === rr.kind && "inside" === Lp(rr.box, sr) && "Air" === Lr(Ut(rr.box, sr))))) return Kr
      }
      var sr;
      const Kr = Gt(rr.box);
      for (let Cr = 0; Cr < Kr; Cr++)
        if (pr(Cr)) return Cr;
      return -1
    }

    function jB(rr, Lr) {
      return Math.floor(Lr / (rr.w * rr.d))
    }

    function gB(rr, Lr, tr) {
      return tr >= 0 && jB(rr, Lr) > jB(rr, tr)
    }

    function cB(rr, Lr) {
      return Lr >= 0 && rr.h >= 3 && jB(rr, Lr) === rr.h - 1
    }

    function lB(rr) {
      const Lr = it(rr);
      return Lr === wt || "Collider" === Lr || "Laser" === Lr || Lr.startsWith("_Collider ")
    }

    function fB(rr, Lr, tr, pr) {
      if (pr(rr)) return null;
      if (!wB.every((Lr => {
          let [pr, sr, Kr] = Lr;
          const Cr = tr([rr[0] + pr, rr[1] + sr, rr[2] + Kr]);
          return null !== Cr && !ot("reactor", Cr) && "reactor" !== nt(Cr)
        }))) return null;
      const sr = Ot("reactor").min,
        Kr = It([rr[0], rr[1], rr[2]], function(rr, Lr) {
          const tr = Lr[0] - (rr[0] + .5),
            pr = Lr[2] - (rr[2] + .5);
          return Math.abs(tr) >= Math.abs(pr) ? tr >= 0 ? 2 : 4 : pr >= 0 ? 1 : 3
        }(rr, Lr), sr, sr, sr, Xt("reactor", sr)),
        Cr = Vt(Kr);
      let br = !0;
      for (let kr = 0; kr < Gt(Kr) && br; kr++) {
        if (kr === Cr) continue;
        const rr = Ut(Kr, kr),
          Lr = tr(rr);
        br = !pr(rr) && (null === Lr || !lB(Lr))
      }
      return {
        box: Kr,
        fits: br
      }
    }
    const uB = xk,
      HB = "baf2Goal",
      EB = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      YB = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      FB = .4;

    function iB(rr, Lr) {
      let [tr, pr, sr] = rr;
      const Kr = Ek([tr - .02, pr - .02, sr - .02], [tr + 1.02, pr + 1.02, sr + 1.02], .07);
      return Lr && (Kr.push([
        [tr + .5, pr + 1 + .7, sr + .5],
        [.08, 1.4, .08]
      ]), Kr.push([
        [tr + .5, pr + 1 + 1.4 + .2, sr + .5],
        [FB, FB, FB]
      ])), Kr
    }

    function nB(rr, Lr) {
      let [tr, pr, sr] = Lr;
      return rr.isBlockInLoadedChunk(tr, pr, sr) ? rr.blockIdToBlockName(rr.getBlockId(tr, pr, sr)) : null
    }
    let DB = null;
    const TB = new Set;
    let JB = null;

    function WB(rr) {
      DB = rr;
      for (const Lr of TB) Lr(rr)
    }
    class PB {
      constructor(rr) {
        var Lr;
        this.plans = rr, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Lr = rr => {
          var Lr, tr;
          this.setGoal(null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.goal) && void 0 !== Lr ? Lr : null, null !== (tr = null === rr || void 0 === rr ? void 0 : rr.startsBattery) && void 0 !== tr && tr)
        }, JB ??= [Ds.l.subscribe("setDirectionArrow", (rr => {
          let {
            id: Lr,
            position: tr,
            text: pr
          } = rr;
          Lr === HB && WB({
            goal: [Math.floor(tr[0]), Math.floor(tr[1]), Math.floor(tr[2])],
            startsBattery: JSON.stringify(null !== pr && void 0 !== pr ? pr : null).includes("arrowStartBattery")
          })
        })), Ds.l.subscribe("clearDirectionArrow", (rr => {
          let {
            id: Lr
          } = rr;
          null !== Lr && Lr !== HB || WB(null)
        }))], TB.add(Lr), Lr(DB), () => {
          TB.delete(Lr)
        })
      }
      onAfterRender(rr, Lr) {
        const tr = performance.now();
        if (this.cues.length > 0) {
          const Lr = .55 + .45 * Math.sin(tr / 1100 * Math.PI * 2);
          for (const tr of this.cues) rr.setGameMesh(tr, {
            visibility: Lr
          })
        }
        if (tr - this.lastCheckMs < 150) return;
        this.lastCheckMs = tr;
        const pr = this.plans.all().filter((rr => {
            const [tr, pr, sr] = rr.box.ctrl;
            return (!rr.formed || null !== this.plans.layoutOf(rr.box.ctrl)) && (tr - Lr[0]) ** 2 + (pr - Lr[1]) ** 2 + (sr - Lr[2]) ** 2 <= 2304
          })),
          sr = function(rr, Lr) {
            const tr = yB.i.EN,
              pr = new Map;
            for (const Kr of Lr) {
              const Lr = Ut(Kr.box, 0),
                Cr = Ut(Kr.box, Gt(Kr.box) - 1),
                br = [Math.min(Lr[0], Cr[0]), Math.min(Lr[1], Cr[1]), Math.min(Lr[2], Cr[2])].map((rr => Math.floor(rr / tr))),
                kr = [Math.max(Lr[0], Cr[0]), Math.max(Lr[1], Cr[1]), Math.max(Lr[2], Cr[2])].map((rr => Math.floor(rr / tr)));
              for (let tr = br[0]; tr <= kr[0]; tr++)
                for (let Lr = br[1]; Lr <= kr[1]; Lr++)
                  for (let Kr = br[2]; Kr <= kr[2]; Kr++) {
                    var sr;
                    pr.set(`${tr},${Lr},${Kr}`, null !== (sr = rr.getChunkVersion(tr, Lr, Kr)) && void 0 !== sr ? sr : -1)
                  }
            }
            return pr
          }(rr, pr);
        this.plans.getVersion() === this.storeVersion && (function(rr, Lr) {
          if (rr.size !== Lr.size) return !1;
          for (const [tr, pr] of rr)
            if (Lr.get(tr) !== pr) return !1;
          return !0
        }(sr, this.chunkVersions) || tr - this.lastRescanMs < 600) || (this.lastRescanMs = tr, this.storeVersion = this.plans.getVersion(), this.chunkVersions = sr, this.redraw(rr, pr))
      }
      dispose(rr) {
        this.unwatch(), DB = null, this.clearMeshes(rr), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(rr, Lr) {
        var tr;
        (null === rr || void 0 === rr ? void 0 : rr.join()) === (null === (tr = this.goal) || void 0 === tr ? void 0 : tr.join()) && Lr === this.startsBattery || (this.goal = rr, this.startsBattery = Lr, this.storeVersion = -1)
      }
      redraw(rr, Lr) {
        const tr = Lr => nB(rr, Lr),
          pr = new Map,
          sr = [],
          Kr = this.plans.guideOn();
        for (const Sr of Lr) {
          const rr = Kr && ZB(Sr, this.plans.showsStarter(Sr.box.ctrl), (rr => tr(Ut(Sr.box, rr)))),
            Lr = "reactor" === Sr.kind ? this.plans.layoutOf(Sr.box.ctrl) : null,
            Cr = Kr && !Sr.formed ? xB(Sr, tr, this.goal) : -1;
          Cr >= 0 && sr.push([Ut(Sr.box, Cr), cB(Sr.box, Cr)]);
          const br = Gt(Sr.box);
          for (let sr = 0; sr < br; sr++) {
            const br = Ut(Sr.box, sr),
              kr = tr(br),
              Rr = null === kr ? null : vB(Sr, sr, kr, rr, Kr, Lr);
            if (null !== Rr) {
              const rr = "wrong" !== Rr && gB(Sr.box, sr, Cr),
                Lr = rr ? `${Rr}Dim` : Rr;
              let tr = pr.get(Lr);
              tr || (tr = {
                draw: {
                  ghost: Rr,
                  dim: rr
                },
                list: []
              }, pr.set(Lr, tr)), tr.list.push(br)
            }
          }
        }
        if (Kr && this.startsBattery && this.goal) {
          const [rr, Lr, sr] = this.goal, Kr = [];
          for (const [pr, Cr, br] of EB) {
            const kr = [rr + pr, Lr + Cr, sr + br];
            "Air" === tr(kr) && Kr.push(kr)
          }
          if (Kr.length > 0) {
            var Cr;
            const rr = null !== (Cr = pr.get("cell")) && void 0 !== Cr ? Cr : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            rr.list.push(...Kr), pr.set("cell", rr)
          }
        }
        const br = [...pr.keys()].sort(),
          kr = [...br.map((rr => `${rr}:${pr.get(rr).list.join(";")}`)), `cue:${sr.join(";")}`].join("|");
        if (kr !== this.shownKey) {
          this.shownKey = kr, this.clearMeshes(rr);
          for (const Lr of br) {
            const {
              draw: tr,
              list: sr
            } = pr.get(Lr);
            this.meshes.push(this.build(rr, tr, sr))
          }
          for (const [Lr, tr] of sr) this.cues.push(aB(rr, iB(Lr, tr), YB))
        }
      }
      build(rr, Lr, tr) {
        let {
          ghost: pr,
          dim: sr
        } = Lr;
        const {
          size: Kr,
          colour: Cr,
          alpha: br
        } = uB[pr], kr = tr[0], Sr = [], Rr = [];
        for (const [Nr, yr, qr] of tr) BB(Sr, Rr, [Nr - kr[0] + .5, yr - kr[1] + .5, qr - kr[2] + .5], [Kr, Kr, Kr]);
        return rr.createGameMesh({
          positions: Sr,
          indices: Rr
        }, {
          rgb: Cr,
          alpha: br * (sr ? .3 : 1)
        }, kr)
      }
      clearMeshes(rr) {
        for (const Lr of [...this.meshes, ...this.cues]) rr.disposeGameMesh(Lr);
        this.meshes = [], this.cues = []
      }
    }
    const oB = [.56, .83, 1],
      OB = [1, .3, .25];
    class AB {
      constructor(rr) {
        this.plans = rr, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(rr, Lr, tr) {
        var pr;
        const sr = performance.now();
        if (sr - this.lastCheckMs < 150) return;
        this.lastCheckMs = sr;
        const Kr = Lr => nB(rr, Lr),
          Cr = null === (pr = rr.csr(Lr)) || void 0 === pr ? void 0 : pr.name,
          br = Cr && "Reactor Frame" === it(Cr) ? rr.getTargetedBlock() : null,
          kr = br ? [br.He[0], br.He[1], br.He[2]] : null,
          Sr = null !== kr && "Air" === Kr(kr) && kr.every(((rr, Lr) => Math.abs(rr + .5 - tr[Lr]) <= 8)) ? fB(kr, tr, Kr, (rr => this.inPlan(rr))) : null,
          Rr = Sr ? `${Sr.box.ctrl.join()}|${Sr.box.rot}|${Sr.fits}` : "";
        Rr !== this.shownKey && this.show(rr, Rr, Sr)
      }
      dispose(rr) {
        this.clear(rr), this.shownKey = ""
      }
      inPlan(rr) {
        return this.plans.all().some((Lr => rp(Lr.box, rr) >= 0))
      }
      show(rr, Lr, tr) {
        if (this.clear(rr), this.shownKey = Lr, !tr) return;
        const {
          box: pr,
          fits: sr
        } = tr, Kr = sr ? oB : OB, {
          lo: Cr,
          hi: br
        } = Hk(pr);
        this.meshes.push(aB(rr, Ek(Cr, br, .05), {
          rgb: Kr,
          alpha: 1
        }));
        const kr = [],
          Sr = Ut(pr, 0)[1];
        for (let Rr = 0; Rr < pr.w * pr.d; Rr++) {
          const [rr, , Lr] = Ut(pr, Rr);
          kr.push([
            [rr + .5, Sr + .02 + .01, Lr + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(aB(rr, kr, {
          rgb: Kr,
          alpha: .25
        }))
      }
      clear(rr) {
        for (const Lr of this.meshes) rr.disposeGameMesh(Lr);
        this.meshes = []
      }
    }
    const dB = "buildAFactory2Game:";

    function IB(rr, Lr, tr) {
      const pr = rr => {
          const [tr, pr, sr] = rr.box.ctrl;
          return tr === Lr[0] && pr === Lr[1] && sr === Lr[2]
        },
        sr = rr.find((rr => pr(rr) || rp(rr.box, Lr) >= 0));
      if (!sr) return null;
      const Kr = function(rr, Lr, tr) {
        const {
          w: pr,
          h: sr,
          d: Kr
        } = rr.box, Cr = "reactor" === rr.kind ? `${dB}rxTitle` : `${dB}batTitle`;
        if (rr.formed) return {
          key: `${dB}lookPlanFormed`,
          kindKey: Cr,
          w: pr,
          h: sr,
          d: Kr,
          count: 0
        };
        let br = 0,
          kr = 0;
        for (let Rr = 0; Rr < Gt(rr.box); Rr++) {
          const Lr = tr(Ut(rr.box, Rr)),
            pr = null === Lr ? "ok" : Kp(rr.kind, Lp(rr.box, Rr), Lr);
          br += "missing" === pr ? 1 : 0, kr += "wrong" === pr || "blocked" === pr ? 1 : 0
        }
        const Sr = function(rr, Lr, tr) {
          if (Lr < 0 || null === tr) return;
          const pr = Lp(rr.box, Lr),
            sr = Kp(rr.kind, pr, tr);
          return "blocked" === sr ? `${dB}lookWhy_blocked` : "wrong" === sr ? "ctrl" === pr ? `${dB}lookWhy_ctrl` : `${dB}lookWhy_reactor_${pr}` : void 0
        }(rr, rp(rr.box, Lr), tr([Lr[0], Lr[1], Lr[2]]));
        if (br > 0) return {
          key: `${dB}lookPlanToBuild`,
          kindKey: Cr,
          w: pr,
          h: sr,
          d: Kr,
          count: br,
          why: Sr
        };
        if (kr > 0) return {
          key: `${dB}lookPlanTakeOut`,
          kindKey: Cr,
          w: pr,
          h: sr,
          d: Kr,
          count: kr,
          why: Sr
        };
        return {
          key: "reactor" === rr.kind ? `${dB}lookPlanNoRods` : `${dB}lookPlanDone`,
          kindKey: Cr,
          w: pr,
          h: sr,
          d: Kr,
          count: 0
        }
      }(sr, Lr, tr);
      return "reactor" === sr.kind && pr(sr) ? {
        ...Kr,
        ctrl: !0
      } : Kr
    }

    function XB(rr, Lr) {
      return rr === Lr || null !== rr && null !== Lr && rr.key === Lr.key && rr.kindKey === Lr.kindKey && rr.w === Lr.w && rr.h === Lr.h && rr.d === Lr.d && rr.count === Lr.count && rr.why === Lr.why && rr.ctrl === Lr.ctrl
    }

    function MB() {
      return performance.now()
    }
    class hB {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : MB;
        this.ticket = rr, this.sent = Lr, this.backstopMs = tr, this.now = pr, this.queuedAt = void 0, this.queuedAt = pr()
      }
      answered() {
        const rr = this.now(),
          Lr = this.sent.leftAt(this.ticket);
        return null !== Lr && rr - Lr > 4e3 || rr - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class mB {
      constructor() {
        this.echoes = []
      }
      add(rr) {
        this.echoes = this.echoes.filter((rr => !rr.answered())), this.echoes.push(rr)
      }
      answered() {
        var rr, Lr;
        return null === (rr = null === (Lr = this.echoes.at(-1)) || void 0 === Lr ? void 0 : Lr.answered()) || void 0 === rr || rr
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((rr => rr.answered()))
      }
      age() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.echoes.at(-1)) || void 0 === Lr ? void 0 : Lr.age()) && void 0 !== rr ? rr : null
      }
      clear() {
        this.echoes = []
      }
    }
    class GB {
      constructor(rr) {
        this.send = rr, this.value = null, this.sent = null, this.echoes = new mB, this.down = !1, this.timer = null
      }
      shown(rr) {
        return null === this.value ? rr : this.down || this.value !== this.sent ? this.value : rr === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), rr) : this.value
      }
      pendingFor(rr) {
        return null !== this.value && this.value === this.sent && rr !== this.value ? this.echoes.age() : null
      }
      assume(rr, Lr) {
        this.disarm(), this.down = !1, this.value = rr, this.sent = rr, this.echoes.clear(), this.echoes.add(Lr)
      }
      press() {
        this.down = !0
      }
      drag(rr) {
        this.value = rr, this.arm(this.down ? 1e3 : 400)
      }
      release() {
        this.down = !1, this.flush()
      }
      flush() {
        this.disarm(), null !== this.value && this.value !== this.sent && (this.sent = this.value, this.echoes.add(this.send(this.value)))
      }
      clear() {
        this.disarm(), this.value = null, this.sent = null, this.echoes.clear(), this.down = !1
      }
      arm(rr) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), rr)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class QB {
      constructor() {
        this.pending = new Map
      }
      set(rr, Lr, tr) {
        var pr;
        const sr = null !== (pr = this.pending.get(rr)) && void 0 !== pr ? pr : {
          on: Lr,
          echoes: new mB
        };
        sr.on = Lr, sr.echoes.add(tr), this.pending.set(rr, sr)
      }
      shown(rr) {
        let Lr = rr;
        for (const [tr, {
            on: pr,
            echoes: sr
          }] of this.pending) 0 !== (rr & tr) === pr && sr.agreeCounts() || sr.answered() ? this.pending.delete(tr) : Lr = pr ? Lr | tr : Lr & ~tr;
        return Lr
      }
      pendingMask() {
        let rr = 0;
        for (const Lr of this.pending.keys()) rr |= Lr;
        return rr
      }
      pendingFor(rr) {
        let Lr = null;
        for (const [pr, {
            on: sr,
            echoes: Kr
          }] of this.pending) {
          if (void 0 !== rr && 0 !== (rr & pr) === sr) continue;
          const Cr = Kr.age();
          var tr;
          if (null !== Cr) Lr = Math.max(null !== (tr = Lr) && void 0 !== tr ? tr : 0, Cr)
        }
        return Lr
      }
      clear() {
        this.pending.clear()
      }
    }
    class VB {
      constructor() {
        this.dims = null, this.echoes = new mB, this.unmet = null
      }
      shown(rr) {
        var Lr;
        return this.dims && (zB(this.dims, rr) && this.echoes.agreeCounts() || this.echoes.answered()) && (zB(this.dims, rr) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Lr = this.dims) && void 0 !== Lr ? Lr : rr
      }
      takeUnmet() {
        const rr = this.unmet;
        return this.unmet = null, rr
      }
      set(rr, Lr) {
        this.dims = rr, this.echoes.add(Lr)
      }
      pendingFor(rr) {
        return null === this.dims || rr && zB(this.dims, rr) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function zB(rr, Lr) {
      return rr[0] === Lr[0] && rr[1] === Lr[1] && rr[2] === Lr[2]
    }
    class UB {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MB;
        this.now = rr, this.taps = new Map
      }
      tap(rr, Lr, tr) {
        return !this.busy(rr) && (this.taps.set(rr, {
          at: this.now(),
          done: Lr
        }), tr(), !0)
      }
      settle(rr) {
        for (const [Lr, tr] of [...this.taps]) tr.done(rr) && this.taps.delete(Lr)
      }
      busy(rr) {
        const Lr = this.taps.get(rr);
        return !!Lr && (!(this.now() - Lr.at >= 3e3) || (this.taps.delete(rr), !1))
      }
      busyIds() {
        const rr = new Set;
        for (const Lr of [...this.taps.keys()]) this.busy(Lr) && rr.add(Lr);
        return rr
      }
      clear() {
        this.taps.clear()
      }
    }

    function ra(rr) {
      return {
        send: Lr => rr.track(Lr),
        sendUrgent: (Lr, tr) => rr.track(Lr, {
          urgent: !0,
          supersedes: tr
        }),
        leftAt: Lr => rr.leftAt(Lr),
        holdReserve: () => rr.holdUrgentReserve(),
        answerMs: YC
      }
    }

    function La() {
      return performance.now()
    }

    function ta(rr) {
      const Lr = rr.baf2RxNeed.map((rr => {
        let [Lr, tr] = rr;
        return [Lr, tr]
      }));
      return JSON.stringify([rr.baf2RxFormed, Lr, rr.baf2RxBad, rr.baf2RxCells])
    }

    function pa(rr, Lr) {
      const tr = 0 !== (Lr & yL),
        pr = 0 !== (rr.baf2RxFlags & yL);
      return !tr || pr || "running" !== rr.baf2RxState && "idle" !== rr.baf2RxState ? !tr && pr && "scram" === rr.baf2RxState && rr.baf2RxFuel > 0 ? "idle" : rr.baf2RxState : "scram"
    }

    function sa(rr) {
      return JSON.stringify([rr.baf2BatFormed, rr.baf2BatNeed, rr.baf2BatBad])
    }

    function Ka(rr) {
      return rr.join(",")
    }
    class Ca {
      constructor() {
        this.listeners = new Set
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class ba {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(rr, Lr) {
        this.lastAt = rr, this.lastUntil = rr + Lr
      }
      answered(rr) {
        return this.lastAt >= rr || rr < this.lastUntil
      }
    }
    class ka {
      constructor(rr, Lr) {
        this.link = rr, this.now = Lr, this.hold = new VB, this.picked = null, this.notTaken = null
      }
      shown(rr) {
        const Lr = this.hold.shown(rr);
        if (this.hold.takeUnmet() && this.picked) {
          var tr;
          const {
            plans: Lr,
            ctrl: pr,
            at: sr
          } = this.picked;
          this.picked = null, Lr.unpredict(pr), null === (tr = this.notTaken) || void 0 === tr || tr.call(this, rr, sr)
        }
        return Lr
      }
      pendingFor(rr) {
        return this.hold.pendingFor(rr)
      }
      iq(rr, Lr, tr) {
        rr.predictSize(Lr, tr), this.picked = {
          plans: rr,
          ctrl: Lr,
          at: this.now()
        };
        const pr = this.link.send(NL(Lr, "plan", ...tr));
        this.hold.set(tr, new hB(pr, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Sa {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : La;
        this.plans = rr, this.readInterior = Lr, this.link = tr, this.now = pr, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new QB, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Ca, this.redraw = null, this.releaseReserve = null, this.size = new ka(tr, pr), this.oneShots = new UB(pr), this.throttle = new GB((rr => this.echo(this.link.send(this.command("throttle", rr)))))
      }
      set(rr) {
        !rr.baf2RxOpen && this.raw && Ka(this.raw.baf2RxAt) === Ka(rr.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(rr), this.qN(rr)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(rr) {
        this.size.notTaken = rr
      }
      resize(rr) {
        this.raw && (this.size.iq(this.plans, this.raw.baf2RxAt, rr), this.qN(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const rr = this.raw.baf2RxAt;
        this.plans.setStarter(rr, !this.plans.showsStarter(rr)), this.qN(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.qN(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.qN(this.raw)
      }
      send(rr) {
        if (this.raw) {
          for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
          this.link.send(this.command(rr, ...tr))
        }
      }
      tap(rr, Lr) {
        this.raw && this.oneShots.tap(rr, function(rr, Lr) {
          if ("start" === rr) return rr => 0 === (rr.baf2RxFlags & yL);
          if ("odConfirm" === rr) return rr => 0 !== (rr.baf2RxFlags & qL);
          const tr = ta(Lr);
          return rr => ta(rr) !== tr
        }(rr, this.raw), Lr) && ("start" === rr && (this.startedAt = this.now()), this.qN(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(yL, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(rr, Lr) {
        if (!this.raw) return;
        const tr = rr === yL ? this.command(Lr ? "scram" : "start") : this.command("od", Lr ? 1 : 0),
          pr = Lr && rr === yL,
          sr = `${RL} ${this.raw.baf2RxAt.join(" ")} `,
          Kr = this.echo(pr ? this.link.sendUrgent(tr, (rr => {
            const Lr = rr.startsWith(sr) ? rr.slice(sr.length).split(" ")[0] : null;
            return "throttle" === Lr || "start" === Lr
          })) : this.link.send(tr));
        this.flags.set(rr, Lr, Kr), pr && this.throttle.assume(0, Kr), this.qN(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(rr) {
        this.throttle.drag(rr), this.raw && this.qN(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.qN(this.raw)
      }
      subscribe(rr) {
        return this.listeners.subscribe(rr)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var rr;
        this.throttle.release(), null === (rr = this.releaseReserve) || void 0 === rr || rr.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(rr) {
        for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
        return NL(this.raw.baf2RxAt, rr, ...tr)
      }
      echo(rr) {
        return new hB(rr, this.link, this.link.answerMs, this.now)
      }
      qN(rr) {
        var Lr;
        this.raw = rr;
        const tr = this.flags.shown(rr.baf2RxFlags),
          pr = {
            ...rr,
            baf2RxFlags: tr,
            baf2RxTarget: this.throttle.shown(rr.baf2RxTarget),
            baf2RxState: pa(rr, tr)
          },
          sr = this.size.shown(pr.baf2RxDims),
          Kr = this.throttle.pendingFor(),
          Cr = [this.throttle.pendingFor(rr.baf2RxTarget), this.flags.pendingFor(rr.baf2RxFlags), this.size.pendingFor(rr.baf2RxDims)].filter((rr => null !== rr)),
          br = Cr.length > 0 ? Math.max(...Cr) : null,
          kr = this.oneShots.busyIds(),
          Sr = pr.baf2RxAt;
        let Rr, Nr, yr = null,
          qr = [Math.max(0, sr[0] - 2), Math.max(0, sr[1] - 2), Math.max(0, sr[2] - 2)];
        if (pr.baf2RxFormed) {
          const [rr, Lr, tr] = pr.baf2RxDims;
          qr = [Math.max(0, rr - 2), Math.max(0, Lr - 2), Math.max(0, tr - 2)], Rr = Array.from(pr.baf2RxCells, Number), Nr = `${qr.join(",")}:${pr.baf2RxCells}`
        } else {
          var Br;
          const rr = null === (Br = this.plans.planAt(Sr)) || void 0 === Br ? void 0 : Br.box,
            Lr = rr ? Mt(rr, "reactor", ...sr) : It(Sr, 1, ...sr, Xt("reactor", sr[0])),
            tr = this.readInterior(Lr);
          yr = Qb(qr, tr), Rr = tr, Nr = `${qr.join(",")}:${tr.join("")}`
        }(null === (Lr = this.looksOf) || void 0 === Lr ? void 0 : Lr.key) !== Nr && (this.looksOf = {
          key: Nr,
          looks: tk(qr, Rr)
        }), this.view = {
          status: pr,
          dims: sr,
          plan: yr,
          inner: qr,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Sr),
          odConfirmed: this.odConfirmed || 0 !== (pr.baf2RxFlags & wL),
          guide: this.plans.guideOn(),
          throttlePending: null !== Kr,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== br && br >= 5e3,
          busy: kr,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== br || kr.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.qN(this.raw)
        }), 250))
      }
    }
    class Ra {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : La;
        this.plans = rr, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Ca, this.redraw = null, this.size = new ka(Lr, tr), this.oneShots = new UB(tr)
      }
      set(rr) {
        !rr.baf2BatOpen && this.view && Ka(this.view.status.baf2BatAt) === Ka(rr.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(rr), this.qN(rr)
      }
      tap(rr, Lr) {
        if (!this.view) return;
        const tr = sa(this.view.status);
        this.oneShots.tap(rr, (rr => sa(rr) !== tr), Lr) && this.qN(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(rr) {
        this.size.notTaken = rr
      }
      resize(rr) {
        this.view && (this.size.iq(this.plans, this.view.status.baf2BatAt, rr), this.qN(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.qN(this.view.status)
      }
      subscribe(rr) {
        return this.listeners.subscribe(rr)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      qN(rr) {
        const Lr = this.size.shown(rr.baf2BatDims),
          tr = this.oneShots.busyIds();
        this.view = {
          status: rr,
          dims: Lr,
          Ky: ek(Lr, rr.baf2BatDims) ? rr.baf2BatCapacity : Kk(...Lr),
          guide: this.plans.guideOn(),
          busy: tr
        }, this.listeners.notify(), tr.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.qN(this.view.status)
        }), 250))
      }
    }
    const Na = "buildAFactory2Game:";

    function ya() {
      var rr;
      const Lr = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Lr) return null;
      const tr = Lr.querySelector(".ExitButton");
      return function(rr, Lr) {
        const tr = Lr ? Lr.left - 8 : rr.right;
        return {
          left: rr.left,
          top: rr.top,
          width: Math.max(0, tr - rr.left),
          height: rr.height
        }
      }(Lr.getBoundingClientRect(), null !== (rr = null === tr || void 0 === tr ? void 0 : tr.getBoundingClientRect()) && void 0 !== rr ? rr : null)
    }
    const qa = (0, pr.memo)((function(rr) {
      let {
        store: Lr
      } = rr;
      const {
        t: tr
      } = (0, Hs.z)(), [sr, Kr] = (0, pr.useState)((() => Lr.get())), [Cr, br] = (0, pr.useState)((() => performance.now()));
      (0, pr.useEffect)((() => (Kr(Lr.get()), Lr.subscribe((() => {
        Kr(Lr.get()), br(performance.now())
      })))), [Lr]);
      const {
        alarm: kr,
        boomAt: Sr
      } = sr, Rr = null !== kr && null !== kr.secs, [Nr, yr] = (0, pr.useState)(null);
      (0, pr.useEffect)((() => {
        if (!Rr) return;
        yr(ya());
        const rr = setInterval((() => {
          br(performance.now()), yr(ya())
        }), 250);
        return () => {
          clearInterval(rr)
        }
      }), [Rr]);
      const [qr, Br] = (0, pr.useState)(null);
      (0, Gq.f)(qr);
      const [ar, er] = (0, pr.useState)(!1);
      return (0, pr.useEffect)((() => {
        if (Sr === -1 / 0) return;
        er(!0);
        const rr = setTimeout((() => {
          er(!1)
        }), 1300);
        return () => {
          clearTimeout(rr)
        }
      }), [Sr]), (0, jK.jsxs)(jK.Fragment, {
        children: [null !== kr && (0, jK.jsx)("div", {
          ref: Br,
          className: "Baf2RxSiren",
          role: "alert",
          children: tr(kr.hot ? `${Na}rxAlarmSiren` : `${Na}rxAlarmDamaged`, {
            amount: String(kr.damage)
          })
        }), null !== kr && null !== kr.secs && (0, jK.jsx)("div", {
          className: Nr ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Nr && void 0 !== Nr ? Nr : void 0,
          "aria-live": "assertive",
          children: tr(`${Na}rxAlarmCountdown`, {
            amount: String((Zr = kr.secs, vr = Cr - kr.receivedAt, Math.max(1, Math.ceil(Zr - vr / 1e3))))
          })
        }), ar && (0, jK.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Zr, vr
    }));
    class Ba {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Ve(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const tr = rr.baf2RxAlarmAt.join(",");
        let pr = this.snapshot.boomAt;
        if (rr.baf2RxAlarmBoom) this.byReactor.delete(tr), pr = Lr;
        else if (rr.baf2RxAlarmDamage <= 0) this.byReactor.delete(tr);
        else {
          var sr;
          this.byReactor.set(tr, {
            damage: rr.baf2RxAlarmDamage,
            secs: null !== (sr = rr.baf2RxAlarmSecs) && void 0 !== sr ? sr : null,
            hot: !0 === rr.baf2RxAlarmHot,
            receivedAt: Lr
          })
        }
        this.qN(pr)
      }
      retain(rr) {
        let Lr = !1;
        for (const tr of [...this.byReactor.keys()]) rr.has(tr) || (this.byReactor.delete(tr), Lr = !0);
        Lr && this.qN(this.snapshot.boomAt)
      }
      has(rr) {
        return this.byReactor.has(rr)
      }
      get() {
        return this.snapshot
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      qN(rr) {
        let Lr = null;
        for (const tr of this.byReactor.values())(!Lr || tr.damage > Lr.damage) && (Lr = tr);
        this.snapshot = {
          alarm: Lr,
          boomAt: rr
        };
        for (const tr of this.listeners) tr()
      }
    }
    const aa = {
      formed: {
        colour: [1, 1, .85],
        ms: 1200,
        thick: .18
      },
      on: {
        colour: [.45, 1, .35],
        ms: 900,
        thick: .14
      }
    };

    function ea(rr) {
      return [rr[0], rr[1], rr[2]]
    }

    function Za(rr) {
      return `${rr[0]},${rr[1]},${rr[2]}`
    }
    class va {
      constructor(rr) {
        if (this.plans = rr, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var rr;
            return {
              active: this.glows.flatMap((rr => {
                let {
                  record: Lr
                } = rr;
                return Lr ? [Lr] : []
              })),
              log: [...null !== (rr = this.devLog) && void 0 !== rr ? rr : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var rr;
        return null !== (rr = this.devLog) && void 0 !== rr ? rr : []
      }
      check(rr, Lr, tr) {
        const pr = new Set(Lr.map((rr => Za(rr.box.ctrl))));
        for (const Cr of function(rr, Lr) {
            const tr = [],
              pr = new Map(rr);
            rr.clear();
            for (const sr of Lr) {
              const Lr = SB(sr.box.ctrl),
                Kr = sr.formed ? sr.level : 0;
              rr.set(Lr, Kr), Kr > 0 && 0 === pr.get(Lr) && tr.push(sr)
            }
            return tr
          }(this.levels, this.plans.all())) pr.has(Za(Cr.box.ctrl)) && this.show(rr, Cr, "on", tr);
        const sr = this.plans.lastFormed();
        if (null === sr || sr.receivedAt <= this.flashedAt) return null;
        this.flashedAt = sr.receivedAt;
        const Kr = function(rr, Lr) {
          var tr;
          const pr = SB(rr);
          return null !== (tr = Lr.find((rr => SB(rr.box.ctrl) === pr))) && void 0 !== tr ? tr : null
        }(sr.ctrl, Lr);
        return Kr && this.show(rr, Kr, "formed", tr), Kr
      }
      fade(rr, Lr) {
        0 !== this.glows.length && (this.glows = this.glows.filter((tr => {
          let {
            mesh: pr,
            glow: sr,
            startMs: Kr,
            record: Cr
          } = tr;
          const br = (Lr - Kr) / aa[sr].ms;
          return br >= 1 ? (rr.disposeGameMesh(pr), Cr && (Cr.endMs = Lr), !1) : (rr.setGameMesh(pr, {
            visibility: "formed" === sr ? 1 - br : Math.sin(Math.PI * br)
          }), !0)
        })))
      }
      dispose(rr) {
        for (const {
            mesh: tr
          }
          of this.glows) rr.disposeGameMesh(tr);
        this.glows = [], this.levels.clear();
        const Lr = "undefined" !== typeof window ? window : null;
        (null === Lr || void 0 === Lr ? void 0 : Lr.baf2Glows) === this.devAccessor && delete Lr.baf2Glows
      }
      show(rr, Lr, tr, pr) {
        const {
          lo: sr,
          hi: Kr
        } = Hk(Lr.box);
        let Cr = null;
        this.devLog && (Cr = {
          glow: tr,
          ctrl: ea(Lr.box.ctrl),
          lo: ea(sr),
          hi: ea(Kr),
          startMs: pr,
          endMs: null
        }, this.devLog.push(Cr), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(rr, tr, Ek(sr, Kr, aa[tr].thick)),
          glow: tr,
          startMs: pr,
          record: Cr
        })
      }
      build(rr, Lr, tr) {
        const pr = aB(rr, tr, {
          rgb: aa[Lr].colour,
          alpha: 1
        });
        return rr.setGameMesh(pr, {
          visibility: 0
        }), pr
      }
    }
    const wa = 1 / .6,
      xa = {
        colours: [
          [150, 150, 156],
          [104, 104, 110]
        ],
        alpha: .55,
        size: [.16, .3],
        life: [1.2, 2],
        power: [.3, .6],
        lift: .15,
        spread: .15,
        count: 1,
        blendMode: Fb.f.Standard,
        soft: !0
      },
      ja = {
        ...xa,
        size: [.25, .4],
        count: 2
      };

    function ga(rr) {
      return {
        colours: [rr, rr],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Fb.f.Add,
        soft: !1
      }
    }
    const ca = ga([150, 225, 255]),
      la = ga([185, 145, 255]),
      fa = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function ua(rr) {
      const Lr = DL[rr];
      return null === Lr.fuelSlot || st(Lr) ? fa.includes(rr) ? la : ca : xa
    }
    const Ha = {
        kind: "smokePuff"
      },
      Ea = [.2, .025, .2];

    function Ya(rr, Lr) {
      const [
        [tr, pr, sr],
        [Kr, Cr, br]
      ] = rr.colours;
      return {
        texture: rr.soft ? Ha : "square_particle",
        Ky: Lr,
        minLifeTime: rr.life[0] / wa,
        maxLifeTime: rr.life[1] / wa,
        minEmitPower: rr.power[0] * wa,
        maxEmitPower: rr.power[1] * wa,
        minSize: rr.size[0],
        maxSize: rr.size[1],
        emitRate: 0,
        gravity: [0, rr.lift * wa * wa, 0],
        dir1: [-rr.spread, 1, -rr.spread],
        dir2: [rr.spread, 1, rr.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [tr, pr, sr, rr.alpha],
          maxColor: [Kr, Cr, br, rr.alpha]
        }, {
          timeFraction: 1,
          minColor: [tr, pr, sr, 0],
          maxColor: [Kr, Cr, br, 0]
        }],
        blendMode: rr.blendMode
      }
    }
    class Fa {
      constructor(rr) {
        this.fixed = rr, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(rr, Lr, tr) {
        var pr;
        if (tr === this.lastFrame) return !1;
        this.lastFrame = tr;
        const sr = this.at;
        sr[0] = Lr[0] + .5, sr[1] = Lr[1] + 1.025, sr[2] = Lr[2] + .5;
        const Kr = null !== (pr = this.fixed) && void 0 !== pr ? pr : br() ? ja : xa;
        let Cr = this.particles.get(Kr);
        return Cr || (Cr = rr.createParticles(function(rr) {
          return Ya(rr, Math.ceil(12 * rr.count * rr.life[1]) + rr.count)
        }(Kr), {
          pos: sr,
          half: Ea
        }), this.particles.set(Kr, Cr)), Cr.moveTo(sr), Cr.emit(Kr.count), !0
      }
      dispose() {
        for (const rr of this.particles.values()) rr.stop();
        this.particles.clear()
      }
    }
    class ia {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(rr) {
        this.indexed = !0;
        for (const Lr of HL) {
          const tr = ua(Lr);
          for (let pr = 1; pr <= 4; pr++) {
            const sr = rr.blockNameToBlockId(`${Lr}|meta|rot${pr}|Running`, !0);
            if (null === sr) continue;
            let Kr = this.pufferIndexByStyle.get(tr);
            void 0 === Kr && (Kr = this.pufferList.push(new Fa(tr === xa ? null : tr)) - 1, this.pufferIndexByStyle.set(tr, Kr)), this.pufferIndexById[sr] = Kr + 1
          }
        }
      }
      onAfterRender(rr, Lr) {
        this.indexed || this.index(rr);
        const tr = performance.now(),
          pr = 0 === this.lastMs ? 0 : Math.min(tr - this.lastMs, 250) / 1e3;
        this.lastMs = tr, this.frame++, rr.particlesEnabled() ? (this.scan(rr, Lr), this.puff(rr, pr)) : this.sources = []
      }
      dispose() {
        for (const rr of this.pufferList) rr.dispose();
        this.sources = [], this.found = []
      }
      scan(rr, Lr) {
        0 === this.scanRow && (this.origin = [Math.floor(Lr[0]) - 12, Math.floor(Lr[1]) - 6, Math.floor(Lr[2]) - 12]);
        const tr = Math.min(this.scanRow + 16, 325),
          [pr, sr, Kr] = this.origin,
          Cr = this.hits;
        Cr.length = 0;
        for (let br = this.scanRow; br < tr; br++) {
          const Lr = pr + br % 25,
            tr = sr + Math.floor(br / 25);
          rr.scanBlocks(Lr, tr, Kr, Lr + 1, tr + 1, Kr + 25, this.pufferIndexById, Cr)
        }
        for (let br = 0; br < Cr.length; br += 4) {
          const rr = Cr[br + 3];
          this.found.push({
            pos: [Cr[br], Cr[br + 1], Cr[br + 2]],
            Jb: rr,
            puffer: this.pufferList[this.pufferIndexById[rr] - 1]
          })
        }
        this.scanRow = tr, 325 === tr && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(rr, Lr) {
        const tr = this.sources.length;
        if (0 !== tr) {
          this.budget = Math.min(this.budget + Math.min(tr / 1.2, 12) * Lr, 2);
          for (let Lr = 0; Lr < tr && this.budget >= 1; Lr++) {
            const Lr = this.sources[this.cursor % tr];
            this.cursor = (this.cursor + 1) % tr, rr.getBlockId(Lr.pos[0], Lr.pos[1], Lr.pos[2]) === Lr.Jb && (Lr.puffer.puff(rr, Lr.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const na = {
        ...ga([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Da = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Ta(rr) {
      return 0 === rr.spots.length ? 0 : Math.min(1 * rr.level, 4)
    }

    function Ja(rr) {
      return 0 === rr.glass.length ? 0 : Math.min(.75 * rr.level, 3)
    }

    function Wa(rr) {
      return `${rr.ctrl.join(",")}:${rr.rot}:${rr.cu},${rr.cv}:${rr.w},${rr.h},${rr.d}`
    }

    function Pa(rr, Lr) {
      const tr = Lr.w - 2,
        pr = Lr.h - 2,
        sr = Lr.d - 2,
        Kr = [];
      for (let Cr = 0; Cr < tr * pr * sr; Cr++) {
        const br = Cr % tr,
          kr = Math.floor(Cr / tr) % sr,
          Sr = Math.floor(Cr / (tr * sr));
        if (br > 0 && br < tr - 1 && kr > 0 && kr < sr - 1 && Sr > 0 && Sr < pr - 1) continue;
        const Rr = Ut(Lr, pp(Lr, Cr)),
          Nr = nB(rr, Rr);
        if (null !== Nr && "Fuel Rod" === it(Nr))
          for (const Lr of Da) {
            const tr = [Rr[0] + Lr[0], Rr[1] + Lr[1], Rr[2] + Lr[2]];
            Oa(rr, tr) && Kr.push(Aa(tr, Lr))
          }
      }
      return Kr
    }

    function oa(rr, Lr) {
      const {
        lo: tr,
        hi: pr
      } = Hk(Lr), sr = [];
      for (let Kr = tr[0]; Kr < pr[0]; Kr++)
        for (let Lr = tr[1]; Lr < pr[1]; Lr++) {
          const Cr = Kr === tr[0] || Kr === pr[0] - 1 || Lr === tr[1] || Lr === pr[1] - 1 ? 1 : Math.max(1, pr[2] - 1 - tr[2]);
          for (let br = tr[2]; br < pr[2]; br += Cr) {
            const Cr = [Kr, Lr, br];
            if (!Oa(rr, Cr)) continue;
            const kr = Kr === tr[0] ? Da[1] : Kr === pr[0] - 1 ? Da[0] : br === tr[2] ? Da[5] : br === pr[2] - 1 ? Da[4] : Lr === tr[1] ? Da[3] : Da[2];
            sr.push(Aa(Cr, kr))
          }
        }
      return sr
    }

    function Oa(rr, Lr) {
      const tr = nB(rr, Lr);
      return null !== tr && "Reactor Glass" === it(tr)
    }

    function Aa(rr, Lr) {
      return [
        [rr[0] + .5 + .55 * Lr[0], rr[1] + .5 + .55 * Lr[1], rr[2] + .5 + .55 * Lr[2]],
        [0 === Lr[0] ? .4 : .02, 0 === Lr[1] ? .4 : .02, 0 === Lr[2] ? .4 : .02]
      ]
    }
    class da {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(rr, Lr, tr, pr) {
        const sr = [],
          Kr = new Set;
        for (const Sr of Lr) {
          var Cr, br, kr;
          const {
            box: Lr
          } = Sr;
          if ("reactor" !== Sr.kind || Sr.level <= 0 || (Lr.ctrl[0] - tr[0]) ** 2 + (Lr.ctrl[1] - tr[1]) ** 2 + (Lr.ctrl[2] - tr[2]) ** 2 > 576) continue;
          const Rr = Wa(Lr);
          Kr.add(Rr);
          let Nr = this.spots.get(Rr);
          if ((!Nr || pr - Nr.at > 3e3) && (Nr = {
              at: pr,
              spots: Pa(rr, Lr),
              glass: oa(rr, Lr)
            }, this.spots.set(Rr, Nr)), 0 === Nr.spots.length && 0 === Nr.glass.length) continue;
          const yr = this.sparking.find((rr => rr.key === Rr));
          sr.push({
            key: Rr,
            level: Sr.level,
            spots: Nr.spots,
            glass: Nr.glass,
            budget: null !== (Cr = null === yr || void 0 === yr ? void 0 : yr.budget) && void 0 !== Cr ? Cr : 0,
            cursor: null !== (br = null === yr || void 0 === yr ? void 0 : yr.cursor) && void 0 !== br ? br : 0,
            glassBudget: null !== (kr = null === yr || void 0 === yr ? void 0 : yr.glassBudget) && void 0 !== kr ? kr : 0
          })
        }
        for (const Sr of this.spots.keys()) Kr.has(Sr) || this.spots.delete(Sr);
        this.sparking = sr
      }
      emit(rr, Lr, tr) {
        var pr;
        if (0 === this.sparking.length || !rr.particlesEnabled() || tr === this.lastFrame) return;
        this.lastFrame = tr;
        let sr = 0,
          Kr = 0;
        for (const Br of this.sparking) sr += Ta(Br), Kr += Ja(Br);
        const Cr = sr > 8 ? 8 / sr : 1,
          br = Kr > 6 ? 6 / Kr : 1;
        let kr, Sr = null,
          Rr = null;
        for (const Br of this.sparking) Br.budget = Math.min(Br.budget + Ta(Br) * Cr * Lr, 2), Br.budget >= 1 && (!Sr || Br.budget > Sr.budget) && (Sr = Br), Br.glassBudget = Math.min(Br.glassBudget + Ja(Br) * br * Lr, 2), Br.glassBudget >= 1 && (!Rr || Br.glassBudget > Rr.glassBudget) && (Rr = Br);
        if (Sr) Sr.budget--, kr = Sr.spots[Sr.cursor++ % Sr.spots.length];
        else {
          if (!Rr) return;
          Rr.glassBudget--, kr = Rr.glass[Math.floor(Math.random() * Rr.glass.length)]
        }
        const [Nr, yr] = kr, qr = null !== (pr = this.emitter) && void 0 !== pr ? pr : this.create(rr, Nr, yr);
        qr.moveTo(Nr, yr), qr.emit(na.count)
      }
      dispose() {
        var rr;
        null === (rr = this.emitter) || void 0 === rr || rr.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(rr, Lr, tr) {
        const pr = Math.ceil(14 * na.count * na.life[1]) + na.count;
        return this.emitter = rr.createParticles(Ya(na, pr), {
          pos: Lr,
          half: tr
        }), this.emitter
      }
    }
    const Ia = [2, 3.2],
      Xa = 1 / 3,
      Ma = 1 / .6,
      ha = {
        texture: Ha,
        Ky: Math.ceil(18 * Ia[1]) + 4,
        minLifeTime: Ia[0] / Ma,
        maxLifeTime: Ia[1] / Ma,
        minEmitPower: 1,
        maxEmitPower: 1.8333333333333335,
        minSize: .5,
        maxSize: .9,
        emitRate: 0,
        gravity: [0, .6944444444444445, 0],
        dir1: [-.2, 1, -.2],
        dir2: [.2, 1, .2],
        colorGradients: [{
          timeFraction: 0,
          minColor: [235, 245, 240, .55],
          maxColor: [215, 232, 226, .5]
        }, {
          timeFraction: 1,
          minColor: [235, 245, 240, 0],
          maxColor: [215, 232, 226, 0]
        }],
        blendMode: Fb.f.Standard
      };
    class ma {
      constructor(rr) {
        this.plans = rr, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new da, this.frame = 0, this.outline = new va(rr)
      }
      onAfterRender(rr, Lr, tr) {
        const pr = performance.now(),
          sr = 0 === this.lastMs ? 0 : Math.min(pr - this.lastMs, 250) / 1e3;
        if (this.lastMs = pr, this.outline.fade(rr, pr), this.puff(rr, sr, tr), this.sparks.emit(rr, sr, this.frame++), pr - this.lastCheckMs < 150) return;
        this.lastCheckMs = pr;
        const Kr = this.plans.all().filter((rr => rr.formed && Ga(rr.box.ctrl, tr) <= 4096));
        this.plumes = Kr.filter((rr => "reactor" === rr.kind && rr.level > 0)).map((rr => ({
          box: rr.box,
          level: rr.level
        }))), this.updateHums(rr, Lr, Kr, tr), this.sparks.update(rr, Kr, tr, pr), this.chimeFormed(rr, Lr, Kr, pr)
      }
      dispose(rr) {
        var Lr;
        this.outline.dispose(rr), null === (Lr = this.steam) || void 0 === Lr || Lr.dispose(), this.steam = null, this.sparks.dispose();
        for (const tr of this.hums.values()) tr.stop();
        this.hums.clear()
      }
      chimeFormed(rr, Lr, tr, pr) {
        const sr = this.outline.check(rr, tr, pr);
        sr && rr.playSound(Lr, "exp_levelup", .6, 1, {
          DK: [sr.box.ctrl[0] + .5, sr.box.ctrl[1], sr.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(rr, Lr, tr) {
        const pr = this.plumes;
        if (0 === pr.length || !rr.particlesEnabled()) return void(this.plumeBudget = 0);
        const sr = pr.reduce(((rr, Lr) => rr + 3 * Lr.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + sr * Lr, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Kr = this.plumeCursor % (sr / 3);
        this.plumeCursor++;
        let Cr = pr[0];
        for (const Nr of pr) {
          if (Kr < Nr.level) {
            Cr = Nr;
            break
          }
          Kr -= Nr.level
        }
        const {
          lo: br,
          hi: kr
        } = Hk(Cr.box);
        if (function(rr, Lr, tr) {
            const pr = Math.max(rr[0] - tr[0], 0, tr[0] - Lr[0]),
              sr = Math.max(rr[2] - tr[2], 0, tr[2] - Lr[2]);
            return Math.hypot(pr, tr[1] - Lr[1], sr)
          }(br, kr, tr) < 6 && Math.random() > Xa) return;
        const Sr = [(br[0] + kr[0]) / 2, kr[1] + .05, (br[2] + kr[2]) / 2],
          Rr = [(kr[0] - br[0]) / 2 - .5, .05, (kr[2] - br[2]) / 2 - .5];
        this.steam ??= rr.createParticles(ha, {
          pos: Sr,
          half: Rr
        }), this.steam.moveTo(Sr, Rr), this.steam.emit(1)
      }
      updateHums(rr, Lr, tr, pr) {
        const sr = new Map;
        for (const Cr of tr) "reactor" === Cr.kind && Cr.level > 0 && Ga(Cr.box.ctrl, pr) <= 576 && sr.set(`${Kr=Cr.box.ctrl,`${Kr[0]},${Kr[1]},${Kr[2]}`}:${Cr.level}`, Cr);
        var Kr;
        for (const [Cr, br] of this.hums) sr.has(Cr) || (br.stop(), this.hums.delete(Cr));
        for (const [Cr, br] of sr) {
          if (this.hums.has(Cr)) continue;
          const {
            lo: tr,
            hi: pr
          } = Hk(br.box), sr = [(tr[0] + pr[0]) / 2, tr[1], (tr[2] + pr[2]) / 2], Kr = rr.playSound(Lr, "rocketEngineLoop", .08 + .06 * br.level, .55, {
            DK: sr,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Kr && this.hums.set(Cr, Kr)
        }
      }
    }

    function Ga(rr, Lr) {
      return (rr[0] - Lr[0]) ** 2 + (rr[1] - Lr[1]) ** 2 + (rr[2] - Lr[2]) ** 2
    }
    class Qa {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Ve(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const pr = [rr.baf2BombAt[0], rr.baf2BombAt[1], rr.baf2BombAt[2]],
          sr = rr.baf2BombR;
        if (rr.baf2BombBoom) {
          const rr = Math.hypot(Lr[0] - pr[0], Lr[1] - pr[1], Lr[2] - pr[2]);
          this.qN({
            fuse: null,
            blast: {
              at: pr,
              r: sr,
              receivedAt: tr,
              distance: rr,
              flash: rr <= 3 * sr
            }
          })
        } else this.qN({
          ...this.snapshot,
          fuse: rr.baf2BombMs > 0 ? {
            at: pr,
            r: sr,
            endsAt: tr + rr.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      qN(rr) {
        this.snapshot = rr;
        for (const Lr of this.listeners) Lr()
      }
    }
    const Va = (0, pr.memo)((function(rr) {
      var Lr;
      let {
        store: tr
      } = rr;
      const {
        t: sr
      } = (0, Hs.z)(), [Kr, Cr] = (0, pr.useState)((() => tr.get())), [br, kr] = (0, pr.useState)((() => performance.now()));
      (0, pr.useEffect)((() => (Cr(tr.get()), tr.subscribe((() => {
        Cr(tr.get()), kr(performance.now())
      })))), [tr]);
      const {
        fuse: Sr,
        blast: Rr
      } = Kr;
      (0, pr.useEffect)((() => {
        if (!Sr) return;
        const rr = setInterval((() => {
          kr(performance.now())
        }), 250);
        return () => {
          clearInterval(rr)
        }
      }), [Sr]);
      const [Nr, yr] = (0, pr.useState)(null);
      (0, Gq.f)(Nr);
      const [qr, Br] = (0, pr.useState)(!1);
      (0, pr.useEffect)((() => {
        if (null === Rr || void 0 === Rr || !Rr.flash) return;
        Br(!0);
        const rr = setTimeout((() => {
          Br(!1)
        }), 2500);
        return () => {
          clearTimeout(rr)
        }
      }), [Rr]);
      const ar = Sr ? function(rr, Lr) {
        return rr.endsAt <= Lr ? 0 : Math.ceil((rr.endsAt - Lr) / 1e3)
      }(Sr, br) : 0;
      return (0, jK.jsxs)(jK.Fragment, {
        children: [ar > 0 && (0, jK.jsx)("div", {
          ref: yr,
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: sr("buildAFactory2Game:bombCountdown", {
            amount: String(ar),
            radius: String(null !== (Lr = null === Sr || void 0 === Sr ? void 0 : Sr.r) && void 0 !== Lr ? Lr : 0)
          })
        }), qr && (0, jK.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function za(rr) {
      const Lr = Math.min(4, Math.max(1, rr / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * rr / 4)),
        capSpread: Math.min(5 * rr / 8, 24 * Lr),
        capThick: 6 * Lr,
        stemHalfWidth: 3 * Lr,
        puffScale: Lr
      }
    }
    class Ua {
      constructor() {
        this.QS = !1
      }
      hold(rr) {
        rr.getCameraFar() < 1e3 && (rr.setCameraFar(1e3), this.QS = !0)
      }
      release(rr) {
        this.QS && (this.QS = !1, rr.setCameraFar(null))
      }
    }
    const re = 1 / .6,
      Le = [.2, .1, .2],
      te = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      pe = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Fb.f.Standard,
        from: [
          [255, 170, 60, .95],
          [255, 120, 40, .9]
        ],
        to: [
          [90, 85, 80, 0],
          [70, 66, 62, 0]
        ],
        gravity: 0
      },
      se = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Fb.f.Standard,
        from: [
          [255, 190, 110, .9],
          [200, 150, 110, .85]
        ],
        to: [
          [80, 76, 72, 0],
          [60, 58, 56, 0]
        ],
        gravity: .08
      },
      Ke = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Fb.f.Standard,
        from: [
          [220, 200, 160, .85],
          [200, 180, 140, .8]
        ],
        to: [
          [170, 150, 120, 0],
          [150, 130, 110, 0]
        ],
        gravity: 0
      },
      Ce = {
        texture: Ha,
        Ky: Math.ceil(120) + 4,
        minLifeTime: 1.62,
        maxLifeTime: 1.7999999999999998,
        minEmitPower: 33.333333333333336,
        maxEmitPower: 33.333333333333336,
        minSize: .6,
        maxSize: 1,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [140, 255, 100, .95],
          maxColor: [90, 255, 120, .9]
        }, {
          timeFraction: 1,
          minColor: [60, 200, 80, 0],
          maxColor: [40, 160, 60, 0]
        }],
        blendMode: Fb.f.Add
      };
    class be {
      constructor(rr) {
        this.store = rr, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Ua, this.timers = []
      }
      onAfterRender(rr, Lr) {
        const tr = performance.now(),
          pr = 0 === this.lastMs ? 0 : Math.min(tr - this.lastMs, 250) / 1e3;
        this.lastMs = tr;
        const {
          fuse: sr,
          blast: Kr
        } = this.store.get();
        null !== Kr && Kr !== this.shownBlast && (this.shownBlast = Kr, this.startBlast(rr, Lr, Kr, tr));
        const Cr = rr.particlesEnabled();
        null !== sr && sr.endsAt > tr && Cr ? this.emitBeacon(rr, sr, pr, tr) : this.beaconBudget = 0, null !== this.cloud && (tr - this.cloud.startMs > 33e3 ? this.disposeCloud(rr) : (this.far.hold(rr), Cr && this.emitCloud(rr, pr, tr)))
      }
      dispose(rr) {
        var Lr;
        null === (Lr = this.beacon) || void 0 === Lr || Lr.dispose(), this.beacon = null, this.disposeCloud(rr);
        for (const tr of this.timers) clearTimeout(tr);
        this.timers.length = 0
      }
      emitBeacon(rr, Lr, tr, pr) {
        const sr = Lr.endsAt - pr < 5e3 ? 350 : 1e3,
          Kr = .5 + .5 * Math.sin(2 * Math.PI * pr / sr);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Kr * tr, 4), this.beaconBudget < 1) return;
        const Cr = Math.floor(this.beaconBudget);
        this.beaconBudget -= Cr;
        const [br, kr, Sr] = Lr.at, Rr = [br + .5, kr + 1.1, Sr + .5];
        this.beacon ??= rr.createParticles(Ce, {
          pos: Rr,
          half: Le
        }), this.beacon.moveTo(Rr), this.beacon.emit(Cr)
      }
      startBlast(rr, Lr, tr, pr) {
        var sr;
        null === (sr = this.beacon) || void 0 === sr || sr.dispose(), this.beacon = null, this.disposeCloud(rr);
        const Kr = (0, Eb.isMobile)() ? .5 : 1;
        this.streams = [pe, se, Ke].map((rr => {
          const Lr = Math.round(rr.count * Kr);
          return {
            spec: rr,
            particles: null,
            rate: Lr / ((rr.toMs - rr.fromMs) / 1e3),
            budget: 0,
            left: Lr
          }
        })), this.cloud = {
          blast: tr,
          startMs: pr
        };
        const Cr = Math.max(.25, 1 - tr.distance / (6 * tr.r)),
          br = tr.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [tr, pr, sr] of te) Se(rr, Lr, tr, Cr * pr, sr)
        }), br))
      }
      emitCloud(rr, Lr, tr) {
        const {
          blast: pr,
          startMs: sr
        } = this.cloud, Kr = tr - sr, [Cr, br, kr] = pr.at, Sr = za(pr.r);
        for (const Rr of this.streams) {
          const {
            spec: tr
          } = Rr;
          if (Rr.left <= 0 || Kr < tr.fromMs) continue;
          Rr.budget += Rr.rate * Lr;
          const sr = Math.min(Math.floor(Rr.budget), Rr.left);
          if (sr < 1) continue;
          Rr.budget -= sr, Rr.left -= sr;
          const Nr = Rr.particles ??= this.createStream(rr, tr, pr);
          if (tr === pe) {
            const rr = Sr.stemHalfWidth;
            Nr.moveTo([Cr, br + 1, kr], [rr, 1, rr])
          } else if (tr === se) {
            const rr = Sr.capSpread * Math.min(1, (Kr - tr.fromMs) / 3e3),
              Lr = Math.sqrt(Math.random()),
              pr = 2 * Math.random() * Math.PI,
              sr = Math.cos(pr) * Lr,
              Rr = Math.sin(pr) * Lr,
              yr = Cr + sr * rr,
              qr = kr + Rr * rr,
              Br = Sr.capThick,
              ar = br + Sr.capHeight + Br * (1 - Lr * Lr) * 2;
            Nr.setDirections([.7 * sr, .05, .7 * Rr], [sr, .2, Rr]), Nr.moveTo([yr, ar, qr], [Br, Br, Br])
          } else {
            this.ringAngle += 2.39996;
            const rr = Math.cos(this.ringAngle),
              Lr = Math.sin(this.ringAngle);
            Nr.setDirections([rr, .05, Lr], [rr, .1, Lr]), Nr.moveTo([Cr + 2 * rr, br + .5, kr + 2 * Lr], [0, .5, 0])
          }
          Nr.emit(sr)
        }
      }
      createStream(rr, Lr, tr) {
        const {
          r: pr
        } = tr, sr = Math.max(Lr.life[0], pr / 25), Kr = Lr === Ke ? [.9 * sr, sr] : Lr.life, Cr = za(pr), br = Lr === Ke ? 1 : Cr.puffScale, kr = {
          texture: Ha,
          Ky: Lr.count + 4,
          minLifeTime: Kr[0] / re,
          maxLifeTime: Kr[1] / re,
          minSize: Lr.size[0] * br,
          maxSize: Lr.size[1] * br,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Lr.gravity * re * re, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Lr.from[0],
            maxColor: Lr.from[1]
          }, {
            timeFraction: .6,
            minColor: ke(Lr.from[0], Lr.to[0]),
            maxColor: ke(Lr.from[1], Lr.to[1])
          }, {
            timeFraction: 1,
            minColor: Lr.to[0],
            maxColor: Lr.to[1]
          }],
          blendMode: Lr.blend
        };
        if (Lr === pe) {
          const rr = Cr.capHeight / ((Kr[0] + Kr[1]) / 2);
          kr.minEmitPower = .9 * rr * re, kr.maxEmitPower = 1.05 * rr * re, kr.dir1 = [-.1, 1, -.1], kr.dir2 = [.1, 1, .1]
        } else Lr === se ? (kr.minEmitPower = 1.2, kr.maxEmitPower = 2, kr.dir1 = [-1, .05, -1], kr.dir2 = [1, .2, 1]) : (kr.minEmitPower = 39.583333333333336, kr.maxEmitPower = 41.66666666666667, kr.dir1 = [1, 0, 0], kr.dir2 = [1, 0, 0]);
        return rr.createParticles(kr, {
          pos: tr.at
        })
      }
      disposeCloud(rr) {
        for (const tr of this.streams) {
          var Lr;
          null === (Lr = tr.particles) || void 0 === Lr || Lr.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(rr)
      }
    }

    function ke(rr, Lr) {
      return [(rr[0] + Lr[0]) / 2, (rr[1] + Lr[1]) / 2, (rr[2] + Lr[2]) / 2, .75 * rr[3]]
    }

    function Se(rr, Lr, tr, pr, sr) {
      try {
        rr.playSound(Lr, tr, pr, sr)
      } catch (Kr) {
        console.error(Kr)
      }
    }
    const Re = {
        Ky: 720,
        perS: 100
      },
      Ne = {
        Ky: 320,
        perS: 44
      };
    class ye {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(rr, Lr) {
        this.zone = {
          centre: [...rr.centre],
          r: rr.r,
          band: rr.band ? [rr.band[0], rr.band[1]] : void 0
        }, this.endsAt = Lr
      }
      stop() {
        this.zone = null
      }
      Ve(rr, Lr) {
        const {
          baf2FalloutMs: tr,
          baf2FalloutAt: pr,
          baf2FalloutR: sr,
          baf2FalloutY: Kr
        } = rr;
        tr > 0 && pr && void 0 !== sr ? this.start({
          centre: pr,
          r: sr,
          band: Kr
        }, Lr + tr) : this.stop()
      }
      perS(rr, Lr, tr) {
        const pr = this.zone;
        if (!pr) return 0;
        const sr = this.endsAt - rr;
        return sr <= 0 ? (this.zone = null, 0) : pr.band && (Lr[1] < pr.band[0] || Lr[1] > pr.band[1]) || Math.hypot(Lr[0] - pr.centre[0], Lr[2] - pr.centre[2]) > pr.r ? 0 : tr.perS * Math.min(1, sr / 5e3)
      }
    }
    const qe = [5, 7],
      Be = [24, 8, 24],
      ae = .5,
      ee = 1 / .6,
      Ze = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class ve {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Eb.isMobile)();
        this.state = new ye, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(rr) {
          return rr ? Ne : Re
        }(rr)
      }
      startFallout(rr, Lr) {
        this.state.start(rr, Lr)
      }
      stopFallout() {
        this.state.stop()
      }
      Ve(rr) {
        this.state.Ve(rr, performance.now())
      }
      onAfterRender(rr, Lr) {
        var tr;
        const pr = performance.now(),
          sr = 0 === this.lastMs ? 0 : Math.min(pr - this.lastMs, 250) / 1e3;
        this.lastMs = pr;
        const Kr = this.state.perS(pr, Lr, this.tier);
        if (Kr <= 0 || !rr.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Kr * sr, Kr / 4);
        const Cr = Math.floor(this.budget);
        if (Cr < 1) return;
        this.budget -= Cr;
        const br = this.at;
        br[0] = Lr[0], br[1] = Lr[1] + 12, br[2] = Lr[2];
        const kr = null !== (tr = this.systems) && void 0 !== tr ? tr : this.create(rr, br),
          Sr = this.amounts;
        Sr[0] = 0, Sr[1] = 0;
        for (let Rr = 0; Rr < Cr; Rr++) Sr[Math.random() < .3 ? 1 : 0]++;
        for (let Rr = 0; Rr < kr.length; Rr++) Sr[Rr] > 0 && (kr[Rr].moveTo(br, Be), kr[Rr].emit(Sr[Rr]))
      }
      dispose() {
        for (const Lr of null !== (rr = this.systems) && void 0 !== rr ? rr : []) {
          var rr;
          Lr.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(rr, Lr) {
        return this.systems = Ze.map((tr => {
          let {
            rgba: [pr, sr, Kr, Cr],
            share: br
          } = tr;
          const kr = {
            texture: "square_particle",
            Ky: Math.ceil(this.tier.Ky * br),
            minLifeTime: qe[0] / ee,
            maxLifeTime: qe[1] / ee,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [ae, -1, ae],
            colorGradients: [{
              timeFraction: 0,
              minColor: [pr, sr, Kr, 0]
            }, {
              timeFraction: .15,
              minColor: [pr, sr, Kr, Cr]
            }, {
              timeFraction: .8,
              minColor: [pr, sr, Kr, Cr]
            }, {
              timeFraction: 1,
              minColor: [pr, sr, Kr, 0]
            }],
            blendMode: Fb.f.Standard
          };
          return rr.createParticles(kr, {
            pos: Lr,
            half: Be
          })
        })), this.systems
      }
    }
    const we = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function xe(rr) {
      const Lr = /\|rot(\d)/.exec(rr);
      return we[Lr ? Number(Lr[1]) : 1]
    }
    var je = tr(667),
      ge = tr(40730);
    const ce = new Set(je.m);

    function le(rr) {
      if (-2 !== rr.count) return null;
      const Lr = Ir(rr.item);
      return null !== Lr && ce.has(Lr) ? Lr : null
    }

    function fe(rr) {
      const {
        width: Lr,
        height: tr
      } = (0, ge.c)(rr).hitBoxDimensions;
      return .55 / Math.max(Lr, tr)
    }

    function ue(rr, Lr, tr) {
      if (!tr) return !1;
      const pr = rr[0] + .5 - Lr[0],
        sr = rr[1] + .5 - Lr[1],
        Kr = rr[2] + .5 - Lr[2];
      return pr * pr + sr * sr + Kr * Kr <= 576
    }

    function He(rr, Lr) {
      return Math.atan2(rr[0], rr[2]) + Math.PI + Lr
    }

    function Ee(rr, Lr) {
      const tr = 2 * Math.PI;
      return (rr + tr * Lr / 1e4) % tr
    }
    class Ye {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = rr, this.now = Lr, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = rr.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(rr, Lr) {
        if (0 === this.farms.size) return;
        const tr = this.now(),
          pr = Number.isNaN(this.frameMs) ? 0 : Math.min(tr - this.frameMs, 100);
        this.frameMs = tr, tr - this.checkedMs >= 1e3 && (this.checkedMs = tr, this.check(rr, Lr));
        for (const sr of this.farms.values()) sr.shown && sr.running && null !== sr.model && pr > 0 && (sr.spin = Ee(sr.spin, pr), sr.model.setPose(sr.feet, He(sr.front, sr.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const rr of this.farms.values()) this.drop(rr);
        this.farms.clear()
      }
      sync() {
        const rr = new Set;
        for (const Lr of this.labels.list()) {
          const tr = le(Lr);
          if (null === tr) continue;
          rr.add(Lr.key);
          const pr = this.farms.get(Lr.key);
          if ((null === pr || void 0 === pr ? void 0 : pr.mob) === tr) continue;
          pr && this.drop(pr);
          const [sr, Kr, Cr] = Lr.pos;
          this.farms.set(Lr.key, {
            pos: Lr.pos,
            feet: [sr + .5, Kr + 1, Cr + .5],
            mob: tr,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Lr, tr] of this.farms) rr.has(Lr) || (this.drop(tr), this.farms.delete(Lr));
        this.checkedMs = -1 / 0
      }
      check(rr, Lr) {
        for (const tr of this.farms.values()) {
          const [pr, sr, Kr] = tr.pos, Cr = nB(rr, tr.pos);
          null !== Cr && it(Cr) === Tr && ue(tr.pos, Lr, "Air" === nB(rr, [pr, sr + 1, Kr])) ? (tr.running = Cr.endsWith("|Running"), tr.front = xe(Cr), null === tr.model && (tr.model = rr.createMobModel(tr.mob, fe(tr.mob)), null === tr.model) || (tr.model.setPose(tr.feet, He(tr.front, tr.spin)), tr.shown || (tr.model.setVisible(!0), tr.shown = !0))) : (tr.shown && null !== tr.model && tr.model.setVisible(!1), tr.shown = !1)
        }
      }
      drop(rr) {
        var Lr;
        null === (Lr = rr.model) || void 0 === Lr || Lr.dispose(), rr.model = null, rr.shown = !1
      }
    }
    class Fe {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(rr) {
        var Lr;
        this.island = rr.baf2ColIsland, this.islandSite = (Lr = rr.baf2ColSite) && 8 === Lr.length ? {
          spawnXZ: [Lr[0], Lr[1]],
          coreXZ: [Lr[2], Lr[3]],
          minXZ: [Lr[4], Lr[5]],
          maxXZ: [Lr[6], Lr[7]]
        } : null, this.views = rr.baf2ColList.map((rr => ({
          entry: Cs(rr)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(rr) {
        this.status = rr, this.emit()
      }
      onOpen(rr) {
        this.openHeld = rr
      }
      heldAtOpen() {
        return this.openHeld
      }
      site() {
        return this.islandSite
      }
      colliders() {
        return this.views
      }
      entries() {
        return this.views.map((rr => rr.entry))
      }
      entryAtRoot(rr) {
        var Lr;
        return null === (Lr = this.views.find((Lr => {
          let {
            entry: tr
          } = Lr;
          return tr.focus[0] === rr[0] && tr.focus[1] === rr[1] + 1 && tr.focus[2] === rr[2]
        }))) || void 0 === Lr ? void 0 : Lr.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(rr, Lr) {
        return Tk(this.entries(), rr, Lr)
      }
      lookSource() {
        return {
          handles: rr => qp(rr) >= 0 || Bp(rr),
          line: (rr, Lr) => this.lookLine(rr, Lr),
          version: () => this.beamsVersion
        }
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const rr of this.listeners) rr()
      }
    }
    const ie = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((rr => rr / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((rr => [rr, rr + 1, rr + 2, rr, rr + 2, rr + 3]))
    };

    function ne(rr, Lr, tr, pr, sr, Kr, Cr) {
      let br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const kr = Math.cos(br),
        Sr = Math.sin(br),
        Rr = rr.positions.length / 3,
        {
          positions: Nr,
          indices: yr
        } = ie;
      for (let qr = 0; qr < Nr.length; qr += 3) {
        const br = Nr[qr] * sr,
          Rr = Nr[qr + 2] * Cr;
        rr.positions.push(Lr + br * kr + Rr * Sr, tr + Nr[qr + 1] * Kr, pr - br * Sr + Rr * kr)
      }
      for (const qr of yr) rr.indices.push(Rr + qr)
    }

    function De(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Lr < 1 ? {
        rgb: rr,
        alpha: Lr
      } : {
        rgb: rr,
        alpha: 1,
        opaque: !0
      }
    }
    class Te {
      constructor(rr, Lr) {
        this.style = rr, this.perSource = Lr, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(rr) {
        this.sources = rr, 0 === rr.length && (this.budget = 0)
      }
      ON(rr, Lr, tr) {
        const pr = this.sources.length;
        if (0 !== pr) {
          var sr, Kr;
          this.budget = Math.min(this.budget + (sr = pr, Kr = this.perSource, Math.min(sr * Kr, Vk) * Lr), 2);
          for (let Lr = 0; Lr < pr && this.budget >= 1; Lr++) {
            const Lr = this.sources[this.cursor % pr];
            this.cursor = (this.cursor + 1) % pr;
            if (!(Math.max(Math.abs(Lr.x - tr[0]), Math.abs(Lr.y - tr[1]), Math.abs(Lr.z - tr[2])) > 32)) return this.puff(rr, Lr), void this.budget--
          }
        }
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.dispose(), this.particles = null, this.sources = []
      }
      puff(rr, Lr) {
        let {
          x: tr,
          y: pr,
          z: sr,
          h: Kr,
          faces: Cr
        } = Lr;
        const br = function(rr, Lr, tr, pr, sr) {
            const [Kr, Cr, br] = sr[Math.floor(Math.random() * sr.length)], kr = .04, Sr = (rr, Lr, tr) => rr > 0 ? Lr + tr + kr : rr < 0 ? Lr - kr : Lr + .1, Rr = (rr, Lr, tr) => rr > 0 ? Lr + tr + kr : rr < 0 ? Lr - kr : Lr + tr - .1, Nr = [Sr(Kr, rr, 1), Sr(Cr, Lr, pr), Sr(br, tr, 1)], yr = [Rr(Kr, rr, 1), Rr(Cr, Lr, pr), Rr(br, tr, 1)];
            return {
              pos: [(Nr[0] + yr[0]) / 2, (Nr[1] + yr[1]) / 2, (Nr[2] + yr[2]) / 2],
              half: [(yr[0] - Nr[0]) / 2, (yr[1] - Nr[1]) / 2, (yr[2] - Nr[2]) / 2],
              out: [Kr, Cr, br]
            }
          }(tr, pr, sr, Kr, Cr),
          {
            style: kr
          } = this,
          Sr = this.particles ??= rr.createParticles(Ya(kr, Math.ceil(kr.count * Vk * kr.life[1]) + 4), br);
        Sr.moveTo(br.pos, br.half);
        const [Rr, Nr, yr] = br.out, qr = kr.spread;
        Sr.setDirections([Rr - qr, .6 + Nr, yr - qr], [Rr + qr, 1 + Nr, yr + qr]), Sr.emit(kr.count)
      }
    }
    const Je = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class We {
      constructor() {
        this.green = new Te(Uk.green, Gk), this.pink = new Te(Uk.pink, Qk), this.colliders = [], this.lastMs = 0
      }
      setSources(rr) {
        this.colliders = rr;
        const Lr = [],
          tr = [];
        for (const pr of rr) {
          const [rr, sr, Kr] = pr.focus;
          Lr.push({
            x: rr,
            y: sr - 1,
            z: Kr,
            h: 2,
            faces: Je
          });
          for (let Lr = 0; Lr < 4; Lr++) {
            if (!pr.live[Lr]) continue;
            const [rr, sr, Kr] = Zp(pr.focus, Lr, bp.LASER_D), [Cr, , br] = ep[Lr], kr = Je.filter((rr => rr[0] !== Cr || rr[2] !== br || 0 !== rr[1]));
            tr.push({
              x: rr,
              y: sr,
              z: Kr,
              h: 1,
              faces: kr
            })
          }
        }
        this.green.setSources(Lr), this.pink.setSources(tr)
      }
      onAfterRender(rr) {
        const Lr = performance.now(),
          tr = 0 === this.lastMs ? 0 : Math.min(Lr - this.lastMs, 250) / 1e3;
        if (this.lastMs = Lr, 0 === this.colliders.length || !rr.particlesEnabled()) return;
        const pr = rr.getCameraPosition();
        this.green.ON(rr, tr, pr), this.pink.ON(rr, tr, pr)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Pe = 1.04,
      oe = De([1, 120 / 255, 220 / 255]),
      Oe = De([1, .25, .25], .35);
    class Ae {
      constructor(rr) {
        this.store = rr, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new We
      }
      onAfterRender(rr) {
        this.store.version() !== this.builtVersion && this.rebuild(rr);
        const Lr = performance.now();
        for (const tr of this.beams) {
          const pr = 1 + .35 * Math.sin(Lr / 700 * Math.PI * 2 + tr.phase);
          rr.setGameMesh(tr.mesh, {
            scale: [tr.alongX ? 1 : pr, pr, tr.alongX ? pr : 1]
          })
        }
        this.glow.onAfterRender(rr)
      }
      dispose(rr) {
        this.clear(rr), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(rr) {
        this.clear(rr), this.builtVersion = this.store.version();
        const Lr = [];
        for (const {
            entry: tr
          }
          of this.store.colliders()) tr.on && tr.live.some(Boolean) && (this.addBeams(rr, tr), Lr.push(tr)), tr.blockers.length > 0 && this.addMarkers(rr, tr);
        this.glow.setSources(Lr)
      }
      addBeams(rr, Lr) {
        const [tr, pr, sr] = Lr.focus, Kr = mk - .25, Cr = (.25 + mk) / 2;
        for (let br = 0; br < 4; br++) {
          if (!Lr.live[br]) continue;
          const [kr, , Sr] = ep[br], Rr = 0 !== kr, Nr = {
            positions: [],
            indices: []
          };
          ne(Nr, 0, 0, 0, Rr ? Kr : .2, .2, Rr ? .2 : Kr);
          const yr = [tr + .5 + kr * Cr, pr + .5, sr + .5 + Sr * Cr],
            qr = rr.createGameMesh(Nr, oe, yr);
          this.meshes.push(qr), this.beams.push({
            mesh: qr,
            alongX: Rr,
            phase: br * Math.PI / 2
          })
        }
      }
      addMarkers(rr, Lr) {
        const tr = Lr.blockers[0],
          pr = {
            positions: [],
            indices: []
          };
        for (const [sr, Kr, Cr] of Lr.blockers) ne(pr, sr - tr[0] + .5, Kr - tr[1] + .5, Cr - tr[2] + .5, Pe, Pe, Pe);
        this.meshes.push(rr.createGameMesh(pr, Oe, tr))
      }
      clear(rr) {
        for (const Lr of this.meshes) rr.disposeGameMesh(Lr);
        this.meshes = [], this.beams = []
      }
    }
    const de = [.56, .83, 1],
      Ie = [1, .73, .08],
      Xe = [1, .25, .25],
      Me = [.85, .85, .85],
      he = [.3, .45, .6];

    function me(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Cr = sr / 2,
        br = sr + Kr;
      for (const kr of [-Cr, Cr])
        for (const sr of [-Cr, Cr]) ne(rr, Lr, tr + kr, pr + sr, br, Kr, Kr), ne(rr, Lr + kr, tr, pr + sr, Kr, br, Kr), ne(rr, Lr + kr, tr + sr, pr, Kr, Kr, br)
    }

    function Ge(rr) {
      return Lr => rr.isBlockInLoadedChunk(Lr[0], Lr[1], Lr[2]) && 0 === rr.getBlockId(Lr[0], Lr[1], Lr[2])
    }

    function Qe(rr) {
      return rr.map((rr => {
        let {
          free: Lr,
          blocked: tr,
          gaps: pr,
          supports: sr
        } = rr;
        return `${Lr.join(";")}|${tr.join(";")}|${pr.join(";")}|${sr.join(";")}`
      })).join("/")
    }

    function Ve(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Kr = Lr[0],
        Cr = {
          positions: [],
          indices: []
        };
      for (const [br, kr, Sr] of Lr) me(Cr, br - Kr[0] + .5, kr - Kr[1] + .5, Sr - Kr[2] + .5, pr, sr);
      return rr.createGameMesh(Cr, tr, Kr)
    }
    class ze {
      constructor(rr) {
        this.store = rr, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(rr, Lr, tr) {
        var pr;
        const sr = null === (pr = rr.csr(Lr)) || void 0 === pr ? void 0 : pr.name;
        if (sr !== Sp && sr !== kp) return void("" !== this.shownKey && this.show(rr, "", []));
        const Kr = performance.now();
        if (Kr - this.lastCheckMs >= 200 && (this.lastCheckMs = Kr, sr === Sp ? this.check(rr, tr) : this.preview(rr, tr)), this.pulses.length > 0) {
          const Lr = 1 + .12 * Math.sin(Kr / 1e3 * 1.25 * Math.PI * 2),
            tr = [Lr, Lr, Lr];
          for (const pr of this.pulses) rr.setGameMesh(pr, {
            scale: tr
          })
        }
      }
      dispose(rr) {
        this.clear(rr), this.shownKey = ""
      }
      check(rr, Lr) {
        const tr = Ge(rr),
          pr = [];
        for (const {
            entry: Kr
          }
          of this.store.colliders()) {
          Kr.focus.every(((rr, tr) => Math.abs(rr + .5 - Lr[tr]) <= bp.GHOST_REACH)) && pr.push(hk(Kr, tr))
        }
        const sr = Qe(pr);
        sr !== this.shownKey && this.show(rr, sr, pr)
      }
      preview(rr, Lr) {
        const tr = rr.getTargetedBlock(),
          pr = tr ? [tr.He[0], tr.He[1], tr.He[2]] : null,
          sr = null !== pr && pr.every(((rr, tr) => Math.abs(rr + .5 - Lr[tr]) <= 8)),
          Kr = this.store.site(),
          Cr = sr && Kr ? function(rr, Lr, tr) {
            const pr = ap(rr);
            if (!pr.every(Lr)) return null;
            const sr = xp(rr, tr);
            return {
              column: pr,
              spots: hk({
                focus: pr[1],
                lasers: [!1, !1, !1, !1],
                open: sr,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Lr),
              fits: sr.filter(Boolean).length >= bp.MIN_SPOTS
            }
          }(pr, Ge(rr), Kr) : null,
          br = Cr ? [Cr.spots] : [],
          kr = Cr ? `preview ${pr.join(",")}|${Cr.fits}|${Qe(br)}` : "";
        var Sr, Rr;
        kr !== this.shownKey && this.show(rr, kr, br, null !== (Sr = null === Cr || void 0 === Cr ? void 0 : Cr.column) && void 0 !== Sr ? Sr : [], null === (Rr = null === Cr || void 0 === Cr ? void 0 : Cr.fits) || void 0 === Rr || Rr)
      }
      show(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(rr), this.shownKey = Lr, pr.length > 0 && this.meshes.push(Ve(rr, pr, De(sr ? Me : Xe)));
        for (const {
            free: Kr,
            blocked: Cr,
            gaps: br,
            supports: kr
          }
          of tr) {
          for (const [Lr, tr, pr] of Kr) {
            const sr = {
              positions: [],
              indices: []
            };
            me(sr, 0, 0, 0);
            const Kr = rr.createGameMesh(sr, De(de), [Lr + .5, tr + .5, pr + .5]);
            this.meshes.push(Kr), this.pulses.push(Kr)
          }
          Cr.length > 0 && this.meshes.push(Ve(rr, Cr, De(Ie))), br.length > 0 && this.meshes.push(Ve(rr, br, De(Xe), 1.06, .07)), kr.length > 0 && this.meshes.push(Ve(rr, kr, De(he)))
        }
      }
      clear(rr) {
        for (const Lr of this.meshes) rr.disposeGameMesh(Lr);
        this.meshes = [], this.pulses = []
      }
    }
    class Ue {
      constructor() {
        this.stored = new Map, this.QS = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(rr) {
        if (!rr.baf2TermOpen) return !1;
        rr.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Lr, tr] of rr.baf2TermItems) tr > 0 ? this.stored.set(Lr, tr) : this.stored.delete(Lr);
        if (rr.baf2TermHeld && (this.QS = new Map(rr.baf2TermHeld)), this.pending = this.pending.filter((Lr => Lr.seq > rr.baf2TermAcked)), this.silos = rr.baf2TermSilos, this.readOnly = rr.baf2TermReadOnly, this.pocket = !0 === rr.baf2TermPocket, rr.baf2TermReset) this.resort();
        else {
          const rr = new Set(this.order);
          for (const Lr of this.stored.keys()) rr.has(Lr) || this.order.push(Lr)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((rr, Lr) => this.amount(Lr) - this.amount(rr) || rr.localeCompare(Lr))), this.changed()
      }
      take(rr, Lr) {
        const tr = bL(rr, this.amount(Lr));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Lr,
          amount: tr,
          put: !1
        }), this.recents = [Lr, ...this.recents.filter((rr => rr !== Lr))].slice(0, 6), this.changed(), tL(this.seq, rr, Lr)
      }
      put(rr, Lr) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Lr,
          amount: bL(rr, this.heldAmount(Lr)),
          put: !0
        }), this.changed(), pL(this.seq, rr, Lr)
      }
      putAll() {
        this.seq++;
        for (const rr of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: rr,
          amount: this.heldAmount(rr),
          put: !0
        });
        return this.changed(), sL(this.seq)
      }
      amount(rr) {
        var Lr;
        let tr = null !== (Lr = this.stored.get(rr)) && void 0 !== Lr ? Lr : 0;
        for (const pr of this.pending) pr.item === rr && (tr += pr.put ? pr.amount : -pr.amount);
        return Math.max(0, tr)
      }
      heldAmount(rr) {
        var Lr;
        let tr = null !== (Lr = this.QS.get(rr)) && void 0 !== Lr ? Lr : 0;
        for (const pr of this.pending) pr.put && pr.item === rr && (tr -= pr.amount);
        return Math.max(0, tr)
      }
      heldItems() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Lr => Lr === rr || this.heldAmount(Lr) > 0))
      }
      items() {
        return this.order.filter((rr => this.amount(rr) > 0))
      }
      recent() {
        return this.recents.filter((rr => this.amount(rr) > 0))
      }
      siloCount() {
        return this.silos
      }
      isReadOnly() {
        return this.readOnly
      }
      isPocket() {
        return this.pocket
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      changed() {
        this.version++;
        for (const rr of this.listeners) rr()
      }
    }
    var rZ = tr(40676);
    const LZ = {
      isBlock: rr => void 0 !== Fr.i[rr],
      harvestType: rr => {
        var Lr;
        return null === (Lr = Fr.i[rr]) || void 0 === Lr ? void 0 : Lr.harvestType
      },
      harvestLevel: rr => {
        var Lr;
        return null === (Lr = Fr.i[rr]) || void 0 === Lr ? void 0 : Lr.harvestLevel
      },
      dropsNothing: rr => {
        var Lr;
        return null === (null === (Lr = Fr.i[rr]) || void 0 === Lr ? void 0 : Lr.drops)
      },
      displayName: rr => {
        var Lr;
        return null === (Lr = GC.p[rr]) || void 0 === Lr ? void 0 : Lr.displayName
      },
      description: rr => {
        var Lr;
        return null === (Lr = GC.p[rr]) || void 0 === Lr ? void 0 : Lr.description
      },
      harvests: rr => {
        var Lr;
        return null === (Lr = GC.p[rr]) || void 0 === Lr ? void 0 : Lr.harvests
      },
      level: rr => {
        var Lr;
        return null === (Lr = GC.p[rr]) || void 0 === Lr ? void 0 : Lr.level
      }
    };

    function tZ(rr, Lr, tr) {
      return function(rr, Lr, tr, pr) {
        var sr, Kr;
        const Cr = Lr.split("|")[0],
          br = rr.isBlock(Lr) ? Lr : rr.isBlock(Cr) ? Cr : null;
        if (null === br || "rock" !== rr.harvestType(br) || rr.dropsNothing(br) && !Pp.has(Cr)) return null;
        const kr = tr && "rock" === rr.harvests(tr) ? null !== (sr = rr.level(tr)) && void 0 !== sr ? sr : 0 : null,
          Sr = null !== (Kr = null !== pr && void 0 !== pr ? pr : rr.harvestLevel(br)) && void 0 !== Kr ? Kr : 0;
        return (null !== kr ? Sr <= kr : 0 === rr.harvestLevel(br)) ? null : Ep(rr, Sr)
      }(LZ, rr, Lr, tr)
    }

    function pZ(rr, Lr) {
      return function(rr, Lr, tr) {
        if (Lr === Hp[0]) return [(0, Dr.ze)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Dr.P.whiteUiText)];
        const pr = tr.split("|")[0],
          sr = rr.isBlock(pr) ? rr.displayName(pr) : void 0,
          Kr = "string" === typeof sr ? sr : sr && "translationKey" in sr ? `$t(${sr.translationKey})` : pr;
        return [(0, Dr.ze)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Kr
          }
        }, Dr.P.whiteUiText), (0, Dr.ze)({
          translationKey: `item:${(0,Dr.Te)(Lr)}`
        }, Dr.P.yellowUiText)]
      }(LZ, rr, Lr)
    }
    const sZ = "buildAFactory2Game:";
    const KZ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function CZ(rr) {
      return rr.endsWith(" Ore")
    }
    const bZ = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      kZ = [],
      SZ = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: bZ,
        plan: null,
        atomic: kZ
      },
      RZ = "buildAFactory2Game:",
      NZ = new Set(["Splitter", "Sorting Gate"]),
      yZ = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class qZ {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = rr, this.planAt = Lr, this.tierOf = tr, this.Jb = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.QS = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = SZ, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(rr, Lr, tr) {
        var pr, sr, Kr;
        let Cr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const br = null !== (pr = null === (sr = rr.csr(Lr)) || void 0 === sr ? void 0 : sr.name) && void 0 !== pr ? pr : null,
          kr = rr.isPlayerCrouching(Lr),
          Sr = 0 === tr ? null : this.resolve(rr, tr),
          Rr = null !== Sr && null !== Cr && NZ.has(Sr.rootName) && function(rr, Lr) {
            return yZ.some((tr => {
              let [pr, sr] = tr;
              const Kr = rr.getBlockId(Lr[0] + pr, Lr[1], Lr[2] + sr);
              return 0 !== Kr && "Express Belt" === rr.getMetaInfo(Kr).rootName
            }))
          }(rr, Cr),
          Nr = this.updatePlan(0 === tr ? null : Cr),
          yr = this.tierOf(),
          qr = null === Cr ? null : (0, rZ.f)(tr),
          Br = null !== qr && null !== Cr && (0, rZ.g)(function(rr) {
            return (Lr, tr, pr) => rr.getBlockId(Lr, tr, pr)
          }(rr), Cr[0], Cr[1], Cr[2], qr),
          ar = this.readAfloat(rr, tr, Cr);
        if (tr === this.Jb && Br === this.missesMaker && ar === this.afloat && br === this.QS && kr === this.crouching && Rr === this.express && yr === this.tier && !Nr && (!this.targetsLive || !this.liveMoved(Cr))) return;
        this.Jb = tr, this.missesMaker = Br, this.afloat = ar, this.QS = br, this.crouching = kr, this.express = Rr;
        const er = Rr && Sr ? function(rr) {
          if (null === rr.info) return null;
          return rr.express ??= {
            ...rr.info,
            detail: `${RZ}lookKeepsUpExpress`,
            detailItem: null
          }, rr.express
        }(Sr) : null !== Sr && Br && null !== qr ? this.besideMaker(Sr, tr, qr) : null !== Sr && ar ? this.hanging(Sr) : null !== (Kr = null === Sr || void 0 === Sr ? void 0 : Sr.info) && void 0 !== Kr ? Kr : null;
        this.tier = yr;
        const Zr = Sr && er ? function(rr, Lr) {
          var tr, pr;
          const sr = Fr.i[rr];
          if (!rr.endsWith(" Ore") || "rock" !== (null === sr || void 0 === sr ? void 0 : sr.harvestType) || 0 === sr.harvestLevel) return null;
          const Kr = null !== (tr = sr.harvestLevel) && void 0 !== tr ? tr : 0,
            Cr = Lr ? GC.p[Lr] : void 0;
          if ("rock" === (null === Cr || void 0 === Cr ? void 0 : Cr.harvests) && (null !== (pr = Cr.level) && void 0 !== pr ? pr : 0) >= Kr) return null;
          const br = (kr = Kr, Ep(LZ, kr));
          var kr;
          if (null === br) return null;
          const Sr = (0, tK.e)(br),
            Rr = /^[AEIOU]/.test(br) ? "An" : "";
          if ("rock" === (null === Cr || void 0 === Cr ? void 0 : Cr.harvests) && Lr) return {
            key: `${RZ}lookToolTooWeak${Rr}`,
            QS: (0, tK.e)(Lr),
            needed: Sr
          };
          return {
            key: br === Hp[0] ? `${RZ}lookNeedAnyPickaxe` : `${RZ}lookNeedPickaxe${Rr}`,
            QS: null,
            needed: Sr
          }
        }(Sr.rootName, br) : null;
        this.targetsLive = !0 === (null === Sr || void 0 === Sr ? void 0 : Sr.live) && null !== Cr;
        let vr = null;
        this.targetsLive && Sr && Cr && this.live && (this.livePos[0] = Cr[0], this.livePos[1] = Cr[1], this.livePos[2] = Cr[2], this.liveVersion = this.live.version(), vr = this.live.line(Sr.rootName, Cr));
        const wr = null === er ? bZ : function(rr, Lr, tr) {
            const pr = function(rr, Lr, tr) {
              const pr = Dt(rr);
              if (null === pr) return null;
              const sr = `${sZ}lookPortMode_${pr}`,
                Kr = Ap(Lr);
              if (Kr && tr) return {
                mode: null,
                detail: sr,
                next: `${sZ}lookWrenchPickUp`,
                nextState: null
              };
              const Cr = Tt(rr),
                br = null === Cr ? null : Dt(Cr);
              return null === br ? {
                mode: null,
                detail: sr,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: sr,
                next: Kr ? `${sZ}lookWrenchNext` : `${sZ}lookPortWrench`,
                nextState: `${sZ}lookPortState_${br}`
              }
            }(rr, Lr, tr);
            if (null !== pr) return pr;
            const sr = ts(rr, Lr, tr);
            return null === sr.mode && null === sr.next ? bZ : sr
          }(rr.blockIdToBlockName(tr), br, kr),
          xr = this.plan,
          jr = Sr && er ? this.rowsOf(Sr.rootName, yr) : kZ,
          gr = this.snapshot;
        if (!(null === er ? !gr.visible : gr.visible && er === gr.info && (cr = Zr, lr = gr.tool, cr === lr || null !== cr && null !== lr && cr.key === lr.key && cr.QS === lr.QS && cr.needed === lr.needed) && function(rr, Lr) {
            return rr === Lr || null !== rr && null !== Lr && rr.key === Lr.key && JSON.stringify([rr.params, rr.keys]) === JSON.stringify([Lr.params, Lr.keys])
          }(vr, gr.live) && function(rr, Lr) {
            return rr.mode === Lr.mode && rr.detail === Lr.detail && rr.next === Lr.next && rr.nextState === Lr.nextState
          }(wr, gr.wrench) && XB(xr, gr.plan) && jr === gr.atomic)) {
          var cr, lr;
          this.snapshot = null === er ? {
            ...gr,
            visible: !1
          } : {
            info: er,
            visible: !0,
            tool: Zr,
            live: vr,
            wrench: wr,
            plan: xr,
            atomic: jr
          };
          for (const rr of this.listeners) rr()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = SZ, this.Jb = 0, this.QS = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(rr, Lr, tr) {
        if (null === tr || 0 === Lr || !br() || !CZ(this.resolve(rr, Lr).rootName)) return !1;
        const pr = `${tr[0]},${tr[1]},${tr[2]},${Lr}`,
          sr = performance.now();
        return pr === this.afloatKey && sr - this.afloatAt < BZ ? this.afloat : (this.afloatKey = pr, this.afloatAt = sr, function(rr, Lr) {
          for (const [tr, pr, sr] of KZ) {
            const Kr = Lr(rr[0] + tr, rr[1] + pr, rr[2] + sr);
            if (void 0 === Kr || null !== Kr && !CZ(Kr)) return !1
          }
          return !0
        }(tr, ((Lr, tr, pr) => function(rr, Lr, tr, pr) {
          if (!rr.isBlockInLoadedChunk(Lr, tr, pr)) return;
          const sr = rr.getBlockId(Lr, tr, pr);
          return 0 === sr ? null : rr.getMetaInfo(sr).rootName
        }(rr, Lr, tr, pr))))
      }
      liveMoved(rr) {
        var Lr;
        const {
          livePos: tr
        } = this;
        return null === rr || rr[0] !== tr[0] || rr[1] !== tr[1] || rr[2] !== tr[2] || (null === (Lr = this.live) || void 0 === Lr ? void 0 : Lr.version()) !== this.liveVersion
      }
      updatePlan(rr) {
        const Lr = null === rr ? "" : rr.join(","),
          tr = performance.now();
        if (Lr === this.planPos && tr - this.planMs < 250) return !1;
        this.planPos = Lr, this.planMs = tr;
        const pr = null === rr ? null : this.planAt([rr[0], rr[1], rr[2]]),
          sr = !XB(pr, this.plan);
        return this.plan = pr, sr
      }
      besideMaker(rr, Lr, tr) {
        let {
          info: pr
        } = rr;
        if (null === pr) return null;
        let sr = this.besideMakerById.get(Lr);
        if (void 0 === sr) {
          const rr = "cryo" === tr ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          sr = {
            ...pr,
            detail: `${RZ}${rr}`,
            detailItem: null
          }, this.besideMakerById.set(Lr, sr)
        }
        return sr
      }
      hanging(rr) {
        let {
          info: Lr,
          rootName: tr
        } = rr;
        if (null === Lr) return null;
        let pr = this.afloatByRoot.get(tr);
        return void 0 === pr && (pr = {
          ...Lr,
          detail: `${RZ}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(tr, pr)), pr
      }
      rowsOf(rr, Lr) {
        if (null === Lr) return kZ;
        const tr = `${rr}|${Lr}`;
        let pr = this.rowsByKey.get(tr);
        if (void 0 === pr) {
          const sr = function(rr, Lr) {
            var tr;
            if (!(rr in DL)) return [];
            const pr = null !== (tr = TL[rr]) && void 0 !== tr ? tr : [],
              sr = new Map;
            for (const Cr of PK(rr, Lr))
              if ((pr.includes(Cr) || WK(Cr.output) && TK(Cr.output) > Qr(rr)) && TK(Cr.output) <= Lr) {
                var Kr;
                const rr = null !== (Kr = sr.get(Cr.output)) && void 0 !== Kr ? Kr : [];
                rr.push(Cr.input), sr.set(Cr.output, rr)
              } return OK([...sr], (rr => {
              let [Lr] = rr;
              return -TK(Lr)
            })).map((rr => {
              let [Lr, tr] = rr;
              return {
                output: Lr,
                inputs: tr
              }
            }))
          }(rr, Lr);
          pr = sr.length > 0 ? sr : kZ, this.rowsByKey.set(tr, pr)
        }
        return pr
      }
      resolve(rr, Lr) {
        const {
          rootId: tr,
          rootName: pr
        } = rr.getMetaInfo(Lr), sr = (0, Bt.i)(pr) ? Lr : tr;
        let Kr = this.byRootId.get(sr);
        const Cr = br();
        if (void 0 === Kr || Kr.nuclear !== Cr) {
          var kr;
          const tr = function(rr) {
            return Jp(LZ, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr)
          }(pr, rr.blockIdToBlockName(Lr));
          Kr = {
            info: tr,
            rootName: pr,
            live: null !== tr && !0 === (null === (kr = this.live) || void 0 === kr ? void 0 : kr.handles(pr)),
            nuclear: Cr
          }, this.byRootId.set(sr, Kr)
        }
        return Kr
      }
    }
    const BZ = 500;
    const aZ = (0, pr.memo)((function(rr) {
      var Lr, tr;
      let {
        store: sr
      } = rr;
      const {
        t: Kr
      } = (0, Hs.z)(), [Cr, br] = (0, pr.useState)((() => sr.get()));
      (0, pr.useEffect)((() => (br(sr.get()), sr.subscribe((() => {
        br(sr.get())
      })))), [sr]);
      const {
        openInGameMenuName: kr,
        openEverythingMenuName: Sr,
        isTouchScreen: Rr
      } = (0, ws.q)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: Nr,
        tool: yr,
        live: qr,
        wrench: Br,
        atomic: ar
      } = Cr, er = Cr.visible && null === kr && null === Sr, [Zr, vr] = (0, pr.useState)(null);
      if ((0, Gq.f)(er ? Zr : null), null === Nr) return null;
      const wr = null !== Br.detail ? Kr(Br.detail) : null !== (Lr = Cr.plan) && void 0 !== Lr && Lr.ctrl ? Kr("buildAFactory2Game:lookPlanCtrl") : null !== Nr.detail ? Kr(Nr.detail, null === Nr.detailItem ? void 0 : {
        item: Kr(Nr.detailItem)
      }) : null;
      return (0, jK.jsxs)("div", {
        ref: vr,
        className: cs()("Baf2LookTarget", {
          Visible: er
        }),
        "aria-hidden": !er,
        children: [(0, jK.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: Kr(Nr.name)
        }), null !== Cr.plan && (0, jK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kr(Cr.plan.key, {
            kind: Kr(Cr.plan.kindKey),
            w: String(Cr.plan.w),
            h: String(Cr.plan.h),
            d: String(Cr.plan.d),
            count: String(Cr.plan.count)
          })
        }), void 0 !== (null === (tr = Cr.plan) || void 0 === tr ? void 0 : tr.why) && (0, jK.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: Kr(Cr.plan.why)
        }), null !== Br.mode && (0, jK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kr(Br.mode)
        }), null !== yr ? (0, jK.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: Kr(yr.key, {
            item: Kr(yr.needed),
            QS: null === yr.QS ? "" : Kr(yr.QS)
          })
        }) : null !== qr ? (0, jK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kr(qr.key, rS(Kr, qr))
        }) : null !== wr && (0, jK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: wr
        }), ar.length > 0 && (0, jK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kr("buildAFactory2Game:lookAtomicRecipes", {
            list: ar.map((rr => {
              let {
                output: Lr,
                inputs: tr
              } = rr;
              const pr = tr.length > 1 ? ` ${Kr("buildAFactory2Game:recipeMore",{count:String(tr.length-1)})}` : "";
              return `${Kr((0,tK.e)(tr[0]))}${pr} \u2192 ${Kr((0,tK.e)(Lr))}`
            })).join(", ")
          })
        }), null !== Br.next && (0, jK.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Kr(Br.next, {
            state: null === Br.nextState ? "" : Kr(Br.nextState),
            use: Kr(Rr ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var eZ = tr(40800);
    const ZZ = [],
      vZ = [
        [0, -1, 0]
      ];

    function wZ(rr) {
      const Lr = [rr];
      for (let tr = 1; tr <= 4; tr++) tr > 1 && Lr.push(`${rr}|meta|rot${tr}`), Lr.push(`${rr}|meta|rot${tr}|Running`);
      return Lr
    }

    function xZ(rr, Lr) {
      return [Math.floor(rr[0] / Lr), Math.floor(rr[1] / Lr), Math.floor(rr[2] / Lr)]
    }

    function jZ(rr, Lr, tr) {
      return `${rr},${Lr},${tr}`
    }

    function gZ(rr) {
      const Lr = rr.split("|")[0];
      if (!St(Lr)) return ZZ;
      const tr = DL[Lr];
      if (Lt(tr)) return vZ;
      const pr = xe(rr);
      return tt(tr) ? [
        [-pr[0], -pr[1], -pr[2]]
      ] : ls(tr) ? function(rr, Lr) {
        const tr = rr[0] - 2 * Lr[0],
          pr = rr[2] - 2 * Lr[2],
          sr = [];
        for (let Kr = -1; Kr <= 1; Kr++)
          for (let Lr = -1; Lr <= 1; Lr++) sr.push([tr + Kr, rr[1], pr + Lr]);
        return sr
      }([0, 0, 0], pr) : ZZ
    }
    const cZ = [.5, .5, .5],
      lZ = [.2, .8, .3],
      fZ = [.45, 1, .5];
    class uZ {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(rr) {
        this.indexed = !0;
        for (const Lr of HL)
          for (const tr of wZ(Lr)) {
            const Lr = rr.blockNameToBlockId(tr, !0),
              pr = gZ(tr);
            null !== Lr && pr.length > 0 && (this.offsetsList.push(pr), this.offsetsIndexById[Lr] = this.offsetsList.length)
          }
      }
      onAfterRender(rr, Lr) {
        this.indexed || this.index(rr);
        const tr = performance.now();
        if (tr - this.lastCheckMs < 100) return;
        this.lastCheckMs = tr, this.checks++;
        const pr = yB.i.EN,
          [sr, Kr, Cr] = xZ(Lr, pr);
        let br = !1;
        const kr = [];
        let Sr = 0;
        for (let Rr = sr - 2; Rr <= sr + 2; Rr++)
          for (let Lr = Kr - 1; Lr <= Kr + 1; Lr++)
            for (let sr = Cr - 2; sr <= Cr + 2; sr++) {
              const Kr = Sr++,
                Cr = jZ(Rr, Lr, sr),
                Nr = rr.getChunkVersion(Rr, Lr, sr);
              let yr = this.chunks.get(Cr);
              null !== Nr ? (yr || (yr = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Cr, yr)), yr.seenAt = this.checks, yr.checkedVersion !== Nr && (yr.checkedVersion = Nr, br = !0), yr.scannedVersion !== Nr && tr - yr.scannedAt >= 500 && kr.push({
                slot: Kr,
                entry: yr,
                origin: [Rr * pr, Lr * pr, sr * pr]
              })) : (br ||= void 0 !== yr, this.chunks.delete(Cr))
            }
        this.scanDue(rr, kr) && (br = !0);
        for (const [Rr, Nr] of this.chunks) Nr.seenAt !== this.checks && (br ||= Nr.machines.length > 0, this.chunks.delete(Rr));
        for (const Rr of this.chunks.values())
          for (const [Lr, tr, pr] of Rr.cellChunks)(Math.abs(Lr - sr) > 2 || Math.abs(tr - Kr) > 1 || Math.abs(pr - Cr) > 2) && this.watchCellChunk(rr, Lr, tr, pr) && (br = !0);
        for (const [Rr, Nr] of this.cellChunks) Nr.seenAt !== this.checks && this.cellChunks.delete(Rr);
        br && this.refresh(rr)
      }
      dispose(rr) {
        this.clearMeshes(rr), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(rr, Lr) {
        const tr = Math.max(Lr.findIndex((rr => {
          let {
            slot: Lr
          } = rr;
          return Lr >= this.scanFrom
        })), 0);
        let pr = 96;
        for (let sr = 0; sr < Lr.length; sr++) {
          const {
            slot: Kr,
            entry: Cr,
            origin: br
          } = Lr[(tr + sr) % Lr.length];
          if (pr -= this.scan(rr, Cr, br), pr <= 0) {
            this.scanFrom = Kr + 1;
            break
          }
        }
        return Lr.length > 0
      }
      scan(rr, Lr, tr) {
        let [pr, sr, Kr] = tr;
        const Cr = yB.i.EN,
          br = this.hits;
        br.length = 0;
        const kr = rr.scanBlocks(pr, sr, Kr, pr + Cr, sr + Cr, Kr + Cr, this.offsetsIndexById, br),
          Sr = [];
        for (let Rr = 0; Rr < br.length; Rr += 4) Sr.push({
          pos: [br[Rr], br[Rr + 1], br[Rr + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[br[Rr + 3]] - 1]
        });
        return Lr.machines = Sr, Lr.cellChunks = function(rr, Lr) {
          const tr = new Set,
            pr = [];
          for (const {
              pos: sr,
              offsets: Kr
            }
            of rr)
            for (const [rr, Cr, br] of Kr) {
              const Kr = xZ([sr[0] + rr, sr[1] + Cr, sr[2] + br], Lr),
                kr = jZ(...Kr);
              tr.has(kr) || (tr.add(kr), pr.push(Kr))
            }
          return pr
        }(Sr, Cr), Lr.scannedVersion = Lr.checkedVersion, Lr.scannedAt = performance.now(), Math.max(kr, 1)
      }
      watchCellChunk(rr, Lr, tr, pr) {
        const sr = jZ(Lr, tr, pr),
          Kr = rr.getChunkVersion(Lr, tr, pr),
          Cr = this.cellChunks.get(sr);
        return null === Kr ? this.cellChunks.delete(sr) : (null === Cr || void 0 === Cr ? void 0 : Cr.version) === Kr ? (Cr.seenAt = this.checks, !1) : (this.cellChunks.set(sr, {
          version: Kr,
          seenAt: this.checks
        }), !0)
      }
      refresh(rr) {
        const Lr = function(rr, Lr) {
            const tr = new Set,
              pr = [];
            for (const {
                pos: sr,
                offsets: Kr
              }
              of rr)
              for (const [rr, Cr, br] of Kr) {
                const Kr = sr[0] + rr,
                  kr = sr[1] + Cr,
                  Sr = sr[2] + br,
                  Rr = `${Kr},${kr},${Sr}`;
                tr.has(Rr) || (tr.add(Rr), Lr(Kr, kr, Sr) && pr.push([Kr, kr, Sr]))
              }
            return pr
          }([...this.chunks.values()].flatMap((rr => rr.machines)), ((Lr, tr, pr) => rr.isBlockInLoadedChunk(Lr, tr, pr) && 0 === rr.getBlockId(Lr, tr, pr))),
          tr = Lr.join(";");
        tr !== this.shownKey && (this.shownKey = tr, this.clearMeshes(rr), Lr.length > 0 && (this.meshes = [this.build(rr, Lr, !1), this.build(rr, Lr, !0)]))
      }
      build(rr, Lr, tr) {
        const pr = Lr[0],
          sr = [],
          Kr = [];
        for (const [Cr, br, kr] of Lr)(0, eZ.e)(sr, Kr, [Cr - pr[0] + .5, br - pr[1] + .5, kr - pr[2] + .5], cZ, tr);
        return rr.createGameMesh({
          positions: sr,
          indices: Kr
        }, {
          rgb: tr ? fZ : lZ,
          alpha: .4
        }, pr)
      }
      clearMeshes(rr) {
        for (const Lr of this.meshes) rr.disposeGameMesh(Lr);
        this.meshes = []
      }
    }
    const HZ = 1 / .6,
      EZ = 200,
      YZ = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      FZ = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      iZ = 2 * Math.PI / 3;
    class nZ {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YZ;
        this.style = rr, this.particles = null, this.points = new Float32Array(800), this.budget = EZ, this.lastMs = 0
      }
      static blade() {
        return new nZ(FZ)
      }
      Ve(rr, Lr) {
        const tr = Math.min(Lr.arcStruck, Lr.arcPoints.length);
        this.draw(rr, [Lr.arcFrom, ...Lr.arcPoints], Lr.arcPoints.slice(0, tr))
      }
      onBlade(rr, Lr) {
        const [tr, pr, sr] = Lr.bladeCentre, [Kr, Cr] = Lr.bladeFacing, br = tr - 1.5 * Kr, kr = sr - 1.5 * Cr, Sr = Math.atan2(Cr, Kr), Rr = [];
        for (let Nr = 0; Nr <= 8; Nr++) {
          const rr = Sr - iZ / 2 + iZ * Nr / 8;
          Rr.push([br + 2.5 * Math.cos(rr), pr, kr + 2.5 * Math.sin(rr)])
        }
        this.draw(rr, Rr, Lr.bladeStruck)
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null
      }
      draw(rr, Lr, tr) {
        if (!rr.particlesEnabled() || Lr.length < 2) return;
        const pr = performance.now();
        this.budget = Math.min(EZ, this.budget + (pr - this.lastMs) / 1e3 * EZ), this.lastMs = pr;
        const sr = [];
        let Kr = 0,
          Cr = Lr[0];
        for (const Zr of Lr.slice(1)) {
          const rr = Math.min(48, Math.round(Math.hypot(Zr[0] - Cr[0], Zr[1] - Cr[1], Zr[2] - Cr[2]) * this.style.perBlock));
          sr.push([Cr, Zr, rr]), Kr += rr, Cr = Zr
        }
        const br = tr.length;
        Kr += 10 * br;
        const kr = Kr > this.budget ? this.budget / Kr : 1;
        if (0 === Kr || kr * Kr < 1) return;
        const Sr = Lr[0],
          [Rr, Nr, yr] = Sr,
          qr = this.points;
        let Br = 0;
        const ar = (rr, Lr, tr, pr) => {
          const sr = 4 * Br;
          qr[sr] = rr - Rr, qr[sr + 1] = Lr - Nr, qr[sr + 2] = tr - yr, qr[sr + 3] = pr, Br++
        };
        sr.forEach(((rr, Lr) => {
          let [tr, pr, sr] = rr;
          const Kr = Math.min(Math.floor(sr * kr), EZ - Br),
            Cr = Math.hypot(pr[0] - tr[0], pr[1] - tr[1], pr[2] - tr[2]),
            br = 0 === Lr && Cr > 0 ? Math.min(.5, .1 * Cr) / Cr : 0;
          for (let kr = 0; kr < Kr; kr++) {
            const rr = br + (kr + .5) / Kr * (1 - br);
            ar(tr[0] + (pr[0] - tr[0]) * rr, tr[1] + (pr[1] - tr[1]) * rr, tr[2] + (pr[2] - tr[2]) * rr, .15)
          }
        }));
        const er = Math.floor(10 * kr);
        for (let Zr = 0; Zr < br; Zr++) {
          const [rr, Lr, pr] = tr[Zr];
          for (let tr = 0; tr < er && Br < EZ; tr++) ar(rr, Lr, pr, 2.5)
        }
        this.budget -= Br, this.particles ??= rr.createParticles(function(rr) {
          const [Lr, tr] = rr.colours;
          return {
            texture: "square_particle",
            Ky: 400,
            minLifeTime: rr.life[0] / HZ,
            maxLifeTime: rr.life[1] / HZ,
            minSize: rr.size[0],
            maxSize: rr.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Lr[0], Lr[1], Lr[2], 1],
              maxColor: [tr[0], tr[1], tr[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Lr[0], Lr[1], Lr[2], 0],
              maxColor: [tr[0], tr[1], tr[2], 0]
            }],
            blendMode: Fb.f.Add
          }
        }(this.style), {
          pos: Sr
        }), this.particles.emitPoints(Sr, qr, Br)
      }
    }
    const DZ = new Set(["Sky Spring"]);

    function TZ(rr, Lr, tr) {
      const pr = rr.split("|")[0];
      return "Air" !== Lr || tr || ! function(rr) {
        const Lr = rr.split("|")[0];
        return void 0 !== Ct[Lr] || DZ.has(Lr)
      }(pr) ? null : rr
    }
    class JZ {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(rr) {
        const Lr = rr - this.lastTapAt >= 300;
        return this.lastTapAt = rr, Lr
      }
    }
    class WZ {
      constructor() {
        this.presses = new JZ, this.predicted = null
      }
      tap(rr, Lr) {
        const tr = this.presses.isNewPress(Lr);
        return tr && (this.predicted = {
          station: rr,
          at: Lr
        }), tr
      }
      consumeServerOpen(rr, Lr) {
        const tr = this.predicted;
        return !(null === tr || tr.station !== rr || Lr - tr.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class PZ {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(rr, Lr) {
        return rr && (this.thrustAt = Lr), Lr - this.thrustAt < 200
      }
    }
    const oZ = [.1, .05, .1],
      OZ = {
        texture: "effect_5",
        Ky: Math.ceil(48),
        minLifeTime: .35,
        maxLifeTime: .8,
        minEmitPower: 1,
        maxEmitPower: 2,
        minSize: .2,
        maxSize: .45,
        emitRate: 0,
        gravity: [0, -2, 0],
        dir1: [-.15, -1, -.15],
        dir2: [.15, -1, .15],
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 217, 77, 1],
          maxColor: [255, 242, 128, 1]
        }, {
          timeFraction: 1,
          minColor: [120, 30, 0, 1],
          maxColor: [150, 45, 5, 1]
        }],
        blendMode: Fb.f.OneOne
      };
    class AZ {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new PZ, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Ve(rr, Lr) {
        for (const [tr, pr] of Lr.baf2JetFlames) rr.isLocalPlayer(tr) || (pr ? this.lit.add(tr) : this.lit.delete(tr))
      }
      onAfterRender(rr, Lr) {
        const tr = performance.now(),
          pr = this.hold.lit(this.selfThrusting(rr, Lr), tr);
        for (const [sr, Kr] of this.flames)(sr === Lr ? pr : this.lit.has(sr)) || this.setEmitting(Kr, !1), sr === Lr || rr.getPositionView(sr) ? !Kr.emitting && tr - Kr.offAt >= 1300 && (Kr.particles.stop(), this.flames.delete(sr)) : (Kr.particles.dispose(), this.flames.delete(sr), this.lit.delete(sr));
        pr && this.draw(rr, Lr, Lr);
        for (const sr of this.lit) this.draw(rr, Lr, sr)
      }
      dispose() {
        for (const rr of this.flames.values()) rr.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(rr, Lr) {
        var tr;
        const pr = rr.getLocalPlayerMovement();
        return !!pr && (null !== (sr = {
          option: null !== (tr = rr.getClientOption(Lr, "jumpHoldThrust")) && void 0 !== tr ? tr : null,
          jumping: pr.jumpHeld,
          onGround: pr.onGround,
          alive: rr.isAlive(Lr)
        }).option && sr.option.maxUpSpeed >= 0 && sr.jumping && !sr.onGround && sr.alive);
        var sr
      }
      draw(rr, Lr, tr) {
        var pr, sr;
        const Kr = this.pos;
        if (!rr.readDrawnPosition(tr, Kr)) return;
        const Cr = rr.readDrawnPosition(Lr, this.camera) ? this.camera : Kr;
        if (!((Kr[0] - Cr[0]) ** 2 + (Kr[1] - Cr[1]) ** 2 + (Kr[2] - Cr[2]) ** 2 < 1600) || !rr.particlesEnabled()) {
          const rr = this.flames.get(tr);
          return void(rr && this.setEmitting(rr, !1))
        }
        const br = null !== (pr = this.flames.get(tr)) && void 0 !== pr ? pr : this.create(rr, tr, Kr),
          kr = null !== (sr = rr.getDrawnHeading(tr)) && void 0 !== sr ? sr : 0,
          Sr = this.at;
        Sr[0] = Kr[0] - .35 * Math.sin(kr), Sr[1] = Kr[1] + 1.05, Sr[2] = Kr[2] - .35 * Math.cos(kr), br.particles.moveTo(Sr), this.setEmitting(br, !0)
      }
      setEmitting(rr, Lr) {
        rr.emitting !== Lr && (rr.emitting = Lr, Lr || (rr.offAt = performance.now()), rr.particles.setEmitRate(Lr ? 60 : 0))
      }
      create(rr, Lr, tr) {
        const pr = {
          particles: rr.createParticles(OZ, {
            pos: tr,
            half: oZ
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Lr, pr), pr
      }
    }

    function dZ(rr) {
      return "Reactor Frame" === sp("reactor", rr)
    }

    function IZ(rr) {
      return ot("reactor", rr) && !dZ(rr) && (rr.startsWith("Reactor Glass") || rr.startsWith("Reactor Port"))
    }
    const XZ = "baf2Goal";
    class MZ {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Ds.l.subscribe("setDirectionArrow", (rr => {
          let {
            id: Lr,
            position: tr
          } = rr;
          Lr === XZ && (this.goal = tr, this.checkedAt = -1 / 0)
        })), Ds.l.subscribe("clearDirectionArrow", (rr => {
          let {
            id: Lr
          } = rr;
          null !== Lr && Lr !== XZ || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const rr of this.subs) Ds.l.unsubscribe(rr)
      }
      sideOf(rr, Lr, tr, pr) {
        const sr = this.goal;
        if (!sr) return 0;
        tr - this.checkedAt > 1e3 && (this.checkedAt = tr, this.open = function(rr, Lr) {
          const [tr, pr, sr] = rr.map(Math.floor);
          if (!IZ(Lr(tr, pr, sr))) return null;
          for (const [Kr, Cr] of [
              [1, 0],
              [0, 1]
            ]) {
            const rr = Lr(tr + Kr, pr, sr + Cr),
              br = Lr(tr - Kr, pr, sr - Cr);
            if (dZ(br) && IZ(rr)) return [Kr, 0, Cr];
            if (dZ(rr) && IZ(br)) return [0 - Kr, 0, 0 - Cr]
          }
          return null
        }(sr, ((Lr, tr, pr) => rr.blockIdToBlockName(rr.getBlockId(Lr, tr, pr)))));
        const Kr = this.open;
        if (!Kr) return 0;
        const Cr = pr(sr);
        if (Math.abs(Cr.x - Lr.x) > .05 || Math.abs(Cr.y - Lr.y) > .05) return 0;
        const br = pr([sr[0] + Kr[0], sr[1], sr[2] + Kr[2]]).x - Cr.x;
        return Math.abs(br) < .3 ? 0 : br > 0 ? 1 : -1
      }
    }
    class hZ {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new MZ, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.oB = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.vx = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((rr => {
          for (const Lr of rr) Lr.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Lr.target, Lr.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.oB || this.clear()
        }, window.addEventListener("resize", this.vx)
      }
      onAfterRender(rr, Lr) {
        var tr;
        this.api = rr, this.project = null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.projectWorldPosToScreenPos) && void 0 !== tr ? tr : null, this.queued || this.oB || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.oB = !0;
        for (const rr of this.moved.keys()) rr.style.transform = "";
        this.moved.clear();
        for (const rr of this.sideLabels.keys()) rr.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.vx)
      }
      clear() {
        for (const Kr of this.moved.keys()) Kr.isConnected || this.moved.delete(Kr);
        for (const Kr of this.sideLabels.keys()) Kr.isConnected || this.sideLabels.delete(Kr);
        if (0 === this.arrows.length) return;
        const rr = performance.now(),
          Lr = rr - this.refreshedAt > 1e3;
        Lr && (this.refreshedAt = rr, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const tr = this.trackerBox(),
          pr = this.barsBox(),
          sr = this.toastBox(Lr);
        (tr || pr || sr) && Lr && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Kr = 0; Kr < this.arrows.length; Kr++) {
          const Lr = this.arrows[Kr];
          this.labelOffsets.set(Lr, this.runLabelAside(Lr, rr));
          const Cr = (tr ? this.shiftLeftOf(Lr, tr) : 0) || this.shiftOnScreen(Lr),
            br = Math.min(pr ? this.liftAbove(Lr, pr, Cr) : 0, sr ? this.liftAbove(Lr, sr, Cr) : 0),
            kr = this.moved.get(Lr);
          if (0 !== Cr || 0 !== br) {
            const rr = 0 === br ? `translateX(${Cr}px)` : `translate(${Cr}px, ${br}px)`;
            kr !== rr && (Lr.style.transform = rr, this.moved.set(Lr, rr))
          } else void 0 !== kr && (Lr.style.transform = "", this.moved.delete(Lr))
        }
      }
      trackerBox() {
        var rr, Lr;
        const tr = null !== (rr = this.tracker) && void 0 !== rr && rr.isConnected ? this.tracker : null !== (Lr = this.trackers[0]) && void 0 !== Lr ? Lr : null;
        if (tr !== this.tracker && this.watch(tr), this.boxStale && tr) {
          var pr, sr, Kr;
          this.boxStale = !1;
          const rr = tr.closest(".NoRoom") ? null : tr.getBoundingClientRect(),
            Lr = rr && rr.width > 0 ? null === (pr = this.hud) || void 0 === pr ? void 0 : pr.getBoundingClientRect() : void 0,
            Cr = rr && Lr ? Math.max(rr.top, Lr.top) : null !== (sr = null === rr || void 0 === rr ? void 0 : rr.top) && void 0 !== sr ? sr : 0,
            br = rr && Lr ? Math.min(rr.bottom, Lr.bottom) : null !== (Kr = null === rr || void 0 === rr ? void 0 : rr.bottom) && void 0 !== Kr ? Kr : 0;
          this.box = rr && rr.width > 0 && br > Cr ? {
            left: rr.left,
            top: Cr,
            right: rr.right,
            bottom: br
          } : null
        }
        return tr ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var rr;
          this.barsStale = !1;
          const Lr = null === (rr = this.statBars[0]) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
          this.bars = Lr && Lr.width > 0 && Lr.height > 0 ? {
            left: Lr.left,
            top: Lr.top,
            right: Lr.right,
            bottom: Lr.bottom
          } : null
        }
        return this.bars
      }
      toastBox(rr) {
        var Lr;
        const tr = null !== (Lr = this.toasts[0]) && void 0 !== Lr ? Lr : null;
        if (tr !== this.toastEl || rr && tr) {
          this.toastEl = tr;
          const rr = null === tr || void 0 === tr ? void 0 : tr.getBoundingClientRect();
          this.toast = rr && rr.width > 0 && rr.height > 0 ? {
            left: rr.left,
            top: rr.top,
            right: rr.right,
            bottom: rr.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(rr, Lr, tr) {
        var pr;
        const sr = this.anchorOf(rr);
        if (!sr) return 0;
        const Kr = sr.x + tr + (null !== (pr = this.labelOffsets.get(rr)) && void 0 !== pr ? pr : 0),
          {
            halfWidth: Cr,
            labelled: br
          } = this.extentOf(rr),
          kr = sr.y + this.em * (br ? 6.2 : 3);
        return kr < Lr.top - 6 || Kr + Cr < Lr.left - 6 || Kr - Cr > Lr.right + 6 ? 0 : Lr.top - 6 - kr
      }
      watch(rr) {
        var Lr, tr;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Lr = this.hud) || void 0 === Lr || Lr.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = rr, this.hud = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.closest(".Baf2QuestHud")) && void 0 !== tr ? tr : null, this.box = null, this.boxStale = !0, rr && this.sizes.observe(rr), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(rr, Lr) {
        var tr;
        const pr = this.anchorOf(rr);
        if (!pr) return 0;
        const {
          y: sr
        } = pr, Kr = pr.x + (null !== (tr = this.labelOffsets.get(rr)) && void 0 !== tr ? tr : 0), Cr = this.em, {
          halfWidth: br,
          labelled: kr
        } = this.extentOf(rr), Sr = sr - Cr, Rr = Kr + br;
        return sr + Cr * (kr ? 6.2 : 3) < Lr.top || Sr > Lr.bottom || Rr < Lr.left - 6 || Kr - br > Lr.right ? 0 : Math.max(Lr.left - 6 - Rr, 6 - (Kr - br))
      }
      shiftOnScreen(rr) {
        var Lr;
        const tr = this.anchorOf(rr);
        if (!tr) return 0;
        const {
          halfWidth: pr
        } = this.extentOf(rr), sr = tr.x + (null !== (Lr = this.labelOffsets.get(rr)) && void 0 !== Lr ? Lr : 0), Kr = sr + pr - (this.innerWidth - 6);
        return Kr > 0 ? -Kr : Math.max(0, 6 - (sr - pr))
      }
      runLabelAside(rr, Lr) {
        var tr;
        let pr = null;
        for (let Cr = 0; Cr < rr.children.length; Cr++) rr.children[Cr].classList.contains("DirectionArrowLabel") && (pr = rr.children[Cr]);
        if (!pr) return 0;
        const sr = rr.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(rr) : null,
          Kr = (sr && this.api ? this.side.sideOf(this.api, {
            x: sr.x / this.innerWidth * 100,
            y: sr.y / this.innerHeight * 100
          }, Lr, this.project) : 0) * this.halfWidthOf(pr);
        return Kr !== (null !== (tr = this.sideLabels.get(pr)) && void 0 !== tr ? tr : 0) && (pr.style.transform = 0 === Kr ? "" : `translateX(-50%) translateX(${Kr}px)`, 0 === Kr ? this.sideLabels.delete(pr) : this.sideLabels.set(pr, Kr)), Kr
      }
      extentOf(rr) {
        let Lr = this.em,
          tr = !1;
        for (let pr = 0; pr < rr.children.length; pr++) {
          const sr = rr.children[pr],
            Kr = sr.classList.contains("DirectionArrowLabel");
          tr ||= Kr, (Kr || sr.classList.contains("DirectionArrowDistance")) && (Lr = Math.max(Lr, this.halfWidthOf(sr)))
        }
        return {
          halfWidth: Lr,
          labelled: tr
        }
      }
      halfWidthOf(rr) {
        let Lr = this.halfWidths.get(rr);
        return void 0 === Lr && (Lr = rr.offsetWidth / 2, this.halfWidths.set(rr, Lr), this.sizes.observe(rr), this.labels.add(rr)), Lr
      }
      forgetGoneLabels() {
        for (const rr of this.labels) rr.isConnected || (this.sizes.unobserve(rr), this.halfWidths.delete(rr), this.labels.delete(rr))
      }
      anchorOf(rr) {
        const Lr = rr.style.translate,
          tr = this.anchors.get(rr);
        if (tr && tr.translate === Lr && tr.innerWidth === this.innerWidth && tr.innerHeight === this.innerHeight) return tr;
        const pr = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Lr);
        if (!pr) return null;
        const sr = {
          translate: Lr,
          x: parseFloat(pr[1]) / 100 * this.innerWidth,
          y: parseFloat(pr[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(rr, sr), sr
      }
    }
    const mZ = "Baf2ArrowText";

    function GZ(rr, Lr) {
      const tr = rr.rows.find((rr => rr.current));
      return nr(rr.tutorial) && null !== tr && void 0 !== tr && tr.item && Ms(tr) && Er(tr.item).includes(Lr) ? tr.item : null
    }
    const QZ = new class {
      constructor(rr) {
        this.select = rr, this.picks = new Map
      }
      open(rr, Lr, tr) {
        const pr = GZ(Lr, rr);
        null !== pr && this.iq(rr, pr, tr)
      }
      follow(rr, Lr) {
        if (br())
          for (const [tr, {
              item: pr,
              had: sr
            }] of this.picks) {
            const Kr = GZ(rr, tr);
            Kr !== pr && (null !== Kr && Lr(pr) > sr ? this.iq(tr, Kr, Lr) : this.picks.delete(tr))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      iq(rr, Lr, tr) {
        this.picks.set(rr, {
          item: Lr,
          had: tr(Lr)
        }), this.select(rr, Lr)
      }
    }(Ts.v);

    function VZ(rr) {
      return Lr => {
        let tr = 0;
        for (const pr of rr.getInventoryItems())(null === pr || void 0 === pr ? void 0 : pr.name) === Lr && (tr += null === pr.amount ? 1 : Math.max(pr.amount, 0));
        return tr
      }
    }

    function zZ(rr, Lr, tr, pr) {
      rr.getClientOption(Lr, "canCraft") && "inventory" !== ws.d.get("openInGameMenuName") && (QZ.open(tr, pr.get(), VZ(rr)), Ds.l.qN("toggleMenu", `inventory|${tr}`))
    }
    let UZ = null,
      rv = !1;

    function Lv(rr) {
      const Lr = (0, xK.e)();
      rr === UZ && Lr === rv || (UZ = rr, rv = Lr, (0, Ts.w)(function(rr, Lr) {
        const tr = new Map;
        for (let pr = rr + 1; pr <= sr.length; pr++) {
          const sr = AK(pr, rr, Lr);
          if (sr)
            for (const Lr of Zr(pr).unlocks) tr.set(Lr, {
              ...sr,
              stepsAway: pr - rr
            })
        }
        return tr
      }(rr, Lr)))
    }

    function tv() {
      return (0, Ts.B)(OK(Object.keys(Hr), TK)), () => {
        (0, Ts.B)([])
      }
    }

    function pv(rr, Lr, tr) {
      var pr, sr;
      const Kr = rr.getTargetedBlock();
      if (!Kr || ! function(rr, Lr, tr) {
          if ("Chest" !== Lr) return !1;
          const pr = rr.split("|")[0];
          if (!St(pr) || 0 === DL[pr].outputSlots.length) return !1;
          const sr = xe(rr);
          return tr[0] === sr[0] && tr[1] === sr[1] && tr[2] === sr[2]
        }(tr, null === (pr = rr.csr(Lr)) || void 0 === pr ? void 0 : pr.name, Kr.normal)) return !1;
      const [Cr, br, kr] = Kr.He, Sr = rr.getBlockId(Cr, br, kr);
      return 0 === Sr || !0 === (null === (sr = Fr.i[Sr]) || void 0 === sr ? void 0 : sr.canBePlacedOver)
    }
    var sv = tr(38565);
    const Kv = new Set(et.d);
    class Cv {
      constructor(rr) {
        this.toasts = rr, this.lastAt = -1 / 0
      }
      onAltAction(rr, Lr, tr) {
        const pr = rr.getTargetedBlock();
        if (!pr || function(rr) {
            const Lr = rr.split("|")[0];
            return St(Lr) || null !== lp(Lr) || fr(Lr) || et.d.includes(Lr)
          }(tr) && !Kv.has(tr.split("|")[0])) return;
        const sr = rr.csr(Lr);
        if (!sr || !Kv.has(sr.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Kr = sr.typeObj.id,
          [Cr, br, kr] = pr.He,
          Sr = rr.getBlockId(Cr, br, kr),
          Rr = Fr.i[Sr];
        (0 === Sr || null !== Rr && void 0 !== Rr && Rr.oq || null !== Rr && void 0 !== Rr && Rr.canBePlacedOver) && rr.isSolidToPlayerBlockId(Kr) && rr.canModifyBlockAt(Cr, br, kr) && rr.Mpr(Cr, br, kr, Kr) && !rr.Mpr(Cr, br, kr, Kr, Lr) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Dr.ze)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Dr.P.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class bv {
      constructor(rr) {
        this.show = rr, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(rr, Lr, tr) {
        var pr;
        if (!Lr) return this.started = null, void this.gatedThisHold.clear();
        if (!rr) return void(this.started = null);
        const sr = `${rr.x},${rr.y},${rr.z},${rr.QS}`;
        if (sr === this.started) return;
        this.started = sr;
        const Kr = Wp(rr.y) ? tZ(rr.block, rr.QS, rr.level) : null;
        if (null === Kr || this.gatedThisHold.has(sr)) return;
        this.gatedThisHold.add(sr);
        const Cr = rr.block.split("|")[0];
        tr - (null !== (pr = this.hintedAt.get(Cr)) && void 0 !== pr ? pr : -1 / 0) < 5e3 || (this.hintedAt.set(Cr, tr), this.show({
          baf2ToastText: pZ(Kr, rr.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var kv = tr(50);

    function Sv(rr, Lr) {
      const tr = [...rr.baf2CoreBankPaused];
      for (const [sr] of rr.baf2CoreBanked) tr.push(sr);
      for (const Cr of sr) {
        for (const {
            item: rr
          }
          of Cr.cost) tr.push(rr);
        for (const rr of Cr.newDeposits) tr.push(rr.block);
        for (const rr of Cr.unlocks) tr.push(rr, Yr(rr));
        Cr.reward && tr.push(Cr.reward);
        for (const {
            item: rr
          }
          of null !== (pr = null === (Kr = Cr.charge) || void 0 === Kr ? void 0 : Kr.items) && void 0 !== pr ? pr : []) {
          var pr, Kr;
          tr.push(rr)
        }
      }
      return {
        message: rr,
        itemNames: Lr([...new Set(tr)])
      }
    }
    const Rv = "baf2MultiblockGuide";
    const Nv = new Map;
    const yv = function(rr, Lr, tr, sr) {
      let {
        localPlayerId: Kr
      } = sr;
      const Cr = new yb,
        br = new Lq,
        Sr = new kq,
        Rr = new Cq(Sr),
        Nr = (rr, Lr) => {
          Lr ? Rr.observe(rr) : Rr.unobserve(rr)
        },
        yr = new Kq,
        qr = new Rq(Nr),
        Br = rr => qr.covers(rr),
        ar = new Yq;
      let er;
      const Zr = new TC((rr => {
          er.sendCommand(rr)
        })),
        vr = () => {
          Zr.send("baf2questbook")
        },
        wr = rr => function(rr, Lr, tr) {
          const pr = {};
          for (const sr of tr) {
            let tr = Nv.get(sr);
            void 0 === tr && (tr = rr.getItemStat(Lr, sr, "displayName"), Nv.set(sr, tr)), pr[sr] = tr
          }
          return pr
        }(er, Kr, rr),
        xr = new Os(vr),
        jr = new dq((() => ws.d.get("loadingOverlayVisible"))),
        gr = new gR(Zr, xr, jr),
        cr = new mq,
        lr = new Cv(jr),
        ur = new bv((rr => {
          jr.show(rr, rr.baf2ToastMs)
        })),
        Hr = new sB(Nr),
        Er = new Ye(Hr),
        Yr = new xC,
        ir = new Ue,
        nr = new zC,
        Jr = new NB({
          read: () => !1 !== kv.h.getItem(Rv),
          write: rr => {
            kv.h.setItem(Rv, rr)
          }
        }),
        Wr = new PB(Jr),
        Pr = new AB(Jr),
        or = new Sa(Jr, (rr => function(rr, Lr) {
          const tr = Gb(Lr.w, Lr.h, Lr.d),
            pr = new Uint8Array(tr);
          for (let sr = 0; sr < tr; sr++) {
            const tr = nB(rr, Ut(Lr, pp(Lr, sr)));
            pr[sr] = null === tr ? 0 : Xb(tr)
          }
          return pr
        }(er, rr)), ra(Zr)),
        Or = new Ra(Jr, ra(Zr)),
        Ar = new ba,
        Xr = (rr, Lr) => {
          let [tr, pr, sr] = rr;
          Ar.answered(Lr) || jr.show({
            baf2ToastText: [(0, Dr.ze)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: tr,
                h: pr,
                d: sr
              }
            }, Dr.P.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      or.onSizeNotTaken(Xr), Or.onSizeNotTaken(Xr);
      const Mr = new Ba,
        hr = new ma(Jr),
        Gr = new Qa,
        Qr = new be(Gr),
        Vr = new ve,
        Ur = new Fe,
        rL = new Ae(Ur),
        LL = new ze(Ur),
        tL = Ur.lookSource(),
        pL = new qZ({
          handles: rr => tL.handles(rr) || rr === Tr,
          line: (rr, Lr) => rr === Tr ? function(rr, Lr, tr) {
            var pr;
            const sr = Ir(null === (pr = Lr.at(tr)) || void 0 === pr ? void 0 : pr.item);
            return null === sr ? {
              key: `${RZ}lookFarmEmpty`
            } : {
              key: rr.blockIdToBlockName(rr.getBlockId(tr[0], tr[1], tr[2])).endsWith("|Running") ? `${RZ}lookFarmRunning` : `${RZ}lookFarmWaiting`,
              keys: {
                mob: dr(sr)
              }
            }
          }(er, Hr, Lr) : tL.line(rr, Lr),
          version: () => tL.version() + Hr.version()
        }, (rr => IB(Jr.all(), rr, (rr => nB(er, rr)))), (() => xr.get().tier)),
        sL = new ia,
        KL = new uZ,
        CL = new nZ,
        bL = nZ.blade(),
        kL = new AZ,
        SL = new zq,
        RL = new hZ,
        yL = new WZ,
        qL = new JZ;
      let BL = -1 / 0,
        aL = 0,
        eL = -1 / 0,
        ZL = -1 / 0;
      const vL = () => {
          Zr.send("baf2islandsclose"), ZL = Date.now()
        },
        wL = [];

      function xL(rr) {
        var Lr, tr, pr, sr, Kr, Cr, kr;
        "core" === (null === (Lr = br.get()) || void 0 === Lr ? void 0 : Lr.kind) && "core" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && Zr.send("baf2coreclose"), "power" === (null === (tr = br.get()) || void 0 === tr ? void 0 : tr.kind) && "power" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && Zr.send("baf2powerclose"), "water" === (null === (pr = br.get()) || void 0 === pr ? void 0 : pr.kind) && "water" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && Zr.send(zr.x), "terminal" === (null === (sr = br.get()) || void 0 === sr ? void 0 : sr.kind) && "terminal" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && Zr.send("baf2terminalclose"), "islands" === (null === (Kr = br.get()) || void 0 === Kr ? void 0 : Kr.kind) && "islands" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && vL();
        const Sr = Ur.getStatus();
        "collider" === (null === (Cr = br.get()) || void 0 === Cr ? void 0 : Cr.kind) && "collider" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && Sr && Zr.send(ik(Sr, "close"));
        const Rr = rr => "reactor" === rr || "battery" === rr;
        if (Rr(null === (kr = br.get()) || void 0 === kr ? void 0 : kr.kind) && !Rr(null === rr || void 0 === rr ? void 0 : rr.kind)) {
          var Nr, yr, qr;
          const rr = "reactor" === (null === (Nr = br.get()) || void 0 === Nr ? void 0 : Nr.kind) ? null === (yr = or.get()) || void 0 === yr ? void 0 : yr.status.baf2RxAt : null === (qr = Or.get()) || void 0 === qr ? void 0 : qr.status.baf2BatAt;
          rr && Zr.send(NL(rr, "close"))
        }
        "quests" === (null === rr || void 0 === rr ? void 0 : rr.kind) && vr(), br.set(rr), null === rr && cr.release()
      }

      function jL() {
        (0, vs.i)(), xL(null)
      }
      let gL = new Set,
        cL = !1;
      const lL = {
        onCreate: rr => {
          er = rr, er.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Lr of HL) {
            const rr = DL[Lr].inputSlots ? Hb(Cr) : lb(Lr, Cr, Yr, Zr);
            wL.push((0, es.g)(Lr, rr))
          }
          wL.push((0, vs.P)((0, pr.createElement)(pr.Fragment, null, (0, pr.createElement)(qq, {
            controller: qr
          }), (0, pr.createElement)(bB, {
            store: Hr
          }), (0, pr.createElement)(aZ, {
            store: pL
          }), (0, pr.createElement)(Oq, {
            store: xr
          }), (0, pr.createElement)(Mq, {
            store: jr
          }), (0, pr.createElement)(Qq, {
            store: cr
          }), (0, pr.createElement)(rB, {
            store: SL
          }), (0, pr.createElement)(qa, {
            store: Mr
          }), (0, pr.createElement)(Va, {
            store: Gr
          })), {
            content: (0, pr.createElement)(tq, {
              commands: Zr,
              store: br,
              power: Yr,
              water: nr,
              reactor: or,
              battery: Or,
              collider: Ur,
              terminal: ir,
              quests: xr,
              tutorial: gr,
              close: vs.l,
              leave: () => {
                cr.dropHeld(), (0, vs.i)()
              },
              askIslands: () => {
                ZL = -1 / 0, BL = Date.now(), aL = Zr.send(mr)
              },
              openSocial: () => {
                (0, vs.i)(), ws.d.set({
                  openEverythingMenuName: Nt.o.SOCIAL
                })
              },
              showCore: rr => {
                xL({
                  kind: "core",
                  core: rr
                }), Zr.send("baf2corereopen")
              }
            }),
            onClose: () => {
              xL(null)
            }
          })), wL.push((0, Zs.w)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              xL({
                kind: "quests"
              }), (0, vs.C)()
            }
          })), wL.push(function(rr, Lr) {
            let tr = null,
              pr = () => {};
            const sr = Lr => {
              var sr;
              let {
                tutorial: Kr,
                tutorialKnown: Cr
              } = Lr;
              (null === (sr = tr) || void 0 === sr ? void 0 : sr.tutorial) === Kr && tr.tutorialKnown === Cr || (tr = {
                tutorial: Kr,
                tutorialKnown: Cr
              }, pr = (0, Zs.w)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: xR[Kr],
                icon: {
                  kind: "icon",
                  name: wR[Kr]
                },
                iconOnly: !0,
                disabled: !Cr,
                className: "Baf2TutorialButton",
                onClick: () => {
                  rr.next()
                }
              }))
            };
            sr(Lr.get());
            const Kr = Ds.l.subscribe(Ws, sr);
            return () => {
              Ds.l.unsubscribe(Kr), pr()
            }
          }(gr, xr)), cL = !1, wL.push((0, xK.k)((() => {
            null !== UZ && Lv(UZ)
          }))), wL.push(tv()), wL.push(function() {
            const rr = Ds.l.subscribe(Ws, rK),
              Lr = () => {
                if (Us) {
                  const rr = Us;
                  Us = null, (0, Ts.y)(rr)
                }
              },
              tr = Ds.l.subscribe("toggleMenu", (rr => {
                "inventory" === (null === rr || void 0 === rr ? void 0 : rr.split("|")[0]) && Lr()
              })),
              pr = Ds.l.subscribe("appManagerUpdated|openInGameMenuName", (rr => {
                "inventory" === rr && Lr()
              }));
            return () => {
              Ds.l.unsubscribe(rr), Ds.l.unsubscribe(tr), Ds.l.unsubscribe(pr)
            }
          }()), wL.push(function(rr) {
            const Lr = VZ(rr),
              tr = Ds.l.subscribe(Ws, (rr => {
                QZ.follow(rr, Lr)
              }));
            return () => {
              Ds.l.unsubscribe(tr), QZ.clear()
            }
          }(er)), wL.push(function() {
            const rr = document.documentElement,
              Lr = (0, iq.c)(".InvenBodyRight", [], (() => {
                const Lr = document.querySelector(".InvenBodyRight");
                Lr && rr.style.setProperty("--baf2-backpack-width", `${Lr.offsetWidth}px`)
              }));
            return () => {
              Lr(), rr.style.removeProperty("--baf2-backpack-width")
            }
          }()), wL.push(function() {
            const rr = document.documentElement;
            return rr.classList.add(mZ), () => {
              rr.classList.remove(mZ)
            }
          }()), wL.push((() => {
            Rr.dispose(), Sr.dispose()
          })), ar.start(er), wL.push((() => {
            ar.dispose(), kL.dispose(), Er.dispose()
          }))
        },
        onClose: () => {
          (0, Ts.y)([]), Us = null, zs = new Set, UZ = null, (0, Ts.w)(new Map), Nv.clear();
          for (const rr of wL) rr();
          xr.dispose(), pL.dispose(), jr.dispose(), cr.dispose(), sL.dispose(), KL.dispose(er), Wr.dispose(er), Pr.dispose(er), hr.dispose(er), Qr.dispose(er), Gr.dispose(), Vr.dispose(), Jr.dispose(), or.dispose(), Or.dispose(), Mr.dispose(), CL.dispose(), bL.dispose(), SL.dispose(), rL.dispose(er), LL.dispose(er), Ur.dispose(), RL.dispose(), Zr.clear()
        },
        onAfterRender: (rr, Lr) => {
          var tr, pr, sr;
          try {
            ar.onAfterRender(Lr)
          } catch (Sr) {
            console.error("Error drawing BAF2 belt items", Sr)
          }
          try {
            kL.onAfterRender(er, Kr)
          } catch (Sr) {
            console.error("Error drawing BAF2 jet flames", Sr)
          }
          cL || (cL = !0, Zr.send("baf2clientready"));
          const Cr = er.getPositionView(Kr);
          qr.onAfterRender(Lr, Cr, yr), Hr.onAfterRender(Lr, Cr, yr, Br), Rr.run(yr), sL.onAfterRender(er, Cr), KL.onAfterRender(er, Cr), Er.onAfterRender(er, Cr), Wr.onAfterRender(er, Cr), Pr.onAfterRender(er, Kr, Cr), hr.onAfterRender(er, Kr, Cr), Qr.onAfterRender(er, Kr), Vr.onAfterRender(er, Cr), xr.onPlayerY(Cr[1]), rL.onAfterRender(er), LL.onAfterRender(er, Kr, Cr);
          const kr = er.getTargetedBlock();
          pL.onAfterRender(er, Kr, null !== (tr = null === kr || void 0 === kr ? void 0 : kr.Grr) && void 0 !== tr ? tr : 0, null !== (pr = null === kr || void 0 === kr ? void 0 : kr.position) && void 0 !== pr ? pr : null), RL.onAfterRender(er, Lr), ur.onMining(function(rr, Lr) {
            var tr, pr;
            const sr = rr.getMiningBlock();
            if (!sr) return null;
            const Kr = (0, Fr.f)(rr.getBlockId(sr[0], sr[1], sr[2])),
              Cr = null !== (tr = null === (pr = rr.csr(Lr)) || void 0 === pr ? void 0 : pr.name) && void 0 !== tr ? tr : null,
              br = rr.getItemStat(Lr, Kr.split("|")[0], "harvestLevel");
            return {
              block: Kr,
              x: sr[0],
              y: sr[1],
              z: sr[2],
              QS: Cr,
              level: br
            }
          }(er, Kr), er.isMining(), performance.now()), "dropMap" === (null === (sr = br.get()) || void 0 === sr ? void 0 : sr.kind) && Wp(Cr[1]) && jL()
        },
        onPlayerChangeBlock: (rr, Lr, tr, pr, sr, Cr) => {
          rr === Kr && function(rr, Lr, tr, pr, sr, Kr, Cr) {
            const br = TZ(Kr, Cr, rr.isPlayerCrouching(Lr));
            if (null === br) return;
            if (rr.rZ(tr, pr, sr, br), !rr.getClientOption(Lr, "canPickUpItems")) return;
            const kr = Ct[br.split("|")[0]];
            var Sr, Rr, Nr;
            void 0 !== kr && (Sr = rr.getInventoryItems(), Rr = kr, Nr = yB.i.maxItemStackSize, rr.getInventoryFreeSlotCount(Lr) > 0 || Sr.some((rr => null !== rr && rr.name === Rr && null !== rr.amount && rr.amount < Nr))) && rr.playSound(Lr, (0, sv.e)("pickUp"), .5, 1)
          }(er, rr, Lr, tr, pr, sr, Cr)
        },
        onPlayerAltAction: (rr, Lr, tr, pr, sr) => {
          var Cr, br;
          if (!er.getClientOption(Kr, "canPickUpItems")) return;
          const kr = null !== (Cr = null === (br = er.csr(Kr)) || void 0 === br ? void 0 : br.name) && void 0 !== Cr ? Cr : null,
            Sr = function(rr, Lr) {
              const tr = rr.split("|")[0];
              return fr(tr) && Lr !== bs && "Sky Pack" !== Lr ? tr : null
            }(sr, kr);
          if (null !== Sr) return void(yL.tap(Sr, performance.now()) && zZ(er, Kr, Sr, xr));
          if (!Ap(kr)) return;
          const Rr = qL.isNewPress(performance.now()),
            Nr = function(rr, Lr, tr) {
              return !Ap(Lr) || tr ? null : Vp(rr)
            }(sr, kr, er.isPlayerCrouching(Kr));
          null !== Nr && Rr && er.rZ(Lr, tr, pr, Nr)
        },
        onPlayerAttemptAltAction: (rr, Lr, tr, pr, sr) => {
          if (function(rr, Lr, tr, pr, sr) {
              "Workbench" === pr.split("|")[0] && rr.getClientOption(tr, "canCraft") && (QZ.open("Workbench", sr.get(), VZ(rr)), Lr.send("baf2station Workbench"))
            }(er, Zr, Kr, sr, xr), pv(er, Kr, sr)) return "preventAction";
          lr.onAltAction(er, Kr, sr)
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          if ("baf2MachineStatus" === rr) {
            var tr, pr, sr, Sr, Rr, Nr, yr, Br, vr, gr, lr, fr, ur, Er, Fr, Dr;
            const rr = Lr,
              Kr = rr.baf2MachineTaught;
            Cr.set(rr.baf2MachinePos, {
              status: rr.baf2MachineStatus,
              power: null !== (tr = rr.baf2MachinePower) && void 0 !== tr ? tr : null,
              opLeftMs: null !== (pr = rr.baf2MachineOpLeftMs) && void 0 !== pr ? pr : null,
              dug: rr.baf2MachineYield ? {
                item: rr.baf2MachineYield,
                name: wr([rr.baf2MachineYield])[rr.baf2MachineYield]
              } : null,
              powerCap: null !== (sr = rr.baf2MachinePowerCap) && void 0 !== sr ? sr : null,
              powerRates: null !== (Sr = rr.baf2MachinePowerRates) && void 0 !== Sr ? Sr : null,
              coupled: !0 === rr.baf2MachineCoupled,
              couplerLevel: null !== (Rr = rr.baf2MachineCoupler) && void 0 !== Rr ? Rr : 1,
              taught: Kr,
              taughtName: Kr ? wr([Kr])[Kr] : null,
              tier: null !== (Nr = rr.baf2MachineTier) && void 0 !== Nr ? Nr : null,
              input: null !== (yr = rr.baf2MachineInput) && void 0 !== yr ? yr : null,
              inertCoupler: null !== (Br = rr.baf2MachineInertCoupler) && void 0 !== Br ? Br : null,
              inputShort: null !== (vr = rr.baf2MachineInputShort) && void 0 !== vr ? vr : null,
              field: null !== (gr = rr.baf2MachineField) && void 0 !== gr ? gr : null,
              noSeeds: !0 === rr.baf2MachineNoSeeds,
              fuelFed: !0 === rr.baf2MachineFuelFed,
              fuelFeeds: !0 === rr.baf2MachineFuelFeeds,
              coreFull: !0 === rr.baf2MachineCoreFull,
              waterUnpowered: !0 === rr.baf2MachineWaterUnpowered,
              powerShort: !0 === rr.baf2MachinePowerShort,
              powerWait: !0 === rr.baf2MachinePowerWait,
              reactorPowered: !0 === rr.baf2MachineReactorPowered,
              fuelLeftMs: null !== (lr = rr.baf2MachineFuelLeftMs) && void 0 !== lr ? lr : null,
              burning: null !== (fr = rr.baf2MachineBurning) && void 0 !== fr ? fr : null,
              fuelKeep: null !== (ur = rr.baf2MachineFuelKeep) && void 0 !== ur ? ur : null,
              water: null !== (Er = rr.baf2MachineWater) && void 0 !== Er ? Er : null,
              farm: null !== (Fr = rr.baf2MachineFarm) && void 0 !== Fr ? Fr : null,
              cryo: null !== (Dr = rr.baf2MachineCryo) && void 0 !== Dr ? Dr : null
            })
          } else if ("baf2StationOpen" === rr) {
            const rr = Lr.baf2Station;
            yL.consumeServerOpen(rr, performance.now()) || zZ(er, Kr, rr, xr)
          } else if ("baf2Power" === rr) {
            const rr = Lr;
            Yr.set(rr), rr.baf2PowerOpen && (xL({
              kind: "power"
            }), (0, vs.C)())
          } else if (rr === zr.C) {
            const rr = Lr;
            nr.set(rr), rr.baf2WaterOpen && (xL({
              kind: "water"
            }), (0, vs.C)())
          } else if ("baf2RxPlans" === rr) {
            var Tr, Wr, Pr;
            const rr = Lr;
            Jr.Ve(rr);
            const tr = new Set(rr.baf2RxPlanList.map((rr => {
              let [Lr, tr, pr] = rr;
              return `${Lr},${tr},${pr}`
            })));
            Mr.retain(tr);
            const pr = null === (Tr = br.get()) || void 0 === Tr ? void 0 : Tr.kind,
              sr = "reactor" === pr ? null === (Wr = or.get()) || void 0 === Wr ? void 0 : Wr.status.baf2RxAt : "battery" === pr ? null === (Pr = Or.get()) || void 0 === Pr ? void 0 : Pr.status.baf2BatAt : void 0;
            sr && gL.has(sr.join(",")) && !tr.has(sr.join(",")) && jL(), gL = tr
          } else if ("baf2RxStatus" === rr) {
            const rr = Lr;
            or.set(rr), rr.baf2RxOpen && (xL({
              kind: "reactor"
            }), (0, vs.C)())
          } else if ("baf2BatStatus" === rr) {
            const rr = Lr;
            Or.set(rr), rr.baf2BatOpen && (xL({
              kind: "battery"
            }), (0, vs.C)())
          } else if ("baf2RxAlarm" === rr) Mr.Ve(Lr);
          else if ("baf2Bomb" === rr) Gr.Ve(Lr, er.getPositionView(Kr));
          else if ("baf2Fallout" === rr) Vr.Ve(Lr);
          else if ("baf2ColBeams" === rr) Ur.onBeams(Lr);
          else if ("baf2ColStatus" === rr) {
            const rr = Lr;
            var dr, Ir;
            if (Ur.onStatus(rr), rr.baf2ColOpen) Ur.onOpen(null !== (dr = null === (Ir = er.csr(Kr)) || void 0 === Ir ? void 0 : Ir.name) && void 0 !== dr ? dr : null), xL({
              kind: "collider"
            }), (0, vs.C)()
          } else if ("baf2Terminal" === rr) {
            const rr = Lr;
            var Xr;
            if (ir.apply(rr)) rr.baf2TermReset && (xL({
              kind: "terminal"
            }), (0, vs.C)());
            else "terminal" === (null === (Xr = br.get()) || void 0 === Xr ? void 0 : Xr.kind) && (br.set(null), (0, vs.i)())
          } else if ("baf2Core" === rr) {
            var hr;
            const rr = Lr;
            if (kr(!0 === rr.baf2CoreNuclear), function(rr, Lr) {
                return "core" === (null === rr || void 0 === rr ? void 0 : rr.kind) && Lr.baf2CoreTier > rr.core.message.baf2CoreTier
              }(br.get(), rr)) return void(0, vs.i)();
            if (rr.baf2CoreRefresh && "core" !== (null === (hr = br.get()) || void 0 === hr ? void 0 : hr.kind)) return;
            xL({
              kind: "core",
              core: Sv(rr, wr)
            }), rr.baf2CoreRefresh || (0, vs.C)()
          } else if ("baf2WrenchUndo" === rr) {
            const {
              baf2WrenchPos: rr,
              baf2WrenchBlock: tr
            } = Lr;
            er.rZ(rr[0], rr[1], rr[2], tr)
          } else if ("baf2Toast" === rr) {
            const rr = Lr;
            Ar.heard(performance.now(), rr.baf2ToastMs), jr.show(rr)
          } else if ("baf2Area" === rr) cr.arrive(Lr, null !== br.get());
          else if ("baf2Quest" === rr) {
            const rr = Lr;
            kr(!0 === rr.baf2QuestNuclear), xr.set(rr, function(rr, Lr) {
              var tr, pr, sr, Kr, Cr;
              const br = [];
              for (const [, , Rr, , , , , , Nr, yr] of rr.baf2QuestSteps) null !== Rr && br.push(Rr), br.push(...null !== Nr && void 0 !== Nr ? Nr : [], ...null !== yr && void 0 !== yr ? yr : []);
              rr.baf2QuestReward && br.push(rr.baf2QuestReward);
              const kr = null === (tr = rr.baf2QuestSide) || void 0 === tr ? void 0 : tr[2][2];
              kr && br.push(kr), br.push(...null !== (pr = null === (sr = rr.baf2QuestSide) || void 0 === sr ? void 0 : sr[2][8]) && void 0 !== pr ? pr : [], ...null !== (Kr = null === (Cr = rr.baf2QuestSide) || void 0 === Cr ? void 0 : Cr[2][9]) && void 0 !== Kr ? Kr : []);
              for (const [Rr] of null !== (Sr = rr.baf2QuestAlso) && void 0 !== Sr ? Sr : []) {
                var Sr;
                br.push(Rr)
              }
              return Lr(br)
            }(rr, wr)), Lv(rr.baf2QuestTier)
          } else if ("baf2Route" === rr) ! function(rr, Lr) {
            let {
              baf2RouteCells: tr,
              baf2RouteInto: pr
            } = Lr;
            0 !== tr.length && pr ? rr.setRouteChevrons({
              cells: tr.map(((rr, Lr) => {
                const [sr, , Kr] = function(rr, Lr, tr) {
                  const pr = tr + 1 < rr.length ? rr[tr + 1] : Lr;
                  return [pr[0] - rr[tr][0], 0, pr[2] - rr[tr][2]]
                }(tr, pr, Lr);
                return {
                  pos: rr,
                  way: [sr, Kr]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : rr.setRouteChevrons(null)
          }(er, Lr);
          else if ("baf2QuestBook" === rr) xr.setBook(Lr);
          else if ("baf2Stalls" === rr) qr.set(Lr.baf2StallCells);
          else if (rr === et.o) ar.onMoves(Lr);
          else if (rr === et.j) ar.onLines(Lr);
          else if ("baf2Labels" === rr) Hr.Ve(Lr);
          else if ("baf2DropMap" === rr) xL({
            kind: "dropMap",
            dropMap: Lr
          }), (0, vs.C)();
          else if ("baf2Islands" === rr) {
            var Qr, rL;
            const rr = Lr;
            if (Zr.syncIslandEdits(rr.baf2IslandsAnswered), !rr.baf2IslandsOpen && "islands" !== (null === (Qr = br.get()) || void 0 === Qr ? void 0 : Qr.kind)) return;
            if (rr.baf2IslandsOpen) {
              var LL, tL;
              const Lr = ws.d.get("openEverythingMenuName"),
                tr = Zr.sent() >= aL,
                pr = "other" !== (qL = {
                  askedAtMs: BL,
                  askSent: tr,
                  reaskedAtMs: eL,
                  nowMs: Date.now(),
                  panel: null !== (LL = null === (tL = br.get()) || void 0 === tL ? void 0 : tL.kind) && void 0 !== LL ? LL : null,
                  inGameMenu: ws.d.get("openInGameMenuName"),
                  everythingMenu: null === Lr ? null : Lr === Nt.o.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== rr.baf2IslandsFocusInvite
                }).everythingMenu && (!!qL.focusInvite || "islands" === qL.panel && "clientGame" === qL.inGameMenu || !(qL.nowMs - qL.reaskedAtMs < ES) && (qL.askSent && qL.nowMs - qL.askedAtMs < ES ? "core" === qL.panel && "clientGame" === qL.inGameMenu && null === qL.everythingMenu : "shop" === qL.everythingMenu || null === qL.inGameMenu));
              if (tr && (BL = -1 / 0), eL = -1 / 0, !pr) return void vL()
            }
            const tr = (sL = rr.baf2IslandsOpen, KL = "islands" === (null === (rL = br.get()) || void 0 === rL ? void 0 : rL.kind), RL = ZL, NL = Date.now(), sL && !KL && NL - RL < ES);
            xL({
              kind: "islands",
              islands: rr,
              arrivedAtMs: Date.now(),
              backToCore: YS(br.get())
            }), tr && (ZL = -1 / 0, eL = Date.now(), Zr.send(mr)), rr.baf2IslandsOpen && ("clientGame" !== ws.d.get("openInGameMenuName") && (0, xs.h)(), (0, vs.C)())
          } else if ("baf2CoopTransfer" === rr) {
            var pL;
            const rr = Lr;
            rr.baf2TransferOn ? (xL({
              kind: "transfer",
              transfer: rr,
              arrivedAtMs: Date.now()
            }), (0, vs.C)()) : "transfer" === (null === (pL = br.get()) || void 0 === pL ? void 0 : pL.kind) && (0, vs.i)()
          } else "baf2IslandLeft" === rr ? (cr.dropHeld(), null !== br.get() && jL(), "inventory" === ws.d.get("openInGameMenuName") && (0, xs.h)()) : "baf2Arc" === rr ? CL.Ve(er, Lr) : "baf2Blade" === rr ? bL.onBlade(er, Lr) : "baf2JetFlame" === rr ? kL.Ve(er, Lr) : "baf2GearPower" === rr && SL.Ve(Lr);
          var sL, KL, RL, NL, qL
        }
      };
      return lL
    }
  },
  40755: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr,
      g: () => br
    });
    var pr = tr(388),
      sr = tr(35955),
      Kr = tr(4846);

    function Cr(rr) {
      const Lr = (0, Kr.c)(rr);
      return (0, pr.mc)(rr, void 0 === Lr ? void 0 : (0, sr.displayNameOf)(Lr))
    }

    function br(rr, Lr) {
      return rr(Cr(Lr))
    }
  },
  40794: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      const pr = new Set,
        sr = new ResizeObserver(tr),
        Kr = () => {
          const Lr = new Set(document.querySelectorAll(rr));
          let Kr = !1;
          for (const rr of pr) Lr.has(rr) || (sr.unobserve(rr), pr.delete(rr), Kr = !0);
          for (const rr of Lr) pr.has(rr) || (sr.observe(rr), Cr.observe(rr, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), pr.add(rr));
          Kr && tr()
        },
        Cr = new MutationObserver((Lr => {
          Lr.some((rr => "attributes" === rr.type)) && tr(), Lr.some((Lr => function(rr, Lr, tr) {
            if ("childList" !== rr.type) return !1;
            for (const pr of rr.addedNodes)
              if (pr instanceof Element && (pr.matches(Lr) || pr.querySelector(Lr))) return !0;
            for (const pr of rr.removedNodes)
              if (pr instanceof Element)
                for (const rr of tr)
                  if (pr.contains(rr)) return !0;
            return !1
          }(Lr, rr, pr))) && Kr()
        }));
      Cr.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const br of Lr) sr.observe(br);
      return window.addEventListener("resize", tr), Kr(), tr(), () => {
        sr.disconnect(), Cr.disconnect(), window.removeEventListener("resize", tr)
      }
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  40773: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(40768);
    const sr = 5,
      Kr = [0, 0, 0],
      Cr = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function br(rr, Lr, tr, br, kr, Sr) {
      let [Rr, Nr, yr] = br;
      const qr = (Rr + .5 - tr[0]) ** 2 + (Nr - tr[1]) ** 2 + (yr + .5 - tr[2]) ** 2;
      let Br = null;
      qr <= Sr ** 2 && (Kr[0] = Rr + .5, Kr[1] = Nr + kr, Kr[2] = yr + .5, Br = Lr.projectWorldPosToViewport(Kr));
      const ar = null !== Br && Br.x > -sr && Br.x < 100 + sr && Br.y > -sr && Br.y < 100 + sr;
      return (0, pr.c)(rr, !ar), ar ? (Cr.x = Br.x, Cr.y = Br.y, Cr.distSq = qr, Cr) : null
    }
  },
  40764: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr,
      g: () => br,
      k: () => Cr
    });
    var pr = tr(855);
    const sr = "(max-height: 420px), (max-width: 650px)";

    function Kr() {
      return (0, pr.c)(sr)
    }

    function Cr(rr) {
      return (0, pr.j)(sr, rr)
    }

    function br() {
      return (0, pr.f)(sr)
    }
  },
  40768: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      c: () => Kr
    });
    const pr = new WeakMap;

    function sr(rr) {
      let Lr = pr.get(rr);
      return Lr || (Lr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, pr.set(rr, Lr)), Lr
    }

    function Kr(rr, Lr) {
      const tr = sr(rr);
      tr.hidden !== Lr && (tr.hidden = Lr, rr.hidden = Lr)
    }

    function Cr(rr, Lr, tr) {
      const pr = sr(rr);
      pr.x === Lr && pr.y === tr || (pr.x = Lr, pr.y = tr, rr.style.translate = `${Lr}vw ${tr}vh`)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);