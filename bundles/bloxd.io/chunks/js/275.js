export const id = 275;
export const ids = [275];
export const modules = {
  40004: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(40009);
    const sJ = [0, 0, 0];
    class nJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ;
        this.pool = JJ, this.origin = ZJ, this.count = 0, this.free = []
      }
      take() {
        var JJ;
        const ZJ = null !== (JJ = this.free.pop()) && void 0 !== JJ ? JJ : this.count++;
        return ZJ >= this.pool.tS && this.pool.grow(Math.max(2 * this.pool.tS, ZJ + 1)), this.hide(ZJ), ZJ
      }
      release(JJ) {
        this.hide(JJ), this.free.push(JJ)
      }
      write(JJ, ZJ, cJ, sJ) {
        const {
          records: nJ
        } = this.pool, {
          origin: WJ
        } = this, PJ = JJ * eJ.b;
        nJ[PJ] = ZJ - WJ[0], nJ[PJ + 1] = cJ - WJ[1], nJ[PJ + 2] = sJ - WJ[2], nJ[PJ + eJ.c] = 0, this.pool.markDirty(JJ)
      }
      hide(JJ) {
        this.pool.records[JJ * eJ.b + eJ.c] = 1, this.pool.markDirty(JJ)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class WJ {
      constructor(JJ, ZJ, cJ) {
        this.api = JJ, this.model = ZJ, this.initialCapacity = cJ, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(JJ) {
        let ZJ = this.kinds.get(JJ);
        if (void 0 === ZJ) {
          const cJ = this.api.createInstancePool({
            ...this.model,
            item: JJ
          }, this.initialCapacity);
          null === cJ || void 0 === cJ || cJ.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ZJ = cJ && new nJ(cJ, this.origin), this.kinds.set(JJ, ZJ)
        }
        return ZJ
      }
      follow(JJ) {
        const {
          origin: ZJ
        } = this;
        if (Math.abs(JJ[0] - ZJ[0]) <= 512 && Math.abs(JJ[1] - ZJ[1]) <= 512 && Math.abs(JJ[2] - ZJ[2]) <= 512) return !1;
        ZJ[0] = Math.floor(JJ[0]), ZJ[1] = Math.floor(JJ[1]), ZJ[2] = Math.floor(JJ[2]);
        for (const cJ of this.kinds.values()) null === cJ || void 0 === cJ || cJ.pool.setOrigin(ZJ[0], ZJ[1], ZJ[2]);
        return !0
      }
      commit() {
        for (const JJ of this.kinds.values()) null === JJ || void 0 === JJ || JJ.commit()
      }
      dispose() {
        for (const JJ of this.kinds.values()) null === JJ || void 0 === JJ || JJ.dispose();
        this.kinds.clear()
      }
    }
  },
  40025: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      e: () => PJ,
      f: () => xJ
    });
    const eJ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sJ = [0, 1, 2, 0, 2, 3],
      nJ = [4, 5];

    function WJ(JJ, ZJ, cJ, eJ, sJ) {
      for (let WJ = 0; WJ < 6; WJ++) nJ.includes(WJ) === sJ && FJ(JJ, ZJ, cJ, eJ, WJ)
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      for (let sJ = 0; sJ < 6; sJ++) FJ(JJ, ZJ, cJ, eJ, sJ)
    }

    function xJ(JJ, ZJ, cJ, nJ, WJ) {
      for (let PJ = 0; PJ < 6; PJ++)
        for (const xJ of [0, 1]) {
          const [FJ, iJ, hJ] = [xJ + 2, xJ + 1, (xJ + 3) % 4], SJ = JJ.length / 3;
          for (const [ZJ, sJ] of [
              [xJ, iJ],
              [FJ, iJ],
              [FJ, hJ],
              [xJ, hJ]
            ])
            for (let xJ = 0; xJ < 3; xJ++) {
              const FJ = eJ[3 * (4 * PJ + ZJ) + xJ],
                iJ = eJ[3 * (4 * PJ + sJ) + xJ];
              JJ.push((FJ + (iJ - FJ) * WJ) * nJ / 2 + cJ[xJ])
            }
          for (const JJ of sJ) ZJ.push(SJ + JJ)
        }
    }

    function FJ(JJ, ZJ, cJ, nJ, WJ) {
      let [PJ, xJ, FJ] = cJ, [iJ, hJ, SJ] = nJ;
      const RJ = JJ.length / 3;
      for (let sJ = 4 * WJ; sJ < 4 * WJ + 4; sJ++) JJ.push(eJ[3 * sJ] * iJ / 2 + PJ, eJ[3 * sJ + 1] * hJ / 2 + xJ, eJ[3 * sJ + 2] * SJ / 2 + FJ);
      for (const eJ of sJ) ZJ.push(RJ + eJ)
    }
  },
  39979: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => Cq
    });
    var eJ = cJ(45);
    const sJ = [{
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
      nJ = 10;
    let WJ = !0;

    function PJ() {
      return WJ
    }

    function xJ(JJ) {
      WJ = JJ
    }
    const FJ = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function iJ() {
      return WJ ? sJ.length : nJ
    }

    function hJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = sJ[JJ - 1]) || void 0 === cJ ? void 0 : cJ.reactorTier) && void 0 !== ZJ ? ZJ : 0
    }

    function SJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hJ(JJ) > 0;
      return cJ && !WJ ? "hidden" : JJ <= ZJ ? "open" : cJ ? ZJ < 5 ? "hidden" : ZJ < nJ ? "teaser" : "locked" : "locked"
    }

    function RJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: eJ,
        n: sJ
      } = gJ(JJ);
      return {
        key: ZJ[eJ],
        params: {
          [eJ]: cJ ? String(sJ) : sJ
        }
      }
    }
    const CJ = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function tJ(JJ, ZJ) {
      return hJ(JJ) > 0 && ZJ < nJ
    }

    function gJ(JJ) {
      const ZJ = hJ(JJ);
      if (ZJ > 0) return {
        kind: "atomic",
        n: ZJ,
        short: `A${ZJ}`
      };
      const cJ = function(JJ) {
        return JJ >= 6 && JJ <= 10 ? JJ - 6 + 1 : 0
      }(JJ);
      return cJ > 0 ? {
        kind: "stage",
        n: cJ,
        short: `S${cJ}`
      } : {
        kind: "tier",
        n: JJ,
        short: String(JJ)
      }
    }

    function pJ(JJ) {
      return sJ[Math.max(1, Math.min(JJ, sJ.length)) - 1]
    }

    function qJ(JJ, ZJ) {
      return JJ < ZJ ? function(JJ) {
        var ZJ;
        return null !== (ZJ = sJ[JJ]) && void 0 !== ZJ ? ZJ : null
      }(JJ) : null
    }
    const jJ = "baf2coresubmit",
      IJ = "baf2corebankpause",
      wJ = "baf2coredeposit",
      LJ = "baf2corechargepause";

    function AJ(JJ) {
      var ZJ;
      return null !== (ZJ = JJ.baf2CoreOpen) && void 0 !== ZJ ? ZJ : nJ
    }
    const bJ = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function EJ(JJ) {
      return bJ.includes(JJ)
    }
    const HJ = (JJ, ZJ) => ZJ.map((ZJ => [ZJ, [JJ]])),
      aJ = Object.fromEntries([...HJ("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...HJ("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...HJ("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...HJ("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...HJ("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...HJ("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...HJ("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...HJ("Parts Bench", ["Focus Lens"]), ...HJ("Machine Bench", ["Laser", "Collider"]), ...HJ("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...HJ("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...HJ("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...HJ("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...HJ("Tool Bench", ["Mob Cage"]), ...HJ("Tool Bench", ["Pocket Terminal"]), ...HJ("Tool Bench", ["Comet Beacon"]), ...HJ("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function vJ(JJ) {
      var ZJ;
      return null !== (ZJ = aJ[JJ]) && void 0 !== ZJ ? ZJ : ["Workbench"]
    }

    function zJ(JJ) {
      return vJ(JJ)[0]
    }
    sJ.slice(1).map(((JJ, ZJ) => `Core Tier ${ZJ+2}`));
    var QJ = cJ(5835);
    const VJ = ["on", "hud", "off"];

    function GJ(JJ) {
      return "on" === JJ
    }
    var kJ = cJ(378);
    const dJ = "Mob Farm",
      MJ = {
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
      YJ = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      uJ = {
        1: 20,
        2: 60,
        3: 120
      },
      OJ = "baf2farmvoid",
      KJ = "Caged ",
      lJ = " Spawner Block";

    function NJ(JJ) {
      return `lifeform:${(0,kJ.Oe)(JJ)}`
    }

    function yJ(JJ) {
      if (!JJ) return null;
      if (JJ.startsWith(KJ)) {
        const ZJ = JJ.slice(6);
        return YJ.includes(ZJ) ? ZJ : null
      }
      if (JJ.endsWith(lJ)) {
        const ZJ = JJ.slice(0, -14);
        return void 0 !== MJ[ZJ] ? ZJ : null
      }
      return null
    }

    function DJ(JJ) {
      return !0 === JJ.mobFarm
    }

    function BJ(JJ, ZJ) {
      return uJ[MJ[ZJ]] * JJ.opMs / 1e3
    }
    const rJ = new Map;
    const mJ = "baf2islands",
      fJ = "baf2islandnew";

    function XJ(JJ) {
      const ZJ = sJ.findIndex((ZJ => ZJ.unlocks.includes(JJ)));
      return ZJ < 0 ? 1 : ZJ + 1
    }

    function UJ(JJ) {
      return Math.floor(JJ).toLocaleString("en-US")
    }
    var TJ = cJ(39916);
    const oJ = "baf2terminaltake",
      JZ = "baf2terminalput",
      ZZ = ["one", "stack", "fill"];

    function cZ(JJ, ZJ, cJ) {
      return `${oJ} ${JJ} ${ZJ} ${cJ}`
    }

    function eZ(JJ, ZJ, cJ) {
      return `${JZ} ${JJ} ${ZJ} ${cJ}`
    }

    function sZ(JJ) {
      return `${JZ} ${JJ}`
    }
    const nZ = [
      [`${oJ} `, "take"],
      [`${JZ} `, "put"]
    ];

    function WZ(JJ) {
      const ZJ = nZ.find((ZJ => {
        let [cJ] = ZJ;
        return JJ.startsWith(cJ)
      }));
      if (!ZJ) return null;
      const [cJ, eJ] = ZJ, [sJ, nJ, ...WJ] = JJ.slice(cJ.length).trim().split(" "), PJ = Number(sJ);
      if (!Number.isSafeInteger(PJ) || PJ <= 0) return null;
      if ("put" === eJ && void 0 === nJ) return {
        kind: "putAll",
        seq: PJ
      };
      const xJ = function(JJ) {
        if (ZZ.includes(JJ)) return JJ;
        const ZJ = Number(JJ);
        return /^\d+$/.test(JJ) && Number.isSafeInteger(ZJ) && ZJ > 0 ? ZJ : null
      }(null !== nJ && void 0 !== nJ ? nJ : "");
      return null === xJ || 0 === WJ.length ? null : {
        kind: eJ,
        seq: PJ,
        mode: xJ,
        item: WJ.join(" ")
      }
    }

    function PZ(JJ, ZJ) {
      const cJ = "number" === typeof JJ ? JJ : "one" === JJ ? 1 : "stack" === JJ ? 99 : ZJ;
      return Math.min(ZJ, cJ)
    }

    function xZ(JJ, ZJ) {
      const cJ = JJ => "number" === typeof JJ ? JJ : "one" === JJ ? 1 : 99;
      return "fill" === JJ || "fill" === ZJ ? "fill" : cJ(JJ) + cJ(ZJ)
    }

    function FZ(JJ, ZJ) {
      const cJ = WZ(JJ),
        eJ = WZ(ZJ),
        sJ = cJ && eJ ? function(JJ, ZJ) {
          return "take" === JJ.kind || "take" === ZJ.kind ? "take" === JJ.kind && "take" === ZJ.kind && JJ.item === ZJ.item ? {
            ...ZJ,
            mode: xZ(JJ.mode, ZJ.mode)
          } : null : "putAll" === JJ.kind || "putAll" === ZJ.kind ? {
            kind: "putAll",
            seq: ZJ.seq
          } : JJ.item === ZJ.item ? {
            ...ZJ,
            mode: xZ(JJ.mode, ZJ.mode)
          } : null
        }(cJ, eJ) : null;
      return sJ ? "putAll" === (nJ = sJ).kind ? sZ(nJ.seq) : "put" === nJ.kind ? eZ(nJ.seq, nJ.mode, nJ.item) : cZ(nJ.seq, nJ.mode, nJ.item) : null;
      var nJ
    }
    const iZ = "baf2rx";

    function hZ(JJ, ZJ) {
      for (var cJ = arguments.length, eJ = new Array(cJ > 2 ? cJ - 2 : 0), sJ = 2; sJ < cJ; sJ++) eJ[sJ - 2] = arguments[sJ];
      return [iZ, JJ[0], JJ[1], JJ[2], ZJ, ...eJ].join(" ")
    }
    const SZ = 2,
      RZ = 4,
      CZ = 8,
      tZ = 16,
      gZ = 32,
      pZ = 64,
      qZ = 128,
      jZ = 256,
      IZ = 512,
      wZ = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      LZ = [{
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
    const AZ = "Biomass",
      bZ = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function EZ(JJ) {
      return {
        input: AZ,
        inputAmount: 1,
        output: JJ,
        outputAmount: 1
      }
    }
    const HZ = "baf2synth",
      aZ = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      vZ = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      zZ = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      QZ = function(JJ, ZJ) {
        return {
          input: JJ,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: ZJ,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      VZ = function(JJ, ZJ) {
        return {
          ...QZ(JJ, ZJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      GZ = vZ.map((JJ => VZ(JJ, "Biomass", 2))),
      kZ = {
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
          recipes: [QZ("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), QZ("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), QZ("Raw Gold", "Gold Grit", 2), QZ("Messy Stone", "Sand"), QZ("Gravel", "Sand"), QZ("Raw Voltite", "Voltite Dust", 2), QZ("Moonstone", "Moonstone Dust", 4), QZ("Wheat Seeds", "Fertiliser"), QZ("Raw Uranium", "Uranium Grit", 2), VZ("Mossy Messy Stone", "Sand"), ...GZ],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [QZ("Iron Grit", "Iron Bar"), QZ("Copper Grit", "Copper Bar"), QZ("Gold Grit", "Gold Bar"), QZ("Raw Iron", "Iron Bar"), QZ("Raw Copper", "Copper Bar"), QZ("Raw Gold", "Gold Bar"), QZ("Sand", "Glass"), QZ("Messy Stone", "Stone"), ...kJ.kd.map((JJ => QZ(JJ, "Charcoal", 1, 4))), QZ("Wheat", "Bread", 1, 2), ...vZ.map(((JJ, ZJ) => VZ(JJ, zZ[ZJ])))],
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
          recipes: [QZ("Iron Bar", "Iron Plate"), QZ("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [QZ("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [QZ("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [QZ("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), QZ("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), QZ("Raw Gold", "Gold Grit", 3), QZ("Raw Voltite", "Voltite Dust", 3), QZ("Messy Stone", "Sand", 2), QZ("Gravel", "Sand", 2), QZ("Moonstone", "Moonstone Dust", 6), QZ("Raw Uranium", "Uranium Grit", 3), VZ("Mossy Messy Stone", "Sand", 2), ...GZ],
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
          table: wZ
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [QZ("Coal", "Diamond", 1, 24), QZ("Voltite Dust", "Moonstone", 1, 12)],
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
        ...TJ.g
      },
      dZ = {
        Crusher: [QZ("Spent Pellet", "Glow Dust"), QZ("Wheat Seeds", "Biomass"), QZ("Wheat", "Biomass"), QZ("Dead Bush", "Biomass"), QZ("Dusk Moss", "Biomass"), QZ("Rotten Flesh", "Biomass"), QZ("Bone", "Biomass", 2)],
        "Shatter Mill": [QZ("Spent Pellet", "Glow Dust"), QZ("Wheat Seeds", "Biomass"), QZ("Wheat", "Biomass"), QZ("Dead Bush", "Biomass"), QZ("Dusk Moss", "Biomass"), QZ("Rotten Flesh", "Biomass"), QZ("Bone", "Biomass", 2), ...kJ.kd.map((JJ => QZ(JJ, "Biomass")))],
        Smelter: [QZ("Biomass", "Fertiliser", 2)],
        Press: [QZ("Coal", "Graphite", 1, 4)]
      },
      MZ = "Power Coupler",
      YZ = "Advanced Coupler",
      uZ = "Nova Coupler",
      OZ = [{
        item: MZ,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: YZ,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: uZ,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const KZ = new Map;

    function lZ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null !== (cJ = JJ.fuelSlot) && void 0 !== cJ ? cJ : JJ.couplerSlot) && void 0 !== ZJ ? ZJ : null
    }

    function NZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!JJ.couplable) throw new Error(`${JJ.kind} takes no Power Coupler`);
      let cJ = KZ.get(JJ);
      cJ || (cJ = [], KZ.set(JJ, cJ));
      let eJ = cJ[ZJ];
      if (!eJ) {
        var sJ;
        const {
          divisor: nJ,
          powerPerS: WJ
        } = OZ[ZJ - 1], PJ = JJ.opMs / nJ, xJ = void 0 !== JJ.fluidMade || void 0 !== JJ.cryoMade ? JJ.powerPerOp : WJ * PJ / 1e3;
        eJ = {
          ...JJ,
          fuelSlot: null,
          couplerSlot: null !== (sJ = lZ(JJ)) && void 0 !== sJ ? sJ : void 0,
          opMs: PJ,
          powerPerOp: xJ,
          coupled: !0
        }, ZJ > 1 && (eJ = {
          ...eJ,
          couplerLevel: ZJ
        }), cJ[ZJ] = eJ
      }
      return eJ
    }
    const yZ = new Map;
    const DZ = new Map;

    function BZ(JJ, ZJ) {
      if (null === ZJ || (cJ = ZJ, !bZ.includes(cJ))) return JJ;
      var cJ;
      let eJ = DZ.get(ZJ);
      return eJ || (eJ = {
        ...JJ,
        recipes: [EZ(ZJ)]
      }, DZ.set(ZJ, eJ)), eJ
    }

    function rZ(JJ) {
      return !0 === JJ.synth
    }
    const mZ = (JJ, ZJ, cJ, eJ) => ({
        output: JJ,
        outputAmount: ZJ,
        tier: cJ,
        inputs: eJ.map((JJ => {
          let [ZJ, cJ] = JJ;
          return {
            item: ZJ,
            amount: cJ
          }
        }))
      }),
      fZ = Object.fromEntries([mZ("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), mZ("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), mZ("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), mZ("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), mZ("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), mZ("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), mZ("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), mZ("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), mZ("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), mZ("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), mZ("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), mZ("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), mZ("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), mZ("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), mZ("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), mZ("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), mZ("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), mZ("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), mZ("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), mZ("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), mZ("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), mZ("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), mZ("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), mZ("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), mZ("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), mZ("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), mZ("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), mZ("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), mZ("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), mZ("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((JJ => [JJ.output, JJ]))),
      XZ = new Map;

    function UZ(JJ, ZJ) {
      let cJ = kZ[JJ];
      if (ZJ.atomic && (cJ = function(JJ) {
          const ZJ = dZ[JJ.kind];
          if (!ZJ) return JJ;
          let cJ = yZ.get(JJ.kind);
          if (!cJ) {
            const eJ = new Set(ZJ.map((JJ => JJ.input))),
              sJ = JJ.recipes.filter((JJ => !eJ.has(JJ.input)));
            cJ = {
              ...JJ,
              recipes: [...sJ, ...ZJ]
            }, yZ.set(JJ.kind, cJ)
          }
          return cJ
        }(cJ)), cJ.synth) return BZ(cJ, ZJ.taught);
      if (ZJ.coupled && cJ.couplable) return NZ(cJ, ZJ.level);
      const eJ = cJ.inputSlots && null !== ZJ.taught ? fZ[ZJ.taught] : void 0;
      if (!eJ) return cJ;
      const sJ = `${JJ}|${eJ.output}`;
      let nJ = XZ.get(sJ);
      return nJ || (nJ = {
        ...cJ,
        bench: eJ
      }, XZ.set(sJ, nJ)), nJ
    }
    const TZ = ["Diamond", "Moonstone"];

    function oZ(JJ) {
      return new Set(JJ.flatMap((JJ => JJ.bonus ? [JJ.output, JJ.bonus.item] : [JJ.output])).filter((JJ => !TZ.includes(JJ))))
    }
    const Jc = Object.values(kZ).flatMap((JJ => JJ.recipes));
    oZ(Jc.filter((JJ => !0 !== JJ.nuclear))), oZ([...Jc.filter((JJ => !0 === JJ.nuclear)), ...Object.values(dZ).flat()]);

    function Zc(JJ) {
      return null === JJ.inputSlot && void 0 === JJ.inputSlots && void 0 === JJ.powerMade && void 0 === JJ.fluidMade && !JJ.treeCutter && void 0 === JJ.table
    }

    function cc(JJ) {
      return !0 === JJ.treeCutter
    }
    const ec = ["Voltite Cell"];

    function sc(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = JJ.fuels) || void 0 === cJ ? void 0 : cJ.some((JJ => ec.includes(JJ)))) && void 0 !== ZJ && ZJ
    }
    const nc = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(kJ.kd.map((JJ => [JJ, 8e3]))),
        ...Object.fromEntries(kJ.Pd.map((JJ => [JJ, 2e3]))),
        "Voltite Cell": 12e4
      },
      Wc = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Pc = {
        "Uranium Deposit": 4e3
      };

    function xc(JJ) {
      var ZJ;
      return null !== (ZJ = Object.keys(Wc).find((ZJ => Wc[ZJ] === JJ))) && void 0 !== ZJ ? ZJ : null
    }

    function Fc(JJ) {
      return aZ.includes(JJ)
    }

    function ic(JJ) {
      return !0 !== JJ.nuclear || PJ()
    }
    var hc = cJ(365);
    var Sc = cJ(5910),
      Rc = cJ(5841),
      Cc = cJ(5919),
      tc = cJ(5901);
    const gc = "Reactor Controller",
      pc = "Reactor Port",
      qc = "Battery Cell",
      jc = ["fuel", "water", "waste"],
      Ic = {
        fuel: pc,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      wc = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Lc = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Ac = "Reactor Frame",
      bc = "Reactor Glass",
      Ec = {
        edge: [Ac],
        cap: [bc, pc],
        wall: [bc, pc],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [gc]
      },
      Hc = {
        edge: [qc],
        cap: [qc],
        wall: [qc],
        inside: [qc],
        ctrl: [qc]
      },
      ac = ["edge", "cap", "wall", "inside"],
      vc = ["Reactor Slag"];

    function zc(JJ) {
      return vc.includes(Qc(JJ))
    }

    function Qc(JJ) {
      const ZJ = JJ.indexOf("|");
      return ZJ < 0 ? JJ : JJ.slice(0, ZJ)
    }

    function Vc(JJ) {
      return Qc(JJ) === gc ? "reactor" : null
    }

    function Gc(JJ) {
      return Qc(JJ) !== pc ? null : JJ.endsWith("|Water") ? "water" : JJ.endsWith("|Waste") ? "waste" : "fuel"
    }

    function kc(JJ) {
      const ZJ = Gc(JJ);
      return null === ZJ ? null : Yc(Ic[jc[(jc.indexOf(ZJ) + 1) % jc.length]], function(JJ) {
        return JJ.includes(dc)
      }(JJ))
    }
    const dc = "|meta|rot1|Formed",
      Mc = new Set([Ac, bc, pc]);

    function Yc(JJ, ZJ) {
      var cJ;
      const eJ = Qc(JJ);
      if (!Mc.has(eJ)) return JJ;
      if (eJ !== pc) return ZJ ? eJ + dc : eJ;
      const sJ = null !== (cJ = Gc(JJ)) && void 0 !== cJ ? cJ : "fuel";
      return ZJ ? "fuel" === sJ ? eJ + dc : `${eJ}${dc}|${"water"===sJ?"Water":"Waste"}` : Ic[sJ]
    }

    function uc(JJ, ZJ) {
      const cJ = ee(JJ, ZJ);
      if ("Air" === cJ) return !1;
      const eJ = "reactor" === JJ ? Ec : Hc;
      return ac.some((JJ => eJ[JJ].includes(cJ))) || "reactor" === JJ && vc.includes(cJ)
    }

    function Oc(JJ) {
      return Lc[JJ]
    }

    function Kc(JJ) {
      var ZJ;
      return null !== (ZJ = wc[JJ]) && void 0 !== ZJ ? ZJ : wc[1]
    }

    function lc(JJ) {
      const [ZJ, , cJ] = Kc(JJ);
      return [cJ, 0, -ZJ]
    }

    function Nc(JJ, ZJ, cJ, eJ, sJ, nJ) {
      return {
        ctrl: [JJ[0], JJ[1], JJ[2]],
        rot: wc[ZJ] ? ZJ : 1,
        w: cJ,
        h: eJ,
        d: sJ,
        cu: nJ[0],
        cv: nJ[1]
      }
    }

    function yc(JJ, ZJ) {
      return "reactor" === JJ ? [Math.floor((ZJ - 1) / 2), 0] : [0, 0]
    }

    function Dc(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : JJ.rot;
      if (cJ === JJ.w && eJ === JJ.h && sJ === JJ.d && nJ === JJ.rot) return JJ;
      const [WJ] = yc(ZJ, JJ.w);
      if (JJ.cu === WJ && JJ.cv <= 1) return Nc(JJ.ctrl, nJ, cJ, eJ, sJ, yc(ZJ, cJ));
      const PJ = (JJ, ZJ) => Math.max(1, Math.min(ZJ, JJ));
      return Nc(JJ.ctrl, nJ, cJ, eJ, sJ, [PJ(JJ.cu, cJ - 2), 0 === JJ.cv ? 0 : PJ(JJ.cv, eJ - 2)])
    }
    const Bc = 11,
      rc = 2 * Bc + 1;
    new Uint8Array(rc * rc * rc);

    function mc(JJ) {
      return JJ.w * JJ.h * JJ.d
    }

    function fc(JJ) {
      const ZJ = lc(JJ.rot);
      return [JJ.ctrl[0] - ZJ[0] * JJ.cu, JJ.ctrl[1] - JJ.cv, JJ.ctrl[2] - ZJ[2] * JJ.cu]
    }

    function Xc(JJ) {
      return JJ.cv * JJ.d * JJ.w + JJ.cu
    }

    function Uc(JJ, ZJ) {
      const cJ = ZJ % JJ.w,
        eJ = Math.floor(ZJ / JJ.w) % JJ.d;
      return [cJ, Math.floor(ZJ / (JJ.w * JJ.d)), eJ]
    }

    function Tc(JJ, ZJ) {
      const [cJ, eJ, sJ] = Uc(JJ, ZJ), nJ = fc(JJ), WJ = Kc(JJ.rot), PJ = lc(JJ.rot);
      return [nJ[0] + PJ[0] * cJ - WJ[0] * sJ, nJ[1] + eJ, nJ[2] + PJ[2] * cJ - WJ[2] * sJ]
    }

    function oc(JJ, ZJ) {
      const cJ = fc(JJ),
        eJ = Kc(JJ.rot),
        sJ = lc(JJ.rot),
        nJ = ZJ[0] - cJ[0],
        WJ = ZJ[2] - cJ[2],
        PJ = nJ * sJ[0] + WJ * sJ[2],
        xJ = -(nJ * eJ[0] + WJ * eJ[2]),
        FJ = ZJ[1] - cJ[1];
      return PJ < 0 || PJ >= JJ.w || FJ < 0 || FJ >= JJ.h || xJ < 0 || xJ >= JJ.d ? -1 : (FJ * JJ.d + xJ) * JJ.w + PJ
    }

    function Je(JJ, ZJ) {
      if (ZJ === Xc(JJ)) return "ctrl";
      const [cJ, eJ, sJ] = Uc(JJ, ZJ), nJ = 0 === eJ || eJ === JJ.h - 1, WJ = Number(0 === cJ || cJ === JJ.w - 1) + Number(nJ) + Number(0 === sJ || sJ === JJ.d - 1);
      return WJ >= 2 ? "edge" : 1 === WJ ? nJ ? "cap" : "wall" : "inside"
    }

    function Ze(JJ, ZJ) {
      const [cJ, eJ, sJ] = Uc(JJ, ZJ);
      return 0 === cJ || cJ === JJ.w - 1 || 0 === eJ || eJ === JJ.h - 1 || 0 === sJ || sJ === JJ.d - 1 ? -1 : ((eJ - 1) * (JJ.d - 2) + (sJ - 1)) * (JJ.w - 2) + (cJ - 1)
    }

    function ce(JJ, ZJ) {
      const cJ = JJ.w - 2,
        eJ = JJ.d - 2,
        sJ = ZJ % cJ + 1,
        nJ = Math.floor(ZJ / cJ) % eJ + 1;
      return ((Math.floor(ZJ / (cJ * eJ)) + 1) * JJ.d + nJ) * JJ.w + sJ
    }

    function ee(JJ, ZJ) {
      const cJ = Qc(ZJ);
      return "reactor" === JJ && cJ === gc ? Ac : cJ
    }

    function se(JJ, ZJ, cJ) {
      const eJ = "ctrl" === ZJ ? Qc(cJ) : ee(JJ, cJ);
      return ("reactor" === JJ ? Ec : Hc)[ZJ].includes(eJ) ? "ok" : "Air" === eJ ? "missing" : uc(JJ, cJ) ? "wrong" : "blocked"
    }

    function ne(JJ, ZJ) {
      return "battery" === JJ ? qc : "inside" === ZJ ? null : function(JJ, ZJ) {
        if ("inside" === ZJ || "ctrl" === ZJ || "battery" === JJ) return null;
        return "edge" === ZJ ? Ac : bc
      }(JJ, ZJ)
    }
    const We = {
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
      Pe = "Collider",
      xe = "Laser",
      Fe = "Star Alloy",
      ie = "Glow Dust",
      he = [Pe, "_Collider Focus"];

    function Se(JJ) {
      return he.indexOf(Qc(JJ))
    }

    function Re(JJ) {
      return Qc(JJ) === xe
    }

    function Ce(JJ) {
      return [
        [JJ[0], JJ[1], JJ[2]],
        [JJ[0], JJ[1] + 1, JJ[2]]
      ]
    }
    const te = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function ge(JJ, ZJ, cJ) {
      const eJ = te[ZJ];
      return [JJ[0] + eJ[0] * cJ, JJ[1], JJ[2] + eJ[2] * cJ]
    }

    function pe(JJ, ZJ) {
      if (ZJ[1] !== JJ[1]) return null;
      const cJ = ZJ[0] - JJ[0],
        eJ = ZJ[2] - JJ[2];
      if (0 !== cJ === (0 !== eJ)) return null;
      const sJ = Math.abs(cJ + eJ);
      if (sJ > We.LASER_D) return null;
      return {
        dir: eJ < 0 ? 0 : cJ > 0 ? 1 : eJ > 0 ? 2 : 3,
        NW: sJ
      }
    }

    function qe(JJ, ZJ, cJ) {
      const eJ = ZJ => Math.abs(JJ[0] - ZJ[0]) <= 1 && Math.abs(JJ[1] - ZJ[1]) <= 1;
      return eJ(ZJ) || eJ(cJ)
    }

    function je(JJ, ZJ) {
      return function(JJ, ZJ, cJ, eJ) {
        return [0, 1, 2, 3].map((sJ => {
          for (let nJ = 1; nJ <= We.LASER_D; nJ++) {
            const WJ = ge(JJ, sJ, nJ);
            if (qe([WJ[0], WJ[2]], ZJ, cJ) || !eJ(WJ)) return !1
          }
          return !0
        }))
      }(Ce(JJ)[1], ZJ.spawnXZ, ZJ.coreXZ, (JJ => JJ[1] >= Sc.n && JJ[1] < Sc.n + Sc.r && JJ[0] >= ZJ.minXZ[0] && JJ[0] <= ZJ.maxXZ[0] && JJ[2] >= ZJ.minXZ[1] && JJ[2] <= ZJ.maxXZ[1]))
    }
    const Ie = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function we(JJ) {
      return Math.max(48 + 16 * JJ, pJ(JJ).machineAllowance)
    }
    const Le = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Ae(JJ) {
      const ZJ = JJ.split("|")[0];
      return Le.includes(ZJ) ? "Solar Panel" : ZJ === Cc.e ? "Fluid Pipe" : Se(ZJ) >= 0 ? "Collider" : (cJ = ZJ, Ie.includes(cJ) ? ZJ : null);
      var cJ
    }
    const be = "buildAFactory2Game:solarPanelDescription";
    const Ee = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function He(JJ, ZJ) {
      var cJ;
      return null !== (cJ = Ee.find((cJ => {
        var eJ;
        return (null !== (eJ = JJ.level(cJ)) && void 0 !== eJ ? eJ : 0) >= ZJ
      }))) && void 0 !== cJ ? cJ : null
    }
    const ae = "buildAFactory2Game:";
    let ve = null;
    const ze = {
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
      Qe = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Ve = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Ge = {
        "Loot Chest": `${ae}lookRuinChestName`
      };

    function ke(JJ, ZJ) {
      var cJ, eJ, sJ;
      let nJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZJ;
      if ("Solar Panel" === Ae(ZJ)) return {
        name: (0, kJ.Ze)(JJ.displayName("Solar Panel")),
        detail: be,
        detailItem: null
      };
      const WJ = ZJ.endsWith(" Ore"),
        xJ = (ve ??= new Set([...Object.keys((0, Rc.h)()), ...Object.keys((0, Cc.s)())].map((JJ => JJ.split("|")[0]))), ve).has(ZJ),
        FJ = WJ || xJ ? null : function(JJ) {
          var ZJ;
          return JJ.endsWith(" Log") && !JJ.startsWith("Barkless ") ? "lookLog" : JJ.endsWith(" Sapling") ? "lookSapling" : JJ.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (ZJ = ze[JJ]) && void 0 !== ZJ ? ZJ : null
        }(ZJ);
      if (!JJ.isBlock(ZJ) || !WJ && !xJ && null === FJ) return null;
      const iJ = null !== (cJ = Ge[ZJ]) && void 0 !== cJ ? cJ : (0, kJ.dc)(ZJ, null !== (eJ = JJ.displayName(nJ)) && void 0 !== eJ ? eJ : JJ.displayName(ZJ));
      if (null !== FJ) return {
        name: iJ,
        detail: `${ae}${FJ}`,
        detailItem: null
      };
      const hJ = null !== (sJ = Qe[ZJ]) && void 0 !== sJ ? sJ : PJ() ? Ve[ZJ] : void 0;
      if (xJ && void 0 !== hJ) return {
        name: iJ,
        detail: `${ae}${hJ}`,
        detailItem: null
      };
      const SJ = Wc[ZJ];
      if (void 0 !== SJ) return {
        name: iJ,
        detail: `${ae}lookDeposit`,
        detailItem: (0, kJ.dc)(SJ, JJ.displayName(SJ))
      };
      const RJ = JJ.harvestLevel(ZJ);
      if (WJ && "rock" === JJ.harvestType(ZJ) && 0 !== RJ) {
        const ZJ = He(JJ, null !== RJ && void 0 !== RJ ? RJ : 0);
        if (ZJ === Ee[0]) return {
          name: iJ,
          detail: `${ae}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== ZJ) return {
          name: iJ,
          detail: `${ae}lookPickaxe`,
          detailItem: (0, kJ.dc)(ZJ, JJ.displayName(ZJ))
        }
      }
      return {
        name: iJ,
        detail: (0, kJ.Ze)(JJ.description(ZJ)),
        detailItem: null
      }
    }

    function de(JJ) {
      return JJ < Sc.n - 24
    }
    const Me = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Ye = "Wrench",
      ue = "Nova Wrench";

    function Oe(JJ) {
      return JJ === Ye || JJ === ue
    }
    const Ke = [...Sc.J, "Belt Lift", "Belt Drop"];
    const le = ["Belt Lift", "Belt Drop"],
      Ne = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function ye(JJ) {
      return JJ.split("|")[0]
    }

    function De(JJ) {
      const ZJ = /\|rot(\d)/.exec(JJ);
      return ZJ ? Number(ZJ[1]) : 1
    }

    function Be(JJ) {
      return JJ % 4 + 1
    }

    function re(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === ZJ && "" === cJ ? JJ : `${JJ}|meta|rot${ZJ}${cJ}`
    }

    function me(JJ) {
      return ye(JJ) === Sc.z ? (0, Sc.O)(JJ) ? "gateRight" : "gateLeft" : (0, Sc.V)(JJ)
    }

    function fe(JJ) {
      const ZJ = ye(JJ),
        cJ = De(JJ);
      if (Sc.J.includes(ZJ)) return (0, Sc.K)(ZJ, Be(cJ), null);
      if (ZJ === Sc.g) return (0, Sc.$)(Be(cJ), (0, Sc.R)(JJ));
      if (ZJ === Sc.B) {
        const eJ = Ne[(0, Sc.V)(JJ)];
        return null === eJ ? re(ZJ, Be(cJ)) : re(ZJ, cJ, Sc.E[eJ])
      }
      return ZJ === Sc.z ? (0, Sc.O)(JJ) ? re(ZJ, Be(cJ)) : re(ZJ, cJ, Sc.j) : tc.b.includes(ZJ) && !le.includes(ZJ) || Fc(ZJ) ? re(ZJ, Be(cJ)) : null
    }

    function Xe(JJ) {
      return tc.b.includes(JJ) || Fc(JJ) || null !== Ae(JJ)
    }

    function Ue(JJ) {
      return "Solar Panel" === Ae(JJ)
    }
    const Te = "buildAFactory2Game:",
      oe = {
        leftFront: `${Te}lookSplitDetail_leftFront`,
        frontRight: `${Te}lookSplitDetail_frontRight`,
        gateRight: `${Te}lookGateDetail_gateRight`
      };

    function Zs(JJ, ZJ) {
      var cJ;
      let eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sJ = me(JJ),
        nJ = null === sJ ? null : `${Te}${sJ.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${sJ}`,
        WJ = null === sJ ? null : null !== (cJ = oe[sJ]) && void 0 !== cJ ? cJ : null;
      if (Oe(ZJ) && eJ) {
        const cJ = ye(JJ);
        return ZJ === ue && PJ() && function(JJ) {
          return Ke.includes(ye(JJ))
        }(JJ) ? {
          mode: nJ,
          detail: WJ,
          next: `${Te}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: nJ,
          detail: WJ,
          next: Xe(cJ) && !Ue(cJ) ? `${Te}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const xJ = Oe(ZJ) ? fe(JJ) : null;
      if (null === xJ) return {
        mode: nJ,
        detail: WJ,
        next: null,
        nextState: null
      };
      const FJ = me(xJ);
      return null === FJ || De(xJ) !== De(JJ) ? {
        mode: nJ,
        detail: WJ,
        next: `${Te}lookWrenchTurn`,
        nextState: null
      } : {
        mode: nJ,
        detail: WJ,
        next: `${Te}lookWrenchNext`,
        nextState: `${Te}lookWrenchState_${FJ}`
      }
    }
    const cs = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const es = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function ss(JJ) {
      return [0, 1, 2, 3].map((ZJ => 0 !== (JJ & 1 << ZJ)))
    }

    function ns(JJ) {
      const ZJ = [];
      for (let cJ = 8; cJ + 2 < JJ.length; cJ += 3) ZJ.push([JJ[cJ], JJ[cJ + 1], JJ[cJ + 2]]);
      return {
        focus: [JJ[0], JJ[1], JJ[2]],
        lasers: ss(JJ[3]),
        open: ss(JJ[4]),
        live: ss(JJ[5]),
        on: 1 === JJ[6],
        state: es[JJ[7]],
        blockers: ZJ
      }
    }
    const Ws = "Arc Caster",
      Ps = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      xs = (Object.values(Ps), "Jet Chestplate"),
      Fs = "Nova Jet Chestplate",
      is = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      hs = Object.values(is);

    function Ss(JJ, ZJ, cJ) {
      return Math.min(function(JJ) {
        return PJ() && hJ(JJ) >= 5 ? 20 : 10
      }(cJ), Math.floor(function(JJ, ZJ) {
        return Math.max(0, JJ) + (PJ() ? Math.max(0, ZJ) : 0)
      }(JJ, ZJ) / 5))
    }

    function Rs(JJ, ZJ, cJ) {
      const eJ = Ss(ZJ, cJ, JJ),
        sJ = hJ(JJ),
        nJ = (sJ >= 3 ? 55 : sJ >= 1 ? 50 : JJ >= 8 ? 45 : 30) + eJ,
        WJ = Math.max(100 + eJ, 2 * nJ);
      return {
        arcDamage: nJ,
        arcPierce: JJ >= 7 ? 2 : 1,
        arcChain: JJ >= 10,
        barrierMax: (sJ >= 4 ? 100 : sJ >= 2 ? 90 : JJ >= 9 ? 80 : JJ >= 6 ? 60 : 40) + 5 * eJ,
        barrierRegenPerS: sJ >= 5 ? 20 : JJ >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * eJ,
        novaShieldRegenPerS: 32,
        bladeDamage: WJ,
        bladePunch: Math.round(.5 * WJ),
        forgeRank: eJ
      }
    }
    const Cs = {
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
    var ts = cJ(38307),
      gs = cJ(3516),
      ps = cJ(3511),
      qs = cJ(16),
      Is = cJ(1748),
      ws = cJ(1116),
      Ls = cJ.n(ws);

    function As(JJ) {
      return !0 === JJ.field
    }
    const bs = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Es(JJ) {
      return bs.has(JJ) ? `buildAFactory2Game:itemPlural_${(0,kJ.Oe)(JJ)}` : null
    }
    var Hs = cJ(1201),
      as = cJ(1409),
      vs = cJ(2072),
      zs = cJ(2046),
      Qs = cJ(1475),
      Vs = cJ(38299),
      Gs = cJ(18),
      ks = cJ(38295);
    const ds = "baf2QuestView",
      Ms = "baf2PlayerY",
      Ys = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class us {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = JJ, this.view = {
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
      set(JJ, ZJ) {
        var cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
        const iJ = JSON.stringify(JJ.baf2QuestName) === JSON.stringify(this.view.name),
          hJ = new Set(this.view.rows.filter((JJ => JJ.done)).map((JJ => JJ.id))),
          SJ = new Set(this.view.rows.filter((JJ => JJ.justFinished)).map((JJ => JJ.id))),
          RJ = JJ.baf2QuestSide,
          CJ = null !== RJ && !0 === JJ.baf2QuestSideFocus;
        let tJ = !1,
          gJ = 0;
        const pJ = JJ.baf2QuestSteps.map((JJ => {
            const ZJ = rs(JJ, Ys.has(JJ[0]) ? JJ[0] : "" + gJ++),
              cJ = iJ && ZJ.done && !hJ.has(ZJ.id);
            return ZJ.justFinished = cJ || iJ && ZJ.done && SJ.has(ZJ.id), tJ ||= cJ, ZJ
          })),
          qJ = Bs(pJ);
        qJ >= 0 && !CJ && (pJ[qJ].current = !0);
        const jJ = !iJ && null !== JJ.baf2QuestName,
          IJ = JSON.stringify(RJ && [RJ[0], RJ[1]]),
          wJ = IJ === JSON.stringify(null !== (cJ = null === (eJ = this.view.side) || void 0 === eJ ? void 0 : eJ.name) && void 0 !== cJ ? cJ : null),
          LJ = null !== RJ && !this.sidesSeen.has(IJ);
        LJ && this.sidesSeen.add(IJ), this.serverTutorial = null !== (sJ = JJ.baf2QuestTutorial) && void 0 !== sJ ? sJ : "on", (null !== (nJ = JJ.baf2QuestTutorialSeq) && void 0 !== nJ ? nJ : 0) >= this.pickSeq && this.endPick();
        const AJ = !iJ || !wJ || JJ.baf2QuestTier !== this.view.tier;
        this.view = {
          name: JJ.baf2QuestName,
          rows: pJ,
          reward: JJ.baf2QuestReward,
          goal: JJ.baf2QuestGoal,
          pulse: this.view.pulse + (tJ || jJ ? 1 : 0),
          itemNames: ZJ,
          side: RJ && {
            name: [RJ[0], RJ[1]],
            row: {
              ...rs(RJ[2], "side"),
              current: CJ
            },
            goal: null !== (WJ = RJ[3]) && void 0 !== WJ ? WJ : null
          },
          sideCameUpAt: LJ ? Date.now() : this.view.sideCameUpAt,
          tier: JJ.baf2QuestTier,
          core: JJ.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (PJ = JJ.baf2QuestAlso) && void 0 !== PJ ? PJ : [],
          depth: null !== (xJ = JJ.baf2QuestDepth) && void 0 !== xJ ? xJ : null,
          tutorial: null !== (FJ = this.pickedTutorial) && void 0 !== FJ ? FJ : this.serverTutorial,
          tutorialKnown: !0
        }, this.ph(), tJ && this.scheduleClear(), AJ && this.requestBook()
      }
      setTutorial(JJ) {
        return this.endPick(), this.pickedTutorial = JJ, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.ph()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: JJ
        }, this.ph(), this.pickSeq
      }
      onPlayerY(JJ) {
        const ZJ = Math.floor(JJ);
        ZJ !== this.playerY && (this.playerY = ZJ, this.view.depth && Gs.j.ph(Ms, ZJ))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(JJ) {
        this.view = {
          ...this.view,
          chapters: JJ.baf2BookChapters
        }, this.ph()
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
            rows: this.view.rows.map((JJ => JJ.justFinished ? {
              ...JJ,
              justFinished: !1
            } : JJ))
          }, this.ph()
        }), 2400)
      }
      ph() {
        Gs.j.ph(ds, this.view, !0)
      }
    }

    function Os(JJ, ZJ) {
      return JJ.sideCameUpAt > 0 && ZJ - JJ.sideCameUpAt < 2400
    }

    function Ks(JJ) {
      return (null === JJ.name || ls(JJ)) && null === JJ.side && null !== JJ.chapters
    }

    function ls(JJ) {
      var ZJ;
      return "quest_forgeOngoing" === (null === (ZJ = JJ.name) || void 0 === ZJ ? void 0 : ZJ[0])
    }

    function Ns(JJ) {
      return JJ.filter((JJ => !Ys.has(JJ.key)))
    }

    function ys(JJ) {
      return JJ.key.startsWith("stepCraft")
    }

    function Ds(JJ, ZJ) {
      const cJ = new Set,
        eJ = JJ.side ? [...JJ.rows, JJ.side.row] : JJ.rows;
      for (const nJ of eJ)
        if (!nJ.done) {
          !nJ.item || ZJ && !ys(nJ) || cJ.add(nJ.item);
          for (const [JJ, ZJ, eJ] of null !== (sJ = nJ.chips) && void 0 !== sJ ? sJ : []) {
            var sJ;
            ZJ < eJ && cJ.add(JJ)
          }
        } return cJ
    }

    function Bs(JJ) {
      const ZJ = JJ.findIndex((JJ => !JJ.done && !JJ.away));
      return ZJ >= 0 ? ZJ : JJ.findIndex((JJ => !JJ.done))
    }

    function rs(JJ, ZJ) {
      let [cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ] = JJ;
      return {
        id: ZJ,
        key: cJ,
        params: eJ,
        item: sJ,
        amount: nJ,
        total: WJ,
        done: PJ,
        chips: null !== xJ && void 0 !== xJ ? xJ : null,
        current: !1,
        away: !0 === FJ,
        madeFor: null !== iJ && void 0 !== iJ ? iJ : [],
        also: null !== hJ && void 0 !== hJ ? hJ : [],
        justFinished: !1
      }
    }
    const ms = "baf2QuestItems",
      fs = new Set;
    let Xs = new Set,
      Us = null;

    function Ts(JJ) {
      const ZJ = GJ(JJ.tutorial),
        cJ = ZJ ? Ds(JJ, !0) : fs;
      "inventory" === qs.d.get("openInGameMenuName") ? (Us = null, (0, ks.u)(cJ)) : Us = cJ;
      const eJ = ZJ ? Ds(JJ, !1) : fs;
      (0, Vs.c)(eJ, Xs) || (Xs = eJ, Gs.j.ph(ms, Xs))
    }

    function os() {
      return (0, Qs.e)(ms, (() => Xs))
    }
    var Jn = cJ(39983);
    const Zn = [{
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

    function cn(JJ, ZJ) {
      return [`Deposit Seed (${JJ})`, {
        item: Wc[`${JJ} Deposit`],
        amount: ZJ
      }]
    }
    const en = Object.fromEntries([cn("Coal", 8), cn("Iron", 8), cn("Copper", 8), cn("Gold", 6), cn("Voltite", 4), cn("Uranium", 4)]),
      sn = "Relay Coil",
      nn = new Map;

    function Wn(JJ) {
      let ZJ = nn.get(JJ);
      if (!ZJ) {
        const cJ = Math.max(1, JJ);
        ZJ = Zn.filter((JJ => {
          var ZJ;
          return cJ >= JJ.fromTier && cJ <= (null !== (ZJ = JJ.untilTier) && void 0 !== ZJ ? ZJ : 1 / 0)
        })).map((JJ => JJ.later && cJ >= JJ.later.tier ? {
          ...JJ,
          weight: JJ.later.weight
        } : JJ)), nn.set(JJ, ZJ)
      }
      return ZJ
    }

    function Pn(JJ) {
      return Wn(JJ).some((JJ => {
        let {
          item: ZJ
        } = JJ;
        return ZJ === sn
      }))
    }

    function xn(JJ) {
      return JJ.startsWith("Deposit Seed (")
    }

    function Fn(JJ, ZJ) {
      const cJ = Wn(JJ);
      return ZJ ? cJ.filter((JJ => ZJ(JJ.item))) : cJ
    }

    function hn(JJ) {
      return JJ.reduce(((JJ, ZJ) => JJ + ZJ.weight), 0)
    }

    function Sn(JJ, ZJ) {
      const cJ = Fn(JJ, ZJ),
        eJ = hn(cJ);
      return cJ.map((JJ => ({
        find: JJ,
        chance: JJ.weight / eJ
      })))
    }
    const Rn = 6e4,
      Cn = new Intl.NumberFormat("en-US");

    function tn(JJ, ZJ) {
      const cJ = JJ >= 10 ? Math.round(JJ) : Math.round(10 * JJ) / 10;
      return 0 === cJ ? "0" : `${ZJ}${Cn.format(cJ)}`
    }

    function gn(JJ) {
      return JJ < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Cn.format(JJ) : JJ < 1e6 ? `${JJ<1e5?Math.floor(JJ/100)/10:Math.floor(JJ/1e3)}k` : Math.floor(JJ / 1e5) / 10 + "M"
    }

    function pn(JJ) {
      return JJ < 0 ? "\u2212" + -JJ : String(JJ)
    }

    function qn(JJ, ZJ) {
      const cJ = Math.max(1, Math.round(ZJ));
      if (cJ < 60) return JJ("buildAFactory2Game:durationSeconds", {
        seconds: String(cJ)
      });
      const eJ = Math.round(cJ / 60);
      if (eJ < 60) return JJ("buildAFactory2Game:durationMinutes", {
        minutes: String(eJ)
      });
      const sJ = String(Math.floor(eJ / 60));
      return eJ % 60 === 0 ? JJ("buildAFactory2Game:durationWholeHours", {
        hours: sJ
      }) : JJ("buildAFactory2Game:durationHours", {
        hours: sJ,
        minutes: String(eJ % 60)
      })
    }
    var jn = cJ(39988),
      In = cJ(1317);

    function wn(JJ, ZJ) {
      return null !== JJ && JJ > ZJ + 1
    }

    function Ln(JJ) {
      const ZJ = 100 * JJ;
      return String(ZJ <= 0 || ZJ >= 1 ? Math.round(ZJ) : Math.max(.1, Math.round(10 * ZJ) / 10))
    }

    function An(JJ) {
      let {
        item: ZJ,
        amount: cJ
      } = JJ;
      return (0, In.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, In.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, In.jsx)(vs.b, {
            itemName: ZJ,
            amount: 0
          })
        }), cJ > 1 && (0, In.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", cJ]
        })]
      })
    }

    function bn(JJ) {
      let {
        label: ZJ,
        names: cJ
      } = JJ;
      const [sJ, nJ] = (0, eJ.useState)(!1), WJ = cJ.join(" / ");
      return (0, In.jsxs)(In.Fragment, {
        children: [(0, In.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: WJ,
          "aria-expanded": sJ,
          onClick: () => {
            nJ(!sJ)
          },
          children: ZJ
        }), sJ && (0, In.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: WJ
        })]
      })
    }

    function En(JJ) {
      let {
        tier: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)(), {
        key: eJ,
        params: sJ
      } = RJ(ZJ, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), nJ = cJ(`buildAFactory2Game:${eJ}`, sJ);
      return (0, In.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, In.jsx)(as.e, {
          name: "lock"
        }), nJ]
      })
    }
    const Hn = (0, eJ.createContext)(null);

    function an() {
      const {
        t: JJ
      } = (0, Hs.y)(), ZJ = (0, eJ.useContext)(Hn);
      return (0, eJ.useEffect)((() => null === ZJ || void 0 === ZJ ? void 0 : ZJ()), [ZJ]), (0, In.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: JJ("buildAFactory2Game:recipeForQuest"),
        "aria-label": JJ("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function vn(JJ) {
      let {
        title: ZJ,
        count: cJ,
        children: sJ,
        startOpen: nJ = !0
      } = JJ;
      const {
        t: WJ
      } = (0, Hs.y)(), [PJ, xJ] = (0, eJ.useState)((() => nJ && !(0, jn.e)())), [FJ, iJ] = (0, eJ.useState)(0), hJ = (0, eJ.useCallback)((() => (iJ((JJ => JJ + 1)), () => {
        iJ((JJ => JJ - 1))
      })), []);
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2Recipes", {
          Open: PJ
        }),
        children: [(0, In.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            xJ(!PJ)
          },
          "aria-expanded": PJ,
          children: [WJ("buildAFactory2Game:recipesToggle", {
            title: ZJ,
            count: String(cJ)
          }), (0, In.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: PJ ? "\u25be" : "\u25b8"
          })]
        }), PJ && (0, In.jsxs)(Hn.Provider, {
          value: hJ,
          children: [(0, In.jsx)("ul", {
            className: "Baf2RecipeList",
            children: sJ
          }), FJ > 0 && (0, In.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, In.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), WJ("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const zn = "buildAFactory2Game:",
      Qn = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Vn = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Gn = {
        "Uranium Grit": nJ,
        "Raw Uranium": nJ
      };

    function kn(JJ) {
      var ZJ;
      return null !== (ZJ = Gn[JJ]) && void 0 !== ZJ ? ZJ : Math.max(XJ(JJ), Vn[JJ] ? XJ(Vn[JJ]) : 1, function(JJ) {
        const ZJ = sJ.findIndex((ZJ => ZJ.cost.some((ZJ => ZJ.item === JJ))));
        return ZJ > nJ ? ZJ : 1
      }(JJ))
    }

    function dn(JJ, ZJ) {
      return Mn(ZJ) ? kn(ZJ) : function(JJ) {
        if (Qn.has(JJ)) return 1;
        const ZJ = sJ.findIndex((ZJ => ZJ.newDeposits.some((ZJ => {
          let {
            block: cJ
          } = ZJ;
          return cJ === JJ
        }))));
        return ZJ < 0 ? 1 : ZJ + 1
      }(JJ)
    }

    function Mn(JJ) {
      return JJ in Gn || hJ(kn(JJ)) > 0
    }

    function Yn(JJ, ZJ) {
      return UZ(JJ, {
        coupled: !1,
        taught: null,
        atomic: PJ() && ZJ >= 11
      }).recipes
    }

    function un(JJ, ZJ) {
      const cJ = SJ(JJ, ZJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hJ(JJ) > 0);
      return "open" === cJ || "locked" === cJ
    }

    function On(JJ, ZJ) {
      return JJ.map(((JJ, cJ) => ({
        value: JJ,
        idx: cJ,
        tier: ZJ(JJ)
      }))).sort(((JJ, ZJ) => JJ.tier - ZJ.tier || JJ.idx - ZJ.idx)).map((JJ => {
        let {
          value: ZJ
        } = JJ;
        return ZJ
      }))
    }

    function Kn(JJ, ZJ, cJ) {
      const eJ = SJ(JJ, ZJ);
      if ("hidden" === eJ || "open" === eJ) return null;
      if ("teaser" === eJ) return {
        tag: {
          translationKey: `${zn}${cJ?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${zn}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const sJ = RJ(JJ, {
          tier: cJ ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        nJ = RJ(JJ, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${zn}${sJ.key}`,
          params: sJ.params
        },
        reason: {
          translationKey: `${zn}${nJ.key}`,
          params: nJ.params
        }
      }
    }

    function Nn(JJ) {
      return !xn(JJ)
    }

    function yn(JJ) {
      let {
        seconds: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)();
      return (0, In.jsx)(vn, {
        title: cJ("buildAFactory2Game:recipesCuts", {
          seconds: ZJ
        }),
        count: 1,
        children: (0, In.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, In.jsx)(An, {
            item: "Maple Sapling",
            amount: 1
          }), (0, In.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, In.jsx)(An, {
            item: "Maple Log",
            amount: 1
          }), (0, In.jsx)("span", {
            className: "Baf2RecipeName",
            children: cJ("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Dn(JJ) {
      let {
        fertilised: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)();
      return (0, In.jsxs)(vn, {
        title: cJ("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, In.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, In.jsx)(An, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, In.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, In.jsx)(An, {
            item: "Wheat",
            amount: 1
          }), (0, In.jsx)(An, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, In.jsx)("span", {
            className: "Baf2RecipeName",
            children: cJ("buildAFactory2Game:recipeField")
          })]
        }), (0, In.jsxs)("li", {
          className: Ls()("Baf2Recipe", {
            InUse: ZJ
          }),
          children: [(0, In.jsx)(An, {
            item: "Fertiliser",
            amount: 1
          }), (0, In.jsx)("span", {
            className: "Baf2RecipeName",
            children: cJ("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Bn(JJ) {
      let {
        tier: ZJ,
        seconds: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Hs.y)(), sJ = function(JJ) {
        return JJ >= 5 ? LZ : wZ
      }(ZJ);
      return (0, In.jsx)(vn, {
        title: eJ("buildAFactory2Game:recipesBringsUp", {
          seconds: cJ
        }),
        count: sJ.length,
        children: sJ.map((JJ => {
          let {
            item: ZJ,
            chance: cJ
          } = JJ;
          return (0, In.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, In.jsx)(An, {
              item: ZJ,
              amount: 1
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jn.h)(eJ, ZJ)
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: eJ("buildAFactory2Game:recipeChance", {
                percent: Ln(cJ)
              })
            })]
          }, ZJ)
        }))
      })
    }

    function rn(JJ) {
      let {
        tier: ZJ,
        seconds: cJ,
        noSeeds: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), nJ = os(), WJ = Sn(ZJ, eJ ? Nn : void 0), PJ = eJ && Sn(ZJ).length > WJ.length, xJ = Pn(ZJ);
      return (0, In.jsxs)(vn, {
        title: sJ("buildAFactory2Game:recipesRecycles", {
          seconds: cJ
        }),
        count: WJ.length,
        children: [WJ.map((JJ => {
          let {
            find: ZJ,
            chance: cJ
          } = JJ;
          return (0, In.jsxs)("li", {
            className: "Baf2Recipe",
            children: [nJ.has(ZJ.item) && (0, In.jsx)(an, {}), (0, In.jsx)(An, {
              item: ZJ.item,
              amount: ZJ.amount
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jn.h)(sJ, ZJ.item)
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: sJ("buildAFactory2Game:recipeChance", {
                percent: Ln(cJ)
              })
            })]
          }, ZJ.item)
        })), PJ && (0, In.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, In.jsx)("span", {
            className: "Baf2RecipeName",
            children: sJ("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), xJ && (0, In.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, In.jsx)("span", {
            className: "Baf2RecipeName",
            children: sJ("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function mn(JJ) {
      let {
        tier: ZJ,
        seconds: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Hs.y)(), sJ = Object.entries(en).filter((JJ => {
        let [, {
          item: cJ
        }] = JJ;
        return un(kn(cJ), ZJ, Mn(cJ))
      }));
      return (0, In.jsx)(vn, {
        title: eJ("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: cJ
        }),
        count: sJ.length,
        children: sJ.map((JJ => {
          let [ZJ, {
            item: cJ,
            amount: sJ
          }] = JJ;
          return (0, In.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, In.jsx)(An, {
              item: ZJ,
              amount: 1
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, In.jsx)(An, {
              item: cJ,
              amount: sJ
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jn.h)(eJ, cJ)
            })]
          }, ZJ)
        }))
      })
    }

    function fn(JJ) {
      let {
        tier: ZJ,
        seconds: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Hs.y)(), sJ = os(), nJ = On(Object.entries(Wc).filter((JJ => {
        let [cJ, eJ] = JJ;
        return un(dn(cJ, eJ), ZJ, Mn(eJ))
      })), (JJ => {
        let [ZJ, cJ] = JJ;
        return dn(ZJ, cJ)
      }));
      return (0, In.jsx)(vn, {
        title: eJ("buildAFactory2Game:recipesDigs", {
          seconds: cJ
        }),
        count: nJ.length,
        children: nJ.map((JJ => {
          let [cJ, nJ] = JJ;
          const WJ = dn(cJ, nJ),
            PJ = WJ > ZJ ? WJ : null,
            xJ = Pc[cJ],
            FJ = null === PJ && sJ.has(nJ);
          return (0, In.jsxs)("li", {
            className: Ls()("Baf2Recipe", {
              Locked: null !== PJ,
              Far: wn(PJ, ZJ)
            }),
            children: [FJ && (0, In.jsx)(an, {}), (0, In.jsx)(An, {
              item: cJ,
              amount: 1
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, In.jsx)(An, {
              item: nJ,
              amount: 1
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jn.h)(eJ, nJ)
            }), void 0 !== xJ && (0, In.jsx)("span", {
              className: "Baf2RecipeMore",
              children: eJ("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / xJ)
              })
            }), null !== PJ && (0, In.jsx)(En, {
              tier: PJ
            })]
          }, cJ)
        }))
      })
    }

    function Xn(JJ) {
      var ZJ;
      let {
        def: cJ,
        seconds: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)();
      return (0, In.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, In.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (ZJ = cJ.fuels) && void 0 !== ZJ ? ZJ : []).map((JJ => (0, In.jsx)(An, {
            item: JJ,
            amount: 1
          }, JJ))), (0, In.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, In.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, In.jsx)(as.e, {
              name: "bolt"
            }), sJ("buildAFactory2Game:recipePower", {
              power: UJ(cJ.powerMade),
              seconds: eJ
            })]
          })]
        })
      })
    }

    function Un(JJ) {
      let {
        def: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)();
      return (0, In.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, In.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, In.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, In.jsx)(as.e, {
              name: "bolt"
            }), cJ("buildAFactory2Game:recipeMixer", {
              cryo: tn((0, TJ.F)(ZJ, ZJ.cryoMade), "")
            })]
          })
        })
      })
    }

    function Tn(JJ) {
      let {
        def: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)();
      return (0, In.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, In.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, In.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, In.jsx)(as.e, {
              name: "bolt"
            }), cJ("buildAFactory2Game:recipeCondenser", {
              power: tn((0, TJ.F)(ZJ, ZJ.powerPerOp), ""),
              water: tn((0, TJ.F)(ZJ, ZJ.fluidMade), "")
            })]
          })
        })
      })
    }

    function JW(JJ) {
      let {
        kind: ZJ,
        def: cJ,
        input: eJ,
        tier: sJ,
        noSeeds: nJ = !1
      } = JJ;
      const WJ = String(cJ.opMs / 1e3);
      return cc(cJ) ? (0, In.jsx)(yn, {
        seconds: WJ
      }) : cJ.field ? (0, In.jsx)(Dn, {
        fertilised: null !== eJ
      }) : cJ.table ? (0, In.jsx)(Bn, {
        tier: sJ,
        seconds: WJ
      }) : cJ.recycles ? (0, In.jsxs)(In.Fragment, {
        children: [(0, In.jsx)(rn, {
          tier: sJ,
          seconds: WJ,
          noSeeds: nJ
        }), (0, In.jsx)(mn, {
          tier: sJ,
          seconds: WJ
        })]
      }) : Zc(cJ) ? (0, In.jsx)(fn, {
        tier: sJ,
        seconds: WJ
      }) : void 0 !== cJ.fluidMade ? (0, In.jsx)(Tn, {
        def: cJ
      }) : void 0 !== cJ.cryoMade ? (0, In.jsx)(Un, {
        def: cJ
      }) : void 0 !== cJ.powerMade ? (0, In.jsx)(Xn, {
        def: cJ,
        seconds: WJ
      }) : (0, In.jsx)(ZW, {
        kind: ZJ,
        input: eJ,
        tier: sJ,
        seconds: WJ
      })
    }

    function ZW(JJ) {
      let {
        kind: ZJ,
        input: cJ,
        tier: eJ,
        seconds: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Hs.y)(), WJ = os(), PJ = On(function(JJ) {
        const ZJ = new Map;
        for (const sJ of JJ) {
          var cJ, eJ;
          const JJ = [sJ.output, sJ.outputAmount, sJ.inputAmount, null === (cJ = sJ.bonus) || void 0 === cJ ? void 0 : cJ.item, null === (eJ = sJ.bonus) || void 0 === eJ ? void 0 : eJ.chance].join("|"),
            nJ = ZJ.get(JJ);
          nJ ? nJ.inputs.push(sJ.input) : ZJ.set(JJ, {
            inputs: [sJ.input],
            inputAmount: sJ.inputAmount,
            output: sJ.output,
            outputAmount: sJ.outputAmount,
            bonus: sJ.bonus
          })
        }
        return [...ZJ.values()]
      }(Yn(ZJ, eJ).filter(ic)), (JJ => kn(JJ.output))).filter((JJ => un(kn(JJ.output), eJ, Mn(JJ.output))));
      return (0, In.jsx)(vn, {
        title: nJ("buildAFactory2Game:recipesEach", {
          seconds: sJ
        }),
        count: PJ.length,
        children: PJ.map((JJ => {
          const ZJ = null !== cJ && JJ.inputs.includes(cJ),
            sJ = JJ.inputs.length > 3 ? [ZJ ? cJ : JJ.inputs[0]] : JJ.inputs,
            PJ = kn(JJ.output) > eJ ? kn(JJ.output) : null,
            xJ = null === PJ && WJ.has(JJ.output);
          return (0, In.jsxs)("li", {
            className: Ls()("Baf2Recipe", {
              InUse: ZJ,
              Locked: null !== PJ,
              Far: wn(PJ, eJ)
            }),
            children: [xJ && (0, In.jsx)(an, {}), sJ.map(((ZJ, cJ) => (0, In.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [cJ > 0 && (0, In.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, In.jsx)(An, {
                item: ZJ,
                amount: JJ.inputAmount
              })]
            }, ZJ))), sJ.length < JJ.inputs.length && (0, In.jsx)(bn, {
              label: nJ("buildAFactory2Game:recipeMore", {
                count: String(JJ.inputs.length - sJ.length)
              }),
              names: JJ.inputs.filter((JJ => !sJ.includes(JJ))).map((JJ => (0, Jn.h)(nJ, JJ)))
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, In.jsx)(An, {
              item: JJ.output,
              amount: JJ.outputAmount
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jn.h)(nJ, JJ.output)
            }), JJ.bonus && (0, In.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [nJ("buildAFactory2Game:recipeBonus", {
                percent: Ln(JJ.bonus.chance)
              }), (0, In.jsx)(An, {
                item: JJ.bonus.item,
                amount: 1
              })]
            }), null !== PJ && (0, In.jsx)(En, {
              tier: PJ
            })]
          }, `${JJ.output}|${JJ.inputs[0]}`)
        }))
      })
    }

    function cW(JJ) {
      let {
        taught: ZJ,
        tier: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Hs.y)(), sJ = os(), nJ = On(Object.values(fZ), (JJ => JJ.tier)).filter((JJ => un(JJ.tier, cJ)));
      return (0, In.jsx)(vn, {
        title: eJ("buildAFactory2Game:benchCanMake"),
        count: nJ.length,
        startOpen: !1,
        children: nJ.map((JJ => {
          const nJ = JJ.tier > cJ,
            WJ = !nJ && sJ.has(JJ.output);
          return (0, In.jsxs)("li", {
            className: Ls()("Baf2Recipe", {
              InUse: JJ.output === ZJ,
              Locked: nJ,
              Far: wn(nJ ? JJ.tier : null, cJ)
            }),
            children: [WJ && (0, In.jsx)(an, {}), (0, In.jsx)(An, {
              item: JJ.output,
              amount: JJ.outputAmount
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jn.h)(eJ, JJ.output)
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), JJ.inputs.map((JJ => (0, In.jsx)(An, {
              item: JJ.item,
              amount: JJ.amount
            }, JJ.item))), nJ && (0, In.jsx)(En, {
              tier: JJ.tier
            })]
          }, JJ.output)
        }))
      })
    }
    var eW, sW, nW, WW, PW;
    const xW = kZ.Generator,
      FW = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      iW = 1e3 * (null !== (eW = xW.powerMade) && void 0 !== eW ? eW : 0) / xW.opMs,
      hW = Math.min(...(null !== (sW = xW.fuels) && void 0 !== sW ? sW : []).map((JJ => nc[JJ]))) / 1e3,
      SW = kZ["Volt Engine"],
      RW = 1e3 * (null !== (nW = SW.powerMade) && void 0 !== nW ? nW : 0) / SW.opMs,
      CW = nc[null !== (WW = null === (PW = SW.fuels) || void 0 === PW ? void 0 : PW[0]) && void 0 !== WW ? WW : ""] / 1e3;

    function tW(JJ) {
      let {
        item: ZJ,
        label: cJ,
        value: eJ,
        note: sJ,
        dim: nJ
      } = JJ;
      return (0, In.jsxs)("li", {
        className: Ls()("Baf2PowerRow", {
          Dim: nJ
        }),
        children: [(0, In.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, In.jsx)(vs.b, {
            itemName: ZJ,
            amount: 0
          })
        }), (0, In.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, In.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: cJ
          }), sJ && (0, In.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: sJ
          })]
        }), (0, In.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: eJ
        })]
      })
    }

    function gW(JJ, ZJ, cJ, eJ) {
      var sJ;
      const nJ = void 0 === eJ ? kZ[JJ] : function(JJ, ZJ) {
          if (null === ZJ) return JJ;
          let cJ = rJ.get(ZJ);
          return cJ || (cJ = {
            ...JJ,
            powerPerOp: BJ(JJ, ZJ),
            farmMob: ZJ
          }, rJ.set(ZJ, cJ)), cJ
        }(kZ[JJ], eJ),
        WJ = ZJ && nJ.couplable ? NZ(nJ, cJ) : nJ;
      return 1e3 * (null !== (sJ = WJ.powerPerOp) && void 0 !== sJ ? sJ : 0) / WJ.opMs
    }

    function pW(JJ) {
      var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ;
      let {
        message: FJ
      } = JJ;
      const {
        t: iJ
      } = (0, Hs.y)(), hJ = (JJ, ZJ) => iJ("buildAFactory2Game:powerPerSecond", {
        rate: tn(JJ, ZJ)
      }), [SJ, RJ] = FJ.baf2PowerGenerators, CJ = FJ.baf2PowerGeneratorFuel, tJ = FJ.baf2PowerSunPanels, gJ = null !== (ZJ = FJ.baf2PowerSunShare) && void 0 !== ZJ ? ZJ : 1, pJ = FJ.baf2PowerVaults, qJ = FJ.baf2PowerUsers, [jJ, IJ] = null !== (cJ = FJ.baf2PowerEngines) && void 0 !== cJ ? cJ : [0, 0], wJ = null !== (eJ = FJ.baf2PowerEngineCells) && void 0 !== eJ ? eJ : 0, LJ = null !== (sJ = FJ.baf2PowerPads) && void 0 !== sJ ? sJ : 0, AJ = null !== (nJ = FJ.baf2PowerCharge) && void 0 !== nJ ? nJ : 0, [bJ, EJ] = null !== (WJ = FJ.baf2PowerReactors) && void 0 !== WJ ? WJ : [0, 0], [HJ, aJ] = null !== (PJ = FJ.baf2PowerBatteries) && void 0 !== PJ ? PJ : [0, 0];
      let vJ = iJ("buildAFactory2Game:powerEngineCells", {
        amount: String(wJ)
      });
      wJ > 0 && IJ > 0 && (vJ = iJ("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(wJ),
        time: qn(iJ, wJ * CW / IJ)
      }));
      let zJ = iJ("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(CJ)
      });
      CJ > 0 && RJ > 0 && (zJ = iJ("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(CJ),
        time: qn(iJ, CJ * hW / RJ)
      }));
      const QJ = SJ + jJ + tJ + bJ;
      return (0, In.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, In.jsxs)("section", {
          children: [(0, In.jsxs)("h3", {
            children: [iJ("buildAFactory2Game:powerMaking"), (0, In.jsx)("span", {
              children: hJ(FJ.baf2PowerMadePerS, "+")
            })]
          }), (0, In.jsxs)("ul", {
            children: [0 === QJ && (0, In.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: iJ("buildAFactory2Game:powerNoMakers")
            }), SJ > 0 && (0, In.jsx)(tW, {
              item: "Generator",
              label: `${(0,Jn.h)(iJ,"Generator")} \xd7${SJ}`,
              note: `${iJ("buildAFactory2Game:powerRunning",{amount:String(RJ)})} \xb7 ${zJ}`,
              value: hJ(RJ * iW, "+"),
              dim: 0 === RJ
            }), jJ > 0 && (0, In.jsx)(tW, {
              item: "Volt Engine",
              label: `${(0,Jn.h)(iJ,"Volt Engine")} \xd7${jJ}`,
              note: `${iJ("buildAFactory2Game:powerRunning",{amount:String(IJ)})} \xb7 ${vJ}`,
              value: hJ(IJ * RW, "+"),
              dim: 0 === IJ
            }), tJ > 0 && (0, In.jsx)(tW, {
              item: "Solar Panel",
              label: `${(0,Jn.h)(iJ,"Solar Panel")} \xd7${tJ}`,
              note: iJ(gJ < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: hJ(4 * tJ * gJ, "+")
            }), bJ > 0 && (0, In.jsx)(tW, {
              item: "Reactor Frame",
              label: `${iJ("buildAFactory2Game:powerReactors")} \xd7${bJ}`,
              note: iJ("buildAFactory2Game:powerRunning", {
                amount: String(EJ)
              }),
              value: hJ(null !== (xJ = FJ.baf2PowerReactorPerS) && void 0 !== xJ ? xJ : 0, "+"),
              dim: 0 === EJ
            })]
          })]
        }), (0, In.jsxs)("section", {
          children: [(0, In.jsxs)("h3", {
            children: [iJ("buildAFactory2Game:powerStorage"), (0, In.jsx)("span", {
              children: UJ(FJ.baf2PowerCap)
            })]
          }), (pJ > 0 || HJ > 0) && (0, In.jsxs)("ul", {
            children: [pJ > 0 && (0, In.jsx)(tW, {
              item: "Charge Vault",
              label: `${(0,Jn.h)(iJ,"Charge Vault")} \xd7${pJ}`,
              value: `+${UJ(8e3*pJ)}`
            }), HJ > 0 && (0, In.jsx)(tW, {
              item: "Battery Cell",
              label: `${iJ("buildAFactory2Game:powerBatteries")} \xd7${HJ}`,
              value: `+${UJ(aJ)}`
            })]
          })]
        }), (0, In.jsxs)("section", {
          children: [(0, In.jsxs)("h3", {
            children: [iJ("buildAFactory2Game:powerUsing"), (0, In.jsx)("span", {
              children: hJ(FJ.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, In.jsxs)("ul", {
            children: [0 === qJ.length && 0 === LJ && 0 === AJ && (0, In.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: iJ("buildAFactory2Game:powerNoUsers")
            }), qJ.map((JJ => {
              let [ZJ, cJ, eJ, sJ, nJ = 1, WJ] = JJ, PJ = cJ ? iJ(FW[nJ - 1], {
                name: (0, Jn.h)(iJ, ZJ)
              }) : (0, Jn.h)(iJ, ZJ);
              return void 0 !== WJ && (PJ = iJ("buildAFactory2Game:powerFarmName", {
                name: PJ,
                mob: iJ(NJ(WJ))
              })), (0, In.jsx)(tW, {
                item: ZJ,
                label: `${PJ} \xd7${eJ}`,
                note: iJ("buildAFactory2Game:powerRunning", {
                  amount: String(sJ)
                }),
                value: sJ > 0 ? hJ(sJ * gW(ZJ, cJ, nJ, WJ), "\u2212") : iJ("buildAFactory2Game:powerIdle"),
                dim: 0 === sJ
              }, `${ZJ}|${cJ}|${nJ}|${WJ}`)
            })), LJ > 0 && (0, In.jsx)(tW, {
              item: "Charging Pad",
              label: `${(0,Jn.h)(iJ,"Charging Pad")} \xd7${LJ}`,
              value: iJ("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), AJ > 0 && (0, In.jsx)(tW, {
              item: "Homestead Core",
              label: iJ("buildAFactory2Game:powerCharge"),
              value: hJ(AJ, "\u2212")
            }), FJ.baf2PowerStarved > 0 && (0, In.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, In.jsx)(as.e, {
                name: "triangle-exclamation"
              }), iJ("buildAFactory2Game:powerStarved", {
                amount: String(FJ.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var qW = cJ(5337),
      jW = cJ(1536);
    class IW {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(JJ) {
        this.message = JJ;
        for (const ZJ of this.listeners) ZJ()
      }
      get() {
        return this.message
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
    }
    class wW extends IW {}

    function LW(JJ, ZJ) {
      const cJ = () => {
          const cJ = JJ.get();
          if (!cJ || !ZJ) return cJ;
          const [eJ, sJ, nJ] = cJ.baf2PowerAt;
          return eJ === ZJ[0] && sJ === ZJ[1] && nJ === ZJ[2] ? cJ : null
        },
        [sJ, nJ] = (0, eJ.useState)(cJ);
      return (0, eJ.useEffect)((() => (nJ(cJ()), JJ.subscribe((() => {
        nJ(cJ())
      })))), [JJ, ...null !== ZJ && void 0 !== ZJ ? ZJ : []]), sJ
    }

    function AW(JJ) {
      return {
        stored: JJ.baf2PowerStored,
        cap: JJ.baf2PowerCap,
        madePerS: JJ.baf2PowerMadePerS,
        usedPerS: JJ.baf2PowerUsedPerS
      }
    }

    function bW(JJ) {
      let {
        stored: ZJ,
        cap: cJ
      } = JJ;
      return (0, In.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, In.jsx)("div", {
          style: {
            width: `${Math.min(100,100*ZJ/Math.max(1,cJ))}%`
          }
        })
      })
    }

    function EW(JJ) {
      let {
        figures: ZJ,
        labelled: cJ = !1
      } = JJ;
      const {
        t: eJ
      } = (0, Hs.y)(), sJ = ZJ.madePerS - ZJ.usedPerS, {
        text: nJ,
        draining: WJ
      } = function(JJ, ZJ) {
        let {
          stored: cJ,
          cap: eJ,
          madePerS: sJ,
          usedPerS: nJ
        } = ZJ;
        const WJ = sJ - nJ;
        return cJ >= eJ ? {
          text: JJ("buildAFactory2Game:powerFull"),
          draining: !1
        } : WJ > .05 ? {
          text: JJ("buildAFactory2Game:powerFullIn", {
            time: qn(JJ, (eJ - cJ) / WJ)
          }),
          draining: !1
        } : WJ < -.05 ? {
          text: JJ("buildAFactory2Game:powerEmptyIn", {
            time: qn(JJ, cJ / -WJ)
          }),
          draining: !0
        } : {
          text: JJ("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(eJ, ZJ);
      return (0, In.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, In.jsx)(bW, {
          stored: ZJ.stored,
          cap: ZJ.cap
        }), (0, In.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, In.jsx)("span", {
            children: eJ(cJ ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: UJ(ZJ.stored),
              cap: UJ(ZJ.cap)
            })
          }), (0, In.jsxs)("span", {
            className: Ls()("Baf2PowerNet", {
              Draining: WJ
            }),
            children: [eJ("buildAFactory2Game:powerPerSecond", {
              rate: tn(Math.abs(sJ), sJ < 0 ? "\u2212" : "+")
            }), " \xb7 ", nJ]
          })]
        })]
      })
    }

    function HW(JJ) {
      let {
        stored: ZJ,
        cap: cJ,
        rates: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)();
      return eJ ? (0, In.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, In.jsx)(EW, {
          figures: {
            stored: ZJ,
            cap: cJ,
            madePerS: eJ[0],
            usedPerS: eJ[1]
          },
          labelled: !0
        })
      }) : (0, In.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, In.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, In.jsx)(bW, {
            stored: ZJ,
            cap: cJ
          }), (0, In.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, In.jsx)("span", {
              children: sJ("buildAFactory2Game:powerStoredLabelled", {
                stored: UJ(ZJ),
                cap: UJ(cJ)
              })
            })
          })]
        })
      })
    }

    function aW(JJ) {
      let {
        store: ZJ,
        close: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Hs.y)(), sJ = LW(ZJ);
      return (0, In.jsx)(qW.e, {
        close: cJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, In.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              children: [(0, In.jsx)("h2", {
                id: "baf2PowerTitle",
                children: eJ("buildAFactory2Game:powerTitle")
              }), (0, In.jsx)("p", {
                children: eJ("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, In.jsx)(jW.m, {
              onClick: cJ
            })]
          }), sJ && (0, In.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, In.jsx)(EW, {
              figures: AW(sJ)
            }), (0, In.jsx)(pW, {
              message: sJ
            })]
          })]
        })
      })
    }

    function vW(JJ) {
      var ZJ;
      let {
        kind: cJ,
        def: sJ,
        Ts: nJ,
        power: WJ,
        stored: PJ,
        cap: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, Hs.y)(), iJ = LW(WJ, nJ), [hJ, SJ] = (0, eJ.useState)(!1);
      return (0, In.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, In.jsx)(JW, {
          kind: cJ,
          def: sJ,
          input: null,
          tier: null !== (ZJ = null === iJ || void 0 === iJ ? void 0 : iJ.baf2PowerTier) && void 0 !== ZJ ? ZJ : 1
        }), (0, In.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: FJ("buildAFactory2Game:powerTitle")
        }), iJ && (0, In.jsx)(EW, {
          figures: AW(iJ)
        }), !iJ && (0, In.jsx)(HW, {
          stored: PJ,
          cap: xJ,
          rates: null
        }), iJ && (0, In.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            SJ(!hJ)
          },
          "aria-expanded": hJ,
          children: FJ(hJ ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), iJ && hJ && (0, In.jsx)(pW, {
          message: iJ
        })]
      })
    }
    const zW = 2500,
      QW = 17500,
      VW = `${wJ} `;
    const GW = ["plan", "throttle"];

    function kW(JJ) {
      if (JJ.startsWith(`${HZ} `)) return JJ.slice(0, JJ.lastIndexOf(" "));
      const ZJ = JJ.split(" ");
      return ZJ[0] === iZ && GW.includes(ZJ[4]) ? ZJ.slice(0, 5).join(" ") : null
    }
    class dW {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = JJ, this.now = ZJ, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.anJ = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = ZJ()
      }
      enqueue(JJ) {
        this.queue(JJ, this.nextTicket());
        const ZJ = this.anJ + this.pending.length;
        return this.flush(), ZJ
      }
      track(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const cJ = this.nextTicket();
        if (!ZJ.urgent) return this.queue(JJ, cJ), this.flush(), cJ;
        const {
          supersedes: eJ
        } = ZJ;
        for (let nJ = this.pending.length - 1; nJ >= this.urgent; nJ--) {
          const ZJ = this.pending[nJ];
          (ZJ.command === JJ || null !== eJ && void 0 !== eJ && eJ(ZJ.command)) && (this.pending.splice(nJ, 1), this.markLeft(ZJ.tickets))
        }
        const sJ = this.pending.findIndex((ZJ => {
          let {
            command: cJ
          } = ZJ;
          return cJ === JJ
        }));
        return -1 !== sJ ? this.pending[sJ].tickets.push(cJ) : (this.pending.splice(this.urgent, 0, {
          command: JJ,
          tickets: [cJ]
        }), this.urgent += 1), this.flush(), cJ
      }
      leftAt(JJ) {
        const ZJ = this.leftTimes.get(JJ);
        return void 0 !== ZJ ? ZJ : this.pending.some((ZJ => {
          let {
            tickets: cJ
          } = ZJ;
          return cJ.includes(JJ)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let JJ = !0;
        return () => {
          JJ && (JJ = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(JJ) {
        var ZJ;
        return (null === (ZJ = this.pending.at(-1)) || void 0 === ZJ ? void 0 : ZJ.command) === JJ
      }
      sent() {
        return this.anJ
      }
      clear() {
        for (const {
            tickets: JJ
          }
          of this.pending) this.markLeft(JJ);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(JJ) {
        const ZJ = this.now();
        for (const cJ of JJ) this.leftTimes.set(cJ, ZJ);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(JJ, ZJ) {
        const cJ = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === cJ || void 0 === cJ ? void 0 : cJ.command) === JJ) return void(! function(JJ) {
          return JJ === LJ || JJ.startsWith(`${IJ} `) || JJ.startsWith(`${OJ} `)
        }(JJ) ? cJ.tickets.push(ZJ) : (this.pending.pop(), this.markLeft([...cJ.tickets, ZJ])));
        const eJ = void 0 === cJ ? null : FZ(cJ.command, JJ);
        if (null !== eJ && void 0 !== cJ) return cJ.command = eJ, void cJ.tickets.push(ZJ);
        const sJ = kW(JJ);
        if (null !== sJ && void 0 !== cJ && kW(cJ.command) === sJ) return cJ.command = JJ, void cJ.tickets.push(ZJ);
        if (null !== cJ && void 0 !== cJ && cJ.command.startsWith(VW) && JJ.startsWith(VW)) {
          const eJ = JJ.slice(VW.length);
          if (cJ.command.slice(VW.length).split(",").includes(eJ)) return void cJ.tickets.push(ZJ);
          const sJ = `${cJ.command},${eJ}`;
          if (sJ.length <= 119) return cJ.command = sJ, void cJ.tickets.push(ZJ)
        }
        this.pending.push({
          command: JJ,
          tickets: [ZJ]
        })
      }
      flush() {
        const JJ = this.now();
        for (this.tokens = Math.min(5, this.tokens + (JJ - this.refilledAt) / zW), this.refilledAt = JJ; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.anJ += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: JJ,
            tickets: ZJ
          } = this.pending.shift();
          this.markLeft(ZJ), this.send(JJ)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * zW)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class MW {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new dW(JJ, ZJ)
      }
      send(JJ) {
        return this.queue.enqueue(JJ)
      }
      sent() {
        return this.queue.sent()
      }
      track(JJ, ZJ) {
        return this.queue.track(JJ, ZJ)
      }
      leftAt(JJ) {
        return this.queue.leftAt(JJ)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(JJ) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = ZJ, this.send(JJ), this.islandEdits.count
      }
      syncIslandEdits(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: cJ
        } = this, eJ = ZJ - cJ.lastAtMs < QW;
        cJ.count = eJ ? Math.max(cJ.count, JJ) : JJ
      }
      clear() {
        this.queue.clear()
      }
    }
    const YW = (0, eJ.createContext)(null);

    function uW() {
      const JJ = (0, eJ.useContext)(YW);
      if (!JJ) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return JJ
    }

    function OW(JJ, ZJ) {
      return null !== ZJ && void 0 !== ZJ ? ZJ : 1 === JJ
    }

    function KW(JJ, ZJ) {
      return JJ.every((JJ => {
        var cJ;
        let [eJ, , sJ] = JJ;
        return !OW(sJ, null === (cJ = ZJ.get(eJ)) || void 0 === cJ ? void 0 : cJ.Ih)
      }))
    }

    function lW(JJ, ZJ, cJ) {
      if (0 === JJ.size) return JJ;
      const eJ = new Map(JJ);
      for (const [sJ, nJ] of JJ) {
        const JJ = ZJ.find((JJ => {
          let [ZJ] = JJ;
          return ZJ === sJ
        }));
        (!JJ || nJ.Ih === (1 === JJ[2]) || nJ.atMs < cJ) && eJ.delete(sJ)
      }
      return eJ
    }

    function NW(JJ) {
      var ZJ;
      let {
        Ts: cJ,
        input: sJ,
        drops: nJ,
        seconds: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, Hs.y)(), xJ = uW(), [FJ, iJ] = (0, eJ.useState)(new Map);
      (0, eJ.useEffect)((() => {
        nJ && iJ((JJ => lW(JJ, nJ, Date.now() - QW)))
      }), [nJ]), (0, eJ.useEffect)((() => {
        const JJ = function(JJ, ZJ) {
          let cJ = null;
          for (const {
              atMs: eJ
            }
            of JJ.values()) cJ = null === cJ ? eJ : Math.min(cJ, eJ);
          return null === cJ ? null : cJ + ZJ
        }(FJ, QW);
        if (null === JJ || !nJ) return;
        const ZJ = setTimeout((() => {
          iJ((JJ => lW(JJ, nJ, Date.now() - QW)))
        }), Math.max(0, JJ - Date.now()) + 1);
        return () => {
          clearTimeout(ZJ)
        }
      }), [FJ, nJ]);
      const hJ = yJ(sJ),
        SJ = null !== hJ && null !== nJ && KW(nJ, FJ),
        RJ = function(JJ, ZJ, cJ) {
          return null === JJ || null === ZJ || KW(ZJ, cJ) ? 0 : uJ[MJ[JJ]]
        }(hJ, nJ, FJ);
      return (0, In.jsxs)(vn, {
        title: PJ("buildAFactory2Game:farmDropsTitle", {
          seconds: WJ
        }),
        count: null !== (ZJ = null === nJ || void 0 === nJ ? void 0 : nJ.length) && void 0 !== ZJ ? ZJ : 0,
        children: [RJ > 0 && (0, In.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: PJ("buildAFactory2Game:farmDropsPower", {
            power: String(RJ)
          })
        }), (null === hJ || !nJ) && (0, In.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: PJ("buildAFactory2Game:farmDropsEmpty")
        }), SJ && (0, In.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: PJ("buildAFactory2Game:farmDropsAllVoided")
        }), null !== hJ && (null === nJ || void 0 === nJ ? void 0 : nJ.map((JJ => {
          var ZJ;
          let [eJ, sJ, nJ] = JJ;
          const WJ = sJ < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            hJ = OW(nJ, null === (ZJ = FJ.get(eJ)) || void 0 === ZJ ? void 0 : ZJ.Ih);
          return (0, In.jsxs)("li", {
            className: Ls()("Baf2Recipe Baf2FarmDrop", {
              Voided: !hJ
            }),
            children: [(0, In.jsx)(An, {
              item: eJ,
              amount: 1
            }), (0, In.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jn.h)(PJ, eJ)
            }), (0, In.jsx)("span", {
              className: "Baf2FarmRate",
              children: PJ(WJ, {
                amount: String(sJ)
              })
            }), (0, In.jsx)("button", {
              type: "button",
              className: Ls()("Baf2FarmToggle SmallTextBold", {
                Kept: hJ
              }),
              "aria-pressed": hJ,
              onClick: () => {
                iJ(new Map(FJ).set(eJ, {
                  Ih: !hJ,
                  atMs: Date.now()
                })), xJ.send(function(JJ, ZJ, cJ, eJ) {
                  return `${OJ} ${JJ} ${ZJ} ${cJ} ${eJ}`
                }(cJ[0], cJ[1], cJ[2], eJ))
              },
              children: PJ(hJ ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, eJ)
        })))]
      })
    }
    var yW;
    const DW = String(null !== (yW = kZ.Synthesizer.waterPerOp) && void 0 !== yW ? yW : 0);

    function BW(JJ) {
      let {
        Ts: ZJ,
        taught: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), nJ = uW(), [WJ, PJ] = (0, eJ.useState)(null);
      (0, eJ.useEffect)((() => {
        null !== WJ && cJ === WJ && PJ(null)
      }), [WJ, cJ]);
      const xJ = null !== WJ && void 0 !== WJ ? WJ : cJ;
      let FJ = sJ("buildAFactory2Game:synthPick");
      return null !== xJ && (FJ = sJ("buildAFactory2Game:synthGrows", {
        name: (0, Jn.h)(sJ, xJ),
        input: (0, Jn.h)(sJ, AZ),
        water: DW
      })), (0, In.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, In.jsx)("div", {
          className: Ls()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === xJ
          }),
          children: FJ
        }), (0, In.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: bZ.map(((JJ, cJ) => {
            const eJ = (0, Jn.h)(sJ, JJ),
              WJ = JJ === xJ;
            return (0, In.jsx)("li", {
              children: (0, In.jsx)("button", {
                type: "button",
                className: Ls()("Baf2SynthTile", {
                  Selected: WJ
                }),
                title: eJ,
                "aria-label": eJ,
                "aria-pressed": WJ,
                onClick: () => {
                  WJ || (PJ(JJ), nJ.send(`${HZ} ${ZJ[0]} ${ZJ[1]} ${ZJ[2]} ${cJ}`))
                },
                children: (0, In.jsx)(vs.b, {
                  itemName: JJ,
                  amount: 0
                })
              })
            }, JJ)
          }))
        })]
      })
    }
    const rW = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function mW(JJ) {
      let {
        kind: ZJ,
        tier: cJ,
        coupled: eJ,
        level: sJ,
        slot: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, Hs.y)(), xJ = XJ(MZ);
      if (!eJ && null !== cJ && cJ < xJ) return (0, In.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, In.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, In.jsx)(as.e, {
            name: "lock"
          })
        }), (0, In.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: WJ("buildAFactory2Game:upgradeLocked")
        }), (0, In.jsx)("span", {
          className: "Baf2TierTag",
          children: WJ("buildAFactory2Game:tierTag", {
            tier: String(xJ)
          })
        })]
      });
      const FJ = function(JJ, ZJ) {
          if (PJ() && "Crusher" !== JJ && null !== ZJ) {
            if (fW(uZ, ZJ)) return {
              item: uZ,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (fW(YZ, ZJ)) return {
              item: YZ,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: MZ,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(ZJ, cJ),
        iJ = WJ(eJ ? rW[sJ - 1] : FJ.emptyKey),
        hJ = null !== cJ ? function(JJ, ZJ, cJ, eJ) {
          if (!PJ() || !cJ || "Crusher" === JJ || ZJ < 10) return null;
          const sJ = XJ(uZ);
          if (eJ < 3 && sJ > 1 && (2 === eJ || ZJ >= sJ)) return {
            tier: sJ,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const nJ = XJ(YZ);
          if (1 === eJ && nJ > 1) return {
            tier: nJ,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(ZJ, cJ, eJ, sJ) : null;
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2UpgradeSocket", {
          Fitted: eJ
        }),
        children: [(0, In.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [eJ && nJ, !eJ && (0, In.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, In.jsx)(vs.b, {
              itemName: FJ.item,
              amount: 0
            })
          })]
        }), (0, In.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, In.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: WJ("buildAFactory2Game:upgradeTitle")
          }), (0, In.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: iJ
          }), eJ && sJ >= 2 && "Crusher" === ZJ && (0, In.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: WJ("buildAFactory2Game:couplerCrusherHint")
          }), hJ && null !== cJ && cJ < hJ.tier && (0, In.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, In.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, In.jsx)(as.e, {
                name: "lock"
              })
            }), WJ(hJ.lockedKey), (0, In.jsx)("span", {
              className: "Baf2TierTag",
              children: WJ("buildAFactory2Game:tierTag", {
                tier: String(hJ.tier)
              })
            })]
          }), hJ && null !== cJ && cJ >= hJ.tier && (0, In.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: WJ(hJ.nextKey)
          })]
        })]
      })
    }

    function fW(JJ, ZJ) {
      const cJ = XJ(JJ);
      return cJ > 1 && ZJ >= cJ
    }
    var XW = cJ(38521);
    const UW = (0, TJ.F)(kZ.Condenser, kZ.Condenser.fluidMade),
      TW = .05;
    class oW extends IW {}

    function JP(JJ) {
      return tn(JJ, "")
    }

    function ZP(JJ, ZJ, cJ) {
      return JJ(ZJ ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: cJ
      })
    }

    function cP(JJ, ZJ, cJ, eJ) {
      return cJ <= TW && eJ <= TW ? null : eJ <= TW || cJ <= TW ? ZP(JJ, ZJ, eJ <= TW ? tn(cJ, "+") : tn(eJ, "\u2212")) : JJ(ZJ ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: JP(cJ),
        used: JP(eJ)
      })
    }

    function eP(JJ, ZJ) {
      return Math.min(100, 100 * JJ / Math.max(1, ZJ))
    }

    function sP(JJ) {
      let {
        stored: ZJ,
        cap: cJ,
        netPerS: eJ,
        rates: sJ,
        cryo: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, Hs.y)(), PJ = function(JJ, ZJ, cJ, eJ) {
        return cJ <= 0 ? JJ("buildAFactory2Game:waterNoStorage") : ZJ >= cJ ? JJ("buildAFactory2Game:powerFull") : eJ > TW ? JJ("buildAFactory2Game:powerFullIn", {
          time: qn(JJ, (cJ - ZJ) / eJ)
        }) : eJ < -.05 ? ZJ <= 0 ? JJ("buildAFactory2Game:waterEmpty") : JJ("buildAFactory2Game:powerEmptyIn", {
          time: qn(JJ, ZJ / -eJ)
        }) : JJ("buildAFactory2Game:powerSteady")
      }(WJ, ZJ, cJ, eJ), xJ = cJ > 0 && ZJ < cJ && Math.abs(eJ) <= TW, FJ = WJ(nJ ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), iJ = null !== sJ ? `${sJ} \xb7 ${PJ}` : xJ ? FJ : `${FJ} \xb7 ${PJ}`;
      return (0, In.jsxs)(In.Fragment, {
        children: [(0, In.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, In.jsx)("div", {
            style: {
              width: `${eP(ZJ,cJ)}%`
            }
          })
        }), (0, In.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, In.jsx)("span", {
            children: cJ > 0 && WJ("buildAFactory2Game:powerStored", {
              stored: (0, TJ.N)(ZJ),
              cap: (0, TJ.N)(cJ)
            })
          }), (0, In.jsx)("span", {
            className: Ls()("Baf2WaterNet", {
              Draining: eJ < -.05
            }),
            children: iJ
          })]
        })]
      })
    }

    function nP(JJ) {
      let {
        water: ZJ,
        at: cJ,
        side: eJ = null
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), nJ = uW(), [WJ, PJ, xJ] = ZJ;
      return (0, In.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, In.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, In.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: sJ(null === eJ ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${eJ}`)
          }), (0, In.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              nJ.send(`${TJ.A} ${cJ[0]} ${cJ[1]} ${cJ[2]}${"cryoOut"===eJ?" cryo":""}`)
            },
            children: sJ("buildAFactory2Game:waterDetails")
          })]
        }), (0, In.jsx)(sP, {
          stored: WJ,
          cap: PJ,
          netPerS: xJ,
          rates: ZP(sJ, "cryoOut" === eJ, tn(Math.abs(xJ), xJ < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === eJ
        })]
      })
    }

    function WP(JJ, ZJ) {
      var cJ, eJ, sJ;
      const nJ = !0 === ZJ.baf2WaterCryo,
        WJ = null !== (cJ = null === (eJ = ZJ.baf2WaterMakers.find((JJ => JJ[0] === (nJ ? TJ.c : "Condenser")))) || void 0 === eJ ? void 0 : eJ[1]) && void 0 !== cJ ? cJ : 0,
        PJ = [],
        xJ = (ZJ, cJ, eJ) => {
          ZJ > 0 && PJ.push(JJ(1 === ZJ ? cJ : eJ, {
            count: String(ZJ)
          }))
        };
      return nJ ? xJ(WJ, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : xJ(WJ, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), xJ(null !== (sJ = ZJ.baf2WaterPipes) && void 0 !== sJ ? sJ : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), xJ(ZJ.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), PJ.join(" \xb7 ")
    }

    function PP(JJ, ZJ) {
      if (!0 === ZJ.baf2WaterCryo) return function(JJ, ZJ) {
        const cJ = kZ[TJ.c];
        switch (ZJ.baf2WaterThis) {
          case "pipe":
            return {
              text: JJ("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: JJ("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: JJ("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: JJ("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: JJ("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: JJ("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: JJ("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var eJ;
            const [sJ, nJ] = null !== (eJ = ZJ.baf2WaterThisRates) && void 0 !== eJ ? eJ : [(0, TJ.F)(cJ, cJ.cryoMade), (0, TJ.F)(cJ, cJ.powerPerOp)];
            return !0 === ZJ.baf2WaterDriven ? {
              text: JJ("buildAFactory2Game:cryoThisMixerDriven", {
                rate: JP(sJ)
              }),
              bad: !1
            } : {
              text: JJ("buildAFactory2Game:cryoThisMixer", {
                rate: JP(sJ),
                power: JP(nJ)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: JJ("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(JJ, ZJ);
      const cJ = !0 === ZJ.baf2WaterDriven,
        eJ = kZ.Condenser;
      switch (ZJ.baf2WaterThis) {
        case "pipe":
          return {
            text: JJ("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: JJ("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: JJ("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: JJ("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: JJ("buildAFactory2Game:waterThisTank", {
              tank: (0, TJ.N)(TJ.n),
              cap: (0, TJ.N)(ZJ.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var sJ;
          const [nJ, WJ] = null !== (sJ = ZJ.baf2WaterThisRates) && void 0 !== sJ ? sJ : [UW, (0, TJ.F)(eJ, eJ.powerPerOp)];
          return cJ ? {
            text: JJ("buildAFactory2Game:waterThisCondenserDriven", {
              rate: JP(nJ)
            }),
            bad: !1
          } : {
            text: JJ("buildAFactory2Game:waterThisCondenser", {
              rate: JP(nJ),
              power: JP(WJ)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: JJ("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function xP(JJ, ZJ) {
      const cJ = ZJ.baf2WaterMakers.some((JJ => !0 === JJ[5]));
      if (!0 === ZJ.baf2WaterCryo) {
        const eJ = ZJ.baf2WaterUsedPerS - ZJ.baf2WaterMadePerS,
          sJ = cJ || eJ <= TW ? 0 : (0, TJ.B)(eJ);
        return 0 === sJ ? null : sJ > 1 ? JJ("buildAFactory2Game:cryoNextMixers", {
          mixers: String(sJ)
        }) : JJ("buildAFactory2Game:cryoNextOne")
      }
      const eJ = cJ ? null : function(JJ, ZJ) {
        const cJ = ZJ - JJ;
        return cJ <= TW ? null : Math.ceil(cJ / UW)
      }(ZJ.baf2WaterMadePerS, ZJ.baf2WaterUsedPerS);
      return null === eJ ? null : eJ > 1 ? JJ("buildAFactory2Game:waterNextCondensers", {
        condensers: String(eJ)
      }) : JJ("buildAFactory2Game:waterNextOne")
    }

    function FP(JJ) {
      let {
        item: ZJ,
        label: cJ,
        note: eJ,
        value: sJ,
        dim: nJ,
        bad: WJ
      } = JJ;
      return (0, In.jsxs)("li", {
        className: Ls()("Baf2WaterRow", {
          Dim: nJ,
          Bad: WJ
        }),
        children: [(0, In.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, In.jsx)(vs.b, {
            itemName: ZJ,
            amount: 0
          })
        }), (0, In.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, In.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: cJ
          }), eJ && (0, In.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: eJ
          })]
        }), (0, In.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: sJ
        })]
      })
    }

    function iP(JJ) {
      return XW.j[JJ] ? JJ : "Reactor Port"
    }

    function hP(JJ) {
      let {
        message: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)(), eJ = !0 === ZJ.baf2WaterCryo, sJ = (JJ, ZJ) => ZP(cJ, eJ, tn(JJ, ZJ));
      return (0, In.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, In.jsxs)("section", {
          children: [(0, In.jsxs)("h3", {
            children: [cJ("buildAFactory2Game:waterMakes"), (0, In.jsx)("span", {
              children: sJ(ZJ.baf2WaterMadePerS, "+")
            })]
          }), (0, In.jsxs)("ul", {
            children: [0 === ZJ.baf2WaterMakers.length && (0, In.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: cJ(eJ ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), ZJ.baf2WaterMakers.map((JJ => {
              let [ZJ, eJ, nJ, WJ, PJ, xJ] = JJ;
              const FJ = cJ("buildAFactory2Game:powerRunning", {
                amount: String(nJ)
              });
              let iJ = PJ > 0 ? cJ("buildAFactory2Game:waterMakerPower", {
                running: FJ,
                power: JP(PJ)
              }) : FJ;
              return xJ && (iJ = cJ(0 === nJ && WJ <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, In.jsx)(FP, {
                item: ZJ,
                label: `${(0,Jn.h)(cJ,ZJ)} \xd7${eJ}`,
                note: iJ,
                value: nJ > 0 || xJ && WJ > 0 ? sJ(WJ, "+") : cJ("buildAFactory2Game:powerIdle"),
                dim: 0 === nJ && !xJ,
                bad: xJ
              }, ZJ)
            }))]
          })]
        }), (0, In.jsxs)("section", {
          children: [(0, In.jsxs)("h3", {
            children: [cJ("buildAFactory2Game:waterUses"), (0, In.jsx)("span", {
              children: sJ(ZJ.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, In.jsxs)("ul", {
            children: [0 === ZJ.baf2WaterUsers.length && (0, In.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: cJ(eJ ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), ZJ.baf2WaterUsers.map((JJ => {
              let [ZJ, eJ, nJ, WJ] = JJ;
              const PJ = XW.j[ZJ] ? (0, Jn.h)(cJ, ZJ) : ZJ;
              return (0, In.jsx)(FP, {
                item: iP(ZJ),
                label: eJ > 1 ? `${PJ} \xd7${eJ}` : PJ,
                note: WJ ? cJ("buildAFactory2Game:waterPortFirst") : void 0,
                value: nJ > 0 ? sJ(nJ, "\u2212") : cJ("buildAFactory2Game:powerIdle"),
                dim: 0 === nJ
              }, ZJ)
            }))]
          })]
        })]
      })
    }

    function SP(JJ) {
      var ZJ, cJ, sJ, nJ, WJ;
      let {
        store: PJ,
        close: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, Hs.y)(), iJ = function(JJ) {
        const [ZJ, cJ] = (0, eJ.useState)((() => JJ.get()));
        return (0, eJ.useEffect)((() => (cJ(JJ.get()), JJ.subscribe((() => {
          cJ(JJ.get())
        })))), [JJ]), ZJ
      }(PJ), hJ = null !== (ZJ = null === iJ || void 0 === iJ ? void 0 : iJ.baf2WaterStored) && void 0 !== ZJ ? ZJ : 0, SJ = null !== (cJ = null === iJ || void 0 === iJ ? void 0 : iJ.baf2WaterCap) && void 0 !== cJ ? cJ : 0, RJ = null !== (sJ = null === iJ || void 0 === iJ ? void 0 : iJ.baf2WaterMadePerS) && void 0 !== sJ ? sJ : 0, CJ = null !== (nJ = null === iJ || void 0 === iJ ? void 0 : iJ.baf2WaterUsedPerS) && void 0 !== nJ ? nJ : 0, tJ = null !== (WJ = null === iJ || void 0 === iJ ? void 0 : iJ.baf2WaterNetPerS) && void 0 !== WJ ? WJ : RJ - CJ, gJ = iJ && PP(FJ, iJ), pJ = iJ && xP(FJ, iJ), qJ = !0 === (null === iJ || void 0 === iJ ? void 0 : iJ.baf2WaterCryo);
      return (0, In.jsx)(qW.e, {
        close: xJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, In.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== iJ && SJ <= 0 ? (0, In.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, In.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, In.jsx)(vs.b, {
                  itemName: qJ ? Cc.h : TJ.h,
                  amount: 0
                })
              }), (0, In.jsxs)("div", {
                children: [(0, In.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: FJ(qJ ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), iJ && (0, In.jsx)("p", {
                  children: WP(FJ, iJ)
                })]
              })]
            }), (0, In.jsx)(jW.m, {
              onClick: xJ
            })]
          }), iJ && gJ && (0, In.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, In.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, In.jsx)(sP, {
                stored: hJ,
                cap: SJ,
                netPerS: tJ,
                cryo: qJ,
                rates: cP(FJ, qJ, RJ, CJ)
              })
            }), (0, In.jsx)("div", {
              className: Ls()("Baf2WaterThis", {
                Bad: gJ.bad
              }),
              children: gJ.text
            }), iJ.baf2WaterDriven && (0, In.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, In.jsx)(as.e, {
                name: "bolt"
              }), FJ(qJ ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), pJ && (0, In.jsx)("p", {
              className: "Baf2WaterNext",
              children: pJ
            }), (0, In.jsx)(hP, {
              message: iJ
            })]
          })]
        })
      })
    }
    class RP {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(JJ, ZJ) {
        const cJ = this.get(JJ);
        cJ && null === ZJ.opLeftMs && null === ZJ.fuelLeftMs && ZJ.status === cJ.status ? ZJ = {
          ...ZJ,
          opLeftMs: cJ.opLeftMs,
          fuelLeftMs: cJ.fuelLeftMs,
          burning: cJ.burning
        } : this.updates++, this.pos = JJ, this.view = ZJ;
        for (const eJ of this.listeners) eJ()
      }
      get(JJ) {
        return null !== this.pos && this.pos[0] === JJ[0] && this.pos[1] === JJ[1] && this.pos[2] === JJ[2] ? this.view : null
      }
      forget(JJ) {
        null !== this.get(JJ) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
    }

    function CP(JJ, ZJ, cJ, eJ) {
      return "noFuel" === ZJ && eJ && !sc(kZ[JJ]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === ZJ && !0 === (null === cJ || void 0 === cJ ? void 0 : cJ.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === ZJ && !0 === (null === cJ || void 0 === cJ ? void 0 : cJ.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === ZJ && !0 === (null === cJ || void 0 === cJ ? void 0 : cJ.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === ZJ && !0 === (null === cJ || void 0 === cJ ? void 0 : cJ.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : tP(ZJ, cJ) ? "buildAFactory2Game:machineStatus_noInputShort" : function(JJ, ZJ) {
        const cJ = kZ[JJ];
        if ("noFuel" === ZJ && void 0 !== cJ.fuels) return sc(cJ) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (cJ.mobFarm && ("noInput" === ZJ || "badInput" === ZJ)) return `buildAFactory2Game:machineStatus_${ZJ}MobFarm`;
        if ("outputFull" === ZJ && (void 0 !== cJ.table || cJ.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === ZJ && rZ(cJ)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== cJ.cryoMade && ("noInput" === ZJ || "noOutlet" === ZJ || "fluidFull" === ZJ)) return `buildAFactory2Game:machineStatus_${ZJ}Mixer`;
        return `buildAFactory2Game:machineStatus_${ZJ}`
      }(JJ, ZJ)
    }

    function tP(JJ, ZJ) {
      return "noInput" === JJ && null !== ZJ && void 0 !== ZJ && ZJ.input && ZJ.inputShort ? {
        input: ZJ.input,
        short: ZJ.inputShort
      } : null
    }

    function gP(JJ) {
      return As(JJ) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== JJ.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function pP(JJ) {
      const ZJ = (0, kJ.Oe)(JJ);
      return `Baf2Pane Baf2Pane${ZJ.charAt(0).toUpperCase()}${ZJ.slice(1)}`
    }

    function qP(JJ, ZJ) {
      const [cJ, sJ] = (0, eJ.useState)((() => JJ.get(ZJ)));
      return (0, eJ.useEffect)((() => {
        sJ(JJ.get(ZJ));
        const cJ = JJ.subscribe((() => {
          sJ(JJ.get(ZJ))
        }));
        return () => {
          cJ(), JJ.forget(ZJ)
        }
      }), [JJ, ...ZJ]), cJ
    }

    function jP(JJ, ZJ, cJ, eJ) {
      const sJ = kZ[JJ],
        nJ = ZJ && sJ.couplable ? NZ(sJ, cJ) : sJ,
        WJ = null !== eJ && Zc(nJ) ? function(JJ, ZJ) {
          var cJ;
          return null !== (cJ = null !== ZJ && Zc(JJ) ? Pc[ZJ] : void 0) && void 0 !== cJ ? cJ : JJ.opMs
        }(nJ, xc(eJ)) : nJ.opMs;
      return WJ === nJ.opMs ? nJ : {
        ...nJ,
        opMs: WJ
      }
    }

    function IP(JJ) {
      let {
        running: ZJ,
        opMs: cJ,
        opLeftMs: eJ,
        updateCount: sJ
      } = JJ;
      return (0, In.jsx)("div", {
        className: Ls()("Baf2MachineProgress", {
          Running: ZJ
        }),
        children: (0, In.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: cJ / 1e3 + "s",
            animationDelay: null === eJ ? void 0 : (eJ - cJ) / 1e3 + "s"
          }
        }, sJ)
      })
    }

    function wP(JJ) {
      let {
        running: ZJ,
        leftMs: cJ,
        periodMs: eJ,
        updateCount: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Hs.y)(), WJ = Math.min(Math.max(null !== cJ && void 0 !== cJ ? cJ : 0, 0), eJ), PJ = ZJ && WJ > 0, xJ = nJ("buildAFactory2Game:machineBarFuel");
      return (0, In.jsx)("div", {
        className: Ls()("Baf2FuelBurn", {
          Draining: PJ
        }),
        role: "img",
        title: xJ,
        "aria-label": xJ,
        children: (0, In.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: PJ ? {
            animationDuration: eJ / 1e3 + "s",
            animationDelay: (WJ - eJ) / 1e3 + "s"
          } : {
            transform: `scaleY(${WJ/eJ})`
          }
        }, sJ)
      })
    }

    function LP(JJ, ZJ, cJ) {
      let [eJ, sJ] = cJ;
      const nJ = 1 !== eJ ? Es(ZJ) : null;
      return {
        amount: eJ,
        have: sJ,
        item: JJ(nJ || (0, Jn.d)(ZJ))
      }
    }

    function AP(JJ) {
      return Zc(JJ) ? "buildAFactory2Game:machineBarMining" : cc(JJ) ? "buildAFactory2Game:machineBarCutting" : void 0 !== JJ.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function bP(JJ) {
      var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ, gJ, pJ, qJ, jJ;
      let {
        kind: IJ,
        Ts: wJ,
        store: LJ,
        power: AJ,
        renderSlot: bJ
      } = JJ;
      const {
        t: EJ
      } = (0, Hs.y)(), HJ = qP(LJ, wJ), aJ = kZ[IJ], vJ = null !== (ZJ = null === HJ || void 0 === HJ ? void 0 : HJ.coupled) && void 0 !== ZJ && ZJ, zJ = null !== (cJ = null === HJ || void 0 === HJ ? void 0 : HJ.couplerLevel) && void 0 !== cJ ? cJ : 1, QJ = jP(IJ, vJ, zJ, null !== (eJ = null === HJ || void 0 === HJ || null === (sJ = HJ.dug) || void 0 === sJ ? void 0 : sJ.item) && void 0 !== eJ ? eJ : null), VJ = null !== (nJ = null === HJ || void 0 === HJ ? void 0 : HJ.status) && void 0 !== nJ ? nJ : null, GJ = null !== (WJ = null === HJ || void 0 === HJ ? void 0 : HJ.power) && void 0 !== WJ ? WJ : null, kJ = null !== (PJ = null === HJ || void 0 === HJ ? void 0 : HJ.opLeftMs) && void 0 !== PJ ? PJ : null, dJ = null !== (xJ = null === HJ || void 0 === HJ ? void 0 : HJ.dug) && void 0 !== xJ ? xJ : null, MJ = null !== dJ && Zc(aJ) ? Pc[null !== (FJ = xc(dJ.item)) && void 0 !== FJ ? FJ : ""] : void 0, YJ = void 0 === MJ ? null : 6e4 / MJ, uJ = null !== (iJ = null === HJ || void 0 === HJ ? void 0 : HJ.powerCap) && void 0 !== iJ ? iJ : 4e3, OJ = null !== (hJ = null === HJ || void 0 === HJ ? void 0 : HJ.tier) && void 0 !== hJ ? hJ : null, KJ = void 0 !== QJ.powerMade, lJ = null !== aJ.fuelSlot ? bJ(aJ.fuelSlot) : null, NJ = lZ(aJ), yJ = !vJ && !0 === (null === HJ || void 0 === HJ ? void 0 : HJ.fuelFed), BJ = !vJ && !0 === (null === HJ || void 0 === HJ ? void 0 : HJ.fuelFeeds), rJ = null !== aJ.fuelSlot && !vJ, mJ = null !== (SJ = null === HJ || void 0 === HJ ? void 0 : HJ.fuelLeftMs) && void 0 !== SJ ? SJ : null, fJ = function(JJ, ZJ, cJ) {
        var eJ;
        const sJ = null === ZJ ? void 0 : nc[ZJ];
        return Math.max(null !== (eJ = null !== sJ && void 0 !== sJ ? sJ : cJ) && void 0 !== eJ ? eJ : 0, JJ.opMs)
      }(QJ, null !== (RJ = null === HJ || void 0 === HJ ? void 0 : HJ.burning) && void 0 !== RJ ? RJ : null, mJ), XJ = null !== (CJ = null === HJ || void 0 === HJ ? void 0 : HJ.fuelKeep) && void 0 !== CJ ? CJ : null, UJ = null === VJ ? null : CP(IJ, VJ, HJ, yJ), TJ = null === VJ ? null : tP(VJ, HJ);
      return (0, In.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, In.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, In.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: EJ((0, Jn.d)(IJ))
          }), dJ && (0, In.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [EJ("Tree Cutter" === IJ ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, In.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, In.jsx)(vs.b, {
                itemName: dJ.item,
                amount: 0
              })
            }), (0, In.jsx)(zs.b, {
              text: dJ.name
            })]
          }), null !== YJ && (0, In.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: EJ("buildAFactory2Game:machineDigsFixed", {
              perMin: String(YJ)
            })
          }), (null === HJ || void 0 === HJ ? void 0 : HJ.field) && (0, In.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, In.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, In.jsx)(vs.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), EJ("buildAFactory2Game:machineField", {
              planted: String(HJ.field[0]),
              ripe: String(HJ.field[1])
            })]
          }), (0, In.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, In.jsxs)("div", {
              className: Ls()("Baf2MachineColumn", {
                Baf2Burns: rJ
              }),
              children: [null !== QJ.inputSlot && (0, In.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, In.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: EJ(gP(QJ))
                }), bJ(QJ.inputSlot)]
              }), null !== aJ.fuelSlot && !vJ && (0, In.jsxs)("div", {
                className: Ls()("Baf2MachineSlot", {
                  Baf2FuelFed: yJ
                }),
                children: [(0, In.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [yJ && (0, In.jsx)(as.e, {
                    name: "fire"
                  }), EJ("buildAFactory2Game:machineFuel")]
                }), (0, In.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, In.jsx)(wP, {
                    running: "running" === VJ,
                    leftMs: mJ,
                    periodMs: fJ,
                    updateCount: LJ.updateCount
                  }), lJ]
                })]
              }), null !== aJ.fuelSlot && vJ && (0, In.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, In.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: EJ("buildAFactory2Game:machineFuel")
                }), (0, In.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: EJ("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": EJ("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, In.jsx)(as.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, In.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, In.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: EJ(AP(QJ))
              }), (0, In.jsx)(IP, {
                running: "running" === VJ,
                opMs: QJ.opMs,
                opLeftMs: kJ,
                updateCount: LJ.updateCount
              })]
            }), QJ.outputSlots.length > 0 && (0, In.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, In.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: EJ("buildAFactory2Game:machineOutput")
              }), (0, In.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: QJ.outputSlots.map((JJ => (0, In.jsx)("div", {
                  children: bJ(JJ)
                }, JJ)))
              })]
            }), null !== GJ && KJ && (0, In.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, In.jsx)("div", {
                style: {
                  height: 100 * GJ / uJ + "%"
                }
              })
            })]
          }), rJ && null !== XJ && (0, In.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, In.jsx)(as.e, {
              name: "arrows-rotate"
            }), EJ(cc(QJ) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(XJ)
            })]
          }), (yJ || BJ) && (0, In.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, In.jsx)(as.e, {
              name: "fire"
            }), EJ(yJ ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), aJ.couplable && (0, In.jsx)(mW, {
            kind: IJ,
            tier: OJ,
            coupled: vJ,
            level: zJ,
            slot: NJ === aJ.fuelSlot ? lJ : null !== NJ ? bJ(NJ) : null
          }), null !== GJ && !KJ && !0 === (null === HJ || void 0 === HJ ? void 0 : HJ.reactorPowered) && (0, In.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: EJ("buildAFactory2Game:machineReactorPowered")
          }), null !== GJ && !KJ && !0 !== (null === HJ || void 0 === HJ ? void 0 : HJ.reactorPowered) && (0, In.jsx)(HW, {
            stored: GJ,
            cap: uJ,
            rates: null !== (tJ = null === HJ || void 0 === HJ ? void 0 : HJ.powerRates) && void 0 !== tJ ? tJ : null
          }), (null === HJ || void 0 === HJ ? void 0 : HJ.water) && (0, In.jsx)(nP, {
            water: HJ.water,
            at: wJ,
            side: HJ.cryo ? "waterIn" : null
          }), (null === HJ || void 0 === HJ ? void 0 : HJ.cryo) && (0, In.jsx)(nP, {
            water: HJ.cryo,
            at: wJ,
            side: "cryoOut"
          }), null !== HJ && void 0 !== HJ && HJ.inertCoupler ? (0, In.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: EJ("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Jn.h)(EJ, HJ.inertCoupler)
            })
          }) : null !== UJ && (0, In.jsx)("div", {
            className: Ls()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== VJ
            }),
            children: EJ(UJ, TJ ? LP(EJ, TJ.input, TJ.short) : void 0)
          })]
        }), (0, In.jsxs)("div", {
          className: Ls()("Baf2MachineSide", {
            Baf2SynthSide: rZ(aJ)
          }),
          children: [rZ(aJ) && (0, In.jsx)(BW, {
            Ts: wJ,
            taught: null !== (gJ = null === HJ || void 0 === HJ ? void 0 : HJ.taught) && void 0 !== gJ ? gJ : null
          }, wJ.join(",")), KJ && (0, In.jsx)(vW, {
            kind: IJ,
            def: QJ,
            Ts: wJ,
            power: AJ,
            stored: null !== GJ && void 0 !== GJ ? GJ : 0,
            cap: uJ
          }), DJ(aJ) && (0, In.jsx)(NW, {
            Ts: wJ,
            input: null !== (pJ = null === HJ || void 0 === HJ ? void 0 : HJ.input) && void 0 !== pJ ? pJ : null,
            drops: null !== (qJ = null === HJ || void 0 === HJ ? void 0 : HJ.farm) && void 0 !== qJ ? qJ : null,
            seconds: String(QJ.opMs / 1e3)
          }), !KJ && !DJ(aJ) && !rZ(aJ) && (0, In.jsx)(JW, {
            kind: IJ,
            def: QJ,
            input: null !== (jJ = null === HJ || void 0 === HJ ? void 0 : HJ.input) && void 0 !== jJ ? jJ : null,
            tier: null !== OJ && void 0 !== OJ ? OJ : 1,
            noSeeds: !0 === (null === HJ || void 0 === HJ ? void 0 : HJ.noSeeds)
          })]
        })]
      })
    }

    function EP(JJ, ZJ, cJ, eJ) {
      var sJ;
      const nJ = kZ[JJ],
        WJ = [nJ.inputSlot, nJ.fuelSlot, ...null !== (sJ = nJ.inputSlots) && void 0 !== sJ ? sJ : []].filter((JJ => null !== JJ));
      return {
        render: sJ => {
          let {
            Ts: nJ,
            renderSlot: WJ
          } = sJ;
          return (0, In.jsx)(YW.Provider, {
            value: eJ,
            children: (0, In.jsx)(bP, {
              kind: JJ,
              Ts: nJ,
              store: ZJ,
              power: cJ,
              renderSlot: WJ
            })
          })
        },
        quickMoveRange: WJ.length > 0 ? [Math.min(...WJ), Math.max(...WJ) + 1] : [0, 0],
        className: pP(JJ)
      }
    }
    const HP = "Assembler";

    function aP(JJ) {
      var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
      let {
        Ts: iJ,
        store: hJ,
        renderSlot: SJ
      } = JJ;
      const {
        t: RJ
      } = (0, Hs.y)(), CJ = qP(hJ, iJ), tJ = null !== (ZJ = null === CJ || void 0 === CJ ? void 0 : CJ.tier) && void 0 !== ZJ ? ZJ : 1, gJ = null !== (cJ = null === CJ || void 0 === CJ ? void 0 : CJ.taught) && void 0 !== cJ ? cJ : null, pJ = UZ(HP, {
        coupled: !1,
        taught: gJ
      }), qJ = null !== (eJ = pJ.bench) && void 0 !== eJ ? eJ : null, jJ = null !== (sJ = null === CJ || void 0 === CJ ? void 0 : CJ.status) && void 0 !== sJ ? sJ : null, IJ = null !== (nJ = null === CJ || void 0 === CJ ? void 0 : CJ.power) && void 0 !== nJ ? nJ : null, wJ = null !== (WJ = null === CJ || void 0 === CJ ? void 0 : CJ.powerCap) && void 0 !== WJ ? WJ : 4e3;
      return (0, In.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, In.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, In.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: RJ((0, Jn.d)(HP))
          }), qJ && (0, In.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [RJ("buildAFactory2Game:benchMakes"), (0, In.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, In.jsx)(vs.b, {
                itemName: qJ.output,
                amount: 0
              })
            }), (null === CJ || void 0 === CJ ? void 0 : CJ.taughtName) && (0, In.jsx)(zs.b, {
              text: CJ.taughtName
            }), qJ.outputAmount > 1 && (0, In.jsxs)("span", {
              children: ["\xd7", qJ.outputAmount]
            })]
          }), !qJ && (0, In.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: RJ("buildAFactory2Game:benchTeachHint")
          }), (0, In.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, In.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (PJ = pJ.inputSlots) && void 0 !== PJ ? PJ : []).map(((JJ, ZJ) => {
                const cJ = null === qJ || void 0 === qJ ? void 0 : qJ.inputs[ZJ];
                return (0, In.jsxs)("div", {
                  className: Ls()("Baf2BenchInput", {
                    Spare: !cJ
                  }),
                  children: [(0, In.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [SJ(JJ), cJ && (0, In.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, In.jsx)(vs.b, {
                        itemName: cJ.item,
                        amount: 0
                      })
                    })]
                  }), (0, In.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: cJ ? `\xd7${cJ.amount}` : "\xa0"
                  })]
                }, JJ)
              }))
            }), (0, In.jsx)(IP, {
              running: "running" === jJ,
              opMs: pJ.opMs,
              opLeftMs: null !== (xJ = null === CJ || void 0 === CJ ? void 0 : CJ.opLeftMs) && void 0 !== xJ ? xJ : null,
              updateCount: hJ.updateCount
            }), (0, In.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, In.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: RJ("buildAFactory2Game:machineOutput")
              }), (0, In.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: pJ.outputSlots.map((JJ => (0, In.jsx)("div", {
                  children: SJ(JJ)
                }, JJ)))
              })]
            })]
          }), null !== IJ && (0, In.jsx)(HW, {
            stored: IJ,
            cap: wJ,
            rates: null !== (FJ = null === CJ || void 0 === CJ ? void 0 : CJ.powerRates) && void 0 !== FJ ? FJ : null
          }), null !== jJ && (0, In.jsx)("div", {
            className: Ls()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== jJ
            }),
            children: RJ(CP(HP, jJ, CJ, !1))
          }), qJ && qJ.inputs.length > 1 && (0, In.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: RJ("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, In.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, In.jsx)(cW, {
            taught: gJ,
            tier: tJ
          }), qJ && (0, In.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: RJ("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function vP(JJ) {
      var ZJ;
      const cJ = null !== (ZJ = kZ[HP].inputSlots) && void 0 !== ZJ ? ZJ : [];
      return {
        render: ZJ => {
          let {
            Ts: cJ,
            renderSlot: eJ
          } = ZJ;
          return (0, In.jsx)(aP, {
            Ts: cJ,
            store: JJ,
            renderSlot: eJ
          })
        },
        quickMoveRange: [Math.min(...cJ), Math.max(...cJ) + 1],
        className: pP(HP)
      }
    }
    var zP = cJ(80),
      QP = cJ(1138),
      VP = cJ(3034);
    const GP = 600,
      kP = .5,
      dP = 4,
      MP = 1200,
      YP = 140,
      uP = 100,
      OP = 32,
      KP = 16,
      lP = 100.5,
      NP = 90,
      yP = 1.5,
      DP = 50;

    function BP(JJ) {
      switch (Qc(JJ)) {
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
    const rP = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function mP(JJ) {
      const ZJ = Math.ceil(60 * JJ / uP);
      return {
        fuel: Math.max(OP, ZJ),
        waste: Math.max(KP, ZJ)
      }
    }

    function fP(JJ, ZJ, cJ) {
      const [eJ, sJ, nJ] = [JJ - 2, ZJ - 2, cJ - 2];
      return 2 * (eJ * sJ + sJ * nJ + nJ * eJ) * YP
    }

    function XP(JJ, ZJ, cJ) {
      return Math.max(0, JJ - 2) * Math.max(0, ZJ - 2) * Math.max(0, cJ - 2)
    }

    function UP(JJ, ZJ) {
      const [cJ, eJ, sJ] = JJ, nJ = cJ * eJ * sJ, WJ = new Float32Array(nJ);
      let PJ = 0,
        xJ = 0,
        FJ = 0,
        iJ = 0,
        hJ = 0;
      const SJ = (JJ, nJ, WJ) => JJ < 0 || JJ >= cJ || nJ < 0 || nJ >= eJ || WJ < 0 || WJ >= sJ ? 0 : ZJ[(nJ * sJ + WJ) * cJ + JJ];
      for (let gJ = 0; gJ < eJ; gJ++)
        for (let JJ = 0; JJ < sJ; JJ++)
          for (let eJ = 0; eJ < cJ; eJ++) {
            const nJ = (gJ * sJ + JJ) * cJ + eJ,
              RJ = ZJ[nJ];
            if (1 === RJ) {
              PJ++;
              let ZJ = 0;
              for (const [cJ, sJ, nJ] of rP) {
                const WJ = SJ(eJ + cJ, gJ + sJ, JJ + nJ);
                1 !== WJ && 2 !== WJ || ZJ++
              }
              WJ[nJ] = GP * (1 + kP * Math.min(ZJ, dP)), iJ += WJ[nJ]
            } else if (2 === RJ) xJ++;
            else if (3 === RJ) {
              FJ++;
              rP.some((ZJ => {
                let [cJ, sJ, nJ] = ZJ;
                return 1 === SJ(eJ + cJ, gJ + sJ, JJ + nJ)
              })) && (hJ += MP)
            }
          }
      const RJ = fP(cJ + 2, eJ + 2, sJ + 2),
        CJ = Math.min(iJ, hJ, RJ),
        tJ = PJ > 0 ? iJ * uP / PJ : 0;
      return {
        rods: PJ,
        graphite: xJ,
        channels: FJ,
        fuelHeat: iJ,
        cooling: hJ,
        size: RJ,
        max: CJ,
        vol: nJ,
        powerPerUnit: tJ,
        pelletsPerMin: tJ > 0 ? CJ / tJ * 60 : 0,
        waterPerS: CJ * TJ.k,
        rodHeat: WJ
      }
    }
    const TP = 0,
      oP = 1,
      Jx = 6,
      Zx = 7,
      cx = 8;

    function ex(JJ, ZJ) {
      const [cJ, eJ, sJ] = JJ, nJ = new Uint8Array(cJ * eJ * sJ), WJ = (JJ, nJ, WJ) => JJ < 0 || JJ >= cJ || nJ < 0 || nJ >= eJ || WJ < 0 || WJ >= sJ ? 0 : ZJ[(nJ * sJ + WJ) * cJ + JJ];
      for (let PJ = 0; PJ < eJ; PJ++)
        for (let JJ = 0; JJ < sJ; JJ++)
          for (let eJ = 0; eJ < cJ; eJ++) {
            const xJ = (PJ * sJ + JJ) * cJ + eJ,
              FJ = ZJ[xJ];
            if (1 === FJ) {
              let ZJ = 0;
              for (const [cJ, sJ, nJ] of rP) {
                const xJ = WJ(eJ + cJ, PJ + sJ, JJ + nJ);
                ZJ += 1 === xJ || 2 === xJ ? 1 : 0
              }
              nJ[xJ] = oP + Math.min(ZJ, dP)
            } else if (3 === FJ) {
              const ZJ = rP.some((ZJ => {
                let [cJ, sJ, nJ] = ZJ;
                return 1 === WJ(eJ + cJ, PJ + sJ, JJ + nJ)
              }));
              nJ[xJ] = ZJ ? Jx : Zx
            } else 2 === FJ && (nJ[xJ] = cx)
          }
      return nJ
    }

    function sx(JJ) {
      return JJ.fuelHeat <= JJ.cooling && JJ.fuelHeat <= JJ.size ? "fuel" : JJ.cooling <= JJ.size ? "cooling" : "size"
    }
    const nx = NP;

    function Wx(JJ, ZJ, cJ) {
      return Math.round(JJ * ZJ * cJ * 25e3 * (1 + .25 * (Math.min(JJ, ZJ, cJ) - 2)))
    }

    function Px(JJ) {
      return Math.max(0, Math.min(TJ.e, JJ))
    }

    function xx(JJ, ZJ, cJ) {
      const eJ = ZJ * Px(cJ);
      return JJ <= 0 ? 0 : eJ > 0 ? Math.min(200, 100 * JJ / eJ) : 200
    }

    function Fx(JJ, ZJ) {
      const cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? yP : 1;
      return Math.min(JJ.fuelHeat * cJ, JJ.cooling * Px(ZJ), JJ.size * cJ)
    }

    function ix(JJ) {
      return 2 + JJ / 10
    }
    const hx = "buildAFactory2Game:";

    function Sx(JJ) {
      var ZJ;
      return null !== (ZJ = JJ.baf2RxMood) && void 0 !== ZJ ? ZJ : function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const cJ = [
          ["calm", 50],
          ["warm", nx],
          ["hot", lP]
        ];
        for (const [eJ, sJ] of cJ)
          if (JJ < sJ + (eJ === ZJ ? 3 : 0)) return eJ;
        return "alarm"
      }(JJ.baf2RxHeat)
    }
    const Rx = 120;

    function Cx(JJ) {
      const ZJ = JJ.baf2RxState;
      if ("running" === ZJ && JJ.baf2RxHeat > lP) return {
        label: `${hx}rxState_tooHot`,
        tone: "bad",
        fix: `${hx}rxFix_tooHot`
      };
      switch (ZJ) {
        case "running":
          return {
            label: `${hx}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${hx}rxState_idle`, tone: "off", fix: `${hx}rxFix_idle`
          };
        case "scram":
          return {
            label: `${hx}rxState_scram`, tone: "off", fix: JJ.baf2RxHeat < DP ? `${hx}rxFix_scramCool` : `${hx}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${hx}rxState_${ZJ}`, tone: "off", fix: `${hx}rxFix_${ZJ}`
          };
        case "melted":
          return {
            label: `${hx}rxState_melted`, tone: "bad", fix: `${hx}rxFix_melted`
          };
        default:
          return {
            label: `${hx}rxState_${ZJ}`, tone: "warn", fix: `${hx}rxFix_${ZJ}`
          }
      }
    }

    function tx(JJ) {
      const [ZJ, cJ, eJ] = JJ.baf2RxStats;
      return {
        fuelHeat: ZJ,
        cooling: cJ * (JJ.baf2RxCryo ? Math.max(1, Px(JJ.baf2RxWater / 100)) : 1),
        size: eJ
      }
    }

    function gx(JJ) {
      var ZJ;
      const cJ = "idle" === JJ.baf2RxState || "running" === JJ.baf2RxState && JJ.baf2RxHeat <= lP || "scram" === JJ.baf2RxState && JJ.baf2RxHeat < DP;
      if (0 === (JJ.baf2RxFlags & IZ) || !JJ.baf2RxFormed || !cJ) return null;
      const {
        fuelHeat: eJ,
        cooling: sJ,
        size: nJ
      } = tx(JJ), WJ = Math.min(eJ, sJ, nJ), PJ = sx({
        fuelHeat: eJ,
        cooling: sJ,
        size: nJ
      }), xJ = "cooling" === PJ && !0 === JJ.baf2RxCryoOpen && !JJ.baf2RxCryo, FJ = null !== (ZJ = JJ.baf2RxCells) && void 0 !== ZJ ? ZJ : "", iJ = ("fuel" === PJ || "cooling" === PJ && !0 === JJ.baf2RxCryo) && FJ.length > 0 && !FJ.includes(String(0)), hJ = xJ ? "Cryo" : "scram" === JJ.baf2RxState ? "Off" : "";
      return WJ < 12e3 ? {
        key: `${hx}rxGrow_${iJ?"full":PJ}${hJ}`,
        amount: WJ
      } : null
    }

    function px(JJ, ZJ) {
      return JJ[0] === ZJ[0] && JJ[1] === ZJ[1] && JJ[2] === ZJ[2]
    }

    function qx(JJ) {
      return [...JJ].sort(((JJ, ZJ) => Number(ZJ[2] < ZJ[1]) - Number(JJ[2] < JJ[1])))
    }

    function jx(JJ, ZJ) {
      return ZJ.some((ZJ => {
        let [cJ, eJ] = ZJ;
        return !(eJ <= 0) && ["edge", "cap", "wall", "inside"].some((ZJ => cJ === ne(JJ, ZJ)))
      }))
    }

    function Ix(JJ, ZJ, cJ) {
      const eJ = JJ.baf2RxFuel - JJ.baf2RxPu > 0 ? cJ : 0;
      return {
        full: JJ.baf2RxWaste > ZJ - 3,
        fullInS: eJ > 0 ? Math.max(0, ZJ - JJ.baf2RxWaste) / eJ : null
      }
    }
    const wx = {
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

    function Lx(JJ) {
      return Ax[JJ]
    }
    const Ax = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function bx(JJ) {
      let [ZJ, cJ, eJ] = JJ;
      return Math.ceil(fP(ZJ, cJ, eJ) * TJ.k)
    }

    function Ex(JJ, ZJ) {
      return "battery" === JJ ? ZJ[0] * ZJ[1] * ZJ[2] : function(JJ) {
        let [ZJ, cJ, eJ] = JJ;
        return ZJ * cJ * eJ - Math.max(0, ZJ - 2) * Math.max(0, cJ - 2) * Math.max(0, eJ - 2)
      }(ZJ) - 1
    }

    function Hx(JJ) {
      const ZJ = Math.max(0, JJ);
      if (ZJ < 10) return String(Math.round(10 * ZJ) / 10);
      if (ZJ < 1e4) return Math.round(ZJ).toLocaleString("en-US");
      if (ZJ < 1e6) return `${ZJ<1e5?(Math.floor(ZJ/100)/10).toFixed(1):Math.floor(ZJ/1e3)}k`;
      const cJ = ZJ / 1e6;
      return `${cJ<10?(Math.floor(100*cJ)/100).toFixed(2):cJ<100?(Math.floor(10*cJ)/10).toFixed(1):Math.floor(cJ)}M`
    }

    function ax(JJ) {
      return JJ <= 0 ? "0" : JJ >= 10 ? String(Math.round(JJ)) : JJ.toFixed(JJ >= 1 ? 1 : 2)
    }

    function vx(JJ) {
      const ZJ = Tc(JJ, 0),
        cJ = Tc(JJ, mc(JJ) - 1);
      return {
        lo: [Math.min(ZJ[0], cJ[0]), Math.min(ZJ[1], cJ[1]), Math.min(ZJ[2], cJ[2])],
        hi: [Math.max(ZJ[0], cJ[0]) + 1, Math.max(ZJ[1], cJ[1]) + 1, Math.max(ZJ[2], cJ[2]) + 1]
      }
    }

    function zx(JJ, ZJ, cJ) {
      const eJ = [ZJ[0] - JJ[0], ZJ[1] - JJ[1], ZJ[2] - JJ[2]],
        sJ = [(JJ[0] + ZJ[0]) / 2, (JJ[1] + ZJ[1]) / 2, (JJ[2] + ZJ[2]) / 2],
        nJ = [];
      for (let WJ = 0; WJ < 3; WJ++) {
        const PJ = (WJ + 1) % 3,
          xJ = (WJ + 2) % 3;
        for (const FJ of [JJ[PJ], ZJ[PJ]])
          for (const iJ of [JJ[xJ], ZJ[xJ]]) {
            const JJ = [0, 0, 0],
              ZJ = [cJ, cJ, cJ];
            JJ[WJ] = sJ[WJ], ZJ[WJ] = eJ[WJ] + cJ, JJ[PJ] = FJ, JJ[xJ] = iJ, nJ.push([JJ, ZJ])
          }
      }
      return nJ
    }
    const Qx = "buildAFactory2Game:",
      Vx = [`${Qx}colNorth`, `${Qx}colEast`, `${Qx}colSouth`, `${Qx}colWest`];

    function Gx(JJ, ZJ) {
      const [cJ, eJ, sJ] = JJ.baf2ColAt;
      return `baf2col ${cJ} ${eJ} ${sJ} ${ZJ}`
    }

    function kx(JJ) {
      return function(JJ) {
        if (!Number.isFinite(JJ)) return "";
        const ZJ = Math.max(1, Math.round(JJ));
        if (ZJ < 60) return `${ZJ}s`;
        const cJ = ZJ % 60;
        return 0 === cJ ? ZJ / 60 + "m" : `${Math.floor(ZJ/60)}m ${cJ}s`
      }(function(JJ) {
        const ZJ = We.FOCUS_BY_LASERS[Math.max(0, Math.min(4, JJ))];
        return ZJ > 0 ? We.NOVA_FOCUS / ZJ : 1 / 0
      }(JJ))
    }

    function dx(JJ) {
      const ZJ = Math.abs(Math.round(JJ));
      return ZJ < 1e3 ? Math.round(JJ).toLocaleString("en-US") : ZJ < 1e6 ? `${ZJ<1e5?(JJ/1e3).toFixed(1).replace(/\.0$/,""):Math.round(JJ/1e3)}k` : `${(JJ/1e6).toFixed(ZJ<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Mx(JJ, ZJ, cJ) {
      if (Se(ZJ) >= 0) {
        const ZJ = function(JJ, ZJ) {
          return JJ.find((JJ => {
            let {
              focus: cJ
            } = JJ;
            return cJ[0] === ZJ[0] && cJ[2] === ZJ[2] && (ZJ[1] === cJ[1] || ZJ[1] === cJ[1] - 1)
          }))
        }(JJ, cJ);
        if (!ZJ) return null;
        const sJ = function(JJ) {
          let ZJ = 0,
            cJ = 0;
          for (let eJ = 0; eJ < 4; eJ++) ZJ += JJ.laser[eJ] ? 1 : 0, cJ += JJ.live[eJ] ? 1 : 0;
          return {
            lasers: ZJ,
            live: cJ,
            focusPerS: We.FOCUS_BY_LASERS[cJ],
            drawPerS: We.LASER_DRAW * cJ
          }
        }({
          laser: ZJ.lasers,
          live: ZJ.live
        });
        if (0 === sJ.lasers || "noLasers" === ZJ.state) return {
          key: `${Qx}lookColNoLasers`
        };
        if (0 === sJ.live) return {
          key: `${Qx}lookColOff_blocked`
        };
        if (!(ZJ.on && sJ.live > 0) && ("running" !== (eJ = ZJ.state) && "slowed" !== eJ)) return {
          key: `${Qx}lookColOff_${ZJ.state}`
        };
        if (sJ.live < sJ.lasers) return {
          key: `${Qx}lookColLasersSome`,
          params: {
            lasers: String(sJ.lasers),
            live: String(sJ.live)
          }
        };
        const nJ = ZJ.open.filter(Boolean).length;
        return nJ < 4 ? {
          key: `${Qx}lookColLasersSpots`,
          params: {
            live: String(sJ.live),
            spots: String(nJ),
            time: kx(sJ.live)
          }
        } : {
          key: `${Qx}lookColLasers`,
          params: {
            live: String(sJ.live),
            time: kx(sJ.live)
          }
        }
      }
      var eJ;
      if (!Re(ZJ)) return null;
      const sJ = function(JJ, ZJ) {
        for (const cJ of JJ) {
          const JJ = pe(cJ.focus, [ZJ[0], ZJ[1], ZJ[2]]);
          if (JJ && JJ.NW === We.LASER_D && cJ.lasers[JJ.dir]) return {
            entry: cJ,
            dir: JJ.dir
          }
        }
        return null
      }(JJ, cJ);
      if (!sJ) return {
        key: `${Qx}lookLaserNoCollider`
      };
      const {
        entry: nJ,
        dir: WJ
      } = sJ;
      return nJ.open[WJ] ? nJ.live[WJ] ? {
        key: nJ.on ? `${Qx}lookLaserFiring` : `${Qx}lookLaserReady`
      } : {
        key: `${Qx}lookLaserBlocked`
      } : {
        key: `${Qx}lookLaserClosed`
      }
    }

    function Yx(JJ, ZJ) {
      const cJ = [];
      for (let eJ = 1; eJ < We.LASER_D; eJ++) JJ & 1 << ZJ * (We.LASER_D - 1) + eJ - 1 && cJ.push(eJ);
      return cJ
    }
    const ux = {
      firing: `${Qx}colSlotFiring`,
      ready: `${Qx}colSlotReady`,
      blocked: `${Qx}colSlotBlocked`,
      empty: `${Qx}colSlotEmpty`,
      closed: `${Qx}colSlotClosed`
    };

    function Ox(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const nJ = ss(JJ),
        WJ = ss(ZJ),
        PJ = ss(cJ),
        xJ = PJ.filter(Boolean).length,
        FJ = nJ.filter(Boolean).length,
        iJ = [0, 1, 2, 3].map((JJ => WJ[JJ] ? nJ[JJ] ? PJ[JJ] ? eJ ? "firing" : "ready" : "blocked" : (JJ => Yx(sJ, JJ).length > 0)(JJ) ? "blocked" : "empty" : "closed")),
        hJ = iJ.indexOf("blocked"),
        SJ = hJ < 0 && FJ > 0 ? iJ.indexOf("empty") : -1;
      return iJ.map(((JJ, ZJ) => {
        const cJ = ZJ === hJ ? {
          key: `${Qx}colSlotClear`
        } : ZJ === SJ ? {
          key: `${Qx}colSlotAdd`,
          params: {
            time: kx(Math.min(4, xJ + 1))
          }
        } : null;
        return {
          dir: ZJ,
          tone: JJ,
          title: {
            key: "blocked" !== JJ || nJ[ZJ] ? ux[JJ] : `${Qx}colSlotGap`,
            keys: {
              dir: Vx[ZJ]
            }
          },
          hint: cJ
        }
      }))
    }

    function Kx(JJ) {
      var ZJ;
      return "noPower" === JJ.baf2ColState && JJ.baf2ColRxState ? Cx({
        baf2RxState: JJ.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (ZJ = JJ.baf2ColRxHeat) && void 0 !== ZJ ? ZJ : 0
      }) : null
    }

    function lx(JJ) {
      const ZJ = ss(JJ.baf2ColSpots).filter(Boolean).length,
        cJ = ss(JJ.baf2ColLive);
      let eJ = 0,
        sJ = 0;
      return ss(JJ.baf2ColLasers).forEach(((JJ, ZJ) => {
        JJ && (eJ++, sJ += cJ[ZJ] ? 0 : 1)
      })), sJ > 0 ? {
        key: `${Qx}colSubSome`,
        params: {
          blocked: String(sJ),
          lasers: String(eJ)
        }
      } : ZJ < 4 ? {
        key: `${Qx}colSubSpots`,
        params: {
          lasers: String(eJ),
          spots: String(ZJ)
        }
      } : {
        key: `${Qx}colSub`,
        params: {
          lasers: String(eJ)
        }
      }
    }

    function Nx(JJ) {
      const ZJ = Kx(JJ);
      if ("idle" === JJ.baf2ColRxState && ZJ) return {
        key: `${Qx}colState_noPowerIdle`
      };
      if (ZJ) return {
        key: `${Qx}colState_noPowerReactor`,
        keys: {
          state: ZJ.label
        }
      };
      if ("noInput" !== JJ.baf2ColState) return {
        key: `${Qx}colState_${JJ.baf2ColState}`
      };
      const cJ = String(Math.max(0, We.NOVA_SA - JJ.baf2ColSa)),
        eJ = String(Math.max(0, We.NOVA_GD - JJ.baf2ColGd));
      return "0" !== cJ && "0" !== eJ ? {
        key: `${Qx}colState_noInput`,
        params: {
          sa: cJ,
          gd: eJ
        }
      } : "0" !== cJ ? {
        key: `${Qx}colState_noStarAlloy`,
        params: {
          sa: cJ
        }
      } : "0" !== eJ ? {
        key: `${Qx}colState_noGlowDust`,
        params: {
          gd: eJ
        }
      } : {
        key: `${Qx}colState_running`
      }
    }

    function yx(JJ) {
      return JJ.baf2ColP < 0 ? `${Qx}colNext` : function(JJ) {
        const ZJ = JJ.baf2ColState;
        return JJ.baf2ColP >= 0 && ("blocked" === ZJ || "noLasers" === ZJ || "noPower" === ZJ)
      }(JJ) ? `${Qx}colStalled` : null === Dx(JJ) ? `${Qx}colMaking` : `${Qx}colNovaIn`
    }

    function Dx(JJ) {
      if (JJ.baf2ColP < 0 || JJ.baf2ColWant <= 0) return null;
      const ZJ = JJ.baf2ColFocusPerS * Math.min(1, JJ.baf2ColDraw / JJ.baf2ColWant);
      return ZJ > 0 ? Math.max(0, We.NOVA_FOCUS - JJ.baf2ColP) / ZJ : null
    }

    function Bx(JJ, ZJ) {
      const cJ = [];
      for (let eJ = 1; eJ <= 3; eJ++) {
        const sJ = [JJ[0], JJ[1] - eJ, JJ[2]];
        if (!ZJ(sJ)) return cJ;
        cJ.push(sJ)
      }
      return []
    }

    function rx(JJ, ZJ) {
      const cJ = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let eJ = 0; eJ < 4; eJ++) {
        const sJ = eJ,
          nJ = ge(JJ.focus, sJ, We.LASER_D);
        if (JJ.lasers[eJ] || !JJ.open[eJ] || !ZJ(nJ)) continue;
        const WJ = [];
        for (let cJ = 1; cJ < We.LASER_D; cJ++) {
          const eJ = ge(JJ.focus, sJ, cJ);
          ZJ(eJ) || WJ.push(eJ)
        }
        cJ.supports.push(...Bx(nJ, ZJ)), 0 === WJ.length ? cJ.free.push(nJ) : (cJ.blocked.push(nJ), cJ.gaps.push(...WJ))
      }
      return cJ
    }
    const mx = We.LASER_D - .25,
      fx = 4,
      Xx = 2,
      Ux = 16;
    const Tx = {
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
        blendMode: VP.g.Standard,
        soft: !0
      },
      ox = {
        green: Tx,
        pink: {
          ...Tx,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function JF(JJ, ZJ) {
      const cJ = {
        ...ZJ.params
      };
      for (const [sJ, nJ] of Object.entries(null !== (eJ = ZJ.keys) && void 0 !== eJ ? eJ : {})) {
        var eJ;
        cJ[sJ] = JJ(nJ)
      }
      return cJ
    }
    const ZF = "buildAFactory2Game:",
      cF = 2 * We.LASER_D + 1,
      eF = We.LASER_D;

    function sF(JJ) {
      return JJ(`${ZF}colFocusTip`, {
        need: dx(We.NOVA_FOCUS)
      })
    }

    function nF(JJ, ZJ) {
      return JJ(ZJ.key, JF(JJ, ZJ))
    }

    function WF(JJ) {
      const ZJ = JJ.getStatus();
      return {
        status: ZJ,
        entry: ZJ ? JJ.entryAtRoot(ZJ.baf2ColAt) : void 0
      }
    }

    function PF(JJ, ZJ) {
      return {
        left: 100 * (eF + JJ) / cF + "%",
        top: 100 * (eF + ZJ) / cF + "%"
      }
    }

    function xF(JJ) {
      let {
        status: ZJ,
        entry: cJ
      } = JJ;
      const eJ = ss(ZJ.baf2ColLasers),
        sJ = ss(ZJ.baf2ColSpots),
        nJ = ss(ZJ.baf2ColLive),
        WJ = !0 === (null === cJ || void 0 === cJ ? void 0 : cJ.on),
        PJ = We.LASER_D,
        xJ = [];
      for (let RJ = 0; RJ < 4; RJ++) {
        const [JJ, , ZJ] = te[RJ];
        if (nJ[RJ]) {
          const cJ = 100 * (PJ - 1) / cF,
            eJ = JJ + ZJ > 0 ? 100 * (eF + 1) / cF : 100 * (eF - (PJ - 1)) / cF,
            sJ = 100 * (eF + .35) / cF,
            nJ = 30 / cF,
            FJ = 0 !== JJ ? {
              left: `${eJ}%`,
              width: `${cJ}%`,
              top: `${sJ}%`,
              height: `${nJ}%`
            } : {
              top: `${eJ}%`,
              height: `${cJ}%`,
              left: `${sJ}%`,
              width: `${nJ}%`
            };
          xJ.push((0, In.jsx)("i", {
            className: Ls()("Baf2ColDiagramBeam", {
              Off: !WJ
            }),
            style: FJ
          }, `beam${RJ}`))
        }
        const cJ = eJ[RJ] ? "Baf2ColDiagramLaser" : sJ[RJ] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        xJ.push((0, In.jsx)("i", {
          className: cJ,
          style: PF(JJ * PJ, ZJ * PJ)
        }, `spot${RJ}`))
      }
      for (let RJ = 0; RJ < 4; RJ++) {
        if (eJ[RJ] || !sJ[RJ]) continue;
        const [JJ, , cJ] = te[RJ];
        for (const eJ of Yx(null !== (FJ = ZJ.baf2ColGaps) && void 0 !== FJ ? FJ : 0, RJ)) {
          var FJ;
          xJ.push((0, In.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: PF(JJ * eJ, cJ * eJ)
          }, `gap${RJ},${eJ}`))
        }
      }
      for (const [RJ, , CJ] of null !== (iJ = null === cJ || void 0 === cJ ? void 0 : cJ.blockers) && void 0 !== iJ ? iJ : []) {
        var iJ, hJ, SJ;
        const JJ = RJ - (null !== (hJ = null === cJ || void 0 === cJ ? void 0 : cJ.focus[0]) && void 0 !== hJ ? hJ : 0),
          ZJ = CJ - (null !== (SJ = null === cJ || void 0 === cJ ? void 0 : cJ.focus[2]) && void 0 !== SJ ? SJ : 0);
        xJ.push((0, In.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: PF(JJ, ZJ)
        }, `block${JJ},${ZJ}`))
      }
      return (0, In.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [xJ, (0, In.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function FF(JJ) {
      let {
        status: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)(), eJ = ss(ZJ.baf2ColLive).filter(Boolean).length;
      return (0, In.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, In.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: sF(cJ),
          children: cJ(`${ZF}colLadder`)
        }), (0, In.jsx)("ul", {
          children: [1, 2, 3, 4].map((JJ => (0, In.jsx)("li", {
            className: Ls()({
              On: JJ === eJ
            }),
            children: cJ(`${ZF}colLadderChip`, {
              lasers: String(JJ),
              time: kx(JJ)
            })
          }, JJ)))
        })]
      })
    }

    function iF(JJ) {
      let {
        item: ZJ,
        xx: cJ,
        need: eJ,
        cap: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Hs.y)(), WJ = Math.min(cJ, eJ);
      return (0, In.jsxs)("li", {
        className: Ls()("Baf2ColTile", {
          Short: cJ < eJ
        }),
        children: [(0, In.jsx)(hF, {
          item: ZJ
        }), (0, In.jsx)("b", {
          className: "Baf2ColTileValue",
          children: nJ(`${ZF}colOutOf`, {
            amount: String(WJ),
            cap: String(eJ)
          })
        }), (0, In.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, In.jsx)("i", {
            style: {
              width: 100 * WJ / eJ + "%"
            }
          })
        }), cJ > eJ && (0, In.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: nJ(`${ZF}colIntakeHeld`, {
            amount: String(cJ),
            cap: String(sJ)
          })
        })]
      })
    }

    function hF(JJ) {
      let {
        item: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)();
      return (0, In.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, In.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, In.jsx)(vs.b, {
            itemName: ZJ,
            amount: 0
          })
        }), (0, In.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Jn.h)(cJ, ZJ)
        })]
      })
    }

    function SF(JJ) {
      switch (JJ.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function RF(JJ) {
      var ZJ, cJ, sJ;
      let {
        store: nJ,
        close: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, Hs.y)(), xJ = uW(), {
        status: FJ,
        entry: iJ
      } = function(JJ) {
        const [ZJ, cJ] = (0, eJ.useState)((() => WF(JJ)));
        return (0, eJ.useEffect)((() => (cJ(WF(JJ)), JJ.subscribe((() => {
          cJ(WF(JJ))
        })))), [JJ]), ZJ
      }(nJ), [hJ, SJ] = (0, eJ.useState)(null), RJ = null === FJ || void 0 === FJ ? void 0 : FJ.baf2ColHold;
      (0, eJ.useEffect)((() => {
        SJ(null)
      }), [RJ]);
      const CJ = (0, eJ.useRef)({
          p: -1,
          n: 0
        }),
        tJ = null !== (ZJ = null === FJ || void 0 === FJ ? void 0 : FJ.baf2ColP) && void 0 !== ZJ ? ZJ : -1;
      tJ < CJ.current.p && CJ.current.n++, CJ.current.p = tJ;
      const gJ = (0, eJ.useRef)(null),
        [pJ] = (0, eJ.useState)((() => {
          return (JJ = nJ.heldAtOpen()) === Fe || JJ === ie ? {
            key: `${Qx}colBeltItIn`,
            item: JJ
          } : null;
          var JJ
        }));
      if (!FJ) return null;
      const qJ = FJ.baf2ColMember,
        jJ = FJ.baf2ColP >= 0,
        IJ = function(JJ, ZJ) {
          if (JJ.baf2ColP >= 0 && JJ.baf2ColDraw > 0) {
            const ZJ = JJ.baf2ColWant > 0 ? Math.min(1, JJ.baf2ColDraw / JJ.baf2ColWant) : 0;
            return {
              focus: JJ.baf2ColFocusPerS * ZJ,
              draw: JJ.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === JJ.baf2ColState && ZJ && ZJ.draw > 0 ? {
            ...ZJ,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(FJ, gJ.current);
      gJ.current = IJ.draw > 0 ? IJ : null;
      const wJ = "slowed" === FJ.baf2ColState || "noPower" === FJ.baf2ColState,
        LJ = Dx(FJ),
        AJ = null !== hJ && void 0 !== hJ ? hJ : FJ.baf2ColHold,
        bJ = function(JJ) {
          var ZJ, cJ;
          return "idle" === JJ.baf2ColRxState ? null : null !== (ZJ = null === (cJ = Kx(JJ)) || void 0 === cJ ? void 0 : cJ.fix) && void 0 !== ZJ ? ZJ : null
        }(FJ),
        EJ = null === bJ && null === pJ ? function(JJ) {
          var ZJ;
          const cJ = JJ.baf2ColSentTo;
          if (!cJ) return null;
          const eJ = null !== (ZJ = JJ.baf2ColSentHeld) && void 0 !== ZJ ? ZJ : null;
          return {
            key: null === eJ ? `${Qx}colNovaSentToMachine` : `${Qx}colNovaSentTo`,
            target: cJ,
            xx: eJ
          }
        }(FJ) : null,
        HJ = jJ ? PJ(`${ZF}colFocusOf`, {
          focus: dx(FJ.baf2ColP),
          need: dx(We.NOVA_FOCUS)
        }) : null;
      return (0, In.jsx)(qW.e, {
        close: WJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, In.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, In.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, In.jsx)(vs.b, {
                  itemName: Pe,
                  amount: 0
                })
              }), (0, In.jsxs)("div", {
                children: [(0, In.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Jn.h)(PJ, Pe)
                }), (0, In.jsx)("p", {
                  children: nF(PJ, lx(FJ))
                })]
              })]
            }), (0, In.jsx)(jW.m, {
              onClick: WJ
            })]
          }), (0, In.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, In.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, In.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, In.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: PJ(yx(FJ), {
                    time: null === LJ ? "" : qn(PJ, LJ)
                  })
                }), (0, In.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, In.jsx)("i", {
                    style: {
                      width: (jJ ? 100 * FJ.baf2ColP / We.NOVA_FOCUS : 0) + "%"
                    }
                  }, CJ.current.n)
                }), (0, In.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, In.jsxs)("span", {
                    title: sF(PJ),
                    children: [(0, In.jsx)("b", {
                      children: dx(IJ.focus)
                    }), " ", PJ(`${ZF}colFocusPerS`)]
                  }), (0, In.jsxs)("span", {
                    className: Ls()("Baf2ColDraw", {
                      Short: wJ
                    }),
                    children: [(0, In.jsx)(as.e, {
                      name: "bolt"
                    }), wJ ? PJ(`${ZF}colDrawOf`, {
                      draw: dx(FJ.baf2ColDraw),
                      want: dx(FJ.baf2ColWant)
                    }) : PJ(`${ZF}colPowerPerS`, {
                      rate: dx(IJ.draw)
                    })]
                  }), null !== HJ && (0, In.jsx)("span", {
                    className: "Soft",
                    children: HJ
                  })]
                })]
              }), (0, In.jsx)("p", {
                className: Ls()("Baf2ColState", SF(FJ)),
                children: nF(PJ, Nx(FJ))
              }), null !== bJ && (0, In.jsx)("p", {
                className: "Baf2ColStateFix",
                children: PJ(bJ)
              }), null === bJ && null !== pJ && (0, In.jsx)("p", {
                className: "Baf2ColStateFix",
                children: PJ(pJ.key, {
                  item: (0, Jn.h)(PJ, pJ.item)
                })
              }), EJ && (0, In.jsx)("p", {
                className: "Baf2ColStateFix",
                children: PJ(EJ.key, {
                  target: (0, Jn.h)(PJ, EJ.target),
                  amount: String(null !== (cJ = EJ.xx) && void 0 !== cJ ? cJ : 0)
                })
              }), (0, In.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, In.jsx)(iF, {
                  item: Fe,
                  xx: FJ.baf2ColSa,
                  need: We.NOVA_SA,
                  cap: We.SA_CAP
                }), (0, In.jsx)(iF, {
                  item: ie,
                  xx: FJ.baf2ColGd,
                  need: We.NOVA_GD,
                  cap: We.GD_CAP
                }), (0, In.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, In.jsx)(hF, {
                    item: "Nova Matter"
                  }), (0, In.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: PJ(`${ZF}colNovaHeld`, {
                      amount: String(FJ.baf2ColOut),
                      cap: String(We.OUT_CAP)
                    })
                  }), qJ && (0, In.jsx)(jW.o, {
                    className: "Baf2ColTake",
                    disabled: 0 === FJ.baf2ColOut,
                    onClick: () => {
                      xJ.send(Gx(FJ, "take"))
                    },
                    children: PJ(`${ZF}colTake`)
                  })]
                })]
              }), qJ && (0, In.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": AJ,
                className: Ls()("Baf2ColHold", {
                  On: AJ
                }),
                onClick: JJ => {
                  JJ.detail > 0 && JJ.currentTarget.blur(), SJ(!AJ), xJ.send(Gx(FJ, "hold " + (AJ ? 0 : 1)))
                },
                children: [(0, In.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, In.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, In.jsx)("b", {
                    children: PJ(`${ZF}colHold`)
                  }), (0, In.jsx)("span", {
                    children: PJ(`${ZF}colHoldNote`)
                  })]
                })]
              })]
            }), (0, In.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, In.jsx)(xF, {
                status: FJ,
                entry: iJ
              }), (0, In.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Ox(FJ.baf2ColLasers, FJ.baf2ColSpots, FJ.baf2ColLive, IJ.beamsOn, null !== (sJ = FJ.baf2ColGaps) && void 0 !== sJ ? sJ : 0).map((JJ => (0, In.jsxs)("li", {
                  className: JJ.tone,
                  children: [(0, In.jsx)("b", {
                    children: nF(PJ, JJ.title)
                  }), null !== JJ.hint && (0, In.jsx)("span", {
                    children: nF(PJ, JJ.hint)
                  })]
                }, JJ.dir)))
              }), (0, In.jsx)(FF, {
                status: FJ
              })]
            })]
          })]
        })
      })
    }
    const CF = "buildAFactory2Game:",
      tF = 36e5,
      gF = 864e5;

    function pF(JJ, ZJ, cJ) {
      return Math.max(0, Math.ceil((JJ + ZJ - Math.max(cJ, JJ)) / 1e3))
    }

    function qF(JJ) {
      return JJ.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function jF(JJ) {
      return "Homestead" === JJ
    }

    function IF(JJ) {
      return function(JJ) {
        let ZJ = 0;
        for (const cJ of JJ) {
          const JJ = /^Island ([1-9]\d{0,5})$/.exec(cJ);
          JJ && (ZJ = Math.max(ZJ, Number(JJ[1])))
        }
        return `Island ${ZJ+1}`
      }(JJ.map((JJ => JJ.baf2IslandName)))
    }

    function wF(JJ, ZJ) {
      return function(JJ) {
        return `${CF}islandsBlocked${JJ[0].toUpperCase()}${JJ.slice(1)}`
      }("degraded" === JJ && 0 === ZJ ? "stuck" : JJ)
    }

    function LF(JJ) {
      return JJ.filter((JJ => {
        var ZJ;
        return !JJ.baf2IslandActive && void 0 === JJ.baf2IslandUnreadable && void 0 === (null === (ZJ = JJ.baf2IslandCoop) || void 0 === ZJ ? void 0 : ZJ.baf2CoopState)
      })).length
    }

    function AF(JJ) {
      return "coopMoving" === JJ || "coopUnreachable" === JJ
    }

    function bF(JJ, ZJ) {
      const cJ = ZJ > 0;
      return {
        change: null === JJ && !cJ,
        switch: (null === JJ || "degraded" === JJ || AF(JJ)) && !cJ,
        rename: "loading" !== JJ && "degraded" !== JJ && "stuck" !== JJ
      }
    }

    function EF(JJ, ZJ) {
      return void 0 === JJ || "corrupt" === JJ && ZJ
    }
    const HF = QW;

    function aF(JJ, ZJ, cJ) {
      if (null !== JJ && void 0 !== JJ && JJ.untilGone) {
        var eJ;
        return !("dismiss" === JJ.untilGone && void 0 === (null === (eJ = ZJ.baf2IslandCoop) || void 0 === eJ ? void 0 : eJ.baf2CoopState)) && cJ - JJ.atMs < 32500
      }
      return void 0 !== JJ && cJ - JJ.atMs < HF && ZJ.baf2IslandName === JJ.from
    }
    const vF = QW;

    function zF(JJ) {
      return "core" === (null === JJ || void 0 === JJ ? void 0 : JJ.kind) ? JJ.core : "islands" === (null === JJ || void 0 === JJ ? void 0 : JJ.kind) ? JJ.backToCore : void 0
    }

    function QF(JJ) {
      return `\0${JJ}\0`
    }

    function VF(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const eJ = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const nJ of Object.keys(cJ)) eJ[nJ] = QF(nJ);
      let sJ = Object.keys(eJ).length > 0 ? JJ(ZJ, eJ) : JJ(ZJ);
      for (const [nJ, WJ] of Object.entries(cJ)) sJ = sJ.split(QF(nJ)).join(WJ);
      return sJ
    }

    function GF(JJ, ZJ) {
      return JJ ? ZJ ? "enabled" : "disabled" : "hidden"
    }
    const kF = {
      removed: `${CF}islandsCoopRemoved`,
      deleted: `${CF}islandsCoopDeleted`,
      notReady: `${CF}islandsCoopNotReady`,
      gone: `${CF}islandsCoopGone`
    };

    function dF(JJ) {
      var ZJ;
      return "member" !== (null === (ZJ = JJ.baf2IslandCoop) || void 0 === ZJ ? void 0 : ZJ.baf2CoopRole) && "newer" !== JJ.baf2IslandUnreadable
    }

    function MF(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = JJ.baf2IslandActive,
        PJ = JJ.baf2IslandUnreadable,
        xJ = JJ.baf2IslandCoop,
        FJ = function(JJ, ZJ, cJ) {
          return {
            switch: JJ.switch && void 0 === ZJ,
            delete: JJ.change && EF(ZJ, cJ)
          }
        }(ZJ, PJ, eJ),
        iJ = WJ && void 0 !== xJ && void 0 === xJ.baf2CoopState && "coopUnreachable" === nJ,
        hJ = {
          switch: GF((!WJ || iJ) && void 0 === PJ, iJ || FJ.switch),
          switchLabel: iJ ? "tryAgain" : "switch",
          rename: GF(!0, ZJ.rename),
          delete: GF(!WJ, FJ.delete),
          deleteWaits: !WJ && EF(PJ, eJ),
          people: GF(void 0 !== JJ.baf2IslandInvitable || sJ && WJ && void 0 === PJ && void 0 === xJ, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        SJ = !WJ && FJ.delete;
      if (void 0 === xJ) return cJ ? {
        ...hJ,
        delete: GF(!WJ, !1),
        deleteWaits: !1,
        note: SJ ? {
          key: `${CF}islandsCoopKeepOwn`
        } : null
      } : hJ;
      const RJ = xJ.baf2CoopState,
        CJ = xJ.baf2CoopMembers.length > 1,
        tJ = {
          ...hJ,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== RJ && "member" === xJ.baf2CoopRole) return {
        ...tJ,
        dismiss: GF(!0, ZJ.rename),
        note: {
          key: kF[RJ],
          names: {
            owner: xJ.baf2CoopOwner
          }
        }
      };
      if (void 0 !== RJ) {
        let JJ = {
          key: `${CF}islandsCoopOwnLost`
        };
        return SJ && CJ ? JJ = {
          key: `${CF}islandsCoopDeleteMembers`
        } : SJ && cJ && (JJ = {
          key: `${CF}islandsCoopKeepOwn`
        }), {
          ...tJ,
          delete: GF(!WJ, FJ.delete && !CJ && !cJ),
          deleteWaits: hJ.deleteWaits && !CJ && !cJ,
          note: JJ
        }
      }
      if ("member" === xJ.baf2CoopRole) return {
        ...hJ,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: GF(!0, WJ ? ZJ.switch : ZJ.rename)
      };
      const gJ = xJ.baf2CoopManageHere;
      let pJ = null;
      var qJ;
      gJ || WJ ? SJ && CJ ? pJ = {
        key: `${CF}islandsCoopDeleteMembers`
      } : SJ && cJ && (pJ = {
        key: `${CF}islandsCoopKeepOwn`
      }) : pJ = {
        key: null !== (qJ = xJ.baf2CoopLeft) && void 0 !== qJ && qJ.length ? `${CF}islandsCoopManageThereClaim` : `${CF}islandsCoopManageThere`
      };
      return {
        ...hJ,
        rename: GF(!0, ZJ.rename && gJ),
        delete: GF(!WJ, FJ.delete && !CJ && !cJ),
        deleteWaits: hJ.deleteWaits && !CJ && !cJ,
        people: "enabled",
        peopleLabel: "players",
        unshare: GF(gJ && WJ && !CJ, ZJ.change),
        remove: gJ,
        note: pJ
      }
    }

    function YF(JJ) {
      var ZJ;
      const cJ = JJ.baf2IslandCoop;
      if ("owner" !== (null === cJ || void 0 === cJ ? void 0 : cJ.baf2CoopRole) || void 0 !== cJ.baf2CoopState || null === (ZJ = cJ.baf2CoopLeft) || void 0 === ZJ || !ZJ.length) return null;
      const eJ = JJ.baf2IslandActive && cJ.baf2CoopManageHere;
      return {
        left: cJ.baf2CoopLeft,
        claim: eJ,
        goThere: !eJ && cJ.baf2CoopManageHere
      }
    }

    function uF(JJ) {
      return JJ.baf2CoopMembers.length >= JJ.baf2CoopMax
    }

    function OF(JJ, ZJ, cJ) {
      return void 0 !== JJ && ZJ < JJ.answer && cJ - JJ.atMs < HF
    }
    const KF = "buildAFactory2Game:";

    function lF(JJ, ZJ) {
      return {
        onKeyDown: cJ => {
          cJ.stopPropagation(), cJ.nativeEvent.isComposing || 229 === cJ.nativeEvent.keyCode || ("Enter" === cJ.key ? (cJ.preventDefault(), JJ()) : "Escape" === cJ.key && (cJ.preventDefault(), ZJ()))
        }
      }
    }

    function NF(JJ) {
      return {
        onKeyDown: ZJ => {
          "Escape" !== ZJ.key || ZJ.nativeEvent.isComposing || (ZJ.preventDefault(), ZJ.stopPropagation(), JJ())
        }
      }
    }

    function yF(JJ) {
      JJ.currentTarget.select()
    }

    function DF(JJ, ZJ) {
      (0, eJ.useEffect)((() => {
        var cJ;
        JJ && (null === (cJ = ZJ.current) || void 0 === cJ || cJ.scrollIntoView({
          block: "nearest"
        }))
      }), [JJ, ZJ])
    }

    function BF(JJ) {
      const [ZJ, cJ] = (0, eJ.useState)(null);
      return (0, eJ.useEffect)((() => {
        const ZJ = document.querySelector(".UiRequests"),
          eJ = JJ.current;
        if (!ZJ || !eJ || "undefined" === typeof ResizeObserver) return;
        const sJ = () => {
          const JJ = ZJ.getBoundingClientRect(),
            sJ = eJ.getBoundingClientRect(),
            nJ = eJ.parentElement,
            WJ = nJ && parseFloat(getComputedStyle(nJ).paddingTop) || 0,
            PJ = function(JJ, ZJ, cJ, eJ) {
              if (!JJ || JJ.height <= 0 || JJ.right <= ZJ.left || JJ.left >= ZJ.right) return null;
              const sJ = Math.max(eJ, JJ.bottom + 8);
              return {
                marginTop: Math.round(sJ - eJ),
                maxHeight: Math.max(0, Math.floor(cJ - sJ - eJ))
              }
            }(JJ, sJ, window.innerHeight, WJ);
          cJ((JJ => (null === JJ || void 0 === JJ ? void 0 : JJ.marginTop) === (null === PJ || void 0 === PJ ? void 0 : PJ.marginTop) && (null === JJ || void 0 === JJ ? void 0 : JJ.maxHeight) === (null === PJ || void 0 === PJ ? void 0 : PJ.maxHeight) ? JJ : PJ))
        };
        sJ();
        const nJ = new ResizeObserver(sJ);
        return nJ.observe(ZJ), window.addEventListener("resize", sJ), () => {
          nJ.disconnect(), window.removeEventListener("resize", sJ)
        }
      }), [JJ]), ZJ
    }

    function rF() {
      (0, eJ.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function mF(JJ) {
      (0, eJ.useEffect)((() => {
        var ZJ;
        null === (ZJ = JJ.current) || void 0 === ZJ || ZJ.focus()
      }), [JJ])
    }

    function fF(JJ) {
      const [ZJ, cJ] = (0, eJ.useState)(Date.now);
      return (0, eJ.useEffect)((() => {
        const ZJ = window.setInterval((() => {
          cJ(Date.now())
        }), JJ);
        return () => {
          window.clearInterval(ZJ)
        }
      }), [JJ]), ZJ
    }

    function XF(JJ) {
      let {
        tier: ZJ,
        t: cJ
      } = JJ;
      const {
        kind: eJ,
        short: sJ
      } = gJ(ZJ), nJ = RJ(ZJ, CJ), WJ = cJ(`${KF}${nJ.key}`, {
        ...nJ.params,
        name: cJ(`${KF}${pJ(ZJ).nameKey}`)
      });
      return (0, In.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, In.jsx)("span", {
          className: Ls()("Baf2IslandTierPip", {
            Stage: "tier" !== eJ
          }),
          "aria-hidden": "true",
          children: sJ
        }), WJ]
      })
    }

    function UF(JJ) {
      let {
        note: ZJ,
        className: cJ,
        t: eJ
      } = JJ;
      return (0, In.jsx)("p", {
        className: Ls()("Baf2IslandNote", cJ),
        children: VF(eJ, ZJ.key, ZJ.names, ZJ.params)
      })
    }
    const TF = "buildAFactory2Game:";

    function oF(JJ) {
      let {
        message: ZJ,
        arrivedAtMs: cJ,
        close: sJ,
        leave: nJ
      } = JJ;
      const WJ = uW(),
        {
          t: PJ
        } = (0, Hs.y)(),
        xJ = fF(1e3),
        FJ = (0, eJ.useRef)(null);
      rF(), (0, eJ.useEffect)((() => {
        var JJ;
        null === (JJ = FJ.current) || void 0 === JJ || JJ.focus()
      }), []);
      const iJ = pF(cJ, ZJ.baf2TransferInMs, xJ),
        hJ = cJ + ZJ.baf2TransferInMs - 1e3,
        [SJ, RJ] = (0, eJ.useState)(null);
      (0, eJ.useEffect)((() => {
        const JJ = window.setTimeout((() => {
          RJ(hJ)
        }), Math.max(0, hJ - Date.now()));
        return () => {
          window.clearTimeout(JJ)
        }
      }), [hJ]);
      const CJ = SJ === hJ || xJ >= hJ,
        tJ = ZJ.baf2TransferIsland,
        gJ = ZJ.baf2TransferOwner;
      return (0, In.jsx)(qW.e, {
        close: sJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, In.jsxs)("section", {
          ref: FJ,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              children: [(0, In.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === gJ ? VF(PJ, `${TF}islandsTransferOwn`, {
                  island: tJ
                }) : VF(PJ, `${TF}islandsTransfer`, {
                  island: tJ,
                  owner: gJ
                })
              }), (0, In.jsx)("p", {
                children: CJ ? PJ(`${TF}islandsTransferNow`) : PJ(`${TF}islandsTransferIn`, {
                  time: qn(PJ, iJ)
                })
              })]
            }), (0, In.jsx)(jW.m, {
              ariaLabel: PJ(`${TF}islandsClose`),
              onClick: sJ
            })]
          }), !CJ && (0, In.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, In.jsx)("p", {
              className: "Baf2TransferNote",
              children: PJ(`${TF}islandsTransferNote`)
            }), (0, In.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, In.jsx)(jW.e, {
                onClick: () => {
                  WJ.send("baf2coopstay"), nJ()
                },
                children: PJ(`${TF}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Ji = cJ(1532),
      Zi = cJ(1144),
      ci = cJ.n(Zi);
    const ei = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const si = "buildAFactory2Game:",
      ni = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Wi(JJ, ZJ, cJ) {
      return void 0 === ZJ ? cJ : "string" === typeof ZJ ? ZJ : Array.isArray(ZJ) ? ZJ.map((ZJ => "string" === typeof ZJ ? ZJ : "translationKey" in ZJ ? JJ(ZJ.translationKey) : "")).join("") : JJ(ZJ.translationKey)
    }

    function Pi(JJ) {
      const ZJ = {};
      for (const [cJ, eJ] of Object.entries(null !== JJ && void 0 !== JJ ? JJ : {})) ZJ[cJ] = eJ < 0 ? pn(eJ) : eJ.toLocaleString("en-US");
      return ZJ
    }

    function xi(JJ, ZJ) {
      const cJ = ZJ ? "touch" : "mouse";
      return {
        use: JJ(`${si}lookUse_${cJ}`),
        Use: JJ(`${si}lookUseStart_${cJ}`)
      }
    }
    const Fi = (0, eJ.memo)((function(JJ) {
      let {
        item: ZJ
      } = JJ;
      return (0, In.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, In.jsx)(vs.b, {
          itemName: ZJ,
          amount: 0
        })
      })
    }));

    function ii(JJ) {
      let {
        label: ZJ,
        percent: cJ,
        progress: eJ
      } = JJ;
      return (0, In.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, In.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${ZJ}: ${eJ}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": cJ,
          children: (0, In.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${cJ}%`
            }
          })
        }), (0, In.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: eJ
        })]
      })
    }

    function Si(JJ) {
      let {
        chips: ZJ
      } = JJ;
      return (0, In.jsx)("span", {
        className: "Baf2QuestChips",
        children: ZJ.map((JJ => {
          let [ZJ, cJ, eJ] = JJ;
          const sJ = cJ >= eJ;
          return (0, In.jsxs)("span", {
            className: Ls()("Baf2QuestChip", {
              Met: sJ
            }),
            children: [(0, In.jsx)(Fi, {
              item: ZJ
            }), (0, In.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: sJ ? `\u2713${eJ}` : `${cJ}/${eJ}`
            })]
          }, ZJ)
        }))
      })
    }

    function Ri(JJ, ZJ) {
      const {
        key: cJ,
        params: eJ
      } = RJ(ZJ, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return JJ(`${si}${cJ}`, {
        ...eJ,
        name: JJ(`${si}${pJ(ZJ).nameKey}`)
      })
    }

    function Ci(JJ) {
      let {
        core: ZJ,
        t: cJ
      } = JJ;
      const [eJ, sJ] = ZJ, nJ = sJ > 0 ? Math.floor(100 * eJ / sJ) : 100;
      return (0, In.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": cJ(`${si}questCoreLabel`, {
          have: String(eJ),
          need: String(sJ)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": nJ,
        children: [(0, In.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: cJ(`${si}questCore`, {
            percent: String(nJ)
          })
        }), (0, In.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, In.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${nJ}%`
            }
          })
        })]
      })
    }

    function ti(JJ) {
      let {
        rows: ZJ,
        t: cJ
      } = JJ;
      const eJ = ZJ.filter((JJ => JJ.done)).length;
      return (0, In.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": cJ(`${si}questStepsProgress`, {
          done: String(eJ),
          total: String(ZJ.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": ZJ.length,
        "aria-valuenow": eJ,
        children: ZJ.map((JJ => (0, In.jsx)("span", {
          className: Ls()("Baf2QuestSegment", {
            Done: JJ.done,
            Current: JJ.current
          })
        }, JJ.id)))
      })
    }
    const gi = (0, eJ.memo)(ji, qi);

    function qi(JJ, ZJ) {
      const cJ = cJ => JJ.view.itemNames[cJ] === ZJ.view.itemNames[cJ];
      return JJ.t === ZJ.t && JJ.extra === ZJ.extra && (null === JJ.row.item || cJ(JJ.row.item)) && JJ.row.madeFor.every(cJ) && JJ.row.also.every(cJ) && ci()(JJ.row, ZJ.row)
    }

    function ji(JJ) {
      let {
        row: ZJ,
        view: cJ,
        t: eJ,
        extra: sJ
      } = JJ;
      const {
        isTouchScreen: nJ
      } = (0, qs.n)(["isTouchScreen"]), WJ = ZJ.item ? function(JJ, ZJ, cJ) {
        return 1 !== cJ && ei.has(JJ) ? Es(ZJ) : null
      }(ZJ.key, ZJ.item, ZJ.total) : null, PJ = WJ ? eJ(WJ) : ZJ.item ? Wi(eJ, cJ.itemNames[ZJ.item], ZJ.item) : "", xJ = ZJ.also.map((JJ => Wi(eJ, cJ.itemNames[JJ], JJ))), FJ = xJ.join(", "), iJ = function(JJ, ZJ) {
        var cJ;
        return ZJ.length < 2 ? null !== (cJ = ZJ[0]) && void 0 !== cJ ? cJ : "" : JJ(`${si}listAnd`, {
          rest: ZJ.slice(0, -1).join(JJ(`${si}listComma`)),
          last: ZJ[ZJ.length - 1]
        })
      }(eJ, [PJ, ...xJ]), hJ = eJ(`${si}${ZJ.key}`, {
        ...xi(eJ, nJ),
        ...Pi(ZJ.params),
        item: PJ,
        also: FJ,
        itemList: iJ,
        total: String(ZJ.total)
      }), [SJ, ...RJ] = hJ.split("\n"), CJ = ZJ.total > 1 && !ZJ.done && !ZJ.away;
      return (0, In.jsxs)("li", {
        className: Ls()("Baf2QuestStep", {
          Done: ZJ.done,
          Current: ZJ.current,
          JustFinished: ZJ.justFinished,
          Away: ZJ.away
        }),
        children: [!ZJ.done && null !== ZJ.item && (0, In.jsx)(Fi, {
          item: ZJ.item
        }), (ZJ.done || null === ZJ.item) && (0, In.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: ZJ.done ? "\u2713" : "\u25cb"
        }), (0, In.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, In.jsx)("strong", {
            children: SJ
          }), RJ.length > 0 && (0, In.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: RJ.join(" ")
          }), !ZJ.done && ZJ.madeFor.length > 0 && (0, In.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: eJ("buildAFactory2Game:questRowFor", {
              items: ZJ.madeFor.map((JJ => Wi(eJ, cJ.itemNames[JJ], JJ))).join(" \u2192 ")
            })
          }), CJ && (0, In.jsx)(ii, {
            label: SJ,
            percent: Math.round(100 * ZJ.amount / ZJ.total),
            progress: `${ZJ.amount.toLocaleString("en-US")}/${ZJ.total.toLocaleString("en-US")}`
          }), !ZJ.done && !ZJ.away && ZJ.chips && ZJ.chips.length > 0 && (0, In.jsx)(Si, {
            chips: ZJ.chips
          }), sJ]
        })]
      })
    }
    const Ii = "buildAFactory2Game:",
      wi = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Li = {
        on: `${Ii}tutorialButtonOn`,
        hud: `${Ii}tutorialButtonHud`,
        off: `${Ii}tutorialButtonOff`
      },
      Ai = {
        on: `${Ii}tutorialPickedOn`,
        hud: `${Ii}tutorialPickedHud`,
        off: `${Ii}tutorialPickedOff`
      };
    class bi {
      constructor(JJ, ZJ, cJ) {
        this.commands = JJ, this.quests = ZJ, this.toasts = cJ
      }
      next() {
        const JJ = function(JJ) {
            return VJ[(VJ.indexOf(JJ) + 1) % VJ.length]
          }(this.quests.get().tutorial),
          ZJ = this.quests.setTutorial(JJ);
        this.commands.send(`baf2tutorial ${JJ} ${ZJ}`), this.toasts.show({
          baf2ToastText: [(0, kJ.ne)({
            translationKey: Ai[JJ]
          }, kJ.L.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Ei(JJ, ZJ) {
      let [cJ, eJ] = ZJ;
      return JJ(`${si}${cJ}`, Pi(eJ))
    }

    function Hi(JJ) {
      let [ZJ, cJ] = JJ;
      return ZJ + JSON.stringify(cJ)
    }

    function ai(JJ) {
      let {
        goal: ZJ,
        t: cJ
      } = JJ;
      return ZJ ? (0, In.jsx)("span", {
        className: "Baf2BookGoal",
        children: cJ(`${si}${ZJ}`)
      }) : null
    }

    function vi(JJ) {
      let {
        view: ZJ,
        t: cJ
      } = JJ;
      if (!ZJ.name) return null;
      const eJ = Ns(ZJ.rows);
      return (0, In.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, In.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: cJ(`${si}currentQuest`)
        }), (0, In.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Ei(cJ, ZJ.name)
        }), (0, In.jsx)(ai, {
          goal: ZJ.goal,
          t: cJ
        }), eJ.length > 1 && (0, In.jsx)(ti, {
          rows: eJ,
          t: cJ
        }), (0, In.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: ZJ.rows.map((JJ => (0, In.jsx)(gi, {
            row: JJ,
            view: ZJ,
            t: cJ
          }, JJ.id)))
        }), ZJ.reward && (0, In.jsxs)("span", {
          className: "Baf2BookReward",
          children: [cJ(`${si}questReward`), (0, In.jsx)(Fi, {
            item: ZJ.reward
          }), Wi(cJ, ZJ.itemNames[ZJ.reward], ZJ.reward)]
        })]
      })
    }

    function zi(JJ) {
      let {
        quest: ZJ,
        upcoming: cJ,
        t: eJ
      } = JJ;
      return (0, In.jsxs)("li", {
        className: Ls()("Baf2BookQuest", {
          Done: ZJ[3],
          Upcoming: cJ
        }),
        children: [(0, In.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: ZJ[3] ? "\u2713" : "\u25cb"
        }), (0, In.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, In.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Ei(eJ, ZJ)
          }), (0, In.jsx)(ai, {
            goal: ZJ[2],
            t: eJ
          })]
        })]
      })
    }

    function Qi(JJ) {
      let {
        done: ZJ,
        total: cJ,
        t: eJ
      } = JJ;
      const sJ = cJ > 0 ? Math.round(100 * ZJ / cJ) : 0,
        nJ = eJ(`${si}questBookChapterProgress`, {
          done: String(ZJ),
          total: String(cJ)
        });
      return (0, In.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, In.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": nJ,
          "aria-valuemin": 0,
          "aria-valuemax": cJ,
          "aria-valuenow": ZJ,
          children: (0, In.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${sJ}%`
            }
          })
        }), (0, In.jsx)("span", {
          className: "Baf2BookProgressText",
          children: nJ
        })]
      })
    }

    function Vi(JJ) {
      let {
        view: ZJ,
        tier: cJ,
        quests: eJ,
        t: sJ
      } = JJ;
      const nJ = cJ === ZJ.tier,
        WJ = (null !== eJ && void 0 !== eJ ? eJ : []).filter((JJ => !JJ[4])),
        PJ = (null !== eJ && void 0 !== eJ ? eJ : []).filter((JJ => JJ[4])),
        xJ = WJ.filter((JJ => JJ[3])).length,
        FJ = nJ && ZJ.name ? Hi(ZJ.name) : null,
        iJ = WJ.findIndex((JJ => !JJ[3] && Hi(JJ) === FJ));
      return (0, In.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, In.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, In.jsx)("h3", {
            children: Ri(sJ, cJ)
          }), WJ.length > 0 && (0, In.jsx)(Qi, {
            done: xJ,
            total: WJ.length,
            t: sJ
          }), nJ && ZJ.core && (0, In.jsx)(Ci, {
            core: ZJ.core,
            t: sJ
          })]
        }), (0, In.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === eJ && nJ && (0, In.jsx)(vi, {
            view: ZJ,
            t: sJ
          }), WJ.map(((JJ, cJ) => cJ === iJ ? (0, In.jsx)(vi, {
            view: ZJ,
            t: sJ
          }, Hi(JJ)) : (0, In.jsx)(zi, {
            quest: JJ,
            upcoming: !JJ[3],
            t: sJ
          }, Hi(JJ))))]
        }), nJ && ZJ.side && (0, In.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, In.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: sJ(`${si}questSide`)
          }), (0, In.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Ei(sJ, ZJ.side.name)
          }), (0, In.jsx)(ai, {
            goal: ZJ.side.goal,
            t: sJ
          }), (0, In.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, In.jsx)(gi, {
              row: ZJ.side.row,
              view: ZJ,
              t: sJ
            })
          })]
        }), PJ.length > 0 && (0, In.jsxs)(In.Fragment, {
          children: [(0, In.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: sJ(`${si}questBookSidesDone`)
          }), (0, In.jsx)("ol", {
            className: "Baf2BookQuests",
            children: PJ.map((JJ => (0, In.jsx)(zi, {
              quest: JJ,
              upcoming: !1,
              t: sJ
            }, Hi(JJ))))
          })]
        })]
      })
    }

    function Gi(JJ) {
      var ZJ, cJ, nJ;
      let {
        store: WJ,
        tutorial: PJ,
        close: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, Hs.y)(), hJ = (0, Ji.h)(ds, WJ.get()), SJ = null !== (ZJ = hJ.tier) && void 0 !== ZJ ? ZJ : 1, [RJ, CJ] = (0, eJ.useState)(null), pJ = (null === RJ || void 0 === RJ ? void 0 : RJ.at) === SJ ? RJ.tier : SJ, qJ = (0, eJ.useRef)(null), jJ = null !== hJ.chapters;
      (0, eJ.useEffect)((() => {
        var JJ;
        qJ.current && (qJ.current.scrollTop = 0);
        const ZJ = null === (JJ = qJ.current) || void 0 === JJ ? void 0 : JJ.querySelector(".Baf2BookQuest.Current");
        if (qJ.current && ZJ) {
          const JJ = ZJ.getBoundingClientRect().bottom - qJ.current.getBoundingClientRect().bottom;
          JJ > 0 && (qJ.current.scrollTop += Math.min(JJ, ZJ.getBoundingClientRect().top - qJ.current.getBoundingClientRect().top))
        }
      }), [pJ, jJ]);
      const IJ = null === (cJ = hJ.chapters) || void 0 === cJ ? void 0 : cJ.find((JJ => {
        let [ZJ] = JJ;
        return ZJ === pJ
      }));
      return (0, In.jsx)(qW.e, {
        close: xJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, In.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: ni,
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: FJ(`${si}questBookTitle`)
            }), (0, In.jsx)(jW.o, {
              className: "Baf2BookTutorialButton",
              disabled: !hJ.tutorialKnown,
              ariaLabel: FJ(Li[hJ.tutorial]),
              title: FJ(Li[hJ.tutorial]),
              onClick: () => {
                PJ.next()
              },
              children: (0, In.jsx)(as.e, {
                name: wi[hJ.tutorial]
              })
            }), (0, In.jsx)(jW.m, {
              onClick: xJ
            })]
          }), (0, In.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": FJ(`${si}questBookChapters`),
            "data-pad-initial-area": !0,
            children: sJ.slice(0, iJ()).map(((JJ, ZJ) => {
              const cJ = ZJ + 1,
                {
                  kind: eJ,
                  short: sJ
                } = gJ(cJ),
                nJ = tJ(cJ, SJ),
                WJ = nJ ? FJ(`${si}coreAtomicHidden`) : Ri(FJ, cJ);
              return (0, In.jsx)("li", {
                children: (0, In.jsx)("button", {
                  type: "button",
                  className: Ls()({
                    Stage: "tier" !== eJ,
                    Atomic: "atomic" === eJ,
                    Current: cJ === SJ,
                    Selected: cJ === pJ
                  }),
                  disabled: cJ > SJ,
                  "aria-pressed": cJ === pJ,
                  "aria-label": WJ,
                  title: nJ ? void 0 : WJ,
                  onClick: () => {
                    CJ({
                      tier: cJ,
                      at: SJ
                    })
                  },
                  children: nJ ? "?" : sJ
                })
              }, JJ.nameKey)
            }))
          }), (0, In.jsxs)("div", {
            ref: qJ,
            className: "Baf2BookBody",
            children: [Ks(hJ) && pJ === SJ && (0, In.jsx)("p", {
              className: "Baf2BookEmpty",
              children: FJ(`${si}questBookAllDone`)
            }), (0, In.jsx)(Vi, {
              view: hJ,
              tier: pJ,
              quests: null !== (nJ = null === IJ || void 0 === IJ ? void 0 : IJ[1]) && void 0 !== nJ ? nJ : null,
              t: FJ
            })]
          })]
        })
      })
    }
    const ki = "buildAFactory2Game:";

    function di(JJ) {
      let {
        tiers: ZJ,
        from: cJ,
        tier: eJ,
        shown: sJ,
        GR: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, Hs.y)(), PJ = ZJ.map(((JJ, ZJ) => {
        const PJ = cJ + ZJ,
          {
            kind: xJ,
            short: FJ
          } = gJ(PJ),
          iJ = tJ(PJ, eJ);
        return (0, In.jsx)("li", {
          children: (0, In.jsx)("button", {
            type: "button",
            className: Ls()({
              Stage: "tier" !== xJ,
              Silhouette: iJ,
              Reached: PJ <= eJ,
              Current: PJ === eJ,
              Next: PJ === eJ + 1,
              Selected: PJ === sJ
            }),
            disabled: iJ,
            "aria-pressed": PJ === sJ,
            "aria-label": iJ ? WJ(`${ki}coreAtomicHidden`) : void 0,
            title: iJ ? void 0 : WJ(`${ki}${JJ.nameKey}`),
            onClick: () => {
              nJ(PJ)
            },
            children: iJ ? "?" : FJ
          })
        }, JJ.nameKey)
      }));
      return (0, In.jsx)(In.Fragment, {
        children: PJ
      })
    }

    function Mi(JJ) {
      let {
        id: ZJ,
        label: cJ,
        tiers: eJ,
        from: sJ,
        ...nJ
      } = JJ;
      return (0, In.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, In.jsx)("span", {
          id: ZJ,
          className: "Baf2CoreLadderLabel",
          children: cJ
        }), (0, In.jsx)("ol", {
          "aria-labelledby": ZJ,
          children: (0, In.jsx)(di, {
            ...nJ,
            tiers: eJ,
            from: sJ
          })
        })]
      })
    }

    function Yi(JJ) {
      const {
        t: ZJ
      } = (0, Hs.y)(), cJ = sJ.findIndex((JJ => void 0 !== JJ.stage)), eJ = sJ.findIndex((JJ => void 0 !== JJ.reactorTier)), nJ = cJ < 0 ? sJ : sJ.slice(0, cJ), WJ = cJ < 0 ? [] : sJ.slice(cJ, eJ < 0 ? void 0 : eJ), xJ = eJ < 0 || !PJ() ? [] : sJ.slice(eJ);
      return (0, In.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, In.jsx)(Mi, {
          ...JJ,
          id: "baf2CoreTiersLabel",
          label: ZJ(`${ki}coreTiersLabel`),
          tiers: nJ,
          from: 1
        }), WJ.length > 0 && (0, In.jsx)(Mi, {
          ...JJ,
          id: "baf2CoreStagesLabel",
          label: ZJ(`${ki}coreStagesLabel`),
          tiers: WJ,
          from: cJ + 1
        }), xJ.length > 0 && (0, In.jsx)(Mi, {
          ...JJ,
          id: "baf2CoreAtomicLabel",
          label: ZJ(`${ki}coreAtomicLabel`),
          tiers: xJ,
          from: eJ + 1
        })]
      })
    }
    const ui = "buildAFactory2Game:";

    function Oi(JJ) {
      let {
        item: ZJ,
        itemNames: cJ,
        children: eJ
      } = JJ;
      return (0, In.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, In.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, In.jsx)(vs.b, {
            itemName: ZJ,
            amount: 0
          })
        }), (0, In.jsx)(zs.b, {
          text: cJ[ZJ]
        }), eJ]
      })
    }

    function Ki(JJ) {
      const ZJ = new Map;
      for (const {
          block: eJ
        }
        of JJ.newDeposits) {
        var cJ;
        ZJ.set(eJ, (null !== (cJ = ZJ.get(eJ)) && void 0 !== cJ ? cJ : 0) + 1)
      }
      return [...ZJ]
    }

    function li(JJ) {
      let {
        value: ZJ,
        label: cJ,
        more: eJ
      } = JJ;
      return (0, In.jsxs)("li", {
        children: [(0, In.jsx)("strong", {
          children: ZJ
        }), (0, In.jsx)("span", {
          children: cJ
        }), eJ > 0 && (0, In.jsxs)("em", {
          children: ["+", eJ]
        })]
      })
    }

    function Ni(JJ) {
      let {
        items: ZJ,
        itemNames: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), [nJ, WJ] = (0, eJ.useState)(null), PJ = null !== nJ && ZJ.includes(nJ) ? nJ : null;
      return (0, In.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, In.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: sJ(`${ui}coreRewardUnlocks`)
        }), (0, In.jsx)("ul", {
          children: ZJ.map((JJ => (0, In.jsx)("li", {
            children: (0, In.jsx)("button", {
              type: "button",
              className: Ls()("Baf2PanelIcon", {
                Picked: JJ === PJ
              }),
              title: (0, Jn.h)(sJ, JJ),
              "aria-label": (0, Jn.h)(sJ, JJ),
              "aria-pressed": JJ === PJ,
              onClick: () => {
                WJ(JJ === PJ ? null : JJ)
              },
              children: (0, In.jsx)(vs.b, {
                itemName: JJ,
                amount: 0
              })
            })
          }, JJ)))
        }), (0, In.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== PJ && (0, In.jsxs)(In.Fragment, {
            children: [(0, In.jsx)(zs.b, {
              text: cJ[PJ]
            }), " \xb7 ", (0, In.jsx)(zs.b, {
              text: cJ[zJ(PJ)]
            })]
          }), null === PJ && sJ(`${ui}coreRecipeTap`)]
        })]
      })
    }

    function yi(JJ) {
      var ZJ, cJ;
      let {
        def: eJ,
        tier: sJ,
        itemNames: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, Hs.y)(), PJ = sJ > 1 ? pJ(sJ - 1) : void 0, xJ = Math.round(2 * eJ.islandRadius), FJ = PJ ? Math.round(2 * PJ.islandRadius) : xJ, iJ = sJ >= 3 ? we(sJ) : null;
      return (0, In.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, In.jsxs)("ul", {
          className: Ls()("Baf2CoreStats", {
            Four: null !== iJ
          }),
          children: [(0, In.jsx)(li, {
            value: `${xJ}\xd7${xJ}`,
            label: WJ(`${ui}coreStatIsland`),
            more: xJ - FJ
          }), (0, In.jsx)(li, {
            value: String(eJ.machineAllowance),
            label: WJ(`${ui}coreStatMachines`),
            more: eJ.machineAllowance - (null !== (ZJ = null === PJ || void 0 === PJ ? void 0 : PJ.machineAllowance) && void 0 !== ZJ ? ZJ : eJ.machineAllowance)
          }), (0, In.jsx)(li, {
            value: String(eJ.beltAllowance),
            label: WJ(`${ui}coreStatBelts`),
            more: eJ.beltAllowance - (null !== (cJ = null === PJ || void 0 === PJ ? void 0 : PJ.beltAllowance) && void 0 !== cJ ? cJ : eJ.beltAllowance)
          }), null !== iJ && (0, In.jsx)(li, {
            value: String(iJ),
            label: WJ(`${ui}coreStatStorage`),
            more: iJ - (PJ ? we(sJ - 1) : iJ)
          })]
        }), eJ.reward && (0, In.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, In.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: WJ(`${ui}coreRewardItem`)
          }), (0, In.jsx)(Oi, {
            item: eJ.reward,
            itemNames: nJ
          })]
        }), eJ.newDeposits.length > 0 && (0, In.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, In.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: WJ(eJ.newDeposits.length > 1 ? `${ui}coreRewardDeposits` : `${ui}coreRewardDeposit`)
          }), Ki(eJ).map((JJ => {
            let [ZJ, cJ] = JJ;
            return (0, In.jsx)(Oi, {
              item: ZJ,
              itemNames: nJ,
              children: cJ > 1 && ` \xd7${cJ}`
            }, ZJ)
          }))]
        }), eJ.unlocks.length > 0 && (0, In.jsx)(Ni, {
          items: eJ.unlocks,
          itemNames: nJ
        }), (0, In.jsx)(Di, {
          tier: sJ
        })]
      })
    }

    function Di(JJ) {
      let {
        tier: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)(), eJ = Cs[ZJ];
      if (!eJ) return null;
      const sJ = Rs(ZJ, 0, 0).barrierMax !== Rs(ZJ - 1, 0, 0).barrierMax;
      return (0, In.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, In.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, In.jsx)(vs.b, {
            itemName: sJ ? Ps.Chestplate : Ws,
            amount: 0
          })
        }), cJ(`${ui}gearPerkLine`, {
          perk: cJ(`${ui}${eJ}`)
        })]
      })
    }

    function Bi(JJ, ZJ) {
      return null === JJ ? ZJ : JJ.value
    }

    function ri(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === JJ || cJ - JJ.atMs >= eJ ? null : sJ(JJ.value, ZJ) ? JJ.armed ? null : JJ : JJ.armed ? JJ : {
        ...JJ,
        armed: !0
      }
    }

    function mi(JJ, ZJ) {
      const cJ = ZJ.filter((ZJ => {
        var cJ;
        return !1 !== (null === (cJ = JJ.get(ZJ)) || void 0 === cJ ? void 0 : cJ.value)
      }));
      for (const [eJ, sJ] of JJ) sJ.value && !ZJ.includes(eJ) && cJ.push(eJ);
      return cJ
    }

    function fi(JJ, ZJ, cJ, sJ) {
      const [nJ, WJ] = (0, eJ.useState)((() => new Map)), PJ = () => {
        WJ((ZJ => function(JJ, ZJ, cJ, eJ) {
          var sJ;
          let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            WJ = null;
          for (const [PJ, xJ] of JJ) {
            const sJ = ri(xJ, ZJ(PJ), cJ, eJ, nJ);
            sJ !== xJ && (WJ ??= new Map(JJ), null === sJ ? WJ.delete(PJ) : WJ.set(PJ, sJ))
          }
          return null !== (sJ = WJ) && void 0 !== sJ ? sJ : JJ
        }(ZJ, JJ, Date.now(), cJ, sJ)))
      };
      (0, eJ.useEffect)((() => {
        PJ()
      }), [ZJ, cJ]), (0, eJ.useEffect)((() => {
        if (0 === nJ.size) return;
        const JJ = Math.min(...[...nJ.values()].map((JJ => JJ.atMs))),
          ZJ = setTimeout(PJ, Math.max(0, JJ + cJ - Date.now()) + 1);
        return () => {
          clearTimeout(ZJ)
        }
      }), [nJ, ZJ, cJ]);
      return [nJ, (ZJ, cJ) => {
        WJ((eJ => {
          const nJ = new Map(eJ);
          return nJ.set(ZJ, function(JJ, ZJ, cJ) {
            return {
              value: JJ,
              atMs: cJ,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(JJ, ZJ)
            }
          }(cJ, JJ(ZJ), Date.now(), sJ)), nJ
        }))
      }]
    }
    const Xi = "buildAFactory2Game:";

    function Ui(JJ) {
      let {
        message: ZJ,
        itemNames: cJ
      } = JJ;
      const sJ = uW(),
        {
          t: nJ
        } = (0, Hs.y)(),
        [WJ, PJ] = (0, eJ.useState)(!1),
        [xJ, FJ] = function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QW;
          const [cJ, eJ] = fi((ZJ => JJ.includes(ZJ)), JJ, ZJ, Object.is);
          return [mi(cJ, JJ), eJ]
        }(ZJ.baf2CoreBankPaused),
        iJ = new Set(xJ),
        hJ = [...ZJ.baf2CoreBanked];
      for (const eJ of iJ) hJ.some((JJ => {
        let [ZJ] = JJ;
        return ZJ === eJ
      })) || hJ.push([eJ, 0]);
      return 0 === hJ.length ? null : (0, In.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, In.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": WJ,
          onClick: () => {
            PJ(!WJ)
          },
          children: [(0, In.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: nJ(`${Xi}coreBankedLater`)
          }), (0, In.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: hJ.map((JJ => {
              let [ZJ, cJ] = JJ;
              const eJ = iJ.has(ZJ);
              return (0, In.jsxs)("span", {
                className: Ls()({
                  Paused: eJ
                }),
                title: eJ ? nJ(`${Xi}coreBankPausedTag`) : void 0,
                children: [(0, In.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, In.jsx)(vs.b, {
                    itemName: ZJ,
                    amount: 0
                  })
                }), cJ, eJ && (0, In.jsx)(as.e, {
                  name: "pause"
                })]
              }, ZJ)
            }))
          }), (0, In.jsx)(as.e, {
            name: WJ ? "angle-up" : "angle-down"
          })]
        }), WJ && (0, In.jsxs)(In.Fragment, {
          children: [(0, In.jsx)("ul", {
            children: hJ.map((JJ => {
              let [ZJ, eJ] = JJ;
              const WJ = iJ.has(ZJ);
              return (0, In.jsxs)("li", {
                children: [(0, In.jsxs)(Oi, {
                  item: ZJ,
                  itemNames: cJ,
                  children: [(0, In.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: eJ
                  }), WJ && (0, In.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: nJ(`${Xi}coreBankPausedTag`)
                  })]
                }), (0, In.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, In.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === eJ,
                    onClick: () => {
                      sJ.send(`baf2corewithdraw ${eJ} ${ZJ}`)
                    },
                    children: nJ(`${Xi}coreTake`)
                  }), (0, In.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      sJ.send(`${IJ} ${ZJ}`), FJ(ZJ, !WJ)
                    },
                    children: nJ(WJ ? `${Xi}coreBankResume` : `${Xi}coreBankStop`)
                  })]
                })]
              }, ZJ)
            }))
          }), (0, In.jsx)("p", {
            className: "Baf2CoreHint",
            children: nJ(`${Xi}coreBankNote`)
          })]
        })]
      })
    }
    const Ti = "buildAFactory2Game:";

    function oi(JJ) {
      const ZJ = Math.max(0, Math.floor(JJ));
      return `${Math.floor(ZJ/60)}:${String(ZJ%60).padStart(2,"0")}`
    }

    function Jh(JJ) {
      let {
        item: ZJ
      } = JJ;
      return (0, In.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, In.jsx)(vs.b, {
          itemName: ZJ,
          amount: 0
        })
      })
    }

    function Zh() {
      return (0, In.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, In.jsx)(as.e, {
          name: "bolt"
        })
      })
    }

    function ch(JJ) {
      let {
        charge: ZJ,
        hint: cJ,
        itemNames: eJ
      } = JJ;
      const sJ = uW(),
        {
          t: nJ
        } = (0, Hs.y)(),
        [WJ, PJ, xJ, FJ, iJ, hJ, SJ] = ZJ,
        [RJ, CJ] = function(JJ) {
          var ZJ;
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QW,
            eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [sJ, nJ] = fi((() => JJ), JJ, cJ, eJ);
          return [Bi(null !== (ZJ = sJ.get("")) && void 0 !== ZJ ? ZJ : null, JJ), JJ => {
            nJ("", JJ)
          }]
        }(SJ),
        tJ = RJ === SJ ? hJ : !RJ,
        gJ = FJ >= iJ,
        pJ = WJ.find((JJ => {
          let [, ZJ, cJ] = JJ;
          return cJ < .9 * ZJ
        }));
      let qJ = `${Ti}coreChargeWaiting`,
        jJ = {};
      return gJ ? qJ = `${Ti}coreChargeDone` : RJ ? qJ = `${Ti}coreChargeStopped` : tJ && cJ ? (qJ = `${Ti}${cJ[0]}`, jJ = {
        item: (0, Jn.h)(nJ, cJ[1])
      }) : tJ && pJ ? (qJ = `${Ti}coreChargeShort`, jJ = {
        item: (0, Jn.h)(nJ, pJ[0])
      }) : tJ && PJ > 0 && !xJ ? qJ = `${Ti}coreChargePower` : tJ && (qJ = `${Ti}coreChargeRunning`), (0, In.jsxs)("div", {
        className: Ls()("Baf2CoreCharge", {
          Waiting: !tJ && !gJ,
          Done: gJ
        }),
        children: [(0, In.jsxs)("h4", {
          children: [nJ(`${Ti}coreChargeTitle`), (0, In.jsx)("span", {
            children: nJ(`${Ti}coreChargeProgress`, {
              done: oi(FJ),
              need: oi(iJ)
            })
          })]
        }), (0, In.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, In.jsx)("div", {
            style: {
              width: 100 * Math.min(FJ, iJ) / iJ + "%"
            }
          })
        }), (0, In.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [WJ.map((JJ => {
            var ZJ;
            let [cJ, sJ, WJ] = JJ;
            const PJ = WJ >= .9 * sJ;
            return (0, In.jsxs)("li", {
              className: Ls()({
                Done: PJ,
                Short: tJ && !PJ
              }),
              children: [(0, In.jsx)(Jh, {
                item: cJ
              }), (0, In.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, In.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, In.jsx)(zs.b, {
                    text: null !== (ZJ = eJ[cJ]) && void 0 !== ZJ ? ZJ : cJ
                  }), (0, In.jsx)("span", {
                    children: nJ(`${Ti}coreChargeItem`, {
                      now: String(WJ),
                      need: String(sJ)
                    })
                  })]
                }), (0, In.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, In.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*WJ/sJ)}%`
                    }
                  })
                })]
              })]
            }, cJ)
          })), PJ > 0 && (0, In.jsxs)("li", {
            className: Ls()("Baf2CoreChargePower", {
              Short: tJ && !xJ
            }),
            children: [(0, In.jsx)(Zh, {}), (0, In.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, In.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, In.jsx)("span", {
                  children: nJ(`${Ti}coreChargePowerRow`, {
                    power: UJ(PJ)
                  })
                })
              })
            })]
          })]
        }), (0, In.jsx)("p", {
          className: "Baf2CoreHint",
          children: nJ(qJ, jJ)
        }), !gJ && (tJ || RJ) && (0, In.jsx)("button", {
          type: "button",
          className: Ls()("Baf2CoreChargeToggle", {
            Stopped: RJ
          }),
          onClick: () => {
            sJ.send(LJ), CJ(!RJ)
          },
          children: nJ(RJ ? `${Ti}coreChargeRestart` : `${Ti}coreChargeStop`)
        })]
      })
    }

    function eh(JJ) {
      let {
        charge: ZJ,
        reached: cJ,
        itemNames: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)();
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2CoreCharge", {
          Done: cJ
        }),
        children: [(0, In.jsxs)("h4", {
          children: [sJ(`${Ti}coreChargeTitle`), (0, In.jsx)("span", {
            children: sJ(`${Ti}coreChargeSpecTime`, {
              time: oi(ZJ.seconds)
            })
          })]
        }), (0, In.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [ZJ.items.map((JJ => {
            var ZJ;
            let {
              item: nJ,
              amount: WJ
            } = JJ;
            return (0, In.jsxs)("li", {
              className: Ls()({
                Done: cJ
              }),
              children: [(0, In.jsx)(Jh, {
                item: nJ
              }), (0, In.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, In.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, In.jsx)(zs.b, {
                    text: null !== (ZJ = eJ[nJ]) && void 0 !== ZJ ? ZJ : nJ
                  }), (0, In.jsx)("span", {
                    children: sJ(`${Ti}coreChargeSpecItem`, {
                      need: String(WJ)
                    })
                  })]
                })
              })]
            }, nJ)
          })), ZJ.powerPerS > 0 && (0, In.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, In.jsx)(Zh, {}), (0, In.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, In.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, In.jsx)("span", {
                  children: sJ(`${Ti}coreChargePowerRow`, {
                    power: UJ(ZJ.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const sh = "buildAFactory2Game:";

    function nh(JJ) {
      let {
        def: ZJ,
        reached: cJ,
        banked: eJ,
        itemNames: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Hs.y)();
      return (0, In.jsx)("ul", {
        className: "Baf2CoreCost",
        children: ZJ.cost.map((JJ => {
          let {
            item: ZJ,
            amount: WJ
          } = JJ;
          const PJ = cJ ? 0 : eJ(ZJ);
          return (0, In.jsx)("li", {
            children: (0, In.jsx)(Oi, {
              item: ZJ,
              itemNames: sJ,
              children: (0, In.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: PJ > 0 ? nJ(`${sh}coreBankedFor`, {
                  amount: String(PJ),
                  total: String(WJ)
                }) : `\xd7${WJ}`
              })
            })
          }, ZJ)
        }))
      })
    }

    function Wh(JJ, ZJ) {
      if (ZJ >= iJ()) return JJ(`${sh}coreMaxTier`);
      const cJ = FJ[ZJ + 1];
      return cJ && !cJ.startsWith("upgradeCore") ? JJ(`${sh}coreGateQuest`, {
        quest: JJ(`${sh}quest_${cJ}`)
      }) : JJ(`${sh}coreGateClosed`)
    }

    function Ph() {
      const {
        t: JJ
      } = (0, Hs.y)(), ZJ = uW(), cJ = (0, eJ.useRef)(null), sJ = (0, eJ.useRef)(Date.now());
      return DF(!0, cJ), (0, In.jsx)("div", {
        ref: cJ,
        className: "Baf2CoreGrow",
        children: (0, In.jsx)(jW.o, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - sJ.current >= 600 && ZJ.send(jJ)
          },
          children: JJ(`${sh}coreGrow`)
        })
      })
    }

    function xh(JJ) {
      let {
        message: ZJ,
        itemNames: cJ,
        next: eJ
      } = JJ;
      const sJ = uW(),
        {
          t: nJ
        } = (0, Hs.y)(),
        WJ = ZJ.baf2CoreTier,
        PJ = ZJ.baf2CoreReady,
        xJ = ZJ.baf2CoreNeeds.filter((JJ => {
          let [, ZJ, cJ, eJ] = JJ;
          return eJ > 0 && ZJ < cJ
        })),
        FJ = ZJ.baf2CoreNeeds.every((JJ => {
          let [, ZJ, cJ] = JJ;
          return ZJ >= cJ
        })),
        iJ = ZJ.baf2CoreKeep;
      return (0, In.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, In.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [PJ && (0, In.jsx)(Ph, {}), (0, In.jsx)("h3", {
            children: nJ(`${sh}coreBring`)
          }), (0, In.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: ZJ.baf2CoreNeeds.map((JJ => {
              let [ZJ, eJ, WJ, PJ] = JJ;
              return (0, In.jsxs)("li", {
                className: Ls()({
                  Done: eJ >= WJ
                }),
                children: [(0, In.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, In.jsx)(vs.b, {
                    itemName: ZJ,
                    amount: 0
                  })
                }), (0, In.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, In.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, In.jsx)(zs.b, {
                      text: cJ[ZJ]
                    }), (0, In.jsxs)("span", {
                      children: [eJ, "/", WJ]
                    })]
                  }), (0, In.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, In.jsx)("div", {
                      style: {
                        width: 100 * eJ / WJ + "%"
                      }
                    }), PJ > 0 && (0, In.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * PJ / WJ + "%"
                      }
                    })]
                  })]
                }), PJ > 0 && eJ < WJ && (0, In.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    sJ.send(`${wJ} ${ZJ}`)
                  },
                  children: nJ(`${sh}coreDeposit`, {
                    amount: String(PJ)
                  })
                })]
              }, ZJ)
            }))
          }), ZJ.baf2CoreCharge && (0, In.jsx)(ch, {
            charge: ZJ.baf2CoreCharge,
            hint: ZJ.baf2CoreChargeHint,
            itemNames: cJ
          }), !PJ && xJ.length > 1 && (0, In.jsx)(jW.o, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              sJ.send(jJ)
            },
            children: nJ(`${sh}coreHandOver`)
          }), !PJ && void 0 !== iJ && (0, In.jsx)("p", {
            className: "Baf2CoreHint",
            children: nJ(`${sh}coreKeepRest`, {
              item: (0, Jn.h)(nJ, iJ)
            })
          }), !PJ && !FJ && 0 === xJ.length && void 0 === iJ && (0, In.jsx)("p", {
            className: "Baf2CoreHint",
            children: nJ(`${sh}coreNothingHeld`)
          }), (0, In.jsx)(Ui, {
            message: ZJ,
            itemNames: cJ
          })]
        }), (0, In.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, In.jsx)("h3", {
            children: nJ(`${sh}coreRewards`)
          }), (0, In.jsx)(yi, {
            def: eJ,
            tier: WJ + 1,
            itemNames: cJ
          })]
        })]
      })
    }

    function Fh(JJ) {
      let {
        message: ZJ,
        itemNames: cJ,
        shown: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), nJ = ZJ.baf2CoreTier, WJ = pJ(eJ), PJ = eJ <= nJ, xJ = new Map(ZJ.baf2CoreBanked), FJ = !qJ(nJ, AJ(ZJ)) && eJ === nJ;
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2CoreBody", {
          Locked: !PJ
        }),
        children: [(0, In.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, In.jsx)("h3", {
            children: sJ(PJ ? `${sh}coreItTook` : `${sh}coreItNeeds`)
          }), 0 === WJ.cost.length && (0, In.jsx)("p", {
            className: "Baf2CoreHint",
            children: sJ(`${sh}coreTierStart`)
          }), WJ.cost.length > 0 && (0, In.jsx)(nh, {
            def: WJ,
            reached: PJ,
            banked: JJ => {
              var ZJ;
              return function(JJ, ZJ, cJ, eJ) {
                let sJ = JJ;
                for (let WJ = ZJ + 2; WJ <= cJ; WJ++) {
                  var nJ;
                  const JJ = pJ(WJ).cost.find((JJ => JJ.item === eJ)),
                    ZJ = Math.min(sJ, null !== (nJ = null === JJ || void 0 === JJ ? void 0 : JJ.amount) && void 0 !== nJ ? nJ : 0);
                  if (WJ === cJ) return ZJ;
                  sJ -= ZJ
                }
                return 0
              }(null !== (ZJ = xJ.get(JJ)) && void 0 !== ZJ ? ZJ : 0, nJ, eJ, JJ)
            },
            itemNames: cJ
          }), WJ.charge && (0, In.jsx)(eh, {
            charge: WJ.charge,
            reached: PJ,
            itemNames: cJ
          }), FJ && (0, In.jsxs)(In.Fragment, {
            children: [(0, In.jsx)("p", {
              className: "Baf2CoreHint",
              children: Wh(sJ, nJ)
            }), (0, In.jsx)(Ui, {
              message: ZJ,
              itemNames: cJ
            })]
          })]
        }), (0, In.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, In.jsx)("h3", {
            children: sJ(PJ ? `${sh}coreGave` : `${sh}coreLockedRewards`)
          }), (0, In.jsx)(yi, {
            def: WJ,
            tier: eJ,
            itemNames: cJ
          })]
        })]
      })
    }

    function ih(JJ, ZJ) {
      const {
        key: cJ,
        params: eJ
      } = RJ(ZJ - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return JJ(`${sh}${cJ}`, eJ)
    }
    const hh = "buildAFactory2Game:",
      Sh = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Rh = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Ch(JJ) {
      let {
        view: ZJ,
        close: cJ,
        askIslands: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Hs.y)(), [WJ, PJ] = (0, eJ.useState)(!1);
      (0, eJ.useEffect)((() => {
        if (!WJ) return;
        const JJ = window.setTimeout((() => {
          PJ(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(JJ)
        }
      }), [WJ]);
      const {
        message: xJ,
        itemNames: FJ
      } = ZJ, iJ = xJ.baf2CoreTier, hJ = pJ(iJ), SJ = qJ(iJ, AJ(xJ)), [tJ, gJ] = xJ.baf2CoreMachines, [jJ, IJ] = xJ.baf2CoreBelts, wJ = xJ.baf2CoreStorage, LJ = xJ.baf2CoreReady, [bJ, EJ] = (0, eJ.useState)(null), HJ = (null === bJ || void 0 === bJ ? void 0 : bJ.at) === iJ && bJ.ready === LJ ? bJ.tier : SJ ? iJ + 1 : iJ;
      let aJ = "coreTierLocked";
      HJ <= iJ ? aJ = "coreTierReached" : HJ === iJ + 1 && (aJ = "coreTierNext");
      const vJ = nJ(`${hh}${pJ(HJ).nameKey}`),
        zJ = HJ === iJ + 1 ? SJ : null,
        QJ = RJ(HJ, {
          tier: aJ,
          stage: Sh[aJ],
          atomic: Rh[aJ]
        }),
        VJ = nJ(`${hh}${QJ.key}`, {
          ...QJ.params,
          name: vJ
        }),
        GJ = RJ(iJ, CJ),
        kJ = nJ(`${hh}${GJ.key}`, {
          ...GJ.params,
          name: nJ(`${hh}${hJ.nameKey}`)
        });
      return (0, In.jsx)(qW.e, {
        close: cJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, In.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              children: [(0, In.jsx)("h2", {
                id: "baf2CoreTitle",
                children: nJ(`${hh}coreTitle`)
              }), void 0 !== xJ.baf2CoreIslandName && (0, In.jsx)("p", {
                className: "Baf2CoreIsland",
                children: xJ.baf2CoreIslandName
              }), (0, In.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, In.jsx)("span", {
                  children: kJ
                }), (0, In.jsx)("span", {
                  className: Ls()({
                    Full: tJ >= gJ
                  }),
                  children: nJ(`${hh}coreMachineCount`, {
                    amount: String(tJ),
                    total: String(gJ)
                  })
                }), (0, In.jsx)("span", {
                  className: Ls()({
                    Full: jJ >= IJ
                  }),
                  children: nJ(`${hh}coreBeltCount`, {
                    amount: String(jJ),
                    total: String(IJ)
                  })
                }), void 0 !== wJ && (0, In.jsx)("span", {
                  className: Ls()({
                    Full: wJ[0] >= wJ[1]
                  }),
                  children: nJ(`${hh}coreStorageCount`, {
                    amount: String(wJ[0]),
                    total: String(wJ[1])
                  })
                })]
              })]
            }), (0, In.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [xJ.baf2CoreIslands && (0, In.jsx)(jW.e, {
                className: "Baf2CoreIslandsButton",
                disabled: WJ,
                onClick: () => {
                  PJ(!0), sJ()
                },
                children: nJ(`${hh}islandsOpenButton`)
              }), (0, In.jsx)(jW.m, {
                onClick: cJ
              })]
            })]
          }), (0, In.jsx)(Yi, {
            tier: iJ,
            shown: HJ,
            GR: JJ => {
              EJ({
                tier: JJ,
                at: iJ,
                ready: LJ
              })
            }
          }), (0, In.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [VJ, HJ > iJ + 1 && (0, In.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: ih(nJ, HJ)
            })]
          }), 6 === HJ && HJ > iJ && (0, In.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: nJ(`${hh}coreStagesNote`)
          }), 11 === HJ && HJ > iJ && (0, In.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: nJ(`${hh}coreAtomicNote`)
          }), zJ && (0, In.jsx)(xh, {
            message: xJ,
            itemNames: FJ,
            next: zJ
          }), !zJ && (0, In.jsx)(Fh, {
            message: xJ,
            itemNames: FJ,
            shown: HJ
          })]
        })
      })
    }
    const th = {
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
    const gh = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: sn,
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

    function ph(JJ) {
      return JJ.baf2DropCometOreOnly ? "dropCometOre" : JJ.baf2DropCometIsotope ? "seed" === JJ.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function qh(JJ) {
      let {
        message: ZJ,
        quests: cJ,
        close: sJ,
        leave: nJ
      } = JJ;
      const WJ = uW(),
        {
          t: PJ
        } = (0, Hs.y)(),
        xJ = (0, Ji.h)(ds, cJ.get()),
        FJ = function(JJ) {
          var ZJ;
          if (!GJ(JJ.tutorial)) return null;
          const cJ = JJ.rows.find((JJ => JJ.current)),
            eJ = cJ ? th[cJ.key] : void 0;
          return null !== (ZJ = null !== eJ && void 0 !== eJ ? eJ : JJ.side ? th[JJ.side.row.key] : void 0) && void 0 !== ZJ ? ZJ : null
        }(xJ),
        iJ = null === xJ.tier || Pn(xJ.tier),
        hJ = iJ ? gh : gh.filter((JJ => {
          let {
            item: ZJ
          } = JJ;
          return ZJ !== sn
        })),
        [SJ, RJ] = (0, eJ.useState)(null),
        CJ = null !== SJ && void 0 !== SJ ? SJ : !ZJ.baf2DropFoundSalvage && iJ,
        tJ = ZJ.baf2DropRuinDistance,
        gJ = ZJ.baf2DropComet,
        pJ = ZJ.baf2DropOldWorks,
        qJ = ZJ.baf2DropGrove,
        jJ = function(JJ) {
          return 2 + Number(void 0 !== JJ.baf2DropComet) + Number(!!JJ.baf2DropOwedComet || void 0 !== JJ.baf2DropOwedWaitMinutes) + Number(void 0 !== JJ.baf2DropDigDistance) + Number(void 0 !== JJ.baf2DropOldWorks) + Number(void 0 !== JJ.baf2DropGrove)
        }(ZJ),
        IJ = JJ => {
          WJ.send(function(JJ) {
            return `baf2drop ${JJ}`
          }(JJ)), nJ()
        };
      let wJ = PJ("buildAFactory2Game:dropRuinNone");
      if (null !== tJ) {
        let JJ = ZJ.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        ZJ.baf2DropRuinOldWorks && (JJ = "dropRuinOldWorks");
        const cJ = void 0 === ZJ.baf2DropRuinCluster ? PJ("buildAFactory2Game:dropRuinOpen") : PJ("buildAFactory2Game:dropRuinCluster", {
          count: String(ZJ.baf2DropRuinCluster)
        });
        wJ = `${PJ(`buildAFactory2Game:${JJ}`,{distance:String(tJ)})} ${cJ}`
      }
      let LJ = PJ("buildAFactory2Game:dropBelowDescription");
      void 0 !== ZJ.baf2DropBelowLook && (LJ = PJ("buildAFactory2Game:dropBelowLook", {
        look: PJ(ZJ.baf2DropBelowLook)
      }));
      const AJ = "buildAFactory2Game:wildsRegion_survivorGrove" === ZJ.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        bJ = qn(PJ, 60 * function(JJ) {
          const [ZJ, cJ] = (0, eJ.useState)((() => Date.now())), [sJ, nJ] = (0, eJ.useState)(ZJ);
          return (0, eJ.useEffect)((() => {
            const JJ = Date.now();
            cJ(JJ), nJ(JJ)
          }), [JJ]), (0, eJ.useEffect)((() => {
            const JJ = window.setInterval((() => {
              nJ(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(JJ)
            }
          }), []), Math.max(1, JJ.baf2DropRenewMinutes - Math.floor((sJ - ZJ) / 6e4))
        }(ZJ)),
        EJ = function(JJ, ZJ, cJ) {
          return "ruin" === JJ && !cJ || "owed" === JJ && !ZJ.baf2DropOwedComet ? null : JJ
        }(FJ, ZJ, null !== tJ),
        HJ = function(JJ) {
          for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
          return Ls()("Baf2DropTile", ...cJ, {
            Wanted: EJ === JJ
          })
        };
      return (0, In.jsx)(qW.e, {
        close: sJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, In.jsxs)("section", {
          className: Ls()("Baf2Panel Baf2DropMap", {
            Many: jJ >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              children: [(0, In.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: PJ("buildAFactory2Game:dropMapTitle")
              }), (0, In.jsx)("p", {
                children: PJ("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, In.jsx)(jW.m, {
              onClick: sJ
            })]
          }), (0, In.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== gJ && (0, In.jsxs)(jW.D, {
              className: HJ("comet", "Baf2DropComet"),
              onClick: () => {
                IJ("comet")
              },
              children: [(0, In.jsx)("strong", {
                children: PJ("buildAFactory2Game:dropComet")
              }), (0, In.jsx)("span", {
                children: PJ(`buildAFactory2Game:${ph(ZJ)}`, {
                  distance: String(gJ)
                })
              })]
            }), ZJ.baf2DropOwedComet && (0, In.jsxs)(jW.D, {
              className: HJ("owed", "Baf2DropComet"),
              onClick: () => {
                IJ("owed")
              },
              children: [(0, In.jsx)("strong", {
                children: PJ("buildAFactory2Game:dropOwedComet")
              }), (0, In.jsx)("span", {
                children: ZJ.baf2DropOwedIsotope ? PJ("buildAFactory2Game:dropOwedIsotopeDescription") : PJ("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== ZJ.baf2DropOwedWaitMinutes && (0, In.jsxs)(jW.D, {
              className: HJ("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, In.jsx)("strong", {
                children: PJ("buildAFactory2Game:dropOwedComet")
              }), (0, In.jsx)("span", {
                children: PJ("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(ZJ.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, In.jsxs)(jW.e, {
              className: HJ("below"),
              onClick: () => {
                IJ("below")
              },
              children: [(0, In.jsx)("strong", {
                children: PJ("buildAFactory2Game:dropBelow")
              }), (0, In.jsx)("span", {
                children: LJ
              })]
            }), void 0 !== ZJ.baf2DropDigDistance && (0, In.jsxs)(jW.u, {
              className: HJ("dig"),
              onClick: () => {
                IJ("dig")
              },
              children: [(0, In.jsx)("strong", {
                children: PJ("buildAFactory2Game:dropDig")
              }), (0, In.jsx)("span", {
                children: PJ("buildAFactory2Game:dropDigDescription", {
                  distance: String(ZJ.baf2DropDigDistance),
                  y: pn(ZJ.baf2DropDigY)
                })
              })]
            }), void 0 !== qJ && (0, In.jsxs)(jW.u, {
              className: HJ("grove", "Baf2DropGrove"),
              onClick: () => {
                IJ("grove")
              },
              children: [(0, In.jsx)("strong", {
                children: PJ("buildAFactory2Game:dropGrove")
              }), (0, In.jsx)("span", {
                children: PJ(`buildAFactory2Game:${AJ}`, {
                  distance: String(qJ)
                })
              })]
            }), (0, In.jsxs)(jW.o, {
              className: HJ("ruin"),
              disabled: null === tJ,
              onClick: () => {
                IJ("ruin")
              },
              children: [(0, In.jsx)("strong", {
                children: PJ("buildAFactory2Game:dropRuin")
              }), (0, In.jsx)("span", {
                children: wJ
              })]
            }), void 0 !== pJ && (0, In.jsxs)(jW.Q, {
              className: HJ("works"),
              onClick: () => {
                IJ("works")
              },
              children: [(0, In.jsx)("strong", {
                children: PJ("buildAFactory2Game:dropOldWorks")
              }), (0, In.jsx)("span", {
                children: PJ("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(pJ)
                })
              })]
            })]
          }), (0, In.jsx)("p", {
            className: "Baf2DropRenew",
            children: PJ("buildAFactory2Game:dropRenew", {
              time: bJ
            })
          }), (0, In.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: CJ,
            onToggle: JJ => {
              JJ.currentTarget.open !== CJ && RJ(JJ.currentTarget.open)
            },
            children: [(0, In.jsx)("summary", {
              children: PJ("buildAFactory2Game:dropSalvageWhat")
            }), (0, In.jsx)("p", {
              children: PJ("buildAFactory2Game:dropSalvageIntro")
            }), (0, In.jsx)("ul", {
              children: hJ.map((JJ => {
                let {
                  item: ZJ,
                  nameKey: cJ,
                  useKey: eJ,
                  params: sJ
                } = JJ;
                return (0, In.jsxs)("li", {
                  children: [(0, In.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, In.jsx)(vs.b, {
                      itemName: ZJ,
                      amount: 0
                    })
                  }), (0, In.jsxs)("span", {
                    children: [(0, In.jsx)("strong", {
                      children: PJ(cJ)
                    }), ": ", PJ(eJ, sJ)]
                  })]
                }, ZJ)
              }))
            })]
          })]
        })
      })
    }
    const jh = "buildAFactory2Game:";

    function Ih(JJ, ZJ) {
      return JJ.sendIslandEdit(`baf2coopleave ${ZJ.baf2IslandId}`)
    }

    function wh(JJ) {
      let {
        card: ZJ,
        canRename: cJ,
        done: sJ,
        t: nJ
      } = JJ;
      const WJ = uW(),
        [PJ, xJ] = (0, eJ.useState)(ZJ.baf2IslandName),
        FJ = qF(PJ),
        iJ = "" === FJ || jF(FJ),
        hJ = () => {
          !iJ && cJ && (FJ !== ZJ.baf2IslandName ? sJ(WJ.sendIslandEdit(`baf2islandrename ${ZJ.baf2IslandId} ${FJ}`)) : sJ(null))
        },
        SJ = () => {
          sJ(null)
        };
      return (0, In.jsxs)("div", {
        className: "Baf2IslandForm",
        ...NF(SJ),
        children: [(0, In.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [nJ(`${jh}islandsRenameLabel`), (0, In.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: PJ,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: yF,
            onChange: JJ => {
              xJ(JJ.target.value)
            },
            ...lF(hJ, SJ)
          })]
        }), "" === FJ && (0, In.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: nJ(`${jh}islandsRenameEmpty`)
        }), jF(FJ) && (0, In.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: nJ(`${jh}islandsNameReserved`)
        }), (0, In.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, In.jsx)(jW.u, {
            disabled: iJ || !cJ,
            onClick: hJ,
            children: nJ(`${jh}islandsRenameSave`)
          }), (0, In.jsx)(jW.e, {
            onClick: SJ,
            children: nJ(`${jh}islandsCancel`)
          })]
        })]
      })
    }

    function Lh(JJ) {
      let {
        card: ZJ,
        canDelete: cJ,
        done: sJ,
        t: nJ
      } = JJ;
      const WJ = uW(),
        [PJ, xJ] = (0, eJ.useState)(""),
        FJ = function(JJ, ZJ) {
          return qF(JJ).toLowerCase() === qF(ZJ).toLowerCase()
        }(PJ, ZJ.baf2IslandName),
        iJ = () => {
          FJ && cJ && sJ(WJ.sendIslandEdit(`baf2islanddelete ${ZJ.baf2IslandId}`))
        },
        hJ = () => {
          sJ(null)
        },
        SJ = QF("name"),
        [RJ, CJ = ""] = nJ(`${jh}islandsDeleteConfirm`, {
          name: SJ
        }).split(SJ);
      return (0, In.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...NF(hJ),
        children: [(0, In.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, In.jsxs)("span", {
            children: [RJ, (0, In.jsx)("strong", {
              children: ZJ.baf2IslandName
            }), CJ]
          }), (0, In.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: PJ,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: yF,
            onChange: JJ => {
              xJ(JJ.target.value)
            },
            ...lF(iJ, hJ)
          })]
        }), YF(ZJ) && (0, In.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: nJ(`${jh}islandsDeleteLeftBack`)
        }), (0, In.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, In.jsx)(jW.Q, {
            disabled: !FJ || !cJ,
            onClick: iJ,
            children: nJ(`${jh}islandsDeleteForGood`)
          }), (0, In.jsx)(jW.e, {
            onClick: hJ,
            children: nJ(`${jh}islandsCancel`)
          })]
        })]
      })
    }

    function Ah(JJ) {
      let {
        members: ZJ,
        t: cJ
      } = JJ;
      const eJ = ZJ.length;
      return (0, In.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, In.jsxs)("span", {
          children: [1 === eJ ? cJ(`${jh}islandsPlayersOne`) : cJ(`${jh}islandsPlayers`, {
            count: String(eJ)
          }), " "]
        }), ZJ.map(((JJ, ZJ) => (0, In.jsxs)("span", {
          className: Ls()("Baf2IslandMember", {
            Here: JJ.baf2MemberHere
          }),
          title: JJ.baf2MemberHere ? cJ(`${jh}islandsPlayerHere`) : void 0,
          children: [JJ.baf2MemberName, ZJ < eJ - 1 ? ", " : ""]
        }, JJ.baf2MemberKey)))]
      })
    }

    function bh(JJ) {
      let {
        card: ZJ,
        answered: cJ,
        nowMs: sJ,
        t: nJ
      } = JJ;
      const WJ = uW(),
        [PJ, xJ] = (0, eJ.useState)(new Map),
        FJ = YF(ZJ);
      if (!FJ) return null;
      return (0, In.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, In.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: nJ(`${jh}islandsLeftTitle`)
        }), (0, In.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: FJ.left.map((JJ => {
            const eJ = JJ.baf2LeftKey,
              iJ = OF(PJ.get(eJ), cJ, sJ),
              hJ = function(JJ) {
                return 1 === JJ ? [`${CF}islandsLeftItemsOne`] : [`${CF}islandsLeftItems`, {
                  count: String(JJ)
                }]
              }(JJ.baf2LeftItems);
            return (0, In.jsx)("li", {
              className: Ls()("Baf2IslandPerson", {
                Pending: iJ
              }),
              children: (0, In.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, In.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: JJ.baf2LeftName
                }), (0, In.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: nJ(hJ[0], hJ[1])
                }), FJ.claim && (0, In.jsx)(jW.u, {
                  className: "Baf2IslandPersonButton",
                  disabled: iJ,
                  onClick: () => {
                    (JJ => {
                      const cJ = WJ.sendIslandEdit(`baf2coopclaim ${ZJ.baf2IslandId} ${JJ}`);
                      xJ((ZJ => new Map(ZJ).set(JJ, {
                        atMs: Date.now(),
                        answer: cJ
                      })))
                    })(eJ)
                  },
                  children: nJ(`${jh}islandsClaim`)
                })]
              })
            }, eJ)
          }))
        }), FJ.goThere && (0, In.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: nJ(`${jh}islandsClaimGoThere`)
        })]
      })
    }

    function Eh(JJ) {
      let {
        card: ZJ,
        view: cJ,
        blocked: sJ,
        maxIslands: nJ,
        answered: WJ,
        nowMs: PJ,
        done: xJ,
        openSocial: FJ,
        t: iJ
      } = JJ;
      const hJ = uW(),
        [SJ, RJ] = (0, eJ.useState)(new Map),
        [CJ, tJ] = (0, eJ.useState)(new Map),
        [gJ, pJ] = (0, eJ.useState)(null),
        qJ = (0, eJ.useRef)(null);
      mF(qJ);
      const jJ = ZJ.baf2IslandId,
        IJ = ZJ.baf2IslandCoop,
        wJ = null !== IJ && void 0 !== IJ && IJ.baf2CoopMembers.some((JJ => JJ.baf2MemberKey === gJ)) ? gJ : null,
        LJ = function(JJ, ZJ) {
          const cJ = JJ.baf2IslandCoop;
          return cJ && uF(cJ) || null !== ZJ ? void 0 : JJ.baf2IslandInvitable
        }(ZJ, sJ),
        AJ = function(JJ, ZJ) {
          const cJ = JJ.baf2IslandCoop;
          return cJ && uF(cJ) ? {
            key: `${CF}islandsCoopFull`,
            params: {
              max: String(cJ.baf2CoopMax)
            }
          } : void 0 !== JJ.baf2IslandInvitable && null === ZJ || cJ && !cJ.baf2CoopManageHere ? null : "degraded" === ZJ || "stuck" === ZJ ? {
            key: `${CF}islandsInviteNotLoaded`
          } : null === ZJ || function(JJ) {
            return "notHome" === JJ || "wilds" === JJ || "visiting" === JJ
          }(ZJ) || AF(ZJ) ? {
            key: `${CF}islandsInviteGoThere`
          } : {
            key: `${CF}islandsInviteBusy`
          }
        }(ZJ, sJ),
        bJ = () => {
          var JJ;
          pJ(null), null === (JJ = qJ.current) || void 0 === JJ || JJ.focus()
        };
      return (0, In.jsxs)("div", {
        ref: qJ,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...NF(null === wJ ? xJ : bJ),
        children: [IJ && (0, In.jsxs)(In.Fragment, {
          children: [(0, In.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: iJ(`${jh}islandsPlayersTitle`, {
              count: String(IJ.baf2CoopMembers.length),
              max: String(IJ.baf2CoopMax)
            })
          }), (0, In.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: IJ.baf2CoopMembers.map(((JJ, ZJ) => {
              const eJ = JJ.baf2MemberKey,
                sJ = OF(SJ.get(eJ), WJ, PJ);
              return (0, In.jsxs)("li", {
                className: Ls()("Baf2IslandPerson", {
                  Pending: sJ
                }),
                children: [(0, In.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, In.jsx)("span", {
                    className: Ls()("Baf2IslandPersonName", {
                      Here: JJ.baf2MemberHere
                    }),
                    children: JJ.baf2MemberName
                  }), JJ.baf2MemberHere && (0, In.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: iJ(`${jh}islandsPlayerHere`)
                  }), 0 === ZJ && (0, In.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: iJ(`${jh}islandsPlayerOwner`)
                  }), cJ.remove && ZJ > 0 && !sJ && wJ !== eJ && (0, In.jsx)(jW.S, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var JJ;
                      pJ(eJ), null === (JJ = qJ.current) || void 0 === JJ || JJ.focus()
                    },
                    children: iJ(`${jh}islandsRemove`)
                  })]
                }), wJ === eJ && (0, In.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, In.jsx)("p", {
                    children: VF(iJ, `${jh}islandsRemoveConfirm`, {
                      player: JJ.baf2MemberName
                    })
                  }), (0, In.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, In.jsx)(jW.Q, {
                      onClick: () => {
                        (JJ => {
                          const ZJ = hJ.sendIslandEdit(`baf2coopremove ${jJ} ${JJ.baf2MemberKey}`);
                          RJ((cJ => new Map(cJ).set(JJ.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: ZJ
                          }))), bJ()
                        })(JJ)
                      },
                      children: iJ(`${jh}islandsRemoveYes`)
                    }), (0, In.jsx)(jW.e, {
                      onClick: bJ,
                      children: iJ(`${jh}islandsCancel`)
                    })]
                  })]
                })]
              }, eJ)
            }))
          })]
        }), (void 0 !== LJ || null !== AJ) && (0, In.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: iJ(`${jh}islandsInviteTitle`)
        }), !IJ && (void 0 !== LJ || null !== AJ) && (0, In.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: iJ(`${jh}islandsInviteShareNote`)
        }), 0 === (null === LJ || void 0 === LJ ? void 0 : LJ.length) && (0, In.jsx)(Hh, {
          openSocial: FJ,
          t: iJ
        }), void 0 !== LJ && LJ.length > 0 && (0, In.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: LJ.map((JJ => {
            const ZJ = !0 === JJ.baf2InvitableSent || OF(CJ.get(JJ.baf2InvitableId), WJ, PJ);
            return (0, In.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, In.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, In.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: JJ.baf2InvitableName
                }), JJ.baf2InvitableFull && !ZJ && (0, In.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: iJ(`${jh}islandsInviteTheirFull`, {
                    max: String(nJ)
                  })
                }), (ZJ || !JJ.baf2InvitableFull) && (0, In.jsx)(jW.u, {
                  className: "Baf2IslandPersonButton",
                  disabled: ZJ,
                  onClick: () => {
                    (JJ => {
                      const ZJ = hJ.sendIslandEdit(`baf2coopinvite ${jJ} ${JJ}`);
                      tJ((cJ => new Map(cJ).set(JJ, {
                        atMs: Date.now(),
                        answer: ZJ
                      })))
                    })(JJ.baf2InvitableId)
                  },
                  children: iJ(ZJ ? `${jh}islandsInvited` : `${jh}islandsInvite`)
                })]
              })
            }, JJ.baf2InvitableId)
          }))
        }), AJ && (0, In.jsx)(UF, {
          note: AJ,
          t: iJ
        }), (0, In.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, In.jsx)(jW.e, {
            onClick: xJ,
            children: iJ(`${jh}islandsDone`)
          })
        })]
      })
    }

    function Hh(JJ) {
      let {
        openSocial: ZJ,
        t: cJ
      } = JJ;
      return (0, In.jsxs)(In.Fragment, {
        children: [(0, In.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: cJ(ZJ ? `${jh}islandsInviteNobody` : `${jh}islandsInviteNobodyGuest`)
        }), ZJ && (0, In.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, In.jsx)(jW.e, {
            onClick: ZJ,
            children: cJ("socialBar:social")
          })
        })]
      })
    }

    function ah(JJ) {
      let {
        className: ZJ,
        text: cJ,
        ConfirmButton: sJ,
        confirmLabel: nJ,
        canConfirm: WJ,
        send: PJ,
        done: xJ,
        t: FJ
      } = JJ;
      const iJ = (0, eJ.useRef)(null);
      mF(iJ);
      const hJ = () => {
        xJ(null)
      };
      return (0, In.jsxs)("div", {
        ref: iJ,
        tabIndex: -1,
        className: Ls()("Baf2IslandForm", ZJ),
        ...NF(hJ),
        children: [(0, In.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: cJ
        }), (0, In.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, In.jsx)(sJ, {
            disabled: !WJ,
            onClick: () => {
              WJ && xJ(PJ())
            },
            children: nJ
          }), (0, In.jsx)(jW.e, {
            onClick: hJ,
            children: FJ(`${jh}islandsCancel`)
          })]
        })]
      })
    }

    function vh(JJ) {
      return "hidden" !== JJ
    }

    function zh(JJ) {
      var ZJ, cJ;
      let {
        card: sJ,
        keepOwn: nJ,
        blocked: WJ,
        maxIslands: PJ,
        serverNowMs: xJ,
        nowMs: FJ,
        actions: iJ,
        full: hJ,
        waits: SJ,
        answered: RJ,
        mode: CJ,
        setMode: tJ,
        pending: gJ,
        onSent: pJ,
        switchTo: qJ,
        leave: jJ,
        coopOn: IJ,
        openSocial: wJ,
        t: LJ
      } = JJ;
      const AJ = uW(),
        bJ = sJ.baf2IslandActive,
        EJ = bJ ? null : function(JJ, ZJ) {
          if (JJ <= 0) return null;
          const cJ = ZJ - JJ;
          if (cJ < Rn) return [`${CF}islandsPlayedJustNow`];
          if (cJ < tF) return [`${CF}islandsPlayedMinutes`, {
            minutes: String(Math.floor(cJ / Rn))
          }];
          if (cJ < gF) return [`${CF}islandsPlayedHours`, {
            hours: String(Math.floor(cJ / tF))
          }];
          const eJ = Math.floor(cJ / gF);
          return 1 === eJ ? [`${CF}islandsPlayedDay`] : [`${CF}islandsPlayedDays`, {
            days: String(eJ)
          }]
        }(sJ.baf2IslandLastPlayedMs, xJ),
        HJ = void 0 === (aJ = sJ.baf2IslandItems) ? null : 0 === aJ ? [`${CF}islandsItemsNone`] : 1 === aJ ? [`${CF}islandsItemsOne`] : [`${CF}islandsItems`, {
          count: String(aJ)
        }];
      var aJ;
      const vJ = function(JJ) {
          return JJ ? 1 === JJ ? [`${CF}islandsWaitingOne`] : [`${CF}islandsWaiting`, {
            count: String(JJ)
          }] : null
        }(sJ.baf2IslandWaiting),
        zJ = sJ.baf2IslandUnreadable,
        QJ = sJ.baf2IslandCoop,
        VJ = MF(sJ, iJ, nJ, hJ, IJ, WJ),
        GJ = (0, eJ.useRef)(null);
      DF(null !== CJ, GJ);
      const kJ = () => {
          var JJ;
          tJ(null), null === (JJ = GJ.current) || void 0 === JJ || JJ.focus()
        },
        dJ = (JJ, ZJ) => {
          kJ(), null !== JJ && pJ(JJ, ZJ)
        },
        MJ = (JJ, ZJ) => LJ(`${jh}${JJ}`, {
          time: qn(LJ, ZJ)
        });
      return (0, In.jsxs)("li", {
        ref: GJ,
        tabIndex: -1,
        className: Ls()("Baf2IslandCard", {
          Active: bJ,
          Pending: gJ,
          Shared: void 0 !== QJ
        }),
        children: [(0, In.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, In.jsx)("strong", {
            className: "Baf2IslandName",
            children: sJ.baf2IslandName
          }), bJ && (0, In.jsx)("span", {
            className: "Baf2IslandBadge",
            children: LJ(`${jh}islandsOnThis`)
          }), QJ && (0, In.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: LJ(`${jh}islandsShared`)
          })]
        }), "member" === (null === QJ || void 0 === QJ ? void 0 : QJ.baf2CoopRole) && (0, In.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: VF(LJ, `${jh}islandsSharedBy`, {
            owner: QJ.baf2CoopOwner
          })
        }), void 0 !== zJ && (0, In.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: LJ("newer" === zJ ? `${jh}islandsUnreadable` : `${jh}islandsDamaged`)
        }), "corrupt" === zJ && hJ && (0, In.jsx)("p", {
          className: "Baf2IslandStats",
          children: LJ(`${jh}islandsDamagedFull`)
        }), void 0 === zJ && (0, In.jsxs)(In.Fragment, {
          children: [(0, In.jsx)(XF, {
            tier: sJ.baf2IslandTier,
            t: LJ
          }), (0, In.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, In.jsx)("span", {
              children: 1 === sJ.baf2IslandQuestsDone ? LJ(`${jh}islandsQuestsDoneOne`) : LJ(`${jh}islandsQuestsDone`, {
                count: String(sJ.baf2IslandQuestsDone)
              })
            }), (0, In.jsx)("span", {
              children: 1 === sJ.baf2IslandMachines ? LJ(`${jh}islandsMachinesOne`) : LJ(`${jh}islandsMachines`, {
                count: String(sJ.baf2IslandMachines)
              })
            }), HJ && (0, In.jsx)("span", {
              children: LJ(HJ[0], HJ[1])
            }), vJ && (0, In.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: LJ(vJ[0], vJ[1])
            }), EJ && (0, In.jsx)("span", {
              children: LJ(EJ[0], EJ[1])
            })]
          })]
        }), QJ && void 0 === QJ.baf2CoopState && "people" !== CJ && (0, In.jsx)(Ah, {
          members: QJ.baf2CoopMembers,
          t: LJ
        }), null === CJ && (0, In.jsx)(bh, {
          card: sJ,
          answered: RJ,
          nowMs: FJ,
          t: LJ
        }), VJ.note && (0, In.jsx)(UF, {
          note: VJ.note,
          className: Ls()({
            Unreachable: void 0 !== (null === QJ || void 0 === QJ ? void 0 : QJ.baf2CoopState)
          }),
          t: LJ
        }), "rename" === CJ && (0, In.jsx)(wh, {
          card: sJ,
          canRename: "enabled" === VJ.rename,
          done: dJ,
          t: LJ
        }), "delete" === CJ && (0, In.jsx)(Lh, {
          card: sJ,
          canDelete: "enabled" === VJ.delete,
          done: JJ => {
            dJ(JJ, QJ ? "delete" : void 0)
          },
          t: LJ
        }), "people" === CJ && (0, In.jsx)(Eh, {
          card: sJ,
          view: VJ,
          blocked: WJ,
          maxIslands: PJ,
          answered: RJ,
          nowMs: FJ,
          done: kJ,
          openSocial: wJ,
          t: LJ
        }), "leave" === CJ && (0, In.jsx)(ah, {
          className: "Leave",
          text: VF(LJ, `${jh}islandsLeaveConfirm`, {
            island: sJ.baf2IslandName,
            owner: null !== (ZJ = null === (cJ = sJ.baf2IslandCoop) || void 0 === cJ ? void 0 : cJ.baf2CoopOwner) && void 0 !== ZJ ? ZJ : ""
          }),
          ConfirmButton: jW.Q,
          confirmLabel: LJ(`${jh}islandsLeaveYes`),
          canConfirm: "enabled" === VJ.leave,
          send: () => Ih(AJ, sJ),
          done: JJ => {
            dJ(JJ, "leave"), null !== JJ && bJ && jJ()
          },
          t: LJ
        }), "unshare" === CJ && (0, In.jsx)(ah, {
          className: "Unshare",
          text: VF(LJ, `${jh}islandsStopSharingConfirm`, {
            island: sJ.baf2IslandName
          }),
          ConfirmButton: jW.u,
          confirmLabel: LJ(`${jh}islandsStopSharing`),
          canConfirm: "enabled" === VJ.unshare,
          send: () => AJ.sendIslandEdit(`baf2coopunshare ${sJ.baf2IslandId}`),
          done: JJ => {
            dJ(JJ), null !== JJ && jJ()
          },
          t: LJ
        }), null === CJ && !gJ && (0, In.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": sJ.baf2IslandName,
          children: [vh(VJ.switch) && (0, In.jsx)(jW.u, {
            disabled: "enabled" !== VJ.switch,
            onClick: qJ,
            children: "tryAgain" === VJ.switchLabel ? LJ(`${jh}islandsTryAgain`) : SJ.switch > 0 ? MJ("islandsSwitchIn", SJ.switch) : LJ(`${jh}islandsSwitch`)
          }), vh(VJ.rename) && (0, In.jsx)(jW.e, {
            disabled: "enabled" !== VJ.rename,
            onClick: () => {
              tJ("rename")
            },
            children: LJ(`${jh}islandsRename`)
          }), vh(VJ.people) && (0, In.jsx)(jW.e, {
            disabled: "enabled" !== VJ.people,
            onClick: () => {
              tJ("people")
            },
            children: LJ("players" === VJ.peopleLabel ? `${jh}islandsPlayersButton` : `${jh}islandsInviteButton`)
          }), vh(VJ.unshare) && (0, In.jsx)(jW.e, {
            disabled: "enabled" !== VJ.unshare,
            onClick: () => {
              tJ("unshare")
            },
            children: LJ(`${jh}islandsStopSharing`)
          }), vh(VJ.dismiss) && (0, In.jsx)(jW.e, {
            disabled: "enabled" !== VJ.dismiss,
            onClick: () => {
              pJ(Ih(AJ, sJ), "dismiss"), bJ && jJ()
            },
            children: LJ(`${jh}islandsDismiss`)
          }), vh(VJ.leave) && (0, In.jsx)(jW.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== VJ.leave,
            onClick: () => {
              tJ("leave")
            },
            children: bJ && SJ.switch > 0 ? MJ("islandsLeaveIn", SJ.switch) : LJ(`${jh}islandsLeave`)
          }), vh(VJ.delete) && (0, In.jsx)(jW.S, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== VJ.delete,
            onClick: () => {
              tJ("delete")
            },
            children: SJ.change > 0 && VJ.deleteWaits ? MJ("islandsDeleteIn", SJ.change) : LJ(`${jh}islandsDelete`)
          })]
        })]
      })
    }
    const Qh = "buildAFactory2Game:";

    function Vh(JJ) {
      let {
        invite: ZJ,
        actions: cJ,
        full: sJ,
        maxIslands: nJ,
        waitSeconds: WJ,
        focus: PJ,
        focused: xJ,
        join: FJ,
        decline: iJ,
        t: hJ
      } = JJ;
      const [SJ, RJ] = (0, eJ.useState)(!1), CJ = (0, eJ.useRef)(null);
      DF(SJ, CJ), (0, eJ.useEffect)((() => {
        var JJ;
        PJ && (RJ(!0), null === (JJ = CJ.current) || void 0 === JJ || JJ.focus(), xJ())
      }), [PJ, xJ]);
      const tJ = function(JJ, ZJ, cJ, eJ, sJ) {
          return cJ ? {
            join: !1,
            note: {
              key: `${CF}islandsJoinTooMany`,
              params: {
                max: String(eJ)
              }
            }
          } : JJ.baf2InvitePlayers >= sJ ? {
            join: !1,
            note: {
              key: `${CF}islandsJoinFull`
            }
          } : {
            join: ZJ.switch,
            note: null
          }
        }(ZJ, cJ, sJ, nJ, 10),
        gJ = ZJ.baf2InviteIsland,
        pJ = ZJ.baf2InvitePlayers,
        qJ = () => {
          var JJ;
          RJ(!1), null === (JJ = CJ.current) || void 0 === JJ || JJ.focus()
        },
        jJ = WJ > 0 && null === tJ.note ? hJ(`${Qh}islandsJoinIn`, {
          time: qn(hJ, WJ)
        }) : hJ(`${Qh}islandsJoin`);
      return (0, In.jsxs)("li", {
        ref: CJ,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...SJ ? NF(qJ) : {},
        children: [(0, In.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, In.jsx)("strong", {
            className: "Baf2IslandName",
            children: gJ
          })
        }), (0, In.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: VF(hJ, `${Qh}islandsInvitedBy`, {
            owner: ZJ.baf2InviteOwner
          })
        }), (0, In.jsx)(XF, {
          tier: ZJ.baf2InviteTier,
          t: hJ
        }), (0, In.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, In.jsx)("span", {
            children: 1 === pJ ? hJ(`${Qh}islandsPlayersCountOne`) : hJ(`${Qh}islandsPlayersCount`, {
              count: String(pJ)
            })
          })
        }), tJ.note && (0, In.jsx)(UF, {
          note: tJ.note,
          t: hJ
        }), SJ && (0, In.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: VF(hJ, `${Qh}islandsJoinConfirm`, {
            island: gJ
          })
        }), !SJ && (0, In.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": gJ,
          children: [(0, In.jsx)(jW.u, {
            disabled: !tJ.join,
            onClick: () => {
              var JJ;
              RJ(!0), null === (JJ = CJ.current) || void 0 === JJ || JJ.focus()
            },
            children: jJ
          }), (0, In.jsx)(jW.e, {
            onClick: iJ,
            children: hJ(`${Qh}islandsDecline`)
          })]
        }), SJ && (0, In.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, In.jsx)(jW.u, {
            disabled: !tJ.join,
            onClick: FJ,
            children: hJ(`${Qh}islandsJoinYes`)
          }), (0, In.jsx)(jW.e, {
            onClick: qJ,
            children: hJ(`${Qh}islandsCancel`)
          })]
        })]
      })
    }

    function Gh(JJ) {
      let {
        invites: ZJ,
        actions: cJ,
        full: eJ,
        maxIslands: sJ,
        waitSeconds: nJ,
        focus: WJ,
        focused: PJ,
        leave: xJ,
        declined: FJ,
        t: iJ
      } = JJ;
      const hJ = uW();
      return (0, In.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, In.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: iJ(`${Qh}islandsInvitesTitle`)
        }), (0, In.jsx)("ul", {
          className: "Baf2IslandCards",
          children: ZJ.map((JJ => {
            const ZJ = JJ.baf2InviteId;
            return (0, In.jsx)(Vh, {
              invite: JJ,
              actions: cJ,
              full: eJ,
              maxIslands: sJ,
              waitSeconds: nJ,
              focus: WJ === ZJ,
              focused: PJ,
              join: () => {
                hJ.send(`baf2coopaccept ${ZJ}`), xJ()
              },
              decline: () => {
                hJ.send(`baf2coopdecline ${ZJ}`), FJ(ZJ)
              },
              t: iJ
            }, ZJ)
          }))
        })]
      })
    }
    const kh = "buildAFactory2Game:";

    function dh(JJ) {
      let {
        cards: ZJ,
        activeName: cJ,
        canStart: sJ,
        waitSeconds: nJ,
        leave: WJ,
        t: PJ
      } = JJ;
      const xJ = uW(),
        [FJ, iJ] = (0, eJ.useState)(!1),
        [hJ, SJ] = (0, eJ.useState)(""),
        RJ = (0, eJ.useRef)(null);
      DF(FJ, RJ), (0, eJ.useEffect)((() => {
        var JJ;
        FJ && (null === (JJ = RJ.current) || void 0 === JJ || JJ.focus())
      }), [FJ]);
      const CJ = IF(ZJ),
        tJ = qF(hJ),
        gJ = jF(tJ),
        pJ = () => {
          sJ && !gJ && (xJ.send("" === tJ || tJ === CJ ? fJ : `${fJ} ${tJ}`), WJ())
        },
        qJ = () => {
          var JJ;
          iJ(!1), null === (JJ = RJ.current) || void 0 === JJ || JJ.focus()
        };
      return (0, In.jsxs)("li", {
        ref: RJ,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...FJ ? NF(qJ) : {},
        children: [(0, In.jsx)("strong", {
          className: "Baf2IslandName",
          children: PJ(`${kh}islandsNewTitle`)
        }), !FJ && (0, In.jsx)("p", {
          className: "Baf2IslandStats",
          children: PJ(`${kh}islandsNewNote`)
        }), FJ && (0, In.jsxs)(In.Fragment, {
          children: [(0, In.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: VF(PJ, `${kh}islandsNewConfirm`, {
              name: cJ
            })
          }), (0, In.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [PJ(`${kh}islandsNewNameLabel`), (0, In.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: hJ,
              placeholder: CJ,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: yF,
              onChange: JJ => {
                SJ(JJ.target.value)
              },
              ...lF(pJ, qJ)
            })]
          }), gJ && (0, In.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: PJ(`${kh}islandsNameReserved`)
          })]
        }), (0, In.jsxs)("div", {
          className: Ls()("Baf2IslandButtons", {
            Stacked: FJ
          }),
          children: [(0, In.jsx)(jW.u, {
            disabled: !sJ || FJ && gJ,
            onClick: () => {
              if (!FJ) return SJ(CJ), void iJ(!0);
              pJ()
            },
            children: nJ > 0 ? PJ(`${kh}islandsNewIn`, {
              time: qn(PJ, nJ)
            }) : PJ(FJ ? `${kh}islandsNewConfirmButton` : `${kh}islandsNew`)
          }), FJ && (0, In.jsx)(jW.e, {
            onClick: qJ,
            children: PJ(`${kh}islandsCancel`)
          })]
        })]
      })
    }

    function Mh(JJ) {
      var ZJ, cJ;
      let {
        message: sJ,
        arrivedAtMs: nJ,
        close: WJ,
        leave: PJ,
        openSocial: xJ
      } = JJ;
      const FJ = uW(),
        {
          t: iJ
        } = (0, Hs.y)(),
        hJ = fF(1e3),
        [SJ, RJ] = (0, eJ.useState)(null),
        [CJ, tJ] = (0, eJ.useState)(new Map),
        [gJ, pJ] = (0, eJ.useState)(new Set),
        qJ = sJ.baf2IslandCards,
        jJ = function(JJ, ZJ, cJ, eJ) {
          return (null !== JJ && void 0 !== JJ ? JJ : []).filter((JJ => ZJ + JJ.baf2InviteLeftMs > cJ && !eJ.has(JJ.baf2InviteId)))
        }(sJ.baf2IslandsInvites, nJ, hJ, gJ),
        IJ = jJ.map((JJ => JJ.baf2InviteId)).join(" "),
        wJ = (0, eJ.useRef)(null),
        LJ = BF(wJ);
      rF(), (0, eJ.useEffect)((() => {
        var JJ, ZJ;
        null !== (JJ = wJ.current) && void 0 !== JJ && JJ.contains(document.activeElement) || (null === (ZJ = wJ.current) || void 0 === ZJ || ZJ.focus())
      }), [sJ, IJ]), (0, eJ.useEffect)((() => {
        tJ((JJ => function(JJ, ZJ, cJ, eJ) {
          const sJ = new Map;
          for (const nJ of ZJ) {
            const ZJ = JJ.get(nJ.baf2IslandId);
            ZJ && (void 0 !== ZJ.untilGone || eJ < ZJ.answer) && aF(ZJ, nJ, cJ) && sJ.set(nJ.baf2IslandId, ZJ)
          }
          return sJ.size === JJ.size ? JJ : sJ
        }(JJ, sJ.baf2IslandCards, Date.now(), sJ.baf2IslandsAnswered)))
      }), [sJ]);
      const AJ = pF(nJ, sJ.baf2IslandsWaitMs, hJ),
        bJ = sJ.baf2IslandsBlocked,
        EJ = bF(bJ, AJ),
        HJ = function(JJ, ZJ) {
          const cJ = bF(JJ, 0);
          return {
            switch: cJ.switch ? ZJ : 0,
            change: cJ.change ? ZJ : 0
          }
        }(bJ, AJ),
        aJ = qJ.length >= sJ.baf2IslandsMax,
        vJ = qJ.length > 0,
        zJ = function(JJ, ZJ, cJ) {
          return JJ + Math.max(0, cJ - ZJ)
        }(sJ.baf2IslandsNowMs, nJ, hJ),
        QJ = null !== (ZJ = null === (cJ = qJ.find((JJ => JJ.baf2IslandActive))) || void 0 === cJ ? void 0 : cJ.baf2IslandName) && void 0 !== ZJ ? ZJ : "",
        VJ = function(JJ) {
          const ZJ = JJ.filter(dF).length;
          return ZJ <= 1 && ZJ < JJ.length
        }(qJ),
        GJ = !0 === sJ.baf2IslandsCoop,
        kJ = function(JJ, ZJ) {
          const cJ = JJ.find((JJ => JJ.baf2IslandActive)),
            eJ = null === cJ || void 0 === cJ ? void 0 : cJ.baf2IslandCoop;
          return cJ && "member" === (null === eJ || void 0 === eJ ? void 0 : eJ.baf2CoopRole) ? {
            key: `${CF}islandsKeepOwnMember`,
            names: {
              owner: eJ.baf2CoopOwner,
              island: cJ.baf2IslandName
            }
          } : {
            key: ZJ ? `${CF}islandsKeepOwn` : `${CF}islandsKeepOwnSolo`
          }
        }(qJ, GJ),
        [dJ, MJ] = (0, eJ.useState)(null);
      (0, eJ.useEffect)((() => {
        void 0 !== sJ.baf2IslandsFocusInvite && MJ(sJ.baf2IslandsFocusInvite)
      }), [sJ]);
      const YJ = (0, eJ.useCallback)((() => {
          MJ(null)
        }), []),
        uJ = SJ ? qJ.find((JJ => JJ.baf2IslandId === SJ.id)) : void 0,
        OJ = SJ && uJ && "hidden" !== MF(uJ, EJ, VJ, aJ, GJ, bJ)[SJ.mode] ? SJ : null;
      return (0, In.jsx)(qW.e, {
        close: WJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, In.jsxs)("section", {
          ref: wJ,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: LJ ? {
            marginTop: `${LJ.marginTop}px`,
            maxHeight: `${LJ.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              children: [(0, In.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: iJ(`${kh}islandsTitle`)
              }), vJ && (0, In.jsx)("p", {
                children: iJ(`${kh}islandsSubtitle`, {
                  count: String(qJ.length),
                  max: String(sJ.baf2IslandsMax)
                })
              })]
            }), (0, In.jsx)(jW.m, {
              ariaLabel: iJ(`${kh}islandsClose`),
              onClick: WJ
            })]
          }), (0, In.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== bJ && (0, In.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: VF(iJ, wF(bJ, LF(qJ)), {
                island: QJ
              })
            }), vJ && jJ.length > 0 && (0, In.jsx)(Gh, {
              invites: jJ,
              actions: EJ,
              full: aJ,
              maxIslands: sJ.baf2IslandsMax,
              waitSeconds: HJ.switch,
              focus: dJ,
              focused: YJ,
              leave: PJ,
              declined: JJ => {
                pJ((ZJ => new Set(ZJ).add(JJ)))
              },
              t: iJ
            }), vJ && (0, In.jsxs)(In.Fragment, {
              children: [aJ && (0, In.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: iJ(`${kh}islandsFull`, {
                  max: String(sJ.baf2IslandsMax)
                })
              }), (0, In.jsx)("p", {
                className: "Baf2IslandsNote",
                children: VF(iJ, kJ.key, kJ.names)
              }), (0, In.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [qJ.map((JJ => {
                  const ZJ = JJ.baf2IslandId;
                  return (0, In.jsx)(zh, {
                    card: JJ,
                    keepOwn: VJ,
                    coopOn: GJ,
                    openSocial: xJ,
                    blocked: bJ,
                    maxIslands: sJ.baf2IslandsMax,
                    serverNowMs: zJ,
                    nowMs: hJ,
                    actions: EJ,
                    full: aJ,
                    waits: HJ,
                    answered: sJ.baf2IslandsAnswered,
                    mode: (null === OJ || void 0 === OJ ? void 0 : OJ.id) === ZJ ? OJ.mode : null,
                    setMode: JJ => {
                      RJ(null === JJ ? null : {
                        id: ZJ,
                        mode: JJ
                      })
                    },
                    pending: aF(CJ.get(ZJ), JJ, hJ),
                    onSent: (cJ, eJ) => {
                      tJ((sJ => {
                        const nJ = {
                          atMs: Date.now(),
                          from: JJ.baf2IslandName,
                          answer: cJ
                        };
                        return new Map(sJ).set(ZJ, eJ ? {
                          ...nJ,
                          untilGone: eJ
                        } : nJ)
                      }))
                    },
                    leave: PJ,
                    switchTo: () => {
                      FJ.send(`baf2islandswitch ${ZJ}`), PJ()
                    },
                    t: iJ
                  }, ZJ)
                })), !aJ && (0, In.jsx)(dh, {
                  cards: qJ,
                  activeName: QJ,
                  canStart: EJ.change,
                  waitSeconds: HJ.change,
                  leave: PJ,
                  t: iJ
                })]
              })]
            })]
          })]
        })
      })
    }
    var Yh = cJ(4317);
    const uh = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Ne: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Oh = Object.keys(uh),
      Kh = new Set([...Object.keys(fZ), ...[...kZ.Press.recipes, ...kZ["Wire Mill"].recipes].map((JJ => JJ.output))]),
      lh = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Nh = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      yh = / Bar$|Alloy$/,
      Dh = /Porkchop|Beef|Mutton|Venison|Steak/,
      Bh = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const rh = (0, eJ.memo)((function(JJ) {
      let {
        item: ZJ,
        name: cJ,
        amount: eJ,
        selected: sJ,
        small: nJ,
        onPick: WJ
      } = JJ;
      return (0, In.jsxs)("button", {
        type: "button",
        className: Ls()("Baf2TermTile", {
          On: sJ,
          Small: nJ
        }),
        "aria-label": `${cJ}: ${eJ}`,
        "aria-pressed": sJ,
        onClick: () => {
          WJ(ZJ)
        },
        children: [(0, In.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, In.jsx)(vs.b, {
            itemName: ZJ,
            amount: 0
          })
        }), (0, In.jsx)("span", {
          className: "Baf2TermCount",
          children: gn(eJ, 1e4)
        }), !nJ && (0, In.jsx)("span", {
          className: "Baf2TermName",
          children: cJ
        })]
      })
    }));

    function mh(JJ) {
      let {
        store: ZJ,
        close: cJ,
        send: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Hs.y)(), {
        isTouchScreen: WJ
      } = (0, qs.n)(["isTouchScreen"]);
      ! function(JJ) {
        const [ZJ, cJ] = (0, eJ.useState)(JJ.version);
        (0, eJ.useEffect)((() => (cJ(JJ.version), JJ.subscribe((() => {
          cJ(JJ.version)
        })))), [JJ])
      }(ZJ);
      const [PJ, xJ] = (0, eJ.useState)("all"), [FJ, iJ] = (0, eJ.useState)(!1), [hJ, SJ] = (0, eJ.useState)(""), [RJ, CJ] = (0, eJ.useState)(""), [tJ, gJ] = (0, eJ.useState)(null), [pJ, qJ] = (0, eJ.useState)(!1), [jJ, IJ, wJ] = function() {
        const JJ = (0, eJ.useRef)(null),
          [ZJ, cJ] = (0, eJ.useState)(!1),
          sJ = () => {
            const ZJ = JJ.current;
            cJ(null !== ZJ && ZJ.scrollLeft + ZJ.clientWidth < ZJ.scrollWidth - 1)
          };
        return (0, eJ.useEffect)(sJ), (0, eJ.useEffect)((() => {
          const ZJ = JJ.current;
          if (!ZJ) return;
          const cJ = new ResizeObserver(sJ);
          return cJ.observe(ZJ), () => {
            cJ.disconnect()
          }
        }), []), [JJ, ZJ, sJ]
      }(), LJ = (0, eJ.useMemo)((() => new Map), [nJ]), AJ = JJ => {
        let ZJ = LJ.get(JJ);
        return void 0 === ZJ && (ZJ = function(JJ, ZJ) {
          const cJ = /^(.+) \((.+)\)$/.exec(JJ);
          return cJ ? ZJ(cJ[2], cJ[1]) : JJ
        }((0, Jn.h)(nJ, JJ), ((JJ, ZJ) => nJ("buildAFactory2Game:terminalTileKind", {
          kind: JJ,
          base: ZJ
        }))), LJ.set(JJ, ZJ)), ZJ
      }, bJ = ZJ.isReadOnly(), EJ = pJ && !bJ, HJ = ZJ.recent(), aJ = ZJ.items(), vJ = RJ.trim().toLowerCase(), zJ = EJ ? ZJ.heldItems(tJ) : ("recent" === PJ ? HJ : aJ).filter((JJ => {
        const ZJ = AJ(JJ);
        return ("all" === PJ || "recent" === PJ || function(JJ) {
          return xn(JJ) ? "farm" : lh.test(JJ) ? "nuclear" : yh.test(JJ) ? "bars" : Dh.test(JJ) ? "farm" : Nh.test(JJ) ? "Ne" : Kh.has(JJ) ? "parts" : Bh.test(JJ) ? "farm" : "other"
        }(JJ) === PJ) && ("" === vJ || ZJ.toLowerCase().includes(vJ)) && ("" === hJ || ZJ.toUpperCase().startsWith(hJ))
      })), QJ = new Set(aJ.map((JJ => AJ(JJ).charAt(0).toUpperCase()))), VJ = JJ => EJ ? ZJ.heldAmount(JJ) : ZJ.amount(JJ), GJ = !EJ && "recent" !== PJ && HJ.length > 0, kJ = function(JJ, ZJ) {
        return null !== JJ && ZJ.includes(JJ) ? JJ : null
      }(tJ, GJ ? [...zJ, ...HJ] : zJ), dJ = null === kJ ? 0 : ZJ.amount(kJ), MJ = null === kJ ? 0 : VJ(kJ), YJ = (0, eJ.useCallback)((JJ => {
        gJ((ZJ => ZJ === JJ ? null : JJ))
      }), []), uJ = JJ => MJ > 0 || EJ && null === kJ && "fill" === JJ && zJ.length > 0, OJ = EJ ? [
        ["one", nJ("buildAFactory2Game:terminalStoreOne")],
        ["stack", nJ("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", nJ(null === kJ ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", nJ("buildAFactory2Game:terminalTakeOne")],
        ["stack", nJ("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", nJ("buildAFactory2Game:terminalFill")]
      ], KJ = EJ ? nJ("buildAFactory2Game:terminalStoreEmpty") : "" !== hJ ? nJ("buildAFactory2Game:terminalEmptyLetter", {
        letter: hJ
      }) : "" !== vJ ? nJ("buildAFactory2Game:terminalEmptySearch", {
        query: RJ
      }) : nJ("buildAFactory2Game:terminalEmpty");
      return (0, In.jsx)(qW.e, {
        close: cJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, In.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              children: [(0, In.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: nJ(ZJ.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, In.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, In.jsx)("span", {
                  className: Ls()({
                    Off: EJ
                  }),
                  children: nJ("buildAFactory2Game:terminalSubtitle", {
                    count: String(ZJ.siloCount())
                  })
                }), !bJ && (0, In.jsx)("span", {
                  className: Ls()({
                    Off: !EJ
                  }),
                  children: nJ("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !bJ && (0, In.jsx)(Yh.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: nJ("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: nJ("buildAFactory2Game:terminalModeStore")
              }],
              value: EJ ? "store" : "take",
              onChange: JJ => {
                qJ("store" === JJ), gJ(null)
              },
              ariaLabel: nJ("buildAFactory2Game:terminalModes")
            }), (0, In.jsx)(jW.m, {
              onClick: cJ
            })]
          }), (0, In.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, In.jsxs)("div", {
              className: Ls()("Baf2TermTools", {
                Hidden: EJ
              }),
              children: [(0, In.jsx)("div", {
                ref: jJ,
                className: Ls()("Baf2TermChips", {
                  MoreRight: IJ
                }),
                onScroll: wJ,
                children: FJ ? (0, In.jsxs)(In.Fragment, {
                  children: [(0, In.jsx)("button", {
                    type: "button",
                    "aria-label": nJ("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      iJ(!1), SJ("")
                    },
                    children: "\u2190"
                  }), [...QJ].sort().map((JJ => (0, In.jsx)("button", {
                    type: "button",
                    className: Ls()({
                      On: hJ === JJ
                    }),
                    onClick: () => {
                      SJ(hJ === JJ ? "" : JJ)
                    },
                    children: JJ
                  }, JJ)))]
                }) : (0, In.jsxs)(In.Fragment, {
                  children: [(0, In.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      iJ(!0)
                    },
                    children: nJ("buildAFactory2Game:terminalLetters")
                  }), Oh.map((JJ => (0, In.jsx)("button", {
                    type: "button",
                    className: Ls()({
                      On: PJ === JJ
                    }),
                    onClick: () => {
                      xJ(JJ)
                    },
                    children: nJ(uh[JJ])
                  }, JJ)))]
                })
              }), !WJ && (0, In.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: RJ,
                placeholder: nJ("buildAFactory2Game:terminalSearch"),
                "aria-label": nJ("buildAFactory2Game:terminalSearch"),
                onChange: JJ => {
                  CJ(JJ.target.value)
                },
                onKeyDown: JJ => {
                  JJ.stopPropagation()
                }
              }), (0, In.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": nJ("buildAFactory2Game:terminalResort"),
                title: nJ("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  ZJ.resort()
                },
                children: "\u21c5"
              })]
            }), GJ && (0, In.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, In.jsx)("span", {
                children: nJ(uh.recent)
              }), HJ.map((JJ => (0, In.jsx)(rh, {
                item: JJ,
                name: AJ(JJ),
                amount: ZJ.amount(JJ),
                selected: kJ === JJ,
                small: !0,
                onPick: YJ
              }, JJ)))]
            }), (0, In.jsx)("div", {
              className: "Baf2TermTiles",
              children: zJ.length > 0 ? zJ.map((JJ => (0, In.jsx)(rh, {
                item: JJ,
                name: AJ(JJ),
                amount: VJ(JJ),
                selected: kJ === JJ,
                onPick: YJ
              }, JJ))) : (0, In.jsx)("p", {
                className: "Baf2TermEmpty",
                children: KJ
              })
            }), (0, In.jsxs)("div", {
              className: Ls()("Baf2TermActions", {
                Hidden: EJ && 0 === zJ.length
              }),
              children: [(0, In.jsx)("span", {
                className: "Baf2TermPicked",
                children: bJ ? (0, In.jsxs)(In.Fragment, {
                  children: [null !== kJ && dJ > 0 ? AJ(kJ) : nJ("buildAFactory2Game:terminalVisiting"), (0, In.jsx)("small", {
                    children: nJ("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== kJ ? (0, In.jsxs)(In.Fragment, {
                  children: [AJ(kJ), (0, In.jsx)("small", {
                    children: nJ("buildAFactory2Game:terminalStored", {
                      amount: dJ.toLocaleString()
                    })
                  })]
                }) : nJ(EJ ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !bJ && OJ.map((JJ => {
                let [cJ, eJ] = JJ;
                const nJ = "fill" === cJ ? jW.o : jW.e;
                return (0, In.jsx)(nJ, {
                  className: "Baf2TermTake",
                  disabled: !uJ(cJ),
                  onClick: () => {
                    (JJ => {
                      uJ(JJ) && sJ(null === kJ ? ZJ.putAll() : EJ ? ZJ.put(JJ, kJ) : ZJ.take(JJ, kJ))
                    })(cJ)
                  },
                  children: eJ
                }, cJ)
              }))]
            })]
          })]
        })
      })
    }

    function fh(JJ) {
      let {
        kind: ZJ,
        icon: cJ,
        label: eJ,
        number: sJ,
        preview: nJ,
        note: WJ,
        tone: PJ = null,
        share: xJ,
        onExplain: FJ
      } = JJ;
      return (0, In.jsxs)("button", {
        type: "button",
        className: Ls()("NxLane", ZJ, {
          Warn: "warn" === PJ,
          Danger: "danger" === PJ
        }),
        onClick: FJ,
        children: [(0, In.jsxs)("span", {
          className: "NxLaneHead",
          children: [cJ, (0, In.jsx)("span", {
            className: "NxLaneLabel",
            children: eJ
          })]
        }), (0, In.jsxs)("span", {
          className: "NxLaneNum",
          children: [sJ, nJ && (0, In.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", nJ]
          })]
        }), (0, In.jsx)("span", {
          className: "NxLaneNote",
          children: WJ
        }), void 0 !== xJ && (0, In.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, xJ)) + "%"
          }
        })]
      })
    }

    function Xh(JJ) {
      let {
        kind: ZJ,
        step: cJ,
        short: eJ,
        planned: sJ
      } = JJ;
      return (0, In.jsx)("i", {
        className: Ls()("NxPipe", ZJ, `Step${cJ}`, {
          Short: eJ,
          Planned: sJ
        }),
        "aria-hidden": "true"
      })
    }

    function Uh(JJ) {
      let {
        max: ZJ,
        bands: cJ,
        ticks: eJ,
        now: sJ,
        settle: nJ,
        settleTone: WJ,
        onExplain: PJ
      } = JJ;
      const xJ = JJ => Math.max(0, Math.min(ZJ, JJ)) / ZJ * 100 + "%";
      let FJ = 0;
      return (0, In.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: PJ,
        children: [(0, In.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [cJ.map((JJ => {
            const ZJ = {
              bottom: xJ(FJ),
              height: `calc(${xJ(JJ.upTo)} - ${xJ(FJ)})`
            };
            return FJ = JJ.upTo, (0, In.jsx)("i", {
              className: Ls()("NxGaugeBand", JJ.kind),
              style: ZJ
            }, JJ.kind)
          })), null !== sJ && (0, In.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: xJ(sJ)
            }
          }), void 0 !== nJ && null !== nJ && (0, In.jsx)("i", {
            className: Ls()("NxGaugeSettle", {
              Bad: "bad" === WJ
            }),
            style: {
              bottom: xJ(nJ)
            }
          })]
        }), (0, In.jsx)("span", {
          className: "NxGaugeTicks",
          children: eJ.map((JJ => (0, In.jsx)("small", {
            style: {
              bottom: xJ(JJ)
            },
            children: JJ
          }, JJ)))
        })]
      })
    }

    function Th(JJ) {
      const [ZJ, cJ] = (0, eJ.useState)(null), [sJ, nJ] = (0, eJ.useState)((() => {
        try {
          return null === window.localStorage.getItem(JJ)
        } catch {
          return !1
        }
      })), WJ = (0, eJ.useRef)(null);
      (0, eJ.useEffect)((() => () => {
        null !== WJ.current && clearTimeout(WJ.current)
      }), []);
      const PJ = (0, eJ.useCallback)((ZJ => {
          cJ(ZJ), nJ(!1);
          try {
            window.localStorage.setItem(JJ, "1")
          } catch {}
          null !== WJ.current && clearTimeout(WJ.current), WJ.current = setTimeout((() => {
            WJ.current = null, cJ(null)
          }), 5e3)
        }), [JJ]),
        xJ = (0, eJ.useCallback)(((ZJ, cJ) => {
          const eJ = `${JJ}:${ZJ}`;
          try {
            if (null !== window.localStorage.getItem(eJ)) return;
            window.localStorage.setItem(eJ, "1")
          } catch {
            return
          }
          PJ(cJ)
        }), [PJ, JJ]);
      return {
        explained: ZJ,
        hinting: sJ,
        explain: PJ,
        explainOnce: xJ
      }
    }

    function oh(JJ) {
      let {
        text: ZJ,
        tone: cJ,
        explained: eJ
      } = JJ;
      return (0, In.jsxs)("p", {
        className: Ls()("NxStatus", null === eJ ? cJ : "Explain"),
        "aria-live": "polite",
        children: [null !== eJ && (0, In.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== eJ && void 0 !== eJ ? eJ : ZJ]
      })
    }
    const JS = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function ZS(JJ, ZJ) {
      const cJ = Number(JJ[ZJ]);
      return 1 === cJ || 2 === cJ || 3 === cJ ? cJ : 0
    }

    function cS(JJ) {
      return !!jx("reactor", JJ.baf2RxNeed) || void 0 !== JJ.baf2RxLayout && JJ.baf2RxNeed.some((JJ => {
        let [ZJ, cJ] = JJ;
        return cJ > 0 && JS.includes(ZJ)
      }))
    }
    const eS = "buildAFactory2Game:";

    function sS(JJ) {
      let {
        status: ZJ,
        store: cJ,
        busy: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)();
      return function(JJ) {
        return 0 !== (JJ.baf2RxFlags & tZ) && (!JJ.baf2RxFormed || void 0 !== JJ.baf2RxLayout)
      }(ZJ) ? (0, In.jsx)(jW.o, {
        disabled: !cS(ZJ) || eJ,
        onClick: () => {
          cJ.tap("fill", (() => {
            cJ.send("fill")
          }))
        },
        children: sJ(void 0 !== ZJ.baf2RxLayout ? `${eS}rxFillLayout` : `${eS}rxFill`)
      }) : null
    }

    function nS(JJ) {
      let {
        status: ZJ,
        store: cJ,
        readOnly: sJ,
        bare: nJ = !1
      } = JJ;
      const {
        t: WJ
      } = (0, Hs.y)(), PJ = ZJ.baf2RxLayout, [xJ, FJ, iJ] = ZJ.baf2RxDims, hJ = (0, eJ.useMemo)((() => {
        if (void 0 === PJ) return 0;
        const JJ = Uint8Array.from(PJ, ((JJ, ZJ) => ZS(PJ, ZJ)));
        return UP([xJ - 2, FJ - 2, iJ - 2], JJ).max
      }), [PJ, xJ, FJ, iJ]);
      return void 0 === PJ ? null : (0, In.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!nJ && (0, In.jsx)("span", {
          className: "Baf2RxHint",
          children: WJ(`${eS}rxLayoutLine`, {
            amount: Hx(hJ)
          })
        }), !sJ && (0, In.jsx)(jW.e, {
          onClick: () => {
            cJ.send("layout", 0)
          },
          children: WJ(`${eS}rxLayoutHide`)
        })]
      })
    }
    const WS = "buildAFactory2Game:",
      PS = {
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

    function xS(JJ) {
      let {
        id: ZJ,
        title: cJ,
        body: eJ,
        bodyParams: sJ,
        yes: nJ,
        cancel: WJ,
        confirm: PJ
      } = JJ;
      const {
        t: xJ
      } = (0, Hs.y)();
      return (0, In.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": ZJ,
        children: [(0, In.jsx)("h3", {
          id: ZJ,
          children: xJ(cJ)
        }), (0, In.jsx)("p", {
          children: xJ(eJ, sJ)
        }), (0, In.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, In.jsx)(jW.i, {
            onClick: WJ,
            children: xJ(`${WS}rxCancel`)
          }), (0, In.jsx)(jW.Q, {
            onClick: PJ,
            children: xJ(nJ)
          })]
        })]
      })
    }

    function FS(JJ) {
      const [ZJ, cJ] = (0, eJ.useState)((() => JJ.get()));
      return (0, eJ.useEffect)((() => (cJ(JJ.get()), JJ.subscribe((() => {
        cJ(JJ.get())
      })))), [JJ]), ZJ
    }

    function iS(JJ) {
      let {
        kind: ZJ,
        cap: cJ,
        busy: sJ = !1,
        whyNot: nJ = null,
        apart: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, Hs.y)(), [xJ, FJ] = (0, eJ.useState)(!1), iJ = null !== nJ, hJ = (0, eJ.useRef)(null);
      if ((0, eJ.useEffect)((() => {
          iJ && FJ(!1)
        }), [iJ]), (0, eJ.useLayoutEffect)((() => {
          var JJ;
          const ZJ = null === (JJ = hJ.current) || void 0 === JJ ? void 0 : JJ.firstElementChild;
          iJ ? null === ZJ || void 0 === ZJ || ZJ.setAttribute("aria-disabled", "true") : sJ || null === ZJ || void 0 === ZJ || ZJ.removeAttribute("aria-disabled")
        })), !xJ || iJ) return (0, In.jsx)("span", {
        ref: hJ,
        className: "Baf2RxApartWrap",
        children: (0, In.jsx)(jW.i, {
          disabled: sJ,
          className: Ls()({
            Baf2RxNotYet: iJ
          }),
          onClick: () => {
            nJ ? nJ() : FJ(!0)
          },
          children: PJ(`${WS}rxApart`)
        })
      });
      const SJ = "battery" === ZJ,
        RJ = void 0 === cJ ? `${WS}batApartConfirmBodyPlan` : `${WS}batApartConfirmBody`;
      return (0, In.jsx)(xS, {
        id: `baf2ApartTitle_${ZJ}`,
        title: SJ ? `${WS}batApartConfirmTitle` : `${WS}rxApartConfirmTitle`,
        body: SJ ? RJ : `${WS}rxApartConfirmBody`,
        bodyParams: void 0 === cJ ? void 0 : {
          cap: cJ
        },
        yes: `${WS}rxApart`,
        cancel: () => {
          FJ(!1)
        },
        confirm: () => {
          FJ(!1), WJ()
        }
      })
    }

    function hS(JJ) {
      let {
        mood: ZJ,
        big: cJ
      } = JJ;
      const eJ = PS[ZJ],
        sJ = [];
      return eJ.rows.forEach(((JJ, ZJ) => {
        for (let cJ = 0; cJ < JJ.length; cJ++) "." !== JJ[cJ] && sJ.push((0, In.jsx)("rect", {
          x: cJ + 1,
          y: ZJ + 1,
          width: 1,
          height: 1,
          fill: "w" === JJ[cJ] ? "#8fd3ff" : eJ.colour
        }, `${cJ},${ZJ}`))
      })), (0, In.jsxs)("svg", {
        className: Ls()("Baf2RxFace", {
          Big: cJ,
          Alarm: "alarm" === ZJ
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, In.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, In.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), sJ]
      })
    }

    function SS(JJ) {
      return tn(JJ, "+").replace("+", "")
    }

    function RS(JJ) {
      let {
        kind: ZJ,
        dims: cJ,
        cap: eJ,
        disabled: sJ,
        compact: nJ,
        resize: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, Hs.y)(), {
        min: xJ,
        max: FJ
      } = Oc(ZJ), iJ = Math.min(eJ, FJ), hJ = [`${WS}rxWide`, `${WS}rxTall`, `${WS}rxDeep`], SJ = {
        w: String(cJ[0]),
        h: String(cJ[1]),
        d: String(cJ[2]),
        blocks: String(Ex(ZJ, cJ))
      };
      return (0, In.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, In.jsx)("div", {
          className: "Baf2RxSteppers",
          children: cJ.map(((JJ, ZJ) => {
            const nJ = eJ => {
                const sJ = [cJ[0], cJ[1], cJ[2]];
                sJ[ZJ] = JJ + eJ, WJ(sJ)
              },
              SJ = JJ >= iJ;
            return (0, In.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, In.jsx)("button", {
                type: "button",
                "aria-label": PJ(`${WS}rxSmaller`),
                disabled: sJ || JJ <= xJ,
                onClick: () => {
                  nJ(-1)
                },
                children: "\u2212"
              }), (0, In.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [JJ, (0, In.jsx)("small", {
                  children: PJ(hJ[ZJ])
                })]
              }), (0, In.jsx)("button", {
                type: "button",
                "aria-label": PJ(`${WS}rxBigger`),
                disabled: sJ || SJ,
                onClick: () => {
                  nJ(1)
                },
                children: SJ && eJ < FJ ? "\ud83d\udd12" : "+"
              })]
            }, hJ[ZJ])
          }))
        }), !nJ && (0, In.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === ZJ ? PJ(`${WS}rxSizeLine`, {
            ...SJ,
            water: String(bx(cJ))
          }) : PJ(`${WS}batSizeLine`, SJ)
        })]
      })
    }

    function CS(JJ) {
      let {
        on: ZJ,
        label: cJ,
        disabled: eJ,
        locked: sJ,
        pending: nJ,
        toggle: WJ
      } = JJ;
      return (0, In.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": ZJ,
        disabled: eJ,
        "aria-disabled": sJ || void 0,
        className: Ls()("Baf2RxSwitch", {
          On: ZJ,
          Locked: sJ,
          Pending: nJ
        }),
        onClick: WJ,
        children: [(0, In.jsx)("span", {
          className: "Baf2RxKnob"
        }), cJ]
      })
    }
    const tS = "buildAFactory2Game:",
      gS = .95;

    function pS(JJ, ZJ) {
      return 0 !== (JJ.baf2RxFlags & ZJ)
    }

    function qS(JJ) {
      return "cryo" === JJ ? TJ.i : TJ.k
    }

    function jS(JJ) {
      var ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
      return JJ.baf2RxCryo ? {
        BR: "cryo",
        usePerS: null !== (sJ = JJ.baf2RxCryoUse) && void 0 !== sJ ? sJ : 0,
        needPerS: null !== (nJ = JJ.baf2RxCryoNeed) && void 0 !== nJ ? nJ : 0,
        inPerS: null !== (WJ = JJ.baf2RxCryoIn) && void 0 !== WJ ? WJ : 0,
        stored: null !== (PJ = JJ.baf2RxCryoStored) && void 0 !== PJ ? PJ : 0,
        makersShort: null !== (xJ = JJ.baf2RxMixersShort) && void 0 !== xJ ? xJ : 0,
        waterBeside: null !== (FJ = JJ.baf2RxWaterUse) && void 0 !== FJ ? FJ : 0,
        pct: JJ.baf2RxWater
      } : {
        BR: "water",
        usePerS: null !== (ZJ = JJ.baf2RxWaterUse) && void 0 !== ZJ ? ZJ : 0,
        needPerS: null !== (cJ = JJ.baf2RxWaterNeed) && void 0 !== cJ ? cJ : 0,
        inPerS: JJ.baf2RxWaterIn,
        stored: JJ.baf2RxWaterStored,
        makersShort: null !== (eJ = JJ.baf2RxCondensersShort) && void 0 !== eJ ? eJ : 0,
        waterBeside: 0,
        pct: JJ.baf2RxWater
      }
    }

    function IS(JJ) {
      const ZJ = "running" === JJ.baf2RxState || "idle" === JJ.baf2RxState;
      return JJ.baf2RxFormed && JJ.baf2RxTarget !== JJ.baf2RxThrottle && ZJ ? wS(JJ, JJ.baf2RxTarget) : null
    }

    function wS(JJ, ZJ) {
      const [cJ, eJ, sJ, , , , nJ, , WJ] = JJ.baf2RxStats, PJ = pS(JJ, RZ), xJ = jS(JJ), FJ = xJ.pct / 100, {
        gen: iJ,
        out: hJ,
        load: SJ
      } = function(JJ, ZJ, cJ, eJ) {
        const sJ = cJ ? yP : 1,
          nJ = Math.min(JJ.fuelHeat * sJ * Math.max(0, Math.min(1, ZJ)), JJ.size * sJ);
        return {
          gen: nJ,
          out: nJ,
          load: xx(nJ, JJ.cooling, eJ)
        }
      }({
        fuelHeat: cJ,
        cooling: eJ,
        size: sJ
      }, ZJ / 100, PJ, FJ), RJ = ix(nJ || XP(...JJ.baf2RxDims)), CJ = JJ.baf2RxHeat, tJ = Math.abs(SJ - CJ), gJ = function(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TJ.k;
        const nJ = cJ ? yP : 1,
          WJ = Math.min(JJ.fuelHeat * nJ * ZJ / 100, JJ.size * nJ),
          PJ = WJ,
          xJ = JJ.fuelHeat * nJ,
          FJ = JJ.cooling * Px(eJ.pct / 100),
          iJ = xJ > 0 && FJ < JJ.size * nJ ? Math.floor(100 * FJ / xJ) : 100,
          hJ = WJ * sJ - eJ.inPerS;
        return {
          out: PJ,
          hotAbove: iJ >= 100 ? null : Math.max(0, iJ),
          waterSecs: eJ.pct >= 100 && hJ > 1e-6 ? Math.max(0, eJ.stored) / hJ : null
        }
      }({
        fuelHeat: cJ,
        cooling: eJ,
        size: sJ
      }, ZJ, PJ, {
        pct: xJ.pct,
        inPerS: xJ.inPerS,
        stored: xJ.stored
      }, qS(xJ.BR));
      return {
        pct: ZJ,
        out: hJ,
        coolPerS: iJ * qS(xJ.BR),
        pelletsPerMin: WJ > 0 ? hJ / WJ * 60 : 0,
        settle: SJ,
        settleS: tJ > 2 ? RJ * Math.log(tJ / 2) : 0,
        overheatS: SJ > 100 && CJ < 100 ? RJ * Math.log((SJ - CJ) / (SJ - 100)) : null,
        hotAbove: gJ.hotAbove,
        coolantSecs: gJ.waterSecs
      }
    }

    function LS(JJ) {
      return JJ.baf2RxThrottle <= 0 && "running" !== JJ.baf2RxState ? 0 : wS(JJ, JJ.baf2RxTarget).pelletsPerMin / 60
    }

    function AS(JJ, ZJ) {
      if (JJ <= 0 || ZJ <= 0) return 0;
      const cJ = JJ / ZJ;
      return cJ < .25 ? 1 : cJ < .5 ? 2 : cJ < .8 ? 3 : 4
    }

    function bS(JJ, ZJ) {
      const cJ = {};
      for (const [eJ, sJ] of Object.entries(ZJ.params)) cJ[eJ] = "time" === eJ ? qn(JJ, sJ) : "amount" === eJ ? Hx(sJ) : String(Math.round(sJ));
      return JJ(ZJ.key, cJ)
    }

    function ES(JJ, ZJ) {
      return {
        key: `${tS}${JJ}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: ZJ
      }
    }

    function HS(JJ) {
      var ZJ;
      const cJ = pS(JJ, RZ),
        eJ = "running" === JJ.baf2RxState,
        sJ = Cx(JJ),
        nJ = JJ.baf2RxHeat;
      var WJ;
      if (eJ && nJ > lP) return {
        key: null !== (WJ = sJ.fix) && void 0 !== WJ ? WJ : `${tS}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const PJ = eJ ? wS(JJ, JJ.baf2RxTarget).coolantSecs : null,
        xJ = "cryo" === jS(JJ).BR;
      if (null !== PJ && PJ >= 1 && PJ <= 30) return ES(xJ ? "rxWarnCryo" : "rxWarnWater", "bad");
      const FJ = mP(XP(...JJ.baf2RxDims)).waste,
        iJ = eJ ? Ix(JJ, FJ, LS(JJ)).fullInS : null;
      if (null !== iJ && iJ <= 120 && JJ.baf2RxWaste >= .5 * FJ) return ES("rxWarnWaste", "warn");
      if (null !== PJ && PJ >= 1) return ES(xJ ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: PJ
      });
      const hJ = "noWater" === JJ.baf2RxState && nJ > lP;
      if (JJ.baf2RxDamage >= 1 && !hJ) return ES("rxDamagedHeals", "warn", {
        pct: JJ.baf2RxDamage
      });
      if (JJ.baf2RxCryoCut) return ES("rxFix_cryoCut", "warn");
      const SJ = jS(JJ);
      if ("noWater" === JJ.baf2RxState && "cryo" === SJ.BR) return ES("noWater" === JJ.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const RJ = sJ.fix === `${tS}rxFix_scramCool` || "idle" === JJ.baf2RxState && JJ.baf2RxTarget <= 0;
      if (RJ && JJ.baf2RxFuel <= 0) return ES("rxFix_noFuel", "warn");
      if (RJ && JJ.baf2RxWaterIn <= 0 && (null !== (ZJ = JJ.baf2RxCryoIn) && void 0 !== ZJ ? ZJ : 0) <= 0) return ES("rxFix_noWater", "warn");
      const CJ = sJ.fix === `${tS}rxFix_scramCool` ? gx(JJ) : null;
      if (null !== CJ) return {
        key: CJ.key,
        params: {
          amount: CJ.amount
        },
        tone: "info"
      };
      if ("running" !== JJ.baf2RxState && "idle" !== JJ.baf2RxState && null !== sJ.fix) return {
        key: sJ.fix,
        params: {},
        tone: "scram" === JJ.baf2RxState ? "info" : hJ ? "bad" : "warn"
      };
      var tJ;
      if ("idle" === JJ.baf2RxState && JJ.baf2RxTarget <= 0) return {
        key: null !== (tJ = sJ.fix) && void 0 !== tJ ? tJ : `${tS}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const gJ = JJ.baf2RxCryoStarved;
      if ("cryo" === SJ.BR && gJ && SJ.needPerS > 0 && SJ.usePerS < gS * SJ.needPerS) return ES("noWater" === gJ ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const pJ = "cryo" === SJ.BR,
        qJ = SJ.needPerS > 0 && SJ.usePerS < gS * SJ.needPerS;
      if (pJ ? qJ || SJ.makersShort > 0 && SJ.pct < 100 : SJ.pct < 100) {
        const ZJ = pJ && qJ ? Math.floor(100 * SJ.usePerS / SJ.needPerS) : Math.min(100, SJ.pct);
        if (SJ.makersShort > 0) {
          return ES(`${pJ?"rxCryoShortLine":"rxWaterShortLine"}${1===SJ.makersShort?"One":""}${!pJ&&JJ.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: ZJ,
            count: SJ.makersShort
          })
        }
        return ES(pJ ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: ZJ
        })
      }
      const jJ = function(JJ) {
        const [ZJ, cJ, eJ] = JJ.baf2RxStats, sJ = jS(JJ), nJ = Fx({
          fuelHeat: ZJ,
          cooling: cJ,
          size: eJ
        }, "cryo" === sJ.BR ? TJ.e : 1, !0);
        return Math.max(0, nJ * qS(sJ.BR) - sJ.inPerS)
      }(JJ);
      if (cJ && jJ > 0) return ES("cryo" === SJ.BR ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(jJ)
      });
      if (nJ >= nx) return ES("rxHotLine", "warn");
      const IJ = wS(JJ, JJ.baf2RxTarget);
      var wJ;
      if (null !== IJ.overheatS) return ES("rxWillOverheat", "bad", {
        pct: JJ.baf2RxTarget,
        time: IJ.overheatS,
        safe: null !== (wJ = IJ.hotAbove) && void 0 !== wJ ? wJ : 100
      });
      if (Math.abs(IJ.settle - nJ) >= 3) return ES("rxSettling", "info", {
        pct: JJ.baf2RxTarget,
        heat: Math.round(IJ.settle),
        time: IJ.settleS
      });
      const LJ = gx(JJ);
      if (null !== LJ) return {
        key: LJ.key,
        params: {
          amount: LJ.amount
        },
        tone: "info"
      };
      const AJ = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== ZJ && ("running" !== ZJ || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === JJ.rods ? `${hx}rxLimitNoRods` : `${hx}rxLimit_${sx(JJ)}`
      }({
        rods: JJ.baf2RxStats[3],
        ...tx(JJ)
      }, JJ.baf2RxState, JJ.baf2RxOut >= gS * JJ.baf2RxMaxNow, !1);
      if (AJ === `${tS}rxLimit_size`) {
        const [ZJ, , cJ, eJ] = JJ.baf2RxStats, sJ = eJ > 0 && ZJ > 0 ? Math.ceil(cJ / (ZJ / eJ) - 1e-9) : eJ, nJ = JJ.baf2RxDims.every((JJ => JJ >= Oc("reactor").max));
        if (sJ < eJ) return ES(nJ ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: sJ,
          have: eJ
        });
        if (nJ) return ES("rxLimit_sizeMax", "info")
      }
      return null !== AJ ? {
        key: AJ,
        params: {},
        tone: "info"
      } : ES("rxSteady", "ok", {
        pct: JJ.baf2RxTarget
      })
    }

    function aS(JJ) {
      var ZJ;
      if (JJ.melted) return ES("rxMeltedBody", "bad");
      if (-1 === JJ.bad) return ES("rxFix_noRoom", "warn");
      if (JJ.bad > 0) return ES(1 === JJ.bad ? "rxBadOne" : "rxBad", "warn", {
        count: JJ.bad
      });
      if (JJ.left > 0) {
        const ZJ = 1 === JJ.left ? "One" : "";
        return ES(JJ.canFill ? `rxPlanLeft${ZJ}` : `rxPlanLeftNoFill${ZJ}`, "info", {
          count: JJ.left
        })
      }
      if (0 === JJ.rods) return ES("rxLimitNoRods", "warn");
      const cJ = null !== (ZJ = JJ.idle) && void 0 !== ZJ ? ZJ : 0;
      return cJ > 0 ? ES(1 === cJ ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: cJ
      }) : ES("rxPlanReady", "ok")
    }

    function vS(JJ) {
      return Math.floor(Math.max(0, JJ[1] - 1) / 2)
    }

    function zS(JJ) {
      if (JJ >= oP && JJ < Jx) {
        const ZJ = JJ - oP;
        return {
          key: 0 === ZJ ? `${tS}rxWhy_rodAlone` : 1 === ZJ ? `${tS}rxWhy_rodOne` : `${tS}rxWhy_rod`,
          params: {
            count: String(ZJ),
            heat: String(GP * (1 + kP * ZJ))
          }
        }
      }
      return JJ === Jx ? {
        key: `${tS}rxWhy_channel`,
        params: {
          amount: String(MP)
        }
      } : JJ === Zx ? {
        key: `${tS}rxWhy_deadChannel`,
        params: {}
      } : JJ === cx ? {
        key: `${tS}rxWhy_graphite`,
        params: {}
      } : {
        key: `${tS}rxWhy_core`,
        params: {}
      }
    }
    const QS = "buildAFactory2Game:";

    function VS(JJ, ZJ) {
      return 0 !== (JJ.baf2RxFlags & ZJ)
    }

    function GS(JJ) {
      let {
        status: ZJ,
        pending: cJ,
        store: eJ,
        explain: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Hs.y)(), WJ = VS(ZJ, SZ), PJ = ZJ.baf2RxTarget, xJ = ZJ.baf2RxThrottle, FJ = function(JJ) {
        return {
          press: () => {
            JJ.throttlePress()
          },
          drag: ZJ => {
            JJ.throttleDrag(ZJ)
          },
          release: () => {
            JJ.throttleRelease()
          }
        }
      }(eJ), iJ = null === (hJ = wS(ZJ, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, hJ - 10),
        red: hJ
      };
      var hJ;
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2RxThrottle", {
          Off: WJ
        }),
        onClick: () => {
          WJ && sJ(`${QS}rxWhy_startFirst`)
        },
        children: [(0, In.jsx)("span", {
          className: "HideNarrow",
          children: nJ(`${QS}rxThrottle`)
        }), (0, In.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, In.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: PJ,
            disabled: WJ,
            style: WJ ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": nJ(`${QS}rxThrottle`),
            onPointerDown: () => {
              FJ.press();
              const JJ = () => {
                window.removeEventListener("pointerup", JJ), window.removeEventListener("pointercancel", JJ), FJ.release()
              };
              window.addEventListener("pointerup", JJ), window.addEventListener("pointercancel", JJ)
            },
            onKeyUp: FJ.release,
            onChange: JJ => {
              FJ.drag(Number(JJ.target.value))
            }
          }), (0, In.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${iJ.amber}%, #ffb020 ${iJ.amber}% ${iJ.red}%, #ff3b30 ${iJ.red}%)`
            },
            "aria-hidden": "true"
          }), (0, In.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${xJ}% + ${8*(1-xJ/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, In.jsxs)("b", {
          children: [`${PJ}%`, (0, In.jsx)("i", {
            className: Ls()("Baf2RxPendingDot", {
              On: cJ
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function kS(JJ) {
      let {
        status: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)(), eJ = wS(ZJ, ZJ.baf2RxTarget), sJ = jS(ZJ).BR, nJ = cJ("cryo" === sJ ? `${QS}rxRateCryo` : `${QS}rxRateWater`, {
        rate: SS(eJ.coolPerS)
      }), WJ = cJ(`${QS}rxChain`, {
        pct: String(ZJ.baf2RxTarget),
        out: Hx(eJ.out),
        heat: String(Math.round(eJ.settle)),
        coolant: nJ
      }), PJ = null !== eJ.coolantSecs ? eJ.coolantSecs >= 1 ? cJ("cryo" === sJ ? `${QS}rxThrottleCryoOut` : `${QS}rxThrottleWaterOut`, {
        time: qn(cJ, eJ.coolantSecs)
      }) : cJ("cryo" === sJ ? `${QS}rxThrottleCryoDry` : `${QS}rxThrottleWaterDry`) : null;
      return (0, In.jsxs)("p", {
        className: "Baf2RxChain",
        children: [WJ, null !== PJ ? (0, In.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", PJ]
        }) : (0, In.jsxs)("span", {
          children: [" \xb7 ", cJ(`${QS}rxChainPellets`, {
            amount: ax(eJ.pelletsPerMin)
          })]
        })]
      })
    }

    function dS(JJ) {
      let {
        view: ZJ,
        store: cJ,
        explain: sJ,
        explainOnce: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, Hs.y)(), {
        status: PJ
      } = ZJ, [xJ, FJ] = (0, eJ.useState)(!1), iJ = VS(PJ, SZ), SJ = VS(PJ, RZ), RJ = !VS(PJ, gZ), CJ = PJ.baf2RxHeat > 100;
      return (0, In.jsxs)(In.Fragment, {
        children: [(0, In.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, In.jsx)(GS, {
            status: PJ,
            pending: ZJ.throttlePending,
            store: cJ,
            explain: sJ
          }), (0, In.jsx)(CS, {
            on: SJ,
            label: SJ ? WJ(`${QS}rxOdLeft`, {
              time: qn(WJ, PJ.baf2RxOdLeft)
            }) : WJ(`${QS}rxOverdrive`),
            locked: RJ,
            pending: 0 !== (ZJ.pendingFlags & RZ),
            toggle: () => {
              RJ ? sJ(`${QS}rxOverdriveTier`, {
                amount: String(hJ(13))
              }) : SJ ? cJ.setFlag(RZ, !1) : ZJ.odConfirmed ? cJ.setFlag(RZ, !0) : FJ(!0)
            }
          }), iJ || ZJ.startGuard ? (0, In.jsx)(jW.u, {
            disabled: ZJ.busy.has("start") || ZJ.startGuard,
            onClick: () => {
              cJ.tap("start", (() => {
                cJ.setFlag(SZ, !1)
              }))
            },
            children: WJ(ZJ.startGuard ? `${QS}rxStarting` : `${QS}rxStart`)
          }) : (0, In.jsx)("span", {
            className: Ls()("Baf2RxScram", {
              Pulse: CJ
            }),
            children: (0, In.jsx)(jW.Q, {
              onClick: () => {
                cJ.shutDown()
              },
              children: WJ(`${QS}rxScram`)
            })
          })]
        }), (0, In.jsx)(kS, {
          status: PJ
        }), xJ && (0, In.jsx)(xS, {
          id: "baf2RxOdTitle",
          title: `${QS}rxOdConfirmTitle`,
          body: `${QS}rxOdConfirmBody`,
          yes: `${QS}rxOdConfirm`,
          cancel: () => {
            FJ(!1)
          },
          confirm: () => {
            FJ(!1), cJ.tap("odConfirm", (() => {
              cJ.confirmOverdrive(), cJ.setFlag(RZ, !0)
            })), nJ(`${QS}rxWhy_overdrive`)
          }
        })]
      })
    }

    function MS(JJ) {
      let {
        view: ZJ,
        store: cJ,
        keepSize: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), {
        status: nJ
      } = ZJ;
      return (0, In.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, In.jsx)(RS, {
          kind: "reactor",
          dims: ZJ.dims,
          cap: nJ.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: JJ => {
            cJ.resize(JJ)
          }
        }), eJ ? (0, In.jsx)(jW.i, {
          onClick: eJ,
          children: sJ(`${QS}rxKeepSize`)
        }) : (0, In.jsxs)(In.Fragment, {
          children: [(0, In.jsx)(CS, {
            on: ZJ.guide,
            label: sJ(`${QS}rxGuide`),
            toggle: () => {
              cJ.toggleGuide()
            }
          }), VS(nJ, qZ) && (0, In.jsx)(CS, {
            on: ZJ.starter,
            label: sJ(`${QS}rxStarter`),
            toggle: () => {
              cJ.toggleStarter()
            }
          }), (0, In.jsx)(sS, {
            status: nJ,
            store: cJ,
            busy: ZJ.busy.has("fill")
          })]
        })]
      })
    }

    function YS(JJ) {
      let {
        need: ZJ,
        kind: cJ = "reactor",
        explain: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), nJ = ZJ.length <= 3, WJ = ZJ.reduce(((JJ, ZJ) => {
        let [, cJ] = ZJ;
        return JJ + cJ
      }), 0);
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2RxParts", {
          Compact: !nJ
        }),
        onClick: () => {
          eJ("battery" === cJ ? `${QS}batWhy_store` : `${QS}rxShellHint`)
        },
        children: [WJ > 0 && (0, In.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === WJ ? sJ(`${QS}rxBlocksOne`) : sJ(`${QS}rxBlocks`, {
            blocks: String(WJ)
          })
        }), 0 === ZJ.length ? (0, In.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: sJ("battery" === cJ ? `${QS}batPartsDone` : `${QS}rxShellDone`)
        }) : qx(ZJ).map((JJ => {
          let [ZJ, cJ, eJ] = JJ;
          const WJ = function(JJ) {
            const ZJ = Ax[JJ];
            if (void 0 === ZJ) return null;
            const [cJ, eJ, sJ] = wx[ZJ].colour.map((JJ => Math.round(255 * JJ)));
            return `rgb(${cJ}, ${eJ}, ${sJ})`
          }(ZJ);
          return (0, In.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Jn.h)(sJ, ZJ),
            children: [(0, In.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === WJ ? {
                visibility: "hidden"
              } : {
                background: WJ
              },
              title: sJ(`${QS}rxShopGhost`)
            }), (0, In.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, In.jsx)(vs.b, {
                itemName: ZJ,
                amount: 0
              })
            }), (0, In.jsx)("span", {
              className: "Baf2RxChipName",
              children: nJ ? `${cJ} ${PJ=(0,Jn.h)(sJ,ZJ),PJ.replace(/^(Reactor|Battery) (?=\S)/,"")}` : cJ
            }), eJ >= cJ ? (0, In.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, In.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: nJ ? sJ(`${QS}rxShopShort`, {
                count: String(cJ - eJ)
              }) : "\u2212" + (cJ - eJ)
            })]
          }, ZJ);
          var PJ
        }))]
      })
    }
    const uS = "buildAFactory2Game:";

    function OS(JJ) {
      var ZJ, cJ, sJ, nJ, WJ, PJ, xJ;
      let {
        store: FJ,
        close: iJ
      } = JJ;
      const {
        t: hJ
      } = (0, Hs.y)(), SJ = uW(), RJ = FS(FJ), {
        explained: CJ,
        explain: tJ
      } = Th("baf2RxExplained"), gJ = (0, eJ.useCallback)(((JJ, ZJ) => {
        tJ(hJ(JJ, ZJ))
      }), [tJ, hJ]), pJ = null === RJ || void 0 === RJ ? void 0 : RJ.status, qJ = !0 === (null === pJ || void 0 === pJ ? void 0 : pJ.baf2BatReadOnly), jJ = JJ => {
        pJ && SJ.send(hZ(pJ.baf2BatAt, JJ))
      }, [IJ, wJ, LJ] = null !== (ZJ = null === RJ || void 0 === RJ ? void 0 : RJ.dims) && void 0 !== ZJ ? ZJ : [0, 0, 0], AJ = Hx(null !== (cJ = null === RJ || void 0 === RJ ? void 0 : RJ.tS) && void 0 !== cJ ? cJ : 0), bJ = !0 === (null === pJ || void 0 === pJ ? void 0 : pJ.baf2BatFormed), EJ = null !== (sJ = null === pJ || void 0 === pJ ? void 0 : pJ.baf2BatStored) && void 0 !== sJ ? sJ : 0, HJ = Math.max(1, null !== (nJ = null === pJ || void 0 === pJ ? void 0 : pJ.baf2BatIslandCap) && void 0 !== nJ ? nJ : 1), aJ = Math.min(100, 100 * EJ / HJ), vJ = null === pJ || void 0 === pJ ? void 0 : pJ.baf2BatNetPerS, zJ = function(JJ, ZJ, cJ) {
        return cJ > 0 && ZJ >= cJ ? "full" : void 0 !== JJ && JJ >= .05 ? "charging" : void 0 !== JJ && JJ <= -.05 && ZJ > 0 ? "draining" : "steady"
      }(vJ, EJ, null !== (WJ = null === pJ || void 0 === pJ ? void 0 : pJ.baf2BatIslandCap) && void 0 !== WJ ? WJ : 0), QJ = null !== (PJ = null === pJ || void 0 === pJ ? void 0 : pJ.baf2BatMadePerS) && void 0 !== PJ ? PJ : 0, VJ = null !== (xJ = null === pJ || void 0 === pJ ? void 0 : pJ.baf2BatUsedPerS) && void 0 !== xJ ? xJ : 0;
      let GJ, kJ = {},
        dJ = "info";
      if (pJ)
        if (bJ) "charging" === zJ ? (GJ = `${uS}batLine_charging`, kJ = {
          time: qn(hJ, (HJ - EJ) / Math.max(.05, null !== vJ && void 0 !== vJ ? vJ : 0))
        }, dJ = "ok") : "draining" === zJ ? (GJ = `${uS}batLine_draining`, kJ = {
          time: qn(hJ, EJ / Math.max(.05, -(null !== vJ && void 0 !== vJ ? vJ : 0)))
        }, dJ = "warn") : GJ = "full" === zJ ? `${uS}batLine_full` : EJ <= 0 && VJ > 0 ? `${uS}batLine_empty` : `${uS}batLine_steady`;
        else {
          var MJ;
          const JJ = aS({
            left: pJ.baf2BatNeed.reduce(((JJ, ZJ) => {
              let [, cJ] = ZJ;
              return JJ + cJ
            }), 0),
            bad: pJ.baf2BatBad,
            rods: 1,
            canFill: !0 === pJ.baf2BatCanFill,
            melted: !1
          });
          GJ = JJ.key, kJ = {
            count: String(null !== (MJ = JJ.params.count) && void 0 !== MJ ? MJ : 0)
          }, dJ = JJ.tone
        }
      else GJ = `${uS}batLine_steady`;
      const YJ = Math.max(QJ, VJ, 1);
      return (0, In.jsx)(qW.e, {
        close: iJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, In.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, In.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, In.jsx)(vs.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, In.jsxs)("div", {
                children: [(0, In.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: hJ(`${uS}batTitle`)
                }), pJ && (0, In.jsxs)("p", {
                  className: Ls()("Baf2RxSubtitle", {
                    good: bJ && "charging" === zJ,
                    warn: bJ && "draining" === zJ
                  }),
                  children: [IJ, "\xd7", wJ, "\xd7", LJ, " \xb7 ", hJ(bJ ? `${uS}batState_${zJ}` : `${uS}rxSubPlanShort`)]
                })]
              })]
            }), (0, In.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [pJ && !qJ && (0, In.jsx)(iS, {
                kind: "battery",
                cap: bJ ? AJ : void 0,
                busy: null === RJ || void 0 === RJ ? void 0 : RJ.busy.has("apart"),
                apart: () => {
                  FJ.tap("apart", (() => {
                    jJ("apart")
                  }))
                }
              }), (0, In.jsx)(jW.m, {
                onClick: iJ
              })]
            })]
          }), RJ && pJ && (0, In.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, In.jsxs)("div", {
              className: Ls()("Baf2RxFlow Baf2BatFlow", {
                Plan: !bJ
              }),
              children: [(0, In.jsx)(fh, {
                kind: "Power",
                label: hJ(`${uS}batMade`),
                number: bJ ? `\u26a1 ${Hx(QJ)}/s` : "\u2014",
                note: hJ(`${uS}batMadeNote`),
                share: bJ ? QJ / YJ : void 0,
                onExplain: () => {
                  gJ(`${uS}batWhy_made`)
                }
              }), (0, In.jsx)(Xh, {
                kind: "Power",
                step: bJ ? AS(QJ, YJ) : 0,
                planned: !bJ
              }), (0, In.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  gJ(`${uS}batWhy_store`)
                },
                children: [(0, In.jsx)(Uh, {
                  max: 100,
                  bands: [{
                    upTo: bJ ? aJ : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, In.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, In.jsx)("b", {
                    className: "Baf2BatStored",
                    children: bJ ? hJ(`${uS}batStoredOf`, {
                      amount: Hx(EJ),
                      cap: Hx(pJ.baf2BatIslandCap)
                    }) : hJ(`${uS}batWillHold`, {
                      cap: AJ
                    })
                  }), (0, In.jsx)("span", {
                    children: hJ(`${uS}batAdds`, {
                      cap: AJ
                    })
                  }), bJ && (0, In.jsx)("small", {
                    children: hJ(`${uS}batBreakNote`, {
                      cap: AJ
                    })
                  })]
                })]
              }), (0, In.jsx)(Xh, {
                kind: "Power",
                step: bJ ? AS(VJ, YJ) : 0,
                planned: !bJ
              }), (0, In.jsx)(fh, {
                kind: "Power",
                label: hJ(`${uS}batUsed`),
                number: bJ ? `\u26a1 ${Hx(VJ)}/s` : "\u2014",
                note: hJ(`${uS}batUsedNote`),
                share: bJ ? VJ / YJ : void 0,
                onExplain: () => {
                  gJ(`${uS}batWhy_used`)
                }
              })]
            }), (0, In.jsx)(oh, {
              text: hJ(GJ, kJ),
              tone: dJ,
              explained: CJ
            }), qJ ? (0, In.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: hJ(`${uS}rxNotYours`)
            }) : !bJ && (0, In.jsxs)(In.Fragment, {
              children: [(0, In.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, In.jsx)(RS, {
                  kind: "battery",
                  dims: RJ.dims,
                  cap: pJ.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: JJ => {
                    FJ.resize(JJ)
                  }
                }), (0, In.jsx)(CS, {
                  on: RJ.guide,
                  label: hJ(`${uS}rxGuide`),
                  toggle: () => {
                    FJ.toggleGuide()
                  }
                }), pJ.baf2BatCanFill && (0, In.jsx)(jW.o, {
                  disabled: !jx("battery", pJ.baf2BatNeed) || RJ.busy.has("fill"),
                  onClick: () => {
                    FJ.tap("fill", (() => {
                      jJ("fill")
                    }))
                  },
                  children: hJ(`${uS}rxFill`)
                })]
              }), (0, In.jsx)(YS, {
                need: pJ.baf2BatNeed,
                kind: "battery",
                explain: gJ
              })]
            })]
          })]
        })
      })
    }
    const KS = "buildAFactory2Game:",
      lS = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function NS(JJ, ZJ) {
      return JJ === TP ? null : ZJ ? "#4a4440" : JJ < Jx ? lS[JJ - oP] : JJ === Jx ? "#3fd0f0" : JJ === Zx ? "#2c3e4c" : "#55585e"
    }

    function yS(JJ) {
      let {
        inner: ZJ,
        looks: cJ,
        layer: eJ,
        setLayer: sJ,
        glow: nJ,
        melted: WJ,
        explain: PJ
      } = JJ;
      const {
        t: xJ
      } = (0, Hs.y)(), [FJ, iJ, hJ] = ZJ, SJ = Math.max(0, Math.min(iJ - 1, eJ)), RJ = [];
      for (let tJ = 0; tJ < hJ; tJ++)
        for (let JJ = 0; JJ < FJ; JJ++) {
          var CJ;
          const ZJ = null !== (CJ = cJ[(SJ * hJ + tJ) * FJ + JJ]) && void 0 !== CJ ? CJ : TP,
            eJ = NS(ZJ, WJ),
            sJ = ZJ >= oP && ZJ < Jx;
          RJ.push(null === eJ ? (0, In.jsx)("circle", {
            cx: JJ + .5,
            cy: tJ + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${JJ},${tJ}`) : (0, In.jsx)("rect", {
            x: JJ + .06,
            y: tJ + .06,
            width: .88,
            height: .88,
            fill: eJ,
            opacity: sJ && !WJ ? .5 + .5 * nJ : 1,
            onClick: JJ => {
              JJ.stopPropagation();
              const cJ = zS(ZJ);
              PJ(cJ.key, cJ.params)
            }
          }, `${JJ},${tJ}`))
        }
      return (0, In.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, In.jsx)("svg", {
          className: Ls()("Baf2RxMapGrid", {
            Melted: WJ
          }),
          viewBox: `0 0 ${Math.max(1,FJ)} ${Math.max(1,hJ)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": xJ(`${KS}rxWhy_core`),
          onClick: () => {
            PJ(`${KS}rxWhy_core`, {})
          },
          children: RJ
        }), iJ > 1 && (0, In.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, In.jsx)("button", {
            type: "button",
            "aria-label": xJ(`${KS}rxLayerDown`),
            disabled: SJ <= 0,
            onClick: () => {
              sJ(SJ - 1)
            },
            children: "\u25bc"
          }), (0, In.jsxs)("span", {
            children: [(0, In.jsx)("span", {
              className: "HideNarrow",
              children: xJ(`${KS}rxLayer`, {
                n: String(SJ + 1),
                of: String(iJ)
              })
            }), (0, In.jsx)("span", {
              className: "ShowNarrow",
              children: xJ(`${KS}rxLayerShort`, {
                n: String(SJ + 1),
                of: String(iJ)
              })
            })]
          }), (0, In.jsx)("button", {
            type: "button",
            "aria-label": xJ(`${KS}rxLayerUp`),
            disabled: SJ >= iJ - 1,
            onClick: () => {
              sJ(SJ + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const DS = "buildAFactory2Game:",
      BS = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: NP,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Rx,
        kind: "red"
      }],
      rS = [50, NP, 100];

    function mS(JJ) {
      let {
        stats: ZJ,
        t: cJ,
        explain: eJ
      } = JJ;
      const sJ = sx(ZJ),
        nJ = Math.max(1, ZJ.fuelHeat, ZJ.cooling, ZJ.size),
        WJ = [
          ["fuel", `${DS}rxBarRods`, ZJ.fuelHeat],
          ["cooling", `${DS}rxBarCooling`, ZJ.cooling],
          ["size", `${DS}rxBarSize`, ZJ.size]
        ];
      return (0, In.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          eJ(`${DS}rxWhy_bars`)
        },
        children: [(0, In.jsx)("span", {
          className: "Baf2RxMostLine",
          children: cJ(`${DS}rxMost`, {
            amount: Hx(Math.min(ZJ.fuelHeat, ZJ.cooling, ZJ.size))
          })
        }), (0, In.jsx)("span", {
          className: "Baf2RxMostBars",
          children: WJ.map((JJ => {
            let [ZJ, eJ, WJ] = JJ;
            return (0, In.jsxs)("span", {
              className: Ls()("Baf2RxMostBar", ZJ, {
                Low: ZJ === sJ
              }),
              children: [(0, In.jsx)("small", {
                children: cJ(eJ)
              }), (0, In.jsx)("i", {
                children: (0, In.jsx)("b", {
                  style: {
                    width: 100 * WJ / nJ + "%"
                  }
                })
              })]
            }, ZJ)
          }))
        })]
      })
    }

    function fS(JJ) {
      var ZJ;
      let {
        view: cJ,
        heat: sJ,
        settle: nJ,
        settleLine: WJ,
        settleBad: PJ,
        explain: xJ
      } = JJ;
      const {
        t: FJ
      } = (0, Hs.y)(), {
        status: iJ
      } = cJ, hJ = iJ.baf2RxAt.join(","), [SJ, RJ] = (0, eJ.useState)((() => vS(cJ.inner)));
      (0, eJ.useEffect)((() => {
        RJ(vS(cJ.inner))
      }), [hJ, cJ.inner[1]]);
      const CJ = null !== (ZJ = cJ.plan) && void 0 !== ZJ ? ZJ : tx(iJ),
        tJ = cJ.plan ? cJ.plan.powerPerUnit : iJ.baf2RxStats[8],
        gJ = null === sJ ? null : "alarm" === (pJ = Sx(iJ)) ? "red" : "hot" === pJ ? "hot" : "warm" === pJ ? "warm" : "cold";
      var pJ;
      const qJ = !iJ.baf2RxFormed && function(JJ, ZJ) {
          return 0 !== (JJ.baf2RxFlags & ZJ)
        }(iJ, CZ),
        jJ = iJ.baf2RxDamage,
        IJ = iJ.baf2RxDamageTrend;
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2RxCore", null !== gJ && void 0 !== gJ ? gJ : "plan"),
        children: [(0, In.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, In.jsx)(yS, {
            inner: cJ.inner,
            looks: cJ.looks,
            layer: SJ,
            setLayer: RJ,
            glow: iJ.baf2RxFormed ? iJ.baf2RxThrottle / 100 : 1,
            melted: qJ,
            explain: xJ
          }), (0, In.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              xJ(`${DS}rxWhy_heat`)
            },
            children: [null !== sJ ? (0, In.jsxs)(In.Fragment, {
              children: [(0, In.jsx)("b", {
                children: FJ(`${DS}rxHeatPct`, {
                  pct: String(sJ)
                })
              }), (0, In.jsx)("span", {
                className: Ls()("Baf2RxBand", gJ),
                children: FJ(`${DS}rxBand_${gJ}`)
              })]
            }) : (0, In.jsx)("b", {
              children: FJ(`${DS}rxHeat`)
            }), null !== WJ && (0, In.jsx)("span", {
              className: Ls()("Baf2RxSettle", {
                Bad: PJ
              }),
              children: WJ
            }), jJ >= 1 && (0, In.jsxs)("span", {
              className: Ls()("Baf2RxDamage", IJ),
              children: [FJ(`${DS}rxDamageLine`, {
                pct: String(jJ)
              }), " \xb7 ", FJ(`${DS}rxDamage_${IJ}`), (0, In.jsx)("i", {
                children: (0, In.jsx)("b", {
                  style: {
                    width: `${Math.min(100,jJ)}%`
                  }
                })
              })]
            })]
          }), (0, In.jsx)(Uh, {
            max: Rx,
            bands: BS,
            ticks: rS,
            now: sJ,
            settle: nJ,
            settleTone: PJ ? "bad" : null,
            onExplain: () => {
              xJ(`${DS}rxWhy_heat`)
            }
          })]
        }), (0, In.jsx)(mS, {
          stats: CJ,
          t: FJ,
          explain: xJ
        }), tJ > 0 && (0, In.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            xJ(`${DS}rxWhy_perPellet`)
          },
          children: FJ(`${DS}rxPerPellet`, {
            amount: Hx(tJ)
          })
        })]
      })
    }

    function XS(JJ, ZJ) {
      var cJ;
      if (!JJ.baf2RxStore) return {
        note: ZJ(`${DS}rxUpTo`, {
          amount: Hx(JJ.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [eJ, sJ] = JJ.baf2RxStore, nJ = sJ > 0 ? eJ / sJ : 0, WJ = String(Math.floor(100 * nJ)), PJ = null !== (cJ = JJ.baf2RxStoreNetPerS) && void 0 !== cJ ? cJ : 0, xJ = function(JJ) {
        var ZJ, cJ;
        const [eJ, sJ] = null !== (ZJ = JJ.baf2RxStore) && void 0 !== ZJ ? ZJ : [0, 0], nJ = null !== (cJ = JJ.baf2RxStoreNetPerS) && void 0 !== cJ ? cJ : 0;
        return sJ > 0 && eJ >= sJ - 1 ? "running" === JJ.baf2RxState ? `${tS}rxStoreFull` : `${tS}rxStoreFullOnly` : nJ > .05 ? `${tS}rxStoreLine` : nJ < -.05 ? "running" === JJ.baf2RxState ? `${tS}rxStoreUsesMore` : `${tS}rxStoreDraining` : `${tS}rxStorePct`
      }(JJ);
      return {
        note: ZJ(xJ, xJ === `${DS}rxStoreLine` ? {
          pct: WJ,
          time: qn(ZJ, (sJ - eJ) / PJ)
        } : {
          pct: WJ
        }),
        share: nJ
      }
    }

    function US(JJ) {
      let {
        view: ZJ,
        explain: cJ,
        preview: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), {
        status: nJ
      } = ZJ, WJ = mP(XP(...ZJ.dims)), PJ = LS(nJ), xJ = Math.min(Math.round(nJ.baf2RxFuel), WJ.fuel), FJ = "running" === nJ.baf2RxState, iJ = FJ ? AS(nJ.baf2RxOut, nJ.baf2RxMaxNow) : 0, hJ = function(JJ, ZJ, cJ) {
        const eJ = jS(JJ),
          sJ = "cryo" === eJ.BR,
          nJ = cJ ? cJ.coolantSecs : eJ.pct >= 100 && JJ.baf2RxOut >= 1 ? wS(JJ, JJ.baf2RxThrottle).coolantSecs : null;
        let WJ, PJ = !1;
        if (eJ.pct < 100) {
          const cJ = 1 === eJ.makersShort,
            nJ = !sJ && JJ.baf2RxCryoOpen ? "OrCryo" : "";
          WJ = eJ.makersShort > 0 ? ZJ(sJ ? `${DS}rxCryoAddMixer${cJ?"":"s"}` : `${DS}rxWaterAddCondenser${cJ?"":"s"}${nJ}`, {
            count: String(eJ.makersShort)
          }) : ZJ(`${DS}rxWaterNeeds`, {
            rate: SS(eJ.needPerS)
          })
        } else if (null !== nJ) WJ = ZJ(`${DS}rxWaterRunsOut`, {
          time: qn(ZJ, nJ)
        });
        else if (eJ.waterBeside > 0) WJ = ZJ(`${DS}rxCryoPlusWater`, {
          rate: SS(eJ.waterBeside)
        });
        else {
          const JJ = function(JJ) {
            return JJ.inPerS <= 0 ? "rxWaterNoSupply" : JJ.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(eJ);
          PJ = "rxWaterNoSupply" === JJ, WJ = ZJ(`${DS}${JJ}`, {
            amount: Hx(eJ.stored)
          })
        }
        return {
          kind: sJ ? "Cryo" : "Water",
          label: ZJ(sJ ? `${DS}rxCryo` : `${DS}rxWater`),
          number: `${SS(eJ.usePerS)}/s`,
          preview: cJ ? `${SS(cJ.coolPerS)}/s` : null,
          note: WJ,
          tone: "noWater" === JJ.baf2RxState ? "danger" : PJ ? "warn" : (xJ = eJ.pct, FJ = nJ, xJ < 100 ? "danger" : null === FJ ? null : FJ < 300 ? "danger" : "warn"),
          share: eJ.pct / 100,
          why: sJ ? `${DS}rxWhy_cryo` : `${DS}rxWhy_water`,
          short: eJ.pct < 100
        };
        var xJ, FJ
      }(nJ, sJ, eJ), SJ = Ix(nJ, WJ.waste, PJ), RJ = XS(nJ, sJ), CJ = wS(nJ, nJ.baf2RxTarget), tJ = FJ && Math.abs(CJ.settle - nJ.baf2RxHeat) >= 3, gJ = eJ ? eJ.pelletsPerMin / 60 : null;
      return (0, In.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, In.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, In.jsx)(fh, {
            kind: "Fuel",
            label: sJ(`${DS}rxFuel`),
            number: String(xJ),
            preview: null !== gJ && gJ > 0 && nJ.baf2RxFuel > 0 ? qn(sJ, nJ.baf2RxFuel / gJ) : null,
            note: nJ.baf2RxFuel <= 0 ? sJ(`${DS}rxFuelEmpty`) : PJ > 0 ? sJ(`${DS}rxFuelLeft`, {
              time: qn(sJ, nJ.baf2RxFuel / PJ)
            }) : sJ(1 === xJ ? `${DS}rxFuelPellet` : `${DS}rxFuelPellets`),
            tone: "noFuel" === nJ.baf2RxState ? "danger" : nJ.baf2RxFuel < 2 ? "warn" : null,
            share: nJ.baf2RxFuel / WJ.fuel,
            onExplain: () => {
              cJ(`${DS}rxWhy_fuel`)
            }
          }), (0, In.jsx)(fh, {
            kind: hJ.kind,
            label: hJ.label,
            number: hJ.number,
            preview: hJ.preview,
            note: hJ.note,
            tone: hJ.tone,
            share: hJ.share,
            onExplain: () => {
              cJ(hJ.why)
            }
          })]
        }), (0, In.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, In.jsx)(Xh, {
            kind: "Fuel",
            step: iJ,
            short: "noFuel" === nJ.baf2RxState
          }), (0, In.jsx)(Xh, {
            kind: hJ.kind,
            step: iJ,
            short: hJ.short || "noWater" === nJ.baf2RxState
          })]
        }), (0, In.jsx)(fS, {
          view: ZJ,
          heat: nJ.baf2RxHeat,
          settle: Math.min(Rx, CJ.settle),
          settleLine: tJ ? sJ(`${DS}rxHeatSettles`, {
            pct: String(Math.round(CJ.settle)),
            time: qn(sJ, CJ.settleS)
          }) : null,
          settleBad: CJ.settle > 100,
          explain: cJ
        }), (0, In.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, In.jsx)(Xh, {
            kind: "Power",
            step: iJ
          }), (0, In.jsx)(Xh, {
            kind: "Waste",
            step: FJ && nJ.baf2RxFuel - nJ.baf2RxPu > 0 ? iJ : 0,
            short: SJ.full
          })]
        }), (0, In.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, In.jsx)(fh, {
            kind: "Power",
            label: sJ(`${DS}rxPowerOut`),
            number: `\u26a1 ${Hx(nJ.baf2RxOut)}/s`,
            preview: eJ ? Hx(eJ.out) : null,
            note: RJ.note,
            share: RJ.share,
            onExplain: () => {
              cJ(`${DS}rxWhy_power`)
            }
          }), (0, In.jsx)(fh, {
            kind: "Waste",
            label: sJ(`${DS}rxWaste`),
            number: `${Math.floor(nJ.baf2RxWaste)}/${WJ.waste}`,
            note: SJ.full ? sJ(`${DS}rxWasteFull`) : null !== SJ.fullInS ? sJ(`${DS}rxWasteFullIn`, {
              time: qn(sJ, SJ.fullInS)
            }) : sJ(`${DS}rxWasteSpent`),
            tone: "wasteFull" === nJ.baf2RxState ? "danger" : SJ.full ? "warn" : null,
            share: nJ.baf2RxWaste / WJ.waste,
            onExplain: () => {
              cJ(`${DS}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function TS(JJ) {
      let {
        view: ZJ,
        explain: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Hs.y)(), sJ = ZJ.plan;
      if (!sJ) return null;
      const nJ = sJ.fuelHeat <= 0 ? null : sJ.cooling > 0 ? Math.min(Rx, 100 * sJ.fuelHeat / sJ.cooling) : Rx,
        WJ = eJ(`${DS}rxPlanAtFull`);
      return (0, In.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, In.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, In.jsx)(fh, {
            kind: "Fuel",
            label: eJ(`${DS}rxFuel`),
            number: eJ(`${DS}rxPlanPerMin`, {
              amount: ax(sJ.pelletsPerMin)
            }),
            note: eJ(`${DS}rxPlanPellets`),
            onExplain: () => {
              cJ(`${DS}rxWhy_fuel`)
            }
          }), (0, In.jsx)(fh, {
            kind: "Water",
            label: eJ(`${DS}rxWater`),
            number: `${SS(sJ.waterPerS)}/s`,
            note: ZJ.status.baf2RxCryoOpen && sJ.waterPerS > 0 ? eJ(`${DS}rxPlanOrCryo`, {
              rate: SS(Fx(sJ, TJ.e) * TJ.i)
            }) : WJ,
            onExplain: () => {
              cJ(`${DS}rxWhy_water`)
            }
          })]
        }), (0, In.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, In.jsx)(Xh, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, In.jsx)(Xh, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, In.jsx)(fS, {
          view: ZJ,
          heat: null,
          settle: nJ,
          settleLine: null === nJ ? null : eJ(`${DS}rxPlanHeat`, {
            pct: String(Math.round(nJ))
          }),
          settleBad: null !== nJ && nJ > 100,
          explain: cJ
        }), (0, In.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, In.jsx)(Xh, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, In.jsx)(Xh, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, In.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, In.jsx)(fh, {
            kind: "Power",
            label: eJ(`${DS}rxPowerOut`),
            number: `\u26a1 ${Hx(sJ.max)}/s`,
            note: WJ,
            onExplain: () => {
              cJ(`${DS}rxWhy_power`)
            }
          }), (0, In.jsx)(fh, {
            kind: "Waste",
            label: eJ(`${DS}rxWaste`),
            number: eJ(`${DS}rxPlanPerMin`, {
              amount: ax(sJ.pelletsPerMin)
            }),
            note: eJ(`${DS}rxWasteSpent`),
            onExplain: () => {
              cJ(`${DS}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const oS = "buildAFactory2Game:",
      JR = {
        key: `${oS}rxWaiting`,
        params: {},
        tone: "info"
      };

    function ZR(JJ, ZJ) {
      return 0 !== (JJ.baf2RxFlags & ZJ)
    }

    function cR(JJ) {
      var ZJ, cJ;
      let {
        store: sJ,
        close: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, Hs.y)(), PJ = FS(sJ), {
        explained: xJ,
        hinting: FJ,
        explain: iJ,
        explainOnce: hJ
      } = Th("baf2RxExplained"), SJ = (0, eJ.useCallback)(((JJ, ZJ) => {
        iJ(WJ(JJ, ZJ))
      }), [iJ, WJ]), RJ = (0, eJ.useCallback)(((JJ, ZJ) => {
        hJ(JJ, WJ(JJ, ZJ))
      }), [hJ, WJ]), [CJ, tJ] = (0, eJ.useState)(!1), [gJ, pJ] = (0, eJ.useState)(!1), qJ = null === PJ || void 0 === PJ ? void 0 : PJ.status, jJ = null === qJ || void 0 === qJ ? void 0 : qJ.baf2RxAt.join(","), IJ = !0 === (null === qJ || void 0 === qJ ? void 0 : qJ.baf2RxFormed);
      (0, eJ.useEffect)((() => {
        pJ(!1), tJ(!1)
      }), [jJ, IJ]), (0, eJ.useEffect)((() => (sJ.opened(), () => {
        sJ.closed()
      })), [sJ]);
      const wJ = void 0 !== qJ && ZR(qJ, pZ),
        LJ = qJ ? IJ ? Sx(qJ) : null !== PJ && void 0 !== PJ && PJ.plan ? function(JJ, ZJ) {
          if (JJ <= 0) return "off";
          if (ZJ <= 0) return "alarm";
          const cJ = 100 * JJ / ZJ;
          return cJ < 50 ? "calm" : cJ < nx ? "warm" : cJ <= 100 ? "hot" : "alarm"
        }(PJ.plan.fuelHeat, PJ.plan.cooling) : "off" : "off",
        AJ = qJ ? Cx(qJ) : null,
        bJ = PJ ? PJ.waiting ? JR : IJ ? HS(PJ.status) : function(JJ) {
          var ZJ, cJ;
          const {
            status: eJ
          } = JJ;
          return aS({
            left: eJ.baf2RxNeed.reduce(((JJ, ZJ) => {
              let [, cJ] = ZJ;
              return JJ + cJ
            }), 0),
            bad: eJ.baf2RxBad,
            rods: null !== (ZJ = null === (cJ = JJ.plan) || void 0 === cJ ? void 0 : cJ.rods) && void 0 !== ZJ ? ZJ : 0,
            canFill: ZR(eJ, tZ),
            melted: ZR(eJ, CZ),
            idle: JJ.looks.reduce(((JJ, ZJ) => JJ + (ZJ === Zx ? 1 : 0)), 0)
          })
        }(PJ) : null,
        EJ = FJ && null !== bJ && ("ok" === bJ.tone || "info" === bJ.tone),
        HJ = qJ ? function(JJ) {
          const ZJ = 0 !== (JJ.baf2RxFlags & SZ),
            cJ = JJ.baf2RxHeat < DP;
          return 0 !== (JJ.baf2RxFlags & CZ) || cJ && (ZJ || !JJ.baf2RxFormed) ? null : JJ.baf2RxFormed && !ZJ ? {
            key: `${hx}rxApartScram`,
            params: {}
          } : {
            key: `${hx}rxApartCooling`,
            params: {
              pct: String(DP)
            }
          }
        }(qJ) : null,
        [aJ, vJ, zJ] = null !== (ZJ = null === PJ || void 0 === PJ ? void 0 : PJ.dims) && void 0 !== ZJ ? ZJ : [0, 0, 0],
        QJ = `${aJ}\xd7${vJ}\xd7${zJ}`;
      return (0, In.jsx)(qW.e, {
        close: nJ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, In.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, In.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, In.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, In.jsx)(hS, {
                mood: LJ
              }), (0, In.jsxs)("div", {
                children: [(0, In.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: WJ(`${oS}rxTitle`)
                }), PJ && (0, In.jsxs)("p", {
                  className: Ls()("Baf2RxSubtitle", IJ && (null === AJ || void 0 === AJ ? void 0 : AJ.tone)),
                  children: [IJ && !wJ ? (0, In.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": WJ(`${oS}rxChangeSize`),
                    onClick: () => {
                      if (!qJ) return;
                      const JJ = ZR(qJ, SZ);
                      var ZJ;
                      (ZJ = {
                        scram: JJ,
                        heat: qJ.baf2RxHeat
                      }).scram && ZJ.heat < DP ? tJ(!0) : SJ(JJ ? `${oS}rxResizeCooling` : `${oS}rxResizeHot`, {
                        pct: String(DP)
                      })
                    },
                    children: [QJ, " \u270e"]
                  }) : QJ, " \xb7 ", WJ(IJ ? null !== (cJ = null === AJ || void 0 === AJ ? void 0 : AJ.label) && void 0 !== cJ ? cJ : `${oS}rxState_running` : `${oS}rxSubPlanShort`)]
                })]
              })]
            }), (0, In.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [PJ && !wJ && (0, In.jsx)(iS, {
                kind: "reactor",
                busy: PJ.busy.has("apart"),
                whyNot: HJ ? () => {
                  SJ(HJ.key, HJ.params)
                } : null,
                apart: () => {
                  sJ.tap("apart", (() => {
                    sJ.send("apart")
                  }))
                }
              }), (0, In.jsx)(jW.m, {
                onClick: nJ
              })]
            })]
          }), PJ && bJ && (0, In.jsxs)("div", {
            className: "Baf2RxBody",
            children: [IJ ? (0, In.jsx)(US, {
              view: PJ,
              explain: SJ,
              preview: IS(PJ.status)
            }) : (0, In.jsx)(TS, {
              view: PJ,
              explain: SJ
            }), (0, In.jsx)(oh, {
              text: EJ ? `${bS(WJ,bJ)} ${WJ(`${oS}rxTapHint`)}` : bS(WJ, bJ),
              tone: bJ.tone,
              explained: xJ
            }), wJ ? (0, In.jsxs)(In.Fragment, {
              children: [(0, In.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: WJ(`${oS}rxNotYours`)
              }), (0, In.jsx)(nS, {
                status: PJ.status,
                store: sJ,
                readOnly: !0
              })]
            }) : IJ && !gJ ? (0, In.jsxs)(In.Fragment, {
              children: [(0, In.jsx)(dS, {
                view: PJ,
                store: sJ,
                explain: SJ,
                explainOnce: RJ
              }), void 0 !== PJ.status.baf2RxLayout && cS(PJ.status) && (0, In.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, In.jsx)(nS, {
                  status: PJ.status,
                  store: sJ,
                  readOnly: !1,
                  bare: !0
                }), (0, In.jsx)(sS, {
                  status: PJ.status,
                  store: sJ,
                  busy: PJ.busy.has("fill")
                })]
              })]
            }) : (0, In.jsxs)(In.Fragment, {
              children: [(0, In.jsx)(MS, {
                view: PJ,
                store: sJ,
                keepSize: IJ ? () => {
                  pJ(!1)
                } : void 0
              }), px(PJ.dims, PJ.status.baf2RxDims) && (0, In.jsx)(YS, {
                need: PJ.status.baf2RxNeed,
                explain: SJ
              }), (0, In.jsx)(nS, {
                status: PJ.status,
                store: sJ,
                readOnly: !1
              })]
            }), CJ && (0, In.jsx)(xS, {
              id: "baf2ResizeTitle",
              title: `${oS}rxResizeConfirmTitle`,
              body: `${oS}rxResizeConfirmBody`,
              yes: `${oS}rxChangeSize`,
              cancel: () => {
                tJ(!1)
              },
              confirm: () => {
                tJ(!1), pJ(!0)
              }
            })]
          })]
        })
      })
    }
    class eR {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(JJ) {
        this.view = JJ;
        for (const ZJ of this.listeners) ZJ()
      }
      get() {
        return this.view
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
    }

    function sR(JJ) {
      let {
        commands: ZJ,
        store: cJ,
        power: sJ,
        water: nJ,
        reactor: WJ,
        battery: PJ,
        collider: xJ,
        terminal: FJ,
        quests: iJ,
        tutorial: hJ,
        close: SJ,
        leave: RJ,
        askIslands: CJ,
        showCore: tJ,
        openSocial: gJ
      } = JJ;
      const {
        userContext: pJ
      } = (0, QP.b)(), qJ = zP.featureFlags.useSocialFeatures && pJ.isLoggedIn(), [jJ, IJ] = (0, eJ.useState)((() => cJ.get()));
      (0, eJ.useEffect)((() => cJ.subscribe((() => {
        IJ(cJ.get())
      }))), [cJ]);
      const wJ = "islands" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) ? jJ.backToCore : void 0;
      return (0, In.jsxs)(YW.Provider, {
        value: ZJ,
        children: ["core" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(Ch, {
          view: jJ.core,
          close: SJ,
          askIslands: CJ
        }), "dropMap" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(qh, {
          message: jJ.dropMap,
          quests: iJ,
          close: SJ,
          leave: RJ
        }), "islands" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(Mh, {
          message: jJ.islands,
          arrivedAtMs: jJ.arrivedAtMs,
          close: wJ ? () => {
            tJ(wJ)
          } : SJ,
          leave: RJ,
          openSocial: qJ ? gJ : null
        }), "quests" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(Gi, {
          store: iJ,
          tutorial: hJ,
          close: SJ
        }), "transfer" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(oF, {
          message: jJ.transfer,
          arrivedAtMs: jJ.arrivedAtMs,
          close: SJ,
          leave: RJ
        }), "power" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(aW, {
          store: sJ,
          close: SJ
        }), "water" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(SP, {
          store: nJ,
          close: SJ
        }), "reactor" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(cR, {
          store: WJ,
          close: SJ
        }), "battery" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(OS, {
          store: PJ,
          close: SJ
        }), "collider" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(RF, {
          store: xJ,
          close: SJ
        }), "terminal" === (null === jJ || void 0 === jJ ? void 0 : jJ.kind) && (0, In.jsx)(mh, {
          store: FJ,
          close: SJ,
          send: JJ => {
            ZJ.send(JJ)
          }
        })]
      })
    }
    var nR = cJ(39994);

    function WR(JJ, ZJ) {
      return JJ.distSq - ZJ.distSq
    }
    class PR {
      constructor() {
        this.list = [], this.pool = []
      }
      add(JJ, ZJ, cJ, eJ) {
        let sJ = this.pool[this.list.length];
        sJ || (sJ = {
          x: 0,
          y: 0,
          distSq: 0,
          element: ZJ,
          liftRem: cJ,
          dot: eJ
        }, this.pool.push(sJ)), sJ.x = JJ.x, sJ.y = JJ.y, sJ.distSq = JJ.distSq, sJ.element = ZJ, sJ.liftRem = cJ, sJ.dot = eJ, this.list.push(sJ)
      }
    }
    class xR {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = JJ, this.sizes = new WeakMap, this.observer = new ResizeObserver((JJ => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const ZJ of JJ) {
            const JJ = ZJ.borderBoxSize[0];
            "dot" !== ZJ.target.dataset.crowded && 0 !== JJ.inlineSize && 0 !== JJ.blockSize && this.sizes.set(ZJ.target, {
              width: JJ.inlineSize,
              height: JJ.blockSize
            })
          }
        })), this.remPx = 16, this.Ih = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.mq = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.mq)
      }
      observe(JJ) {
        this.observer.observe(JJ)
      }
      unobserve(JJ) {
        this.observer.unobserve(JJ)
      }
      run(JJ) {
        const ZJ = JJ.list;
        ZJ.sort(WR);
        const cJ = this.pxPerVw,
          eJ = this.pxPerVh;
        this.Ih.length = 0, this.hud && this.Ih.push(...this.hud.boxes(performance.now()));
        for (const nJ of ZJ) {
          var sJ;
          const JJ = this.sizes.get(nJ.element);
          let ZJ = "no";
          if (JJ && JJ.width > 0) {
            const sJ = nJ.x * cJ,
              WJ = nJ.y * eJ - nJ.liftRem * this.remPx;
            this.fit(sJ, WJ, JJ.width, JJ.height) || (ZJ = nJ.dot && this.fit(sJ, WJ, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (sJ = nJ.element.dataset.crowded) && void 0 !== sJ ? sJ : "no") !== ZJ && ("no" === ZJ ? delete nJ.element.dataset.crowded : nJ.element.dataset.crowded = ZJ), "hidden" !== ZJ && (0, nR.b)(nJ.element, nJ.x, nJ.y)
        }
        ZJ.length = 0
      }
      fit(JJ, ZJ, cJ, eJ) {
        const sJ = JJ - cJ / 2,
          nJ = JJ + cJ / 2,
          WJ = ZJ - eJ,
          PJ = this.Ih;
        for (let xJ = 0; xJ < PJ.length; xJ += 4)
          if (sJ < PJ[xJ + 1] - 2 && nJ > PJ[xJ] + 2 && WJ < PJ[xJ + 3] - 2 && ZJ > PJ[xJ + 2] + 2) return !1;
        return PJ.push(sJ, nJ, WJ, ZJ), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.mq)
      }
    }
    const FR = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class iR {
      constructor() {
        this.cards = FR.map((JJ => document.getElementsByClassName(JJ))), this.watched = FR.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(JJ) {
        JJ - this.refreshedAt > 1e3 && (this.refreshedAt = JJ, this.stale = !0);
        for (let cJ = 0; cJ < this.cards.length; cJ++) {
          var ZJ;
          const JJ = null !== (ZJ = this.cards[cJ][0]) && void 0 !== ZJ ? ZJ : null;
          JJ !== this.watched[cJ] && this.watch(cJ, JJ)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let JJ = 0; JJ < this.watched.length; JJ++) this.watch(JJ, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const JJ = this.list;
        JJ.length = 0;
        for (const ZJ of this.watched) {
          if (!ZJ || ZJ.closest(".NoRoom")) continue;
          const cJ = ZJ.getBoundingClientRect();
          let eJ = cJ.top,
            sJ = cJ.bottom;
          if (ZJ === this.watched[0] && this.hud) {
            const JJ = this.hud.getBoundingClientRect();
            eJ = Math.max(eJ, JJ.top), sJ = Math.min(sJ, JJ.bottom)
          }
          cJ.width > 0 && sJ > eJ && JJ.push(cJ.left, cJ.right, eJ, sJ)
        }
      }
      watch(JJ, ZJ) {
        const cJ = this.watched[JJ];
        var eJ, sJ;
        (cJ && this.sizes.unobserve(cJ), this.watched[JJ] = ZJ, this.stale = !0, ZJ && this.sizes.observe(ZJ), 0 === JJ) && (null === (eJ = this.hud) || void 0 === eJ || eJ.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (sJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.closest(".Baf2QuestHud")) && void 0 !== sJ ? sJ : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var hR = cJ(39999);
    class SR {
      constructor(JJ) {
        this.onElement = JJ, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(JJ) {
        const ZJ = [];
        for (let cJ = 0; cJ + 4 < JJ.length; cJ += 5) {
          const eJ = [JJ[cJ], JJ[cJ + 1], JJ[cJ + 2]];
          ZJ.push({
            key: eJ.join(","),
            pos: eJ,
            status: cs[JJ[cJ + 3]],
            kind: aZ[JJ[cJ + 4]]
          })
        }
        this.markers = ZJ, this.keys = new Set(ZJ.map((JJ => {
          let {
            key: ZJ
          } = JJ;
          return ZJ
        }))), this.notify()
      }
      covers(JJ) {
        return this.keys.has(JJ)
      }
      get() {
        return this.markers
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      bind(JJ) {
        let ZJ = this.refs.get(JJ);
        return ZJ || (ZJ = ZJ => {
          const cJ = this.elements.get(JJ);
          var eJ, sJ;
          cJ && (null === (eJ = this.onElement) || void 0 === eJ || eJ.call(this, cJ, !1));
          ZJ ? (this.elements.set(JJ, ZJ), null === (sJ = this.onElement) || void 0 === sJ || sJ.call(this, ZJ, !0)) : (this.elements.delete(JJ), this.refs.delete(JJ))
        }, this.refs.set(JJ, ZJ)), ZJ
      }
      onAfterRender(JJ, ZJ, cJ) {
        for (const eJ of this.markers) {
          const sJ = this.elements.get(eJ.key);
          if (!sJ) continue;
          const nJ = (0, hR.c)(sJ, JJ, ZJ, eJ.pos, 1.05, 24);
          nJ && cJ.add(nJ, sJ, .45, !0)
        }
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
    }
    const RR = {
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
    const CR = (0, eJ.memo)((function(JJ) {
        let {
          status: ZJ,
          kind: cJ,
          bindRef: eJ
        } = JJ;
        const {
          t: sJ
        } = (0, Hs.y)(), nJ = function(JJ, ZJ) {
          var cJ;
          if ("noFuel" === JJ) {
            var eJ, sJ;
            const JJ = null === (eJ = kZ[ZJ]) || void 0 === eJ || null === (sJ = eJ.fuels) || void 0 === sJ ? void 0 : sJ.find((JJ => ec.includes(JJ)));
            return null !== JJ && void 0 !== JJ ? JJ : RR.noFuel
          }
          return void 0 !== (null === (cJ = kZ[ZJ]) || void 0 === cJ ? void 0 : cJ.cryoMade) ? "noOutlet" === JJ ? "Fluid Pipe" : "noInput" === JJ ? "Biomass" : RR[JJ] : RR[JJ]
        }(ZJ, cJ);
        return (0, In.jsxs)("div", {
          className: Ls()("Baf2StallMarker", ZJ),
          ref: eJ,
          hidden: !0,
          children: [nJ && (0, In.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, In.jsx)(vs.b, {
              itemName: nJ,
              amount: 0
            })
          }), (0, In.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === ZJ ? "?" : "!"
          }), (0, In.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: sJ(`buildAFactory2Game:stallTag_${ZJ}`)
          })]
        })
      })),
      tR = (0, eJ.memo)((function(JJ) {
        let {
          controller: ZJ
        } = JJ;
        const [cJ, sJ] = (0, eJ.useState)((() => ZJ.get()));
        return (0, eJ.useEffect)((() => (sJ(ZJ.get()), ZJ.subscribe((() => {
          sJ(ZJ.get())
        })))), [ZJ]), (0, In.jsx)("div", {
          className: "Baf2StallMarkers",
          children: cJ.map((JJ => (0, In.jsx)(CR, {
            status: JJ.status,
            kind: JJ.kind,
            bindRef: ZJ.bind(JJ.key)
          }, JJ.key)))
        })
      })),
      gR = tc.h + 150;
    class pR {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(JJ, ZJ) {
        const cJ = ZJ - JJ;
        null === this.offset || cJ < this.offset ? this.offset = cJ : this.offset = Math.min(cJ, this.offset + .02 * (ZJ - this.sampledAt)), this.sampledAt = ZJ
      }
      toLocal(JJ) {
        var ZJ;
        return JJ + (null !== (ZJ = this.offset) && void 0 !== ZJ ? ZJ : 0) + gR
      }
    }
    var qR = cJ(40004);
    const jR = 15 * Math.PI / 180,
      IR = Math.SQRT2,
      wR = [4, 2];

    function LR(JJ, ZJ) {
      const cJ = [1 / 0, 1 / 0, 1 / 0],
        eJ = [-1 / 0, -1 / 0, -1 / 0];
      for (const xJ of JJ)
        for (let JJ = 0; JJ < 3; JJ++) cJ[JJ] = Math.min(cJ[JJ], xJ[JJ]), eJ[JJ] = Math.max(eJ[JJ], xJ[JJ]);
      const sJ = (cJ[0] + eJ[0]) / 2,
        nJ = (cJ[1] + eJ[1]) / 2,
        WJ = (cJ[2] + eJ[2]) / 2;
      let PJ = 0;
      for (const xJ of JJ) PJ = Math.max(PJ, Math.hypot(xJ[0] - sJ, xJ[1] - nJ, xJ[2] - WJ));
      return {
        x: sJ,
        y: nJ,
        z: WJ,
        r: PJ + ZJ
      }
    }

    function AR(JJ, ZJ, cJ) {
      const eJ = ZJ.x - JJ.x,
        sJ = ZJ.y - JJ.y,
        nJ = ZJ.z - JJ.z,
        WJ = Math.sqrt(eJ * eJ + sJ * sJ + nJ * nJ);
      if (WJ <= ZJ.r + 8) return 1;
      const PJ = ZJ.r / WJ,
        xJ = Math.sqrt(1 - PJ * PJ),
        FJ = xJ < -JJ.cosHalf,
        iJ = (eJ * JJ.dx + sJ * JJ.dy + nJ * JJ.dz) / WJ;
      if (!FJ && iJ < JJ.cosHalf * xJ - JJ.sinHalf * PJ) return 0;
      const hJ = cJ * IR * JJ.frameMs * JJ.pxPerBlock / (WJ - ZJ.r);
      for (let SJ = 0; SJ < wR.length; SJ++)
        if (hJ * wR[SJ] <= 1) return wR[SJ];
      return 1
    }

    function bR(JJ, ZJ) {
      return {
        name: JJ,
        at: ZJ,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const ER = [0, 0, 0];

    function HR(JJ, ZJ, cJ) {
      let [, eJ, sJ, nJ, WJ, PJ] = ZJ;
      const xJ = tc.c * (null !== WJ && void 0 !== WJ ? WJ : 1),
        FJ = [];
      for (let RJ = 0; RJ < eJ.length; RJ += 3) FJ.push([eJ[RJ] + .5, eJ[RJ + 1] + .65, eJ[RJ + 2] + .5]);
      const iJ = [];
      for (let RJ = 0; RJ < FJ.length - 1; RJ++) {
        const [JJ, ZJ] = [FJ[RJ], FJ[RJ + 1]];
        iJ.push([(JJ[0] + ZJ[0]) / 2, (JJ[1] + ZJ[1]) / 2, (JJ[2] + ZJ[2]) / 2])
      }
      const hJ = FJ.slice(1, -1),
        SJ = new Uint8Array(hJ.length);
      for (const RJ of null !== PJ && void 0 !== PJ ? PJ : []) SJ[RJ >> 1] |= 1 & RJ ? 2 : 1;
      return {
        island: JJ,
        length: hJ.length,
        loop: nJ,
        cellsPerMs: xJ,
        edges: iJ,
        vg: hJ,
        bounds: LR([...iJ, ...hJ], .3),
        changed: !0,
        culled: !1,
        hide: SJ,
        items: sJ.map((JJ => {
          let [ZJ, eJ] = JJ;
          return bR(ZJ, (0, tc.C)(ZJ, eJ, cJ, xJ).at)
        }))
      }
    }

    function aR(JJ, ZJ) {
      const {
        items: cJ
      } = JJ;
      if (0 === cJ.length) return;
      const eJ = JJ.length / JJ.cellsPerMs,
        sJ = Math.floor((ZJ - cJ[0].at) / eJ) - 1;
      if (sJ > 0)
        for (const nJ of cJ) nJ.at += sJ * eJ
    }

    function vR(JJ, ZJ) {
      const cJ = Math.min(Math.floor(ZJ), JJ.length - 1),
        eJ = JJ.hide[cJ];
      return 0 !== eJ && 0 !== (eJ & (ZJ - cJ < .5 ? 1 : 2))
    }

    function zR(JJ, ZJ) {
      const cJ = Math.min(Math.floor(ZJ), JJ.length - 1),
        eJ = ZJ - cJ,
        sJ = eJ < .5,
        nJ = sJ ? JJ.edges[cJ] : JJ.vg[cJ],
        WJ = sJ ? JJ.vg[cJ] : JJ.edges[cJ + 1],
        PJ = sJ ? 2 * eJ : 2 * eJ - 1;
      ER[0] = nJ[0] + (WJ[0] - nJ[0]) * PJ, ER[1] = nJ[1] + (WJ[1] - nJ[1]) * PJ, ER[2] = nJ[2] + (WJ[2] - nJ[2]) * PJ
    }
    const QR = Math.PI / 4;
    class VR {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new pR, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.mq = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(JJ) {
        const ZJ = performance.now();
        this.clock.sample(JJ.baf2BeltLinesAt, ZJ), this.queue(JJ.baf2BeltLinesAt, JJ, 0, null, null, 0), this.applyDue(ZJ)
      }
      onMoves(JJ) {
        const ZJ = performance.now(),
          cJ = JJ.baf2BeltMovesAt;
        this.clock.sample(cJ, ZJ);
        for (const [eJ, sJ, nJ, WJ] of JJ.baf2BeltMoveList) null === sJ ? this.queue(cJ - nJ, null, eJ, null, null, null !== WJ && void 0 !== WJ ? WJ : 0) : this.queue(cJ - nJ, null, eJ, sJ, null !== WJ && void 0 !== WJ ? WJ : null, 0);
        this.applyDue(ZJ)
      }
      start(JJ) {
        this.pool = new qR.d(JJ, {
          scale: .3,
          yaw: QR
        }, 64), this.mq(), window.addEventListener("resize", this.mq)
      }
      onAfterRender(JJ) {
        const {
          pool: ZJ
        } = this;
        if (!ZJ) return;
        const cJ = performance.now(),
          eJ = cJ - this.lastRenderAt;
        this.lastRenderAt = cJ, eJ < 100 && (this.frameMs += .1 * (eJ - this.frameMs));
        const sJ = cJ + this.frameMs;
        this.applyDue(sJ);
        const nJ = JJ.cameraPosition,
          WJ = ZJ.follow(nJ);
        this.setView(JJ, nJ);
        const PJ = this.frame++;
        for (let xJ = 0; xJ < this.shown.length; xJ++) {
          const JJ = this.shown[xJ],
            cJ = AR(this.view, JJ.bounds, JJ.cellsPerMs),
            eJ = JJ.culled && 0 !== cJ;
          if (JJ.culled = 0 === cJ, !WJ && !JJ.changed && !eJ && (0 === cJ || (PJ + xJ) % cJ !== 0)) continue;
          JJ.changed = !1, JJ.loop && (aR(JJ, sJ), (0, tc.y)(JJ.items, JJ.length, sJ, JJ.cellsPerMs));
          let nJ = JJ.length;
          for (let PJ = 0; PJ < JJ.items.length; PJ++) {
            const cJ = JJ.items[PJ],
              eJ = (0, tc.G)(cJ.at, nJ, sJ, JJ.cellsPerMs);
            if (nJ = eJ - tc.m, vR(JJ, eJ)) {
              null === cJ.kind || cJ.hidden || (cJ.kind.hide(cJ.slot), cJ.hidden = !0);
              continue
            }
            let xJ = cJ.kind;
            if (null === xJ) {
              if (xJ = ZJ.kindOf(cJ.name), null === xJ) continue;
              cJ.kind = xJ, cJ.slot = xJ.take(), cJ.hidden = !0, cJ.drawn = NaN
            } else if (eJ === cJ.drawn && !cJ.hidden && !WJ) continue;
            zR(JJ, eJ), xJ.write(cJ.slot, ER[0], ER[1], ER[2]), cJ.hidden = !1, cJ.drawn = eJ
          }
        }
        ZJ.commit()
      }
      dispose() {
        var JJ;
        window.removeEventListener("resize", this.mq), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (JJ = this.pool) || void 0 === JJ || JJ.dispose(), this.pool = null
      }
      setView(JJ, ZJ) {
        const {
          cameraDir: cJ,
          lastDir: eJ
        } = this, sJ = JJ.cameraDirection;
        for (let iJ = 0; iJ < 3; iJ++) eJ[iJ] = cJ[iJ], cJ[iJ] = sJ[iJ];
        const nJ = cJ[0] * eJ[0] + cJ[1] * eJ[1] + cJ[2] * eJ[2],
          WJ = Number.isNaN(nJ) ? 0 : Math.acos(Math.min(1, Math.max(-1, nJ))),
          {
            width: PJ,
            height: xJ
          } = this,
          FJ = JJ.tanHalfFovX;
        ! function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
          let PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          JJ.x = ZJ[0], JJ.y = ZJ[1], JJ.z = ZJ[2], JJ.dx = cJ[0], JJ.dy = cJ[1], JJ.dz = cJ[2];
          const xJ = Math.min(Math.PI, Math.atan(Math.sqrt(eJ * eJ + sJ * sJ)) + jR + PJ);
          JJ.cosHalf = Math.cos(xJ), JJ.sinHalf = Math.sin(xJ), JJ.pxPerBlock = nJ / (2 * sJ), JJ.frameMs = WJ
        }(this.view, ZJ, cJ, FJ, FJ * xJ / PJ, xJ * window.devicePixelRatio, this.frameMs, WJ)
      }
      queue(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = Math.max(this.clock.toLocal(JJ), this.lastPendingAt);
        this.lastPendingAt = WJ, this.pending.push({
          at: WJ,
          lines: ZJ,
          line: cJ,
          name: eJ,
          pos: sJ,
          idx: nJ
        })
      }
      applyDue(JJ) {
        const {
          pending: ZJ
        } = this;
        for (; this.pendingHead < ZJ.length && ZJ[this.pendingHead].at <= JJ;) {
          const JJ = ZJ[this.pendingHead++];
          if (JJ.lines) this.applyLines(JJ.lines, JJ.at), JJ.lines = null;
          else {
            const ZJ = this.lines.get(JJ.line);
            ZJ && this.applyMove(ZJ, JJ, JJ.at)
          }
        }
        this.pendingHead === ZJ.length ? (ZJ.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > ZJ.length && (ZJ.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(JJ, ZJ) {
        this.clearIsland(JJ.baf2BeltIsland);
        for (const cJ of JJ.baf2BeltLineList) this.lines.set(cJ[0], HR(JJ.baf2BeltIsland, cJ, ZJ));
        this.shown = [...this.lines.values()]
      }
      applyMove(JJ, ZJ, cJ) {
        let {
          name: eJ,
          pos: sJ,
          idx: nJ
        } = ZJ;
        JJ.changed = !0, JJ.loop && (aR(JJ, cJ), (0, tc.y)(JJ.items, JJ.length, cJ, JJ.cellsPerMs)), null !== eJ && null !== sJ ? (0, tc.B)(JJ.items, JJ.length, bR(eJ, cJ), sJ, cJ, JJ.cellsPerMs) : null !== eJ ? JJ.items.push(bR(eJ, cJ)) : JJ.items.length > nJ && this.release((0, tc.K)(JJ.items, JJ.length, cJ, JJ.cellsPerMs, nJ))
      }
      clearIsland(JJ) {
        for (const [ZJ, cJ] of this.lines)
          if (cJ.island === JJ) {
            for (const JJ of cJ.items) this.release(JJ);
            this.lines.delete(ZJ)
          }
      }
      release(JJ) {
        null !== JJ.kind && (JJ.kind.release(JJ.slot), JJ.kind = null, JJ.slot = -1, JJ.hidden = !0, JJ.drawn = NaN)
      }
    }
    var GR = cJ(38177),
      kR = cJ(40017);

    function dR(JJ) {
      let {
        depth: ZJ,
        store: cJ,
        t: sJ
      } = JJ;
      const nJ = function(JJ) {
        const [ZJ, cJ] = (0, eJ.useState)(JJ.lastPlayerY());
        return (0, Ji.f)(Ms, cJ), (0, eJ.useEffect)((() => {
          cJ(JJ.lastPlayerY())
        }), [JJ]), ZJ
      }(cJ);
      if (null === nJ) return null;
      const [WJ, PJ] = ZJ, xJ = nJ > WJ ? WJ : null !== PJ && nJ < PJ ? PJ : null, FJ = {
        y: pn(nJ),
        target: null === xJ ? "" : pn(xJ)
      };
      return (0, In.jsx)("span", {
        className: Ls()("Baf2QuestDepth", {
          Reached: null === xJ
        }),
        children: sJ(`${si}${null===xJ?"questDepthReached":"questDepth"}`, FJ)
      })
    }

    function MR(JJ) {
      let {
        also: ZJ,
        view: cJ,
        t: eJ
      } = JJ;
      return (0, In.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, In.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, In.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, In.jsx)("strong", {
            children: eJ(`${si}questAlsoDownHere`)
          }), (0, In.jsx)("span", {
            className: "Baf2QuestChips",
            children: ZJ.map((JJ => {
              let [ZJ, sJ, nJ, WJ] = JJ;
              return (0, In.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": eJ(`${si}questAlsoItem`, {
                  item: Wi(eJ, cJ.itemNames[ZJ], ZJ),
                  have: String(sJ),
                  need: String(nJ)
                }),
                children: [(0, In.jsx)(Fi, {
                  item: ZJ
                }), (0, In.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${sJ}/${nJ}`
                }), null !== WJ && (0, In.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: eJ(`${si}questAlsoDepth`, {
                    y: pn(WJ)
                  })
                })]
              }, ZJ)
            }))
          })]
        })]
      })
    }
    var YR = cJ(4731);

    function uR(JJ) {
      let {
        expanded: ZJ,
        inventoryOpen: cJ,
        children: sJ
      } = JJ;
      const nJ = (0, eJ.useRef)(null);
      return (0, eJ.useEffect)((() => {
        const JJ = nJ.current,
          ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.closest(".RightElements"),
          eJ = null === JJ || void 0 === JJ ? void 0 : JJ.firstElementChild;
        if (!JJ || !ZJ || !eJ) return;
        return (0, kR.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [ZJ, eJ], (() => {
          const sJ = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === sJ.length) return;
          const nJ = Math.max(...sJ.map((JJ => JJ.getBoundingClientRect().bottom))),
            WJ = ZJ.getBoundingClientRect(),
            PJ = cJ ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (PJ) {
            const ZJ = parseFloat(getComputedStyle(eJ).marginLeft) + parseFloat(getComputedStyle(eJ).marginRight),
              cJ = WJ.right - PJ.getBoundingClientRect().right - 8 - ZJ;
            JJ.style.setProperty("--baf2-quest-room", `${cJ}px`), JJ.classList.toggle("NoRoom", cJ < 150)
          } else JJ.style.removeProperty("--baf2-quest-room"), JJ.classList.remove("NoRoom");
          const xJ = nJ - WJ.top + 8,
            FJ = function(JJ, ZJ, cJ) {
              const eJ = ZJ.getBoundingClientRect(),
                sJ = JJ.getBoundingClientRect(),
                nJ = (0, YR.i)(sJ.left, sJ.right, eJ.top + cJ);
              if (null !== nJ && nJ < eJ.bottom) return nJ - eJ.top;
              return eJ.height - (parseFloat(getComputedStyle(ZJ).paddingBottom) || 0)
            }(JJ, ZJ, xJ) - 8,
            iJ = window.innerHeight / 2 - WJ.top,
            {
              top: hJ,
              maxHeight: SJ
            } = function(JJ, ZJ, cJ, eJ, sJ) {
              const nJ = Math.min(cJ, Math.max(0, ZJ - JJ)),
                WJ = sJ ? JJ : Math.max(JJ, Math.min(eJ - nJ / 2, ZJ - nJ));
              return {
                top: WJ,
                maxHeight: Math.max(0, ZJ - WJ)
              }
            }(xJ, FJ, function(JJ) {
              const ZJ = JJ.firstElementChild,
                cJ = ZJ ? ZJ.scrollHeight - ZJ.clientHeight : 0;
              return JJ.getBoundingClientRect().height + Math.max(0, cJ)
            }(eJ), iJ, (0, jn.e)());
          JJ.style.top = `${hJ}px`, JJ.style.maxHeight = `${SJ}px`
        }))
      }), [cJ]), (0, In.jsx)("div", {
        ref: nJ,
        className: Ls()("Baf2QuestHud", {
          Expanded: ZJ
        }),
        children: sJ
      })
    }

    function OR(JJ) {
      let {
        amount: ZJ,
        t: cJ
      } = JJ;
      return (0, In.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, In.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, In.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: cJ(`${si}questStepsDone`, {
            amount: String(ZJ)
          })
        })]
      })
    }

    function KR(JJ) {
      let {
        pulse: ZJ
      } = JJ;
      return 0 === ZJ ? null : (0, In.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, ZJ)
    }

    function lR(JJ) {
      var ZJ;
      let {
        store: cJ
      } = JJ;
      const sJ = (0, Ji.h)(ds, cJ.get()),
        [nJ, WJ] = (0, eJ.useState)(!1),
        {
          t: PJ
        } = (0, Hs.y)(),
        xJ = (0, jn.f)(),
        {
          openInGameMenuName: FJ,
          openEverythingMenuName: iJ
        } = (0, qs.n)(["openInGameMenuName", "openEverythingMenuName"]),
        hJ = "inventory" === FJ && null === iJ,
        SJ = null !== FJ && !hJ || null !== iJ;
      if (! function(JJ) {
          return null !== JJ.name || null !== JJ.side
        }(sJ) || SJ || "off" === sJ.tutorial) return null;
      const RJ = Ns(sJ.rows),
        CJ = RJ.filter((JJ => JJ.done)).length,
        tJ = function(JJ, ZJ) {
          const cJ = Bs(JJ);
          let eJ = 0;
          return JJ.filter(((JJ, sJ) => !!JJ.justFinished || !(JJ.done || sJ < cJ || eJ > ZJ) && (eJ++, !0)))
        }(sJ.rows, xJ ? 0 : 2),
        gJ = xJ ? tJ : function(JJ, ZJ) {
          const cJ = ZJ.filter((JJ => !JJ.justFinished));
          if (cJ.length < 2) return [...ZJ];
          const eJ = JJ.indexOf(cJ[0]),
            sJ = JJ.indexOf(cJ[cJ.length - 1]),
            nJ = new Set(Ns(JJ));
          return JJ.filter(((JJ, cJ) => ZJ.includes(JJ) || JJ.done && nJ.has(JJ) && cJ > eJ && cJ < sJ))
        }(sJ.rows, tJ),
        pJ = nJ ? sJ.rows : gJ,
        qJ = nJ || xJ ? [] : function(JJ, ZJ) {
          const cJ = new Array(ZJ.length + 1).fill(0),
            eJ = new Set(Ns(JJ));
          let sJ = 0;
          for (const nJ of JJ) sJ < ZJ.length && nJ === ZJ[sJ] ? sJ++ : nJ.done && eJ.has(nJ) && cJ[sJ]++;
          return cJ
        }(sJ.rows, gJ),
        jJ = nJ || gJ.length < sJ.rows.length || null !== sJ.reward,
        IJ = ls(sJ),
        wJ = IJ ? PJ(`${si}questLineComplete`) : sJ.tier ? Ri(PJ, sJ.tier) : PJ(`${si}currentQuest`),
        LJ = function(JJ) {
          var ZJ, cJ;
          if (ls(JJ)) return null;
          const eJ = null === (ZJ = JJ.chapters) || void 0 === ZJ ? void 0 : ZJ.find((ZJ => {
            let [cJ] = ZJ;
            return cJ === JJ.tier
          }));
          if (!eJ) return null;
          const sJ = eJ[1].filter((JJ => !JJ[4]));
          if (0 === sJ.length) return null;
          const nJ = null === (cJ = JJ.name) || void 0 === cJ ? void 0 : cJ[0],
            WJ = JJ => sJ.findIndex((ZJ => ZJ[0] === nJ && (!JJ || !ZJ[3]))),
            PJ = WJ(!0),
            xJ = PJ >= 0 ? PJ : WJ(!1);
          if (xJ >= 0) return [xJ + 1, sJ.length];
          const FJ = sJ.filter((JJ => JJ[3])).length;
          return [Math.min(FJ + 1, sJ.length), sJ.length]
        }(sJ);
      return (0, In.jsx)(GR.g, {
        placement: "topRight",
        children: (0, In.jsx)(uR, {
          expanded: nJ,
          inventoryOpen: hJ,
          children: (0, In.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: ni,
            children: [null !== sJ.name && (0, In.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, In.jsx)(KR, {
                pulse: sJ.pulse
              }), (0, In.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, In.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [wJ, LJ && (0, In.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": PJ(`${si}questPlaceLabel`, {
                      n: String(LJ[0]),
                      total: String(LJ[1])
                    }),
                    children: PJ(`${si}questPlace`, {
                      n: String(LJ[0]),
                      total: String(LJ[1])
                    })
                  }), sJ.tier && sJ.core && !IJ && (0, In.jsx)(Ci, {
                    core: sJ.core,
                    t: PJ
                  })]
                })
              }), (0, In.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: PJ(`${si}${sJ.name[0]}`, Pi(sJ.name[1]))
              }), (RJ.length > 1 || jJ) && (0, In.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [RJ.length > 1 && (0, In.jsx)(ti, {
                  rows: RJ,
                  t: PJ
                }), jJ && (0, In.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": nJ,
                  onClick: () => {
                    WJ(!nJ)
                  },
                  children: [(0, In.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: PJ(`${si}questStepsToggle`, {
                      done: String(CJ),
                      total: String(RJ.length)
                    })
                  }), (0, In.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: nJ ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, In.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [pJ.map(((JJ, ZJ) => {
                  var nJ;
                  const WJ = JJ.current && sJ.depth;
                  return (0, In.jsxs)(eJ.Fragment, {
                    children: [(null !== (nJ = qJ[ZJ]) && void 0 !== nJ ? nJ : 0) > 0 && (0, In.jsx)(OR, {
                      amount: qJ[ZJ],
                      t: PJ
                    }), (0, In.jsx)(gi, {
                      row: JJ,
                      view: sJ,
                      t: PJ,
                      extra: WJ && (0, In.jsx)(dR, {
                        depth: WJ,
                        store: cJ,
                        t: PJ
                      })
                    })]
                  }, JJ.id)
                })), (null !== (ZJ = qJ[pJ.length]) && void 0 !== ZJ ? ZJ : 0) > 0 && (0, In.jsx)(OR, {
                  amount: qJ[pJ.length],
                  t: PJ
                }), sJ.also.length > 0 && (0, In.jsx)(MR, {
                  also: sJ.also,
                  view: sJ,
                  t: PJ
                })]
              }), nJ && sJ.reward && (0, In.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [PJ(`${si}questReward`), (0, In.jsx)(Fi, {
                  item: sJ.reward
                }), Wi(PJ, sJ.itemNames[sJ.reward], sJ.reward)]
              })]
            }), sJ.side && (0, In.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Os(sJ, Date.now()) && (0, In.jsx)(KR, {
                pulse: sJ.sideCameUpAt
              }), (0, In.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: PJ(`${si}questSide`)
              }), (0, In.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: PJ(`${si}${sJ.side.name[0]}`, Pi(sJ.side.name[1]))
              }), (0, In.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, In.jsx)(gi, {
                  row: sJ.side.row,
                  view: sJ,
                  t: PJ
                })
              })]
            })]
          })
        })
      })
    }
    const NR = "baf2ToastView";
    class yR {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = JJ, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: JJ,
          holdMs: ZJ
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const JJ = this.dropCovered();
          JJ && this.show(JJ.message, JJ.holdMs)
        }), 250));
        const cJ = this.dropCovered();
        null !== cJ && (cJ.holdMs > 0 || "baf2ToastCelebrate" === cJ.message.baf2ToastStyle) && "baf2ToastCelebrate" !== JJ.baf2ToastStyle && this.show(cJ.message, cJ.holdMs);
        const eJ = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== JJ.baf2ToastStyle && eJ > 0) return this.pending = {
          message: JJ,
          holdMs: ZJ
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const JJ = this.pending;
          this.pending = null, JJ && this.present(JJ.message, JJ.holdMs)
        }), eJ));
        this.present(JJ, ZJ)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(JJ, ZJ) {
        this.clearTimers(), this.pending = null;
        const cJ = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: JJ.baf2ToastText,
          style: JJ.baf2ToastStyle,
          swapped: cJ,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === JJ.baf2ToastStyle ? 1500 : ZJ), this.ph();
        const eJ = Math.min(8e3, Math.max(1e3, JJ.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), eJ)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.ph(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ph()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const JJ = this.covering;
        return this.covering = null, JJ
      }
      ph() {
        Gs.j.ph(NR, this.view, !0)
      }
    }
    var DR = cJ(56);
    const BR = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function rR(JJ) {
      let {
        store: ZJ
      } = JJ;
      const cJ = (0, Ji.h)(NR, ZJ.get()),
        {
          openInGameMenuName: eJ,
          openEverythingMenuName: sJ
        } = (0, qs.n)(["openInGameMenuName", "openEverythingMenuName"]),
        nJ = cJ && (0, In.jsxs)("div", {
          className: Ls()("Baf2Toast", BR[cJ.style], {
            Swapped: cJ.swapped,
            Leaving: cJ.leaving
          }),
          role: "status",
          children: ["baf2ToastCelebrate" === cJ.style && (0, In.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, In.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, In.jsx)(zs.b, {
              text: cJ.text
            })
          })]
        }, cJ.id);
      return null !== eJ && null === sJ ? (0, DR.createPortal)((0, In.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: nJ
      }), document.body) : (0, In.jsx)(GR.g, {
        children: nJ
      })
    }
    const mR = "baf2AreaView";
    class fR {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.xx = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.xx = null
      }
      arrive(JJ, ZJ) {
        ZJ && function(JJ) {
          return "home" === JJ.baf2AreaPlace && void 0 !== JJ.baf2AreaNameText
        }(JJ) ? this.xx = JJ : this.show(JJ)
      }
      release() {
        const JJ = this.xx;
        null !== JJ && this.show(JJ)
      }
      show(JJ) {
        this.clearTimer(), this.xx = null;
        const ZJ = void 0 === JJ.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: JJ,
          ms: ZJ
        }, this.ph(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ph()
        }), ZJ)
      }
      dispose() {
        this.clearTimer(), this.xx = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      ph() {
        Gs.j.ph(mR, this.view, !0)
      }
    }

    function XR(JJ) {
      var ZJ;
      let {
        store: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Hs.y)(), sJ = (0, Ji.h)(mR, cJ.get());
      if (!sJ) return null;
      const {
        area: nJ
      } = sJ, WJ = nJ.baf2AreaResetMinutes;
      return (0, In.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": nJ.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${sJ.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, In.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), nJ.baf2AreaHeading && (0, In.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: eJ(nJ.baf2AreaHeading)
        }), (0, In.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (ZJ = nJ.baf2AreaNameText) && void 0 !== ZJ ? ZJ : eJ(nJ.baf2AreaName)
        }), nJ.baf2AreaNote && (0, In.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: eJ(nJ.baf2AreaNote)
        }), void 0 !== WJ && (0, In.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: eJ("buildAFactory2Game:areaWildsReset", {
            time: qn(eJ, 60 * WJ)
          })
        })]
      }, sJ.id)
    }
    const UR = "baf2GearGauge";
    class TR {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      mI(JJ) {
        var ZJ;
        if (this.clearLinger(), null === JJ.gearPowerKind) return void this.set(null);
        const cJ = "jetpack" === JJ.gearPowerKind && (eJ = JJ.gearChargeState, sJ = JJ.gearCharge, "flying" === eJ || "charging" === eJ || "outOfCharge" === eJ || "ceiling" === eJ || "offPlot" === eJ || "noPower" === eJ && sJ <= 0);
        var eJ, sJ;
        const nJ = !0 === (null === (ZJ = this.view) || void 0 === ZJ ? void 0 : ZJ.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          WJ = cJ || "jetpack" === JJ.gearPowerKind && nJ;
        this.set({
          gauge: JJ,
          jetShown: WJ
        }), WJ && !cJ && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(JJ) {
        this.view = JJ, Gs.j.ph(UR, JJ, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const oR = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function JC(JJ) {
      let {
        store: ZJ
      } = JJ;
      const cJ = (0, Ji.h)(UR, ZJ.get());
      return cJ ? "jetpack" === cJ.gauge.gearPowerKind ? (0, In.jsx)(ZC, {
        view: cJ
      }) : (0, In.jsx)(cC, {
        gauge: cJ.gauge
      }) : null
    }

    function ZC(JJ) {
      let {
        view: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)(), {
        gauge: eJ
      } = ZJ, sJ = eJ.gearChargeMax > 0 ? Math.max(0, Math.min(1, eJ.gearCharge / eJ.gearChargeMax)) : 0, nJ = oR[eJ.gearChargeState], WJ = nJ ? cJ(nJ) : null;
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2JetArc", {
          Shown: ZJ.jetShown,
          Low: sJ < .2,
          Warm: sJ >= .2 && sJ < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - sJ)
        },
        "aria-hidden": !ZJ.jetShown,
        children: [(0, In.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, In.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: eC,
            pathLength: 100
          }), (0, In.jsx)("path", {
            className: "Baf2JetArcFill",
            d: eC,
            pathLength: 100
          })]
        }), (0, In.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * sJ), "%"]
        }), WJ && (0, In.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: WJ
        })]
      })
    }

    function cC(JJ) {
      let {
        gauge: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)(), eJ = function(JJ, ZJ) {
        switch (ZJ.gearPowerKind) {
          case "skyPack":
            return JJ("buildAFactory2Game:gearSkyPack", {
              charge: ZJ.gearCharge,
              max: ZJ.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return JJ("buildAFactory2Game:gearIslandDraw", {
              power: UJ(ZJ.gearIslandPower),
              cost: UJ(ZJ.gearCostPerUse)
            });
          case "barrier":
            return JJ("buildAFactory2Game:gearBarrier", {
              shield: Math.round(ZJ.gearCharge),
              max: ZJ.gearChargeMax,
              power: UJ(ZJ.gearIslandPower)
            });
          default:
            return null
        }
      }(cJ, ZJ);
      return null === eJ ? null : (0, In.jsx)(GR.g, {
        children: (0, In.jsx)("div", {
          className: Ls()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === ZJ.gearChargeState || "outOfCharge" === ZJ.gearChargeState
          }),
          role: "status",
          children: eJ
        })
      })
    }
    const eC = (() => {
      const JJ = JJ => {
        const ZJ = JJ * Math.PI / 180;
        return `${(40*Math.cos(ZJ)).toFixed(2)} ${(40*Math.sin(ZJ)).toFixed(2)}`
      };
      return `M ${JJ(160)} A 40 40 0 1 1 ${JJ(380)}`
    })();
    class sC {
      constructor(JJ) {
        this.onElement = JJ, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      mI(JJ) {
        let ZJ = JJ.baf2LabelsReset || JJ.baf2LabelsIsland !== this.island;
        ZJ && (this.labels.clear(), this.island = JJ.baf2LabelsIsland);
        for (const [cJ, eJ, sJ, nJ, WJ] of JJ.baf2LabelsList) {
          const JJ = `${cJ},${eJ},${sJ}`,
            PJ = this.labels.get(JJ);
          null === nJ ? ZJ = this.labels.delete(JJ) || ZJ : PJ && PJ.item === nJ && (PJ.count === WJ || PJ.count >= 0 && WJ >= 0) ? PJ.count !== WJ && (PJ.count = WJ, this.writeCount(JJ, WJ)) : (this.labels.set(JJ, {
            key: JJ,
            pos: [cJ, eJ, sJ],
            item: nJ,
            count: WJ
          }), this.writeCount(JJ, WJ), ZJ = !0)
        }
        if (this.changes++, ZJ) {
          this.snapshot = [...this.labels.values()];
          for (const JJ of this.listeners) JJ()
        }
      }
      bindCount(JJ) {
        const ZJ = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${JJ}`;
        let cJ = this.countRefs.get(ZJ);
        return cJ || (cJ = cJ => {
          var eJ, sJ;
          cJ ? (this.countElements.set(ZJ, cJ), this.writeCount(JJ, null !== (eJ = null === (sJ = this.labels.get(JJ)) || void 0 === sJ ? void 0 : sJ.count) && void 0 !== eJ ? eJ : -1)) : (this.countElements.delete(ZJ), this.countRefs.delete(ZJ))
        }, this.countRefs.set(ZJ, cJ)), cJ
      }
      setCountWords(JJ) {
        this.countWords = JJ;
        for (const [ZJ, cJ] of this.labels) this.writePart(`words|${ZJ}`, JJ(cJ.count), cJ.count)
      }
      writeCount(JJ, ZJ) {
        this.writePart(`bare|${JJ}`, gn(ZJ), ZJ), this.countElements.has(`words|${JJ}`) && this.writePart(`words|${JJ}`, this.countWords(ZJ), ZJ)
      }
      writePart(JJ, ZJ, cJ) {
        const eJ = this.countElements.get(JJ);
        if (!eJ || cJ < 0) return;
        const sJ = eJ.firstChild;
        sJ && 3 === sJ.nodeType && !sJ.nextSibling ? sJ.nodeValue !== ZJ && (sJ.nodeValue = ZJ) : eJ.textContent !== ZJ && (eJ.textContent = ZJ)
      }
      list() {
        return this.snapshot
      }
      at(JJ) {
        return this.labels.get(`${JJ[0]},${JJ[1]},${JJ[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      bind(JJ) {
        let ZJ = this.refs.get(JJ);
        return ZJ || (ZJ = ZJ => {
          const cJ = this.elements.get(JJ);
          var eJ, sJ;
          cJ && (null === (eJ = this.onElement) || void 0 === eJ || eJ.call(this, cJ, !1));
          ZJ ? (this.elements.set(JJ, ZJ), null === (sJ = this.onElement) || void 0 === sJ || sJ.call(this, ZJ, !0)) : (this.elements.delete(JJ), this.refs.delete(JJ))
        }, this.refs.set(JJ, ZJ)), ZJ
      }
      onAfterRender(JJ, ZJ, cJ, eJ) {
        for (const sJ of this.snapshot) {
          const nJ = this.elements.get(sJ.key);
          if (!nJ) continue;
          if (eJ(sJ.key)) {
            (0, nR.d)(nJ, !0);
            continue
          }
          const WJ = (0, hR.c)(nJ, JJ, ZJ, sJ.pos, 1.1, 24);
          WJ && cJ.add(WJ, nJ, 0, !1)
        }
      }
    }
    const nC = (0, eJ.memo)((function(JJ) {
        let {
          item: ZJ
        } = JJ;
        return (0, In.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, In.jsx)(vs.b, {
            itemName: ZJ,
            amount: 0
          })
        })
      })),
      WC = (0, eJ.memo)((function(JJ) {
        let {
          label: ZJ,
          bindRef: cJ,
          countRef: eJ,
          wordsRef: sJ
        } = JJ;
        return (0, In.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: cJ,
          hidden: !0,
          children: [(0, In.jsx)(nC, {
            item: ZJ.item
          }), ZJ.count >= 0 && (0, In.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, In.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: sJ
            }), (0, In.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: eJ
            })]
          })]
        })
      })),
      PC = (0, eJ.memo)((function(JJ) {
        let {
          store: ZJ
        } = JJ;
        const {
          t: cJ
        } = (0, Hs.y)(), [sJ, nJ] = (0, eJ.useState)((() => ZJ.list()));
        return (0, eJ.useEffect)((() => (nJ(ZJ.list()), ZJ.subscribe((() => {
          nJ(ZJ.list())
        })))), [ZJ]), (0, eJ.useEffect)((() => {
          ZJ.setCountWords((JJ => cJ("buildAFactory2Game:labelSiloCount", {
            count: gn(JJ)
          })))
        }), [ZJ, cJ]), (0, In.jsx)("div", {
          className: "Baf2IslandLabels",
          children: sJ.map((JJ => -2 === JJ.count ? null : (0, In.jsx)(WC, {
            label: JJ,
            bindRef: ZJ.bind(JJ.key),
            countRef: ZJ.bindCount(JJ.key),
            wordsRef: ZJ.bindCount(JJ.key, "words")
          }, JJ.key)))
        })
      })),
      xC = {
        read: () => !0,
        write: () => {}
      };

    function FC(JJ) {
      return `${JJ[0]},${JJ[1]},${JJ[2]}`
    }

    function iC(JJ) {
      let [ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ] = JJ;
      const RJ = void 0 === hJ || void 0 === SJ ? function(JJ) {
        return [Math.floor((JJ - 1) / 2), 0]
      }(nJ) : [hJ, SJ];
      return {
        kind: 0 === xJ ? "reactor" : "battery",
        box: Nc([ZJ, cJ, eJ], sJ, nJ, WJ, PJ, RJ),
        formed: 1 === FJ,
        level: iJ
      }
    }
    class hC {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xC;
        this.guideSetting = JJ, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = JJ.read()
      }
      mI(JJ) {
        var ZJ;
        const cJ = new Map;
        for (const eJ of JJ.baf2RxPlanList) {
          const JJ = iC(eJ);
          cJ.set(FC(JJ.box.ctrl), JJ)
        }
        this.plans = cJ, this.layouts = new Map((null !== (ZJ = JJ.baf2RxLayouts) && void 0 !== ZJ ? ZJ : []).map((JJ => {
          let [ZJ, cJ, eJ, sJ] = JJ;
          return [FC([ZJ, cJ, eJ]), sJ]
        }))), this.predicted.clear(), JJ.baf2RxFormedAt && (this.formed = {
          ctrl: JJ.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const eJ of [...this.startersOff]) {
          const JJ = cJ.get(eJ);
          JJ && !JJ.formed || this.startersOff.delete(eJ)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((JJ => this.planByKey(JJ)))
      }
      planAt(JJ) {
        return this.planByKey(FC(JJ))
      }
      predictSize(JJ, ZJ) {
        this.predicted.set(FC(JJ), ZJ), this.changed()
      }
      unpredict(JJ) {
        this.predicted.delete(FC(JJ)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(JJ) {
        var ZJ;
        const cJ = FC(JJ);
        return this.predicted.has(cJ) ? null : null !== (ZJ = this.layouts.get(cJ)) && void 0 !== ZJ ? ZJ : null
      }
      showsStarter(JJ) {
        return !this.startersOff.has(FC(JJ))
      }
      setStarter(JJ, ZJ) {
        const cJ = FC(JJ);
        ZJ ? this.startersOff.delete(cJ) : this.startersOff.add(cJ), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(JJ) {
        this.guide = JJ, this.guideSetting.write(JJ), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(JJ) {
        const ZJ = this.plans.get(JJ);
        if (!ZJ) return null;
        const cJ = this.predicted.get(JJ);
        return cJ ? {
          ...ZJ,
          box: Dc(ZJ.box, ZJ.kind, cJ[0], cJ[1], cJ[2])
        } : ZJ
      }
      changed() {
        this.version++;
        for (const JJ of this.listeners) JJ()
      }
    }
    var SC = cJ(186);
    const RC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function CC(JJ, ZJ, cJ, eJ) {
      const sJ = JJ.length / 3;
      for (let nJ = 0; nJ < RC.length / 3; nJ++) JJ.push(RC[3 * nJ] * eJ[0] / 2 + cJ[0], RC[3 * nJ + 1] * eJ[1] / 2 + cJ[1], RC[3 * nJ + 2] * eJ[2] / 2 + cJ[2]);
      for (let nJ = sJ; nJ < sJ + 24; nJ += 4) ZJ.push(nJ, nJ + 1, nJ + 2, nJ, nJ + 2, nJ + 3)
    }

    function tC(JJ, ZJ, cJ) {
      const eJ = ZJ[0][0],
        sJ = [],
        nJ = [];
      for (const [WJ, PJ] of ZJ) CC(sJ, nJ, [WJ[0] - eJ[0], WJ[1] - eJ[1], WJ[2] - eJ[2]], PJ);
      return JJ.createGameMesh({
        positions: sJ,
        indices: nJ
      }, cJ, eJ)
    }

    function gC(JJ, ZJ) {
      const cJ = JJ.w - 2,
        eJ = JJ.d - 2;
      return 1 === function(JJ, ZJ, cJ, eJ) {
        const [sJ, nJ, WJ] = JJ;
        if (Number(sJ <= 2) + Number(nJ <= 2) + Number(WJ <= 2) >= 2) return function(JJ, ZJ, cJ) {
          return (JJ + ZJ + cJ) % 2 === 0 ? 1 : 3
        }(ZJ, cJ, eJ);
        const [PJ, xJ] = sJ >= nJ && sJ >= WJ ? [cJ, eJ] : nJ >= WJ ? [ZJ, eJ] : [ZJ, cJ];
        return PJ % 2 === 0 && xJ % 2 === 0 ? 1 : 3
      }([cJ, JJ.h - 2, eJ], ZJ % cJ, Math.floor(ZJ / (cJ * eJ)), Math.floor(ZJ / cJ) % eJ) ? "rod" : "channel"
    }

    function pC(JJ, ZJ, cJ) {
      if ("reactor" !== JJ.kind || JJ.formed || !ZJ) return !1;
      const eJ = mc(JJ.box);
      for (let sJ = 0; sJ < eJ; sJ++) {
        const JJ = cJ(sJ);
        if (null !== JJ && zc(JJ)) return !1
      }
      return !0
    }

    function qC(JJ, ZJ, cJ, eJ, sJ) {
      var nJ;
      let WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const PJ = Je(JJ.box, ZJ),
        xJ = se(JJ.kind, PJ, cJ);
      if ("wrong" === xJ || "blocked" === xJ) return "wrong";
      if (!sJ) return null;
      if ("inside" === PJ && "reactor" === JJ.kind && "Air" === Qc(cJ)) {
        if (null !== WJ) {
          var FJ;
          const cJ = JS[ZS(WJ, Ze(JJ.box, ZJ))];
          return cJ && null !== (FJ = Lx(cJ)) && void 0 !== FJ ? FJ : null
        }
        if (eJ) return gC(JJ.box, Ze(JJ.box, ZJ))
      }
      if ("missing" !== xJ) return null;
      const iJ = ne(JJ.kind, PJ);
      return null === iJ ? null : null !== (nJ = Lx(iJ)) && void 0 !== nJ ? nJ : null
    }
    const jC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function IC(JJ, ZJ, cJ) {
      const eJ = cJ => {
        const eJ = ZJ(Tc(JJ.box, cJ));
        return null !== eJ && function(JJ, ZJ) {
          return "reactor" !== JJ.kind || ZJ !== Xc(JJ.box) && "inside" !== Je(JJ.box, ZJ)
        }(JJ, cJ) && "ok" !== se(JJ.kind, Je(JJ.box, cJ), eJ)
      };
      if (cJ) {
        const nJ = oc(JJ.box, [Math.floor(cJ[0]), Math.floor(cJ[1]), Math.floor(cJ[2])]);
        if (nJ >= 0 && (eJ(nJ) || (sJ = nJ, "reactor" === JJ.kind && "inside" === Je(JJ.box, sJ) && "Air" === ZJ(Tc(JJ.box, sJ))))) return nJ
      }
      var sJ;
      const nJ = mc(JJ.box);
      for (let WJ = 0; WJ < nJ; WJ++)
        if (eJ(WJ)) return WJ;
      return -1
    }

    function wC(JJ, ZJ) {
      return Math.floor(ZJ / (JJ.w * JJ.d))
    }

    function LC(JJ, ZJ, cJ) {
      return cJ >= 0 && wC(JJ, ZJ) > wC(JJ, cJ)
    }

    function AC(JJ, ZJ) {
      return ZJ >= 0 && JJ.h >= 3 && wC(JJ, ZJ) === JJ.h - 1
    }

    function bC(JJ) {
      const ZJ = Qc(JJ);
      return ZJ === qc || "Collider" === ZJ || "Laser" === ZJ || ZJ.startsWith("_Collider ")
    }

    function EC(JJ, ZJ, cJ, eJ) {
      if (eJ(JJ)) return null;
      if (!jC.every((ZJ => {
          let [eJ, sJ, nJ] = ZJ;
          const WJ = cJ([JJ[0] + eJ, JJ[1] + sJ, JJ[2] + nJ]);
          return null !== WJ && !uc("reactor", WJ) && "reactor" !== Vc(WJ)
        }))) return null;
      const sJ = Oc("reactor").min,
        nJ = Nc([JJ[0], JJ[1], JJ[2]], function(JJ, ZJ) {
          const cJ = ZJ[0] - (JJ[0] + .5),
            eJ = ZJ[2] - (JJ[2] + .5);
          return Math.abs(cJ) >= Math.abs(eJ) ? cJ >= 0 ? 2 : 4 : eJ >= 0 ? 1 : 3
        }(JJ, ZJ), sJ, sJ, sJ, yc("reactor", sJ)),
        WJ = Xc(nJ);
      let PJ = !0;
      for (let xJ = 0; xJ < mc(nJ) && PJ; xJ++) {
        if (xJ === WJ) continue;
        const JJ = Tc(nJ, xJ),
          ZJ = cJ(JJ);
        PJ = !eJ(JJ) && (null === ZJ || !bC(ZJ))
      }
      return {
        box: nJ,
        fits: PJ
      }
    }
    const HC = wx,
      aC = "baf2Goal",
      vC = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      zC = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      QC = .4;

    function VC(JJ, ZJ) {
      let [cJ, eJ, sJ] = JJ;
      const nJ = zx([cJ - .02, eJ - .02, sJ - .02], [cJ + 1.02, eJ + 1.02, sJ + 1.02], .07);
      return ZJ && (nJ.push([
        [cJ + .5, eJ + 1 + .7, sJ + .5],
        [.08, 1.4, .08]
      ]), nJ.push([
        [cJ + .5, eJ + 1 + 1.4 + .2, sJ + .5],
        [QC, QC, QC]
      ])), nJ
    }

    function GC(JJ, ZJ) {
      let [cJ, eJ, sJ] = ZJ;
      return JJ.isBlockInLoadedChunk(cJ, eJ, sJ) ? JJ.blockIdToBlockName(JJ.getBlockId(cJ, eJ, sJ)) : null
    }
    let kC = null;
    const dC = new Set;
    let MC = null;

    function YC(JJ) {
      kC = JJ;
      for (const ZJ of dC) ZJ(JJ)
    }
    class uC {
      constructor(JJ) {
        var ZJ;
        this.plans = JJ, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (ZJ = JJ => {
          var ZJ, cJ;
          this.setGoal(null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.goal) && void 0 !== ZJ ? ZJ : null, null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.startsBattery) && void 0 !== cJ && cJ)
        }, MC ??= [Gs.j.subscribe("setDirectionArrow", (JJ => {
          let {
            id: ZJ,
            position: cJ,
            text: eJ
          } = JJ;
          ZJ === aC && YC({
            goal: [Math.floor(cJ[0]), Math.floor(cJ[1]), Math.floor(cJ[2])],
            startsBattery: JSON.stringify(null !== eJ && void 0 !== eJ ? eJ : null).includes("arrowStartBattery")
          })
        })), Gs.j.subscribe("clearDirectionArrow", (JJ => {
          let {
            id: ZJ
          } = JJ;
          null !== ZJ && ZJ !== aC || YC(null)
        }))], dC.add(ZJ), ZJ(kC), () => {
          dC.delete(ZJ)
        })
      }
      onAfterRender(JJ, ZJ) {
        const cJ = performance.now();
        if (this.cues.length > 0) {
          const ZJ = .55 + .45 * Math.sin(cJ / 1100 * Math.PI * 2);
          for (const cJ of this.cues) JJ.setGameMesh(cJ, {
            visibility: ZJ
          })
        }
        if (cJ - this.lastCheckMs < 150) return;
        this.lastCheckMs = cJ;
        const eJ = this.plans.all().filter((JJ => {
            const [cJ, eJ, sJ] = JJ.box.ctrl;
            return (!JJ.formed || null !== this.plans.layoutOf(JJ.box.ctrl)) && (cJ - ZJ[0]) ** 2 + (eJ - ZJ[1]) ** 2 + (sJ - ZJ[2]) ** 2 <= 2304
          })),
          sJ = function(JJ, ZJ) {
            const cJ = SC.h.kh,
              eJ = new Map;
            for (const nJ of ZJ) {
              const ZJ = Tc(nJ.box, 0),
                WJ = Tc(nJ.box, mc(nJ.box) - 1),
                PJ = [Math.min(ZJ[0], WJ[0]), Math.min(ZJ[1], WJ[1]), Math.min(ZJ[2], WJ[2])].map((JJ => Math.floor(JJ / cJ))),
                xJ = [Math.max(ZJ[0], WJ[0]), Math.max(ZJ[1], WJ[1]), Math.max(ZJ[2], WJ[2])].map((JJ => Math.floor(JJ / cJ)));
              for (let cJ = PJ[0]; cJ <= xJ[0]; cJ++)
                for (let ZJ = PJ[1]; ZJ <= xJ[1]; ZJ++)
                  for (let nJ = PJ[2]; nJ <= xJ[2]; nJ++) {
                    var sJ;
                    eJ.set(`${cJ},${ZJ},${nJ}`, null !== (sJ = JJ.getChunkVersion(cJ, ZJ, nJ)) && void 0 !== sJ ? sJ : -1)
                  }
            }
            return eJ
          }(JJ, eJ);
        this.plans.getVersion() === this.storeVersion && (function(JJ, ZJ) {
          if (JJ.size !== ZJ.size) return !1;
          for (const [cJ, eJ] of JJ)
            if (ZJ.get(cJ) !== eJ) return !1;
          return !0
        }(sJ, this.chunkVersions) || cJ - this.lastRescanMs < 600) || (this.lastRescanMs = cJ, this.storeVersion = this.plans.getVersion(), this.chunkVersions = sJ, this.redraw(JJ, eJ))
      }
      dispose(JJ) {
        this.unwatch(), kC = null, this.clearMeshes(JJ), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(JJ, ZJ) {
        var cJ;
        (null === JJ || void 0 === JJ ? void 0 : JJ.join()) === (null === (cJ = this.goal) || void 0 === cJ ? void 0 : cJ.join()) && ZJ === this.startsBattery || (this.goal = JJ, this.startsBattery = ZJ, this.storeVersion = -1)
      }
      redraw(JJ, ZJ) {
        const cJ = ZJ => GC(JJ, ZJ),
          eJ = new Map,
          sJ = [],
          nJ = this.plans.guideOn();
        for (const FJ of ZJ) {
          const JJ = nJ && pC(FJ, this.plans.showsStarter(FJ.box.ctrl), (JJ => cJ(Tc(FJ.box, JJ)))),
            ZJ = "reactor" === FJ.kind ? this.plans.layoutOf(FJ.box.ctrl) : null,
            WJ = nJ && !FJ.formed ? IC(FJ, cJ, this.goal) : -1;
          WJ >= 0 && sJ.push([Tc(FJ.box, WJ), AC(FJ.box, WJ)]);
          const PJ = mc(FJ.box);
          for (let sJ = 0; sJ < PJ; sJ++) {
            const PJ = Tc(FJ.box, sJ),
              xJ = cJ(PJ),
              iJ = null === xJ ? null : qC(FJ, sJ, xJ, JJ, nJ, ZJ);
            if (null !== iJ) {
              const JJ = "wrong" !== iJ && LC(FJ.box, sJ, WJ),
                ZJ = JJ ? `${iJ}Dim` : iJ;
              let cJ = eJ.get(ZJ);
              cJ || (cJ = {
                draw: {
                  ghost: iJ,
                  dim: JJ
                },
                list: []
              }, eJ.set(ZJ, cJ)), cJ.list.push(PJ)
            }
          }
        }
        if (nJ && this.startsBattery && this.goal) {
          const [JJ, ZJ, sJ] = this.goal, nJ = [];
          for (const [eJ, WJ, PJ] of vC) {
            const xJ = [JJ + eJ, ZJ + WJ, sJ + PJ];
            "Air" === cJ(xJ) && nJ.push(xJ)
          }
          if (nJ.length > 0) {
            var WJ;
            const JJ = null !== (WJ = eJ.get("cell")) && void 0 !== WJ ? WJ : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            JJ.list.push(...nJ), eJ.set("cell", JJ)
          }
        }
        const PJ = [...eJ.keys()].sort(),
          xJ = [...PJ.map((JJ => `${JJ}:${eJ.get(JJ).list.join(";")}`)), `cue:${sJ.join(";")}`].join("|");
        if (xJ !== this.shownKey) {
          this.shownKey = xJ, this.clearMeshes(JJ);
          for (const ZJ of PJ) {
            const {
              draw: cJ,
              list: sJ
            } = eJ.get(ZJ);
            this.meshes.push(this.build(JJ, cJ, sJ))
          }
          for (const [ZJ, cJ] of sJ) this.cues.push(tC(JJ, VC(ZJ, cJ), zC))
        }
      }
      build(JJ, ZJ, cJ) {
        let {
          ghost: eJ,
          dim: sJ
        } = ZJ;
        const {
          size: nJ,
          colour: WJ,
          alpha: PJ
        } = HC[eJ], xJ = cJ[0], FJ = [], iJ = [];
        for (const [hJ, SJ, RJ] of cJ) CC(FJ, iJ, [hJ - xJ[0] + .5, SJ - xJ[1] + .5, RJ - xJ[2] + .5], [nJ, nJ, nJ]);
        return JJ.createGameMesh({
          positions: FJ,
          indices: iJ
        }, {
          rgb: WJ,
          alpha: PJ * (sJ ? .3 : 1)
        }, xJ)
      }
      clearMeshes(JJ) {
        for (const ZJ of [...this.meshes, ...this.cues]) JJ.disposeGameMesh(ZJ);
        this.meshes = [], this.cues = []
      }
    }
    const OC = [.56, .83, 1],
      KC = [1, .3, .25];
    class lC {
      constructor(JJ) {
        this.plans = JJ, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(JJ, ZJ, cJ) {
        var eJ;
        const sJ = performance.now();
        if (sJ - this.lastCheckMs < 150) return;
        this.lastCheckMs = sJ;
        const nJ = ZJ => GC(JJ, ZJ),
          WJ = null === (eJ = JJ.EcJ(ZJ)) || void 0 === eJ ? void 0 : eJ.name,
          PJ = WJ && "Reactor Frame" === Qc(WJ) ? JJ.getTargetedBlock() : null,
          xJ = PJ ? [PJ.kg[0], PJ.kg[1], PJ.kg[2]] : null,
          FJ = null !== xJ && "Air" === nJ(xJ) && xJ.every(((JJ, ZJ) => Math.abs(JJ + .5 - cJ[ZJ]) <= 8)) ? EC(xJ, cJ, nJ, (JJ => this.inPlan(JJ))) : null,
          iJ = FJ ? `${FJ.box.ctrl.join()}|${FJ.box.rot}|${FJ.fits}` : "";
        iJ !== this.shownKey && this.show(JJ, iJ, FJ)
      }
      dispose(JJ) {
        this.clear(JJ), this.shownKey = ""
      }
      inPlan(JJ) {
        return this.plans.all().some((ZJ => oc(ZJ.box, JJ) >= 0))
      }
      show(JJ, ZJ, cJ) {
        if (this.clear(JJ), this.shownKey = ZJ, !cJ) return;
        const {
          box: eJ,
          fits: sJ
        } = cJ, nJ = sJ ? OC : KC, {
          lo: WJ,
          hi: PJ
        } = vx(eJ);
        this.meshes.push(tC(JJ, zx(WJ, PJ, .05), {
          rgb: nJ,
          alpha: 1
        }));
        const xJ = [],
          FJ = Tc(eJ, 0)[1];
        for (let iJ = 0; iJ < eJ.w * eJ.d; iJ++) {
          const [JJ, , ZJ] = Tc(eJ, iJ);
          xJ.push([
            [JJ + .5, FJ + .02 + .01, ZJ + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(tC(JJ, xJ, {
          rgb: nJ,
          alpha: .25
        }))
      }
      clear(JJ) {
        for (const ZJ of this.meshes) JJ.disposeGameMesh(ZJ);
        this.meshes = []
      }
    }
    const NC = "buildAFactory2Game:";

    function yC(JJ, ZJ, cJ) {
      const eJ = JJ => {
          const [cJ, eJ, sJ] = JJ.box.ctrl;
          return cJ === ZJ[0] && eJ === ZJ[1] && sJ === ZJ[2]
        },
        sJ = JJ.find((JJ => eJ(JJ) || oc(JJ.box, ZJ) >= 0));
      if (!sJ) return null;
      const nJ = function(JJ, ZJ, cJ) {
        const {
          w: eJ,
          h: sJ,
          d: nJ
        } = JJ.box, WJ = "reactor" === JJ.kind ? `${NC}rxTitle` : `${NC}batTitle`;
        if (JJ.formed) return {
          key: `${NC}lookPlanFormed`,
          kindKey: WJ,
          w: eJ,
          h: sJ,
          d: nJ,
          count: 0
        };
        let PJ = 0,
          xJ = 0;
        for (let iJ = 0; iJ < mc(JJ.box); iJ++) {
          const ZJ = cJ(Tc(JJ.box, iJ)),
            eJ = null === ZJ ? "ok" : se(JJ.kind, Je(JJ.box, iJ), ZJ);
          PJ += "missing" === eJ ? 1 : 0, xJ += "wrong" === eJ || "blocked" === eJ ? 1 : 0
        }
        const FJ = function(JJ, ZJ, cJ) {
          if (ZJ < 0 || null === cJ) return;
          const eJ = Je(JJ.box, ZJ),
            sJ = se(JJ.kind, eJ, cJ);
          return "blocked" === sJ ? `${NC}lookWhy_blocked` : "wrong" === sJ ? "ctrl" === eJ ? `${NC}lookWhy_ctrl` : `${NC}lookWhy_reactor_${eJ}` : void 0
        }(JJ, oc(JJ.box, ZJ), cJ([ZJ[0], ZJ[1], ZJ[2]]));
        if (PJ > 0) return {
          key: `${NC}lookPlanToBuild`,
          kindKey: WJ,
          w: eJ,
          h: sJ,
          d: nJ,
          count: PJ,
          why: FJ
        };
        if (xJ > 0) return {
          key: `${NC}lookPlanTakeOut`,
          kindKey: WJ,
          w: eJ,
          h: sJ,
          d: nJ,
          count: xJ,
          why: FJ
        };
        return {
          key: "reactor" === JJ.kind ? `${NC}lookPlanNoRods` : `${NC}lookPlanDone`,
          kindKey: WJ,
          w: eJ,
          h: sJ,
          d: nJ,
          count: 0
        }
      }(sJ, ZJ, cJ);
      return "reactor" === sJ.kind && eJ(sJ) ? {
        ...nJ,
        ctrl: !0
      } : nJ
    }

    function DC(JJ, ZJ) {
      return JJ === ZJ || null !== JJ && null !== ZJ && JJ.key === ZJ.key && JJ.kindKey === ZJ.kindKey && JJ.w === ZJ.w && JJ.h === ZJ.h && JJ.d === ZJ.d && JJ.count === ZJ.count && JJ.why === ZJ.why && JJ.ctrl === ZJ.ctrl
    }

    function BC() {
      return performance.now()
    }
    class rC {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : BC;
        this.ticket = JJ, this.sent = ZJ, this.backstopMs = cJ, this.now = eJ, this.queuedAt = void 0, this.queuedAt = eJ()
      }
      answered() {
        const JJ = this.now(),
          ZJ = this.sent.leftAt(this.ticket);
        return null !== ZJ && JJ - ZJ > 4e3 || JJ - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class mC {
      constructor() {
        this.echoes = []
      }
      add(JJ) {
        this.echoes = this.echoes.filter((JJ => !JJ.answered())), this.echoes.push(JJ)
      }
      answered() {
        var JJ, ZJ;
        return null === (JJ = null === (ZJ = this.echoes.at(-1)) || void 0 === ZJ ? void 0 : ZJ.answered()) || void 0 === JJ || JJ
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((JJ => JJ.answered()))
      }
      age() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.echoes.at(-1)) || void 0 === ZJ ? void 0 : ZJ.age()) && void 0 !== JJ ? JJ : null
      }
      clear() {
        this.echoes = []
      }
    }
    class fC {
      constructor(JJ) {
        this.send = JJ, this.value = null, this.sent = null, this.echoes = new mC, this.down = !1, this.timer = null
      }
      shown(JJ) {
        return null === this.value ? JJ : this.down || this.value !== this.sent ? this.value : JJ === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), JJ) : this.value
      }
      pendingFor(JJ) {
        return null !== this.value && this.value === this.sent && JJ !== this.value ? this.echoes.age() : null
      }
      assume(JJ, ZJ) {
        this.disarm(), this.down = !1, this.value = JJ, this.sent = JJ, this.echoes.clear(), this.echoes.add(ZJ)
      }
      press() {
        this.down = !0
      }
      drag(JJ) {
        this.value = JJ, this.arm(this.down ? 1e3 : 400)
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
      arm(JJ) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), JJ)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class XC {
      constructor() {
        this.pending = new Map
      }
      set(JJ, ZJ, cJ) {
        var eJ;
        const sJ = null !== (eJ = this.pending.get(JJ)) && void 0 !== eJ ? eJ : {
          on: ZJ,
          echoes: new mC
        };
        sJ.on = ZJ, sJ.echoes.add(cJ), this.pending.set(JJ, sJ)
      }
      shown(JJ) {
        let ZJ = JJ;
        for (const [cJ, {
            on: eJ,
            echoes: sJ
          }] of this.pending) 0 !== (JJ & cJ) === eJ && sJ.agreeCounts() || sJ.answered() ? this.pending.delete(cJ) : ZJ = eJ ? ZJ | cJ : ZJ & ~cJ;
        return ZJ
      }
      pendingMask() {
        let JJ = 0;
        for (const ZJ of this.pending.keys()) JJ |= ZJ;
        return JJ
      }
      pendingFor(JJ) {
        let ZJ = null;
        for (const [eJ, {
            on: sJ,
            echoes: nJ
          }] of this.pending) {
          if (void 0 !== JJ && 0 !== (JJ & eJ) === sJ) continue;
          const WJ = nJ.age();
          var cJ;
          if (null !== WJ) ZJ = Math.max(null !== (cJ = ZJ) && void 0 !== cJ ? cJ : 0, WJ)
        }
        return ZJ
      }
      clear() {
        this.pending.clear()
      }
    }
    class UC {
      constructor() {
        this.dims = null, this.echoes = new mC, this.unmet = null
      }
      shown(JJ) {
        var ZJ;
        return this.dims && (TC(this.dims, JJ) && this.echoes.agreeCounts() || this.echoes.answered()) && (TC(this.dims, JJ) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (ZJ = this.dims) && void 0 !== ZJ ? ZJ : JJ
      }
      takeUnmet() {
        const JJ = this.unmet;
        return this.unmet = null, JJ
      }
      set(JJ, ZJ) {
        this.dims = JJ, this.echoes.add(ZJ)
      }
      pendingFor(JJ) {
        return null === this.dims || JJ && TC(this.dims, JJ) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function TC(JJ, ZJ) {
      return JJ[0] === ZJ[0] && JJ[1] === ZJ[1] && JJ[2] === ZJ[2]
    }
    class oC {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BC;
        this.now = JJ, this.taps = new Map
      }
      tap(JJ, ZJ, cJ) {
        return !this.busy(JJ) && (this.taps.set(JJ, {
          at: this.now(),
          done: ZJ
        }), cJ(), !0)
      }
      settle(JJ) {
        for (const [ZJ, cJ] of [...this.taps]) cJ.done(JJ) && this.taps.delete(ZJ)
      }
      busy(JJ) {
        const ZJ = this.taps.get(JJ);
        return !!ZJ && (!(this.now() - ZJ.at >= 3e3) || (this.taps.delete(JJ), !1))
      }
      busyIds() {
        const JJ = new Set;
        for (const ZJ of [...this.taps.keys()]) this.busy(ZJ) && JJ.add(ZJ);
        return JJ
      }
      clear() {
        this.taps.clear()
      }
    }

    function Jt(JJ) {
      return {
        send: ZJ => JJ.track(ZJ),
        sendUrgent: (ZJ, cJ) => JJ.track(ZJ, {
          urgent: !0,
          supersedes: cJ
        }),
        leftAt: ZJ => JJ.leftAt(ZJ),
        holdReserve: () => JJ.holdUrgentReserve(),
        answerMs: QW
      }
    }

    function Zt() {
      return performance.now()
    }

    function ct(JJ) {
      const ZJ = JJ.baf2RxNeed.map((JJ => {
        let [ZJ, cJ] = JJ;
        return [ZJ, cJ]
      }));
      return JSON.stringify([JJ.baf2RxFormed, ZJ, JJ.baf2RxBad, JJ.baf2RxCells])
    }

    function et(JJ, ZJ) {
      const cJ = 0 !== (ZJ & SZ),
        eJ = 0 !== (JJ.baf2RxFlags & SZ);
      return !cJ || eJ || "running" !== JJ.baf2RxState && "idle" !== JJ.baf2RxState ? !cJ && eJ && "scram" === JJ.baf2RxState && JJ.baf2RxFuel > 0 ? "idle" : JJ.baf2RxState : "scram"
    }

    function st(JJ) {
      return JSON.stringify([JJ.baf2BatFormed, JJ.baf2BatNeed, JJ.baf2BatBad])
    }

    function nt(JJ) {
      return JJ.join(",")
    }
    class Wt {
      constructor() {
        this.listeners = new Set
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Pt {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(JJ, ZJ) {
        this.lastAt = JJ, this.lastUntil = JJ + ZJ
      }
      answered(JJ) {
        return this.lastAt >= JJ || JJ < this.lastUntil
      }
    }
    class xt {
      constructor(JJ, ZJ) {
        this.link = JJ, this.now = ZJ, this.hold = new UC, this.picked = null, this.notTaken = null
      }
      shown(JJ) {
        const ZJ = this.hold.shown(JJ);
        if (this.hold.takeUnmet() && this.picked) {
          var cJ;
          const {
            plans: ZJ,
            ctrl: eJ,
            at: sJ
          } = this.picked;
          this.picked = null, ZJ.unpredict(eJ), null === (cJ = this.notTaken) || void 0 === cJ || cJ.call(this, JJ, sJ)
        }
        return ZJ
      }
      pendingFor(JJ) {
        return this.hold.pendingFor(JJ)
      }
      GR(JJ, ZJ, cJ) {
        JJ.predictSize(ZJ, cJ), this.picked = {
          plans: JJ,
          ctrl: ZJ,
          at: this.now()
        };
        const eJ = this.link.send(hZ(ZJ, "plan", ...cJ));
        this.hold.set(cJ, new rC(eJ, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Ft {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zt;
        this.plans = JJ, this.readInterior = ZJ, this.link = cJ, this.now = eJ, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new XC, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Wt, this.redraw = null, this.releaseReserve = null, this.size = new xt(cJ, eJ), this.oneShots = new oC(eJ), this.throttle = new fC((JJ => this.echo(this.link.send(this.command("throttle", JJ)))))
      }
      set(JJ) {
        !JJ.baf2RxOpen && this.raw && nt(this.raw.baf2RxAt) === nt(JJ.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(JJ), this.ph(JJ)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(JJ) {
        this.size.notTaken = JJ
      }
      resize(JJ) {
        this.raw && (this.size.GR(this.plans, this.raw.baf2RxAt, JJ), this.ph(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const JJ = this.raw.baf2RxAt;
        this.plans.setStarter(JJ, !this.plans.showsStarter(JJ)), this.ph(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.ph(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.ph(this.raw)
      }
      send(JJ) {
        if (this.raw) {
          for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
          this.link.send(this.command(JJ, ...cJ))
        }
      }
      tap(JJ, ZJ) {
        this.raw && this.oneShots.tap(JJ, function(JJ, ZJ) {
          if ("start" === JJ) return JJ => 0 === (JJ.baf2RxFlags & SZ);
          if ("odConfirm" === JJ) return JJ => 0 !== (JJ.baf2RxFlags & RZ);
          const cJ = ct(ZJ);
          return JJ => ct(JJ) !== cJ
        }(JJ, this.raw), ZJ) && ("start" === JJ && (this.startedAt = this.now()), this.ph(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(SZ, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(JJ, ZJ) {
        if (!this.raw) return;
        const cJ = JJ === SZ ? this.command(ZJ ? "scram" : "start") : this.command("od", ZJ ? 1 : 0),
          eJ = ZJ && JJ === SZ,
          sJ = `${iZ} ${this.raw.baf2RxAt.join(" ")} `,
          nJ = this.echo(eJ ? this.link.sendUrgent(cJ, (JJ => {
            const ZJ = JJ.startsWith(sJ) ? JJ.slice(sJ.length).split(" ")[0] : null;
            return "throttle" === ZJ || "start" === ZJ
          })) : this.link.send(cJ));
        this.flags.set(JJ, ZJ, nJ), eJ && this.throttle.assume(0, nJ), this.ph(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(JJ) {
        this.throttle.drag(JJ), this.raw && this.ph(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.ph(this.raw)
      }
      subscribe(JJ) {
        return this.listeners.subscribe(JJ)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var JJ;
        this.throttle.release(), null === (JJ = this.releaseReserve) || void 0 === JJ || JJ.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(JJ) {
        for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
        return hZ(this.raw.baf2RxAt, JJ, ...cJ)
      }
      echo(JJ) {
        return new rC(JJ, this.link, this.link.answerMs, this.now)
      }
      ph(JJ) {
        var ZJ;
        this.raw = JJ;
        const cJ = this.flags.shown(JJ.baf2RxFlags),
          eJ = {
            ...JJ,
            baf2RxFlags: cJ,
            baf2RxTarget: this.throttle.shown(JJ.baf2RxTarget),
            baf2RxState: et(JJ, cJ)
          },
          sJ = this.size.shown(eJ.baf2RxDims),
          nJ = this.throttle.pendingFor(),
          WJ = [this.throttle.pendingFor(JJ.baf2RxTarget), this.flags.pendingFor(JJ.baf2RxFlags), this.size.pendingFor(JJ.baf2RxDims)].filter((JJ => null !== JJ)),
          PJ = WJ.length > 0 ? Math.max(...WJ) : null,
          xJ = this.oneShots.busyIds(),
          FJ = eJ.baf2RxAt;
        let iJ, hJ, SJ = null,
          RJ = [Math.max(0, sJ[0] - 2), Math.max(0, sJ[1] - 2), Math.max(0, sJ[2] - 2)];
        if (eJ.baf2RxFormed) {
          const [JJ, ZJ, cJ] = eJ.baf2RxDims;
          RJ = [Math.max(0, JJ - 2), Math.max(0, ZJ - 2), Math.max(0, cJ - 2)], iJ = Array.from(eJ.baf2RxCells, Number), hJ = `${RJ.join(",")}:${eJ.baf2RxCells}`
        } else {
          var CJ;
          const JJ = null === (CJ = this.plans.planAt(FJ)) || void 0 === CJ ? void 0 : CJ.box,
            ZJ = JJ ? Dc(JJ, "reactor", ...sJ) : Nc(FJ, 1, ...sJ, yc("reactor", sJ[0])),
            cJ = this.readInterior(ZJ);
          SJ = UP(RJ, cJ), iJ = cJ, hJ = `${RJ.join(",")}:${cJ.join("")}`
        }(null === (ZJ = this.looksOf) || void 0 === ZJ ? void 0 : ZJ.key) !== hJ && (this.looksOf = {
          key: hJ,
          looks: ex(RJ, iJ)
        }), this.view = {
          status: eJ,
          dims: sJ,
          plan: SJ,
          inner: RJ,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(FJ),
          odConfirmed: this.odConfirmed || 0 !== (eJ.baf2RxFlags & jZ),
          guide: this.plans.guideOn(),
          throttlePending: null !== nJ,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== PJ && PJ >= 5e3,
          busy: xJ,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== PJ || xJ.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.ph(this.raw)
        }), 250))
      }
    }
    class it {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zt;
        this.plans = JJ, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Wt, this.redraw = null, this.size = new xt(ZJ, cJ), this.oneShots = new oC(cJ)
      }
      set(JJ) {
        !JJ.baf2BatOpen && this.view && nt(this.view.status.baf2BatAt) === nt(JJ.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(JJ), this.ph(JJ)
      }
      tap(JJ, ZJ) {
        if (!this.view) return;
        const cJ = st(this.view.status);
        this.oneShots.tap(JJ, (JJ => st(JJ) !== cJ), ZJ) && this.ph(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(JJ) {
        this.size.notTaken = JJ
      }
      resize(JJ) {
        this.view && (this.size.GR(this.plans, this.view.status.baf2BatAt, JJ), this.ph(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.ph(this.view.status)
      }
      subscribe(JJ) {
        return this.listeners.subscribe(JJ)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      ph(JJ) {
        const ZJ = this.size.shown(JJ.baf2BatDims),
          cJ = this.oneShots.busyIds();
        this.view = {
          status: JJ,
          dims: ZJ,
          tS: px(ZJ, JJ.baf2BatDims) ? JJ.baf2BatCapacity : Wx(...ZJ),
          guide: this.plans.guideOn(),
          busy: cJ
        }, this.listeners.notify(), cJ.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.ph(this.view.status)
        }), 250))
      }
    }
    const ht = "buildAFactory2Game:";

    function St() {
      var JJ;
      const ZJ = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!ZJ) return null;
      const cJ = ZJ.querySelector(".ExitButton");
      return function(JJ, ZJ) {
        const cJ = ZJ ? ZJ.left - 8 : JJ.right;
        return {
          left: JJ.left,
          top: JJ.top,
          width: Math.max(0, cJ - JJ.left),
          height: JJ.height
        }
      }(ZJ.getBoundingClientRect(), null !== (JJ = null === cJ || void 0 === cJ ? void 0 : cJ.getBoundingClientRect()) && void 0 !== JJ ? JJ : null)
    }
    const Rt = (0, eJ.memo)((function(JJ) {
      let {
        store: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Hs.y)(), [sJ, nJ] = (0, eJ.useState)((() => ZJ.get())), [WJ, PJ] = (0, eJ.useState)((() => performance.now()));
      (0, eJ.useEffect)((() => (nJ(ZJ.get()), ZJ.subscribe((() => {
        nJ(ZJ.get()), PJ(performance.now())
      })))), [ZJ]);
      const {
        alarm: xJ,
        boomAt: FJ
      } = sJ, iJ = null !== xJ && null !== xJ.secs, [hJ, SJ] = (0, eJ.useState)(null);
      (0, eJ.useEffect)((() => {
        if (!iJ) return;
        SJ(St());
        const JJ = setInterval((() => {
          PJ(performance.now()), SJ(St())
        }), 250);
        return () => {
          clearInterval(JJ)
        }
      }), [iJ]);
      const [RJ, CJ] = (0, eJ.useState)(!1);
      return (0, eJ.useEffect)((() => {
        if (FJ === -1 / 0) return;
        CJ(!0);
        const JJ = setTimeout((() => {
          CJ(!1)
        }), 1300);
        return () => {
          clearTimeout(JJ)
        }
      }), [FJ]), (0, In.jsxs)(In.Fragment, {
        children: [null !== xJ && (0, In.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: cJ(xJ.hot ? `${ht}rxAlarmSiren` : `${ht}rxAlarmDamaged`, {
            amount: String(xJ.damage)
          })
        }), null !== xJ && null !== xJ.secs && (0, In.jsx)("div", {
          className: hJ ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== hJ && void 0 !== hJ ? hJ : void 0,
          "aria-live": "assertive",
          children: cJ(`${ht}rxAlarmCountdown`, {
            amount: String((tJ = xJ.secs, gJ = WJ - xJ.receivedAt, Math.max(1, Math.ceil(tJ - gJ / 1e3))))
          })
        }), RJ && (0, In.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var tJ, gJ
    }));
    class Ct {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      mI(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const cJ = JJ.baf2RxAlarmAt.join(",");
        let eJ = this.snapshot.boomAt;
        if (JJ.baf2RxAlarmBoom) this.byReactor.delete(cJ), eJ = ZJ;
        else if (JJ.baf2RxAlarmDamage <= 0) this.byReactor.delete(cJ);
        else {
          var sJ;
          this.byReactor.set(cJ, {
            damage: JJ.baf2RxAlarmDamage,
            secs: null !== (sJ = JJ.baf2RxAlarmSecs) && void 0 !== sJ ? sJ : null,
            hot: !0 === JJ.baf2RxAlarmHot,
            receivedAt: ZJ
          })
        }
        this.ph(eJ)
      }
      retain(JJ) {
        let ZJ = !1;
        for (const cJ of [...this.byReactor.keys()]) JJ.has(cJ) || (this.byReactor.delete(cJ), ZJ = !0);
        ZJ && this.ph(this.snapshot.boomAt)
      }
      has(JJ) {
        return this.byReactor.has(JJ)
      }
      get() {
        return this.snapshot
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      ph(JJ) {
        let ZJ = null;
        for (const cJ of this.byReactor.values())(!ZJ || cJ.damage > ZJ.damage) && (ZJ = cJ);
        this.snapshot = {
          alarm: ZJ,
          boomAt: JJ
        };
        for (const cJ of this.listeners) cJ()
      }
    }
    const tt = {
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

    function gt(JJ) {
      return [JJ[0], JJ[1], JJ[2]]
    }

    function pt(JJ) {
      return `${JJ[0]},${JJ[1]},${JJ[2]}`
    }
    class qt {
      constructor(JJ) {
        if (this.plans = JJ, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var JJ;
            return {
              active: this.glows.flatMap((JJ => {
                let {
                  record: ZJ
                } = JJ;
                return ZJ ? [ZJ] : []
              })),
              log: [...null !== (JJ = this.devLog) && void 0 !== JJ ? JJ : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var JJ;
        return null !== (JJ = this.devLog) && void 0 !== JJ ? JJ : []
      }
      check(JJ, ZJ, cJ) {
        const eJ = new Set(ZJ.map((JJ => pt(JJ.box.ctrl))));
        for (const WJ of function(JJ, ZJ) {
            const cJ = [],
              eJ = new Map(JJ);
            JJ.clear();
            for (const sJ of ZJ) {
              const ZJ = FC(sJ.box.ctrl),
                nJ = sJ.formed ? sJ.level : 0;
              JJ.set(ZJ, nJ), nJ > 0 && 0 === eJ.get(ZJ) && cJ.push(sJ)
            }
            return cJ
          }(this.levels, this.plans.all())) eJ.has(pt(WJ.box.ctrl)) && this.show(JJ, WJ, "on", cJ);
        const sJ = this.plans.lastFormed();
        if (null === sJ || sJ.receivedAt <= this.flashedAt) return null;
        this.flashedAt = sJ.receivedAt;
        const nJ = function(JJ, ZJ) {
          var cJ;
          const eJ = FC(JJ);
          return null !== (cJ = ZJ.find((JJ => FC(JJ.box.ctrl) === eJ))) && void 0 !== cJ ? cJ : null
        }(sJ.ctrl, ZJ);
        return nJ && this.show(JJ, nJ, "formed", cJ), nJ
      }
      fade(JJ, ZJ) {
        0 !== this.glows.length && (this.glows = this.glows.filter((cJ => {
          let {
            mesh: eJ,
            glow: sJ,
            startMs: nJ,
            record: WJ
          } = cJ;
          const PJ = (ZJ - nJ) / tt[sJ].ms;
          return PJ >= 1 ? (JJ.disposeGameMesh(eJ), WJ && (WJ.endMs = ZJ), !1) : (JJ.setGameMesh(eJ, {
            visibility: "formed" === sJ ? 1 - PJ : Math.sin(Math.PI * PJ)
          }), !0)
        })))
      }
      dispose(JJ) {
        for (const {
            mesh: cJ
          }
          of this.glows) JJ.disposeGameMesh(cJ);
        this.glows = [], this.levels.clear();
        const ZJ = "undefined" !== typeof window ? window : null;
        (null === ZJ || void 0 === ZJ ? void 0 : ZJ.baf2Glows) === this.devAccessor && delete ZJ.baf2Glows
      }
      show(JJ, ZJ, cJ, eJ) {
        const {
          lo: sJ,
          hi: nJ
        } = vx(ZJ.box);
        let WJ = null;
        this.devLog && (WJ = {
          glow: cJ,
          ctrl: gt(ZJ.box.ctrl),
          lo: gt(sJ),
          hi: gt(nJ),
          startMs: eJ,
          endMs: null
        }, this.devLog.push(WJ), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(JJ, cJ, zx(sJ, nJ, tt[cJ].thick)),
          glow: cJ,
          startMs: eJ,
          record: WJ
        })
      }
      build(JJ, ZJ, cJ) {
        const eJ = tC(JJ, cJ, {
          rgb: tt[ZJ].colour,
          alpha: 1
        });
        return JJ.setGameMesh(eJ, {
          visibility: 0
        }), eJ
      }
    }
    const jt = 1 / .6,
      It = {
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
        blendMode: VP.g.Standard,
        soft: !0
      },
      wt = {
        ...It,
        size: [.25, .4],
        count: 2
      };

    function Lt(JJ) {
      return {
        colours: [JJ, JJ],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: VP.g.Add,
        soft: !1
      }
    }
    const At = Lt([150, 225, 255]),
      bt = Lt([185, 145, 255]),
      Et = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Ht(JJ) {
      const ZJ = kZ[JJ];
      return null === ZJ.fuelSlot || sc(ZJ) ? Et.includes(JJ) ? bt : At : It
    }
    const vt = {
        kind: "smokePuff"
      },
      zt = [.2, .025, .2];

    function Qt(JJ, ZJ) {
      const [
        [cJ, eJ, sJ],
        [nJ, WJ, PJ]
      ] = JJ.colours;
      return {
        texture: JJ.soft ? vt : "square_particle",
        tS: ZJ,
        minLifeTime: JJ.life[0] / jt,
        maxLifeTime: JJ.life[1] / jt,
        minEmitPower: JJ.power[0] * jt,
        maxEmitPower: JJ.power[1] * jt,
        minSize: JJ.size[0],
        maxSize: JJ.size[1],
        emitRate: 0,
        gravity: [0, JJ.lift * jt * jt, 0],
        dir1: [-JJ.spread, 1, -JJ.spread],
        dir2: [JJ.spread, 1, JJ.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [cJ, eJ, sJ, JJ.alpha],
          maxColor: [nJ, WJ, PJ, JJ.alpha]
        }, {
          timeFraction: 1,
          minColor: [cJ, eJ, sJ, 0],
          maxColor: [nJ, WJ, PJ, 0]
        }],
        blendMode: JJ.blendMode
      }
    }
    class Vt {
      constructor(JJ) {
        this.fixed = JJ, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(JJ, ZJ, cJ) {
        var eJ;
        if (cJ === this.lastFrame) return !1;
        this.lastFrame = cJ;
        const sJ = this.at;
        sJ[0] = ZJ[0] + .5, sJ[1] = ZJ[1] + 1.025, sJ[2] = ZJ[2] + .5;
        const nJ = null !== (eJ = this.fixed) && void 0 !== eJ ? eJ : PJ() ? wt : It;
        let WJ = this.particles.get(nJ);
        return WJ || (WJ = JJ.createParticles(function(JJ) {
          return Qt(JJ, Math.ceil(12 * JJ.count * JJ.life[1]) + JJ.count)
        }(nJ), {
          pos: sJ,
          half: zt
        }), this.particles.set(nJ, WJ)), WJ.moveTo(sJ), WJ.emit(nJ.count), !0
      }
      dispose() {
        for (const JJ of this.particles.values()) JJ.stop();
        this.particles.clear()
      }
    }
    class Gt {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(JJ) {
        this.indexed = !0;
        for (const ZJ of aZ) {
          const cJ = Ht(ZJ);
          for (let eJ = 1; eJ <= 4; eJ++) {
            const sJ = JJ.blockNameToBlockId(`${ZJ}|meta|rot${eJ}|Running`, !0);
            if (null === sJ) continue;
            let nJ = this.pufferIndexByStyle.get(cJ);
            void 0 === nJ && (nJ = this.pufferList.push(new Vt(cJ === It ? null : cJ)) - 1, this.pufferIndexByStyle.set(cJ, nJ)), this.pufferIndexById[sJ] = nJ + 1
          }
        }
      }
      onAfterRender(JJ, ZJ) {
        this.indexed || this.index(JJ);
        const cJ = performance.now(),
          eJ = 0 === this.lastMs ? 0 : Math.min(cJ - this.lastMs, 250) / 1e3;
        this.lastMs = cJ, this.frame++, JJ.particlesEnabled() ? (this.scan(JJ, ZJ), this.puff(JJ, eJ)) : this.sources = []
      }
      dispose() {
        for (const JJ of this.pufferList) JJ.dispose();
        this.sources = [], this.found = []
      }
      scan(JJ, ZJ) {
        0 === this.scanRow && (this.origin = [Math.floor(ZJ[0]) - 12, Math.floor(ZJ[1]) - 6, Math.floor(ZJ[2]) - 12]);
        const cJ = Math.min(this.scanRow + 16, 325),
          [eJ, sJ, nJ] = this.origin,
          WJ = this.hits;
        WJ.length = 0;
        for (let PJ = this.scanRow; PJ < cJ; PJ++) {
          const ZJ = eJ + PJ % 25,
            cJ = sJ + Math.floor(PJ / 25);
          JJ.scanBlocks(ZJ, cJ, nJ, ZJ + 1, cJ + 1, nJ + 25, this.pufferIndexById, WJ)
        }
        for (let PJ = 0; PJ < WJ.length; PJ += 4) {
          const JJ = WJ[PJ + 3];
          this.found.push({
            pos: [WJ[PJ], WJ[PJ + 1], WJ[PJ + 2]],
            IP: JJ,
            puffer: this.pufferList[this.pufferIndexById[JJ] - 1]
          })
        }
        this.scanRow = cJ, 325 === cJ && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(JJ, ZJ) {
        const cJ = this.sources.length;
        if (0 !== cJ) {
          this.budget = Math.min(this.budget + Math.min(cJ / 1.2, 12) * ZJ, 2);
          for (let ZJ = 0; ZJ < cJ && this.budget >= 1; ZJ++) {
            const ZJ = this.sources[this.cursor % cJ];
            this.cursor = (this.cursor + 1) % cJ, JJ.getBlockId(ZJ.pos[0], ZJ.pos[1], ZJ.pos[2]) === ZJ.IP && (ZJ.puffer.puff(JJ, ZJ.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const kt = {
        ...Lt([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      dt = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Mt(JJ) {
      return 0 === JJ.spots.length ? 0 : Math.min(1 * JJ.level, 4)
    }

    function Yt(JJ) {
      return 0 === JJ.glass.length ? 0 : Math.min(.75 * JJ.level, 3)
    }

    function ut(JJ) {
      return `${JJ.ctrl.join(",")}:${JJ.rot}:${JJ.cu},${JJ.cv}:${JJ.w},${JJ.h},${JJ.d}`
    }

    function Ot(JJ, ZJ) {
      const cJ = ZJ.w - 2,
        eJ = ZJ.h - 2,
        sJ = ZJ.d - 2,
        nJ = [];
      for (let WJ = 0; WJ < cJ * eJ * sJ; WJ++) {
        const PJ = WJ % cJ,
          xJ = Math.floor(WJ / cJ) % sJ,
          FJ = Math.floor(WJ / (cJ * sJ));
        if (PJ > 0 && PJ < cJ - 1 && xJ > 0 && xJ < sJ - 1 && FJ > 0 && FJ < eJ - 1) continue;
        const iJ = Tc(ZJ, ce(ZJ, WJ)),
          hJ = GC(JJ, iJ);
        if (null !== hJ && "Fuel Rod" === Qc(hJ))
          for (const ZJ of dt) {
            const cJ = [iJ[0] + ZJ[0], iJ[1] + ZJ[1], iJ[2] + ZJ[2]];
            lt(JJ, cJ) && nJ.push(Nt(cJ, ZJ))
          }
      }
      return nJ
    }

    function Kt(JJ, ZJ) {
      const {
        lo: cJ,
        hi: eJ
      } = vx(ZJ), sJ = [];
      for (let nJ = cJ[0]; nJ < eJ[0]; nJ++)
        for (let ZJ = cJ[1]; ZJ < eJ[1]; ZJ++) {
          const WJ = nJ === cJ[0] || nJ === eJ[0] - 1 || ZJ === cJ[1] || ZJ === eJ[1] - 1 ? 1 : Math.max(1, eJ[2] - 1 - cJ[2]);
          for (let PJ = cJ[2]; PJ < eJ[2]; PJ += WJ) {
            const WJ = [nJ, ZJ, PJ];
            if (!lt(JJ, WJ)) continue;
            const xJ = nJ === cJ[0] ? dt[1] : nJ === eJ[0] - 1 ? dt[0] : PJ === cJ[2] ? dt[5] : PJ === eJ[2] - 1 ? dt[4] : ZJ === cJ[1] ? dt[3] : dt[2];
            sJ.push(Nt(WJ, xJ))
          }
        }
      return sJ
    }

    function lt(JJ, ZJ) {
      const cJ = GC(JJ, ZJ);
      return null !== cJ && "Reactor Glass" === Qc(cJ)
    }

    function Nt(JJ, ZJ) {
      return [
        [JJ[0] + .5 + .55 * ZJ[0], JJ[1] + .5 + .55 * ZJ[1], JJ[2] + .5 + .55 * ZJ[2]],
        [0 === ZJ[0] ? .4 : .02, 0 === ZJ[1] ? .4 : .02, 0 === ZJ[2] ? .4 : .02]
      ]
    }
    class yt {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(JJ, ZJ, cJ, eJ) {
        const sJ = [],
          nJ = new Set;
        for (const FJ of ZJ) {
          var WJ, PJ, xJ;
          const {
            box: ZJ
          } = FJ;
          if ("reactor" !== FJ.kind || FJ.level <= 0 || (ZJ.ctrl[0] - cJ[0]) ** 2 + (ZJ.ctrl[1] - cJ[1]) ** 2 + (ZJ.ctrl[2] - cJ[2]) ** 2 > 576) continue;
          const iJ = ut(ZJ);
          nJ.add(iJ);
          let hJ = this.spots.get(iJ);
          if ((!hJ || eJ - hJ.at > 3e3) && (hJ = {
              at: eJ,
              spots: Ot(JJ, ZJ),
              glass: Kt(JJ, ZJ)
            }, this.spots.set(iJ, hJ)), 0 === hJ.spots.length && 0 === hJ.glass.length) continue;
          const SJ = this.sparking.find((JJ => JJ.key === iJ));
          sJ.push({
            key: iJ,
            level: FJ.level,
            spots: hJ.spots,
            glass: hJ.glass,
            budget: null !== (WJ = null === SJ || void 0 === SJ ? void 0 : SJ.budget) && void 0 !== WJ ? WJ : 0,
            cursor: null !== (PJ = null === SJ || void 0 === SJ ? void 0 : SJ.cursor) && void 0 !== PJ ? PJ : 0,
            glassBudget: null !== (xJ = null === SJ || void 0 === SJ ? void 0 : SJ.glassBudget) && void 0 !== xJ ? xJ : 0
          })
        }
        for (const FJ of this.spots.keys()) nJ.has(FJ) || this.spots.delete(FJ);
        this.sparking = sJ
      }
      emit(JJ, ZJ, cJ) {
        var eJ;
        if (0 === this.sparking.length || !JJ.particlesEnabled() || cJ === this.lastFrame) return;
        this.lastFrame = cJ;
        let sJ = 0,
          nJ = 0;
        for (const CJ of this.sparking) sJ += Mt(CJ), nJ += Yt(CJ);
        const WJ = sJ > 8 ? 8 / sJ : 1,
          PJ = nJ > 6 ? 6 / nJ : 1;
        let xJ, FJ = null,
          iJ = null;
        for (const CJ of this.sparking) CJ.budget = Math.min(CJ.budget + Mt(CJ) * WJ * ZJ, 2), CJ.budget >= 1 && (!FJ || CJ.budget > FJ.budget) && (FJ = CJ), CJ.glassBudget = Math.min(CJ.glassBudget + Yt(CJ) * PJ * ZJ, 2), CJ.glassBudget >= 1 && (!iJ || CJ.glassBudget > iJ.glassBudget) && (iJ = CJ);
        if (FJ) FJ.budget--, xJ = FJ.spots[FJ.cursor++ % FJ.spots.length];
        else {
          if (!iJ) return;
          iJ.glassBudget--, xJ = iJ.glass[Math.floor(Math.random() * iJ.glass.length)]
        }
        const [hJ, SJ] = xJ, RJ = null !== (eJ = this.emitter) && void 0 !== eJ ? eJ : this.create(JJ, hJ, SJ);
        RJ.moveTo(hJ, SJ), RJ.emit(kt.count)
      }
      dispose() {
        var JJ;
        null === (JJ = this.emitter) || void 0 === JJ || JJ.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(JJ, ZJ, cJ) {
        const eJ = Math.ceil(14 * kt.count * kt.life[1]) + kt.count;
        return this.emitter = JJ.createParticles(Qt(kt, eJ), {
          pos: ZJ,
          half: cJ
        }), this.emitter
      }
    }
    const Dt = [2, 3.2],
      Bt = 1 / 3,
      rt = 1 / .6,
      mt = {
        texture: vt,
        tS: Math.ceil(18 * Dt[1]) + 4,
        minLifeTime: Dt[0] / rt,
        maxLifeTime: Dt[1] / rt,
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
        blendMode: VP.g.Standard
      };
    class ft {
      constructor(JJ) {
        this.plans = JJ, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new yt, this.frame = 0, this.outline = new qt(JJ)
      }
      onAfterRender(JJ, ZJ, cJ) {
        const eJ = performance.now(),
          sJ = 0 === this.lastMs ? 0 : Math.min(eJ - this.lastMs, 250) / 1e3;
        if (this.lastMs = eJ, this.outline.fade(JJ, eJ), this.puff(JJ, sJ, cJ), this.sparks.emit(JJ, sJ, this.frame++), eJ - this.lastCheckMs < 150) return;
        this.lastCheckMs = eJ;
        const nJ = this.plans.all().filter((JJ => JJ.formed && Xt(JJ.box.ctrl, cJ) <= 4096));
        this.plumes = nJ.filter((JJ => "reactor" === JJ.kind && JJ.level > 0)).map((JJ => ({
          box: JJ.box,
          level: JJ.level
        }))), this.updateHums(JJ, ZJ, nJ, cJ), this.sparks.update(JJ, nJ, cJ, eJ), this.chimeFormed(JJ, ZJ, nJ, eJ)
      }
      dispose(JJ) {
        var ZJ;
        this.outline.dispose(JJ), null === (ZJ = this.steam) || void 0 === ZJ || ZJ.dispose(), this.steam = null, this.sparks.dispose();
        for (const cJ of this.hums.values()) cJ.stop();
        this.hums.clear()
      }
      chimeFormed(JJ, ZJ, cJ, eJ) {
        const sJ = this.outline.check(JJ, cJ, eJ);
        sJ && JJ.playSound(ZJ, "exp_levelup", .6, 1, {
          Xc: [sJ.box.ctrl[0] + .5, sJ.box.ctrl[1], sJ.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(JJ, ZJ, cJ) {
        const eJ = this.plumes;
        if (0 === eJ.length || !JJ.particlesEnabled()) return void(this.plumeBudget = 0);
        const sJ = eJ.reduce(((JJ, ZJ) => JJ + 3 * ZJ.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + sJ * ZJ, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let nJ = this.plumeCursor % (sJ / 3);
        this.plumeCursor++;
        let WJ = eJ[0];
        for (const hJ of eJ) {
          if (nJ < hJ.level) {
            WJ = hJ;
            break
          }
          nJ -= hJ.level
        }
        const {
          lo: PJ,
          hi: xJ
        } = vx(WJ.box);
        if (function(JJ, ZJ, cJ) {
            const eJ = Math.max(JJ[0] - cJ[0], 0, cJ[0] - ZJ[0]),
              sJ = Math.max(JJ[2] - cJ[2], 0, cJ[2] - ZJ[2]);
            return Math.hypot(eJ, cJ[1] - ZJ[1], sJ)
          }(PJ, xJ, cJ) < 6 && Math.random() > Bt) return;
        const FJ = [(PJ[0] + xJ[0]) / 2, xJ[1] + .05, (PJ[2] + xJ[2]) / 2],
          iJ = [(xJ[0] - PJ[0]) / 2 - .5, .05, (xJ[2] - PJ[2]) / 2 - .5];
        this.steam ??= JJ.createParticles(mt, {
          pos: FJ,
          half: iJ
        }), this.steam.moveTo(FJ, iJ), this.steam.emit(1)
      }
      updateHums(JJ, ZJ, cJ, eJ) {
        const sJ = new Map;
        for (const WJ of cJ) "reactor" === WJ.kind && WJ.level > 0 && Xt(WJ.box.ctrl, eJ) <= 576 && sJ.set(`${nJ=WJ.box.ctrl,`${nJ[0]},${nJ[1]},${nJ[2]}`}:${WJ.level}`, WJ);
        var nJ;
        for (const [WJ, PJ] of this.hums) sJ.has(WJ) || (PJ.stop(), this.hums.delete(WJ));
        for (const [WJ, PJ] of sJ) {
          if (this.hums.has(WJ)) continue;
          const {
            lo: cJ,
            hi: eJ
          } = vx(PJ.box), sJ = [(cJ[0] + eJ[0]) / 2, cJ[1], (cJ[2] + eJ[2]) / 2], nJ = JJ.playSound(ZJ, "rocketEngineLoop", .08 + .06 * PJ.level, .55, {
            Xc: sJ,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          nJ && this.hums.set(WJ, nJ)
        }
      }
    }

    function Xt(JJ, ZJ) {
      return (JJ[0] - ZJ[0]) ** 2 + (JJ[1] - ZJ[1]) ** 2 + (JJ[2] - ZJ[2]) ** 2
    }
    class Ut {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      mI(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const eJ = [JJ.baf2BombAt[0], JJ.baf2BombAt[1], JJ.baf2BombAt[2]],
          sJ = JJ.baf2BombR;
        if (JJ.baf2BombBoom) {
          const JJ = Math.hypot(ZJ[0] - eJ[0], ZJ[1] - eJ[1], ZJ[2] - eJ[2]);
          this.ph({
            fuse: null,
            blast: {
              at: eJ,
              r: sJ,
              receivedAt: cJ,
              distance: JJ,
              flash: JJ <= 3 * sJ
            }
          })
        } else this.ph({
          ...this.snapshot,
          fuse: JJ.baf2BombMs > 0 ? {
            at: eJ,
            r: sJ,
            endsAt: cJ + JJ.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      ph(JJ) {
        this.snapshot = JJ;
        for (const ZJ of this.listeners) ZJ()
      }
    }
    const Tt = (0, eJ.memo)((function(JJ) {
      var ZJ;
      let {
        store: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, Hs.y)(), [nJ, WJ] = (0, eJ.useState)((() => cJ.get())), [PJ, xJ] = (0, eJ.useState)((() => performance.now()));
      (0, eJ.useEffect)((() => (WJ(cJ.get()), cJ.subscribe((() => {
        WJ(cJ.get()), xJ(performance.now())
      })))), [cJ]);
      const {
        fuse: FJ,
        blast: iJ
      } = nJ;
      (0, eJ.useEffect)((() => {
        if (!FJ) return;
        const JJ = setInterval((() => {
          xJ(performance.now())
        }), 250);
        return () => {
          clearInterval(JJ)
        }
      }), [FJ]);
      const [hJ, SJ] = (0, eJ.useState)(!1);
      (0, eJ.useEffect)((() => {
        if (null === iJ || void 0 === iJ || !iJ.flash) return;
        SJ(!0);
        const JJ = setTimeout((() => {
          SJ(!1)
        }), 2500);
        return () => {
          clearTimeout(JJ)
        }
      }), [iJ]);
      const RJ = FJ ? function(JJ, ZJ) {
        return JJ.endsAt <= ZJ ? 0 : Math.ceil((JJ.endsAt - ZJ) / 1e3)
      }(FJ, PJ) : 0;
      return (0, In.jsxs)(In.Fragment, {
        children: [RJ > 0 && (0, In.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: sJ("buildAFactory2Game:bombCountdown", {
            amount: String(RJ),
            radius: String(null !== (ZJ = null === FJ || void 0 === FJ ? void 0 : FJ.r) && void 0 !== ZJ ? ZJ : 0)
          })
        }), hJ && (0, In.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function ot(JJ) {
      const ZJ = Math.min(4, Math.max(1, JJ / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * JJ / 4)),
        capSpread: Math.min(5 * JJ / 8, 24 * ZJ),
        capThick: 6 * ZJ,
        stemHalfWidth: 3 * ZJ,
        puffScale: ZJ
      }
    }
    class Jg {
      constructor() {
        this.xx = !1
      }
      hold(JJ) {
        JJ.getCameraFar() < 1e3 && (JJ.setCameraFar(1e3), this.xx = !0)
      }
      release(JJ) {
        this.xx && (this.xx = !1, JJ.setCameraFar(null))
      }
    }
    const Zg = 1 / .6,
      cg = [.2, .1, .2],
      eg = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      sg = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: VP.g.Standard,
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
      ng = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: VP.g.Standard,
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
      Wg = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: VP.g.Standard,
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
      Pg = {
        texture: vt,
        tS: Math.ceil(120) + 4,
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
        blendMode: VP.g.Add
      };
    class xg {
      constructor(JJ) {
        this.store = JJ, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Jg, this.timers = []
      }
      onAfterRender(JJ, ZJ) {
        const cJ = performance.now(),
          eJ = 0 === this.lastMs ? 0 : Math.min(cJ - this.lastMs, 250) / 1e3;
        this.lastMs = cJ;
        const {
          fuse: sJ,
          blast: nJ
        } = this.store.get();
        null !== nJ && nJ !== this.shownBlast && (this.shownBlast = nJ, this.startBlast(JJ, ZJ, nJ, cJ));
        const WJ = JJ.particlesEnabled();
        null !== sJ && sJ.endsAt > cJ && WJ ? this.emitBeacon(JJ, sJ, eJ, cJ) : this.beaconBudget = 0, null !== this.cloud && (cJ - this.cloud.startMs > 33e3 ? this.disposeCloud(JJ) : (this.far.hold(JJ), WJ && this.emitCloud(JJ, eJ, cJ)))
      }
      dispose(JJ) {
        var ZJ;
        null === (ZJ = this.beacon) || void 0 === ZJ || ZJ.dispose(), this.beacon = null, this.disposeCloud(JJ);
        for (const cJ of this.timers) clearTimeout(cJ);
        this.timers.length = 0
      }
      emitBeacon(JJ, ZJ, cJ, eJ) {
        const sJ = ZJ.endsAt - eJ < 5e3 ? 350 : 1e3,
          nJ = .5 + .5 * Math.sin(2 * Math.PI * eJ / sJ);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * nJ * cJ, 4), this.beaconBudget < 1) return;
        const WJ = Math.floor(this.beaconBudget);
        this.beaconBudget -= WJ;
        const [PJ, xJ, FJ] = ZJ.at, iJ = [PJ + .5, xJ + 1.1, FJ + .5];
        this.beacon ??= JJ.createParticles(Pg, {
          pos: iJ,
          half: cg
        }), this.beacon.moveTo(iJ), this.beacon.emit(WJ)
      }
      startBlast(JJ, ZJ, cJ, eJ) {
        var sJ;
        null === (sJ = this.beacon) || void 0 === sJ || sJ.dispose(), this.beacon = null, this.disposeCloud(JJ);
        const nJ = (0, zP.isMobile)() ? .5 : 1;
        this.streams = [sg, ng, Wg].map((JJ => {
          const ZJ = Math.round(JJ.count * nJ);
          return {
            spec: JJ,
            particles: null,
            rate: ZJ / ((JJ.toMs - JJ.fromMs) / 1e3),
            budget: 0,
            left: ZJ
          }
        })), this.cloud = {
          blast: cJ,
          startMs: eJ
        };
        const WJ = Math.max(.25, 1 - cJ.distance / (6 * cJ.r)),
          PJ = cJ.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [cJ, eJ, sJ] of eg) ig(JJ, ZJ, cJ, WJ * eJ, sJ)
        }), PJ))
      }
      emitCloud(JJ, ZJ, cJ) {
        const {
          blast: eJ,
          startMs: sJ
        } = this.cloud, nJ = cJ - sJ, [WJ, PJ, xJ] = eJ.at, FJ = ot(eJ.r);
        for (const iJ of this.streams) {
          const {
            spec: cJ
          } = iJ;
          if (iJ.left <= 0 || nJ < cJ.fromMs) continue;
          iJ.budget += iJ.rate * ZJ;
          const sJ = Math.min(Math.floor(iJ.budget), iJ.left);
          if (sJ < 1) continue;
          iJ.budget -= sJ, iJ.left -= sJ;
          const hJ = iJ.particles ??= this.createStream(JJ, cJ, eJ);
          if (cJ === sg) {
            const JJ = FJ.stemHalfWidth;
            hJ.moveTo([WJ, PJ + 1, xJ], [JJ, 1, JJ])
          } else if (cJ === ng) {
            const JJ = FJ.capSpread * Math.min(1, (nJ - cJ.fromMs) / 3e3),
              ZJ = Math.sqrt(Math.random()),
              eJ = 2 * Math.random() * Math.PI,
              sJ = Math.cos(eJ) * ZJ,
              iJ = Math.sin(eJ) * ZJ,
              SJ = WJ + sJ * JJ,
              RJ = xJ + iJ * JJ,
              CJ = FJ.capThick,
              tJ = PJ + FJ.capHeight + CJ * (1 - ZJ * ZJ) * 2;
            hJ.setDirections([.7 * sJ, .05, .7 * iJ], [sJ, .2, iJ]), hJ.moveTo([SJ, tJ, RJ], [CJ, CJ, CJ])
          } else {
            this.ringAngle += 2.39996;
            const JJ = Math.cos(this.ringAngle),
              ZJ = Math.sin(this.ringAngle);
            hJ.setDirections([JJ, .05, ZJ], [JJ, .1, ZJ]), hJ.moveTo([WJ + 2 * JJ, PJ + .5, xJ + 2 * ZJ], [0, .5, 0])
          }
          hJ.emit(sJ)
        }
      }
      createStream(JJ, ZJ, cJ) {
        const {
          r: eJ
        } = cJ, sJ = Math.max(ZJ.life[0], eJ / 25), nJ = ZJ === Wg ? [.9 * sJ, sJ] : ZJ.life, WJ = ot(eJ), PJ = ZJ === Wg ? 1 : WJ.puffScale, xJ = {
          texture: vt,
          tS: ZJ.count + 4,
          minLifeTime: nJ[0] / Zg,
          maxLifeTime: nJ[1] / Zg,
          minSize: ZJ.size[0] * PJ,
          maxSize: ZJ.size[1] * PJ,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, ZJ.gravity * Zg * Zg, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: ZJ.from[0],
            maxColor: ZJ.from[1]
          }, {
            timeFraction: .6,
            minColor: Fg(ZJ.from[0], ZJ.to[0]),
            maxColor: Fg(ZJ.from[1], ZJ.to[1])
          }, {
            timeFraction: 1,
            minColor: ZJ.to[0],
            maxColor: ZJ.to[1]
          }],
          blendMode: ZJ.blend
        };
        if (ZJ === sg) {
          const JJ = WJ.capHeight / ((nJ[0] + nJ[1]) / 2);
          xJ.minEmitPower = .9 * JJ * Zg, xJ.maxEmitPower = 1.05 * JJ * Zg, xJ.dir1 = [-.1, 1, -.1], xJ.dir2 = [.1, 1, .1]
        } else ZJ === ng ? (xJ.minEmitPower = 1.2, xJ.maxEmitPower = 2, xJ.dir1 = [-1, .05, -1], xJ.dir2 = [1, .2, 1]) : (xJ.minEmitPower = 39.583333333333336, xJ.maxEmitPower = 41.66666666666667, xJ.dir1 = [1, 0, 0], xJ.dir2 = [1, 0, 0]);
        return JJ.createParticles(xJ, {
          pos: cJ.at
        })
      }
      disposeCloud(JJ) {
        for (const cJ of this.streams) {
          var ZJ;
          null === (ZJ = cJ.particles) || void 0 === ZJ || ZJ.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(JJ)
      }
    }

    function Fg(JJ, ZJ) {
      return [(JJ[0] + ZJ[0]) / 2, (JJ[1] + ZJ[1]) / 2, (JJ[2] + ZJ[2]) / 2, .75 * JJ[3]]
    }

    function ig(JJ, ZJ, cJ, eJ, sJ) {
      try {
        JJ.playSound(ZJ, cJ, eJ, sJ)
      } catch (nJ) {
        console.error(nJ)
      }
    }
    const hg = {
        tS: 720,
        perS: 100
      },
      Sg = {
        tS: 320,
        perS: 44
      };
    class Rg {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(JJ, ZJ) {
        this.zone = {
          centre: [...JJ.centre],
          r: JJ.r,
          band: JJ.band ? [JJ.band[0], JJ.band[1]] : void 0
        }, this.endsAt = ZJ
      }
      stop() {
        this.zone = null
      }
      mI(JJ, ZJ) {
        const {
          baf2FalloutMs: cJ,
          baf2FalloutAt: eJ,
          baf2FalloutR: sJ,
          baf2FalloutY: nJ
        } = JJ;
        cJ > 0 && eJ && void 0 !== sJ ? this.start({
          centre: eJ,
          r: sJ,
          band: nJ
        }, ZJ + cJ) : this.stop()
      }
      perS(JJ, ZJ, cJ) {
        const eJ = this.zone;
        if (!eJ) return 0;
        const sJ = this.endsAt - JJ;
        return sJ <= 0 ? (this.zone = null, 0) : eJ.band && (ZJ[1] < eJ.band[0] || ZJ[1] > eJ.band[1]) || Math.hypot(ZJ[0] - eJ.centre[0], ZJ[2] - eJ.centre[2]) > eJ.r ? 0 : cJ.perS * Math.min(1, sJ / 5e3)
      }
    }
    const Cg = [5, 7],
      tg = [24, 8, 24],
      gg = .5,
      pg = 1 / .6,
      qg = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class jg {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, zP.isMobile)();
        this.state = new Rg, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(JJ) {
          return JJ ? Sg : hg
        }(JJ)
      }
      startFallout(JJ, ZJ) {
        this.state.start(JJ, ZJ)
      }
      stopFallout() {
        this.state.stop()
      }
      mI(JJ) {
        this.state.mI(JJ, performance.now())
      }
      onAfterRender(JJ, ZJ) {
        var cJ;
        const eJ = performance.now(),
          sJ = 0 === this.lastMs ? 0 : Math.min(eJ - this.lastMs, 250) / 1e3;
        this.lastMs = eJ;
        const nJ = this.state.perS(eJ, ZJ, this.tier);
        if (nJ <= 0 || !JJ.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + nJ * sJ, nJ / 4);
        const WJ = Math.floor(this.budget);
        if (WJ < 1) return;
        this.budget -= WJ;
        const PJ = this.at;
        PJ[0] = ZJ[0], PJ[1] = ZJ[1] + 12, PJ[2] = ZJ[2];
        const xJ = null !== (cJ = this.systems) && void 0 !== cJ ? cJ : this.create(JJ, PJ),
          FJ = this.amounts;
        FJ[0] = 0, FJ[1] = 0;
        for (let iJ = 0; iJ < WJ; iJ++) FJ[Math.random() < .3 ? 1 : 0]++;
        for (let iJ = 0; iJ < xJ.length; iJ++) FJ[iJ] > 0 && (xJ[iJ].moveTo(PJ, tg), xJ[iJ].emit(FJ[iJ]))
      }
      dispose() {
        for (const ZJ of null !== (JJ = this.systems) && void 0 !== JJ ? JJ : []) {
          var JJ;
          ZJ.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(JJ, ZJ) {
        return this.systems = qg.map((cJ => {
          let {
            rgba: [eJ, sJ, nJ, WJ],
            share: PJ
          } = cJ;
          const xJ = {
            texture: "square_particle",
            tS: Math.ceil(this.tier.tS * PJ),
            minLifeTime: Cg[0] / pg,
            maxLifeTime: Cg[1] / pg,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [gg, -1, gg],
            colorGradients: [{
              timeFraction: 0,
              minColor: [eJ, sJ, nJ, 0]
            }, {
              timeFraction: .15,
              minColor: [eJ, sJ, nJ, WJ]
            }, {
              timeFraction: .8,
              minColor: [eJ, sJ, nJ, WJ]
            }, {
              timeFraction: 1,
              minColor: [eJ, sJ, nJ, 0]
            }],
            blendMode: VP.g.Standard
          };
          return JJ.createParticles(xJ, {
            pos: ZJ,
            half: tg
          })
        })), this.systems
      }
    }
    const Ig = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function wg(JJ) {
      const ZJ = /\|rot(\d)/.exec(JJ);
      return Ig[ZJ ? Number(ZJ[1]) : 1]
    }
    var Lg = cJ(638),
      Ag = cJ(39962);
    const bg = new Set(Lg.o);

    function Eg(JJ) {
      if (-2 !== JJ.count) return null;
      const ZJ = yJ(JJ.item);
      return null !== ZJ && bg.has(ZJ) ? ZJ : null
    }

    function Hg(JJ) {
      const {
        width: ZJ,
        height: cJ
      } = (0, Ag.b)(JJ).hitBoxDimensions;
      return .55 / Math.max(ZJ, cJ)
    }

    function ag(JJ, ZJ, cJ) {
      if (!cJ) return !1;
      const eJ = JJ[0] + .5 - ZJ[0],
        sJ = JJ[1] + .5 - ZJ[1],
        nJ = JJ[2] + .5 - ZJ[2];
      return eJ * eJ + sJ * sJ + nJ * nJ <= 576
    }

    function vg(JJ, ZJ) {
      return Math.atan2(JJ[0], JJ[2]) + Math.PI + ZJ
    }

    function zg(JJ, ZJ) {
      const cJ = 2 * Math.PI;
      return (JJ + cJ * ZJ / 1e4) % cJ
    }
    class Qg {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = JJ, this.now = ZJ, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = JJ.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(JJ, ZJ) {
        if (0 === this.farms.size) return;
        const cJ = this.now(),
          eJ = Number.isNaN(this.frameMs) ? 0 : Math.min(cJ - this.frameMs, 100);
        this.frameMs = cJ, cJ - this.checkedMs >= 1e3 && (this.checkedMs = cJ, this.check(JJ, ZJ));
        for (const sJ of this.farms.values()) sJ.shown && sJ.running && null !== sJ.model && eJ > 0 && (sJ.spin = zg(sJ.spin, eJ), sJ.model.setPose(sJ.feet, vg(sJ.front, sJ.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const JJ of this.farms.values()) this.drop(JJ);
        this.farms.clear()
      }
      sync() {
        const JJ = new Set;
        for (const ZJ of this.labels.list()) {
          const cJ = Eg(ZJ);
          if (null === cJ) continue;
          JJ.add(ZJ.key);
          const eJ = this.farms.get(ZJ.key);
          if ((null === eJ || void 0 === eJ ? void 0 : eJ.mob) === cJ) continue;
          eJ && this.drop(eJ);
          const [sJ, nJ, WJ] = ZJ.pos;
          this.farms.set(ZJ.key, {
            pos: ZJ.pos,
            feet: [sJ + .5, nJ + 1, WJ + .5],
            mob: cJ,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [ZJ, cJ] of this.farms) JJ.has(ZJ) || (this.drop(cJ), this.farms.delete(ZJ));
        this.checkedMs = -1 / 0
      }
      check(JJ, ZJ) {
        for (const cJ of this.farms.values()) {
          const [eJ, sJ, nJ] = cJ.pos, WJ = GC(JJ, cJ.pos);
          null !== WJ && Qc(WJ) === dJ && ag(cJ.pos, ZJ, "Air" === GC(JJ, [eJ, sJ + 1, nJ])) ? (cJ.running = WJ.endsWith("|Running"), cJ.front = wg(WJ), null === cJ.model && (cJ.model = JJ.createMobModel(cJ.mob, Hg(cJ.mob)), null === cJ.model) || (cJ.model.setPose(cJ.feet, vg(cJ.front, cJ.spin)), cJ.shown || (cJ.model.setVisible(!0), cJ.shown = !0))) : (cJ.shown && null !== cJ.model && cJ.model.setVisible(!1), cJ.shown = !1)
        }
      }
      drop(JJ) {
        var ZJ;
        null === (ZJ = JJ.model) || void 0 === ZJ || ZJ.dispose(), JJ.model = null, JJ.shown = !1
      }
    }
    class Vg {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(JJ) {
        var ZJ;
        this.island = JJ.baf2ColIsland, this.islandSite = (ZJ = JJ.baf2ColSite) && 8 === ZJ.length ? {
          spawnXZ: [ZJ[0], ZJ[1]],
          coreXZ: [ZJ[2], ZJ[3]],
          minXZ: [ZJ[4], ZJ[5]],
          maxXZ: [ZJ[6], ZJ[7]]
        } : null, this.views = JJ.baf2ColList.map((JJ => ({
          entry: ns(JJ)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(JJ) {
        this.status = JJ, this.emit()
      }
      onOpen(JJ) {
        this.openHeld = JJ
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
        return this.views.map((JJ => JJ.entry))
      }
      entryAtRoot(JJ) {
        var ZJ;
        return null === (ZJ = this.views.find((ZJ => {
          let {
            entry: cJ
          } = ZJ;
          return cJ.focus[0] === JJ[0] && cJ.focus[1] === JJ[1] + 1 && cJ.focus[2] === JJ[2]
        }))) || void 0 === ZJ ? void 0 : ZJ.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(JJ, ZJ) {
        return Mx(this.entries(), JJ, ZJ)
      }
      lookSource() {
        return {
          handles: JJ => Se(JJ) >= 0 || Re(JJ),
          line: (JJ, ZJ) => this.lookLine(JJ, ZJ),
          version: () => this.beamsVersion
        }
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const JJ of this.listeners) JJ()
      }
    }
    const Gg = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((JJ => JJ / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((JJ => [JJ, JJ + 1, JJ + 2, JJ, JJ + 2, JJ + 3]))
    };

    function kg(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      let PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const xJ = Math.cos(PJ),
        FJ = Math.sin(PJ),
        iJ = JJ.positions.length / 3,
        {
          positions: hJ,
          indices: SJ
        } = Gg;
      for (let RJ = 0; RJ < hJ.length; RJ += 3) {
        const PJ = hJ[RJ] * sJ,
          iJ = hJ[RJ + 2] * WJ;
        JJ.positions.push(ZJ + PJ * xJ + iJ * FJ, cJ + hJ[RJ + 1] * nJ, eJ - PJ * FJ + iJ * xJ)
      }
      for (const RJ of SJ) JJ.indices.push(iJ + RJ)
    }

    function dg(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return ZJ < 1 ? {
        rgb: JJ,
        alpha: ZJ
      } : {
        rgb: JJ,
        alpha: 1,
        opaque: !0
      }
    }
    class Mg {
      constructor(JJ, ZJ) {
        this.style = JJ, this.perSource = ZJ, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(JJ) {
        this.sources = JJ, 0 === JJ.length && (this.budget = 0)
      }
      rh(JJ, ZJ, cJ) {
        const eJ = this.sources.length;
        if (0 !== eJ) {
          var sJ, nJ;
          this.budget = Math.min(this.budget + (sJ = eJ, nJ = this.perSource, Math.min(sJ * nJ, Ux) * ZJ), 2);
          for (let ZJ = 0; ZJ < eJ && this.budget >= 1; ZJ++) {
            const ZJ = this.sources[this.cursor % eJ];
            this.cursor = (this.cursor + 1) % eJ;
            if (!(Math.max(Math.abs(ZJ.x - cJ[0]), Math.abs(ZJ.y - cJ[1]), Math.abs(ZJ.z - cJ[2])) > 32)) return this.puff(JJ, ZJ), void this.budget--
          }
        }
      }
      dispose() {
        var JJ;
        null === (JJ = this.particles) || void 0 === JJ || JJ.dispose(), this.particles = null, this.sources = []
      }
      puff(JJ, ZJ) {
        let {
          x: cJ,
          y: eJ,
          z: sJ,
          h: nJ,
          faces: WJ
        } = ZJ;
        const PJ = function(JJ, ZJ, cJ, eJ, sJ) {
            const [nJ, WJ, PJ] = sJ[Math.floor(Math.random() * sJ.length)], xJ = .04, FJ = (JJ, ZJ, cJ) => JJ > 0 ? ZJ + cJ + xJ : JJ < 0 ? ZJ - xJ : ZJ + .1, iJ = (JJ, ZJ, cJ) => JJ > 0 ? ZJ + cJ + xJ : JJ < 0 ? ZJ - xJ : ZJ + cJ - .1, hJ = [FJ(nJ, JJ, 1), FJ(WJ, ZJ, eJ), FJ(PJ, cJ, 1)], SJ = [iJ(nJ, JJ, 1), iJ(WJ, ZJ, eJ), iJ(PJ, cJ, 1)];
            return {
              pos: [(hJ[0] + SJ[0]) / 2, (hJ[1] + SJ[1]) / 2, (hJ[2] + SJ[2]) / 2],
              half: [(SJ[0] - hJ[0]) / 2, (SJ[1] - hJ[1]) / 2, (SJ[2] - hJ[2]) / 2],
              out: [nJ, WJ, PJ]
            }
          }(cJ, eJ, sJ, nJ, WJ),
          {
            style: xJ
          } = this,
          FJ = this.particles ??= JJ.createParticles(Qt(xJ, Math.ceil(xJ.count * Ux * xJ.life[1]) + 4), PJ);
        FJ.moveTo(PJ.pos, PJ.half);
        const [iJ, hJ, SJ] = PJ.out, RJ = xJ.spread;
        FJ.setDirections([iJ - RJ, .6 + hJ, SJ - RJ], [iJ + RJ, 1 + hJ, SJ + RJ]), FJ.emit(xJ.count)
      }
    }
    const Yg = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class ug {
      constructor() {
        this.green = new Mg(ox.green, fx), this.pink = new Mg(ox.pink, Xx), this.colliders = [], this.lastMs = 0
      }
      setSources(JJ) {
        this.colliders = JJ;
        const ZJ = [],
          cJ = [];
        for (const eJ of JJ) {
          const [JJ, sJ, nJ] = eJ.focus;
          ZJ.push({
            x: JJ,
            y: sJ - 1,
            z: nJ,
            h: 2,
            faces: Yg
          });
          for (let ZJ = 0; ZJ < 4; ZJ++) {
            if (!eJ.live[ZJ]) continue;
            const [JJ, sJ, nJ] = ge(eJ.focus, ZJ, We.LASER_D), [WJ, , PJ] = te[ZJ], xJ = Yg.filter((JJ => JJ[0] !== WJ || JJ[2] !== PJ || 0 !== JJ[1]));
            cJ.push({
              x: JJ,
              y: sJ,
              z: nJ,
              h: 1,
              faces: xJ
            })
          }
        }
        this.green.setSources(ZJ), this.pink.setSources(cJ)
      }
      onAfterRender(JJ) {
        const ZJ = performance.now(),
          cJ = 0 === this.lastMs ? 0 : Math.min(ZJ - this.lastMs, 250) / 1e3;
        if (this.lastMs = ZJ, 0 === this.colliders.length || !JJ.particlesEnabled()) return;
        const eJ = JJ.getCameraPosition();
        this.green.rh(JJ, cJ, eJ), this.pink.rh(JJ, cJ, eJ)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Og = 1.04,
      Kg = dg([1, 120 / 255, 220 / 255]),
      lg = dg([1, .25, .25], .35);
    class Ng {
      constructor(JJ) {
        this.store = JJ, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new ug
      }
      onAfterRender(JJ) {
        this.store.version() !== this.builtVersion && this.rebuild(JJ);
        const ZJ = performance.now();
        for (const cJ of this.beams) {
          const eJ = 1 + .35 * Math.sin(ZJ / 700 * Math.PI * 2 + cJ.phase);
          JJ.setGameMesh(cJ.mesh, {
            scale: [cJ.alongX ? 1 : eJ, eJ, cJ.alongX ? eJ : 1]
          })
        }
        this.glow.onAfterRender(JJ)
      }
      dispose(JJ) {
        this.clear(JJ), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(JJ) {
        this.clear(JJ), this.builtVersion = this.store.version();
        const ZJ = [];
        for (const {
            entry: cJ
          }
          of this.store.colliders()) cJ.on && cJ.live.some(Boolean) && (this.addBeams(JJ, cJ), ZJ.push(cJ)), cJ.blockers.length > 0 && this.addMarkers(JJ, cJ);
        this.glow.setSources(ZJ)
      }
      addBeams(JJ, ZJ) {
        const [cJ, eJ, sJ] = ZJ.focus, nJ = mx - .25, WJ = (.25 + mx) / 2;
        for (let PJ = 0; PJ < 4; PJ++) {
          if (!ZJ.live[PJ]) continue;
          const [xJ, , FJ] = te[PJ], iJ = 0 !== xJ, hJ = {
            positions: [],
            indices: []
          };
          kg(hJ, 0, 0, 0, iJ ? nJ : .2, .2, iJ ? .2 : nJ);
          const SJ = [cJ + .5 + xJ * WJ, eJ + .5, sJ + .5 + FJ * WJ],
            RJ = JJ.createGameMesh(hJ, Kg, SJ);
          this.meshes.push(RJ), this.beams.push({
            mesh: RJ,
            alongX: iJ,
            phase: PJ * Math.PI / 2
          })
        }
      }
      addMarkers(JJ, ZJ) {
        const cJ = ZJ.blockers[0],
          eJ = {
            positions: [],
            indices: []
          };
        for (const [sJ, nJ, WJ] of ZJ.blockers) kg(eJ, sJ - cJ[0] + .5, nJ - cJ[1] + .5, WJ - cJ[2] + .5, Og, Og, Og);
        this.meshes.push(JJ.createGameMesh(eJ, lg, cJ))
      }
      clear(JJ) {
        for (const ZJ of this.meshes) JJ.disposeGameMesh(ZJ);
        this.meshes = [], this.beams = []
      }
    }
    const yg = [.56, .83, 1],
      Dg = [1, .73, .08],
      Bg = [1, .25, .25],
      rg = [.85, .85, .85],
      mg = [.3, .45, .6];

    function fg(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const WJ = sJ / 2,
        PJ = sJ + nJ;
      for (const xJ of [-WJ, WJ])
        for (const sJ of [-WJ, WJ]) kg(JJ, ZJ, cJ + xJ, eJ + sJ, PJ, nJ, nJ), kg(JJ, ZJ + xJ, cJ, eJ + sJ, nJ, PJ, nJ), kg(JJ, ZJ + xJ, cJ + sJ, eJ, nJ, nJ, PJ)
    }

    function Xg(JJ) {
      return ZJ => JJ.isBlockInLoadedChunk(ZJ[0], ZJ[1], ZJ[2]) && 0 === JJ.getBlockId(ZJ[0], ZJ[1], ZJ[2])
    }

    function Ug(JJ) {
      return JJ.map((JJ => {
        let {
          free: ZJ,
          blocked: cJ,
          gaps: eJ,
          supports: sJ
        } = JJ;
        return `${ZJ.join(";")}|${cJ.join(";")}|${eJ.join(";")}|${sJ.join(";")}`
      })).join("/")
    }

    function Tg(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const nJ = ZJ[0],
        WJ = {
          positions: [],
          indices: []
        };
      for (const [PJ, xJ, FJ] of ZJ) fg(WJ, PJ - nJ[0] + .5, xJ - nJ[1] + .5, FJ - nJ[2] + .5, eJ, sJ);
      return JJ.createGameMesh(WJ, cJ, nJ)
    }
    class og {
      constructor(JJ) {
        this.store = JJ, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(JJ, ZJ, cJ) {
        var eJ;
        const sJ = null === (eJ = JJ.EcJ(ZJ)) || void 0 === eJ ? void 0 : eJ.name;
        if (sJ !== xe && sJ !== Pe) return void("" !== this.shownKey && this.show(JJ, "", []));
        const nJ = performance.now();
        if (nJ - this.lastCheckMs >= 200 && (this.lastCheckMs = nJ, sJ === xe ? this.check(JJ, cJ) : this.preview(JJ, cJ)), this.pulses.length > 0) {
          const ZJ = 1 + .12 * Math.sin(nJ / 1e3 * 1.25 * Math.PI * 2),
            cJ = [ZJ, ZJ, ZJ];
          for (const eJ of this.pulses) JJ.setGameMesh(eJ, {
            scale: cJ
          })
        }
      }
      dispose(JJ) {
        this.clear(JJ), this.shownKey = ""
      }
      check(JJ, ZJ) {
        const cJ = Xg(JJ),
          eJ = [];
        for (const {
            entry: nJ
          }
          of this.store.colliders()) {
          nJ.focus.every(((JJ, cJ) => Math.abs(JJ + .5 - ZJ[cJ]) <= We.GHOST_REACH)) && eJ.push(rx(nJ, cJ))
        }
        const sJ = Ug(eJ);
        sJ !== this.shownKey && this.show(JJ, sJ, eJ)
      }
      preview(JJ, ZJ) {
        const cJ = JJ.getTargetedBlock(),
          eJ = cJ ? [cJ.kg[0], cJ.kg[1], cJ.kg[2]] : null,
          sJ = null !== eJ && eJ.every(((JJ, cJ) => Math.abs(JJ + .5 - ZJ[cJ]) <= 8)),
          nJ = this.store.site(),
          WJ = sJ && nJ ? function(JJ, ZJ, cJ) {
            const eJ = Ce(JJ);
            if (!eJ.every(ZJ)) return null;
            const sJ = je(JJ, cJ);
            return {
              column: eJ,
              spots: rx({
                focus: eJ[1],
                lasers: [!1, !1, !1, !1],
                open: sJ,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, ZJ),
              fits: sJ.filter(Boolean).length >= We.MIN_SPOTS
            }
          }(eJ, Xg(JJ), nJ) : null,
          PJ = WJ ? [WJ.spots] : [],
          xJ = WJ ? `preview ${eJ.join(",")}|${WJ.fits}|${Ug(PJ)}` : "";
        var FJ, iJ;
        xJ !== this.shownKey && this.show(JJ, xJ, PJ, null !== (FJ = null === WJ || void 0 === WJ ? void 0 : WJ.column) && void 0 !== FJ ? FJ : [], null === (iJ = null === WJ || void 0 === WJ ? void 0 : WJ.fits) || void 0 === iJ || iJ)
      }
      show(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          sJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(JJ), this.shownKey = ZJ, eJ.length > 0 && this.meshes.push(Tg(JJ, eJ, dg(sJ ? rg : Bg)));
        for (const {
            free: nJ,
            blocked: WJ,
            gaps: PJ,
            supports: xJ
          }
          of cJ) {
          for (const [ZJ, cJ, eJ] of nJ) {
            const sJ = {
              positions: [],
              indices: []
            };
            fg(sJ, 0, 0, 0);
            const nJ = JJ.createGameMesh(sJ, dg(yg), [ZJ + .5, cJ + .5, eJ + .5]);
            this.meshes.push(nJ), this.pulses.push(nJ)
          }
          WJ.length > 0 && this.meshes.push(Tg(JJ, WJ, dg(Dg))), PJ.length > 0 && this.meshes.push(Tg(JJ, PJ, dg(Bg), 1.06, .07)), xJ.length > 0 && this.meshes.push(Tg(JJ, xJ, dg(mg)))
        }
      }
      clear(JJ) {
        for (const ZJ of this.meshes) JJ.disposeGameMesh(ZJ);
        this.meshes = [], this.pulses = []
      }
    }
    class Jp {
      constructor() {
        this.stored = new Map, this.xx = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(JJ) {
        if (!JJ.baf2TermOpen) return !1;
        JJ.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [ZJ, cJ] of JJ.baf2TermItems) cJ > 0 ? this.stored.set(ZJ, cJ) : this.stored.delete(ZJ);
        if (JJ.baf2TermHeld && (this.xx = new Map(JJ.baf2TermHeld)), this.pending = this.pending.filter((ZJ => ZJ.seq > JJ.baf2TermAcked)), this.silos = JJ.baf2TermSilos, this.readOnly = JJ.baf2TermReadOnly, this.pocket = !0 === JJ.baf2TermPocket, JJ.baf2TermReset) this.resort();
        else {
          const JJ = new Set(this.order);
          for (const ZJ of this.stored.keys()) JJ.has(ZJ) || this.order.push(ZJ)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((JJ, ZJ) => this.amount(ZJ) - this.amount(JJ) || JJ.localeCompare(ZJ))), this.changed()
      }
      take(JJ, ZJ) {
        const cJ = PZ(JJ, this.amount(ZJ));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ZJ,
          amount: cJ,
          put: !1
        }), this.recents = [ZJ, ...this.recents.filter((JJ => JJ !== ZJ))].slice(0, 6), this.changed(), cZ(this.seq, JJ, ZJ)
      }
      put(JJ, ZJ) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ZJ,
          amount: PZ(JJ, this.heldAmount(ZJ)),
          put: !0
        }), this.changed(), eZ(this.seq, JJ, ZJ)
      }
      putAll() {
        this.seq++;
        for (const JJ of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: JJ,
          amount: this.heldAmount(JJ),
          put: !0
        });
        return this.changed(), sZ(this.seq)
      }
      amount(JJ) {
        var ZJ;
        let cJ = null !== (ZJ = this.stored.get(JJ)) && void 0 !== ZJ ? ZJ : 0;
        for (const eJ of this.pending) eJ.item === JJ && (cJ += eJ.put ? eJ.amount : -eJ.amount);
        return Math.max(0, cJ)
      }
      heldAmount(JJ) {
        var ZJ;
        let cJ = null !== (ZJ = this.xx.get(JJ)) && void 0 !== ZJ ? ZJ : 0;
        for (const eJ of this.pending) eJ.put && eJ.item === JJ && (cJ -= eJ.amount);
        return Math.max(0, cJ)
      }
      heldItems() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((ZJ => ZJ === JJ || this.heldAmount(ZJ) > 0))
      }
      items() {
        return this.order.filter((JJ => this.amount(JJ) > 0))
      }
      recent() {
        return this.recents.filter((JJ => this.amount(JJ) > 0))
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
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      changed() {
        this.version++;
        for (const JJ of this.listeners) JJ()
      }
    }
    var Zp = cJ(39914);
    const cp = {
      isBlock: JJ => void 0 !== QJ.k[JJ],
      harvestType: JJ => {
        var ZJ;
        return null === (ZJ = QJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.harvestType
      },
      harvestLevel: JJ => {
        var ZJ;
        return null === (ZJ = QJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.harvestLevel
      },
      dropsNothing: JJ => {
        var ZJ;
        return null === (null === (ZJ = QJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.drops)
      },
      displayName: JJ => {
        var ZJ;
        return null === (ZJ = XW.j[JJ]) || void 0 === ZJ ? void 0 : ZJ.displayName
      },
      description: JJ => {
        var ZJ;
        return null === (ZJ = XW.j[JJ]) || void 0 === ZJ ? void 0 : ZJ.description
      },
      harvests: JJ => {
        var ZJ;
        return null === (ZJ = XW.j[JJ]) || void 0 === ZJ ? void 0 : ZJ.harvests
      },
      level: JJ => {
        var ZJ;
        return null === (ZJ = XW.j[JJ]) || void 0 === ZJ ? void 0 : ZJ.level
      }
    };

    function ep(JJ, ZJ, cJ) {
      return function(JJ, ZJ, cJ, eJ) {
        var sJ, nJ;
        const WJ = ZJ.split("|")[0],
          PJ = JJ.isBlock(ZJ) ? ZJ : JJ.isBlock(WJ) ? WJ : null;
        if (null === PJ || "rock" !== JJ.harvestType(PJ) || JJ.dropsNothing(PJ) && !Me.has(WJ)) return null;
        const xJ = cJ && "rock" === JJ.harvests(cJ) ? null !== (sJ = JJ.level(cJ)) && void 0 !== sJ ? sJ : 0 : null,
          FJ = null !== (nJ = null !== eJ && void 0 !== eJ ? eJ : JJ.harvestLevel(PJ)) && void 0 !== nJ ? nJ : 0;
        return (null !== xJ ? FJ <= xJ : 0 === JJ.harvestLevel(PJ)) ? null : He(JJ, FJ)
      }(cp, JJ, ZJ, cJ)
    }

    function sp(JJ, ZJ) {
      return function(JJ, ZJ, cJ) {
        if (ZJ === Ee[0]) return [(0, kJ.ne)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, kJ.L.whiteUiText)];
        const eJ = cJ.split("|")[0],
          sJ = JJ.isBlock(eJ) ? JJ.displayName(eJ) : void 0,
          nJ = "string" === typeof sJ ? sJ : sJ && "translationKey" in sJ ? `$t(${sJ.translationKey})` : eJ;
        return [(0, kJ.ne)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: nJ
          }
        }, kJ.L.whiteUiText), (0, kJ.ne)({
          translationKey: `item:${(0,kJ.Oe)(ZJ)}`
        }, kJ.L.yellowUiText)]
      }(cp, JJ, ZJ)
    }
    const np = "buildAFactory2Game:";
    const Wp = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Pp(JJ) {
      return JJ.endsWith(" Ore")
    }
    const xp = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Fp = [],
      ip = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: xp,
        plan: null,
        atomic: Fp
      },
      hp = "buildAFactory2Game:",
      Sp = new Set(["Splitter", "Sorting Gate"]),
      Rp = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Cp {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = JJ, this.planAt = ZJ, this.tierOf = cJ, this.IP = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.xx = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = ip, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(JJ, ZJ, cJ) {
        var eJ, sJ, nJ;
        let WJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const PJ = null !== (eJ = null === (sJ = JJ.EcJ(ZJ)) || void 0 === sJ ? void 0 : sJ.name) && void 0 !== eJ ? eJ : null,
          xJ = JJ.isPlayerCrouching(ZJ),
          FJ = 0 === cJ ? null : this.resolve(JJ, cJ),
          iJ = null !== FJ && null !== WJ && Sp.has(FJ.rootName) && function(JJ, ZJ) {
            return Rp.some((cJ => {
              let [eJ, sJ] = cJ;
              const nJ = JJ.getBlockId(ZJ[0] + eJ, ZJ[1], ZJ[2] + sJ);
              return 0 !== nJ && "Express Belt" === JJ.getMetaInfo(nJ).rootName
            }))
          }(JJ, WJ),
          hJ = this.updatePlan(0 === cJ ? null : WJ),
          SJ = this.tierOf(),
          RJ = null === WJ ? null : (0, Zp.g)(cJ),
          CJ = null !== RJ && null !== WJ && (0, Zp.j)(function(JJ) {
            return (ZJ, cJ, eJ) => JJ.getBlockId(ZJ, cJ, eJ)
          }(JJ), WJ[0], WJ[1], WJ[2], RJ),
          tJ = this.readAfloat(JJ, cJ, WJ);
        if (cJ === this.IP && CJ === this.missesMaker && tJ === this.afloat && PJ === this.xx && xJ === this.crouching && iJ === this.express && SJ === this.tier && !hJ && (!this.targetsLive || !this.liveMoved(WJ))) return;
        this.IP = cJ, this.missesMaker = CJ, this.afloat = tJ, this.xx = PJ, this.crouching = xJ, this.express = iJ;
        const gJ = iJ && FJ ? function(JJ) {
          if (null === JJ.info) return null;
          return JJ.express ??= {
            ...JJ.info,
            detail: `${hp}lookKeepsUpExpress`,
            detailItem: null
          }, JJ.express
        }(FJ) : null !== FJ && CJ && null !== RJ ? this.besideMaker(FJ, cJ, RJ) : null !== FJ && tJ ? this.hanging(FJ) : null !== (nJ = null === FJ || void 0 === FJ ? void 0 : FJ.info) && void 0 !== nJ ? nJ : null;
        this.tier = SJ;
        const pJ = FJ && gJ ? function(JJ, ZJ) {
          var cJ, eJ;
          const sJ = QJ.k[JJ];
          if (!JJ.endsWith(" Ore") || "rock" !== (null === sJ || void 0 === sJ ? void 0 : sJ.harvestType) || 0 === sJ.harvestLevel) return null;
          const nJ = null !== (cJ = sJ.harvestLevel) && void 0 !== cJ ? cJ : 0,
            WJ = ZJ ? XW.j[ZJ] : void 0;
          if ("rock" === (null === WJ || void 0 === WJ ? void 0 : WJ.harvests) && (null !== (eJ = WJ.level) && void 0 !== eJ ? eJ : 0) >= nJ) return null;
          const PJ = (xJ = nJ, He(cp, xJ));
          var xJ;
          if (null === PJ) return null;
          const FJ = (0, Jn.d)(PJ),
            iJ = /^[AEIOU]/.test(PJ) ? "An" : "";
          if ("rock" === (null === WJ || void 0 === WJ ? void 0 : WJ.harvests) && ZJ) return {
            key: `${hp}lookToolTooWeak${iJ}`,
            xx: (0, Jn.d)(ZJ),
            needed: FJ
          };
          return {
            key: PJ === Ee[0] ? `${hp}lookNeedAnyPickaxe` : `${hp}lookNeedPickaxe${iJ}`,
            xx: null,
            needed: FJ
          }
        }(FJ.rootName, PJ) : null;
        this.targetsLive = !0 === (null === FJ || void 0 === FJ ? void 0 : FJ.live) && null !== WJ;
        let qJ = null;
        this.targetsLive && FJ && WJ && this.live && (this.livePos[0] = WJ[0], this.livePos[1] = WJ[1], this.livePos[2] = WJ[2], this.liveVersion = this.live.version(), qJ = this.live.line(FJ.rootName, WJ));
        const jJ = null === gJ ? xp : function(JJ, ZJ, cJ) {
            const eJ = function(JJ, ZJ, cJ) {
              const eJ = Gc(JJ);
              if (null === eJ) return null;
              const sJ = `${np}lookPortMode_${eJ}`,
                nJ = Oe(ZJ);
              if (nJ && cJ) return {
                mode: null,
                detail: sJ,
                next: `${np}lookWrenchPickUp`,
                nextState: null
              };
              const WJ = kc(JJ),
                PJ = null === WJ ? null : Gc(WJ);
              return null === PJ ? {
                mode: null,
                detail: sJ,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: sJ,
                next: nJ ? `${np}lookWrenchNext` : `${np}lookPortWrench`,
                nextState: `${np}lookPortState_${PJ}`
              }
            }(JJ, ZJ, cJ);
            if (null !== eJ) return eJ;
            const sJ = Zs(JJ, ZJ, cJ);
            return null === sJ.mode && null === sJ.next ? xp : sJ
          }(JJ.blockIdToBlockName(cJ), PJ, xJ),
          IJ = this.plan,
          wJ = FJ && gJ ? this.rowsOf(FJ.rootName, SJ) : Fp,
          LJ = this.snapshot;
        if (!(null === gJ ? !LJ.visible : LJ.visible && gJ === LJ.info && (AJ = pJ, bJ = LJ.tool, AJ === bJ || null !== AJ && null !== bJ && AJ.key === bJ.key && AJ.xx === bJ.xx && AJ.needed === bJ.needed) && function(JJ, ZJ) {
            return JJ === ZJ || null !== JJ && null !== ZJ && JJ.key === ZJ.key && JSON.stringify([JJ.params, JJ.keys]) === JSON.stringify([ZJ.params, ZJ.keys])
          }(qJ, LJ.live) && function(JJ, ZJ) {
            return JJ.mode === ZJ.mode && JJ.detail === ZJ.detail && JJ.next === ZJ.next && JJ.nextState === ZJ.nextState
          }(jJ, LJ.wrench) && DC(IJ, LJ.plan) && wJ === LJ.atomic)) {
          var AJ, bJ;
          this.snapshot = null === gJ ? {
            ...LJ,
            visible: !1
          } : {
            info: gJ,
            visible: !0,
            tool: pJ,
            live: qJ,
            wrench: jJ,
            plan: IJ,
            atomic: wJ
          };
          for (const JJ of this.listeners) JJ()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = ip, this.IP = 0, this.xx = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(JJ, ZJ, cJ) {
        if (null === cJ || 0 === ZJ || !PJ() || !Pp(this.resolve(JJ, ZJ).rootName)) return !1;
        const eJ = `${cJ[0]},${cJ[1]},${cJ[2]},${ZJ}`,
          sJ = performance.now();
        return eJ === this.afloatKey && sJ - this.afloatAt < tp ? this.afloat : (this.afloatKey = eJ, this.afloatAt = sJ, function(JJ, ZJ) {
          for (const [cJ, eJ, sJ] of Wp) {
            const nJ = ZJ(JJ[0] + cJ, JJ[1] + eJ, JJ[2] + sJ);
            if (void 0 === nJ || null !== nJ && !Pp(nJ)) return !1
          }
          return !0
        }(cJ, ((ZJ, cJ, eJ) => function(JJ, ZJ, cJ, eJ) {
          if (!JJ.isBlockInLoadedChunk(ZJ, cJ, eJ)) return;
          const sJ = JJ.getBlockId(ZJ, cJ, eJ);
          return 0 === sJ ? null : JJ.getMetaInfo(sJ).rootName
        }(JJ, ZJ, cJ, eJ))))
      }
      liveMoved(JJ) {
        var ZJ;
        const {
          livePos: cJ
        } = this;
        return null === JJ || JJ[0] !== cJ[0] || JJ[1] !== cJ[1] || JJ[2] !== cJ[2] || (null === (ZJ = this.live) || void 0 === ZJ ? void 0 : ZJ.version()) !== this.liveVersion
      }
      updatePlan(JJ) {
        const ZJ = null === JJ ? "" : JJ.join(","),
          cJ = performance.now();
        if (ZJ === this.planPos && cJ - this.planMs < 250) return !1;
        this.planPos = ZJ, this.planMs = cJ;
        const eJ = null === JJ ? null : this.planAt([JJ[0], JJ[1], JJ[2]]),
          sJ = !DC(eJ, this.plan);
        return this.plan = eJ, sJ
      }
      besideMaker(JJ, ZJ, cJ) {
        let {
          info: eJ
        } = JJ;
        if (null === eJ) return null;
        let sJ = this.besideMakerById.get(ZJ);
        if (void 0 === sJ) {
          const JJ = "cryo" === cJ ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          sJ = {
            ...eJ,
            detail: `${hp}${JJ}`,
            detailItem: null
          }, this.besideMakerById.set(ZJ, sJ)
        }
        return sJ
      }
      hanging(JJ) {
        let {
          info: ZJ,
          rootName: cJ
        } = JJ;
        if (null === ZJ) return null;
        let eJ = this.afloatByRoot.get(cJ);
        return void 0 === eJ && (eJ = {
          ...ZJ,
          detail: `${hp}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(cJ, eJ)), eJ
      }
      rowsOf(JJ, ZJ) {
        if (null === ZJ) return Fp;
        const cJ = `${JJ}|${ZJ}`;
        let eJ = this.rowsByKey.get(cJ);
        if (void 0 === eJ) {
          const sJ = function(JJ, ZJ) {
            var cJ;
            if (!(JJ in kZ)) return [];
            const eJ = null !== (cJ = dZ[JJ]) && void 0 !== cJ ? cJ : [],
              sJ = new Map;
            for (const WJ of Yn(JJ, ZJ))
              if ((eJ.includes(WJ) || Mn(WJ.output) && kn(WJ.output) > XJ(JJ)) && kn(WJ.output) <= ZJ) {
                var nJ;
                const JJ = null !== (nJ = sJ.get(WJ.output)) && void 0 !== nJ ? nJ : [];
                JJ.push(WJ.input), sJ.set(WJ.output, JJ)
              } return On([...sJ], (JJ => {
              let [ZJ] = JJ;
              return -kn(ZJ)
            })).map((JJ => {
              let [ZJ, cJ] = JJ;
              return {
                output: ZJ,
                inputs: cJ
              }
            }))
          }(JJ, ZJ);
          eJ = sJ.length > 0 ? sJ : Fp, this.rowsByKey.set(cJ, eJ)
        }
        return eJ
      }
      resolve(JJ, ZJ) {
        const {
          rootId: cJ,
          rootName: eJ
        } = JJ.getMetaInfo(ZJ), sJ = (0, Cc.m)(eJ) ? ZJ : cJ;
        let nJ = this.byRootId.get(sJ);
        const WJ = PJ();
        if (void 0 === nJ || nJ.nuclear !== WJ) {
          var xJ;
          const cJ = function(JJ) {
            return ke(cp, JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ)
          }(eJ, JJ.blockIdToBlockName(ZJ));
          nJ = {
            info: cJ,
            rootName: eJ,
            live: null !== cJ && !0 === (null === (xJ = this.live) || void 0 === xJ ? void 0 : xJ.handles(eJ)),
            nuclear: WJ
          }, this.byRootId.set(sJ, nJ)
        }
        return nJ
      }
    }
    const tp = 500;
    const gp = (0, eJ.memo)((function(JJ) {
      var ZJ, cJ;
      let {
        store: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Hs.y)(), [WJ, PJ] = (0, eJ.useState)((() => sJ.get()));
      (0, eJ.useEffect)((() => (PJ(sJ.get()), sJ.subscribe((() => {
        PJ(sJ.get())
      })))), [sJ]);
      const {
        openInGameMenuName: xJ,
        openEverythingMenuName: FJ,
        isTouchScreen: iJ
      } = (0, qs.n)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: hJ,
        tool: SJ,
        live: RJ,
        wrench: CJ,
        atomic: tJ
      } = WJ, gJ = WJ.visible && null === xJ && null === FJ;
      if (null === hJ) return null;
      const pJ = null !== CJ.detail ? nJ(CJ.detail) : null !== (ZJ = WJ.plan) && void 0 !== ZJ && ZJ.ctrl ? nJ("buildAFactory2Game:lookPlanCtrl") : null !== hJ.detail ? nJ(hJ.detail, null === hJ.detailItem ? void 0 : {
        item: nJ(hJ.detailItem)
      }) : null;
      return (0, In.jsxs)("div", {
        className: Ls()("Baf2LookTarget", {
          Visible: gJ
        }),
        "aria-hidden": !gJ,
        children: [(0, In.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: nJ(hJ.name)
        }), null !== WJ.plan && (0, In.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nJ(WJ.plan.key, {
            kind: nJ(WJ.plan.kindKey),
            w: String(WJ.plan.w),
            h: String(WJ.plan.h),
            d: String(WJ.plan.d),
            count: String(WJ.plan.count)
          })
        }), void 0 !== (null === (cJ = WJ.plan) || void 0 === cJ ? void 0 : cJ.why) && (0, In.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: nJ(WJ.plan.why)
        }), null !== CJ.mode && (0, In.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nJ(CJ.mode)
        }), null !== SJ ? (0, In.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: nJ(SJ.key, {
            item: nJ(SJ.needed),
            xx: null === SJ.xx ? "" : nJ(SJ.xx)
          })
        }) : null !== RJ ? (0, In.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nJ(RJ.key, JF(nJ, RJ))
        }) : null !== pJ && (0, In.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: pJ
        }), tJ.length > 0 && (0, In.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nJ("buildAFactory2Game:lookAtomicRecipes", {
            list: tJ.map((JJ => {
              let {
                output: ZJ,
                inputs: cJ
              } = JJ;
              const eJ = cJ.length > 1 ? ` ${nJ("buildAFactory2Game:recipeMore",{count:String(cJ.length-1)})}` : "";
              return `${nJ((0,Jn.d)(cJ[0]))}${eJ} \u2192 ${nJ((0,Jn.d)(ZJ))}`
            })).join(", ")
          })
        }), null !== CJ.next && (0, In.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: nJ(CJ.next, {
            state: null === CJ.nextState ? "" : nJ(CJ.nextState),
            use: nJ(iJ ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var pp = cJ(40025);
    const qp = [],
      jp = [
        [0, -1, 0]
      ];

    function Ip(JJ) {
      const ZJ = [JJ];
      for (let cJ = 1; cJ <= 4; cJ++) cJ > 1 && ZJ.push(`${JJ}|meta|rot${cJ}`), ZJ.push(`${JJ}|meta|rot${cJ}|Running`);
      return ZJ
    }

    function wp(JJ, ZJ) {
      return [Math.floor(JJ[0] / ZJ), Math.floor(JJ[1] / ZJ), Math.floor(JJ[2] / ZJ)]
    }

    function Lp(JJ, ZJ, cJ) {
      return `${JJ},${ZJ},${cJ}`
    }

    function Ap(JJ) {
      const ZJ = JJ.split("|")[0];
      if (!Fc(ZJ)) return qp;
      const cJ = kZ[ZJ];
      if (Zc(cJ)) return jp;
      const eJ = wg(JJ);
      return cc(cJ) ? [
        [-eJ[0], -eJ[1], -eJ[2]]
      ] : As(cJ) ? function(JJ, ZJ) {
        const cJ = JJ[0] - 2 * ZJ[0],
          eJ = JJ[2] - 2 * ZJ[2],
          sJ = [];
        for (let nJ = -1; nJ <= 1; nJ++)
          for (let ZJ = -1; ZJ <= 1; ZJ++) sJ.push([cJ + nJ, JJ[1], eJ + ZJ]);
        return sJ
      }([0, 0, 0], eJ) : qp
    }
    const bp = [.5, .5, .5],
      Ep = [.2, .8, .3],
      Hp = [.45, 1, .5];
    class ap {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(JJ) {
        this.indexed = !0;
        for (const ZJ of aZ)
          for (const cJ of Ip(ZJ)) {
            const ZJ = JJ.blockNameToBlockId(cJ, !0),
              eJ = Ap(cJ);
            null !== ZJ && eJ.length > 0 && (this.offsetsList.push(eJ), this.offsetsIndexById[ZJ] = this.offsetsList.length)
          }
      }
      onAfterRender(JJ, ZJ) {
        this.indexed || this.index(JJ);
        const cJ = performance.now();
        if (cJ - this.lastCheckMs < 100) return;
        this.lastCheckMs = cJ, this.checks++;
        const eJ = SC.h.kh,
          [sJ, nJ, WJ] = wp(ZJ, eJ);
        let PJ = !1;
        const xJ = [];
        let FJ = 0;
        for (let iJ = sJ - 2; iJ <= sJ + 2; iJ++)
          for (let ZJ = nJ - 1; ZJ <= nJ + 1; ZJ++)
            for (let sJ = WJ - 2; sJ <= WJ + 2; sJ++) {
              const nJ = FJ++,
                WJ = Lp(iJ, ZJ, sJ),
                hJ = JJ.getChunkVersion(iJ, ZJ, sJ);
              let SJ = this.chunks.get(WJ);
              null !== hJ ? (SJ || (SJ = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(WJ, SJ)), SJ.seenAt = this.checks, SJ.checkedVersion !== hJ && (SJ.checkedVersion = hJ, PJ = !0), SJ.scannedVersion !== hJ && cJ - SJ.scannedAt >= 500 && xJ.push({
                slot: nJ,
                entry: SJ,
                origin: [iJ * eJ, ZJ * eJ, sJ * eJ]
              })) : (PJ ||= void 0 !== SJ, this.chunks.delete(WJ))
            }
        this.scanDue(JJ, xJ) && (PJ = !0);
        for (const [iJ, hJ] of this.chunks) hJ.seenAt !== this.checks && (PJ ||= hJ.machines.length > 0, this.chunks.delete(iJ));
        for (const iJ of this.chunks.values())
          for (const [ZJ, cJ, eJ] of iJ.cellChunks)(Math.abs(ZJ - sJ) > 2 || Math.abs(cJ - nJ) > 1 || Math.abs(eJ - WJ) > 2) && this.watchCellChunk(JJ, ZJ, cJ, eJ) && (PJ = !0);
        for (const [iJ, hJ] of this.cellChunks) hJ.seenAt !== this.checks && this.cellChunks.delete(iJ);
        PJ && this.refresh(JJ)
      }
      dispose(JJ) {
        this.clearMeshes(JJ), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(JJ, ZJ) {
        const cJ = Math.max(ZJ.findIndex((JJ => {
          let {
            slot: ZJ
          } = JJ;
          return ZJ >= this.scanFrom
        })), 0);
        let eJ = 96;
        for (let sJ = 0; sJ < ZJ.length; sJ++) {
          const {
            slot: nJ,
            entry: WJ,
            origin: PJ
          } = ZJ[(cJ + sJ) % ZJ.length];
          if (eJ -= this.scan(JJ, WJ, PJ), eJ <= 0) {
            this.scanFrom = nJ + 1;
            break
          }
        }
        return ZJ.length > 0
      }
      scan(JJ, ZJ, cJ) {
        let [eJ, sJ, nJ] = cJ;
        const WJ = SC.h.kh,
          PJ = this.hits;
        PJ.length = 0;
        const xJ = JJ.scanBlocks(eJ, sJ, nJ, eJ + WJ, sJ + WJ, nJ + WJ, this.offsetsIndexById, PJ),
          FJ = [];
        for (let iJ = 0; iJ < PJ.length; iJ += 4) FJ.push({
          pos: [PJ[iJ], PJ[iJ + 1], PJ[iJ + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[PJ[iJ + 3]] - 1]
        });
        return ZJ.machines = FJ, ZJ.cellChunks = function(JJ, ZJ) {
          const cJ = new Set,
            eJ = [];
          for (const {
              pos: sJ,
              offsets: nJ
            }
            of JJ)
            for (const [JJ, WJ, PJ] of nJ) {
              const nJ = wp([sJ[0] + JJ, sJ[1] + WJ, sJ[2] + PJ], ZJ),
                xJ = Lp(...nJ);
              cJ.has(xJ) || (cJ.add(xJ), eJ.push(nJ))
            }
          return eJ
        }(FJ, WJ), ZJ.scannedVersion = ZJ.checkedVersion, ZJ.scannedAt = performance.now(), Math.max(xJ, 1)
      }
      watchCellChunk(JJ, ZJ, cJ, eJ) {
        const sJ = Lp(ZJ, cJ, eJ),
          nJ = JJ.getChunkVersion(ZJ, cJ, eJ),
          WJ = this.cellChunks.get(sJ);
        return null === nJ ? this.cellChunks.delete(sJ) : (null === WJ || void 0 === WJ ? void 0 : WJ.version) === nJ ? (WJ.seenAt = this.checks, !1) : (this.cellChunks.set(sJ, {
          version: nJ,
          seenAt: this.checks
        }), !0)
      }
      refresh(JJ) {
        const ZJ = function(JJ, ZJ) {
            const cJ = new Set,
              eJ = [];
            for (const {
                pos: sJ,
                offsets: nJ
              }
              of JJ)
              for (const [JJ, WJ, PJ] of nJ) {
                const nJ = sJ[0] + JJ,
                  xJ = sJ[1] + WJ,
                  FJ = sJ[2] + PJ,
                  iJ = `${nJ},${xJ},${FJ}`;
                cJ.has(iJ) || (cJ.add(iJ), ZJ(nJ, xJ, FJ) && eJ.push([nJ, xJ, FJ]))
              }
            return eJ
          }([...this.chunks.values()].flatMap((JJ => JJ.machines)), ((ZJ, cJ, eJ) => JJ.isBlockInLoadedChunk(ZJ, cJ, eJ) && 0 === JJ.getBlockId(ZJ, cJ, eJ))),
          cJ = ZJ.join(";");
        cJ !== this.shownKey && (this.shownKey = cJ, this.clearMeshes(JJ), ZJ.length > 0 && (this.meshes = [this.build(JJ, ZJ, !1), this.build(JJ, ZJ, !0)]))
      }
      build(JJ, ZJ, cJ) {
        const eJ = ZJ[0],
          sJ = [],
          nJ = [];
        for (const [WJ, PJ, xJ] of ZJ)(0, pp.d)(sJ, nJ, [WJ - eJ[0] + .5, PJ - eJ[1] + .5, xJ - eJ[2] + .5], bp, cJ);
        return JJ.createGameMesh({
          positions: sJ,
          indices: nJ
        }, {
          rgb: cJ ? Hp : Ep,
          alpha: .4
        }, eJ)
      }
      clearMeshes(JJ) {
        for (const ZJ of this.meshes) JJ.disposeGameMesh(ZJ);
        this.meshes = []
      }
    }
    const vp = 1 / .6,
      zp = 200,
      Qp = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Vp = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Gp = 2 * Math.PI / 3;
    class kp {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qp;
        this.style = JJ, this.particles = null, this.points = new Float32Array(800), this.budget = zp, this.lastMs = 0
      }
      static blade() {
        return new kp(Vp)
      }
      mI(JJ, ZJ) {
        const cJ = Math.min(ZJ.arcStruck, ZJ.arcPoints.length);
        this.draw(JJ, [ZJ.arcFrom, ...ZJ.arcPoints], ZJ.arcPoints.slice(0, cJ))
      }
      onBlade(JJ, ZJ) {
        const [cJ, eJ, sJ] = ZJ.bladeCentre, [nJ, WJ] = ZJ.bladeFacing, PJ = cJ - 1.5 * nJ, xJ = sJ - 1.5 * WJ, FJ = Math.atan2(WJ, nJ), iJ = [];
        for (let hJ = 0; hJ <= 8; hJ++) {
          const JJ = FJ - Gp / 2 + Gp * hJ / 8;
          iJ.push([PJ + 2.5 * Math.cos(JJ), eJ, xJ + 2.5 * Math.sin(JJ)])
        }
        this.draw(JJ, iJ, ZJ.bladeStruck)
      }
      dispose() {
        var JJ;
        null === (JJ = this.particles) || void 0 === JJ || JJ.stop(), this.particles = null
      }
      draw(JJ, ZJ, cJ) {
        if (!JJ.particlesEnabled() || ZJ.length < 2) return;
        const eJ = performance.now();
        this.budget = Math.min(zp, this.budget + (eJ - this.lastMs) / 1e3 * zp), this.lastMs = eJ;
        const sJ = [];
        let nJ = 0,
          WJ = ZJ[0];
        for (const pJ of ZJ.slice(1)) {
          const JJ = Math.min(48, Math.round(Math.hypot(pJ[0] - WJ[0], pJ[1] - WJ[1], pJ[2] - WJ[2]) * this.style.perBlock));
          sJ.push([WJ, pJ, JJ]), nJ += JJ, WJ = pJ
        }
        const PJ = cJ.length;
        nJ += 10 * PJ;
        const xJ = nJ > this.budget ? this.budget / nJ : 1;
        if (0 === nJ || xJ * nJ < 1) return;
        const FJ = ZJ[0],
          [iJ, hJ, SJ] = FJ,
          RJ = this.points;
        let CJ = 0;
        const tJ = (JJ, ZJ, cJ, eJ) => {
          const sJ = 4 * CJ;
          RJ[sJ] = JJ - iJ, RJ[sJ + 1] = ZJ - hJ, RJ[sJ + 2] = cJ - SJ, RJ[sJ + 3] = eJ, CJ++
        };
        sJ.forEach(((JJ, ZJ) => {
          let [cJ, eJ, sJ] = JJ;
          const nJ = Math.min(Math.floor(sJ * xJ), zp - CJ),
            WJ = Math.hypot(eJ[0] - cJ[0], eJ[1] - cJ[1], eJ[2] - cJ[2]),
            PJ = 0 === ZJ && WJ > 0 ? Math.min(.5, .1 * WJ) / WJ : 0;
          for (let xJ = 0; xJ < nJ; xJ++) {
            const JJ = PJ + (xJ + .5) / nJ * (1 - PJ);
            tJ(cJ[0] + (eJ[0] - cJ[0]) * JJ, cJ[1] + (eJ[1] - cJ[1]) * JJ, cJ[2] + (eJ[2] - cJ[2]) * JJ, .15)
          }
        }));
        const gJ = Math.floor(10 * xJ);
        for (let pJ = 0; pJ < PJ; pJ++) {
          const [JJ, ZJ, eJ] = cJ[pJ];
          for (let cJ = 0; cJ < gJ && CJ < zp; cJ++) tJ(JJ, ZJ, eJ, 2.5)
        }
        this.budget -= CJ, this.particles ??= JJ.createParticles(function(JJ) {
          const [ZJ, cJ] = JJ.colours;
          return {
            texture: "square_particle",
            tS: 400,
            minLifeTime: JJ.life[0] / vp,
            maxLifeTime: JJ.life[1] / vp,
            minSize: JJ.size[0],
            maxSize: JJ.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [ZJ[0], ZJ[1], ZJ[2], 1],
              maxColor: [cJ[0], cJ[1], cJ[2], 1]
            }, {
              timeFraction: 1,
              minColor: [ZJ[0], ZJ[1], ZJ[2], 0],
              maxColor: [cJ[0], cJ[1], cJ[2], 0]
            }],
            blendMode: VP.g.Add
          }
        }(this.style), {
          pos: FJ
        }), this.particles.emitPoints(FJ, RJ, CJ)
      }
    }
    const dp = new Set(["Sky Spring"]);

    function Mp(JJ, ZJ, cJ) {
      const eJ = JJ.split("|")[0];
      return "Air" !== ZJ || cJ || ! function(JJ) {
        const ZJ = JJ.split("|")[0];
        return void 0 !== Wc[ZJ] || dp.has(ZJ)
      }(eJ) ? null : JJ
    }
    class Yp {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(JJ) {
        const ZJ = JJ - this.lastTapAt >= 300;
        return this.lastTapAt = JJ, ZJ
      }
    }
    class Op {
      constructor() {
        this.presses = new Yp, this.predicted = null
      }
      tap(JJ, ZJ) {
        const cJ = this.presses.isNewPress(ZJ);
        return cJ && (this.predicted = {
          station: JJ,
          at: ZJ
        }), cJ
      }
      consumeServerOpen(JJ, ZJ) {
        const cJ = this.predicted;
        return !(null === cJ || cJ.station !== JJ || ZJ - cJ.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Kp {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(JJ, ZJ) {
        return JJ && (this.thrustAt = ZJ), ZJ - this.thrustAt < 200
      }
    }
    const lp = [.1, .05, .1],
      Np = {
        texture: "effect_5",
        tS: Math.ceil(48),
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
        blendMode: VP.g.OneOne
      };
    class yp {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Kp, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      mI(JJ, ZJ) {
        for (const [cJ, eJ] of ZJ.baf2JetFlames) JJ.isLocalPlayer(cJ) || (eJ ? this.lit.add(cJ) : this.lit.delete(cJ))
      }
      onAfterRender(JJ, ZJ) {
        const cJ = performance.now(),
          eJ = this.hold.lit(this.selfThrusting(JJ, ZJ), cJ);
        for (const [sJ, nJ] of this.flames)(sJ === ZJ ? eJ : this.lit.has(sJ)) || this.setEmitting(nJ, !1), sJ === ZJ || JJ.getPositionView(sJ) ? !nJ.emitting && cJ - nJ.offAt >= 1300 && (nJ.particles.stop(), this.flames.delete(sJ)) : (nJ.particles.dispose(), this.flames.delete(sJ), this.lit.delete(sJ));
        eJ && this.draw(JJ, ZJ, ZJ);
        for (const sJ of this.lit) this.draw(JJ, ZJ, sJ)
      }
      dispose() {
        for (const JJ of this.flames.values()) JJ.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(JJ, ZJ) {
        var cJ;
        const eJ = JJ.getLocalPlayerMovement();
        return !!eJ && (null !== (sJ = {
          option: null !== (cJ = JJ.getClientOption(ZJ, "jumpHoldThrust")) && void 0 !== cJ ? cJ : null,
          jumping: eJ.jumpHeld,
          onGround: eJ.onGround,
          alive: JJ.isAlive(ZJ)
        }).option && sJ.option.maxUpSpeed >= 0 && sJ.jumping && !sJ.onGround && sJ.alive);
        var sJ
      }
      draw(JJ, ZJ, cJ) {
        var eJ, sJ;
        const nJ = this.pos;
        if (!JJ.readDrawnPosition(cJ, nJ)) return;
        const WJ = JJ.readDrawnPosition(ZJ, this.camera) ? this.camera : nJ;
        if (!((nJ[0] - WJ[0]) ** 2 + (nJ[1] - WJ[1]) ** 2 + (nJ[2] - WJ[2]) ** 2 < 1600) || !JJ.particlesEnabled()) {
          const JJ = this.flames.get(cJ);
          return void(JJ && this.setEmitting(JJ, !1))
        }
        const PJ = null !== (eJ = this.flames.get(cJ)) && void 0 !== eJ ? eJ : this.create(JJ, cJ, nJ),
          xJ = null !== (sJ = JJ.getDrawnHeading(cJ)) && void 0 !== sJ ? sJ : 0,
          FJ = this.at;
        FJ[0] = nJ[0] - .35 * Math.sin(xJ), FJ[1] = nJ[1] + 1.05, FJ[2] = nJ[2] - .35 * Math.cos(xJ), PJ.particles.moveTo(FJ), this.setEmitting(PJ, !0)
      }
      setEmitting(JJ, ZJ) {
        JJ.emitting !== ZJ && (JJ.emitting = ZJ, ZJ || (JJ.offAt = performance.now()), JJ.particles.setEmitRate(ZJ ? 60 : 0))
      }
      create(JJ, ZJ, cJ) {
        const eJ = {
          particles: JJ.createParticles(Np, {
            pos: cJ,
            half: lp
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(ZJ, eJ), eJ
      }
    }

    function Dp(JJ) {
      return "Reactor Frame" === ee("reactor", JJ)
    }

    function Bp(JJ) {
      return uc("reactor", JJ) && !Dp(JJ) && (JJ.startsWith("Reactor Glass") || JJ.startsWith("Reactor Port"))
    }
    const rp = "baf2Goal";
    class mp {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Gs.j.subscribe("setDirectionArrow", (JJ => {
          let {
            id: ZJ,
            position: cJ
          } = JJ;
          ZJ === rp && (this.goal = cJ, this.checkedAt = -1 / 0)
        })), Gs.j.subscribe("clearDirectionArrow", (JJ => {
          let {
            id: ZJ
          } = JJ;
          null !== ZJ && ZJ !== rp || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const JJ of this.subs) Gs.j.unsubscribe(JJ)
      }
      sideOf(JJ, ZJ, cJ, eJ) {
        const sJ = this.goal;
        if (!sJ) return 0;
        cJ - this.checkedAt > 1e3 && (this.checkedAt = cJ, this.open = function(JJ, ZJ) {
          const [cJ, eJ, sJ] = JJ.map(Math.floor);
          if (!Bp(ZJ(cJ, eJ, sJ))) return null;
          for (const [nJ, WJ] of [
              [1, 0],
              [0, 1]
            ]) {
            const JJ = ZJ(cJ + nJ, eJ, sJ + WJ),
              PJ = ZJ(cJ - nJ, eJ, sJ - WJ);
            if (Dp(PJ) && Bp(JJ)) return [nJ, 0, WJ];
            if (Dp(JJ) && Bp(PJ)) return [0 - nJ, 0, 0 - WJ]
          }
          return null
        }(sJ, ((ZJ, cJ, eJ) => JJ.blockIdToBlockName(JJ.getBlockId(ZJ, cJ, eJ)))));
        const nJ = this.open;
        if (!nJ) return 0;
        const WJ = eJ(sJ);
        if (Math.abs(WJ.x - ZJ.x) > .05 || Math.abs(WJ.y - ZJ.y) > .05) return 0;
        const PJ = eJ([sJ[0] + nJ[0], sJ[1], sJ[2] + nJ[2]]).x - WJ.x;
        return Math.abs(PJ) < .3 ? 0 : PJ > 0 ? 1 : -1
      }
    }
    class fp {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new mp, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.KC = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.mq = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((JJ => {
          for (const ZJ of JJ) ZJ.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(ZJ.target, ZJ.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.KC || this.clear()
        }, window.addEventListener("resize", this.mq)
      }
      onAfterRender(JJ, ZJ) {
        var cJ;
        this.api = JJ, this.project = null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.projectWorldPosToScreenPos) && void 0 !== cJ ? cJ : null, this.queued || this.KC || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.KC = !0;
        for (const JJ of this.moved.keys()) JJ.style.transform = "";
        this.moved.clear();
        for (const JJ of this.sideLabels.keys()) JJ.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.mq)
      }
      clear() {
        for (const nJ of this.moved.keys()) nJ.isConnected || this.moved.delete(nJ);
        for (const nJ of this.sideLabels.keys()) nJ.isConnected || this.sideLabels.delete(nJ);
        if (0 === this.arrows.length) return;
        const JJ = performance.now(),
          ZJ = JJ - this.refreshedAt > 1e3;
        ZJ && (this.refreshedAt = JJ, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const cJ = this.trackerBox(),
          eJ = this.barsBox(),
          sJ = this.toastBox(ZJ);
        (cJ || eJ || sJ) && ZJ && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let nJ = 0; nJ < this.arrows.length; nJ++) {
          const ZJ = this.arrows[nJ];
          this.labelOffsets.set(ZJ, this.runLabelAside(ZJ, JJ));
          const WJ = (cJ ? this.shiftLeftOf(ZJ, cJ) : 0) || this.shiftOnScreen(ZJ),
            PJ = Math.min(eJ ? this.liftAbove(ZJ, eJ, WJ) : 0, sJ ? this.liftAbove(ZJ, sJ, WJ) : 0),
            xJ = this.moved.get(ZJ);
          if (0 !== WJ || 0 !== PJ) {
            const JJ = 0 === PJ ? `translateX(${WJ}px)` : `translate(${WJ}px, ${PJ}px)`;
            xJ !== JJ && (ZJ.style.transform = JJ, this.moved.set(ZJ, JJ))
          } else void 0 !== xJ && (ZJ.style.transform = "", this.moved.delete(ZJ))
        }
      }
      trackerBox() {
        var JJ, ZJ;
        const cJ = null !== (JJ = this.tracker) && void 0 !== JJ && JJ.isConnected ? this.tracker : null !== (ZJ = this.trackers[0]) && void 0 !== ZJ ? ZJ : null;
        if (cJ !== this.tracker && this.watch(cJ), this.boxStale && cJ) {
          var eJ, sJ, nJ;
          this.boxStale = !1;
          const JJ = cJ.closest(".NoRoom") ? null : cJ.getBoundingClientRect(),
            ZJ = JJ && JJ.width > 0 ? null === (eJ = this.hud) || void 0 === eJ ? void 0 : eJ.getBoundingClientRect() : void 0,
            WJ = JJ && ZJ ? Math.max(JJ.top, ZJ.top) : null !== (sJ = null === JJ || void 0 === JJ ? void 0 : JJ.top) && void 0 !== sJ ? sJ : 0,
            PJ = JJ && ZJ ? Math.min(JJ.bottom, ZJ.bottom) : null !== (nJ = null === JJ || void 0 === JJ ? void 0 : JJ.bottom) && void 0 !== nJ ? nJ : 0;
          this.box = JJ && JJ.width > 0 && PJ > WJ ? {
            left: JJ.left,
            top: WJ,
            right: JJ.right,
            bottom: PJ
          } : null
        }
        return cJ ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var JJ;
          this.barsStale = !1;
          const ZJ = null === (JJ = this.statBars[0]) || void 0 === JJ ? void 0 : JJ.getBoundingClientRect();
          this.bars = ZJ && ZJ.width > 0 && ZJ.height > 0 ? {
            left: ZJ.left,
            top: ZJ.top,
            right: ZJ.right,
            bottom: ZJ.bottom
          } : null
        }
        return this.bars
      }
      toastBox(JJ) {
        var ZJ;
        const cJ = null !== (ZJ = this.toasts[0]) && void 0 !== ZJ ? ZJ : null;
        if (cJ !== this.toastEl || JJ && cJ) {
          this.toastEl = cJ;
          const JJ = null === cJ || void 0 === cJ ? void 0 : cJ.getBoundingClientRect();
          this.toast = JJ && JJ.width > 0 && JJ.height > 0 ? {
            left: JJ.left,
            top: JJ.top,
            right: JJ.right,
            bottom: JJ.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(JJ, ZJ, cJ) {
        var eJ;
        const sJ = this.anchorOf(JJ);
        if (!sJ) return 0;
        const nJ = sJ.x + cJ + (null !== (eJ = this.labelOffsets.get(JJ)) && void 0 !== eJ ? eJ : 0),
          {
            halfWidth: WJ,
            labelled: PJ
          } = this.extentOf(JJ),
          xJ = sJ.y + this.em * (PJ ? 6.2 : 3);
        return xJ < ZJ.top - 6 || nJ + WJ < ZJ.left - 6 || nJ - WJ > ZJ.right + 6 ? 0 : ZJ.top - 6 - xJ
      }
      watch(JJ) {
        var ZJ, cJ;
        this.tracker && this.sizes.unobserve(this.tracker), null === (ZJ = this.hud) || void 0 === ZJ || ZJ.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = JJ, this.hud = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.closest(".Baf2QuestHud")) && void 0 !== cJ ? cJ : null, this.box = null, this.boxStale = !0, JJ && this.sizes.observe(JJ), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(JJ, ZJ) {
        var cJ;
        const eJ = this.anchorOf(JJ);
        if (!eJ) return 0;
        const {
          y: sJ
        } = eJ, nJ = eJ.x + (null !== (cJ = this.labelOffsets.get(JJ)) && void 0 !== cJ ? cJ : 0), WJ = this.em, {
          halfWidth: PJ,
          labelled: xJ
        } = this.extentOf(JJ), FJ = sJ - WJ, iJ = nJ + PJ;
        return sJ + WJ * (xJ ? 6.2 : 3) < ZJ.top || FJ > ZJ.bottom || iJ < ZJ.left - 6 || nJ - PJ > ZJ.right ? 0 : Math.max(ZJ.left - 6 - iJ, 6 - (nJ - PJ))
      }
      shiftOnScreen(JJ) {
        var ZJ;
        const cJ = this.anchorOf(JJ);
        if (!cJ) return 0;
        const {
          halfWidth: eJ
        } = this.extentOf(JJ), sJ = cJ.x + (null !== (ZJ = this.labelOffsets.get(JJ)) && void 0 !== ZJ ? ZJ : 0), nJ = sJ + eJ - (this.innerWidth - 6);
        return nJ > 0 ? -nJ : Math.max(0, 6 - (sJ - eJ))
      }
      runLabelAside(JJ, ZJ) {
        var cJ;
        let eJ = null;
        for (let WJ = 0; WJ < JJ.children.length; WJ++) JJ.children[WJ].classList.contains("DirectionArrowLabel") && (eJ = JJ.children[WJ]);
        if (!eJ) return 0;
        const sJ = JJ.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(JJ) : null,
          nJ = (sJ && this.api ? this.side.sideOf(this.api, {
            x: sJ.x / this.innerWidth * 100,
            y: sJ.y / this.innerHeight * 100
          }, ZJ, this.project) : 0) * this.halfWidthOf(eJ);
        return nJ !== (null !== (cJ = this.sideLabels.get(eJ)) && void 0 !== cJ ? cJ : 0) && (eJ.style.transform = 0 === nJ ? "" : `translateX(-50%) translateX(${nJ}px)`, 0 === nJ ? this.sideLabels.delete(eJ) : this.sideLabels.set(eJ, nJ)), nJ
      }
      extentOf(JJ) {
        let ZJ = this.em,
          cJ = !1;
        for (let eJ = 0; eJ < JJ.children.length; eJ++) {
          const sJ = JJ.children[eJ],
            nJ = sJ.classList.contains("DirectionArrowLabel");
          cJ ||= nJ, (nJ || sJ.classList.contains("DirectionArrowDistance")) && (ZJ = Math.max(ZJ, this.halfWidthOf(sJ)))
        }
        return {
          halfWidth: ZJ,
          labelled: cJ
        }
      }
      halfWidthOf(JJ) {
        let ZJ = this.halfWidths.get(JJ);
        return void 0 === ZJ && (ZJ = JJ.offsetWidth / 2, this.halfWidths.set(JJ, ZJ), this.sizes.observe(JJ), this.labels.add(JJ)), ZJ
      }
      forgetGoneLabels() {
        for (const JJ of this.labels) JJ.isConnected || (this.sizes.unobserve(JJ), this.halfWidths.delete(JJ), this.labels.delete(JJ))
      }
      anchorOf(JJ) {
        const ZJ = JJ.style.translate,
          cJ = this.anchors.get(JJ);
        if (cJ && cJ.translate === ZJ && cJ.innerWidth === this.innerWidth && cJ.innerHeight === this.innerHeight) return cJ;
        const eJ = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(ZJ);
        if (!eJ) return null;
        const sJ = {
          translate: ZJ,
          x: parseFloat(eJ[1]) / 100 * this.innerWidth,
          y: parseFloat(eJ[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(JJ, sJ), sJ
      }
    }
    const Xp = "Baf2ArrowText";

    function Up(JJ, ZJ) {
      const cJ = JJ.rows.find((JJ => JJ.current));
      return GJ(JJ.tutorial) && null !== cJ && void 0 !== cJ && cJ.item && ys(cJ) && vJ(cJ.item).includes(ZJ) ? cJ.item : null
    }
    const Tp = new class {
      constructor(JJ) {
        this.select = JJ, this.picks = new Map
      }
      open(JJ, ZJ, cJ) {
        const eJ = Up(ZJ, JJ);
        null !== eJ && this.GR(JJ, eJ, cJ)
      }
      follow(JJ, ZJ) {
        if (PJ())
          for (const [cJ, {
              item: eJ,
              had: sJ
            }] of this.picks) {
            const nJ = Up(JJ, cJ);
            nJ !== eJ && (null !== nJ && ZJ(eJ) > sJ ? this.GR(cJ, nJ, ZJ) : this.picks.delete(cJ))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      GR(JJ, ZJ, cJ) {
        this.picks.set(JJ, {
          item: ZJ,
          had: cJ(ZJ)
        }), this.select(JJ, ZJ)
      }
    }(ks.q);

    function op(JJ) {
      return ZJ => {
        let cJ = 0;
        for (const eJ of JJ.getInventoryItems())(null === eJ || void 0 === eJ ? void 0 : eJ.name) === ZJ && (cJ += null === eJ.amount ? 1 : Math.max(eJ.amount, 0));
        return cJ
      }
    }

    function Jq(JJ, ZJ, cJ, eJ) {
      JJ.getClientOption(ZJ, "canCraft") && "inventory" !== qs.d.get("openInGameMenuName") && (Tp.open(cJ, eJ.get(), op(JJ)), Gs.j.ph("toggleMenu", `inventory|${cJ}`))
    }
    let Zq = null,
      cq = !1;

    function eq(JJ) {
      const ZJ = (0, jn.e)();
      JJ === Zq && ZJ === cq || (Zq = JJ, cq = ZJ, (0, ks.t)(function(JJ, ZJ) {
        const cJ = new Map;
        for (let eJ = JJ + 1; eJ <= sJ.length; eJ++) {
          const sJ = Kn(eJ, JJ, ZJ);
          if (sJ)
            for (const ZJ of pJ(eJ).unlocks) cJ.set(ZJ, {
              ...sJ,
              stepsAway: eJ - JJ
            })
        }
        return cJ
      }(JJ, ZJ)))
    }

    function sq() {
      return (0, ks.v)(On(Object.keys(aJ), kn)), () => {
        (0, ks.v)([])
      }
    }

    function nq(JJ, ZJ, cJ) {
      var eJ, sJ;
      const nJ = JJ.getTargetedBlock();
      if (!nJ || ! function(JJ, ZJ, cJ) {
          if ("Chest" !== ZJ) return !1;
          const eJ = JJ.split("|")[0];
          if (!Fc(eJ) || 0 === kZ[eJ].outputSlots.length) return !1;
          const sJ = wg(JJ);
          return cJ[0] === sJ[0] && cJ[1] === sJ[1] && cJ[2] === sJ[2]
        }(cJ, null === (eJ = JJ.EcJ(ZJ)) || void 0 === eJ ? void 0 : eJ.name, nJ.normal)) return !1;
      const [WJ, PJ, xJ] = nJ.kg, FJ = JJ.getBlockId(WJ, PJ, xJ);
      return 0 === FJ || !0 === (null === (sJ = QJ.k[FJ]) || void 0 === sJ ? void 0 : sJ.canBePlacedOver)
    }
    var Wq = cJ(37888);
    const Pq = new Set(tc.b);
    class xq {
      constructor(JJ) {
        this.toasts = JJ, this.lastAt = -1 / 0
      }
      onAltAction(JJ, ZJ, cJ) {
        const eJ = JJ.getTargetedBlock();
        if (!eJ || function(JJ) {
            const ZJ = JJ.split("|")[0];
            return Fc(ZJ) || null !== Ae(ZJ) || EJ(ZJ) || tc.b.includes(ZJ)
          }(cJ) && !Pq.has(cJ.split("|")[0])) return;
        const sJ = JJ.EcJ(ZJ);
        if (!sJ || !Pq.has(sJ.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const nJ = sJ.typeObj.id,
          [WJ, PJ, xJ] = eJ.kg,
          FJ = JJ.getBlockId(WJ, PJ, xJ),
          iJ = QJ.k[FJ];
        (0 === FJ || null !== iJ && void 0 !== iJ && iJ.BR || null !== iJ && void 0 !== iJ && iJ.canBePlacedOver) && JJ.isSolidToPlayerBlockId(nJ) && JJ.canModifyBlockAt(WJ, PJ, xJ) && JJ.mZJ(WJ, PJ, xJ, nJ) && !JJ.mZJ(WJ, PJ, xJ, nJ, ZJ) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, kJ.ne)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, kJ.L.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Fq {
      constructor(JJ) {
        this.show = JJ, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(JJ, ZJ, cJ) {
        var eJ;
        if (!ZJ) return this.started = null, void this.gatedThisHold.clear();
        if (!JJ) return void(this.started = null);
        const sJ = `${JJ.x},${JJ.y},${JJ.z},${JJ.xx}`;
        if (sJ === this.started) return;
        this.started = sJ;
        const nJ = de(JJ.y) ? ep(JJ.block, JJ.xx, JJ.level) : null;
        if (null === nJ || this.gatedThisHold.has(sJ)) return;
        this.gatedThisHold.add(sJ);
        const WJ = JJ.block.split("|")[0];
        cJ - (null !== (eJ = this.hintedAt.get(WJ)) && void 0 !== eJ ? eJ : -1 / 0) < 5e3 || (this.hintedAt.set(WJ, cJ), this.show({
          baf2ToastText: sp(nJ, JJ.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var iq = cJ(31);

    function hq(JJ, ZJ) {
      const cJ = [...JJ.baf2CoreBankPaused];
      for (const [sJ] of JJ.baf2CoreBanked) cJ.push(sJ);
      for (const WJ of sJ) {
        for (const {
            item: JJ
          }
          of WJ.cost) cJ.push(JJ);
        for (const JJ of WJ.newDeposits) cJ.push(JJ.block);
        for (const JJ of WJ.unlocks) cJ.push(JJ, zJ(JJ));
        WJ.reward && cJ.push(WJ.reward);
        for (const {
            item: JJ
          }
          of null !== (eJ = null === (nJ = WJ.charge) || void 0 === nJ ? void 0 : nJ.items) && void 0 !== eJ ? eJ : []) {
          var eJ, nJ;
          cJ.push(JJ)
        }
      }
      return {
        message: JJ,
        itemNames: ZJ([...new Set(cJ)])
      }
    }
    const Sq = "baf2MultiblockGuide";
    const Rq = new Map;
    const Cq = function(JJ, ZJ, cJ, sJ) {
      let {
        localPlayerId: nJ
      } = sJ;
      const WJ = new RP,
        PJ = new eR,
        FJ = new iR,
        iJ = new xR(FJ),
        hJ = (JJ, ZJ) => {
          ZJ ? iJ.observe(JJ) : iJ.unobserve(JJ)
        },
        SJ = new PR,
        RJ = new SR(hJ),
        CJ = JJ => RJ.covers(JJ),
        tJ = new VR;
      let gJ;
      const pJ = new MW((JJ => {
          gJ.sendCommand(JJ)
        })),
        qJ = () => {
          pJ.send("baf2questbook")
        },
        jJ = JJ => function(JJ, ZJ, cJ) {
          const eJ = {};
          for (const sJ of cJ) {
            let cJ = Rq.get(sJ);
            void 0 === cJ && (cJ = JJ.getItemStat(ZJ, sJ, "displayName"), Rq.set(sJ, cJ)), eJ[sJ] = cJ
          }
          return eJ
        }(gJ, nJ, JJ),
        IJ = new us(qJ),
        wJ = new yR((() => qs.d.get("loadingOverlayVisible"))),
        LJ = new bi(pJ, IJ, wJ),
        AJ = new fR,
        bJ = new xq(wJ),
        HJ = new Fq((JJ => {
          wJ.show(JJ, JJ.baf2ToastMs)
        })),
        aJ = new sC(hJ),
        vJ = new Qg(aJ),
        zJ = new wW,
        VJ = new Jp,
        GJ = new oW,
        MJ = new hC({
          read: () => !1 !== iq.k.getItem(Sq),
          write: JJ => {
            iq.k.setItem(Sq, JJ)
          }
        }),
        YJ = new uC(MJ),
        uJ = new lC(MJ),
        OJ = new Ft(MJ, (JJ => function(JJ, ZJ) {
          const cJ = XP(ZJ.w, ZJ.h, ZJ.d),
            eJ = new Uint8Array(cJ);
          for (let sJ = 0; sJ < cJ; sJ++) {
            const cJ = GC(JJ, Tc(ZJ, ce(ZJ, sJ)));
            eJ[sJ] = null === cJ ? 0 : BP(cJ)
          }
          return eJ
        }(gJ, JJ)), Jt(pJ)),
        KJ = new it(MJ, Jt(pJ)),
        lJ = new Pt,
        DJ = (JJ, ZJ) => {
          let [cJ, eJ, sJ] = JJ;
          lJ.answered(ZJ) || wJ.show({
            baf2ToastText: [(0, kJ.ne)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: cJ,
                h: eJ,
                d: sJ
              }
            }, kJ.L.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      OJ.onSizeNotTaken(DJ), KJ.onSizeNotTaken(DJ);
      const BJ = new Ct,
        rJ = new ft(MJ),
        fJ = new Ut,
        XJ = new xg(fJ),
        UJ = new jg,
        oJ = new Vg,
        JZ = new Ng(oJ),
        ZZ = new og(oJ),
        cZ = oJ.lookSource(),
        eZ = new Cp({
          handles: JJ => cZ.handles(JJ) || JJ === dJ,
          line: (JJ, ZJ) => JJ === dJ ? function(JJ, ZJ, cJ) {
            var eJ;
            const sJ = yJ(null === (eJ = ZJ.at(cJ)) || void 0 === eJ ? void 0 : eJ.item);
            return null === sJ ? {
              key: `${hp}lookFarmEmpty`
            } : {
              key: JJ.blockIdToBlockName(JJ.getBlockId(cJ[0], cJ[1], cJ[2])).endsWith("|Running") ? `${hp}lookFarmRunning` : `${hp}lookFarmWaiting`,
              keys: {
                mob: NJ(sJ)
              }
            }
          }(gJ, aJ, ZJ) : cZ.line(JJ, ZJ),
          version: () => cZ.version() + aJ.version()
        }, (JJ => yC(MJ.all(), JJ, (JJ => GC(gJ, JJ)))), (() => IJ.get().tier)),
        sZ = new Gt,
        nZ = new ap,
        WZ = new kp,
        PZ = kp.blade(),
        xZ = new yp,
        FZ = new TR,
        iZ = new fp,
        SZ = new Op,
        RZ = new Yp;
      let CZ = -1 / 0,
        tZ = 0,
        gZ = -1 / 0,
        pZ = -1 / 0;
      const qZ = () => {
          pJ.send("baf2islandsclose"), pZ = Date.now()
        },
        jZ = [];

      function IZ(JJ) {
        var ZJ, cJ, eJ, sJ, nJ, WJ, xJ;
        "core" === (null === (ZJ = PJ.get()) || void 0 === ZJ ? void 0 : ZJ.kind) && "core" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && pJ.send("baf2coreclose"), "power" === (null === (cJ = PJ.get()) || void 0 === cJ ? void 0 : cJ.kind) && "power" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && pJ.send("baf2powerclose"), "water" === (null === (eJ = PJ.get()) || void 0 === eJ ? void 0 : eJ.kind) && "water" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && pJ.send(TJ.r), "terminal" === (null === (sJ = PJ.get()) || void 0 === sJ ? void 0 : sJ.kind) && "terminal" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && pJ.send("baf2terminalclose"), "islands" === (null === (nJ = PJ.get()) || void 0 === nJ ? void 0 : nJ.kind) && "islands" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && qZ();
        const FJ = oJ.getStatus();
        "collider" === (null === (WJ = PJ.get()) || void 0 === WJ ? void 0 : WJ.kind) && "collider" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && FJ && pJ.send(Gx(FJ, "close"));
        const iJ = JJ => "reactor" === JJ || "battery" === JJ;
        if (iJ(null === (xJ = PJ.get()) || void 0 === xJ ? void 0 : xJ.kind) && !iJ(null === JJ || void 0 === JJ ? void 0 : JJ.kind)) {
          var hJ, SJ, RJ;
          const JJ = "reactor" === (null === (hJ = PJ.get()) || void 0 === hJ ? void 0 : hJ.kind) ? null === (SJ = OJ.get()) || void 0 === SJ ? void 0 : SJ.status.baf2RxAt : null === (RJ = KJ.get()) || void 0 === RJ ? void 0 : RJ.status.baf2BatAt;
          JJ && pJ.send(hZ(JJ, "close"))
        }
        "quests" === (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && qJ(), PJ.set(JJ), null === JJ && AJ.release()
      }

      function wZ() {
        (0, ps.n)(), IZ(null)
      }
      let LZ = new Set,
        AZ = !1;
      const bZ = {
        onCreate: JJ => {
          gJ = JJ, gJ.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const ZJ of aZ) {
            const JJ = kZ[ZJ].inputSlots ? vP(WJ) : EP(ZJ, WJ, zJ, pJ);
            jZ.push((0, ts.f)(ZJ, JJ))
          }
          jZ.push((0, ps.P)((0, eJ.createElement)(eJ.Fragment, null, (0, eJ.createElement)(tR, {
            controller: RJ
          }), (0, eJ.createElement)(PC, {
            store: aJ
          }), (0, eJ.createElement)(gp, {
            store: eZ
          }), (0, eJ.createElement)(lR, {
            store: IJ
          }), (0, eJ.createElement)(rR, {
            store: wJ
          }), (0, eJ.createElement)(XR, {
            store: AJ
          }), (0, eJ.createElement)(JC, {
            store: FZ
          }), (0, eJ.createElement)(Rt, {
            store: BJ
          }), (0, eJ.createElement)(Tt, {
            store: fJ
          })), {
            content: (0, eJ.createElement)(sR, {
              commands: pJ,
              store: PJ,
              power: zJ,
              water: GJ,
              reactor: OJ,
              battery: KJ,
              collider: oJ,
              terminal: VJ,
              quests: IJ,
              tutorial: LJ,
              close: ps.r,
              leave: () => {
                AJ.dropHeld(), (0, ps.n)()
              },
              askIslands: () => {
                pZ = -1 / 0, CZ = Date.now(), tZ = pJ.send(mJ)
              },
              openSocial: () => {
                (0, ps.n)(), qs.d.set({
                  openEverythingMenuName: hc.o.SOCIAL
                })
              },
              showCore: JJ => {
                IZ({
                  kind: "core",
                  core: JJ
                }), pJ.send("baf2corereopen")
              }
            }),
            onClose: () => {
              IZ(null)
            }
          })), jZ.push((0, gs.v)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              IZ({
                kind: "quests"
              }), (0, ps.C)()
            }
          })), jZ.push(function(JJ, ZJ) {
            let cJ = null,
              eJ = () => {};
            const sJ = ZJ => {
              var sJ;
              let {
                tutorial: nJ,
                tutorialKnown: WJ
              } = ZJ;
              (null === (sJ = cJ) || void 0 === sJ ? void 0 : sJ.tutorial) === nJ && cJ.tutorialKnown === WJ || (cJ = {
                tutorial: nJ,
                tutorialKnown: WJ
              }, eJ = (0, gs.v)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Li[nJ],
                icon: {
                  kind: "icon",
                  name: wi[nJ]
                },
                iconOnly: !0,
                disabled: !WJ,
                className: "Baf2TutorialButton",
                onClick: () => {
                  JJ.next()
                }
              }))
            };
            sJ(ZJ.get());
            const nJ = Gs.j.subscribe(ds, sJ);
            return () => {
              Gs.j.unsubscribe(nJ), eJ()
            }
          }(LJ, IJ)), AZ = !1, jZ.push((0, jn.g)((() => {
            null !== Zq && eq(Zq)
          }))), jZ.push(sq()), jZ.push(function() {
            const JJ = Gs.j.subscribe(ds, Ts),
              ZJ = () => {
                if (Us) {
                  const JJ = Us;
                  Us = null, (0, ks.u)(JJ)
                }
              },
              cJ = Gs.j.subscribe("toggleMenu", (JJ => {
                "inventory" === (null === JJ || void 0 === JJ ? void 0 : JJ.split("|")[0]) && ZJ()
              })),
              eJ = Gs.j.subscribe("appManagerUpdated|openInGameMenuName", (JJ => {
                "inventory" === JJ && ZJ()
              }));
            return () => {
              Gs.j.unsubscribe(JJ), Gs.j.unsubscribe(cJ), Gs.j.unsubscribe(eJ)
            }
          }()), jZ.push(function(JJ) {
            const ZJ = op(JJ),
              cJ = Gs.j.subscribe(ds, (JJ => {
                Tp.follow(JJ, ZJ)
              }));
            return () => {
              Gs.j.unsubscribe(cJ), Tp.clear()
            }
          }(gJ)), jZ.push(function() {
            const JJ = document.documentElement,
              ZJ = (0, kR.e)(".InvenBodyRight", [], (() => {
                const ZJ = document.querySelector(".InvenBodyRight");
                ZJ && JJ.style.setProperty("--baf2-backpack-width", `${ZJ.offsetWidth}px`)
              }));
            return () => {
              ZJ(), JJ.style.removeProperty("--baf2-backpack-width")
            }
          }()), jZ.push(function() {
            const JJ = document.documentElement;
            return JJ.classList.add(Xp), () => {
              JJ.classList.remove(Xp)
            }
          }()), jZ.push((() => {
            iJ.dispose(), FJ.dispose()
          })), tJ.start(gJ), jZ.push((() => {
            tJ.dispose(), xZ.dispose(), vJ.dispose()
          }))
        },
        onClose: () => {
          (0, ks.u)([]), Us = null, Xs = new Set, Zq = null, (0, ks.t)(new Map), Rq.clear();
          for (const JJ of jZ) JJ();
          IJ.dispose(), eZ.dispose(), wJ.dispose(), AJ.dispose(), sZ.dispose(), nZ.dispose(gJ), YJ.dispose(gJ), uJ.dispose(gJ), rJ.dispose(gJ), XJ.dispose(gJ), fJ.dispose(), UJ.dispose(), MJ.dispose(), OJ.dispose(), KJ.dispose(), BJ.dispose(), WZ.dispose(), PZ.dispose(), FZ.dispose(), JZ.dispose(gJ), ZZ.dispose(gJ), oJ.dispose(), iZ.dispose(), pJ.clear()
        },
        onAfterRender: (JJ, ZJ) => {
          var cJ, eJ, sJ;
          try {
            tJ.onAfterRender(ZJ)
          } catch (FJ) {
            console.error("Error drawing BAF2 belt items", FJ)
          }
          try {
            xZ.onAfterRender(gJ, nJ)
          } catch (FJ) {
            console.error("Error drawing BAF2 jet flames", FJ)
          }
          AZ || (AZ = !0, pJ.send("baf2clientready"));
          const WJ = gJ.getPositionView(nJ);
          RJ.onAfterRender(ZJ, WJ, SJ), aJ.onAfterRender(ZJ, WJ, SJ, CJ), iJ.run(SJ), sZ.onAfterRender(gJ, WJ), nZ.onAfterRender(gJ, WJ), vJ.onAfterRender(gJ, WJ), YJ.onAfterRender(gJ, WJ), uJ.onAfterRender(gJ, nJ, WJ), rJ.onAfterRender(gJ, nJ, WJ), XJ.onAfterRender(gJ, nJ), UJ.onAfterRender(gJ, WJ), IJ.onPlayerY(WJ[1]), JZ.onAfterRender(gJ), ZZ.onAfterRender(gJ, nJ, WJ);
          const xJ = gJ.getTargetedBlock();
          eZ.onAfterRender(gJ, nJ, null !== (cJ = null === xJ || void 0 === xJ ? void 0 : xJ.J9) && void 0 !== cJ ? cJ : 0, null !== (eJ = null === xJ || void 0 === xJ ? void 0 : xJ.position) && void 0 !== eJ ? eJ : null), iZ.onAfterRender(gJ, ZJ), HJ.onMining(function(JJ, ZJ) {
            var cJ, eJ;
            const sJ = JJ.getMiningBlock();
            if (!sJ) return null;
            const nJ = (0, QJ.g)(JJ.getBlockId(sJ[0], sJ[1], sJ[2])),
              WJ = null !== (cJ = null === (eJ = JJ.EcJ(ZJ)) || void 0 === eJ ? void 0 : eJ.name) && void 0 !== cJ ? cJ : null,
              PJ = JJ.getItemStat(ZJ, nJ.split("|")[0], "harvestLevel");
            return {
              block: nJ,
              x: sJ[0],
              y: sJ[1],
              z: sJ[2],
              xx: WJ,
              level: PJ
            }
          }(gJ, nJ), gJ.isMining(), performance.now()), "dropMap" === (null === (sJ = PJ.get()) || void 0 === sJ ? void 0 : sJ.kind) && de(WJ[1]) && wZ()
        },
        onPlayerChangeBlock: (JJ, ZJ, cJ, eJ, sJ, WJ) => {
          JJ === nJ && function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
            const PJ = Mp(nJ, WJ, JJ.isPlayerCrouching(ZJ));
            if (null === PJ) return;
            if (JJ.vG(cJ, eJ, sJ, PJ), !JJ.getClientOption(ZJ, "canPickUpItems")) return;
            const xJ = Wc[PJ.split("|")[0]];
            var FJ, iJ, hJ;
            void 0 !== xJ && (FJ = JJ.getInventoryItems(), iJ = xJ, hJ = SC.h.maxItemStackSize, JJ.getInventoryFreeSlotCount(ZJ) > 0 || FJ.some((JJ => null !== JJ && JJ.name === iJ && null !== JJ.amount && JJ.amount < hJ))) && JJ.playSound(ZJ, (0, Wq.c)("pickUp"), .5, 1)
          }(gJ, JJ, ZJ, cJ, eJ, sJ, WJ)
        },
        onPlayerAltAction: (JJ, ZJ, cJ, eJ, sJ) => {
          var WJ, PJ;
          if (!gJ.getClientOption(nJ, "canPickUpItems")) return;
          const xJ = null !== (WJ = null === (PJ = gJ.EcJ(nJ)) || void 0 === PJ ? void 0 : PJ.name) && void 0 !== WJ ? WJ : null,
            FJ = function(JJ, ZJ) {
              const cJ = JJ.split("|")[0];
              return EJ(cJ) && ZJ !== Ws && "Sky Pack" !== ZJ ? cJ : null
            }(sJ, xJ);
          if (null !== FJ) return void(SZ.tap(FJ, performance.now()) && Jq(gJ, nJ, FJ, IJ));
          if (!Oe(xJ)) return;
          const iJ = RZ.isNewPress(performance.now()),
            hJ = function(JJ, ZJ, cJ) {
              return !Oe(ZJ) || cJ ? null : fe(JJ)
            }(sJ, xJ, gJ.isPlayerCrouching(nJ));
          null !== hJ && iJ && gJ.vG(ZJ, cJ, eJ, hJ)
        },
        onPlayerAttemptAltAction: (JJ, ZJ, cJ, eJ, sJ) => {
          if (function(JJ, ZJ, cJ, eJ, sJ) {
              "Workbench" === eJ.split("|")[0] && JJ.getClientOption(cJ, "canCraft") && (Tp.open("Workbench", sJ.get(), op(JJ)), ZJ.send("baf2station Workbench"))
            }(gJ, pJ, nJ, sJ, IJ), nq(gJ, nJ, sJ)) return "preventAction";
          bJ.onAltAction(gJ, nJ, sJ)
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          if ("baf2MachineStatus" === JJ) {
            var cJ, eJ, sJ, FJ, iJ, hJ, SJ, CJ, qJ, LJ, bJ, EJ, HJ, vJ, QJ, kJ;
            const JJ = ZJ,
              nJ = JJ.baf2MachineTaught;
            WJ.set(JJ.baf2MachinePos, {
              status: JJ.baf2MachineStatus,
              power: null !== (cJ = JJ.baf2MachinePower) && void 0 !== cJ ? cJ : null,
              opLeftMs: null !== (eJ = JJ.baf2MachineOpLeftMs) && void 0 !== eJ ? eJ : null,
              dug: JJ.baf2MachineYield ? {
                item: JJ.baf2MachineYield,
                name: jJ([JJ.baf2MachineYield])[JJ.baf2MachineYield]
              } : null,
              powerCap: null !== (sJ = JJ.baf2MachinePowerCap) && void 0 !== sJ ? sJ : null,
              powerRates: null !== (FJ = JJ.baf2MachinePowerRates) && void 0 !== FJ ? FJ : null,
              coupled: !0 === JJ.baf2MachineCoupled,
              couplerLevel: null !== (iJ = JJ.baf2MachineCoupler) && void 0 !== iJ ? iJ : 1,
              taught: nJ,
              taughtName: nJ ? jJ([nJ])[nJ] : null,
              tier: null !== (hJ = JJ.baf2MachineTier) && void 0 !== hJ ? hJ : null,
              input: null !== (SJ = JJ.baf2MachineInput) && void 0 !== SJ ? SJ : null,
              inertCoupler: null !== (CJ = JJ.baf2MachineInertCoupler) && void 0 !== CJ ? CJ : null,
              inputShort: null !== (qJ = JJ.baf2MachineInputShort) && void 0 !== qJ ? qJ : null,
              field: null !== (LJ = JJ.baf2MachineField) && void 0 !== LJ ? LJ : null,
              noSeeds: !0 === JJ.baf2MachineNoSeeds,
              fuelFed: !0 === JJ.baf2MachineFuelFed,
              fuelFeeds: !0 === JJ.baf2MachineFuelFeeds,
              coreFull: !0 === JJ.baf2MachineCoreFull,
              waterUnpowered: !0 === JJ.baf2MachineWaterUnpowered,
              powerShort: !0 === JJ.baf2MachinePowerShort,
              powerWait: !0 === JJ.baf2MachinePowerWait,
              reactorPowered: !0 === JJ.baf2MachineReactorPowered,
              fuelLeftMs: null !== (bJ = JJ.baf2MachineFuelLeftMs) && void 0 !== bJ ? bJ : null,
              burning: null !== (EJ = JJ.baf2MachineBurning) && void 0 !== EJ ? EJ : null,
              fuelKeep: null !== (HJ = JJ.baf2MachineFuelKeep) && void 0 !== HJ ? HJ : null,
              water: null !== (vJ = JJ.baf2MachineWater) && void 0 !== vJ ? vJ : null,
              farm: null !== (QJ = JJ.baf2MachineFarm) && void 0 !== QJ ? QJ : null,
              cryo: null !== (kJ = JJ.baf2MachineCryo) && void 0 !== kJ ? kJ : null
            })
          } else if ("baf2StationOpen" === JJ) {
            const JJ = ZJ.baf2Station;
            SZ.consumeServerOpen(JJ, performance.now()) || Jq(gJ, nJ, JJ, IJ)
          } else if ("baf2Power" === JJ) {
            const JJ = ZJ;
            zJ.set(JJ), JJ.baf2PowerOpen && (IZ({
              kind: "power"
            }), (0, ps.C)())
          } else if (JJ === TJ.x) {
            const JJ = ZJ;
            GJ.set(JJ), JJ.baf2WaterOpen && (IZ({
              kind: "water"
            }), (0, ps.C)())
          } else if ("baf2RxPlans" === JJ) {
            var dJ, YJ, uJ;
            const JJ = ZJ;
            MJ.mI(JJ);
            const cJ = new Set(JJ.baf2RxPlanList.map((JJ => {
              let [ZJ, cJ, eJ] = JJ;
              return `${ZJ},${cJ},${eJ}`
            })));
            BJ.retain(cJ);
            const eJ = null === (dJ = PJ.get()) || void 0 === dJ ? void 0 : dJ.kind,
              sJ = "reactor" === eJ ? null === (YJ = OJ.get()) || void 0 === YJ ? void 0 : YJ.status.baf2RxAt : "battery" === eJ ? null === (uJ = KJ.get()) || void 0 === uJ ? void 0 : uJ.status.baf2BatAt : void 0;
            sJ && LZ.has(sJ.join(",")) && !cJ.has(sJ.join(",")) && wZ(), LZ = cJ
          } else if ("baf2RxStatus" === JJ) {
            const JJ = ZJ;
            OJ.set(JJ), JJ.baf2RxOpen && (IZ({
              kind: "reactor"
            }), (0, ps.C)())
          } else if ("baf2BatStatus" === JJ) {
            const JJ = ZJ;
            KJ.set(JJ), JJ.baf2BatOpen && (IZ({
              kind: "battery"
            }), (0, ps.C)())
          } else if ("baf2RxAlarm" === JJ) BJ.mI(ZJ);
          else if ("baf2Bomb" === JJ) fJ.mI(ZJ, gJ.getPositionView(nJ));
          else if ("baf2Fallout" === JJ) UJ.mI(ZJ);
          else if ("baf2ColBeams" === JJ) oJ.onBeams(ZJ);
          else if ("baf2ColStatus" === JJ) {
            const JJ = ZJ;
            var NJ, yJ;
            if (oJ.onStatus(JJ), JJ.baf2ColOpen) oJ.onOpen(null !== (NJ = null === (yJ = gJ.EcJ(nJ)) || void 0 === yJ ? void 0 : yJ.name) && void 0 !== NJ ? NJ : null), IZ({
              kind: "collider"
            }), (0, ps.C)()
          } else if ("baf2Terminal" === JJ) {
            const JJ = ZJ;
            var DJ;
            if (VJ.apply(JJ)) JJ.baf2TermReset && (IZ({
              kind: "terminal"
            }), (0, ps.C)());
            else "terminal" === (null === (DJ = PJ.get()) || void 0 === DJ ? void 0 : DJ.kind) && (PJ.set(null), (0, ps.n)())
          } else if ("baf2Core" === JJ) {
            var rJ;
            const JJ = ZJ;
            if (xJ(!0 === JJ.baf2CoreNuclear), function(JJ, ZJ) {
                return "core" === (null === JJ || void 0 === JJ ? void 0 : JJ.kind) && ZJ.baf2CoreTier > JJ.core.message.baf2CoreTier
              }(PJ.get(), JJ)) return void(0, ps.n)();
            if (JJ.baf2CoreRefresh && "core" !== (null === (rJ = PJ.get()) || void 0 === rJ ? void 0 : rJ.kind)) return;
            IZ({
              kind: "core",
              core: hq(JJ, jJ)
            }), JJ.baf2CoreRefresh || (0, ps.C)()
          } else if ("baf2WrenchUndo" === JJ) {
            const {
              baf2WrenchPos: JJ,
              baf2WrenchBlock: cJ
            } = ZJ;
            gJ.vG(JJ[0], JJ[1], JJ[2], cJ)
          } else if ("baf2Toast" === JJ) {
            const JJ = ZJ;
            lJ.heard(performance.now(), JJ.baf2ToastMs), wJ.show(JJ)
          } else if ("baf2Area" === JJ) AJ.arrive(ZJ, null !== PJ.get());
          else if ("baf2Quest" === JJ) {
            const JJ = ZJ;
            xJ(!0 === JJ.baf2QuestNuclear), IJ.set(JJ, function(JJ, ZJ) {
              var cJ, eJ, sJ, nJ, WJ;
              const PJ = [];
              for (const [, , iJ, , , , , , hJ, SJ] of JJ.baf2QuestSteps) null !== iJ && PJ.push(iJ), PJ.push(...null !== hJ && void 0 !== hJ ? hJ : [], ...null !== SJ && void 0 !== SJ ? SJ : []);
              JJ.baf2QuestReward && PJ.push(JJ.baf2QuestReward);
              const xJ = null === (cJ = JJ.baf2QuestSide) || void 0 === cJ ? void 0 : cJ[2][2];
              xJ && PJ.push(xJ), PJ.push(...null !== (eJ = null === (sJ = JJ.baf2QuestSide) || void 0 === sJ ? void 0 : sJ[2][8]) && void 0 !== eJ ? eJ : [], ...null !== (nJ = null === (WJ = JJ.baf2QuestSide) || void 0 === WJ ? void 0 : WJ[2][9]) && void 0 !== nJ ? nJ : []);
              for (const [iJ] of null !== (FJ = JJ.baf2QuestAlso) && void 0 !== FJ ? FJ : []) {
                var FJ;
                PJ.push(iJ)
              }
              return ZJ(PJ)
            }(JJ, jJ)), eq(JJ.baf2QuestTier)
          } else if ("baf2Route" === JJ) ! function(JJ, ZJ) {
            let {
              baf2RouteCells: cJ,
              baf2RouteInto: eJ
            } = ZJ;
            0 !== cJ.length && eJ ? JJ.setRouteChevrons({
              cells: cJ.map(((JJ, ZJ) => {
                const [sJ, , nJ] = function(JJ, ZJ, cJ) {
                  const eJ = cJ + 1 < JJ.length ? JJ[cJ + 1] : ZJ;
                  return [eJ[0] - JJ[cJ][0], 0, eJ[2] - JJ[cJ][2]]
                }(cJ, eJ, ZJ);
                return {
                  pos: JJ,
                  way: [sJ, nJ]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : JJ.setRouteChevrons(null)
          }(gJ, ZJ);
          else if ("baf2QuestBook" === JJ) IJ.setBook(ZJ);
          else if ("baf2Stalls" === JJ) RJ.set(ZJ.baf2StallCells);
          else if (JJ === tc.i) tJ.onMoves(ZJ);
          else if (JJ === tc.g) tJ.onLines(ZJ);
          else if ("baf2Labels" === JJ) aJ.mI(ZJ);
          else if ("baf2DropMap" === JJ) IZ({
            kind: "dropMap",
            dropMap: ZJ
          }), (0, ps.C)();
          else if ("baf2Islands" === JJ) {
            var XJ, JZ;
            const JJ = ZJ;
            if (pJ.syncIslandEdits(JJ.baf2IslandsAnswered), !JJ.baf2IslandsOpen && "islands" !== (null === (XJ = PJ.get()) || void 0 === XJ ? void 0 : XJ.kind)) return;
            if (JJ.baf2IslandsOpen) {
              var ZZ, cZ;
              const ZJ = qs.d.get("openEverythingMenuName"),
                cJ = pJ.sent() >= tZ,
                eJ = "other" !== (RZ = {
                  askedAtMs: CZ,
                  askSent: cJ,
                  reaskedAtMs: gZ,
                  nowMs: Date.now(),
                  panel: null !== (ZZ = null === (cZ = PJ.get()) || void 0 === cZ ? void 0 : cZ.kind) && void 0 !== ZZ ? ZZ : null,
                  inGameMenu: qs.d.get("openInGameMenuName"),
                  everythingMenu: null === ZJ ? null : ZJ === hc.o.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== JJ.baf2IslandsFocusInvite
                }).everythingMenu && (!!RZ.focusInvite || "islands" === RZ.panel && "clientGame" === RZ.inGameMenu || !(RZ.nowMs - RZ.reaskedAtMs < vF) && (RZ.askSent && RZ.nowMs - RZ.askedAtMs < vF ? "core" === RZ.panel && "clientGame" === RZ.inGameMenu && null === RZ.everythingMenu : "shop" === RZ.everythingMenu || null === RZ.inGameMenu));
              if (cJ && (CZ = -1 / 0), gZ = -1 / 0, !eJ) return void qZ()
            }
            const cJ = (sZ = JJ.baf2IslandsOpen, nZ = "islands" === (null === (JZ = PJ.get()) || void 0 === JZ ? void 0 : JZ.kind), iZ = pZ, hZ = Date.now(), sZ && !nZ && hZ - iZ < vF);
            IZ({
              kind: "islands",
              islands: JJ,
              arrivedAtMs: Date.now(),
              backToCore: zF(PJ.get())
            }), cJ && (pZ = -1 / 0, gZ = Date.now(), pJ.send(mJ)), JJ.baf2IslandsOpen && ("clientGame" !== qs.d.get("openInGameMenuName") && (0, Is.f)(), (0, ps.C)())
          } else if ("baf2CoopTransfer" === JJ) {
            var eZ;
            const JJ = ZJ;
            JJ.baf2TransferOn ? (IZ({
              kind: "transfer",
              transfer: JJ,
              arrivedAtMs: Date.now()
            }), (0, ps.C)()) : "transfer" === (null === (eZ = PJ.get()) || void 0 === eZ ? void 0 : eZ.kind) && (0, ps.n)()
          } else "baf2IslandLeft" === JJ ? (AJ.dropHeld(), null !== PJ.get() && wZ(), "inventory" === qs.d.get("openInGameMenuName") && (0, Is.f)()) : "baf2Arc" === JJ ? WZ.mI(gJ, ZJ) : "baf2Blade" === JJ ? PZ.onBlade(gJ, ZJ) : "baf2JetFlame" === JJ ? xZ.mI(gJ, ZJ) : "baf2GearPower" === JJ && FZ.mI(ZJ);
          var sZ, nZ, iZ, hZ, RZ
        }
      };
      return bZ
    }
  },
  39983: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      h: () => PJ
    });
    var eJ = cJ(378),
      sJ = cJ(35483),
      nJ = cJ(4588);

    function WJ(JJ) {
      const ZJ = (0, nJ.d)(JJ);
      return (0, eJ.dc)(JJ, void 0 === ZJ ? void 0 : (0, sJ.displayNameOf)(ZJ))
    }

    function PJ(JJ, ZJ) {
      return JJ(WJ(ZJ))
    }
  },
  40017: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      const eJ = new Set,
        sJ = new ResizeObserver(cJ),
        nJ = () => {
          const ZJ = new Set(document.querySelectorAll(JJ));
          let nJ = !1;
          for (const JJ of eJ) ZJ.has(JJ) || (sJ.unobserve(JJ), eJ.delete(JJ), nJ = !0);
          for (const JJ of ZJ) eJ.has(JJ) || (sJ.observe(JJ), WJ.observe(JJ, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), eJ.add(JJ));
          nJ && cJ()
        },
        WJ = new MutationObserver((ZJ => {
          ZJ.some((JJ => "attributes" === JJ.type)) && cJ(), ZJ.some((ZJ => function(JJ, ZJ, cJ) {
            if ("childList" !== JJ.type) return !1;
            for (const eJ of JJ.addedNodes)
              if (eJ instanceof Element && (eJ.matches(ZJ) || eJ.querySelector(ZJ))) return !0;
            for (const eJ of JJ.removedNodes)
              if (eJ instanceof Element)
                for (const JJ of cJ)
                  if (eJ.contains(JJ)) return !0;
            return !1
          }(ZJ, JJ, eJ))) && nJ()
        }));
      WJ.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const PJ of ZJ) sJ.observe(PJ);
      return window.addEventListener("resize", cJ), nJ(), cJ(), () => {
        sJ.disconnect(), WJ.disconnect(), window.removeEventListener("resize", cJ)
      }
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  39999: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ
    });
    var eJ = cJ(39994);
    const sJ = 5,
      nJ = [0, 0, 0],
      WJ = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function PJ(JJ, ZJ, cJ, PJ, xJ, FJ) {
      let [iJ, hJ, SJ] = PJ;
      const RJ = (iJ + .5 - cJ[0]) ** 2 + (hJ - cJ[1]) ** 2 + (SJ + .5 - cJ[2]) ** 2;
      let CJ = null;
      RJ <= FJ ** 2 && (nJ[0] = iJ + .5, nJ[1] = hJ + xJ, nJ[2] = SJ + .5, CJ = ZJ.projectWorldPosToViewport(nJ));
      const tJ = null !== CJ && CJ.x > -sJ && CJ.x < 100 + sJ && CJ.y > -sJ && CJ.y < 100 + sJ;
      return (0, eJ.d)(JJ, !tJ), tJ ? (WJ.x = CJ.x, WJ.y = CJ.y, WJ.distSq = RJ, WJ) : null
    }
  },
  39988: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => PJ,
      g: () => WJ
    });
    var eJ = cJ(3606);
    const sJ = "(max-height: 420px), (max-width: 650px)";

    function nJ() {
      return (0, eJ.b)(sJ)
    }

    function WJ(JJ) {
      return (0, eJ.g)(sJ, JJ)
    }

    function PJ() {
      return (0, eJ.c)(sJ)
    }
  },
  39994: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      d: () => nJ
    });
    const eJ = new WeakMap;

    function sJ(JJ) {
      let ZJ = eJ.get(JJ);
      return ZJ || (ZJ = {
        hidden: JJ.hidden,
        x: NaN,
        y: NaN
      }, eJ.set(JJ, ZJ)), ZJ
    }

    function nJ(JJ, ZJ) {
      const cJ = sJ(JJ);
      cJ.hidden !== ZJ && (cJ.hidden = ZJ, JJ.hidden = ZJ)
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = sJ(JJ);
      eJ.x === ZJ && eJ.y === cJ || (eJ.x = ZJ, eJ.y = cJ, JJ.style.translate = `${ZJ}vw ${cJ}vh`)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);