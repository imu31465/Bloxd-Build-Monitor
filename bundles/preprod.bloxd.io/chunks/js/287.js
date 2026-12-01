export const id = 287;
export const ids = [287];
export const modules = {
  40829: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(40836);
    const oF = [0, 0, 0];
    class vF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF;
        this.pool = FF, this.origin = jF, this.count = 0, this.free = []
      }
      take() {
        var FF;
        const jF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
        return jF >= this.pool.Nq && this.pool.grow(Math.max(2 * this.pool.Nq, jF + 1)), this.hide(jF), jF
      }
      release(FF) {
        this.hide(FF), this.free.push(FF)
      }
      write(FF, jF, pF, oF) {
        const {
          records: vF
        } = this.pool, {
          origin: WF
        } = this, tF = FF * HF.c;
        vF[tF] = jF - WF[0], vF[tF + 1] = pF - WF[1], vF[tF + 2] = oF - WF[2], vF[tF + HF.f] = 0, this.pool.markDirty(FF)
      }
      hide(FF) {
        this.pool.records[FF * HF.c + HF.f] = 1, this.pool.markDirty(FF)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class WF {
      constructor(FF, jF, pF) {
        this.api = FF, this.model = jF, this.initialCapacity = pF, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(FF) {
        let jF = this.kinds.get(FF);
        if (void 0 === jF) {
          const pF = this.api.createInstancePool({
            ...this.model,
            item: FF
          }, this.initialCapacity);
          null === pF || void 0 === pF || pF.setOrigin(this.origin[0], this.origin[1], this.origin[2]), jF = pF && new vF(pF, this.origin), this.kinds.set(FF, jF)
        }
        return jF
      }
      follow(FF) {
        const {
          origin: jF
        } = this;
        if (Math.abs(FF[0] - jF[0]) <= 512 && Math.abs(FF[1] - jF[1]) <= 512 && Math.abs(FF[2] - jF[2]) <= 512) return !1;
        jF[0] = Math.floor(FF[0]), jF[1] = Math.floor(FF[1]), jF[2] = Math.floor(FF[2]);
        for (const pF of this.kinds.values()) null === pF || void 0 === pF || pF.pool.setOrigin(jF[0], jF[1], jF[2]);
        return !0
      }
      commit() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.commit()
      }
      dispose() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.dispose();
        this.kinds.clear()
      }
    }
  },
  40853: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      e: () => tF,
      f: () => KF
    });
    const HF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      oF = [0, 1, 2, 0, 2, 3],
      vF = [4, 5];

    function WF(FF, jF, pF, HF, oF) {
      for (let WF = 0; WF < 6; WF++) vF.includes(WF) === oF && zF(FF, jF, pF, HF, WF)
    }

    function tF(FF, jF, pF, HF) {
      for (let oF = 0; oF < 6; oF++) zF(FF, jF, pF, HF, oF)
    }

    function KF(FF, jF, pF, vF, WF) {
      for (let tF = 0; tF < 6; tF++)
        for (const KF of [0, 1]) {
          const [zF, CF, qF] = [KF + 2, KF + 1, (KF + 3) % 4], gF = FF.length / 3;
          for (const [jF, oF] of [
              [KF, CF],
              [zF, CF],
              [zF, qF],
              [KF, qF]
            ])
            for (let KF = 0; KF < 3; KF++) {
              const zF = HF[3 * (4 * tF + jF) + KF],
                CF = HF[3 * (4 * tF + oF) + KF];
              FF.push((zF + (CF - zF) * WF) * vF / 2 + pF[KF])
            }
          for (const FF of oF) jF.push(gF + FF)
        }
    }

    function zF(FF, jF, pF, vF, WF) {
      let [tF, KF, zF] = pF, [CF, qF, gF] = vF;
      const iF = FF.length / 3;
      for (let oF = 4 * WF; oF < 4 * WF + 4; oF++) FF.push(HF[3 * oF] * CF / 2 + tF, HF[3 * oF + 1] * qF / 2 + KF, HF[3 * oF + 2] * gF / 2 + zF);
      for (const HF of oF) jF.push(iF + HF)
    }
  },
  40806: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => sJ
    });
    var HF = pF(51);
    const oF = [{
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
      vF = 10;
    let WF = !0;

    function tF() {
      return WF
    }

    function KF(FF) {
      WF = FF
    }
    const zF = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function CF() {
      return WF ? oF.length : vF
    }

    function qF(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = oF[FF - 1]) || void 0 === pF ? void 0 : pF.reactorTier) && void 0 !== jF ? jF : 0
    }

    function gF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qF(FF) > 0;
      return pF && !WF ? "hidden" : FF <= jF ? "open" : pF ? jF < 5 ? "hidden" : jF < vF ? "teaser" : "locked" : "locked"
    }

    function iF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: HF,
        n: oF
      } = ZF(FF);
      return {
        key: jF[HF],
        params: {
          [HF]: pF ? String(oF) : oF
        }
      }
    }
    const lF = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function sF(FF, jF) {
      return qF(FF) > 0 && jF < vF
    }

    function ZF(FF) {
      const jF = qF(FF);
      if (jF > 0) return {
        kind: "atomic",
        n: jF,
        short: `A${jF}`
      };
      const pF = function(FF) {
        return FF >= 6 && FF <= 10 ? FF - 6 + 1 : 0
      }(FF);
      return pF > 0 ? {
        kind: "stage",
        n: pF,
        short: `S${pF}`
      } : {
        kind: "tier",
        n: FF,
        short: String(FF)
      }
    }

    function yF(FF) {
      return oF[Math.max(1, Math.min(FF, oF.length)) - 1]
    }

    function JF(FF, jF) {
      return FF < jF ? function(FF) {
        var jF;
        return null !== (jF = oF[FF]) && void 0 !== jF ? jF : null
      }(FF) : null
    }
    const RF = "baf2coresubmit",
      DF = "baf2corebankpause",
      hF = "baf2coredeposit",
      bF = "baf2corechargepause";

    function OF(FF) {
      var jF;
      return null !== (jF = FF.baf2CoreOpen) && void 0 !== jF ? jF : vF
    }
    const YF = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function XF(FF) {
      return YF.includes(FF)
    }
    const QF = (FF, jF) => jF.map((jF => [jF, [FF]])),
      mF = Object.fromEntries([...QF("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...QF("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...QF("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...QF("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...QF("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...QF("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...QF("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...QF("Parts Bench", ["Focus Lens"]), ...QF("Machine Bench", ["Laser", "Collider"]), ...QF("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...QF("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...QF("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...QF("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...QF("Tool Bench", ["Mob Cage"]), ...QF("Tool Bench", ["Pocket Terminal"]), ...QF("Tool Bench", ["Comet Beacon"]), ...QF("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function IF(FF) {
      var jF;
      return null !== (jF = mF[FF]) && void 0 !== jF ? jF : ["Workbench"]
    }

    function MF(FF) {
      return IF(FF)[0]
    }
    oF.slice(1).map(((FF, jF) => `Core Tier ${jF+2}`));
    var TF = pF(10797);
    const LF = ["on", "hud", "off"];

    function xF(FF) {
      return "on" === FF
    }
    var fF = pF(362);
    const aF = "Mob Farm",
      VF = {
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
      EF = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      dF = {
        1: 20,
        2: 60,
        3: 120
      },
      nF = "baf2farmvoid",
      BF = "Caged ",
      AF = " Spawner Block";

    function UF(FF) {
      return `lifeform:${(0,fF.De)(FF)}`
    }

    function eF(FF) {
      if (!FF) return null;
      if (FF.startsWith(BF)) {
        const jF = FF.slice(6);
        return EF.includes(jF) ? jF : null
      }
      if (FF.endsWith(AF)) {
        const jF = FF.slice(0, -14);
        return void 0 !== VF[jF] ? jF : null
      }
      return null
    }

    function GF(FF) {
      return !0 === FF.mobFarm
    }

    function SF(FF, jF) {
      return dF[VF[jF]] * FF.opMs / 1e3
    }
    const wF = new Map;
    const cF = "baf2islands",
      uF = "baf2islandnew";

    function rF(FF) {
      const jF = oF.findIndex((jF => jF.unlocks.includes(FF)));
      return jF < 0 ? 1 : jF + 1
    }

    function kF(FF) {
      return Math.floor(FF).toLocaleString("en-US")
    }
    var PF = pF(40744);
    const NF = "baf2terminaltake",
      Fj = "baf2terminalput",
      jj = ["one", "stack", "fill"];

    function pj(FF, jF, pF) {
      return `${NF} ${FF} ${jF} ${pF}`
    }

    function Hj(FF, jF, pF) {
      return `${Fj} ${FF} ${jF} ${pF}`
    }

    function oj(FF) {
      return `${Fj} ${FF}`
    }
    const vj = [
      [`${NF} `, "take"],
      [`${Fj} `, "put"]
    ];

    function Wj(FF) {
      const jF = vj.find((jF => {
        let [pF] = jF;
        return FF.startsWith(pF)
      }));
      if (!jF) return null;
      const [pF, HF] = jF, [oF, vF, ...WF] = FF.slice(pF.length).trim().split(" "), tF = Number(oF);
      if (!Number.isSafeInteger(tF) || tF <= 0) return null;
      if ("put" === HF && void 0 === vF) return {
        kind: "putAll",
        seq: tF
      };
      const KF = function(FF) {
        if (jj.includes(FF)) return FF;
        const jF = Number(FF);
        return /^\d+$/.test(FF) && Number.isSafeInteger(jF) && jF > 0 ? jF : null
      }(null !== vF && void 0 !== vF ? vF : "");
      return null === KF || 0 === WF.length ? null : {
        kind: HF,
        seq: tF,
        mode: KF,
        item: WF.join(" ")
      }
    }

    function tj(FF, jF) {
      const pF = "number" === typeof FF ? FF : "one" === FF ? 1 : "stack" === FF ? 99 : jF;
      return Math.min(jF, pF)
    }

    function Kj(FF, jF) {
      const pF = FF => "number" === typeof FF ? FF : "one" === FF ? 1 : 99;
      return "fill" === FF || "fill" === jF ? "fill" : pF(FF) + pF(jF)
    }

    function zj(FF, jF) {
      const pF = Wj(FF),
        HF = Wj(jF),
        oF = pF && HF ? function(FF, jF) {
          return "take" === FF.kind || "take" === jF.kind ? "take" === FF.kind && "take" === jF.kind && FF.item === jF.item ? {
            ...jF,
            mode: Kj(FF.mode, jF.mode)
          } : null : "putAll" === FF.kind || "putAll" === jF.kind ? {
            kind: "putAll",
            seq: jF.seq
          } : FF.item === jF.item ? {
            ...jF,
            mode: Kj(FF.mode, jF.mode)
          } : null
        }(pF, HF) : null;
      return oF ? "putAll" === (vF = oF).kind ? oj(vF.seq) : "put" === vF.kind ? Hj(vF.seq, vF.mode, vF.item) : pj(vF.seq, vF.mode, vF.item) : null;
      var vF
    }
    const Cj = "baf2rx";

    function qj(FF, jF) {
      for (var pF = arguments.length, HF = new Array(pF > 2 ? pF - 2 : 0), oF = 2; oF < pF; oF++) HF[oF - 2] = arguments[oF];
      return [Cj, FF[0], FF[1], FF[2], jF, ...HF].join(" ")
    }
    const gj = 2,
      ij = 4,
      lj = 8,
      sj = 16,
      Zj = 32,
      yj = 64,
      Jj = 128,
      Rj = 256,
      Dj = 512,
      hj = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      bj = [{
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
    const Oj = "Biomass",
      Yj = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Xj(FF) {
      return {
        input: Oj,
        inputAmount: 1,
        output: FF,
        outputAmount: 1
      }
    }
    const Qj = "baf2synth",
      mj = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Ij = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Mj = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Tj = function(FF, jF) {
        return {
          input: FF,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: jF,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Lj = function(FF, jF) {
        return {
          ...Tj(FF, jF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      xj = Ij.map((FF => Lj(FF, "Biomass", 2))),
      fj = {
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
          recipes: [Tj("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Tj("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Tj("Raw Gold", "Gold Grit", 2), Tj("Messy Stone", "Sand"), Tj("Gravel", "Sand"), Tj("Raw Voltite", "Voltite Dust", 2), Tj("Moonstone", "Moonstone Dust", 4), Tj("Wheat Seeds", "Fertiliser"), Tj("Raw Uranium", "Uranium Grit", 2), Lj("Mossy Messy Stone", "Sand"), ...xj],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Tj("Iron Grit", "Iron Bar"), Tj("Copper Grit", "Copper Bar"), Tj("Gold Grit", "Gold Bar"), Tj("Raw Iron", "Iron Bar"), Tj("Raw Copper", "Copper Bar"), Tj("Raw Gold", "Gold Bar"), Tj("Sand", "Glass"), Tj("Messy Stone", "Stone"), ...fF.bd.map((FF => Tj(FF, "Charcoal", 1, 4))), Tj("Wheat", "Bread", 1, 2), ...Ij.map(((FF, jF) => Lj(FF, Mj[jF])))],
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
          recipes: [Tj("Iron Bar", "Iron Plate"), Tj("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Tj("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Tj("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Tj("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Tj("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Tj("Raw Gold", "Gold Grit", 3), Tj("Raw Voltite", "Voltite Dust", 3), Tj("Messy Stone", "Sand", 2), Tj("Gravel", "Sand", 2), Tj("Moonstone", "Moonstone Dust", 6), Tj("Raw Uranium", "Uranium Grit", 3), Lj("Mossy Messy Stone", "Sand", 2), ...xj],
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
          table: hj
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Tj("Coal", "Diamond", 1, 24), Tj("Voltite Dust", "Moonstone", 1, 12)],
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
        ...PF.i
      },
      aj = {
        Crusher: [Tj("Spent Pellet", "Glow Dust"), Tj("Wheat Seeds", "Biomass"), Tj("Wheat", "Biomass"), Tj("Dead Bush", "Biomass"), Tj("Dusk Moss", "Biomass"), Tj("Rotten Flesh", "Biomass"), Tj("Bone", "Biomass", 2)],
        "Shatter Mill": [Tj("Spent Pellet", "Glow Dust"), Tj("Wheat Seeds", "Biomass"), Tj("Wheat", "Biomass"), Tj("Dead Bush", "Biomass"), Tj("Dusk Moss", "Biomass"), Tj("Rotten Flesh", "Biomass"), Tj("Bone", "Biomass", 2), ...fF.bd.map((FF => Tj(FF, "Biomass")))],
        Smelter: [Tj("Biomass", "Fertiliser", 2)],
        Press: [Tj("Coal", "Graphite", 1, 4)]
      },
      Vj = "Power Coupler",
      Ej = "Advanced Coupler",
      dj = "Nova Coupler",
      nj = [{
        item: Vj,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Ej,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: dj,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Bj = new Map;

    function Aj(FF) {
      var jF, pF;
      return null !== (jF = null !== (pF = FF.fuelSlot) && void 0 !== pF ? pF : FF.couplerSlot) && void 0 !== jF ? jF : null
    }

    function Uj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!FF.couplable) throw new Error(`${FF.kind} takes no Power Coupler`);
      let pF = Bj.get(FF);
      pF || (pF = [], Bj.set(FF, pF));
      let HF = pF[jF];
      if (!HF) {
        var oF;
        const {
          divisor: vF,
          powerPerS: WF
        } = nj[jF - 1], tF = FF.opMs / vF, KF = void 0 !== FF.fluidMade || void 0 !== FF.cryoMade ? FF.powerPerOp : WF * tF / 1e3;
        HF = {
          ...FF,
          fuelSlot: null,
          couplerSlot: null !== (oF = Aj(FF)) && void 0 !== oF ? oF : void 0,
          opMs: tF,
          powerPerOp: KF,
          coupled: !0
        }, jF > 1 && (HF = {
          ...HF,
          couplerLevel: jF
        }), pF[jF] = HF
      }
      return HF
    }
    const ej = new Map;
    const Gj = new Map;

    function Sj(FF, jF) {
      if (null === jF || (pF = jF, !Yj.includes(pF))) return FF;
      var pF;
      let HF = Gj.get(jF);
      return HF || (HF = {
        ...FF,
        recipes: [Xj(jF)]
      }, Gj.set(jF, HF)), HF
    }

    function wj(FF) {
      return !0 === FF.synth
    }
    const cj = (FF, jF, pF, HF) => ({
        output: FF,
        outputAmount: jF,
        tier: pF,
        inputs: HF.map((FF => {
          let [jF, pF] = FF;
          return {
            item: jF,
            amount: pF
          }
        }))
      }),
      uj = Object.fromEntries([cj("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), cj("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), cj("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), cj("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), cj("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), cj("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), cj("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), cj("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), cj("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), cj("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), cj("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), cj("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), cj("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), cj("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), cj("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), cj("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), cj("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), cj("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), cj("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), cj("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), cj("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), cj("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), cj("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), cj("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), cj("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), cj("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), cj("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), cj("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), cj("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), cj("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((FF => [FF.output, FF]))),
      rj = new Map;

    function kj(FF, jF) {
      let pF = fj[FF];
      if (jF.atomic && (pF = function(FF) {
          const jF = aj[FF.kind];
          if (!jF) return FF;
          let pF = ej.get(FF.kind);
          if (!pF) {
            const HF = new Set(jF.map((FF => FF.input))),
              oF = FF.recipes.filter((FF => !HF.has(FF.input)));
            pF = {
              ...FF,
              recipes: [...oF, ...jF]
            }, ej.set(FF.kind, pF)
          }
          return pF
        }(pF)), pF.synth) return Sj(pF, jF.taught);
      if (jF.coupled && pF.couplable) return Uj(pF, jF.level);
      const HF = pF.inputSlots && null !== jF.taught ? uj[jF.taught] : void 0;
      if (!HF) return pF;
      const oF = `${FF}|${HF.output}`;
      let vF = rj.get(oF);
      return vF || (vF = {
        ...pF,
        bench: HF
      }, rj.set(oF, vF)), vF
    }
    const Pj = ["Diamond", "Moonstone"];

    function Nj(FF) {
      return new Set(FF.flatMap((FF => FF.bonus ? [FF.output, FF.bonus.item] : [FF.output])).filter((FF => !Pj.includes(FF))))
    }
    const Fp = Object.values(fj).flatMap((FF => FF.recipes));
    Nj(Fp.filter((FF => !0 !== FF.nuclear))), Nj([...Fp.filter((FF => !0 === FF.nuclear)), ...Object.values(aj).flat()]);

    function jp(FF) {
      return null === FF.inputSlot && void 0 === FF.inputSlots && void 0 === FF.powerMade && void 0 === FF.fluidMade && !FF.treeCutter && void 0 === FF.table
    }

    function pp(FF) {
      return !0 === FF.treeCutter
    }
    const Hp = ["Voltite Cell"];

    function op(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = FF.fuels) || void 0 === pF ? void 0 : pF.some((FF => Hp.includes(FF)))) && void 0 !== jF && jF
    }
    const vp = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(fF.bd.map((FF => [FF, 8e3]))),
        ...Object.fromEntries(fF.Hd.map((FF => [FF, 2e3]))),
        "Voltite Cell": 12e4
      },
      Wp = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      tp = {
        "Uranium Deposit": 4e3
      };

    function Kp(FF) {
      var jF;
      return null !== (jF = Object.keys(Wp).find((jF => Wp[jF] === FF))) && void 0 !== jF ? jF : null
    }

    function zp(FF) {
      return mj.includes(FF)
    }

    function Cp(FF) {
      return !0 !== FF.nuclear || tF()
    }
    var qp = pF(344);
    var gp = pF(10890),
      ip = pF(10806),
      lp = pF(10893),
      sp = pF(10886);
    const Zp = "Reactor Controller",
      yp = "Reactor Port",
      Jp = "Battery Cell",
      Rp = ["fuel", "water", "waste"],
      Dp = {
        fuel: yp,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      hp = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      bp = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Op = "Reactor Frame",
      Yp = "Reactor Glass",
      Xp = {
        edge: [Op],
        cap: [Yp, yp],
        wall: [Yp, yp],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Zp]
      },
      Qp = {
        edge: [Jp],
        cap: [Jp],
        wall: [Jp],
        inside: [Jp],
        ctrl: [Jp]
      },
      mp = ["edge", "cap", "wall", "inside"],
      Ip = ["Reactor Slag"];

    function Mp(FF) {
      return Ip.includes(Tp(FF))
    }

    function Tp(FF) {
      const jF = FF.indexOf("|");
      return jF < 0 ? FF : FF.slice(0, jF)
    }

    function Lp(FF) {
      return Tp(FF) === Zp ? "reactor" : null
    }

    function xp(FF) {
      return Tp(FF) !== yp ? null : FF.endsWith("|Water") ? "water" : FF.endsWith("|Waste") ? "waste" : "fuel"
    }

    function fp(FF) {
      const jF = xp(FF);
      return null === jF ? null : Ep(Dp[Rp[(Rp.indexOf(jF) + 1) % Rp.length]], function(FF) {
        return FF.includes(ap)
      }(FF))
    }
    const ap = "|meta|rot1|Formed",
      Vp = new Set([Op, Yp, yp]);

    function Ep(FF, jF) {
      var pF;
      const HF = Tp(FF);
      if (!Vp.has(HF)) return FF;
      if (HF !== yp) return jF ? HF + ap : HF;
      const oF = null !== (pF = xp(FF)) && void 0 !== pF ? pF : "fuel";
      return jF ? "fuel" === oF ? HF + ap : `${HF}${ap}|${"water"===oF?"Water":"Waste"}` : Dp[oF]
    }

    function dp(FF, jF) {
      const pF = oH(FF, jF);
      if ("Air" === pF) return !1;
      const HF = "reactor" === FF ? Xp : Qp;
      return mp.some((FF => HF[FF].includes(pF))) || "reactor" === FF && Ip.includes(pF)
    }

    function np(FF) {
      return bp[FF]
    }

    function Bp(FF) {
      var jF;
      return null !== (jF = hp[FF]) && void 0 !== jF ? jF : hp[1]
    }

    function Ap(FF) {
      const [jF, , pF] = Bp(FF);
      return [pF, 0, -jF]
    }

    function Up(FF, jF, pF, HF, oF, vF) {
      return {
        ctrl: [FF[0], FF[1], FF[2]],
        rot: hp[jF] ? jF : 1,
        w: pF,
        h: HF,
        d: oF,
        cu: vF[0],
        cv: vF[1]
      }
    }

    function ep(FF, jF) {
      return "reactor" === FF ? [Math.floor((jF - 1) / 2), 0] : [0, 0]
    }

    function Gp(FF, jF, pF, HF, oF) {
      let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF.rot;
      if (pF === FF.w && HF === FF.h && oF === FF.d && vF === FF.rot) return FF;
      const [WF] = ep(jF, FF.w);
      if (FF.cu === WF && FF.cv <= 1) return Up(FF.ctrl, vF, pF, HF, oF, ep(jF, pF));
      const tF = (FF, jF) => Math.max(1, Math.min(jF, FF));
      return Up(FF.ctrl, vF, pF, HF, oF, [tF(FF.cu, pF - 2), 0 === FF.cv ? 0 : tF(FF.cv, HF - 2)])
    }
    const Sp = 11,
      wp = 2 * Sp + 1;
    new Uint8Array(wp * wp * wp);

    function cp(FF) {
      return FF.w * FF.h * FF.d
    }

    function rp(FF) {
      const jF = Ap(FF.rot);
      return [FF.ctrl[0] - jF[0] * FF.cu, FF.ctrl[1] - FF.cv, FF.ctrl[2] - jF[2] * FF.cu]
    }

    function kp(FF) {
      return FF.cv * FF.d * FF.w + FF.cu
    }

    function Pp(FF, jF) {
      const pF = jF % FF.w,
        HF = Math.floor(jF / FF.w) % FF.d;
      return [pF, Math.floor(jF / (FF.w * FF.d)), HF]
    }

    function Np(FF, jF) {
      const [pF, HF, oF] = Pp(FF, jF), vF = rp(FF), WF = Bp(FF.rot), tF = Ap(FF.rot);
      return [vF[0] + tF[0] * pF - WF[0] * oF, vF[1] + HF, vF[2] + tF[2] * pF - WF[2] * oF]
    }

    function FH(FF, jF) {
      const pF = rp(FF),
        HF = Bp(FF.rot),
        oF = Ap(FF.rot),
        vF = jF[0] - pF[0],
        WF = jF[2] - pF[2],
        tF = vF * oF[0] + WF * oF[2],
        KF = -(vF * HF[0] + WF * HF[2]),
        zF = jF[1] - pF[1];
      return tF < 0 || tF >= FF.w || zF < 0 || zF >= FF.h || KF < 0 || KF >= FF.d ? -1 : (zF * FF.d + KF) * FF.w + tF
    }

    function jH(FF, jF) {
      if (jF === kp(FF)) return "ctrl";
      const [pF, HF, oF] = Pp(FF, jF), vF = 0 === HF || HF === FF.h - 1, WF = Number(0 === pF || pF === FF.w - 1) + Number(vF) + Number(0 === oF || oF === FF.d - 1);
      return WF >= 2 ? "edge" : 1 === WF ? vF ? "cap" : "wall" : "inside"
    }

    function pH(FF, jF) {
      const [pF, HF, oF] = Pp(FF, jF);
      return 0 === pF || pF === FF.w - 1 || 0 === HF || HF === FF.h - 1 || 0 === oF || oF === FF.d - 1 ? -1 : ((HF - 1) * (FF.d - 2) + (oF - 1)) * (FF.w - 2) + (pF - 1)
    }

    function HH(FF, jF) {
      const pF = FF.w - 2,
        HF = FF.d - 2,
        oF = jF % pF + 1,
        vF = Math.floor(jF / pF) % HF + 1;
      return ((Math.floor(jF / (pF * HF)) + 1) * FF.d + vF) * FF.w + oF
    }

    function oH(FF, jF) {
      const pF = Tp(jF);
      return "reactor" === FF && pF === Zp ? Op : pF
    }

    function vH(FF, jF, pF) {
      const HF = "ctrl" === jF ? Tp(pF) : oH(FF, pF);
      return ("reactor" === FF ? Xp : Qp)[jF].includes(HF) ? "ok" : "Air" === HF ? "missing" : dp(FF, pF) ? "wrong" : "blocked"
    }

    function WH(FF, jF) {
      return "battery" === FF ? Jp : "inside" === jF ? null : function(FF, jF) {
        if ("inside" === jF || "ctrl" === jF || "battery" === FF) return null;
        return "edge" === jF ? Op : Yp
      }(FF, jF)
    }
    const tH = {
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
      KH = "Collider",
      zH = "Laser",
      CH = "Star Alloy",
      qH = "Glow Dust",
      gH = [KH, "_Collider Focus"];

    function iH(FF) {
      return gH.indexOf(Tp(FF))
    }

    function lH(FF) {
      return Tp(FF) === zH
    }

    function sH(FF) {
      return [
        [FF[0], FF[1], FF[2]],
        [FF[0], FF[1] + 1, FF[2]]
      ]
    }
    const ZH = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function yH(FF, jF, pF) {
      const HF = ZH[jF];
      return [FF[0] + HF[0] * pF, FF[1], FF[2] + HF[2] * pF]
    }

    function JH(FF, jF) {
      if (jF[1] !== FF[1]) return null;
      const pF = jF[0] - FF[0],
        HF = jF[2] - FF[2];
      if (0 !== pF === (0 !== HF)) return null;
      const oF = Math.abs(pF + HF);
      if (oF > tH.LASER_D) return null;
      return {
        dir: HF < 0 ? 0 : pF > 0 ? 1 : HF > 0 ? 2 : 3,
        gt: oF
      }
    }

    function RH(FF, jF, pF) {
      const HF = jF => Math.abs(FF[0] - jF[0]) <= 1 && Math.abs(FF[1] - jF[1]) <= 1;
      return HF(jF) || HF(pF)
    }

    function DH(FF, jF) {
      return function(FF, jF, pF, HF) {
        return [0, 1, 2, 3].map((oF => {
          for (let vF = 1; vF <= tH.LASER_D; vF++) {
            const WF = yH(FF, oF, vF);
            if (RH([WF[0], WF[2]], jF, pF) || !HF(WF)) return !1
          }
          return !0
        }))
      }(sH(FF)[1], jF.spawnXZ, jF.coreXZ, (FF => FF[1] >= gp.p && FF[1] < gp.p + gp.r && FF[0] >= jF.minXZ[0] && FF[0] <= jF.maxXZ[0] && FF[2] >= jF.minXZ[1] && FF[2] <= jF.maxXZ[1]))
    }
    const hH = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function bH(FF) {
      return Math.max(48 + 16 * FF, yF(FF).machineAllowance)
    }
    const OH = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function YH(FF) {
      const jF = FF.split("|")[0];
      return OH.includes(jF) ? "Solar Panel" : jF === lp.e ? "Fluid Pipe" : iH(jF) >= 0 ? "Collider" : (pF = jF, hH.includes(pF) ? jF : null);
      var pF
    }
    const XH = "buildAFactory2Game:solarPanelDescription";
    const QH = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function mH(FF, jF) {
      var pF;
      return null !== (pF = QH.find((pF => {
        var HF;
        return (null !== (HF = FF.level(pF)) && void 0 !== HF ? HF : 0) >= jF
      }))) && void 0 !== pF ? pF : null
    }
    const IH = "buildAFactory2Game:";
    let MH = null;
    const TH = {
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
      LH = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      xH = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      fH = {
        "Loot Chest": `${IH}lookRuinChestName`
      };

    function aH(FF, jF) {
      var pF, HF, oF;
      let vF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jF;
      if ("Solar Panel" === YH(jF)) return {
        name: (0, fF.Ke)(FF.displayName("Solar Panel")),
        detail: XH,
        detailItem: null
      };
      const WF = jF.endsWith(" Ore"),
        KF = (MH ??= new Set([...Object.keys((0, ip.g)()), ...Object.keys((0, lp.q)())].map((FF => FF.split("|")[0]))), MH).has(jF),
        zF = WF || KF ? null : function(FF) {
          var jF;
          return FF.endsWith(" Log") && !FF.startsWith("Barkless ") ? "lookLog" : FF.endsWith(" Sapling") ? "lookSapling" : FF.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (jF = TH[FF]) && void 0 !== jF ? jF : null
        }(jF);
      if (!FF.isBlock(jF) || !WF && !KF && null === zF) return null;
      const CF = null !== (pF = fH[jF]) && void 0 !== pF ? pF : (0, fF.Zb)(jF, null !== (HF = FF.displayName(vF)) && void 0 !== HF ? HF : FF.displayName(jF));
      if (null !== zF) return {
        name: CF,
        detail: `${IH}${zF}`,
        detailItem: null
      };
      const qF = null !== (oF = LH[jF]) && void 0 !== oF ? oF : tF() ? xH[jF] : void 0;
      if (KF && void 0 !== qF) return {
        name: CF,
        detail: `${IH}${qF}`,
        detailItem: null
      };
      const gF = Wp[jF];
      if (void 0 !== gF) return {
        name: CF,
        detail: `${IH}lookDeposit`,
        detailItem: (0, fF.Zb)(gF, FF.displayName(gF))
      };
      const iF = FF.harvestLevel(jF);
      if (WF && "rock" === FF.harvestType(jF) && 0 !== iF) {
        const jF = mH(FF, null !== iF && void 0 !== iF ? iF : 0);
        if (jF === QH[0]) return {
          name: CF,
          detail: `${IH}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== jF) return {
          name: CF,
          detail: `${IH}lookPickaxe`,
          detailItem: (0, fF.Zb)(jF, FF.displayName(jF))
        }
      }
      return {
        name: CF,
        detail: (0, fF.Ke)(FF.description(jF)),
        detailItem: null
      }
    }

    function VH(FF) {
      return FF < gp.p - 24
    }
    const EH = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const dH = "Wrench",
      nH = "Nova Wrench";

    function BH(FF) {
      return FF === dH || FF === nH
    }
    const AH = [...gp.F, "Belt Lift", "Belt Drop"];
    const UH = ["Belt Lift", "Belt Drop"],
      eH = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function GH(FF) {
      return FF.split("|")[0]
    }

    function SH(FF) {
      const jF = /\|rot(\d)/.exec(FF);
      return jF ? Number(jF[1]) : 1
    }

    function wH(FF) {
      return FF % 4 + 1
    }

    function cH(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === jF && "" === pF ? FF : `${FF}|meta|rot${jF}${pF}`
    }

    function uH(FF) {
      return GH(FF) === gp.v ? (0, gp.L)(FF) ? "gateRight" : "gateLeft" : (0, gp.Q)(FF)
    }

    function rH(FF) {
      const jF = GH(FF),
        pF = SH(FF);
      if (gp.F.includes(jF)) return (0, gp.G)(jF, wH(pF), null);
      if (jF === gp.h) return (0, gp.T)(wH(pF), (0, gp.M)(FF));
      if (jF === gp.x) {
        const HF = eH[(0, gp.Q)(FF)];
        return null === HF ? cH(jF, wH(pF)) : cH(jF, pF, gp.A[HF])
      }
      return jF === gp.v ? (0, gp.L)(FF) ? cH(jF, wH(pF)) : cH(jF, pF, gp.n) : sp.d.includes(jF) && !UH.includes(jF) || zp(jF) ? cH(jF, wH(pF)) : null
    }

    function kH(FF) {
      return sp.d.includes(FF) || zp(FF) || null !== YH(FF)
    }

    function PH(FF) {
      return "Solar Panel" === YH(FF)
    }
    const NH = "buildAFactory2Game:",
      Fo = {
        leftFront: `${NH}lookSplitDetail_leftFront`,
        frontRight: `${NH}lookSplitDetail_frontRight`,
        gateRight: `${NH}lookGateDetail_gateRight`
      };

    function jo(FF, jF) {
      var pF;
      let HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const oF = uH(FF),
        vF = null === oF ? null : `${NH}${oF.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${oF}`,
        WF = null === oF ? null : null !== (pF = Fo[oF]) && void 0 !== pF ? pF : null;
      if (BH(jF) && HF) {
        const pF = GH(FF);
        return jF === nH && tF() && function(FF) {
          return AH.includes(GH(FF))
        }(FF) ? {
          mode: vF,
          detail: WF,
          next: `${NH}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: vF,
          detail: WF,
          next: kH(pF) && !PH(pF) ? `${NH}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const KF = BH(jF) ? rH(FF) : null;
      if (null === KF) return {
        mode: vF,
        detail: WF,
        next: null,
        nextState: null
      };
      const zF = uH(KF);
      return null === zF || SH(KF) !== SH(FF) ? {
        mode: vF,
        detail: WF,
        next: `${NH}lookWrenchTurn`,
        nextState: null
      } : {
        mode: vF,
        detail: WF,
        next: `${NH}lookWrenchNext`,
        nextState: `${NH}lookWrenchState_${zF}`
      }
    }
    const po = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Ho = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function oo(FF) {
      return [0, 1, 2, 3].map((jF => 0 !== (FF & 1 << jF)))
    }

    function vo(FF) {
      const jF = [];
      for (let pF = 8; pF + 2 < FF.length; pF += 3) jF.push([FF[pF], FF[pF + 1], FF[pF + 2]]);
      return {
        focus: [FF[0], FF[1], FF[2]],
        lasers: oo(FF[3]),
        open: oo(FF[4]),
        live: oo(FF[5]),
        on: 1 === FF[6],
        state: Ho[FF[7]],
        blockers: jF
      }
    }
    const Wo = "Arc Caster",
      to = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Ko = (Object.values(to), "Jet Chestplate"),
      zo = "Nova Jet Chestplate",
      Co = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      qo = Object.values(Co);

    function go(FF, jF, pF) {
      return Math.min(function(FF) {
        return tF() && qF(FF) >= 5 ? 20 : 10
      }(pF), Math.floor(function(FF, jF) {
        return Math.max(0, FF) + (tF() ? Math.max(0, jF) : 0)
      }(FF, jF) / 5))
    }

    function io(FF, jF, pF) {
      const HF = go(jF, pF, FF),
        oF = qF(FF),
        vF = (oF >= 3 ? 55 : oF >= 1 ? 50 : FF >= 8 ? 45 : 30) + HF,
        WF = Math.max(100 + HF, 2 * vF);
      return {
        arcDamage: vF,
        arcPierce: FF >= 7 ? 2 : 1,
        arcChain: FF >= 10,
        barrierMax: (oF >= 4 ? 100 : oF >= 2 ? 90 : FF >= 9 ? 80 : FF >= 6 ? 60 : 40) + 5 * HF,
        barrierRegenPerS: oF >= 5 ? 20 : FF >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * HF,
        novaShieldRegenPerS: 32,
        bladeDamage: WF,
        bladePunch: Math.round(.5 * WF),
        forgeRank: HF
      }
    }
    const so = {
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
    var Zo = pF(39122),
      yo = pF(3590),
      Jo = pF(3581),
      Ro = pF(20),
      Do = pF(1866),
      ho = pF(1233),
      bo = pF.n(ho);

    function Oo(FF) {
      return !0 === FF.field
    }
    const Yo = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Xo(FF) {
      return Yo.has(FF) ? `buildAFactory2Game:itemPlural_${(0,fF.De)(FF)}` : null
    }
    var Qo = pF(1314),
      mo = pF(1550),
      Io = pF(2211),
      Mo = pF(2200),
      To = pF(1607),
      Lo = pF(39120),
      xo = pF(23),
      fo = pF(39117);
    const ao = "baf2QuestView",
      Vo = "baf2PlayerY",
      Eo = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class no {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = FF, this.view = {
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
      set(FF, jF) {
        var pF, HF, oF, vF, WF, tF, KF, zF;
        const CF = JSON.stringify(FF.baf2QuestName) === JSON.stringify(this.view.name),
          qF = new Set(this.view.rows.filter((FF => FF.done)).map((FF => FF.id))),
          gF = new Set(this.view.rows.filter((FF => FF.justFinished)).map((FF => FF.id))),
          iF = FF.baf2QuestSide,
          lF = null !== iF && !0 === FF.baf2QuestSideFocus;
        let sF = !1,
          ZF = 0;
        const yF = FF.baf2QuestSteps.map((FF => {
            const jF = co(FF, Eo.has(FF[0]) ? FF[0] : "" + ZF++),
              pF = CF && jF.done && !qF.has(jF.id);
            return jF.justFinished = pF || CF && jF.done && gF.has(jF.id), sF ||= pF, jF
          })),
          JF = wo(yF);
        JF >= 0 && !lF && (yF[JF].current = !0);
        const RF = !CF && null !== FF.baf2QuestName,
          DF = JSON.stringify(iF && [iF[0], iF[1]]),
          hF = DF === JSON.stringify(null !== (pF = null === (HF = this.view.side) || void 0 === HF ? void 0 : HF.name) && void 0 !== pF ? pF : null),
          bF = null !== iF && !this.sidesSeen.has(DF);
        bF && this.sidesSeen.add(DF), this.serverTutorial = null !== (oF = FF.baf2QuestTutorial) && void 0 !== oF ? oF : "on", (null !== (vF = FF.baf2QuestTutorialSeq) && void 0 !== vF ? vF : 0) >= this.pickSeq && this.endPick();
        const OF = !CF || !hF || FF.baf2QuestTier !== this.view.tier;
        this.view = {
          name: FF.baf2QuestName,
          rows: yF,
          reward: FF.baf2QuestReward,
          goal: FF.baf2QuestGoal,
          pulse: this.view.pulse + (sF || RF ? 1 : 0),
          itemNames: jF,
          side: iF && {
            name: [iF[0], iF[1]],
            row: {
              ...co(iF[2], "side"),
              current: lF
            },
            goal: null !== (WF = iF[3]) && void 0 !== WF ? WF : null
          },
          sideCameUpAt: bF ? Date.now() : this.view.sideCameUpAt,
          tier: FF.baf2QuestTier,
          core: FF.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (tF = FF.baf2QuestAlso) && void 0 !== tF ? tF : [],
          depth: null !== (KF = FF.baf2QuestDepth) && void 0 !== KF ? KF : null,
          tutorial: null !== (zF = this.pickedTutorial) && void 0 !== zF ? zF : this.serverTutorial,
          tutorialKnown: !0
        }, this.Hq(), sF && this.scheduleClear(), OF && this.requestBook()
      }
      setTutorial(FF) {
        return this.endPick(), this.pickedTutorial = FF, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Hq()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: FF
        }, this.Hq(), this.pickSeq
      }
      onPlayerY(FF) {
        const jF = Math.floor(FF);
        jF !== this.playerY && (this.playerY = jF, this.view.depth && xo.l.Hq(Vo, jF))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(FF) {
        this.view = {
          ...this.view,
          chapters: FF.baf2BookChapters
        }, this.Hq()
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
            rows: this.view.rows.map((FF => FF.justFinished ? {
              ...FF,
              justFinished: !1
            } : FF))
          }, this.Hq()
        }), 2400)
      }
      Hq() {
        xo.l.Hq(ao, this.view, !0)
      }
    }

    function Bo(FF, jF) {
      return FF.sideCameUpAt > 0 && jF - FF.sideCameUpAt < 2400
    }

    function Ao(FF) {
      return (null === FF.name || Uo(FF)) && null === FF.side && null !== FF.chapters
    }

    function Uo(FF) {
      var jF;
      return "quest_forgeOngoing" === (null === (jF = FF.name) || void 0 === jF ? void 0 : jF[0])
    }

    function eo(FF) {
      return FF.filter((FF => !Eo.has(FF.key)))
    }

    function Go(FF) {
      return FF.key.startsWith("stepCraft")
    }

    function So(FF, jF) {
      const pF = new Set,
        HF = FF.side ? [...FF.rows, FF.side.row] : FF.rows;
      for (const vF of HF)
        if (!vF.done) {
          !vF.item || jF && !Go(vF) || pF.add(vF.item);
          for (const [FF, jF, HF] of null !== (oF = vF.chips) && void 0 !== oF ? oF : []) {
            var oF;
            jF < HF && pF.add(FF)
          }
        } return pF
    }

    function wo(FF) {
      const jF = FF.findIndex((FF => !FF.done && !FF.away));
      return jF >= 0 ? jF : FF.findIndex((FF => !FF.done))
    }

    function co(FF, jF) {
      let [pF, HF, oF, vF, WF, tF, KF, zF, CF, qF] = FF;
      return {
        id: jF,
        key: pF,
        params: HF,
        item: oF,
        amount: vF,
        total: WF,
        done: tF,
        chips: null !== KF && void 0 !== KF ? KF : null,
        current: !1,
        away: !0 === zF,
        madeFor: null !== CF && void 0 !== CF ? CF : [],
        also: null !== qF && void 0 !== qF ? qF : [],
        justFinished: !1
      }
    }
    const uo = "baf2QuestItems",
      ro = new Set;
    let ko = new Set,
      Po = null;

    function No(FF) {
      const jF = xF(FF.tutorial),
        pF = jF ? So(FF, !0) : ro;
      "inventory" === Ro.e.get("openInGameMenuName") ? (Po = null, (0, fo.t)(pF)) : Po = pF;
      const HF = jF ? So(FF, !1) : ro;
      (0, Lo.e)(HF, ko) || (ko = HF, xo.l.Hq(uo, ko))
    }

    function Fv() {
      return (0, To.b)(uo, (() => ko))
    }
    var jv = pF(40813);
    const pv = [{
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

    function Hv(FF, jF) {
      return [`Deposit Seed (${FF})`, {
        item: Wp[`${FF} Deposit`],
        amount: jF
      }]
    }
    const ov = Object.fromEntries([Hv("Coal", 8), Hv("Iron", 8), Hv("Copper", 8), Hv("Gold", 6), Hv("Voltite", 4), Hv("Uranium", 4)]),
      vv = "Relay Coil",
      Wv = new Map;

    function tv(FF) {
      let jF = Wv.get(FF);
      if (!jF) {
        const pF = Math.max(1, FF);
        jF = pv.filter((FF => {
          var jF;
          return pF >= FF.fromTier && pF <= (null !== (jF = FF.untilTier) && void 0 !== jF ? jF : 1 / 0)
        })).map((FF => FF.later && pF >= FF.later.tier ? {
          ...FF,
          weight: FF.later.weight
        } : FF)), Wv.set(FF, jF)
      }
      return jF
    }

    function Kv(FF) {
      return tv(FF).some((FF => {
        let {
          item: jF
        } = FF;
        return jF === vv
      }))
    }

    function zv(FF) {
      return FF.startsWith("Deposit Seed (")
    }

    function Cv(FF, jF) {
      const pF = tv(FF);
      return jF ? pF.filter((FF => jF(FF.item))) : pF
    }

    function qv(FF) {
      return FF.reduce(((FF, jF) => FF + jF.weight), 0)
    }

    function gv(FF, jF) {
      const pF = Cv(FF, jF),
        HF = qv(pF);
      return pF.map((FF => ({
        find: FF,
        chance: FF.weight / HF
      })))
    }
    const iv = 6e4,
      lv = new Intl.NumberFormat("en-US");

    function sv(FF, jF) {
      const pF = FF >= 10 ? Math.round(FF) : Math.round(10 * FF) / 10;
      return 0 === pF ? "0" : `${jF}${lv.format(pF)}`
    }

    function Zv(FF) {
      return FF < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? lv.format(FF) : FF < 1e6 ? `${FF<1e5?Math.floor(FF/100)/10:Math.floor(FF/1e3)}k` : Math.floor(FF / 1e5) / 10 + "M"
    }

    function yv(FF) {
      return FF < 0 ? "\u2212" + -FF : String(FF)
    }

    function Jv(FF, jF) {
      const pF = Math.max(1, Math.round(jF));
      if (pF < 60) return FF("buildAFactory2Game:durationSeconds", {
        seconds: String(pF)
      });
      const HF = Math.round(pF / 60);
      if (HF < 60) return FF("buildAFactory2Game:durationMinutes", {
        minutes: String(HF)
      });
      const oF = String(Math.floor(HF / 60));
      return HF % 60 === 0 ? FF("buildAFactory2Game:durationWholeHours", {
        hours: oF
      }) : FF("buildAFactory2Game:durationHours", {
        hours: oF,
        minutes: String(HF % 60)
      })
    }
    var Rv = pF(40822),
      Dv = pF(1429);

    function hv(FF, jF) {
      return null !== FF && FF > jF + 1
    }

    function bv(FF) {
      const jF = 100 * FF;
      return String(jF <= 0 || jF >= 1 ? Math.round(jF) : Math.max(.1, Math.round(10 * jF) / 10))
    }

    function Ov(FF) {
      let {
        item: jF,
        amount: pF
      } = FF;
      return (0, Dv.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Dv.jsx)(Io.c, {
            itemName: jF,
            amount: 0
          })
        }), pF > 1 && (0, Dv.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", pF]
        })]
      })
    }

    function Yv(FF) {
      let {
        label: jF,
        names: pF
      } = FF;
      const [oF, vF] = (0, HF.useState)(!1), WF = pF.join(" / ");
      return (0, Dv.jsxs)(Dv.Fragment, {
        children: [(0, Dv.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: WF,
          "aria-expanded": oF,
          onClick: () => {
            vF(!oF)
          },
          children: jF
        }), oF && (0, Dv.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: WF
        })]
      })
    }

    function Xv(FF) {
      let {
        tier: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)(), {
        key: HF,
        params: oF
      } = iF(jF, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), vF = pF(`buildAFactory2Game:${HF}`, oF);
      return (0, Dv.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Dv.jsx)(mo.e, {
          name: "lock"
        }), vF]
      })
    }
    const Qv = (0, HF.createContext)(null);

    function mv() {
      const {
        t: FF
      } = (0, Qo.C)(), jF = (0, HF.useContext)(Qv);
      return (0, HF.useEffect)((() => null === jF || void 0 === jF ? void 0 : jF()), [jF]), (0, Dv.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: FF("buildAFactory2Game:recipeForQuest"),
        "aria-label": FF("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Iv(FF) {
      let {
        title: jF,
        count: pF,
        children: oF,
        startOpen: vF = !0
      } = FF;
      const {
        t: WF
      } = (0, Qo.C)(), [tF, KF] = (0, HF.useState)((() => vF && !(0, Rv.c)())), [zF, CF] = (0, HF.useState)(0), qF = (0, HF.useCallback)((() => (CF((FF => FF + 1)), () => {
        CF((FF => FF - 1))
      })), []);
      return (0, Dv.jsxs)("div", {
        className: bo()("Baf2Recipes", {
          Open: tF
        }),
        children: [(0, Dv.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            KF(!tF)
          },
          "aria-expanded": tF,
          children: [WF("buildAFactory2Game:recipesToggle", {
            title: jF,
            count: String(pF)
          }), (0, Dv.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: tF ? "\u25be" : "\u25b8"
          })]
        }), tF && (0, Dv.jsxs)(Qv.Provider, {
          value: qF,
          children: [(0, Dv.jsx)("ul", {
            className: "Baf2RecipeList",
            children: oF
          }), zF > 0 && (0, Dv.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Dv.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), WF("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Mv = "buildAFactory2Game:",
      Tv = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Lv = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      xv = {
        "Uranium Grit": vF,
        "Raw Uranium": vF
      };

    function fv(FF) {
      var jF;
      return null !== (jF = xv[FF]) && void 0 !== jF ? jF : Math.max(rF(FF), Lv[FF] ? rF(Lv[FF]) : 1, function(FF) {
        const jF = oF.findIndex((jF => jF.cost.some((jF => jF.item === FF))));
        return jF > vF ? jF : 1
      }(FF))
    }

    function av(FF, jF) {
      return Vv(jF) ? fv(jF) : function(FF) {
        if (Tv.has(FF)) return 1;
        const jF = oF.findIndex((jF => jF.newDeposits.some((jF => {
          let {
            block: pF
          } = jF;
          return pF === FF
        }))));
        return jF < 0 ? 1 : jF + 1
      }(FF)
    }

    function Vv(FF) {
      return FF in xv || qF(fv(FF)) > 0
    }

    function Ev(FF, jF) {
      return kj(FF, {
        coupled: !1,
        taught: null,
        atomic: tF() && jF >= 11
      }).recipes
    }

    function dv(FF, jF) {
      const pF = gF(FF, jF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qF(FF) > 0);
      return "open" === pF || "locked" === pF
    }

    function nv(FF, jF) {
      return FF.map(((FF, pF) => ({
        value: FF,
        idx: pF,
        tier: jF(FF)
      }))).sort(((FF, jF) => FF.tier - jF.tier || FF.idx - jF.idx)).map((FF => {
        let {
          value: jF
        } = FF;
        return jF
      }))
    }

    function Bv(FF, jF, pF) {
      const HF = gF(FF, jF);
      if ("hidden" === HF || "open" === HF) return null;
      if ("teaser" === HF) return {
        tag: {
          translationKey: `${Mv}${pF?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Mv}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const oF = iF(FF, {
          tier: pF ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        vF = iF(FF, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Mv}${oF.key}`,
          params: oF.params
        },
        reason: {
          translationKey: `${Mv}${vF.key}`,
          params: vF.params
        }
      }
    }

    function Av(FF) {
      return !zv(FF)
    }

    function Uv(FF) {
      let {
        seconds: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)();
      return (0, Dv.jsx)(Iv, {
        title: pF("buildAFactory2Game:recipesCuts", {
          seconds: jF
        }),
        count: 1,
        children: (0, Dv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Dv.jsx)(Ov, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Dv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Dv.jsx)(Ov, {
            item: "Maple Log",
            amount: 1
          }), (0, Dv.jsx)("span", {
            className: "Baf2RecipeName",
            children: pF("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function ev(FF) {
      let {
        fertilised: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)();
      return (0, Dv.jsxs)(Iv, {
        title: pF("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Dv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Dv.jsx)(Ov, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Dv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Dv.jsx)(Ov, {
            item: "Wheat",
            amount: 1
          }), (0, Dv.jsx)(Ov, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Dv.jsx)("span", {
            className: "Baf2RecipeName",
            children: pF("buildAFactory2Game:recipeField")
          })]
        }), (0, Dv.jsxs)("li", {
          className: bo()("Baf2Recipe", {
            InUse: jF
          }),
          children: [(0, Dv.jsx)(Ov, {
            item: "Fertiliser",
            amount: 1
          }), (0, Dv.jsx)("span", {
            className: "Baf2RecipeName",
            children: pF("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Gv(FF) {
      let {
        tier: jF,
        seconds: pF
      } = FF;
      const {
        t: HF
      } = (0, Qo.C)(), oF = function(FF) {
        return FF >= 5 ? bj : hj
      }(jF);
      return (0, Dv.jsx)(Iv, {
        title: HF("buildAFactory2Game:recipesBringsUp", {
          seconds: pF
        }),
        count: oF.length,
        children: oF.map((FF => {
          let {
            item: jF,
            chance: pF
          } = FF;
          return (0, Dv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Dv.jsx)(Ov, {
              item: jF,
              amount: 1
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jv.c)(HF, jF)
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: HF("buildAFactory2Game:recipeChance", {
                percent: bv(pF)
              })
            })]
          }, jF)
        }))
      })
    }

    function Sv(FF) {
      let {
        tier: jF,
        seconds: pF,
        noSeeds: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), vF = Fv(), WF = gv(jF, HF ? Av : void 0), tF = HF && gv(jF).length > WF.length, KF = Kv(jF);
      return (0, Dv.jsxs)(Iv, {
        title: oF("buildAFactory2Game:recipesRecycles", {
          seconds: pF
        }),
        count: WF.length,
        children: [WF.map((FF => {
          let {
            find: jF,
            chance: pF
          } = FF;
          return (0, Dv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [vF.has(jF.item) && (0, Dv.jsx)(mv, {}), (0, Dv.jsx)(Ov, {
              item: jF.item,
              amount: jF.amount
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jv.c)(oF, jF.item)
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: oF("buildAFactory2Game:recipeChance", {
                percent: bv(pF)
              })
            })]
          }, jF.item)
        })), tF && (0, Dv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Dv.jsx)("span", {
            className: "Baf2RecipeName",
            children: oF("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), KF && (0, Dv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Dv.jsx)("span", {
            className: "Baf2RecipeName",
            children: oF("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function wv(FF) {
      let {
        tier: jF,
        seconds: pF
      } = FF;
      const {
        t: HF
      } = (0, Qo.C)(), oF = Object.entries(ov).filter((FF => {
        let [, {
          item: pF
        }] = FF;
        return dv(fv(pF), jF, Vv(pF))
      }));
      return (0, Dv.jsx)(Iv, {
        title: HF("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: pF
        }),
        count: oF.length,
        children: oF.map((FF => {
          let [jF, {
            item: pF,
            amount: oF
          }] = FF;
          return (0, Dv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Dv.jsx)(Ov, {
              item: jF,
              amount: 1
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Dv.jsx)(Ov, {
              item: pF,
              amount: oF
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jv.c)(HF, pF)
            })]
          }, jF)
        }))
      })
    }

    function cv(FF) {
      let {
        tier: jF,
        seconds: pF
      } = FF;
      const {
        t: HF
      } = (0, Qo.C)(), oF = Fv(), vF = nv(Object.entries(Wp).filter((FF => {
        let [pF, HF] = FF;
        return dv(av(pF, HF), jF, Vv(HF))
      })), (FF => {
        let [jF, pF] = FF;
        return av(jF, pF)
      }));
      return (0, Dv.jsx)(Iv, {
        title: HF("buildAFactory2Game:recipesDigs", {
          seconds: pF
        }),
        count: vF.length,
        children: vF.map((FF => {
          let [pF, vF] = FF;
          const WF = av(pF, vF),
            tF = WF > jF ? WF : null,
            KF = tp[pF],
            zF = null === tF && oF.has(vF);
          return (0, Dv.jsxs)("li", {
            className: bo()("Baf2Recipe", {
              Locked: null !== tF,
              Far: hv(tF, jF)
            }),
            children: [zF && (0, Dv.jsx)(mv, {}), (0, Dv.jsx)(Ov, {
              item: pF,
              amount: 1
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Dv.jsx)(Ov, {
              item: vF,
              amount: 1
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jv.c)(HF, vF)
            }), void 0 !== KF && (0, Dv.jsx)("span", {
              className: "Baf2RecipeMore",
              children: HF("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / KF)
              })
            }), null !== tF && (0, Dv.jsx)(Xv, {
              tier: tF
            })]
          }, pF)
        }))
      })
    }

    function uv(FF) {
      var jF;
      let {
        def: pF,
        seconds: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)();
      return (0, Dv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Dv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (jF = pF.fuels) && void 0 !== jF ? jF : []).map((FF => (0, Dv.jsx)(Ov, {
            item: FF,
            amount: 1
          }, FF))), (0, Dv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Dv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Dv.jsx)(mo.e, {
              name: "bolt"
            }), oF("buildAFactory2Game:recipePower", {
              power: kF(pF.powerMade),
              seconds: HF
            })]
          })]
        })
      })
    }

    function rv(FF) {
      let {
        def: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)();
      return (0, Dv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Dv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Dv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Dv.jsx)(mo.e, {
              name: "bolt"
            }), pF("buildAFactory2Game:recipeMixer", {
              cryo: sv((0, PF.L)(jF, jF.cryoMade), "")
            })]
          })
        })
      })
    }

    function kv(FF) {
      let {
        def: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)();
      return (0, Dv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Dv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Dv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Dv.jsx)(mo.e, {
              name: "bolt"
            }), pF("buildAFactory2Game:recipeCondenser", {
              power: sv((0, PF.L)(jF, jF.powerPerOp), ""),
              water: sv((0, PF.L)(jF, jF.fluidMade), "")
            })]
          })
        })
      })
    }

    function Pv(FF) {
      let {
        kind: jF,
        def: pF,
        input: HF,
        tier: oF,
        noSeeds: vF = !1
      } = FF;
      const WF = String(pF.opMs / 1e3);
      return pp(pF) ? (0, Dv.jsx)(Uv, {
        seconds: WF
      }) : pF.field ? (0, Dv.jsx)(ev, {
        fertilised: null !== HF
      }) : pF.table ? (0, Dv.jsx)(Gv, {
        tier: oF,
        seconds: WF
      }) : pF.recycles ? (0, Dv.jsxs)(Dv.Fragment, {
        children: [(0, Dv.jsx)(Sv, {
          tier: oF,
          seconds: WF,
          noSeeds: vF
        }), (0, Dv.jsx)(wv, {
          tier: oF,
          seconds: WF
        })]
      }) : jp(pF) ? (0, Dv.jsx)(cv, {
        tier: oF,
        seconds: WF
      }) : void 0 !== pF.fluidMade ? (0, Dv.jsx)(kv, {
        def: pF
      }) : void 0 !== pF.cryoMade ? (0, Dv.jsx)(rv, {
        def: pF
      }) : void 0 !== pF.powerMade ? (0, Dv.jsx)(uv, {
        def: pF,
        seconds: WF
      }) : (0, Dv.jsx)(Nv, {
        kind: jF,
        input: HF,
        tier: oF,
        seconds: WF
      })
    }

    function Nv(FF) {
      let {
        kind: jF,
        input: pF,
        tier: HF,
        seconds: oF
      } = FF;
      const {
        t: vF
      } = (0, Qo.C)(), WF = Fv(), tF = nv(function(FF) {
        const jF = new Map;
        for (const oF of FF) {
          var pF, HF;
          const FF = [oF.output, oF.outputAmount, oF.inputAmount, null === (pF = oF.bonus) || void 0 === pF ? void 0 : pF.item, null === (HF = oF.bonus) || void 0 === HF ? void 0 : HF.chance].join("|"),
            vF = jF.get(FF);
          vF ? vF.inputs.push(oF.input) : jF.set(FF, {
            inputs: [oF.input],
            inputAmount: oF.inputAmount,
            output: oF.output,
            outputAmount: oF.outputAmount,
            bonus: oF.bonus
          })
        }
        return [...jF.values()]
      }(Ev(jF, HF).filter(Cp)), (FF => fv(FF.output))).filter((FF => dv(fv(FF.output), HF, Vv(FF.output))));
      return (0, Dv.jsx)(Iv, {
        title: vF("buildAFactory2Game:recipesEach", {
          seconds: oF
        }),
        count: tF.length,
        children: tF.map((FF => {
          const jF = null !== pF && FF.inputs.includes(pF),
            oF = FF.inputs.length > 3 ? [jF ? pF : FF.inputs[0]] : FF.inputs,
            tF = fv(FF.output) > HF ? fv(FF.output) : null,
            KF = null === tF && WF.has(FF.output);
          return (0, Dv.jsxs)("li", {
            className: bo()("Baf2Recipe", {
              InUse: jF,
              Locked: null !== tF,
              Far: hv(tF, HF)
            }),
            children: [KF && (0, Dv.jsx)(mv, {}), oF.map(((jF, pF) => (0, Dv.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [pF > 0 && (0, Dv.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Dv.jsx)(Ov, {
                item: jF,
                amount: FF.inputAmount
              })]
            }, jF))), oF.length < FF.inputs.length && (0, Dv.jsx)(Yv, {
              label: vF("buildAFactory2Game:recipeMore", {
                count: String(FF.inputs.length - oF.length)
              }),
              names: FF.inputs.filter((FF => !oF.includes(FF))).map((FF => (0, jv.c)(vF, FF)))
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Dv.jsx)(Ov, {
              item: FF.output,
              amount: FF.outputAmount
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jv.c)(vF, FF.output)
            }), FF.bonus && (0, Dv.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [vF("buildAFactory2Game:recipeBonus", {
                percent: bv(FF.bonus.chance)
              }), (0, Dv.jsx)(Ov, {
                item: FF.bonus.item,
                amount: 1
              })]
            }), null !== tF && (0, Dv.jsx)(Xv, {
              tier: tF
            })]
          }, `${FF.output}|${FF.inputs[0]}`)
        }))
      })
    }

    function FW(FF) {
      let {
        taught: jF,
        tier: pF
      } = FF;
      const {
        t: HF
      } = (0, Qo.C)(), oF = Fv(), vF = nv(Object.values(uj), (FF => FF.tier)).filter((FF => dv(FF.tier, pF)));
      return (0, Dv.jsx)(Iv, {
        title: HF("buildAFactory2Game:benchCanMake"),
        count: vF.length,
        startOpen: !1,
        children: vF.map((FF => {
          const vF = FF.tier > pF,
            WF = !vF && oF.has(FF.output);
          return (0, Dv.jsxs)("li", {
            className: bo()("Baf2Recipe", {
              InUse: FF.output === jF,
              Locked: vF,
              Far: hv(vF ? FF.tier : null, pF)
            }),
            children: [WF && (0, Dv.jsx)(mv, {}), (0, Dv.jsx)(Ov, {
              item: FF.output,
              amount: FF.outputAmount
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jv.c)(HF, FF.output)
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), FF.inputs.map((FF => (0, Dv.jsx)(Ov, {
              item: FF.item,
              amount: FF.amount
            }, FF.item))), vF && (0, Dv.jsx)(Xv, {
              tier: FF.tier
            })]
          }, FF.output)
        }))
      })
    }
    var jW, pW, HW, oW, vW;
    const WW = fj.Generator,
      tW = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      KW = 1e3 * (null !== (jW = WW.powerMade) && void 0 !== jW ? jW : 0) / WW.opMs,
      zW = Math.min(...(null !== (pW = WW.fuels) && void 0 !== pW ? pW : []).map((FF => vp[FF]))) / 1e3,
      CW = fj["Volt Engine"],
      qW = 1e3 * (null !== (HW = CW.powerMade) && void 0 !== HW ? HW : 0) / CW.opMs,
      gW = vp[null !== (oW = null === (vW = CW.fuels) || void 0 === vW ? void 0 : vW[0]) && void 0 !== oW ? oW : ""] / 1e3;

    function iW(FF) {
      let {
        item: jF,
        label: pF,
        value: HF,
        note: oF,
        dim: vF
      } = FF;
      return (0, Dv.jsxs)("li", {
        className: bo()("Baf2PowerRow", {
          Dim: vF
        }),
        children: [(0, Dv.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Dv.jsx)(Io.c, {
            itemName: jF,
            amount: 0
          })
        }), (0, Dv.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Dv.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: pF
          }), oF && (0, Dv.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: oF
          })]
        }), (0, Dv.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: HF
        })]
      })
    }

    function lW(FF, jF, pF, HF) {
      var oF;
      const vF = void 0 === HF ? fj[FF] : function(FF, jF) {
          if (null === jF) return FF;
          let pF = wF.get(jF);
          return pF || (pF = {
            ...FF,
            powerPerOp: SF(FF, jF),
            farmMob: jF
          }, wF.set(jF, pF)), pF
        }(fj[FF], HF),
        WF = jF && vF.couplable ? Uj(vF, pF) : vF;
      return 1e3 * (null !== (oF = WF.powerPerOp) && void 0 !== oF ? oF : 0) / WF.opMs
    }

    function sW(FF) {
      var jF, pF, HF, oF, vF, WF, tF, KF;
      let {
        message: zF
      } = FF;
      const {
        t: CF
      } = (0, Qo.C)(), qF = (FF, jF) => CF("buildAFactory2Game:powerPerSecond", {
        rate: sv(FF, jF)
      }), [gF, iF] = zF.baf2PowerGenerators, lF = zF.baf2PowerGeneratorFuel, sF = zF.baf2PowerSunPanels, ZF = null !== (jF = zF.baf2PowerSunShare) && void 0 !== jF ? jF : 1, yF = zF.baf2PowerVaults, JF = zF.baf2PowerUsers, [RF, DF] = null !== (pF = zF.baf2PowerEngines) && void 0 !== pF ? pF : [0, 0], hF = null !== (HF = zF.baf2PowerEngineCells) && void 0 !== HF ? HF : 0, bF = null !== (oF = zF.baf2PowerPads) && void 0 !== oF ? oF : 0, OF = null !== (vF = zF.baf2PowerCharge) && void 0 !== vF ? vF : 0, [YF, XF] = null !== (WF = zF.baf2PowerReactors) && void 0 !== WF ? WF : [0, 0], [QF, mF] = null !== (tF = zF.baf2PowerBatteries) && void 0 !== tF ? tF : [0, 0];
      let IF = CF("buildAFactory2Game:powerEngineCells", {
        amount: String(hF)
      });
      hF > 0 && DF > 0 && (IF = CF("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(hF),
        time: Jv(CF, hF * gW / DF)
      }));
      let MF = CF("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(lF)
      });
      lF > 0 && iF > 0 && (MF = CF("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(lF),
        time: Jv(CF, lF * zW / iF)
      }));
      const TF = gF + RF + sF + YF;
      return (0, Dv.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Dv.jsxs)("section", {
          children: [(0, Dv.jsxs)("h3", {
            children: [CF("buildAFactory2Game:powerMaking"), (0, Dv.jsx)("span", {
              children: qF(zF.baf2PowerMadePerS, "+")
            })]
          }), (0, Dv.jsxs)("ul", {
            children: [0 === TF && (0, Dv.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: CF("buildAFactory2Game:powerNoMakers")
            }), gF > 0 && (0, Dv.jsx)(iW, {
              item: "Generator",
              label: `${(0,jv.c)(CF,"Generator")} \xd7${gF}`,
              note: `${CF("buildAFactory2Game:powerRunning",{amount:String(iF)})} \xb7 ${MF}`,
              value: qF(iF * KW, "+"),
              dim: 0 === iF
            }), RF > 0 && (0, Dv.jsx)(iW, {
              item: "Volt Engine",
              label: `${(0,jv.c)(CF,"Volt Engine")} \xd7${RF}`,
              note: `${CF("buildAFactory2Game:powerRunning",{amount:String(DF)})} \xb7 ${IF}`,
              value: qF(DF * qW, "+"),
              dim: 0 === DF
            }), sF > 0 && (0, Dv.jsx)(iW, {
              item: "Solar Panel",
              label: `${(0,jv.c)(CF,"Solar Panel")} \xd7${sF}`,
              note: CF(ZF < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: qF(4 * sF * ZF, "+")
            }), YF > 0 && (0, Dv.jsx)(iW, {
              item: "Reactor Frame",
              label: `${CF("buildAFactory2Game:powerReactors")} \xd7${YF}`,
              note: CF("buildAFactory2Game:powerRunning", {
                amount: String(XF)
              }),
              value: qF(null !== (KF = zF.baf2PowerReactorPerS) && void 0 !== KF ? KF : 0, "+"),
              dim: 0 === XF
            })]
          })]
        }), (0, Dv.jsxs)("section", {
          children: [(0, Dv.jsxs)("h3", {
            children: [CF("buildAFactory2Game:powerStorage"), (0, Dv.jsx)("span", {
              children: kF(zF.baf2PowerCap)
            })]
          }), (yF > 0 || QF > 0) && (0, Dv.jsxs)("ul", {
            children: [yF > 0 && (0, Dv.jsx)(iW, {
              item: "Charge Vault",
              label: `${(0,jv.c)(CF,"Charge Vault")} \xd7${yF}`,
              value: `+${kF(8e3*yF)}`
            }), QF > 0 && (0, Dv.jsx)(iW, {
              item: "Battery Cell",
              label: `${CF("buildAFactory2Game:powerBatteries")} \xd7${QF}`,
              value: `+${kF(mF)}`
            })]
          })]
        }), (0, Dv.jsxs)("section", {
          children: [(0, Dv.jsxs)("h3", {
            children: [CF("buildAFactory2Game:powerUsing"), (0, Dv.jsx)("span", {
              children: qF(zF.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Dv.jsxs)("ul", {
            children: [0 === JF.length && 0 === bF && 0 === OF && (0, Dv.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: CF("buildAFactory2Game:powerNoUsers")
            }), JF.map((FF => {
              let [jF, pF, HF, oF, vF = 1, WF] = FF, tF = pF ? CF(tW[vF - 1], {
                name: (0, jv.c)(CF, jF)
              }) : (0, jv.c)(CF, jF);
              return void 0 !== WF && (tF = CF("buildAFactory2Game:powerFarmName", {
                name: tF,
                mob: CF(UF(WF))
              })), (0, Dv.jsx)(iW, {
                item: jF,
                label: `${tF} \xd7${HF}`,
                note: CF("buildAFactory2Game:powerRunning", {
                  amount: String(oF)
                }),
                value: oF > 0 ? qF(oF * lW(jF, pF, vF, WF), "\u2212") : CF("buildAFactory2Game:powerIdle"),
                dim: 0 === oF
              }, `${jF}|${pF}|${vF}|${WF}`)
            })), bF > 0 && (0, Dv.jsx)(iW, {
              item: "Charging Pad",
              label: `${(0,jv.c)(CF,"Charging Pad")} \xd7${bF}`,
              value: CF("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), OF > 0 && (0, Dv.jsx)(iW, {
              item: "Homestead Core",
              label: CF("buildAFactory2Game:powerCharge"),
              value: qF(OF, "\u2212")
            }), zF.baf2PowerStarved > 0 && (0, Dv.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Dv.jsx)(mo.e, {
                name: "triangle-exclamation"
              }), CF("buildAFactory2Game:powerStarved", {
                amount: String(zF.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var ZW = pF(5687),
      yW = pF(1665);
    class JW {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(FF) {
        this.message = FF;
        for (const jF of this.listeners) jF()
      }
      get() {
        return this.message
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }
    class RW extends JW {}

    function DW(FF, jF) {
      const pF = () => {
          const pF = FF.get();
          if (!pF || !jF) return pF;
          const [HF, oF, vF] = pF.baf2PowerAt;
          return HF === jF[0] && oF === jF[1] && vF === jF[2] ? pF : null
        },
        [oF, vF] = (0, HF.useState)(pF);
      return (0, HF.useEffect)((() => (vF(pF()), FF.subscribe((() => {
        vF(pF())
      })))), [FF, ...null !== jF && void 0 !== jF ? jF : []]), oF
    }

    function hW(FF) {
      return {
        stored: FF.baf2PowerStored,
        cap: FF.baf2PowerCap,
        madePerS: FF.baf2PowerMadePerS,
        usedPerS: FF.baf2PowerUsedPerS
      }
    }

    function bW(FF) {
      let {
        stored: jF,
        cap: pF
      } = FF;
      return (0, Dv.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Dv.jsx)("div", {
          style: {
            width: `${Math.min(100,100*jF/Math.max(1,pF))}%`
          }
        })
      })
    }

    function OW(FF) {
      let {
        figures: jF,
        labelled: pF = !1
      } = FF;
      const {
        t: HF
      } = (0, Qo.C)(), oF = jF.madePerS - jF.usedPerS, {
        text: vF,
        draining: WF
      } = function(FF, jF) {
        let {
          stored: pF,
          cap: HF,
          madePerS: oF,
          usedPerS: vF
        } = jF;
        const WF = oF - vF;
        return pF >= HF ? {
          text: FF("buildAFactory2Game:powerFull"),
          draining: !1
        } : WF > .05 ? {
          text: FF("buildAFactory2Game:powerFullIn", {
            time: Jv(FF, (HF - pF) / WF)
          }),
          draining: !1
        } : WF < -.05 ? {
          text: FF("buildAFactory2Game:powerEmptyIn", {
            time: Jv(FF, pF / -WF)
          }),
          draining: !0
        } : {
          text: FF("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(HF, jF);
      return (0, Dv.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Dv.jsx)(bW, {
          stored: jF.stored,
          cap: jF.cap
        }), (0, Dv.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Dv.jsx)("span", {
            children: HF(pF ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: kF(jF.stored),
              cap: kF(jF.cap)
            })
          }), (0, Dv.jsxs)("span", {
            className: bo()("Baf2PowerNet", {
              Draining: WF
            }),
            children: [HF("buildAFactory2Game:powerPerSecond", {
              rate: sv(Math.abs(oF), oF < 0 ? "\u2212" : "+")
            }), " \xb7 ", vF]
          })]
        })]
      })
    }

    function YW(FF) {
      let {
        stored: jF,
        cap: pF,
        rates: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)();
      return HF ? (0, Dv.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Dv.jsx)(OW, {
          figures: {
            stored: jF,
            cap: pF,
            madePerS: HF[0],
            usedPerS: HF[1]
          },
          labelled: !0
        })
      }) : (0, Dv.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Dv.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Dv.jsx)(bW, {
            stored: jF,
            cap: pF
          }), (0, Dv.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Dv.jsx)("span", {
              children: oF("buildAFactory2Game:powerStoredLabelled", {
                stored: kF(jF),
                cap: kF(pF)
              })
            })
          })]
        })
      })
    }

    function XW(FF) {
      let {
        store: jF,
        close: pF
      } = FF;
      const {
        t: HF
      } = (0, Qo.C)(), oF = DW(jF);
      return (0, Dv.jsx)(ZW.b, {
        close: pF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Dv.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              children: [(0, Dv.jsx)("h2", {
                id: "baf2PowerTitle",
                children: HF("buildAFactory2Game:powerTitle")
              }), (0, Dv.jsx)("p", {
                children: HF("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Dv.jsx)(yW.h, {
              onClick: pF
            })]
          }), oF && (0, Dv.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Dv.jsx)(OW, {
              figures: hW(oF)
            }), (0, Dv.jsx)(sW, {
              message: oF
            })]
          })]
        })
      })
    }

    function QW(FF) {
      var jF;
      let {
        kind: pF,
        def: oF,
        SH: vF,
        power: WF,
        stored: tF,
        cap: KF
      } = FF;
      const {
        t: zF
      } = (0, Qo.C)(), CF = DW(WF, vF), [qF, gF] = (0, HF.useState)(!1);
      return (0, Dv.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Dv.jsx)(Pv, {
          kind: pF,
          def: oF,
          input: null,
          tier: null !== (jF = null === CF || void 0 === CF ? void 0 : CF.baf2PowerTier) && void 0 !== jF ? jF : 1
        }), (0, Dv.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: zF("buildAFactory2Game:powerTitle")
        }), CF && (0, Dv.jsx)(OW, {
          figures: hW(CF)
        }), !CF && (0, Dv.jsx)(YW, {
          stored: tF,
          cap: KF,
          rates: null
        }), CF && (0, Dv.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            gF(!qF)
          },
          "aria-expanded": qF,
          children: zF(qF ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), CF && qF && (0, Dv.jsx)(sW, {
          message: CF
        })]
      })
    }
    const mW = 2500,
      IW = 17500,
      MW = `${hF} `;
    const TW = ["plan", "throttle"];

    function LW(FF) {
      if (FF.startsWith(`${Qj} `)) return FF.slice(0, FF.lastIndexOf(" "));
      const jF = FF.split(" ");
      return jF[0] === Cj && TW.includes(jF[4]) ? jF.slice(0, 5).join(" ") : null
    }
    class xW {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = FF, this.now = jF, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.QtF = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = jF()
      }
      enqueue(FF) {
        this.queue(FF, this.nextTicket());
        const jF = this.QtF + this.pending.length;
        return this.flush(), jF
      }
      track(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pF = this.nextTicket();
        if (!jF.urgent) return this.queue(FF, pF), this.flush(), pF;
        const {
          supersedes: HF
        } = jF;
        for (let vF = this.pending.length - 1; vF >= this.urgent; vF--) {
          const jF = this.pending[vF];
          (jF.command === FF || null !== HF && void 0 !== HF && HF(jF.command)) && (this.pending.splice(vF, 1), this.markLeft(jF.tickets))
        }
        const oF = this.pending.findIndex((jF => {
          let {
            command: pF
          } = jF;
          return pF === FF
        }));
        return -1 !== oF ? this.pending[oF].tickets.push(pF) : (this.pending.splice(this.urgent, 0, {
          command: FF,
          tickets: [pF]
        }), this.urgent += 1), this.flush(), pF
      }
      leftAt(FF) {
        const jF = this.leftTimes.get(FF);
        return void 0 !== jF ? jF : this.pending.some((jF => {
          let {
            tickets: pF
          } = jF;
          return pF.includes(FF)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let FF = !0;
        return () => {
          FF && (FF = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(FF) {
        var jF;
        return (null === (jF = this.pending.at(-1)) || void 0 === jF ? void 0 : jF.command) === FF
      }
      sent() {
        return this.QtF
      }
      clear() {
        for (const {
            tickets: FF
          }
          of this.pending) this.markLeft(FF);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(FF) {
        const jF = this.now();
        for (const pF of FF) this.leftTimes.set(pF, jF);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(FF, jF) {
        const pF = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === pF || void 0 === pF ? void 0 : pF.command) === FF) return void(! function(FF) {
          return FF === bF || FF.startsWith(`${DF} `) || FF.startsWith(`${nF} `)
        }(FF) ? pF.tickets.push(jF) : (this.pending.pop(), this.markLeft([...pF.tickets, jF])));
        const HF = void 0 === pF ? null : zj(pF.command, FF);
        if (null !== HF && void 0 !== pF) return pF.command = HF, void pF.tickets.push(jF);
        const oF = LW(FF);
        if (null !== oF && void 0 !== pF && LW(pF.command) === oF) return pF.command = FF, void pF.tickets.push(jF);
        if (null !== pF && void 0 !== pF && pF.command.startsWith(MW) && FF.startsWith(MW)) {
          const HF = FF.slice(MW.length);
          if (pF.command.slice(MW.length).split(",").includes(HF)) return void pF.tickets.push(jF);
          const oF = `${pF.command},${HF}`;
          if (oF.length <= 119) return pF.command = oF, void pF.tickets.push(jF)
        }
        this.pending.push({
          command: FF,
          tickets: [jF]
        })
      }
      flush() {
        const FF = this.now();
        for (this.tokens = Math.min(5, this.tokens + (FF - this.refilledAt) / mW), this.refilledAt = FF; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.QtF += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: FF,
            tickets: jF
          } = this.pending.shift();
          this.markLeft(jF), this.send(FF)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * mW)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class fW {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new xW(FF, jF)
      }
      send(FF) {
        return this.queue.enqueue(FF)
      }
      sent() {
        return this.queue.sent()
      }
      track(FF, jF) {
        return this.queue.track(FF, jF)
      }
      leftAt(FF) {
        return this.queue.leftAt(FF)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(FF) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = jF, this.send(FF), this.islandEdits.count
      }
      syncIslandEdits(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: pF
        } = this, HF = jF - pF.lastAtMs < IW;
        pF.count = HF ? Math.max(pF.count, FF) : FF
      }
      clear() {
        this.queue.clear()
      }
    }
    const aW = (0, HF.createContext)(null);

    function VW() {
      const FF = (0, HF.useContext)(aW);
      if (!FF) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return FF
    }

    function EW(FF, jF) {
      return null !== jF && void 0 !== jF ? jF : 1 === FF
    }

    function dW(FF, jF) {
      return FF.every((FF => {
        var pF;
        let [HF, , oF] = FF;
        return !EW(oF, null === (pF = jF.get(HF)) || void 0 === pF ? void 0 : pF.Wq)
      }))
    }

    function nW(FF, jF, pF) {
      if (0 === FF.size) return FF;
      const HF = new Map(FF);
      for (const [oF, vF] of FF) {
        const FF = jF.find((FF => {
          let [jF] = FF;
          return jF === oF
        }));
        (!FF || vF.Wq === (1 === FF[2]) || vF.atMs < pF) && HF.delete(oF)
      }
      return HF
    }

    function BW(FF) {
      var jF;
      let {
        SH: pF,
        input: oF,
        drops: vF,
        seconds: WF
      } = FF;
      const {
        t: tF
      } = (0, Qo.C)(), KF = VW(), [zF, CF] = (0, HF.useState)(new Map);
      (0, HF.useEffect)((() => {
        vF && CF((FF => nW(FF, vF, Date.now() - IW)))
      }), [vF]), (0, HF.useEffect)((() => {
        const FF = function(FF, jF) {
          let pF = null;
          for (const {
              atMs: HF
            }
            of FF.values()) pF = null === pF ? HF : Math.min(pF, HF);
          return null === pF ? null : pF + jF
        }(zF, IW);
        if (null === FF || !vF) return;
        const jF = setTimeout((() => {
          CF((FF => nW(FF, vF, Date.now() - IW)))
        }), Math.max(0, FF - Date.now()) + 1);
        return () => {
          clearTimeout(jF)
        }
      }), [zF, vF]);
      const qF = eF(oF),
        gF = null !== qF && null !== vF && dW(vF, zF),
        iF = function(FF, jF, pF) {
          return null === FF || null === jF || dW(jF, pF) ? 0 : dF[VF[FF]]
        }(qF, vF, zF);
      return (0, Dv.jsxs)(Iv, {
        title: tF("buildAFactory2Game:farmDropsTitle", {
          seconds: WF
        }),
        count: null !== (jF = null === vF || void 0 === vF ? void 0 : vF.length) && void 0 !== jF ? jF : 0,
        children: [iF > 0 && (0, Dv.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: tF("buildAFactory2Game:farmDropsPower", {
            power: String(iF)
          })
        }), (null === qF || !vF) && (0, Dv.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: tF("buildAFactory2Game:farmDropsEmpty")
        }), gF && (0, Dv.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: tF("buildAFactory2Game:farmDropsAllVoided")
        }), null !== qF && (null === vF || void 0 === vF ? void 0 : vF.map((FF => {
          var jF;
          let [HF, oF, vF] = FF;
          const WF = oF < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            qF = EW(vF, null === (jF = zF.get(HF)) || void 0 === jF ? void 0 : jF.Wq);
          return (0, Dv.jsxs)("li", {
            className: bo()("Baf2Recipe Baf2FarmDrop", {
              Voided: !qF
            }),
            children: [(0, Dv.jsx)(Ov, {
              item: HF,
              amount: 1
            }), (0, Dv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jv.c)(tF, HF)
            }), (0, Dv.jsx)("span", {
              className: "Baf2FarmRate",
              children: tF(WF, {
                amount: String(oF)
              })
            }), (0, Dv.jsx)("button", {
              type: "button",
              className: bo()("Baf2FarmToggle SmallTextBold", {
                Kept: qF
              }),
              "aria-pressed": qF,
              onClick: () => {
                CF(new Map(zF).set(HF, {
                  Wq: !qF,
                  atMs: Date.now()
                })), KF.send(function(FF, jF, pF, HF) {
                  return `${nF} ${FF} ${jF} ${pF} ${HF}`
                }(pF[0], pF[1], pF[2], HF))
              },
              children: tF(qF ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, HF)
        })))]
      })
    }
    var AW;
    const UW = String(null !== (AW = fj.Synthesizer.waterPerOp) && void 0 !== AW ? AW : 0);

    function eW(FF) {
      let {
        SH: jF,
        taught: pF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), vF = VW(), [WF, tF] = (0, HF.useState)(null);
      (0, HF.useEffect)((() => {
        null !== WF && pF === WF && tF(null)
      }), [WF, pF]);
      const KF = null !== WF && void 0 !== WF ? WF : pF;
      let zF = oF("buildAFactory2Game:synthPick");
      return null !== KF && (zF = oF("buildAFactory2Game:synthGrows", {
        name: (0, jv.c)(oF, KF),
        input: (0, jv.c)(oF, Oj),
        water: UW
      })), (0, Dv.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Dv.jsx)("div", {
          className: bo()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === KF
          }),
          children: zF
        }), (0, Dv.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Yj.map(((FF, pF) => {
            const HF = (0, jv.c)(oF, FF),
              WF = FF === KF;
            return (0, Dv.jsx)("li", {
              children: (0, Dv.jsx)("button", {
                type: "button",
                className: bo()("Baf2SynthTile", {
                  Selected: WF
                }),
                title: HF,
                "aria-label": HF,
                "aria-pressed": WF,
                onClick: () => {
                  WF || (tF(FF), vF.send(`${Qj} ${jF[0]} ${jF[1]} ${jF[2]} ${pF}`))
                },
                children: (0, Dv.jsx)(Io.c, {
                  itemName: FF,
                  amount: 0
                })
              })
            }, FF)
          }))
        })]
      })
    }
    const GW = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function SW(FF) {
      let {
        kind: jF,
        tier: pF,
        coupled: HF,
        level: oF,
        slot: vF
      } = FF;
      const {
        t: WF
      } = (0, Qo.C)(), KF = rF(Vj);
      if (!HF && null !== pF && pF < KF) return (0, Dv.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Dv.jsx)(mo.e, {
            name: "lock"
          })
        }), (0, Dv.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: WF("buildAFactory2Game:upgradeLocked")
        }), (0, Dv.jsx)("span", {
          className: "Baf2TierTag",
          children: WF("buildAFactory2Game:tierTag", {
            tier: String(KF)
          })
        })]
      });
      const zF = function(FF, jF) {
          if (tF() && "Crusher" !== FF && null !== jF) {
            if (wW(dj, jF)) return {
              item: dj,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (wW(Ej, jF)) return {
              item: Ej,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Vj,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(jF, pF),
        CF = WF(HF ? GW[oF - 1] : zF.emptyKey),
        qF = null !== pF ? function(FF, jF, pF, HF) {
          if (!tF() || !pF || "Crusher" === FF || jF < 10) return null;
          const oF = rF(dj);
          if (HF < 3 && oF > 1 && (2 === HF || jF >= oF)) return {
            tier: oF,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const vF = rF(Ej);
          if (1 === HF && vF > 1) return {
            tier: vF,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(jF, pF, HF, oF) : null;
      return (0, Dv.jsxs)("div", {
        className: bo()("Baf2UpgradeSocket", {
          Fitted: HF
        }),
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [HF && vF, !HF && (0, Dv.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Dv.jsx)(Io.c, {
              itemName: zF.item,
              amount: 0
            })
          })]
        }), (0, Dv.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Dv.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: WF("buildAFactory2Game:upgradeTitle")
          }), (0, Dv.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: CF
          }), HF && oF >= 2 && "Crusher" === jF && (0, Dv.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: WF("buildAFactory2Game:couplerCrusherHint")
          }), qF && null !== pF && pF < qF.tier && (0, Dv.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Dv.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Dv.jsx)(mo.e, {
                name: "lock"
              })
            }), WF(qF.lockedKey), (0, Dv.jsx)("span", {
              className: "Baf2TierTag",
              children: WF("buildAFactory2Game:tierTag", {
                tier: String(qF.tier)
              })
            })]
          }), qF && null !== pF && pF >= qF.tier && (0, Dv.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: WF(qF.nextKey)
          })]
        })]
      })
    }

    function wW(FF, jF) {
      const pF = rF(FF);
      return pF > 1 && jF >= pF
    }
    var cW = pF(39362);
    const uW = (0, PF.L)(fj.Condenser, fj.Condenser.fluidMade),
      rW = .05;
    class kW extends JW {}

    function PW(FF) {
      return sv(FF, "")
    }

    function NW(FF, jF, pF) {
      return FF(jF ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: pF
      })
    }

    function Ft(FF, jF, pF, HF) {
      return pF <= rW && HF <= rW ? null : HF <= rW || pF <= rW ? NW(FF, jF, HF <= rW ? sv(pF, "+") : sv(HF, "\u2212")) : FF(jF ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: PW(pF),
        used: PW(HF)
      })
    }

    function jt(FF, jF) {
      return Math.min(100, 100 * FF / Math.max(1, jF))
    }

    function pt(FF) {
      let {
        stored: jF,
        cap: pF,
        netPerS: HF,
        rates: oF,
        cryo: vF
      } = FF;
      const {
        t: WF
      } = (0, Qo.C)(), tF = function(FF, jF, pF, HF) {
        return pF <= 0 ? FF("buildAFactory2Game:waterNoStorage") : jF >= pF ? FF("buildAFactory2Game:powerFull") : HF > rW ? FF("buildAFactory2Game:powerFullIn", {
          time: Jv(FF, (pF - jF) / HF)
        }) : HF < -.05 ? jF <= 0 ? FF("buildAFactory2Game:waterEmpty") : FF("buildAFactory2Game:powerEmptyIn", {
          time: Jv(FF, jF / -HF)
        }) : FF("buildAFactory2Game:powerSteady")
      }(WF, jF, pF, HF), KF = pF > 0 && jF < pF && Math.abs(HF) <= rW, zF = WF(vF ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), CF = null !== oF ? `${oF} \xb7 ${tF}` : KF ? zF : `${zF} \xb7 ${tF}`;
      return (0, Dv.jsxs)(Dv.Fragment, {
        children: [(0, Dv.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Dv.jsx)("div", {
            style: {
              width: `${jt(jF,pF)}%`
            }
          })
        }), (0, Dv.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Dv.jsx)("span", {
            children: pF > 0 && WF("buildAFactory2Game:powerStored", {
              stored: (0, PF.Y)(jF),
              cap: (0, PF.Y)(pF)
            })
          }), (0, Dv.jsx)("span", {
            className: bo()("Baf2WaterNet", {
              Draining: HF < -.05
            }),
            children: CF
          })]
        })]
      })
    }

    function Ht(FF) {
      let {
        water: jF,
        at: pF,
        side: HF = null
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), vF = VW(), [WF, tF, KF] = jF;
      return (0, Dv.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Dv.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: oF(null === HF ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${HF}`)
          }), (0, Dv.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              vF.send(`${PF.G} ${pF[0]} ${pF[1]} ${pF[2]}${"cryoOut"===HF?" cryo":""}`)
            },
            children: oF("buildAFactory2Game:waterDetails")
          })]
        }), (0, Dv.jsx)(pt, {
          stored: WF,
          cap: tF,
          netPerS: KF,
          rates: NW(oF, "cryoOut" === HF, sv(Math.abs(KF), KF < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === HF
        })]
      })
    }

    function ot(FF, jF) {
      var pF, HF, oF;
      const vF = !0 === jF.baf2WaterCryo,
        WF = null !== (pF = null === (HF = jF.baf2WaterMakers.find((FF => FF[0] === (vF ? PF.c : "Condenser")))) || void 0 === HF ? void 0 : HF[1]) && void 0 !== pF ? pF : 0,
        tF = [],
        KF = (jF, pF, HF) => {
          jF > 0 && tF.push(FF(1 === jF ? pF : HF, {
            count: String(jF)
          }))
        };
      return vF ? KF(WF, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : KF(WF, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), KF(null !== (oF = jF.baf2WaterPipes) && void 0 !== oF ? oF : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), KF(jF.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), tF.join(" \xb7 ")
    }

    function vt(FF, jF) {
      if (!0 === jF.baf2WaterCryo) return function(FF, jF) {
        const pF = fj[PF.c];
        switch (jF.baf2WaterThis) {
          case "pipe":
            return {
              text: FF("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var HF;
            const [oF, vF] = null !== (HF = jF.baf2WaterThisRates) && void 0 !== HF ? HF : [(0, PF.L)(pF, pF.cryoMade), (0, PF.L)(pF, pF.powerPerOp)];
            return !0 === jF.baf2WaterDriven ? {
              text: FF("buildAFactory2Game:cryoThisMixerDriven", {
                rate: PW(oF)
              }),
              bad: !1
            } : {
              text: FF("buildAFactory2Game:cryoThisMixer", {
                rate: PW(oF),
                power: PW(vF)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: FF("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(FF, jF);
      const pF = !0 === jF.baf2WaterDriven,
        HF = fj.Condenser;
      switch (jF.baf2WaterThis) {
        case "pipe":
          return {
            text: FF("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: FF("buildAFactory2Game:waterThisTank", {
              tank: (0, PF.Y)(PF.t),
              cap: (0, PF.Y)(jF.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var oF;
          const [vF, WF] = null !== (oF = jF.baf2WaterThisRates) && void 0 !== oF ? oF : [uW, (0, PF.L)(HF, HF.powerPerOp)];
          return pF ? {
            text: FF("buildAFactory2Game:waterThisCondenserDriven", {
              rate: PW(vF)
            }),
            bad: !1
          } : {
            text: FF("buildAFactory2Game:waterThisCondenser", {
              rate: PW(vF),
              power: PW(WF)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: FF("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Wt(FF, jF) {
      const pF = jF.baf2WaterMakers.some((FF => !0 === FF[5]));
      if (!0 === jF.baf2WaterCryo) {
        const HF = jF.baf2WaterUsedPerS - jF.baf2WaterMadePerS,
          oF = pF || HF <= rW ? 0 : (0, PF.J)(HF);
        return 0 === oF ? null : oF > 1 ? FF("buildAFactory2Game:cryoNextMixers", {
          mixers: String(oF)
        }) : FF("buildAFactory2Game:cryoNextOne")
      }
      const HF = pF ? null : function(FF, jF) {
        const pF = jF - FF;
        return pF <= rW ? null : Math.ceil(pF / uW)
      }(jF.baf2WaterMadePerS, jF.baf2WaterUsedPerS);
      return null === HF ? null : HF > 1 ? FF("buildAFactory2Game:waterNextCondensers", {
        condensers: String(HF)
      }) : FF("buildAFactory2Game:waterNextOne")
    }

    function tt(FF) {
      let {
        item: jF,
        label: pF,
        note: HF,
        value: oF,
        dim: vF,
        bad: WF
      } = FF;
      return (0, Dv.jsxs)("li", {
        className: bo()("Baf2WaterRow", {
          Dim: vF,
          Bad: WF
        }),
        children: [(0, Dv.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Dv.jsx)(Io.c, {
            itemName: jF,
            amount: 0
          })
        }), (0, Dv.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Dv.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: pF
          }), HF && (0, Dv.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: HF
          })]
        }), (0, Dv.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: oF
        })]
      })
    }

    function Kt(FF) {
      return cW.n[FF] ? FF : "Reactor Port"
    }

    function zt(FF) {
      let {
        message: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)(), HF = !0 === jF.baf2WaterCryo, oF = (FF, jF) => NW(pF, HF, sv(FF, jF));
      return (0, Dv.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Dv.jsxs)("section", {
          children: [(0, Dv.jsxs)("h3", {
            children: [pF("buildAFactory2Game:waterMakes"), (0, Dv.jsx)("span", {
              children: oF(jF.baf2WaterMadePerS, "+")
            })]
          }), (0, Dv.jsxs)("ul", {
            children: [0 === jF.baf2WaterMakers.length && (0, Dv.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: pF(HF ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), jF.baf2WaterMakers.map((FF => {
              let [jF, HF, vF, WF, tF, KF] = FF;
              const zF = pF("buildAFactory2Game:powerRunning", {
                amount: String(vF)
              });
              let CF = tF > 0 ? pF("buildAFactory2Game:waterMakerPower", {
                running: zF,
                power: PW(tF)
              }) : zF;
              return KF && (CF = pF(0 === vF && WF <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Dv.jsx)(tt, {
                item: jF,
                label: `${(0,jv.c)(pF,jF)} \xd7${HF}`,
                note: CF,
                value: vF > 0 || KF && WF > 0 ? oF(WF, "+") : pF("buildAFactory2Game:powerIdle"),
                dim: 0 === vF && !KF,
                bad: KF
              }, jF)
            }))]
          })]
        }), (0, Dv.jsxs)("section", {
          children: [(0, Dv.jsxs)("h3", {
            children: [pF("buildAFactory2Game:waterUses"), (0, Dv.jsx)("span", {
              children: oF(jF.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Dv.jsxs)("ul", {
            children: [0 === jF.baf2WaterUsers.length && (0, Dv.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: pF(HF ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), jF.baf2WaterUsers.map((FF => {
              let [jF, HF, vF, WF] = FF;
              const tF = cW.n[jF] ? (0, jv.c)(pF, jF) : jF;
              return (0, Dv.jsx)(tt, {
                item: Kt(jF),
                label: HF > 1 ? `${tF} \xd7${HF}` : tF,
                note: WF ? pF("buildAFactory2Game:waterPortFirst") : void 0,
                value: vF > 0 ? oF(vF, "\u2212") : pF("buildAFactory2Game:powerIdle"),
                dim: 0 === vF
              }, jF)
            }))]
          })]
        })]
      })
    }

    function Ct(FF) {
      var jF, pF, oF, vF, WF;
      let {
        store: tF,
        close: KF
      } = FF;
      const {
        t: zF
      } = (0, Qo.C)(), CF = function(FF) {
        const [jF, pF] = (0, HF.useState)((() => FF.get()));
        return (0, HF.useEffect)((() => (pF(FF.get()), FF.subscribe((() => {
          pF(FF.get())
        })))), [FF]), jF
      }(tF), qF = null !== (jF = null === CF || void 0 === CF ? void 0 : CF.baf2WaterStored) && void 0 !== jF ? jF : 0, gF = null !== (pF = null === CF || void 0 === CF ? void 0 : CF.baf2WaterCap) && void 0 !== pF ? pF : 0, iF = null !== (oF = null === CF || void 0 === CF ? void 0 : CF.baf2WaterMadePerS) && void 0 !== oF ? oF : 0, lF = null !== (vF = null === CF || void 0 === CF ? void 0 : CF.baf2WaterUsedPerS) && void 0 !== vF ? vF : 0, sF = null !== (WF = null === CF || void 0 === CF ? void 0 : CF.baf2WaterNetPerS) && void 0 !== WF ? WF : iF - lF, ZF = CF && vt(zF, CF), yF = CF && Wt(zF, CF), JF = !0 === (null === CF || void 0 === CF ? void 0 : CF.baf2WaterCryo);
      return (0, Dv.jsx)(ZW.b, {
        close: KF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Dv.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== CF && gF <= 0 ? (0, Dv.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Dv.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Dv.jsx)(Io.c, {
                  itemName: JF ? lp.f : PF.m,
                  amount: 0
                })
              }), (0, Dv.jsxs)("div", {
                children: [(0, Dv.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: zF(JF ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), CF && (0, Dv.jsx)("p", {
                  children: ot(zF, CF)
                })]
              })]
            }), (0, Dv.jsx)(yW.h, {
              onClick: KF
            })]
          }), CF && ZF && (0, Dv.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Dv.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Dv.jsx)(pt, {
                stored: qF,
                cap: gF,
                netPerS: sF,
                cryo: JF,
                rates: Ft(zF, JF, iF, lF)
              })
            }), (0, Dv.jsx)("div", {
              className: bo()("Baf2WaterThis", {
                Bad: ZF.bad
              }),
              children: ZF.text
            }), CF.baf2WaterDriven && (0, Dv.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Dv.jsx)(mo.e, {
                name: "bolt"
              }), zF(JF ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), yF && (0, Dv.jsx)("p", {
              className: "Baf2WaterNext",
              children: yF
            }), (0, Dv.jsx)(zt, {
              message: CF
            })]
          })]
        })
      })
    }
    class qt {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(FF, jF) {
        const pF = this.get(FF);
        pF && null === jF.opLeftMs && null === jF.fuelLeftMs && jF.status === pF.status ? jF = {
          ...jF,
          opLeftMs: pF.opLeftMs,
          fuelLeftMs: pF.fuelLeftMs,
          burning: pF.burning
        } : this.updates++, this.pos = FF, this.view = jF;
        for (const HF of this.listeners) HF()
      }
      get(FF) {
        return null !== this.pos && this.pos[0] === FF[0] && this.pos[1] === FF[1] && this.pos[2] === FF[2] ? this.view : null
      }
      forget(FF) {
        null !== this.get(FF) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function gt(FF, jF, pF, HF) {
      return "noFuel" === jF && HF && !op(fj[FF]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === jF && !0 === (null === pF || void 0 === pF ? void 0 : pF.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === jF && !0 === (null === pF || void 0 === pF ? void 0 : pF.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === jF && !0 === (null === pF || void 0 === pF ? void 0 : pF.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === jF && !0 === (null === pF || void 0 === pF ? void 0 : pF.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : it(jF, pF) ? "buildAFactory2Game:machineStatus_noInputShort" : function(FF, jF) {
        const pF = fj[FF];
        if ("noFuel" === jF && void 0 !== pF.fuels) return op(pF) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (pF.mobFarm && ("noInput" === jF || "badInput" === jF)) return `buildAFactory2Game:machineStatus_${jF}MobFarm`;
        if ("outputFull" === jF && (void 0 !== pF.table || pF.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === jF && wj(pF)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== pF.cryoMade && ("noInput" === jF || "noOutlet" === jF || "fluidFull" === jF)) return `buildAFactory2Game:machineStatus_${jF}Mixer`;
        return `buildAFactory2Game:machineStatus_${jF}`
      }(FF, jF)
    }

    function it(FF, jF) {
      return "noInput" === FF && null !== jF && void 0 !== jF && jF.input && jF.inputShort ? {
        input: jF.input,
        short: jF.inputShort
      } : null
    }

    function lt(FF) {
      return Oo(FF) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== FF.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function st(FF) {
      const jF = (0, fF.De)(FF);
      return `Baf2Pane Baf2Pane${jF.charAt(0).toUpperCase()}${jF.slice(1)}`
    }

    function Zt(FF, jF) {
      const [pF, oF] = (0, HF.useState)((() => FF.get(jF)));
      return (0, HF.useEffect)((() => {
        oF(FF.get(jF));
        const pF = FF.subscribe((() => {
          oF(FF.get(jF))
        }));
        return () => {
          pF(), FF.forget(jF)
        }
      }), [FF, ...jF]), pF
    }

    function yt(FF, jF, pF, HF) {
      const oF = fj[FF],
        vF = jF && oF.couplable ? Uj(oF, pF) : oF,
        WF = null !== HF && jp(vF) ? function(FF, jF) {
          var pF;
          return null !== (pF = null !== jF && jp(FF) ? tp[jF] : void 0) && void 0 !== pF ? pF : FF.opMs
        }(vF, Kp(HF)) : vF.opMs;
      return WF === vF.opMs ? vF : {
        ...vF,
        opMs: WF
      }
    }

    function Jt(FF) {
      let {
        running: jF,
        opMs: pF,
        opLeftMs: HF,
        updateCount: oF
      } = FF;
      return (0, Dv.jsx)("div", {
        className: bo()("Baf2MachineProgress", {
          Running: jF
        }),
        children: (0, Dv.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: pF / 1e3 + "s",
            animationDelay: null === HF ? void 0 : (HF - pF) / 1e3 + "s"
          }
        }, oF)
      })
    }

    function Rt(FF) {
      let {
        running: jF,
        leftMs: pF,
        periodMs: HF,
        updateCount: oF
      } = FF;
      const {
        t: vF
      } = (0, Qo.C)(), WF = Math.min(Math.max(null !== pF && void 0 !== pF ? pF : 0, 0), HF), tF = jF && WF > 0, KF = vF("buildAFactory2Game:machineBarFuel");
      return (0, Dv.jsx)("div", {
        className: bo()("Baf2FuelBurn", {
          Draining: tF
        }),
        role: "img",
        title: KF,
        "aria-label": KF,
        children: (0, Dv.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: tF ? {
            animationDuration: HF / 1e3 + "s",
            animationDelay: (WF - HF) / 1e3 + "s"
          } : {
            transform: `scaleY(${WF/HF})`
          }
        }, oF)
      })
    }

    function Dt(FF, jF, pF) {
      let [HF, oF] = pF;
      const vF = 1 !== HF ? Xo(jF) : null;
      return {
        amount: HF,
        have: oF,
        item: FF(vF || (0, jv.b)(jF))
      }
    }

    function ht(FF) {
      return jp(FF) ? "buildAFactory2Game:machineBarMining" : pp(FF) ? "buildAFactory2Game:machineBarCutting" : void 0 !== FF.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function bt(FF) {
      var jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF;
      let {
        kind: DF,
        SH: hF,
        store: bF,
        power: OF,
        renderSlot: YF
      } = FF;
      const {
        t: XF
      } = (0, Qo.C)(), QF = Zt(bF, hF), mF = fj[DF], IF = null !== (jF = null === QF || void 0 === QF ? void 0 : QF.coupled) && void 0 !== jF && jF, MF = null !== (pF = null === QF || void 0 === QF ? void 0 : QF.couplerLevel) && void 0 !== pF ? pF : 1, TF = yt(DF, IF, MF, null !== (HF = null === QF || void 0 === QF || null === (oF = QF.dug) || void 0 === oF ? void 0 : oF.item) && void 0 !== HF ? HF : null), LF = null !== (vF = null === QF || void 0 === QF ? void 0 : QF.status) && void 0 !== vF ? vF : null, xF = null !== (WF = null === QF || void 0 === QF ? void 0 : QF.power) && void 0 !== WF ? WF : null, fF = null !== (tF = null === QF || void 0 === QF ? void 0 : QF.opLeftMs) && void 0 !== tF ? tF : null, aF = null !== (KF = null === QF || void 0 === QF ? void 0 : QF.dug) && void 0 !== KF ? KF : null, VF = null !== aF && jp(mF) ? tp[null !== (zF = Kp(aF.item)) && void 0 !== zF ? zF : ""] : void 0, EF = void 0 === VF ? null : 6e4 / VF, dF = null !== (CF = null === QF || void 0 === QF ? void 0 : QF.powerCap) && void 0 !== CF ? CF : 4e3, nF = null !== (qF = null === QF || void 0 === QF ? void 0 : QF.tier) && void 0 !== qF ? qF : null, BF = void 0 !== TF.powerMade, AF = null !== mF.fuelSlot ? YF(mF.fuelSlot) : null, UF = Aj(mF), eF = !IF && !0 === (null === QF || void 0 === QF ? void 0 : QF.fuelFed), SF = !IF && !0 === (null === QF || void 0 === QF ? void 0 : QF.fuelFeeds), wF = null !== mF.fuelSlot && !IF, cF = null !== (gF = null === QF || void 0 === QF ? void 0 : QF.fuelLeftMs) && void 0 !== gF ? gF : null, uF = function(FF, jF, pF) {
        var HF;
        const oF = null === jF ? void 0 : vp[jF];
        return Math.max(null !== (HF = null !== oF && void 0 !== oF ? oF : pF) && void 0 !== HF ? HF : 0, FF.opMs)
      }(TF, null !== (iF = null === QF || void 0 === QF ? void 0 : QF.burning) && void 0 !== iF ? iF : null, cF), rF = null !== (lF = null === QF || void 0 === QF ? void 0 : QF.fuelKeep) && void 0 !== lF ? lF : null, kF = null === LF ? null : gt(DF, LF, QF, eF), PF = null === LF ? null : it(LF, QF);
      return (0, Dv.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Dv.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: XF((0, jv.b)(DF))
          }), aF && (0, Dv.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [XF("Tree Cutter" === DF ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Dv.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Dv.jsx)(Io.c, {
                itemName: aF.item,
                amount: 0
              })
            }), (0, Dv.jsx)(Mo.d, {
              text: aF.name
            })]
          }), null !== EF && (0, Dv.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: XF("buildAFactory2Game:machineDigsFixed", {
              perMin: String(EF)
            })
          }), (null === QF || void 0 === QF ? void 0 : QF.field) && (0, Dv.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Dv.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Dv.jsx)(Io.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), XF("buildAFactory2Game:machineField", {
              planted: String(QF.field[0]),
              ripe: String(QF.field[1])
            })]
          }), (0, Dv.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Dv.jsxs)("div", {
              className: bo()("Baf2MachineColumn", {
                Baf2Burns: wF
              }),
              children: [null !== TF.inputSlot && (0, Dv.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Dv.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: XF(lt(TF))
                }), YF(TF.inputSlot)]
              }), null !== mF.fuelSlot && !IF && (0, Dv.jsxs)("div", {
                className: bo()("Baf2MachineSlot", {
                  Baf2FuelFed: eF
                }),
                children: [(0, Dv.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [eF && (0, Dv.jsx)(mo.e, {
                    name: "fire"
                  }), XF("buildAFactory2Game:machineFuel")]
                }), (0, Dv.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Dv.jsx)(Rt, {
                    running: "running" === LF,
                    leftMs: cF,
                    periodMs: uF,
                    updateCount: bF.updateCount
                  }), AF]
                })]
              }), null !== mF.fuelSlot && IF && (0, Dv.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Dv.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: XF("buildAFactory2Game:machineFuel")
                }), (0, Dv.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: XF("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": XF("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Dv.jsx)(mo.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Dv.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Dv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: XF(ht(TF))
              }), (0, Dv.jsx)(Jt, {
                running: "running" === LF,
                opMs: TF.opMs,
                opLeftMs: fF,
                updateCount: bF.updateCount
              })]
            }), TF.outputSlots.length > 0 && (0, Dv.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Dv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: XF("buildAFactory2Game:machineOutput")
              }), (0, Dv.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: TF.outputSlots.map((FF => (0, Dv.jsx)("div", {
                  children: YF(FF)
                }, FF)))
              })]
            }), null !== xF && BF && (0, Dv.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Dv.jsx)("div", {
                style: {
                  height: 100 * xF / dF + "%"
                }
              })
            })]
          }), wF && null !== rF && (0, Dv.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Dv.jsx)(mo.e, {
              name: "arrows-rotate"
            }), XF(pp(TF) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(rF)
            })]
          }), (eF || SF) && (0, Dv.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Dv.jsx)(mo.e, {
              name: "fire"
            }), XF(eF ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), mF.couplable && (0, Dv.jsx)(SW, {
            kind: DF,
            tier: nF,
            coupled: IF,
            level: MF,
            slot: UF === mF.fuelSlot ? AF : null !== UF ? YF(UF) : null
          }), null !== xF && !BF && !0 === (null === QF || void 0 === QF ? void 0 : QF.reactorPowered) && (0, Dv.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: XF("buildAFactory2Game:machineReactorPowered")
          }), null !== xF && !BF && !0 !== (null === QF || void 0 === QF ? void 0 : QF.reactorPowered) && (0, Dv.jsx)(YW, {
            stored: xF,
            cap: dF,
            rates: null !== (sF = null === QF || void 0 === QF ? void 0 : QF.powerRates) && void 0 !== sF ? sF : null
          }), (null === QF || void 0 === QF ? void 0 : QF.water) && (0, Dv.jsx)(Ht, {
            water: QF.water,
            at: hF,
            side: QF.cryo ? "waterIn" : null
          }), (null === QF || void 0 === QF ? void 0 : QF.cryo) && (0, Dv.jsx)(Ht, {
            water: QF.cryo,
            at: hF,
            side: "cryoOut"
          }), null !== QF && void 0 !== QF && QF.inertCoupler ? (0, Dv.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: XF("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, jv.c)(XF, QF.inertCoupler)
            })
          }) : null !== kF && (0, Dv.jsx)("div", {
            className: bo()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== LF
            }),
            children: XF(kF, PF ? Dt(XF, PF.input, PF.short) : void 0)
          })]
        }), (0, Dv.jsxs)("div", {
          className: bo()("Baf2MachineSide", {
            Baf2SynthSide: wj(mF)
          }),
          children: [wj(mF) && (0, Dv.jsx)(eW, {
            SH: hF,
            taught: null !== (ZF = null === QF || void 0 === QF ? void 0 : QF.taught) && void 0 !== ZF ? ZF : null
          }, hF.join(",")), BF && (0, Dv.jsx)(QW, {
            kind: DF,
            def: TF,
            SH: hF,
            power: OF,
            stored: null !== xF && void 0 !== xF ? xF : 0,
            cap: dF
          }), GF(mF) && (0, Dv.jsx)(BW, {
            SH: hF,
            input: null !== (yF = null === QF || void 0 === QF ? void 0 : QF.input) && void 0 !== yF ? yF : null,
            drops: null !== (JF = null === QF || void 0 === QF ? void 0 : QF.farm) && void 0 !== JF ? JF : null,
            seconds: String(TF.opMs / 1e3)
          }), !BF && !GF(mF) && !wj(mF) && (0, Dv.jsx)(Pv, {
            kind: DF,
            def: TF,
            input: null !== (RF = null === QF || void 0 === QF ? void 0 : QF.input) && void 0 !== RF ? RF : null,
            tier: null !== nF && void 0 !== nF ? nF : 1,
            noSeeds: !0 === (null === QF || void 0 === QF ? void 0 : QF.noSeeds)
          })]
        })]
      })
    }

    function Ot(FF, jF, pF, HF) {
      var oF;
      const vF = fj[FF],
        WF = [vF.inputSlot, vF.fuelSlot, ...null !== (oF = vF.inputSlots) && void 0 !== oF ? oF : []].filter((FF => null !== FF));
      return {
        render: oF => {
          let {
            SH: vF,
            renderSlot: WF
          } = oF;
          return (0, Dv.jsx)(aW.Provider, {
            value: HF,
            children: (0, Dv.jsx)(bt, {
              kind: FF,
              SH: vF,
              store: jF,
              power: pF,
              renderSlot: WF
            })
          })
        },
        quickMoveRange: WF.length > 0 ? [Math.min(...WF), Math.max(...WF) + 1] : [0, 0],
        className: st(FF)
      }
    }
    const Yt = "Assembler";

    function Xt(FF) {
      var jF, pF, HF, oF, vF, WF, tF, KF, zF;
      let {
        SH: CF,
        store: qF,
        renderSlot: gF
      } = FF;
      const {
        t: iF
      } = (0, Qo.C)(), lF = Zt(qF, CF), sF = null !== (jF = null === lF || void 0 === lF ? void 0 : lF.tier) && void 0 !== jF ? jF : 1, ZF = null !== (pF = null === lF || void 0 === lF ? void 0 : lF.taught) && void 0 !== pF ? pF : null, yF = kj(Yt, {
        coupled: !1,
        taught: ZF
      }), JF = null !== (HF = yF.bench) && void 0 !== HF ? HF : null, RF = null !== (oF = null === lF || void 0 === lF ? void 0 : lF.status) && void 0 !== oF ? oF : null, DF = null !== (vF = null === lF || void 0 === lF ? void 0 : lF.power) && void 0 !== vF ? vF : null, hF = null !== (WF = null === lF || void 0 === lF ? void 0 : lF.powerCap) && void 0 !== WF ? WF : 4e3;
      return (0, Dv.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Dv.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: iF((0, jv.b)(Yt))
          }), JF && (0, Dv.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [iF("buildAFactory2Game:benchMakes"), (0, Dv.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Dv.jsx)(Io.c, {
                itemName: JF.output,
                amount: 0
              })
            }), (null === lF || void 0 === lF ? void 0 : lF.taughtName) && (0, Dv.jsx)(Mo.d, {
              text: lF.taughtName
            }), JF.outputAmount > 1 && (0, Dv.jsxs)("span", {
              children: ["\xd7", JF.outputAmount]
            })]
          }), !JF && (0, Dv.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: iF("buildAFactory2Game:benchTeachHint")
          }), (0, Dv.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Dv.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (tF = yF.inputSlots) && void 0 !== tF ? tF : []).map(((FF, jF) => {
                const pF = null === JF || void 0 === JF ? void 0 : JF.inputs[jF];
                return (0, Dv.jsxs)("div", {
                  className: bo()("Baf2BenchInput", {
                    Spare: !pF
                  }),
                  children: [(0, Dv.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [gF(FF), pF && (0, Dv.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Dv.jsx)(Io.c, {
                        itemName: pF.item,
                        amount: 0
                      })
                    })]
                  }), (0, Dv.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: pF ? `\xd7${pF.amount}` : "\xa0"
                  })]
                }, FF)
              }))
            }), (0, Dv.jsx)(Jt, {
              running: "running" === RF,
              opMs: yF.opMs,
              opLeftMs: null !== (KF = null === lF || void 0 === lF ? void 0 : lF.opLeftMs) && void 0 !== KF ? KF : null,
              updateCount: qF.updateCount
            }), (0, Dv.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Dv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: iF("buildAFactory2Game:machineOutput")
              }), (0, Dv.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: yF.outputSlots.map((FF => (0, Dv.jsx)("div", {
                  children: gF(FF)
                }, FF)))
              })]
            })]
          }), null !== DF && (0, Dv.jsx)(YW, {
            stored: DF,
            cap: hF,
            rates: null !== (zF = null === lF || void 0 === lF ? void 0 : lF.powerRates) && void 0 !== zF ? zF : null
          }), null !== RF && (0, Dv.jsx)("div", {
            className: bo()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== RF
            }),
            children: iF(gt(Yt, RF, lF, !1))
          }), JF && JF.inputs.length > 1 && (0, Dv.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: iF("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Dv.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Dv.jsx)(FW, {
            taught: ZF,
            tier: sF
          }), JF && (0, Dv.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: iF("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Qt(FF) {
      var jF;
      const pF = null !== (jF = fj[Yt].inputSlots) && void 0 !== jF ? jF : [];
      return {
        render: jF => {
          let {
            SH: pF,
            renderSlot: HF
          } = jF;
          return (0, Dv.jsx)(Xt, {
            SH: pF,
            store: FF,
            renderSlot: HF
          })
        },
        quickMoveRange: [Math.min(...pF), Math.max(...pF) + 1],
        className: st(Yt)
      }
    }
    var mt = pF(84),
      It = pF(1247),
      Mt = pF(3120);
    const Tt = 600,
      Lt = .5,
      xt = 4,
      ft = 1200,
      Vt = 140,
      Et = 100,
      dt = 32,
      nt = 16,
      Bt = 100.5,
      At = 90,
      Ut = 1.5,
      et = 50;

    function Gt(FF) {
      switch (Tp(FF)) {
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
    const St = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function wt(FF) {
      const jF = Math.ceil(60 * FF / Et);
      return {
        fuel: Math.max(dt, jF),
        waste: Math.max(nt, jF)
      }
    }

    function ct(FF, jF, pF) {
      const [HF, oF, vF] = [FF - 2, jF - 2, pF - 2];
      return 2 * (HF * oF + oF * vF + vF * HF) * Vt
    }

    function ut(FF, jF, pF) {
      return Math.max(0, FF - 2) * Math.max(0, jF - 2) * Math.max(0, pF - 2)
    }

    function rt(FF, jF) {
      const [pF, HF, oF] = FF, vF = pF * HF * oF, WF = new Float32Array(vF);
      let tF = 0,
        KF = 0,
        zF = 0,
        CF = 0,
        qF = 0;
      const gF = (FF, vF, WF) => FF < 0 || FF >= pF || vF < 0 || vF >= HF || WF < 0 || WF >= oF ? 0 : jF[(vF * oF + WF) * pF + FF];
      for (let ZF = 0; ZF < HF; ZF++)
        for (let FF = 0; FF < oF; FF++)
          for (let HF = 0; HF < pF; HF++) {
            const vF = (ZF * oF + FF) * pF + HF,
              iF = jF[vF];
            if (1 === iF) {
              tF++;
              let jF = 0;
              for (const [pF, oF, vF] of St) {
                const WF = gF(HF + pF, ZF + oF, FF + vF);
                1 !== WF && 2 !== WF || jF++
              }
              WF[vF] = Tt * (1 + Lt * Math.min(jF, xt)), CF += WF[vF]
            } else if (2 === iF) KF++;
            else if (3 === iF) {
              zF++;
              St.some((jF => {
                let [pF, oF, vF] = jF;
                return 1 === gF(HF + pF, ZF + oF, FF + vF)
              })) && (qF += ft)
            }
          }
      const iF = ct(pF + 2, HF + 2, oF + 2),
        lF = Math.min(CF, qF, iF),
        sF = tF > 0 ? CF * Et / tF : 0;
      return {
        rods: tF,
        graphite: KF,
        channels: zF,
        fuelHeat: CF,
        cooling: qF,
        size: iF,
        max: lF,
        vol: vF,
        powerPerUnit: sF,
        pelletsPerMin: sF > 0 ? lF / sF * 60 : 0,
        waterPerS: lF * PF.s,
        rodHeat: WF
      }
    }
    const kt = 0,
      Pt = 1,
      Nt = 6,
      FK = 7,
      jK = 8;

    function pK(FF, jF) {
      const [pF, HF, oF] = FF, vF = new Uint8Array(pF * HF * oF), WF = (FF, vF, WF) => FF < 0 || FF >= pF || vF < 0 || vF >= HF || WF < 0 || WF >= oF ? 0 : jF[(vF * oF + WF) * pF + FF];
      for (let tF = 0; tF < HF; tF++)
        for (let FF = 0; FF < oF; FF++)
          for (let HF = 0; HF < pF; HF++) {
            const KF = (tF * oF + FF) * pF + HF,
              zF = jF[KF];
            if (1 === zF) {
              let jF = 0;
              for (const [pF, oF, vF] of St) {
                const KF = WF(HF + pF, tF + oF, FF + vF);
                jF += 1 === KF || 2 === KF ? 1 : 0
              }
              vF[KF] = Pt + Math.min(jF, xt)
            } else if (3 === zF) {
              const jF = St.some((jF => {
                let [pF, oF, vF] = jF;
                return 1 === WF(HF + pF, tF + oF, FF + vF)
              }));
              vF[KF] = jF ? Nt : FK
            } else 2 === zF && (vF[KF] = jK)
          }
      return vF
    }

    function HK(FF) {
      return FF.fuelHeat <= FF.cooling && FF.fuelHeat <= FF.size ? "fuel" : FF.cooling <= FF.size ? "cooling" : "size"
    }
    const oK = At;

    function vK(FF, jF, pF) {
      return Math.round(FF * jF * pF * 25e3 * (1 + .25 * (Math.min(FF, jF, pF) - 2)))
    }

    function WK(FF) {
      return Math.max(0, Math.min(PF.f, FF))
    }

    function tK(FF, jF, pF) {
      const HF = jF * WK(pF);
      return FF <= 0 ? 0 : HF > 0 ? Math.min(200, 100 * FF / HF) : 200
    }

    function KK(FF, jF) {
      const pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Ut : 1;
      return Math.min(FF.fuelHeat * pF, FF.cooling * WK(jF), FF.size * pF)
    }

    function zK(FF) {
      return 2 + FF / 10
    }
    const CK = "buildAFactory2Game:";

    function qK(FF) {
      var jF;
      return null !== (jF = FF.baf2RxMood) && void 0 !== jF ? jF : function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const pF = [
          ["calm", 50],
          ["warm", oK],
          ["hot", Bt]
        ];
        for (const [HF, oF] of pF)
          if (FF < oF + (HF === jF ? 3 : 0)) return HF;
        return "alarm"
      }(FF.baf2RxHeat)
    }
    const gK = 120;

    function iK(FF) {
      const jF = FF.baf2RxState;
      if ("running" === jF && FF.baf2RxHeat > Bt) return {
        label: `${CK}rxState_tooHot`,
        tone: "bad",
        fix: `${CK}rxFix_tooHot`
      };
      switch (jF) {
        case "running":
          return {
            label: `${CK}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${CK}rxState_idle`, tone: "off", fix: `${CK}rxFix_idle`
          };
        case "scram":
          return {
            label: `${CK}rxState_scram`, tone: "off", fix: FF.baf2RxHeat < et ? `${CK}rxFix_scramCool` : `${CK}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${CK}rxState_${jF}`, tone: "off", fix: `${CK}rxFix_${jF}`
          };
        case "melted":
          return {
            label: `${CK}rxState_melted`, tone: "bad", fix: `${CK}rxFix_melted`
          };
        default:
          return {
            label: `${CK}rxState_${jF}`, tone: "warn", fix: `${CK}rxFix_${jF}`
          }
      }
    }

    function lK(FF) {
      const [jF, pF, HF] = FF.baf2RxStats;
      return {
        fuelHeat: jF,
        cooling: pF * (FF.baf2RxCryo ? Math.max(1, WK(FF.baf2RxWater / 100)) : 1),
        size: HF
      }
    }

    function sK(FF) {
      var jF;
      const pF = "idle" === FF.baf2RxState || "running" === FF.baf2RxState && FF.baf2RxHeat <= Bt || "scram" === FF.baf2RxState && FF.baf2RxHeat < et;
      if (0 === (FF.baf2RxFlags & Dj) || !FF.baf2RxFormed || !pF) return null;
      const {
        fuelHeat: HF,
        cooling: oF,
        size: vF
      } = lK(FF), WF = Math.min(HF, oF, vF), tF = HK({
        fuelHeat: HF,
        cooling: oF,
        size: vF
      }), KF = "cooling" === tF && !0 === FF.baf2RxCryoOpen && !FF.baf2RxCryo, zF = null !== (jF = FF.baf2RxCells) && void 0 !== jF ? jF : "", CF = ("fuel" === tF || "cooling" === tF && !0 === FF.baf2RxCryo) && zF.length > 0 && !zF.includes(String(0)), qF = KF ? "Cryo" : "scram" === FF.baf2RxState ? "Off" : "";
      return WF < 12e3 ? {
        key: `${CK}rxGrow_${CF?"full":tF}${qF}`,
        amount: WF
      } : null
    }

    function ZK(FF, jF) {
      return FF[0] === jF[0] && FF[1] === jF[1] && FF[2] === jF[2]
    }

    function yK(FF) {
      return [...FF].sort(((FF, jF) => Number(jF[2] < jF[1]) - Number(FF[2] < FF[1])))
    }

    function JK(FF, jF) {
      return jF.some((jF => {
        let [pF, HF] = jF;
        return !(HF <= 0) && ["edge", "cap", "wall", "inside"].some((jF => pF === WH(FF, jF)))
      }))
    }

    function RK(FF, jF, pF) {
      const HF = FF.baf2RxFuel - FF.baf2RxPu > 0 ? pF : 0;
      return {
        full: FF.baf2RxWaste > jF - 3,
        fullInS: HF > 0 ? Math.max(0, jF - FF.baf2RxWaste) / HF : null
      }
    }
    const DK = {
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

    function hK(FF) {
      return bK[FF]
    }
    const bK = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function OK(FF) {
      let [jF, pF, HF] = FF;
      return Math.ceil(ct(jF, pF, HF) * PF.s)
    }

    function YK(FF, jF) {
      return "battery" === FF ? jF[0] * jF[1] * jF[2] : function(FF) {
        let [jF, pF, HF] = FF;
        return jF * pF * HF - Math.max(0, jF - 2) * Math.max(0, pF - 2) * Math.max(0, HF - 2)
      }(jF) - 1
    }

    function XK(FF) {
      const jF = Math.max(0, FF);
      if (jF < 10) return String(Math.round(10 * jF) / 10);
      if (jF < 1e4) return Math.round(jF).toLocaleString("en-US");
      if (jF < 1e6) return `${jF<1e5?(Math.floor(jF/100)/10).toFixed(1):Math.floor(jF/1e3)}k`;
      const pF = jF / 1e6;
      return `${pF<10?(Math.floor(100*pF)/100).toFixed(2):pF<100?(Math.floor(10*pF)/10).toFixed(1):Math.floor(pF)}M`
    }

    function QK(FF) {
      return FF <= 0 ? "0" : FF >= 10 ? String(Math.round(FF)) : FF.toFixed(FF >= 1 ? 1 : 2)
    }

    function mK(FF) {
      const jF = Np(FF, 0),
        pF = Np(FF, cp(FF) - 1);
      return {
        lo: [Math.min(jF[0], pF[0]), Math.min(jF[1], pF[1]), Math.min(jF[2], pF[2])],
        hi: [Math.max(jF[0], pF[0]) + 1, Math.max(jF[1], pF[1]) + 1, Math.max(jF[2], pF[2]) + 1]
      }
    }

    function IK(FF, jF, pF) {
      const HF = [jF[0] - FF[0], jF[1] - FF[1], jF[2] - FF[2]],
        oF = [(FF[0] + jF[0]) / 2, (FF[1] + jF[1]) / 2, (FF[2] + jF[2]) / 2],
        vF = [];
      for (let WF = 0; WF < 3; WF++) {
        const tF = (WF + 1) % 3,
          KF = (WF + 2) % 3;
        for (const zF of [FF[tF], jF[tF]])
          for (const CF of [FF[KF], jF[KF]]) {
            const FF = [0, 0, 0],
              jF = [pF, pF, pF];
            FF[WF] = oF[WF], jF[WF] = HF[WF] + pF, FF[tF] = zF, FF[KF] = CF, vF.push([FF, jF])
          }
      }
      return vF
    }
    const MK = "buildAFactory2Game:",
      TK = [`${MK}colNorth`, `${MK}colEast`, `${MK}colSouth`, `${MK}colWest`];

    function LK(FF, jF) {
      const [pF, HF, oF] = FF.baf2ColAt;
      return `baf2col ${pF} ${HF} ${oF} ${jF}`
    }

    function xK(FF) {
      return function(FF) {
        if (!Number.isFinite(FF)) return "";
        const jF = Math.max(1, Math.round(FF));
        if (jF < 60) return `${jF}s`;
        const pF = jF % 60;
        return 0 === pF ? jF / 60 + "m" : `${Math.floor(jF/60)}m ${pF}s`
      }(function(FF) {
        const jF = tH.FOCUS_BY_LASERS[Math.max(0, Math.min(4, FF))];
        return jF > 0 ? tH.NOVA_FOCUS / jF : 1 / 0
      }(FF))
    }

    function fK(FF) {
      const jF = Math.abs(Math.round(FF));
      return jF < 1e3 ? Math.round(FF).toLocaleString("en-US") : jF < 1e6 ? `${jF<1e5?(FF/1e3).toFixed(1).replace(/\.0$/,""):Math.round(FF/1e3)}k` : `${(FF/1e6).toFixed(jF<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function aK(FF, jF, pF) {
      if (iH(jF) >= 0) {
        const jF = function(FF, jF) {
          return FF.find((FF => {
            let {
              focus: pF
            } = FF;
            return pF[0] === jF[0] && pF[2] === jF[2] && (jF[1] === pF[1] || jF[1] === pF[1] - 1)
          }))
        }(FF, pF);
        if (!jF) return null;
        const oF = function(FF) {
          let jF = 0,
            pF = 0;
          for (let HF = 0; HF < 4; HF++) jF += FF.laser[HF] ? 1 : 0, pF += FF.live[HF] ? 1 : 0;
          return {
            lasers: jF,
            live: pF,
            focusPerS: tH.FOCUS_BY_LASERS[pF],
            drawPerS: tH.LASER_DRAW * pF
          }
        }({
          laser: jF.lasers,
          live: jF.live
        });
        if (0 === oF.lasers || "noLasers" === jF.state) return {
          key: `${MK}lookColNoLasers`
        };
        if (0 === oF.live) return {
          key: `${MK}lookColOff_blocked`
        };
        if (!(jF.on && oF.live > 0) && ("running" !== (HF = jF.state) && "slowed" !== HF)) return {
          key: `${MK}lookColOff_${jF.state}`
        };
        if (oF.live < oF.lasers) return {
          key: `${MK}lookColLasersSome`,
          params: {
            lasers: String(oF.lasers),
            live: String(oF.live)
          }
        };
        const vF = jF.open.filter(Boolean).length;
        return vF < 4 ? {
          key: `${MK}lookColLasersSpots`,
          params: {
            live: String(oF.live),
            spots: String(vF),
            time: xK(oF.live)
          }
        } : {
          key: `${MK}lookColLasers`,
          params: {
            live: String(oF.live),
            time: xK(oF.live)
          }
        }
      }
      var HF;
      if (!lH(jF)) return null;
      const oF = function(FF, jF) {
        for (const pF of FF) {
          const FF = JH(pF.focus, [jF[0], jF[1], jF[2]]);
          if (FF && FF.gt === tH.LASER_D && pF.lasers[FF.dir]) return {
            entry: pF,
            dir: FF.dir
          }
        }
        return null
      }(FF, pF);
      if (!oF) return {
        key: `${MK}lookLaserNoCollider`
      };
      const {
        entry: vF,
        dir: WF
      } = oF;
      return vF.open[WF] ? vF.live[WF] ? {
        key: vF.on ? `${MK}lookLaserFiring` : `${MK}lookLaserReady`
      } : {
        key: `${MK}lookLaserBlocked`
      } : {
        key: `${MK}lookLaserClosed`
      }
    }

    function VK(FF, jF) {
      const pF = [];
      for (let HF = 1; HF < tH.LASER_D; HF++) FF & 1 << jF * (tH.LASER_D - 1) + HF - 1 && pF.push(HF);
      return pF
    }
    const EK = {
      firing: `${MK}colSlotFiring`,
      ready: `${MK}colSlotReady`,
      blocked: `${MK}colSlotBlocked`,
      empty: `${MK}colSlotEmpty`,
      closed: `${MK}colSlotClosed`
    };

    function dK(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const vF = oo(FF),
        WF = oo(jF),
        tF = oo(pF),
        KF = tF.filter(Boolean).length,
        zF = vF.filter(Boolean).length,
        CF = [0, 1, 2, 3].map((FF => WF[FF] ? vF[FF] ? tF[FF] ? HF ? "firing" : "ready" : "blocked" : (FF => VK(oF, FF).length > 0)(FF) ? "blocked" : "empty" : "closed")),
        qF = CF.indexOf("blocked"),
        gF = qF < 0 && zF > 0 ? CF.indexOf("empty") : -1;
      return CF.map(((FF, jF) => {
        const pF = jF === qF ? {
          key: `${MK}colSlotClear`
        } : jF === gF ? {
          key: `${MK}colSlotAdd`,
          params: {
            time: xK(Math.min(4, KF + 1))
          }
        } : null;
        return {
          dir: jF,
          tone: FF,
          title: {
            key: "blocked" !== FF || vF[jF] ? EK[FF] : `${MK}colSlotGap`,
            keys: {
              dir: TK[jF]
            }
          },
          hint: pF
        }
      }))
    }

    function nK(FF) {
      var jF;
      return "noPower" === FF.baf2ColState && FF.baf2ColRxState ? iK({
        baf2RxState: FF.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (jF = FF.baf2ColRxHeat) && void 0 !== jF ? jF : 0
      }) : null
    }

    function BK(FF) {
      const jF = oo(FF.baf2ColSpots).filter(Boolean).length,
        pF = oo(FF.baf2ColLive);
      let HF = 0,
        oF = 0;
      return oo(FF.baf2ColLasers).forEach(((FF, jF) => {
        FF && (HF++, oF += pF[jF] ? 0 : 1)
      })), oF > 0 ? {
        key: `${MK}colSubSome`,
        params: {
          blocked: String(oF),
          lasers: String(HF)
        }
      } : jF < 4 ? {
        key: `${MK}colSubSpots`,
        params: {
          lasers: String(HF),
          spots: String(jF)
        }
      } : {
        key: `${MK}colSub`,
        params: {
          lasers: String(HF)
        }
      }
    }

    function AK(FF) {
      const jF = nK(FF);
      if ("idle" === FF.baf2ColRxState && jF) return {
        key: `${MK}colState_noPowerIdle`
      };
      if (jF) return {
        key: `${MK}colState_noPowerReactor`,
        keys: {
          state: jF.label
        }
      };
      if ("noInput" !== FF.baf2ColState) return {
        key: `${MK}colState_${FF.baf2ColState}`
      };
      const pF = String(Math.max(0, tH.NOVA_SA - FF.baf2ColSa)),
        HF = String(Math.max(0, tH.NOVA_GD - FF.baf2ColGd));
      return "0" !== pF && "0" !== HF ? {
        key: `${MK}colState_noInput`,
        params: {
          sa: pF,
          gd: HF
        }
      } : "0" !== pF ? {
        key: `${MK}colState_noStarAlloy`,
        params: {
          sa: pF
        }
      } : "0" !== HF ? {
        key: `${MK}colState_noGlowDust`,
        params: {
          gd: HF
        }
      } : {
        key: `${MK}colState_running`
      }
    }

    function UK(FF) {
      return FF.baf2ColP < 0 ? `${MK}colNext` : function(FF) {
        const jF = FF.baf2ColState;
        return FF.baf2ColP >= 0 && ("blocked" === jF || "noLasers" === jF || "noPower" === jF)
      }(FF) ? `${MK}colStalled` : null === eK(FF) ? `${MK}colMaking` : `${MK}colNovaIn`
    }

    function eK(FF) {
      if (FF.baf2ColP < 0 || FF.baf2ColWant <= 0) return null;
      const jF = FF.baf2ColFocusPerS * Math.min(1, FF.baf2ColDraw / FF.baf2ColWant);
      return jF > 0 ? Math.max(0, tH.NOVA_FOCUS - FF.baf2ColP) / jF : null
    }

    function GK(FF, jF) {
      const pF = [];
      for (let HF = 1; HF <= 3; HF++) {
        const oF = [FF[0], FF[1] - HF, FF[2]];
        if (!jF(oF)) return pF;
        pF.push(oF)
      }
      return []
    }

    function SK(FF, jF) {
      const pF = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let HF = 0; HF < 4; HF++) {
        const oF = HF,
          vF = yH(FF.focus, oF, tH.LASER_D);
        if (FF.lasers[HF] || !FF.open[HF] || !jF(vF)) continue;
        const WF = [];
        for (let pF = 1; pF < tH.LASER_D; pF++) {
          const HF = yH(FF.focus, oF, pF);
          jF(HF) || WF.push(HF)
        }
        pF.supports.push(...GK(vF, jF)), 0 === WF.length ? pF.free.push(vF) : (pF.blocked.push(vF), pF.gaps.push(...WF))
      }
      return pF
    }
    const wK = tH.LASER_D - .25,
      cK = 4,
      uK = 2,
      rK = 16;
    const kK = {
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
        blendMode: Mt.g.Standard,
        soft: !0
      },
      PK = {
        green: kK,
        pink: {
          ...kK,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function NK(FF, jF) {
      const pF = {
        ...jF.params
      };
      for (const [oF, vF] of Object.entries(null !== (HF = jF.keys) && void 0 !== HF ? HF : {})) {
        var HF;
        pF[oF] = FF(vF)
      }
      return pF
    }
    const Fz = "buildAFactory2Game:",
      jz = 2 * tH.LASER_D + 1,
      pz = tH.LASER_D;

    function Hz(FF) {
      return FF(`${Fz}colFocusTip`, {
        need: fK(tH.NOVA_FOCUS)
      })
    }

    function oz(FF, jF) {
      return FF(jF.key, NK(FF, jF))
    }

    function vz(FF) {
      const jF = FF.getStatus();
      return {
        status: jF,
        entry: jF ? FF.entryAtRoot(jF.baf2ColAt) : void 0
      }
    }

    function Wz(FF, jF) {
      return {
        left: 100 * (pz + FF) / jz + "%",
        top: 100 * (pz + jF) / jz + "%"
      }
    }

    function tz(FF) {
      let {
        status: jF,
        entry: pF
      } = FF;
      const HF = oo(jF.baf2ColLasers),
        oF = oo(jF.baf2ColSpots),
        vF = oo(jF.baf2ColLive),
        WF = !0 === (null === pF || void 0 === pF ? void 0 : pF.on),
        tF = tH.LASER_D,
        KF = [];
      for (let iF = 0; iF < 4; iF++) {
        const [FF, , jF] = ZH[iF];
        if (vF[iF]) {
          const pF = 100 * (tF - 1) / jz,
            HF = FF + jF > 0 ? 100 * (pz + 1) / jz : 100 * (pz - (tF - 1)) / jz,
            oF = 100 * (pz + .35) / jz,
            vF = 30 / jz,
            zF = 0 !== FF ? {
              left: `${HF}%`,
              width: `${pF}%`,
              top: `${oF}%`,
              height: `${vF}%`
            } : {
              top: `${HF}%`,
              height: `${pF}%`,
              left: `${oF}%`,
              width: `${vF}%`
            };
          KF.push((0, Dv.jsx)("i", {
            className: bo()("Baf2ColDiagramBeam", {
              Off: !WF
            }),
            style: zF
          }, `beam${iF}`))
        }
        const pF = HF[iF] ? "Baf2ColDiagramLaser" : oF[iF] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        KF.push((0, Dv.jsx)("i", {
          className: pF,
          style: Wz(FF * tF, jF * tF)
        }, `spot${iF}`))
      }
      for (let iF = 0; iF < 4; iF++) {
        if (HF[iF] || !oF[iF]) continue;
        const [FF, , pF] = ZH[iF];
        for (const HF of VK(null !== (zF = jF.baf2ColGaps) && void 0 !== zF ? zF : 0, iF)) {
          var zF;
          KF.push((0, Dv.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Wz(FF * HF, pF * HF)
          }, `gap${iF},${HF}`))
        }
      }
      for (const [iF, , lF] of null !== (CF = null === pF || void 0 === pF ? void 0 : pF.blockers) && void 0 !== CF ? CF : []) {
        var CF, qF, gF;
        const FF = iF - (null !== (qF = null === pF || void 0 === pF ? void 0 : pF.focus[0]) && void 0 !== qF ? qF : 0),
          jF = lF - (null !== (gF = null === pF || void 0 === pF ? void 0 : pF.focus[2]) && void 0 !== gF ? gF : 0);
        KF.push((0, Dv.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Wz(FF, jF)
        }, `block${FF},${jF}`))
      }
      return (0, Dv.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [KF, (0, Dv.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Kz(FF) {
      let {
        status: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)(), HF = oo(jF.baf2ColLive).filter(Boolean).length;
      return (0, Dv.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Hz(pF),
          children: pF(`${Fz}colLadder`)
        }), (0, Dv.jsx)("ul", {
          children: [1, 2, 3, 4].map((FF => (0, Dv.jsx)("li", {
            className: bo()({
              On: FF === HF
            }),
            children: pF(`${Fz}colLadderChip`, {
              lasers: String(FF),
              time: xK(FF)
            })
          }, FF)))
        })]
      })
    }

    function zz(FF) {
      let {
        item: jF,
        dz: pF,
        need: HF,
        cap: oF
      } = FF;
      const {
        t: vF
      } = (0, Qo.C)(), WF = Math.min(pF, HF);
      return (0, Dv.jsxs)("li", {
        className: bo()("Baf2ColTile", {
          Short: pF < HF
        }),
        children: [(0, Dv.jsx)(Cz, {
          item: jF
        }), (0, Dv.jsx)("b", {
          className: "Baf2ColTileValue",
          children: vF(`${Fz}colOutOf`, {
            amount: String(WF),
            cap: String(HF)
          })
        }), (0, Dv.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Dv.jsx)("i", {
            style: {
              width: 100 * WF / HF + "%"
            }
          })
        }), pF > HF && (0, Dv.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: vF(`${Fz}colIntakeHeld`, {
            amount: String(pF),
            cap: String(oF)
          })
        })]
      })
    }

    function Cz(FF) {
      let {
        item: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)();
      return (0, Dv.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Dv.jsx)(Io.c, {
            itemName: jF,
            amount: 0
          })
        }), (0, Dv.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, jv.c)(pF, jF)
        })]
      })
    }

    function qz(FF) {
      switch (FF.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function gz(FF) {
      var jF, pF, oF;
      let {
        store: vF,
        close: WF
      } = FF;
      const {
        t: tF
      } = (0, Qo.C)(), KF = VW(), {
        status: zF,
        entry: CF
      } = function(FF) {
        const [jF, pF] = (0, HF.useState)((() => vz(FF)));
        return (0, HF.useEffect)((() => (pF(vz(FF)), FF.subscribe((() => {
          pF(vz(FF))
        })))), [FF]), jF
      }(vF), [qF, gF] = (0, HF.useState)(null), iF = null === zF || void 0 === zF ? void 0 : zF.baf2ColHold;
      (0, HF.useEffect)((() => {
        gF(null)
      }), [iF]);
      const lF = (0, HF.useRef)({
          p: -1,
          n: 0
        }),
        sF = null !== (jF = null === zF || void 0 === zF ? void 0 : zF.baf2ColP) && void 0 !== jF ? jF : -1;
      sF < lF.current.p && lF.current.n++, lF.current.p = sF;
      const ZF = (0, HF.useRef)(null),
        [yF] = (0, HF.useState)((() => {
          return (FF = vF.heldAtOpen()) === CH || FF === qH ? {
            key: `${MK}colBeltItIn`,
            item: FF
          } : null;
          var FF
        }));
      if (!zF) return null;
      const JF = zF.baf2ColMember,
        RF = zF.baf2ColP >= 0,
        DF = function(FF, jF) {
          if (FF.baf2ColP >= 0 && FF.baf2ColDraw > 0) {
            const jF = FF.baf2ColWant > 0 ? Math.min(1, FF.baf2ColDraw / FF.baf2ColWant) : 0;
            return {
              focus: FF.baf2ColFocusPerS * jF,
              draw: FF.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === FF.baf2ColState && jF && jF.draw > 0 ? {
            ...jF,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(zF, ZF.current);
      ZF.current = DF.draw > 0 ? DF : null;
      const hF = "slowed" === zF.baf2ColState || "noPower" === zF.baf2ColState,
        bF = eK(zF),
        OF = null !== qF && void 0 !== qF ? qF : zF.baf2ColHold,
        YF = function(FF) {
          var jF, pF;
          return "idle" === FF.baf2ColRxState ? null : null !== (jF = null === (pF = nK(FF)) || void 0 === pF ? void 0 : pF.fix) && void 0 !== jF ? jF : null
        }(zF),
        XF = null === YF && null === yF ? function(FF) {
          var jF;
          const pF = FF.baf2ColSentTo;
          if (!pF) return null;
          const HF = null !== (jF = FF.baf2ColSentHeld) && void 0 !== jF ? jF : null;
          return {
            key: null === HF ? `${MK}colNovaSentToMachine` : `${MK}colNovaSentTo`,
            target: pF,
            dz: HF
          }
        }(zF) : null,
        QF = RF ? tF(`${Fz}colFocusOf`, {
          focus: fK(zF.baf2ColP),
          need: fK(tH.NOVA_FOCUS)
        }) : null;
      return (0, Dv.jsx)(ZW.b, {
        close: WF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Dv.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Dv.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Dv.jsx)(Io.c, {
                  itemName: KH,
                  amount: 0
                })
              }), (0, Dv.jsxs)("div", {
                children: [(0, Dv.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, jv.c)(tF, KH)
                }), (0, Dv.jsx)("p", {
                  children: oz(tF, BK(zF))
                })]
              })]
            }), (0, Dv.jsx)(yW.h, {
              onClick: WF
            })]
          }), (0, Dv.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Dv.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Dv.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Dv.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: tF(UK(zF), {
                    time: null === bF ? "" : Jv(tF, bF)
                  })
                }), (0, Dv.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Dv.jsx)("i", {
                    style: {
                      width: (RF ? 100 * zF.baf2ColP / tH.NOVA_FOCUS : 0) + "%"
                    }
                  }, lF.current.n)
                }), (0, Dv.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Dv.jsxs)("span", {
                    title: Hz(tF),
                    children: [(0, Dv.jsx)("b", {
                      children: fK(DF.focus)
                    }), " ", tF(`${Fz}colFocusPerS`)]
                  }), (0, Dv.jsxs)("span", {
                    className: bo()("Baf2ColDraw", {
                      Short: hF
                    }),
                    children: [(0, Dv.jsx)(mo.e, {
                      name: "bolt"
                    }), hF ? tF(`${Fz}colDrawOf`, {
                      draw: fK(zF.baf2ColDraw),
                      want: fK(zF.baf2ColWant)
                    }) : tF(`${Fz}colPowerPerS`, {
                      rate: fK(DF.draw)
                    })]
                  }), null !== QF && (0, Dv.jsx)("span", {
                    className: "Soft",
                    children: QF
                  })]
                })]
              }), (0, Dv.jsx)("p", {
                className: bo()("Baf2ColState", qz(zF)),
                children: oz(tF, AK(zF))
              }), null !== YF && (0, Dv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: tF(YF)
              }), null === YF && null !== yF && (0, Dv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: tF(yF.key, {
                  item: (0, jv.c)(tF, yF.item)
                })
              }), XF && (0, Dv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: tF(XF.key, {
                  target: (0, jv.c)(tF, XF.target),
                  amount: String(null !== (pF = XF.dz) && void 0 !== pF ? pF : 0)
                })
              }), (0, Dv.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Dv.jsx)(zz, {
                  item: CH,
                  dz: zF.baf2ColSa,
                  need: tH.NOVA_SA,
                  cap: tH.SA_CAP
                }), (0, Dv.jsx)(zz, {
                  item: qH,
                  dz: zF.baf2ColGd,
                  need: tH.NOVA_GD,
                  cap: tH.GD_CAP
                }), (0, Dv.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Dv.jsx)(Cz, {
                    item: "Nova Matter"
                  }), (0, Dv.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: tF(`${Fz}colNovaHeld`, {
                      amount: String(zF.baf2ColOut),
                      cap: String(tH.OUT_CAP)
                    })
                  }), JF && (0, Dv.jsx)(yW.l, {
                    className: "Baf2ColTake",
                    disabled: 0 === zF.baf2ColOut,
                    onClick: () => {
                      KF.send(LK(zF, "take"))
                    },
                    children: tF(`${Fz}colTake`)
                  })]
                })]
              }), JF && (0, Dv.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": OF,
                className: bo()("Baf2ColHold", {
                  On: OF
                }),
                onClick: FF => {
                  FF.detail > 0 && FF.currentTarget.blur(), gF(!OF), KF.send(LK(zF, "hold " + (OF ? 0 : 1)))
                },
                children: [(0, Dv.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Dv.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Dv.jsx)("b", {
                    children: tF(`${Fz}colHold`)
                  }), (0, Dv.jsx)("span", {
                    children: tF(`${Fz}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Dv.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Dv.jsx)(tz, {
                status: zF,
                entry: CF
              }), (0, Dv.jsx)("ul", {
                className: "Baf2ColSlots",
                children: dK(zF.baf2ColLasers, zF.baf2ColSpots, zF.baf2ColLive, DF.beamsOn, null !== (oF = zF.baf2ColGaps) && void 0 !== oF ? oF : 0).map((FF => (0, Dv.jsxs)("li", {
                  className: FF.tone,
                  children: [(0, Dv.jsx)("b", {
                    children: oz(tF, FF.title)
                  }), null !== FF.hint && (0, Dv.jsx)("span", {
                    children: oz(tF, FF.hint)
                  })]
                }, FF.dir)))
              }), (0, Dv.jsx)(Kz, {
                status: zF
              })]
            })]
          })]
        })
      })
    }
    const iz = "buildAFactory2Game:",
      lz = 36e5,
      sz = 864e5;

    function Zz(FF, jF, pF) {
      return Math.max(0, Math.ceil((FF + jF - Math.max(pF, FF)) / 1e3))
    }

    function yz(FF) {
      return FF.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Jz(FF) {
      return "Homestead" === FF
    }

    function Rz(FF) {
      return function(FF) {
        let jF = 0;
        for (const pF of FF) {
          const FF = /^Island ([1-9]\d{0,5})$/.exec(pF);
          FF && (jF = Math.max(jF, Number(FF[1])))
        }
        return `Island ${jF+1}`
      }(FF.map((FF => FF.baf2IslandName)))
    }

    function Dz(FF, jF) {
      return function(FF) {
        return `${iz}islandsBlocked${FF[0].toUpperCase()}${FF.slice(1)}`
      }("degraded" === FF && 0 === jF ? "stuck" : FF)
    }

    function hz(FF) {
      return FF.filter((FF => {
        var jF;
        return !FF.baf2IslandActive && void 0 === FF.baf2IslandUnreadable && void 0 === (null === (jF = FF.baf2IslandCoop) || void 0 === jF ? void 0 : jF.baf2CoopState)
      })).length
    }

    function bz(FF) {
      return "coopMoving" === FF || "coopUnreachable" === FF
    }

    function Oz(FF, jF) {
      const pF = jF > 0;
      return {
        change: null === FF && !pF,
        switch: (null === FF || "degraded" === FF || bz(FF)) && !pF,
        rename: "loading" !== FF && "degraded" !== FF && "stuck" !== FF
      }
    }

    function Yz(FF, jF) {
      return void 0 === FF || "corrupt" === FF && jF
    }
    const Xz = IW;

    function Qz(FF, jF, pF) {
      if (null !== FF && void 0 !== FF && FF.untilGone) {
        var HF;
        return !("dismiss" === FF.untilGone && void 0 === (null === (HF = jF.baf2IslandCoop) || void 0 === HF ? void 0 : HF.baf2CoopState)) && pF - FF.atMs < 32500
      }
      return void 0 !== FF && pF - FF.atMs < Xz && jF.baf2IslandName === FF.from
    }
    const mz = IW;

    function Iz(FF) {
      return "core" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.core : "islands" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.backToCore : void 0
    }

    function Mz(FF) {
      return `\0${FF}\0`
    }

    function Tz(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const HF = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const vF of Object.keys(pF)) HF[vF] = Mz(vF);
      let oF = Object.keys(HF).length > 0 ? FF(jF, HF) : FF(jF);
      for (const [vF, WF] of Object.entries(pF)) oF = oF.split(Mz(vF)).join(WF);
      return oF
    }

    function Lz(FF, jF) {
      return FF ? jF ? "enabled" : "disabled" : "hidden"
    }
    const xz = {
      removed: `${iz}islandsCoopRemoved`,
      deleted: `${iz}islandsCoopDeleted`,
      notReady: `${iz}islandsCoopNotReady`,
      gone: `${iz}islandsCoopGone`
    };

    function fz(FF) {
      var jF;
      return "member" !== (null === (jF = FF.baf2IslandCoop) || void 0 === jF ? void 0 : jF.baf2CoopRole) && "newer" !== FF.baf2IslandUnreadable
    }

    function az(FF, jF, pF, HF, oF, vF) {
      const WF = FF.baf2IslandActive,
        tF = FF.baf2IslandUnreadable,
        KF = FF.baf2IslandCoop,
        zF = function(FF, jF, pF) {
          return {
            switch: FF.switch && void 0 === jF,
            delete: FF.change && Yz(jF, pF)
          }
        }(jF, tF, HF),
        CF = WF && void 0 !== KF && void 0 === KF.baf2CoopState && "coopUnreachable" === vF,
        qF = {
          switch: Lz((!WF || CF) && void 0 === tF, CF || zF.switch),
          switchLabel: CF ? "tryAgain" : "switch",
          rename: Lz(!0, jF.rename),
          delete: Lz(!WF, zF.delete),
          deleteWaits: !WF && Yz(tF, HF),
          people: Lz(void 0 !== FF.baf2IslandInvitable || oF && WF && void 0 === tF && void 0 === KF, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        gF = !WF && zF.delete;
      if (void 0 === KF) return pF ? {
        ...qF,
        delete: Lz(!WF, !1),
        deleteWaits: !1,
        note: gF ? {
          key: `${iz}islandsCoopKeepOwn`
        } : null
      } : qF;
      const iF = KF.baf2CoopState,
        lF = KF.baf2CoopMembers.length > 1,
        sF = {
          ...qF,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== iF && "member" === KF.baf2CoopRole) return {
        ...sF,
        dismiss: Lz(!0, jF.rename),
        note: {
          key: xz[iF],
          names: {
            owner: KF.baf2CoopOwner
          }
        }
      };
      if (void 0 !== iF) {
        let FF = {
          key: `${iz}islandsCoopOwnLost`
        };
        return gF && lF ? FF = {
          key: `${iz}islandsCoopDeleteMembers`
        } : gF && pF && (FF = {
          key: `${iz}islandsCoopKeepOwn`
        }), {
          ...sF,
          delete: Lz(!WF, zF.delete && !lF && !pF),
          deleteWaits: qF.deleteWaits && !lF && !pF,
          note: FF
        }
      }
      if ("member" === KF.baf2CoopRole) return {
        ...qF,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Lz(!0, WF ? jF.switch : jF.rename)
      };
      const ZF = KF.baf2CoopManageHere;
      let yF = null;
      var JF;
      ZF || WF ? gF && lF ? yF = {
        key: `${iz}islandsCoopDeleteMembers`
      } : gF && pF && (yF = {
        key: `${iz}islandsCoopKeepOwn`
      }) : yF = {
        key: null !== (JF = KF.baf2CoopLeft) && void 0 !== JF && JF.length ? `${iz}islandsCoopManageThereClaim` : `${iz}islandsCoopManageThere`
      };
      return {
        ...qF,
        rename: Lz(!0, jF.rename && ZF),
        delete: Lz(!WF, zF.delete && !lF && !pF),
        deleteWaits: qF.deleteWaits && !lF && !pF,
        people: "enabled",
        peopleLabel: "players",
        unshare: Lz(ZF && WF && !lF, jF.change),
        remove: ZF,
        note: yF
      }
    }

    function Vz(FF) {
      var jF;
      const pF = FF.baf2IslandCoop;
      if ("owner" !== (null === pF || void 0 === pF ? void 0 : pF.baf2CoopRole) || void 0 !== pF.baf2CoopState || null === (jF = pF.baf2CoopLeft) || void 0 === jF || !jF.length) return null;
      const HF = FF.baf2IslandActive && pF.baf2CoopManageHere;
      return {
        left: pF.baf2CoopLeft,
        claim: HF,
        goThere: !HF && pF.baf2CoopManageHere
      }
    }

    function Ez(FF) {
      return FF.baf2CoopMembers.length >= FF.baf2CoopMax
    }

    function dz(FF, jF, pF) {
      return void 0 !== FF && jF < FF.answer && pF - FF.atMs < Xz
    }
    const nz = "buildAFactory2Game:";

    function Bz(FF, jF) {
      return {
        onKeyDown: pF => {
          pF.stopPropagation(), pF.nativeEvent.isComposing || 229 === pF.nativeEvent.keyCode || ("Enter" === pF.key ? (pF.preventDefault(), FF()) : "Escape" === pF.key && (pF.preventDefault(), jF()))
        }
      }
    }

    function Az(FF) {
      return {
        onKeyDown: jF => {
          "Escape" !== jF.key || jF.nativeEvent.isComposing || (jF.preventDefault(), jF.stopPropagation(), FF())
        }
      }
    }

    function Uz(FF) {
      FF.currentTarget.select()
    }

    function ez(FF, jF) {
      (0, HF.useEffect)((() => {
        var pF;
        FF && (null === (pF = jF.current) || void 0 === pF || pF.scrollIntoView({
          block: "nearest"
        }))
      }), [FF, jF])
    }

    function Gz(FF) {
      const [jF, pF] = (0, HF.useState)(null);
      return (0, HF.useEffect)((() => {
        const jF = document.querySelector(".UiRequests"),
          HF = FF.current;
        if (!jF || !HF || "undefined" === typeof ResizeObserver) return;
        const oF = () => {
          const FF = jF.getBoundingClientRect(),
            oF = HF.getBoundingClientRect(),
            vF = HF.parentElement,
            WF = vF && parseFloat(getComputedStyle(vF).paddingTop) || 0,
            tF = function(FF, jF, pF, HF) {
              if (!FF || FF.height <= 0 || FF.right <= jF.left || FF.left >= jF.right) return null;
              const oF = Math.max(HF, FF.bottom + 8);
              return {
                marginTop: Math.round(oF - HF),
                maxHeight: Math.max(0, Math.floor(pF - oF - HF))
              }
            }(FF, oF, window.innerHeight, WF);
          pF((FF => (null === FF || void 0 === FF ? void 0 : FF.marginTop) === (null === tF || void 0 === tF ? void 0 : tF.marginTop) && (null === FF || void 0 === FF ? void 0 : FF.maxHeight) === (null === tF || void 0 === tF ? void 0 : tF.maxHeight) ? FF : tF))
        };
        oF();
        const vF = new ResizeObserver(oF);
        return vF.observe(jF), window.addEventListener("resize", oF), () => {
          vF.disconnect(), window.removeEventListener("resize", oF)
        }
      }), [FF]), jF
    }

    function Sz() {
      (0, HF.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function wz(FF) {
      (0, HF.useEffect)((() => {
        var jF;
        null === (jF = FF.current) || void 0 === jF || jF.focus()
      }), [FF])
    }

    function cz(FF) {
      const [jF, pF] = (0, HF.useState)(Date.now);
      return (0, HF.useEffect)((() => {
        const jF = window.setInterval((() => {
          pF(Date.now())
        }), FF);
        return () => {
          window.clearInterval(jF)
        }
      }), [FF]), jF
    }

    function uz(FF) {
      let {
        tier: jF,
        t: pF
      } = FF;
      const {
        kind: HF,
        short: oF
      } = ZF(jF), vF = iF(jF, lF), WF = pF(`${nz}${vF.key}`, {
        ...vF.params,
        name: pF(`${nz}${yF(jF).nameKey}`)
      });
      return (0, Dv.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Dv.jsx)("span", {
          className: bo()("Baf2IslandTierPip", {
            Stage: "tier" !== HF
          }),
          "aria-hidden": "true",
          children: oF
        }), WF]
      })
    }

    function rz(FF) {
      let {
        note: jF,
        className: pF,
        t: HF
      } = FF;
      return (0, Dv.jsx)("p", {
        className: bo()("Baf2IslandNote", pF),
        children: Tz(HF, jF.key, jF.names, jF.params)
      })
    }
    const kz = "buildAFactory2Game:";

    function Pz(FF) {
      let {
        message: jF,
        arrivedAtMs: pF,
        close: oF,
        leave: vF
      } = FF;
      const WF = VW(),
        {
          t: tF
        } = (0, Qo.C)(),
        KF = cz(1e3),
        zF = (0, HF.useRef)(null);
      Sz(), (0, HF.useEffect)((() => {
        var FF;
        null === (FF = zF.current) || void 0 === FF || FF.focus()
      }), []);
      const CF = Zz(pF, jF.baf2TransferInMs, KF),
        qF = pF + jF.baf2TransferInMs - 1e3,
        [gF, iF] = (0, HF.useState)(null);
      (0, HF.useEffect)((() => {
        const FF = window.setTimeout((() => {
          iF(qF)
        }), Math.max(0, qF - Date.now()));
        return () => {
          window.clearTimeout(FF)
        }
      }), [qF]);
      const lF = gF === qF || KF >= qF,
        sF = jF.baf2TransferIsland,
        ZF = jF.baf2TransferOwner;
      return (0, Dv.jsx)(ZW.b, {
        close: oF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Dv.jsxs)("section", {
          ref: zF,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              children: [(0, Dv.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === ZF ? Tz(tF, `${kz}islandsTransferOwn`, {
                  island: sF
                }) : Tz(tF, `${kz}islandsTransfer`, {
                  island: sF,
                  owner: ZF
                })
              }), (0, Dv.jsx)("p", {
                children: lF ? tF(`${kz}islandsTransferNow`) : tF(`${kz}islandsTransferIn`, {
                  time: Jv(tF, CF)
                })
              })]
            }), (0, Dv.jsx)(yW.h, {
              ariaLabel: tF(`${kz}islandsClose`),
              onClick: oF
            })]
          }), !lF && (0, Dv.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Dv.jsx)("p", {
              className: "Baf2TransferNote",
              children: tF(`${kz}islandsTransferNote`)
            }), (0, Dv.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Dv.jsx)(yW.f, {
                onClick: () => {
                  WF.send("baf2coopstay"), vF()
                },
                children: tF(`${kz}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Nz = pF(1659),
      FC = pF(1261),
      jC = pF.n(FC);
    const pC = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const HC = "buildAFactory2Game:",
      oC = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function vC(FF, jF, pF) {
      return void 0 === jF ? pF : "string" === typeof jF ? jF : Array.isArray(jF) ? jF.map((jF => "string" === typeof jF ? jF : "translationKey" in jF ? FF(jF.translationKey) : "")).join("") : FF(jF.translationKey)
    }

    function WC(FF) {
      const jF = {};
      for (const [pF, HF] of Object.entries(null !== FF && void 0 !== FF ? FF : {})) jF[pF] = HF < 0 ? yv(HF) : HF.toLocaleString("en-US");
      return jF
    }

    function tC(FF, jF) {
      const pF = jF ? "touch" : "mouse";
      return {
        use: FF(`${HC}lookUse_${pF}`),
        Use: FF(`${HC}lookUseStart_${pF}`)
      }
    }
    const KC = (0, HF.memo)((function(FF) {
      let {
        item: jF
      } = FF;
      return (0, Dv.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Dv.jsx)(Io.c, {
          itemName: jF,
          amount: 0
        })
      })
    }));

    function zC(FF) {
      let {
        label: jF,
        percent: pF,
        progress: HF
      } = FF;
      return (0, Dv.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${jF}: ${HF}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": pF,
          children: (0, Dv.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${pF}%`
            }
          })
        }), (0, Dv.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: HF
        })]
      })
    }

    function CC(FF) {
      let {
        chips: jF
      } = FF;
      return (0, Dv.jsx)("span", {
        className: "Baf2QuestChips",
        children: jF.map((FF => {
          let [jF, pF, HF] = FF;
          const oF = pF >= HF;
          return (0, Dv.jsxs)("span", {
            className: bo()("Baf2QuestChip", {
              Met: oF
            }),
            children: [(0, Dv.jsx)(KC, {
              item: jF
            }), (0, Dv.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: oF ? `\u2713${HF}` : `${pF}/${HF}`
            })]
          }, jF)
        }))
      })
    }

    function qC(FF, jF) {
      const {
        key: pF,
        params: HF
      } = iF(jF, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return FF(`${HC}${pF}`, {
        ...HF,
        name: FF(`${HC}${yF(jF).nameKey}`)
      })
    }

    function gC(FF) {
      let {
        core: jF,
        t: pF
      } = FF;
      const [HF, oF] = jF, vF = oF > 0 ? Math.floor(100 * HF / oF) : 100;
      return (0, Dv.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": pF(`${HC}questCoreLabel`, {
          have: String(HF),
          need: String(oF)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": vF,
        children: [(0, Dv.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: pF(`${HC}questCore`, {
            percent: String(vF)
          })
        }), (0, Dv.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Dv.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${vF}%`
            }
          })
        })]
      })
    }

    function iC(FF) {
      let {
        rows: jF,
        t: pF
      } = FF;
      const HF = jF.filter((FF => FF.done)).length;
      return (0, Dv.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": pF(`${HC}questStepsProgress`, {
          done: String(HF),
          total: String(jF.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": jF.length,
        "aria-valuenow": HF,
        children: jF.map((FF => (0, Dv.jsx)("span", {
          className: bo()("Baf2QuestSegment", {
            Done: FF.done,
            Current: FF.current
          })
        }, FF.id)))
      })
    }
    const lC = (0, HF.memo)(ZC, sC);

    function sC(FF, jF) {
      const pF = pF => FF.view.itemNames[pF] === jF.view.itemNames[pF];
      return FF.t === jF.t && FF.extra === jF.extra && (null === FF.row.item || pF(FF.row.item)) && FF.row.madeFor.every(pF) && FF.row.also.every(pF) && jC()(FF.row, jF.row)
    }

    function ZC(FF) {
      let {
        row: jF,
        view: pF,
        t: HF,
        extra: oF
      } = FF;
      const {
        isTouchScreen: vF
      } = (0, Ro.p)(["isTouchScreen"]), WF = jF.item ? function(FF, jF, pF) {
        return 1 !== pF && pC.has(FF) ? Xo(jF) : null
      }(jF.key, jF.item, jF.total) : null, tF = WF ? HF(WF) : jF.item ? vC(HF, pF.itemNames[jF.item], jF.item) : "", KF = jF.also.map((FF => vC(HF, pF.itemNames[FF], FF))), zF = KF.join(", "), CF = function(FF, jF) {
        var pF;
        return jF.length < 2 ? null !== (pF = jF[0]) && void 0 !== pF ? pF : "" : FF(`${HC}listAnd`, {
          rest: jF.slice(0, -1).join(FF(`${HC}listComma`)),
          last: jF[jF.length - 1]
        })
      }(HF, [tF, ...KF]), qF = HF(`${HC}${jF.key}`, {
        ...tC(HF, vF),
        ...WC(jF.params),
        item: tF,
        also: zF,
        itemList: CF,
        total: String(jF.total)
      }), [gF, ...iF] = qF.split("\n"), lF = jF.total > 1 && !jF.done && !jF.away;
      return (0, Dv.jsxs)("li", {
        className: bo()("Baf2QuestStep", {
          Done: jF.done,
          Current: jF.current,
          JustFinished: jF.justFinished,
          Away: jF.away
        }),
        children: [!jF.done && null !== jF.item && (0, Dv.jsx)(KC, {
          item: jF.item
        }), (jF.done || null === jF.item) && (0, Dv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: jF.done ? "\u2713" : "\u25cb"
        }), (0, Dv.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Dv.jsx)("strong", {
            children: gF
          }), iF.length > 0 && (0, Dv.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: iF.join(" ")
          }), !jF.done && jF.madeFor.length > 0 && (0, Dv.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: HF("buildAFactory2Game:questRowFor", {
              items: jF.madeFor.map((FF => vC(HF, pF.itemNames[FF], FF))).join(" \u2192 ")
            })
          }), lF && (0, Dv.jsx)(zC, {
            label: gF,
            percent: Math.round(100 * jF.amount / jF.total),
            progress: `${jF.amount.toLocaleString("en-US")}/${jF.total.toLocaleString("en-US")}`
          }), !jF.done && !jF.away && jF.chips && jF.chips.length > 0 && (0, Dv.jsx)(CC, {
            chips: jF.chips
          }), oF]
        })]
      })
    }
    const yC = "buildAFactory2Game:",
      JC = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      RC = {
        on: `${yC}tutorialButtonOn`,
        hud: `${yC}tutorialButtonHud`,
        off: `${yC}tutorialButtonOff`
      },
      DC = {
        on: `${yC}tutorialPickedOn`,
        hud: `${yC}tutorialPickedHud`,
        off: `${yC}tutorialPickedOff`
      };
    class hC {
      constructor(FF, jF, pF) {
        this.commands = FF, this.quests = jF, this.toasts = pF
      }
      next() {
        const FF = function(FF) {
            return LF[(LF.indexOf(FF) + 1) % LF.length]
          }(this.quests.get().tutorial),
          jF = this.quests.setTutorial(FF);
        this.commands.send(`baf2tutorial ${FF} ${jF}`), this.toasts.show({
          baf2ToastText: [(0, fF.de)({
            translationKey: DC[FF]
          }, fF.H.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function bC(FF, jF) {
      let [pF, HF] = jF;
      return FF(`${HC}${pF}`, WC(HF))
    }

    function OC(FF) {
      let [jF, pF] = FF;
      return jF + JSON.stringify(pF)
    }

    function YC(FF) {
      let {
        goal: jF,
        t: pF
      } = FF;
      return jF ? (0, Dv.jsx)("span", {
        className: "Baf2BookGoal",
        children: pF(`${HC}${jF}`)
      }) : null
    }

    function XC(FF) {
      let {
        view: jF,
        t: pF
      } = FF;
      if (!jF.name) return null;
      const HF = eo(jF.rows);
      return (0, Dv.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: pF(`${HC}currentQuest`)
        }), (0, Dv.jsx)("strong", {
          className: "Baf2BookTitle",
          children: bC(pF, jF.name)
        }), (0, Dv.jsx)(YC, {
          goal: jF.goal,
          t: pF
        }), HF.length > 1 && (0, Dv.jsx)(iC, {
          rows: HF,
          t: pF
        }), (0, Dv.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: jF.rows.map((FF => (0, Dv.jsx)(lC, {
            row: FF,
            view: jF,
            t: pF
          }, FF.id)))
        }), jF.reward && (0, Dv.jsxs)("span", {
          className: "Baf2BookReward",
          children: [pF(`${HC}questReward`), (0, Dv.jsx)(KC, {
            item: jF.reward
          }), vC(pF, jF.itemNames[jF.reward], jF.reward)]
        })]
      })
    }

    function QC(FF) {
      let {
        quest: jF,
        upcoming: pF,
        t: HF
      } = FF;
      return (0, Dv.jsxs)("li", {
        className: bo()("Baf2BookQuest", {
          Done: jF[3],
          Upcoming: pF
        }),
        children: [(0, Dv.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: jF[3] ? "\u2713" : "\u25cb"
        }), (0, Dv.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Dv.jsx)("strong", {
            className: "Baf2BookTitle",
            children: bC(HF, jF)
          }), (0, Dv.jsx)(YC, {
            goal: jF[2],
            t: HF
          })]
        })]
      })
    }

    function mC(FF) {
      let {
        done: jF,
        total: pF,
        t: HF
      } = FF;
      const oF = pF > 0 ? Math.round(100 * jF / pF) : 0,
        vF = HF(`${HC}questBookChapterProgress`, {
          done: String(jF),
          total: String(pF)
        });
      return (0, Dv.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": vF,
          "aria-valuemin": 0,
          "aria-valuemax": pF,
          "aria-valuenow": jF,
          children: (0, Dv.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${oF}%`
            }
          })
        }), (0, Dv.jsx)("span", {
          className: "Baf2BookProgressText",
          children: vF
        })]
      })
    }

    function IC(FF) {
      let {
        view: jF,
        tier: pF,
        quests: HF,
        t: oF
      } = FF;
      const vF = pF === jF.tier,
        WF = (null !== HF && void 0 !== HF ? HF : []).filter((FF => !FF[4])),
        tF = (null !== HF && void 0 !== HF ? HF : []).filter((FF => FF[4])),
        KF = WF.filter((FF => FF[3])).length,
        zF = vF && jF.name ? OC(jF.name) : null,
        CF = WF.findIndex((FF => !FF[3] && OC(FF) === zF));
      return (0, Dv.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Dv.jsx)("h3", {
            children: qC(oF, pF)
          }), WF.length > 0 && (0, Dv.jsx)(mC, {
            done: KF,
            total: WF.length,
            t: oF
          }), vF && jF.core && (0, Dv.jsx)(gC, {
            core: jF.core,
            t: oF
          })]
        }), (0, Dv.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === HF && vF && (0, Dv.jsx)(XC, {
            view: jF,
            t: oF
          }), WF.map(((FF, pF) => pF === CF ? (0, Dv.jsx)(XC, {
            view: jF,
            t: oF
          }, OC(FF)) : (0, Dv.jsx)(QC, {
            quest: FF,
            upcoming: !FF[3],
            t: oF
          }, OC(FF))))]
        }), vF && jF.side && (0, Dv.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Dv.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: oF(`${HC}questSide`)
          }), (0, Dv.jsx)("strong", {
            className: "Baf2BookTitle",
            children: bC(oF, jF.side.name)
          }), (0, Dv.jsx)(YC, {
            goal: jF.side.goal,
            t: oF
          }), (0, Dv.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Dv.jsx)(lC, {
              row: jF.side.row,
              view: jF,
              t: oF
            })
          })]
        }), tF.length > 0 && (0, Dv.jsxs)(Dv.Fragment, {
          children: [(0, Dv.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: oF(`${HC}questBookSidesDone`)
          }), (0, Dv.jsx)("ol", {
            className: "Baf2BookQuests",
            children: tF.map((FF => (0, Dv.jsx)(QC, {
              quest: FF,
              upcoming: !1,
              t: oF
            }, OC(FF))))
          })]
        })]
      })
    }

    function MC(FF) {
      var jF, pF, vF;
      let {
        store: WF,
        tutorial: tF,
        close: KF
      } = FF;
      const {
        t: zF
      } = (0, Qo.C)(), qF = (0, Nz.j)(ao, WF.get()), gF = null !== (jF = qF.tier) && void 0 !== jF ? jF : 1, [iF, lF] = (0, HF.useState)(null), yF = (null === iF || void 0 === iF ? void 0 : iF.at) === gF ? iF.tier : gF, JF = (0, HF.useRef)(null), RF = null !== qF.chapters;
      (0, HF.useEffect)((() => {
        var FF;
        JF.current && (JF.current.scrollTop = 0);
        const jF = null === (FF = JF.current) || void 0 === FF ? void 0 : FF.querySelector(".Baf2BookQuest.Current");
        if (JF.current && jF) {
          const FF = jF.getBoundingClientRect().bottom - JF.current.getBoundingClientRect().bottom;
          FF > 0 && (JF.current.scrollTop += Math.min(FF, jF.getBoundingClientRect().top - JF.current.getBoundingClientRect().top))
        }
      }), [yF, RF]);
      const DF = null === (pF = qF.chapters) || void 0 === pF ? void 0 : pF.find((FF => {
        let [jF] = FF;
        return jF === yF
      }));
      return (0, Dv.jsx)(ZW.b, {
        close: KF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Dv.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: oC,
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: zF(`${HC}questBookTitle`)
            }), (0, Dv.jsx)(yW.l, {
              className: "Baf2BookTutorialButton",
              disabled: !qF.tutorialKnown,
              ariaLabel: zF(RC[qF.tutorial]),
              title: zF(RC[qF.tutorial]),
              onClick: () => {
                tF.next()
              },
              children: (0, Dv.jsx)(mo.e, {
                name: JC[qF.tutorial]
              })
            }), (0, Dv.jsx)(yW.h, {
              onClick: KF
            })]
          }), (0, Dv.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": zF(`${HC}questBookChapters`),
            "data-pad-initial-area": !0,
            children: oF.slice(0, CF()).map(((FF, jF) => {
              const pF = jF + 1,
                {
                  kind: HF,
                  short: oF
                } = ZF(pF),
                vF = sF(pF, gF),
                WF = vF ? zF(`${HC}coreAtomicHidden`) : qC(zF, pF);
              return (0, Dv.jsx)("li", {
                children: (0, Dv.jsx)("button", {
                  type: "button",
                  className: bo()({
                    Stage: "tier" !== HF,
                    Atomic: "atomic" === HF,
                    Current: pF === gF,
                    Selected: pF === yF
                  }),
                  disabled: pF > gF,
                  "aria-pressed": pF === yF,
                  "aria-label": WF,
                  title: vF ? void 0 : WF,
                  onClick: () => {
                    lF({
                      tier: pF,
                      at: gF
                    })
                  },
                  children: vF ? "?" : oF
                })
              }, FF.nameKey)
            }))
          }), (0, Dv.jsxs)("div", {
            ref: JF,
            className: "Baf2BookBody",
            children: [Ao(qF) && yF === gF && (0, Dv.jsx)("p", {
              className: "Baf2BookEmpty",
              children: zF(`${HC}questBookAllDone`)
            }), (0, Dv.jsx)(IC, {
              view: qF,
              tier: yF,
              quests: null !== (vF = null === DF || void 0 === DF ? void 0 : DF[1]) && void 0 !== vF ? vF : null,
              t: zF
            })]
          })]
        })
      })
    }
    const TC = "buildAFactory2Game:";

    function LC(FF) {
      let {
        tiers: jF,
        from: pF,
        tier: HF,
        shown: oF,
        Di: vF
      } = FF;
      const {
        t: WF
      } = (0, Qo.C)(), tF = jF.map(((FF, jF) => {
        const tF = pF + jF,
          {
            kind: KF,
            short: zF
          } = ZF(tF),
          CF = sF(tF, HF);
        return (0, Dv.jsx)("li", {
          children: (0, Dv.jsx)("button", {
            type: "button",
            className: bo()({
              Stage: "tier" !== KF,
              Silhouette: CF,
              Reached: tF <= HF,
              Current: tF === HF,
              Next: tF === HF + 1,
              Selected: tF === oF
            }),
            disabled: CF,
            "aria-pressed": tF === oF,
            "aria-label": CF ? WF(`${TC}coreAtomicHidden`) : void 0,
            title: CF ? void 0 : WF(`${TC}${FF.nameKey}`),
            onClick: () => {
              vF(tF)
            },
            children: CF ? "?" : zF
          })
        }, FF.nameKey)
      }));
      return (0, Dv.jsx)(Dv.Fragment, {
        children: tF
      })
    }

    function xC(FF) {
      let {
        id: jF,
        label: pF,
        tiers: HF,
        from: oF,
        ...vF
      } = FF;
      return (0, Dv.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Dv.jsx)("span", {
          id: jF,
          className: "Baf2CoreLadderLabel",
          children: pF
        }), (0, Dv.jsx)("ol", {
          "aria-labelledby": jF,
          children: (0, Dv.jsx)(LC, {
            ...vF,
            tiers: HF,
            from: oF
          })
        })]
      })
    }

    function fC(FF) {
      const {
        t: jF
      } = (0, Qo.C)(), pF = oF.findIndex((FF => void 0 !== FF.stage)), HF = oF.findIndex((FF => void 0 !== FF.reactorTier)), vF = pF < 0 ? oF : oF.slice(0, pF), WF = pF < 0 ? [] : oF.slice(pF, HF < 0 ? void 0 : HF), KF = HF < 0 || !tF() ? [] : oF.slice(HF);
      return (0, Dv.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Dv.jsx)(xC, {
          ...FF,
          id: "baf2CoreTiersLabel",
          label: jF(`${TC}coreTiersLabel`),
          tiers: vF,
          from: 1
        }), WF.length > 0 && (0, Dv.jsx)(xC, {
          ...FF,
          id: "baf2CoreStagesLabel",
          label: jF(`${TC}coreStagesLabel`),
          tiers: WF,
          from: pF + 1
        }), KF.length > 0 && (0, Dv.jsx)(xC, {
          ...FF,
          id: "baf2CoreAtomicLabel",
          label: jF(`${TC}coreAtomicLabel`),
          tiers: KF,
          from: HF + 1
        })]
      })
    }
    const aC = "buildAFactory2Game:";

    function VC(FF) {
      let {
        item: jF,
        itemNames: pF,
        children: HF
      } = FF;
      return (0, Dv.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Dv.jsx)(Io.c, {
            itemName: jF,
            amount: 0
          })
        }), (0, Dv.jsx)(Mo.d, {
          text: pF[jF]
        }), HF]
      })
    }

    function EC(FF) {
      const jF = new Map;
      for (const {
          block: HF
        }
        of FF.newDeposits) {
        var pF;
        jF.set(HF, (null !== (pF = jF.get(HF)) && void 0 !== pF ? pF : 0) + 1)
      }
      return [...jF]
    }

    function dC(FF) {
      let {
        value: jF,
        label: pF,
        more: HF
      } = FF;
      return (0, Dv.jsxs)("li", {
        children: [(0, Dv.jsx)("strong", {
          children: jF
        }), (0, Dv.jsx)("span", {
          children: pF
        }), HF > 0 && (0, Dv.jsxs)("em", {
          children: ["+", HF]
        })]
      })
    }

    function nC(FF) {
      let {
        items: jF,
        itemNames: pF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), [vF, WF] = (0, HF.useState)(null), tF = null !== vF && jF.includes(vF) ? vF : null;
      return (0, Dv.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Dv.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: oF(`${aC}coreRewardUnlocks`)
        }), (0, Dv.jsx)("ul", {
          children: jF.map((FF => (0, Dv.jsx)("li", {
            children: (0, Dv.jsx)("button", {
              type: "button",
              className: bo()("Baf2PanelIcon", {
                Picked: FF === tF
              }),
              title: (0, jv.c)(oF, FF),
              "aria-label": (0, jv.c)(oF, FF),
              "aria-pressed": FF === tF,
              onClick: () => {
                WF(FF === tF ? null : FF)
              },
              children: (0, Dv.jsx)(Io.c, {
                itemName: FF,
                amount: 0
              })
            })
          }, FF)))
        }), (0, Dv.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== tF && (0, Dv.jsxs)(Dv.Fragment, {
            children: [(0, Dv.jsx)(Mo.d, {
              text: pF[tF]
            }), " \xb7 ", (0, Dv.jsx)(Mo.d, {
              text: pF[MF(tF)]
            })]
          }), null === tF && oF(`${aC}coreRecipeTap`)]
        })]
      })
    }

    function BC(FF) {
      var jF, pF;
      let {
        def: HF,
        tier: oF,
        itemNames: vF
      } = FF;
      const {
        t: WF
      } = (0, Qo.C)(), tF = oF > 1 ? yF(oF - 1) : void 0, KF = Math.round(2 * HF.islandRadius), zF = tF ? Math.round(2 * tF.islandRadius) : KF, CF = oF >= 3 ? bH(oF) : null;
      return (0, Dv.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Dv.jsxs)("ul", {
          className: bo()("Baf2CoreStats", {
            Four: null !== CF
          }),
          children: [(0, Dv.jsx)(dC, {
            value: `${KF}\xd7${KF}`,
            label: WF(`${aC}coreStatIsland`),
            more: KF - zF
          }), (0, Dv.jsx)(dC, {
            value: String(HF.machineAllowance),
            label: WF(`${aC}coreStatMachines`),
            more: HF.machineAllowance - (null !== (jF = null === tF || void 0 === tF ? void 0 : tF.machineAllowance) && void 0 !== jF ? jF : HF.machineAllowance)
          }), (0, Dv.jsx)(dC, {
            value: String(HF.beltAllowance),
            label: WF(`${aC}coreStatBelts`),
            more: HF.beltAllowance - (null !== (pF = null === tF || void 0 === tF ? void 0 : tF.beltAllowance) && void 0 !== pF ? pF : HF.beltAllowance)
          }), null !== CF && (0, Dv.jsx)(dC, {
            value: String(CF),
            label: WF(`${aC}coreStatStorage`),
            more: CF - (tF ? bH(oF - 1) : CF)
          })]
        }), HF.reward && (0, Dv.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Dv.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: WF(`${aC}coreRewardItem`)
          }), (0, Dv.jsx)(VC, {
            item: HF.reward,
            itemNames: vF
          })]
        }), HF.newDeposits.length > 0 && (0, Dv.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Dv.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: WF(HF.newDeposits.length > 1 ? `${aC}coreRewardDeposits` : `${aC}coreRewardDeposit`)
          }), EC(HF).map((FF => {
            let [jF, pF] = FF;
            return (0, Dv.jsx)(VC, {
              item: jF,
              itemNames: vF,
              children: pF > 1 && ` \xd7${pF}`
            }, jF)
          }))]
        }), HF.unlocks.length > 0 && (0, Dv.jsx)(nC, {
          items: HF.unlocks,
          itemNames: vF
        }), (0, Dv.jsx)(AC, {
          tier: oF
        })]
      })
    }

    function AC(FF) {
      let {
        tier: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)(), HF = so[jF];
      if (!HF) return null;
      const oF = io(jF, 0, 0).barrierMax !== io(jF - 1, 0, 0).barrierMax;
      return (0, Dv.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Dv.jsx)(Io.c, {
            itemName: oF ? to.Chestplate : Wo,
            amount: 0
          })
        }), pF(`${aC}gearPerkLine`, {
          perk: pF(`${aC}${HF}`)
        })]
      })
    }

    function UC(FF, jF) {
      return null === FF ? jF : FF.value
    }

    function eC(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === FF || pF - FF.atMs >= HF ? null : oF(FF.value, jF) ? FF.armed ? null : FF : FF.armed ? FF : {
        ...FF,
        armed: !0
      }
    }

    function GC(FF, jF) {
      const pF = jF.filter((jF => {
        var pF;
        return !1 !== (null === (pF = FF.get(jF)) || void 0 === pF ? void 0 : pF.value)
      }));
      for (const [HF, oF] of FF) oF.value && !jF.includes(HF) && pF.push(HF);
      return pF
    }

    function SC(FF, jF, pF, oF) {
      const [vF, WF] = (0, HF.useState)((() => new Map)), tF = () => {
        WF((jF => function(FF, jF, pF, HF) {
          var oF;
          let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            WF = null;
          for (const [tF, KF] of FF) {
            const oF = eC(KF, jF(tF), pF, HF, vF);
            oF !== KF && (WF ??= new Map(FF), null === oF ? WF.delete(tF) : WF.set(tF, oF))
          }
          return null !== (oF = WF) && void 0 !== oF ? oF : FF
        }(jF, FF, Date.now(), pF, oF)))
      };
      (0, HF.useEffect)((() => {
        tF()
      }), [jF, pF]), (0, HF.useEffect)((() => {
        if (0 === vF.size) return;
        const FF = Math.min(...[...vF.values()].map((FF => FF.atMs))),
          jF = setTimeout(tF, Math.max(0, FF + pF - Date.now()) + 1);
        return () => {
          clearTimeout(jF)
        }
      }), [vF, jF, pF]);
      return [vF, (jF, pF) => {
        WF((HF => {
          const vF = new Map(HF);
          return vF.set(jF, function(FF, jF, pF) {
            return {
              value: FF,
              atMs: pF,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(FF, jF)
            }
          }(pF, FF(jF), Date.now(), oF)), vF
        }))
      }]
    }
    const wC = "buildAFactory2Game:";

    function cC(FF) {
      let {
        message: jF,
        itemNames: pF
      } = FF;
      const oF = VW(),
        {
          t: vF
        } = (0, Qo.C)(),
        [WF, tF] = (0, HF.useState)(!1),
        [KF, zF] = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IW;
          const [pF, HF] = SC((jF => FF.includes(jF)), FF, jF, Object.is);
          return [GC(pF, FF), HF]
        }(jF.baf2CoreBankPaused),
        CF = new Set(KF),
        qF = [...jF.baf2CoreBanked];
      for (const HF of CF) qF.some((FF => {
        let [jF] = FF;
        return jF === HF
      })) || qF.push([HF, 0]);
      return 0 === qF.length ? null : (0, Dv.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Dv.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": WF,
          onClick: () => {
            tF(!WF)
          },
          children: [(0, Dv.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: vF(`${wC}coreBankedLater`)
          }), (0, Dv.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: qF.map((FF => {
              let [jF, pF] = FF;
              const HF = CF.has(jF);
              return (0, Dv.jsxs)("span", {
                className: bo()({
                  Paused: HF
                }),
                title: HF ? vF(`${wC}coreBankPausedTag`) : void 0,
                children: [(0, Dv.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Dv.jsx)(Io.c, {
                    itemName: jF,
                    amount: 0
                  })
                }), pF, HF && (0, Dv.jsx)(mo.e, {
                  name: "pause"
                })]
              }, jF)
            }))
          }), (0, Dv.jsx)(mo.e, {
            name: WF ? "angle-up" : "angle-down"
          })]
        }), WF && (0, Dv.jsxs)(Dv.Fragment, {
          children: [(0, Dv.jsx)("ul", {
            children: qF.map((FF => {
              let [jF, HF] = FF;
              const WF = CF.has(jF);
              return (0, Dv.jsxs)("li", {
                children: [(0, Dv.jsxs)(VC, {
                  item: jF,
                  itemNames: pF,
                  children: [(0, Dv.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: HF
                  }), WF && (0, Dv.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: vF(`${wC}coreBankPausedTag`)
                  })]
                }), (0, Dv.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Dv.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === HF,
                    onClick: () => {
                      oF.send(`baf2corewithdraw ${HF} ${jF}`)
                    },
                    children: vF(`${wC}coreTake`)
                  }), (0, Dv.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      oF.send(`${DF} ${jF}`), zF(jF, !WF)
                    },
                    children: vF(WF ? `${wC}coreBankResume` : `${wC}coreBankStop`)
                  })]
                })]
              }, jF)
            }))
          }), (0, Dv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vF(`${wC}coreBankNote`)
          })]
        })]
      })
    }
    const uC = "buildAFactory2Game:";

    function rC(FF) {
      const jF = Math.max(0, Math.floor(FF));
      return `${Math.floor(jF/60)}:${String(jF%60).padStart(2,"0")}`
    }

    function kC(FF) {
      let {
        item: jF
      } = FF;
      return (0, Dv.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Dv.jsx)(Io.c, {
          itemName: jF,
          amount: 0
        })
      })
    }

    function PC() {
      return (0, Dv.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Dv.jsx)(mo.e, {
          name: "bolt"
        })
      })
    }

    function NC(FF) {
      let {
        charge: jF,
        hint: pF,
        itemNames: HF
      } = FF;
      const oF = VW(),
        {
          t: vF
        } = (0, Qo.C)(),
        [WF, tF, KF, zF, CF, qF, gF] = jF,
        [iF, lF] = function(FF) {
          var jF;
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IW,
            HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [oF, vF] = SC((() => FF), FF, pF, HF);
          return [UC(null !== (jF = oF.get("")) && void 0 !== jF ? jF : null, FF), FF => {
            vF("", FF)
          }]
        }(gF),
        sF = iF === gF ? qF : !iF,
        ZF = zF >= CF,
        yF = WF.find((FF => {
          let [, jF, pF] = FF;
          return pF < .9 * jF
        }));
      let JF = `${uC}coreChargeWaiting`,
        RF = {};
      return ZF ? JF = `${uC}coreChargeDone` : iF ? JF = `${uC}coreChargeStopped` : sF && pF ? (JF = `${uC}${pF[0]}`, RF = {
        item: (0, jv.c)(vF, pF[1])
      }) : sF && yF ? (JF = `${uC}coreChargeShort`, RF = {
        item: (0, jv.c)(vF, yF[0])
      }) : sF && tF > 0 && !KF ? JF = `${uC}coreChargePower` : sF && (JF = `${uC}coreChargeRunning`), (0, Dv.jsxs)("div", {
        className: bo()("Baf2CoreCharge", {
          Waiting: !sF && !ZF,
          Done: ZF
        }),
        children: [(0, Dv.jsxs)("h4", {
          children: [vF(`${uC}coreChargeTitle`), (0, Dv.jsx)("span", {
            children: vF(`${uC}coreChargeProgress`, {
              done: rC(zF),
              need: rC(CF)
            })
          })]
        }), (0, Dv.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Dv.jsx)("div", {
            style: {
              width: 100 * Math.min(zF, CF) / CF + "%"
            }
          })
        }), (0, Dv.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [WF.map((FF => {
            var jF;
            let [pF, oF, WF] = FF;
            const tF = WF >= .9 * oF;
            return (0, Dv.jsxs)("li", {
              className: bo()({
                Done: tF,
                Short: sF && !tF
              }),
              children: [(0, Dv.jsx)(kC, {
                item: pF
              }), (0, Dv.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Dv.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Dv.jsx)(Mo.d, {
                    text: null !== (jF = HF[pF]) && void 0 !== jF ? jF : pF
                  }), (0, Dv.jsx)("span", {
                    children: vF(`${uC}coreChargeItem`, {
                      now: String(WF),
                      need: String(oF)
                    })
                  })]
                }), (0, Dv.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Dv.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*WF/oF)}%`
                    }
                  })
                })]
              })]
            }, pF)
          })), tF > 0 && (0, Dv.jsxs)("li", {
            className: bo()("Baf2CoreChargePower", {
              Short: sF && !KF
            }),
            children: [(0, Dv.jsx)(PC, {}), (0, Dv.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Dv.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Dv.jsx)("span", {
                  children: vF(`${uC}coreChargePowerRow`, {
                    power: kF(tF)
                  })
                })
              })
            })]
          })]
        }), (0, Dv.jsx)("p", {
          className: "Baf2CoreHint",
          children: vF(JF, RF)
        }), !ZF && (sF || iF) && (0, Dv.jsx)("button", {
          type: "button",
          className: bo()("Baf2CoreChargeToggle", {
            Stopped: iF
          }),
          onClick: () => {
            oF.send(bF), lF(!iF)
          },
          children: vF(iF ? `${uC}coreChargeRestart` : `${uC}coreChargeStop`)
        })]
      })
    }

    function Fq(FF) {
      let {
        charge: jF,
        reached: pF,
        itemNames: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)();
      return (0, Dv.jsxs)("div", {
        className: bo()("Baf2CoreCharge", {
          Done: pF
        }),
        children: [(0, Dv.jsxs)("h4", {
          children: [oF(`${uC}coreChargeTitle`), (0, Dv.jsx)("span", {
            children: oF(`${uC}coreChargeSpecTime`, {
              time: rC(jF.seconds)
            })
          })]
        }), (0, Dv.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [jF.items.map((FF => {
            var jF;
            let {
              item: vF,
              amount: WF
            } = FF;
            return (0, Dv.jsxs)("li", {
              className: bo()({
                Done: pF
              }),
              children: [(0, Dv.jsx)(kC, {
                item: vF
              }), (0, Dv.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Dv.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Dv.jsx)(Mo.d, {
                    text: null !== (jF = HF[vF]) && void 0 !== jF ? jF : vF
                  }), (0, Dv.jsx)("span", {
                    children: oF(`${uC}coreChargeSpecItem`, {
                      need: String(WF)
                    })
                  })]
                })
              })]
            }, vF)
          })), jF.powerPerS > 0 && (0, Dv.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Dv.jsx)(PC, {}), (0, Dv.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Dv.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Dv.jsx)("span", {
                  children: oF(`${uC}coreChargePowerRow`, {
                    power: kF(jF.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const jq = "buildAFactory2Game:";

    function pq(FF) {
      let {
        def: jF,
        reached: pF,
        banked: HF,
        itemNames: oF
      } = FF;
      const {
        t: vF
      } = (0, Qo.C)();
      return (0, Dv.jsx)("ul", {
        className: "Baf2CoreCost",
        children: jF.cost.map((FF => {
          let {
            item: jF,
            amount: WF
          } = FF;
          const tF = pF ? 0 : HF(jF);
          return (0, Dv.jsx)("li", {
            children: (0, Dv.jsx)(VC, {
              item: jF,
              itemNames: oF,
              children: (0, Dv.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: tF > 0 ? vF(`${jq}coreBankedFor`, {
                  amount: String(tF),
                  total: String(WF)
                }) : `\xd7${WF}`
              })
            })
          }, jF)
        }))
      })
    }

    function Hq(FF, jF) {
      if (jF >= CF()) return FF(`${jq}coreMaxTier`);
      const pF = zF[jF + 1];
      return pF && !pF.startsWith("upgradeCore") ? FF(`${jq}coreGateQuest`, {
        quest: FF(`${jq}quest_${pF}`)
      }) : FF(`${jq}coreGateClosed`)
    }

    function oq() {
      const {
        t: FF
      } = (0, Qo.C)(), jF = VW(), pF = (0, HF.useRef)(null), oF = (0, HF.useRef)(Date.now());
      return ez(!0, pF), (0, Dv.jsx)("div", {
        ref: pF,
        className: "Baf2CoreGrow",
        children: (0, Dv.jsx)(yW.l, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - oF.current >= 600 && jF.send(RF)
          },
          children: FF(`${jq}coreGrow`)
        })
      })
    }

    function vq(FF) {
      let {
        message: jF,
        itemNames: pF,
        next: HF
      } = FF;
      const oF = VW(),
        {
          t: vF
        } = (0, Qo.C)(),
        WF = jF.baf2CoreTier,
        tF = jF.baf2CoreReady,
        KF = jF.baf2CoreNeeds.filter((FF => {
          let [, jF, pF, HF] = FF;
          return HF > 0 && jF < pF
        })),
        zF = jF.baf2CoreNeeds.every((FF => {
          let [, jF, pF] = FF;
          return jF >= pF
        })),
        CF = jF.baf2CoreKeep;
      return (0, Dv.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [tF && (0, Dv.jsx)(oq, {}), (0, Dv.jsx)("h3", {
            children: vF(`${jq}coreBring`)
          }), (0, Dv.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: jF.baf2CoreNeeds.map((FF => {
              let [jF, HF, WF, tF] = FF;
              return (0, Dv.jsxs)("li", {
                className: bo()({
                  Done: HF >= WF
                }),
                children: [(0, Dv.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Dv.jsx)(Io.c, {
                    itemName: jF,
                    amount: 0
                  })
                }), (0, Dv.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Dv.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Dv.jsx)(Mo.d, {
                      text: pF[jF]
                    }), (0, Dv.jsxs)("span", {
                      children: [HF, "/", WF]
                    })]
                  }), (0, Dv.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Dv.jsx)("div", {
                      style: {
                        width: 100 * HF / WF + "%"
                      }
                    }), tF > 0 && (0, Dv.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * tF / WF + "%"
                      }
                    })]
                  })]
                }), tF > 0 && HF < WF && (0, Dv.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    oF.send(`${hF} ${jF}`)
                  },
                  children: vF(`${jq}coreDeposit`, {
                    amount: String(tF)
                  })
                })]
              }, jF)
            }))
          }), jF.baf2CoreCharge && (0, Dv.jsx)(NC, {
            charge: jF.baf2CoreCharge,
            hint: jF.baf2CoreChargeHint,
            itemNames: pF
          }), !tF && KF.length > 1 && (0, Dv.jsx)(yW.l, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              oF.send(RF)
            },
            children: vF(`${jq}coreHandOver`)
          }), !tF && void 0 !== CF && (0, Dv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vF(`${jq}coreKeepRest`, {
              item: (0, jv.c)(vF, CF)
            })
          }), !tF && !zF && 0 === KF.length && void 0 === CF && (0, Dv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vF(`${jq}coreNothingHeld`)
          }), (0, Dv.jsx)(cC, {
            message: jF,
            itemNames: pF
          })]
        }), (0, Dv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Dv.jsx)("h3", {
            children: vF(`${jq}coreRewards`)
          }), (0, Dv.jsx)(BC, {
            def: HF,
            tier: WF + 1,
            itemNames: pF
          })]
        })]
      })
    }

    function Wq(FF) {
      let {
        message: jF,
        itemNames: pF,
        shown: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), vF = jF.baf2CoreTier, WF = yF(HF), tF = HF <= vF, KF = new Map(jF.baf2CoreBanked), zF = !JF(vF, OF(jF)) && HF === vF;
      return (0, Dv.jsxs)("div", {
        className: bo()("Baf2CoreBody", {
          Locked: !tF
        }),
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Dv.jsx)("h3", {
            children: oF(tF ? `${jq}coreItTook` : `${jq}coreItNeeds`)
          }), 0 === WF.cost.length && (0, Dv.jsx)("p", {
            className: "Baf2CoreHint",
            children: oF(`${jq}coreTierStart`)
          }), WF.cost.length > 0 && (0, Dv.jsx)(pq, {
            def: WF,
            reached: tF,
            banked: FF => {
              var jF;
              return function(FF, jF, pF, HF) {
                let oF = FF;
                for (let WF = jF + 2; WF <= pF; WF++) {
                  var vF;
                  const FF = yF(WF).cost.find((FF => FF.item === HF)),
                    jF = Math.min(oF, null !== (vF = null === FF || void 0 === FF ? void 0 : FF.amount) && void 0 !== vF ? vF : 0);
                  if (WF === pF) return jF;
                  oF -= jF
                }
                return 0
              }(null !== (jF = KF.get(FF)) && void 0 !== jF ? jF : 0, vF, HF, FF)
            },
            itemNames: pF
          }), WF.charge && (0, Dv.jsx)(Fq, {
            charge: WF.charge,
            reached: tF,
            itemNames: pF
          }), zF && (0, Dv.jsxs)(Dv.Fragment, {
            children: [(0, Dv.jsx)("p", {
              className: "Baf2CoreHint",
              children: Hq(oF, vF)
            }), (0, Dv.jsx)(cC, {
              message: jF,
              itemNames: pF
            })]
          })]
        }), (0, Dv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Dv.jsx)("h3", {
            children: oF(tF ? `${jq}coreGave` : `${jq}coreLockedRewards`)
          }), (0, Dv.jsx)(BC, {
            def: WF,
            tier: HF,
            itemNames: pF
          })]
        })]
      })
    }

    function tq(FF, jF) {
      const {
        key: pF,
        params: HF
      } = iF(jF - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return FF(`${jq}${pF}`, HF)
    }
    const Kq = "buildAFactory2Game:",
      zq = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Cq = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function qq(FF) {
      let {
        view: jF,
        close: pF,
        askIslands: oF
      } = FF;
      const {
        t: vF
      } = (0, Qo.C)(), [WF, tF] = (0, HF.useState)(!1);
      (0, HF.useEffect)((() => {
        if (!WF) return;
        const FF = window.setTimeout((() => {
          tF(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(FF)
        }
      }), [WF]);
      const {
        message: KF,
        itemNames: zF
      } = jF, CF = KF.baf2CoreTier, qF = yF(CF), gF = JF(CF, OF(KF)), [sF, ZF] = KF.baf2CoreMachines, [RF, DF] = KF.baf2CoreBelts, hF = KF.baf2CoreStorage, bF = KF.baf2CoreReady, [YF, XF] = (0, HF.useState)(null), QF = (null === YF || void 0 === YF ? void 0 : YF.at) === CF && YF.ready === bF ? YF.tier : gF ? CF + 1 : CF;
      let mF = "coreTierLocked";
      QF <= CF ? mF = "coreTierReached" : QF === CF + 1 && (mF = "coreTierNext");
      const IF = vF(`${Kq}${yF(QF).nameKey}`),
        MF = QF === CF + 1 ? gF : null,
        TF = iF(QF, {
          tier: mF,
          stage: zq[mF],
          atomic: Cq[mF]
        }),
        LF = vF(`${Kq}${TF.key}`, {
          ...TF.params,
          name: IF
        }),
        xF = iF(CF, lF),
        fF = vF(`${Kq}${xF.key}`, {
          ...xF.params,
          name: vF(`${Kq}${qF.nameKey}`)
        });
      return (0, Dv.jsx)(ZW.b, {
        close: pF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Dv.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              children: [(0, Dv.jsx)("h2", {
                id: "baf2CoreTitle",
                children: vF(`${Kq}coreTitle`)
              }), void 0 !== KF.baf2CoreIslandName && (0, Dv.jsx)("p", {
                className: "Baf2CoreIsland",
                children: KF.baf2CoreIslandName
              }), (0, Dv.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Dv.jsx)("span", {
                  children: fF
                }), (0, Dv.jsx)("span", {
                  className: bo()({
                    Full: sF >= ZF
                  }),
                  children: vF(`${Kq}coreMachineCount`, {
                    amount: String(sF),
                    total: String(ZF)
                  })
                }), (0, Dv.jsx)("span", {
                  className: bo()({
                    Full: RF >= DF
                  }),
                  children: vF(`${Kq}coreBeltCount`, {
                    amount: String(RF),
                    total: String(DF)
                  })
                }), void 0 !== hF && (0, Dv.jsx)("span", {
                  className: bo()({
                    Full: hF[0] >= hF[1]
                  }),
                  children: vF(`${Kq}coreStorageCount`, {
                    amount: String(hF[0]),
                    total: String(hF[1])
                  })
                })]
              })]
            }), (0, Dv.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [KF.baf2CoreIslands && (0, Dv.jsx)(yW.f, {
                className: "Baf2CoreIslandsButton",
                disabled: WF,
                onClick: () => {
                  tF(!0), oF()
                },
                children: vF(`${Kq}islandsOpenButton`)
              }), (0, Dv.jsx)(yW.h, {
                onClick: pF
              })]
            })]
          }), (0, Dv.jsx)(fC, {
            tier: CF,
            shown: QF,
            Di: FF => {
              XF({
                tier: FF,
                at: CF,
                ready: bF
              })
            }
          }), (0, Dv.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [LF, QF > CF + 1 && (0, Dv.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: tq(vF, QF)
            })]
          }), 6 === QF && QF > CF && (0, Dv.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: vF(`${Kq}coreStagesNote`)
          }), 11 === QF && QF > CF && (0, Dv.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: vF(`${Kq}coreAtomicNote`)
          }), MF && (0, Dv.jsx)(vq, {
            message: KF,
            itemNames: zF,
            next: MF
          }), !MF && (0, Dv.jsx)(Wq, {
            message: KF,
            itemNames: zF,
            shown: QF
          })]
        })
      })
    }
    const gq = {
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
    const iq = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: vv,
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

    function lq(FF) {
      return FF.baf2DropCometOreOnly ? "dropCometOre" : FF.baf2DropCometIsotope ? "seed" === FF.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function sq(FF) {
      let {
        message: jF,
        quests: pF,
        close: oF,
        leave: vF
      } = FF;
      const WF = VW(),
        {
          t: tF
        } = (0, Qo.C)(),
        KF = (0, Nz.j)(ao, pF.get()),
        zF = function(FF) {
          var jF;
          if (!xF(FF.tutorial)) return null;
          const pF = FF.rows.find((FF => FF.current)),
            HF = pF ? gq[pF.key] : void 0;
          return null !== (jF = null !== HF && void 0 !== HF ? HF : FF.side ? gq[FF.side.row.key] : void 0) && void 0 !== jF ? jF : null
        }(KF),
        CF = null === KF.tier || Kv(KF.tier),
        qF = CF ? iq : iq.filter((FF => {
          let {
            item: jF
          } = FF;
          return jF !== vv
        })),
        [gF, iF] = (0, HF.useState)(null),
        lF = null !== gF && void 0 !== gF ? gF : !jF.baf2DropFoundSalvage && CF,
        sF = jF.baf2DropRuinDistance,
        ZF = jF.baf2DropComet,
        yF = jF.baf2DropOldWorks,
        JF = jF.baf2DropGrove,
        RF = function(FF) {
          return 2 + Number(void 0 !== FF.baf2DropComet) + Number(!!FF.baf2DropOwedComet || void 0 !== FF.baf2DropOwedWaitMinutes) + Number(void 0 !== FF.baf2DropDigDistance) + Number(void 0 !== FF.baf2DropOldWorks) + Number(void 0 !== FF.baf2DropGrove)
        }(jF),
        DF = FF => {
          WF.send(function(FF) {
            return `baf2drop ${FF}`
          }(FF)), vF()
        };
      let hF = tF("buildAFactory2Game:dropRuinNone");
      if (null !== sF) {
        let FF = jF.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        jF.baf2DropRuinOldWorks && (FF = "dropRuinOldWorks");
        const pF = void 0 === jF.baf2DropRuinCluster ? tF("buildAFactory2Game:dropRuinOpen") : tF("buildAFactory2Game:dropRuinCluster", {
          count: String(jF.baf2DropRuinCluster)
        });
        hF = `${tF(`buildAFactory2Game:${FF}`,{distance:String(sF)})} ${pF}`
      }
      let bF = tF("buildAFactory2Game:dropBelowDescription");
      void 0 !== jF.baf2DropBelowLook && (bF = tF("buildAFactory2Game:dropBelowLook", {
        look: tF(jF.baf2DropBelowLook)
      }));
      const OF = "buildAFactory2Game:wildsRegion_survivorGrove" === jF.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        YF = Jv(tF, 60 * function(FF) {
          const [jF, pF] = (0, HF.useState)((() => Date.now())), [oF, vF] = (0, HF.useState)(jF);
          return (0, HF.useEffect)((() => {
            const FF = Date.now();
            pF(FF), vF(FF)
          }), [FF]), (0, HF.useEffect)((() => {
            const FF = window.setInterval((() => {
              vF(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(FF)
            }
          }), []), Math.max(1, FF.baf2DropRenewMinutes - Math.floor((oF - jF) / 6e4))
        }(jF)),
        XF = function(FF, jF, pF) {
          return "ruin" === FF && !pF || "owed" === FF && !jF.baf2DropOwedComet ? null : FF
        }(zF, jF, null !== sF),
        QF = function(FF) {
          for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
          return bo()("Baf2DropTile", ...pF, {
            Wanted: XF === FF
          })
        };
      return (0, Dv.jsx)(ZW.b, {
        close: oF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Dv.jsxs)("section", {
          className: bo()("Baf2Panel Baf2DropMap", {
            Many: RF >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              children: [(0, Dv.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: tF("buildAFactory2Game:dropMapTitle")
              }), (0, Dv.jsx)("p", {
                children: tF("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Dv.jsx)(yW.h, {
              onClick: oF
            })]
          }), (0, Dv.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== ZF && (0, Dv.jsxs)(yW.u, {
              className: QF("comet", "Baf2DropComet"),
              onClick: () => {
                DF("comet")
              },
              children: [(0, Dv.jsx)("strong", {
                children: tF("buildAFactory2Game:dropComet")
              }), (0, Dv.jsx)("span", {
                children: tF(`buildAFactory2Game:${lq(jF)}`, {
                  distance: String(ZF)
                })
              })]
            }), jF.baf2DropOwedComet && (0, Dv.jsxs)(yW.u, {
              className: QF("owed", "Baf2DropComet"),
              onClick: () => {
                DF("owed")
              },
              children: [(0, Dv.jsx)("strong", {
                children: tF("buildAFactory2Game:dropOwedComet")
              }), (0, Dv.jsx)("span", {
                children: jF.baf2DropOwedIsotope ? tF("buildAFactory2Game:dropOwedIsotopeDescription") : tF("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== jF.baf2DropOwedWaitMinutes && (0, Dv.jsxs)(yW.u, {
              className: QF("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Dv.jsx)("strong", {
                children: tF("buildAFactory2Game:dropOwedComet")
              }), (0, Dv.jsx)("span", {
                children: tF("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(jF.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Dv.jsxs)(yW.f, {
              className: QF("below"),
              onClick: () => {
                DF("below")
              },
              children: [(0, Dv.jsx)("strong", {
                children: tF("buildAFactory2Game:dropBelow")
              }), (0, Dv.jsx)("span", {
                children: bF
              })]
            }), void 0 !== jF.baf2DropDigDistance && (0, Dv.jsxs)(yW.o, {
              className: QF("dig"),
              onClick: () => {
                DF("dig")
              },
              children: [(0, Dv.jsx)("strong", {
                children: tF("buildAFactory2Game:dropDig")
              }), (0, Dv.jsx)("span", {
                children: tF("buildAFactory2Game:dropDigDescription", {
                  distance: String(jF.baf2DropDigDistance),
                  y: yv(jF.baf2DropDigY)
                })
              })]
            }), void 0 !== JF && (0, Dv.jsxs)(yW.o, {
              className: QF("grove", "Baf2DropGrove"),
              onClick: () => {
                DF("grove")
              },
              children: [(0, Dv.jsx)("strong", {
                children: tF("buildAFactory2Game:dropGrove")
              }), (0, Dv.jsx)("span", {
                children: tF(`buildAFactory2Game:${OF}`, {
                  distance: String(JF)
                })
              })]
            }), (0, Dv.jsxs)(yW.l, {
              className: QF("ruin"),
              disabled: null === sF,
              onClick: () => {
                DF("ruin")
              },
              children: [(0, Dv.jsx)("strong", {
                children: tF("buildAFactory2Game:dropRuin")
              }), (0, Dv.jsx)("span", {
                children: hF
              })]
            }), void 0 !== yF && (0, Dv.jsxs)(yW.H, {
              className: QF("works"),
              onClick: () => {
                DF("works")
              },
              children: [(0, Dv.jsx)("strong", {
                children: tF("buildAFactory2Game:dropOldWorks")
              }), (0, Dv.jsx)("span", {
                children: tF("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(yF)
                })
              })]
            })]
          }), (0, Dv.jsx)("p", {
            className: "Baf2DropRenew",
            children: tF("buildAFactory2Game:dropRenew", {
              time: YF
            })
          }), (0, Dv.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: lF,
            onToggle: FF => {
              FF.currentTarget.open !== lF && iF(FF.currentTarget.open)
            },
            children: [(0, Dv.jsx)("summary", {
              children: tF("buildAFactory2Game:dropSalvageWhat")
            }), (0, Dv.jsx)("p", {
              children: tF("buildAFactory2Game:dropSalvageIntro")
            }), (0, Dv.jsx)("ul", {
              children: qF.map((FF => {
                let {
                  item: jF,
                  nameKey: pF,
                  useKey: HF,
                  params: oF
                } = FF;
                return (0, Dv.jsxs)("li", {
                  children: [(0, Dv.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Dv.jsx)(Io.c, {
                      itemName: jF,
                      amount: 0
                    })
                  }), (0, Dv.jsxs)("span", {
                    children: [(0, Dv.jsx)("strong", {
                      children: tF(pF)
                    }), ": ", tF(HF, oF)]
                  })]
                }, jF)
              }))
            })]
          })]
        })
      })
    }
    const Zq = "buildAFactory2Game:";

    function yq(FF, jF) {
      return FF.sendIslandEdit(`baf2coopleave ${jF.baf2IslandId}`)
    }

    function Jq(FF) {
      let {
        card: jF,
        canRename: pF,
        done: oF,
        t: vF
      } = FF;
      const WF = VW(),
        [tF, KF] = (0, HF.useState)(jF.baf2IslandName),
        zF = yz(tF),
        CF = "" === zF || Jz(zF),
        qF = () => {
          !CF && pF && (zF !== jF.baf2IslandName ? oF(WF.sendIslandEdit(`baf2islandrename ${jF.baf2IslandId} ${zF}`)) : oF(null))
        },
        gF = () => {
          oF(null)
        };
      return (0, Dv.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Az(gF),
        children: [(0, Dv.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [vF(`${Zq}islandsRenameLabel`), (0, Dv.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: tF,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Uz,
            onChange: FF => {
              KF(FF.target.value)
            },
            ...Bz(qF, gF)
          })]
        }), "" === zF && (0, Dv.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: vF(`${Zq}islandsRenameEmpty`)
        }), Jz(zF) && (0, Dv.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: vF(`${Zq}islandsNameReserved`)
        }), (0, Dv.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Dv.jsx)(yW.o, {
            disabled: CF || !pF,
            onClick: qF,
            children: vF(`${Zq}islandsRenameSave`)
          }), (0, Dv.jsx)(yW.f, {
            onClick: gF,
            children: vF(`${Zq}islandsCancel`)
          })]
        })]
      })
    }

    function Rq(FF) {
      let {
        card: jF,
        canDelete: pF,
        done: oF,
        t: vF
      } = FF;
      const WF = VW(),
        [tF, KF] = (0, HF.useState)(""),
        zF = function(FF, jF) {
          return yz(FF).toLowerCase() === yz(jF).toLowerCase()
        }(tF, jF.baf2IslandName),
        CF = () => {
          zF && pF && oF(WF.sendIslandEdit(`baf2islanddelete ${jF.baf2IslandId}`))
        },
        qF = () => {
          oF(null)
        },
        gF = Mz("name"),
        [iF, lF = ""] = vF(`${Zq}islandsDeleteConfirm`, {
          name: gF
        }).split(gF);
      return (0, Dv.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Az(qF),
        children: [(0, Dv.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Dv.jsxs)("span", {
            children: [iF, (0, Dv.jsx)("strong", {
              children: jF.baf2IslandName
            }), lF]
          }), (0, Dv.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: tF,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Uz,
            onChange: FF => {
              KF(FF.target.value)
            },
            ...Bz(CF, qF)
          })]
        }), Vz(jF) && (0, Dv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: vF(`${Zq}islandsDeleteLeftBack`)
        }), (0, Dv.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Dv.jsx)(yW.H, {
            disabled: !zF || !pF,
            onClick: CF,
            children: vF(`${Zq}islandsDeleteForGood`)
          }), (0, Dv.jsx)(yW.f, {
            onClick: qF,
            children: vF(`${Zq}islandsCancel`)
          })]
        })]
      })
    }

    function Dq(FF) {
      let {
        members: jF,
        t: pF
      } = FF;
      const HF = jF.length;
      return (0, Dv.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Dv.jsxs)("span", {
          children: [1 === HF ? pF(`${Zq}islandsPlayersOne`) : pF(`${Zq}islandsPlayers`, {
            count: String(HF)
          }), " "]
        }), jF.map(((FF, jF) => (0, Dv.jsxs)("span", {
          className: bo()("Baf2IslandMember", {
            Here: FF.baf2MemberHere
          }),
          title: FF.baf2MemberHere ? pF(`${Zq}islandsPlayerHere`) : void 0,
          children: [FF.baf2MemberName, jF < HF - 1 ? ", " : ""]
        }, FF.baf2MemberKey)))]
      })
    }

    function hq(FF) {
      let {
        card: jF,
        answered: pF,
        nowMs: oF,
        t: vF
      } = FF;
      const WF = VW(),
        [tF, KF] = (0, HF.useState)(new Map),
        zF = Vz(jF);
      if (!zF) return null;
      return (0, Dv.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Dv.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: vF(`${Zq}islandsLeftTitle`)
        }), (0, Dv.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: zF.left.map((FF => {
            const HF = FF.baf2LeftKey,
              CF = dz(tF.get(HF), pF, oF),
              qF = function(FF) {
                return 1 === FF ? [`${iz}islandsLeftItemsOne`] : [`${iz}islandsLeftItems`, {
                  count: String(FF)
                }]
              }(FF.baf2LeftItems);
            return (0, Dv.jsx)("li", {
              className: bo()("Baf2IslandPerson", {
                Pending: CF
              }),
              children: (0, Dv.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Dv.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: FF.baf2LeftName
                }), (0, Dv.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: vF(qF[0], qF[1])
                }), zF.claim && (0, Dv.jsx)(yW.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: CF,
                  onClick: () => {
                    (FF => {
                      const pF = WF.sendIslandEdit(`baf2coopclaim ${jF.baf2IslandId} ${FF}`);
                      KF((jF => new Map(jF).set(FF, {
                        atMs: Date.now(),
                        answer: pF
                      })))
                    })(HF)
                  },
                  children: vF(`${Zq}islandsClaim`)
                })]
              })
            }, HF)
          }))
        }), zF.goThere && (0, Dv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: vF(`${Zq}islandsClaimGoThere`)
        })]
      })
    }

    function bq(FF) {
      let {
        card: jF,
        view: pF,
        blocked: oF,
        maxIslands: vF,
        answered: WF,
        nowMs: tF,
        done: KF,
        openSocial: zF,
        t: CF
      } = FF;
      const qF = VW(),
        [gF, iF] = (0, HF.useState)(new Map),
        [lF, sF] = (0, HF.useState)(new Map),
        [ZF, yF] = (0, HF.useState)(null),
        JF = (0, HF.useRef)(null);
      wz(JF);
      const RF = jF.baf2IslandId,
        DF = jF.baf2IslandCoop,
        hF = null !== DF && void 0 !== DF && DF.baf2CoopMembers.some((FF => FF.baf2MemberKey === ZF)) ? ZF : null,
        bF = function(FF, jF) {
          const pF = FF.baf2IslandCoop;
          return pF && Ez(pF) || null !== jF ? void 0 : FF.baf2IslandInvitable
        }(jF, oF),
        OF = function(FF, jF) {
          const pF = FF.baf2IslandCoop;
          return pF && Ez(pF) ? {
            key: `${iz}islandsCoopFull`,
            params: {
              max: String(pF.baf2CoopMax)
            }
          } : void 0 !== FF.baf2IslandInvitable && null === jF || pF && !pF.baf2CoopManageHere ? null : "degraded" === jF || "stuck" === jF ? {
            key: `${iz}islandsInviteNotLoaded`
          } : null === jF || function(FF) {
            return "notHome" === FF || "wilds" === FF || "visiting" === FF
          }(jF) || bz(jF) ? {
            key: `${iz}islandsInviteGoThere`
          } : {
            key: `${iz}islandsInviteBusy`
          }
        }(jF, oF),
        YF = () => {
          var FF;
          yF(null), null === (FF = JF.current) || void 0 === FF || FF.focus()
        };
      return (0, Dv.jsxs)("div", {
        ref: JF,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Az(null === hF ? KF : YF),
        children: [DF && (0, Dv.jsxs)(Dv.Fragment, {
          children: [(0, Dv.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: CF(`${Zq}islandsPlayersTitle`, {
              count: String(DF.baf2CoopMembers.length),
              max: String(DF.baf2CoopMax)
            })
          }), (0, Dv.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: DF.baf2CoopMembers.map(((FF, jF) => {
              const HF = FF.baf2MemberKey,
                oF = dz(gF.get(HF), WF, tF);
              return (0, Dv.jsxs)("li", {
                className: bo()("Baf2IslandPerson", {
                  Pending: oF
                }),
                children: [(0, Dv.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Dv.jsx)("span", {
                    className: bo()("Baf2IslandPersonName", {
                      Here: FF.baf2MemberHere
                    }),
                    children: FF.baf2MemberName
                  }), FF.baf2MemberHere && (0, Dv.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: CF(`${Zq}islandsPlayerHere`)
                  }), 0 === jF && (0, Dv.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: CF(`${Zq}islandsPlayerOwner`)
                  }), pF.remove && jF > 0 && !oF && hF !== HF && (0, Dv.jsx)(yW.L, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var FF;
                      yF(HF), null === (FF = JF.current) || void 0 === FF || FF.focus()
                    },
                    children: CF(`${Zq}islandsRemove`)
                  })]
                }), hF === HF && (0, Dv.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Dv.jsx)("p", {
                    children: Tz(CF, `${Zq}islandsRemoveConfirm`, {
                      player: FF.baf2MemberName
                    })
                  }), (0, Dv.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Dv.jsx)(yW.H, {
                      onClick: () => {
                        (FF => {
                          const jF = qF.sendIslandEdit(`baf2coopremove ${RF} ${FF.baf2MemberKey}`);
                          iF((pF => new Map(pF).set(FF.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: jF
                          }))), YF()
                        })(FF)
                      },
                      children: CF(`${Zq}islandsRemoveYes`)
                    }), (0, Dv.jsx)(yW.f, {
                      onClick: YF,
                      children: CF(`${Zq}islandsCancel`)
                    })]
                  })]
                })]
              }, HF)
            }))
          })]
        }), (void 0 !== bF || null !== OF) && (0, Dv.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: CF(`${Zq}islandsInviteTitle`)
        }), !DF && (void 0 !== bF || null !== OF) && (0, Dv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: CF(`${Zq}islandsInviteShareNote`)
        }), 0 === (null === bF || void 0 === bF ? void 0 : bF.length) && (0, Dv.jsx)(Oq, {
          openSocial: zF,
          t: CF
        }), void 0 !== bF && bF.length > 0 && (0, Dv.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: bF.map((FF => {
            const jF = !0 === FF.baf2InvitableSent || dz(lF.get(FF.baf2InvitableId), WF, tF);
            return (0, Dv.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Dv.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Dv.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: FF.baf2InvitableName
                }), FF.baf2InvitableFull && !jF && (0, Dv.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: CF(`${Zq}islandsInviteTheirFull`, {
                    max: String(vF)
                  })
                }), (jF || !FF.baf2InvitableFull) && (0, Dv.jsx)(yW.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: jF,
                  onClick: () => {
                    (FF => {
                      const jF = qF.sendIslandEdit(`baf2coopinvite ${RF} ${FF}`);
                      sF((pF => new Map(pF).set(FF, {
                        atMs: Date.now(),
                        answer: jF
                      })))
                    })(FF.baf2InvitableId)
                  },
                  children: CF(jF ? `${Zq}islandsInvited` : `${Zq}islandsInvite`)
                })]
              })
            }, FF.baf2InvitableId)
          }))
        }), OF && (0, Dv.jsx)(rz, {
          note: OF,
          t: CF
        }), (0, Dv.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Dv.jsx)(yW.f, {
            onClick: KF,
            children: CF(`${Zq}islandsDone`)
          })
        })]
      })
    }

    function Oq(FF) {
      let {
        openSocial: jF,
        t: pF
      } = FF;
      return (0, Dv.jsxs)(Dv.Fragment, {
        children: [(0, Dv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: pF(jF ? `${Zq}islandsInviteNobody` : `${Zq}islandsInviteNobodyGuest`)
        }), jF && (0, Dv.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Dv.jsx)(yW.f, {
            onClick: jF,
            children: pF("socialBar:social")
          })
        })]
      })
    }

    function Yq(FF) {
      let {
        className: jF,
        text: pF,
        ConfirmButton: oF,
        confirmLabel: vF,
        canConfirm: WF,
        send: tF,
        done: KF,
        t: zF
      } = FF;
      const CF = (0, HF.useRef)(null);
      wz(CF);
      const qF = () => {
        KF(null)
      };
      return (0, Dv.jsxs)("div", {
        ref: CF,
        tabIndex: -1,
        className: bo()("Baf2IslandForm", jF),
        ...Az(qF),
        children: [(0, Dv.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: pF
        }), (0, Dv.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Dv.jsx)(oF, {
            disabled: !WF,
            onClick: () => {
              WF && KF(tF())
            },
            children: vF
          }), (0, Dv.jsx)(yW.f, {
            onClick: qF,
            children: zF(`${Zq}islandsCancel`)
          })]
        })]
      })
    }

    function Xq(FF) {
      return "hidden" !== FF
    }

    function Qq(FF) {
      var jF, pF;
      let {
        card: oF,
        keepOwn: vF,
        blocked: WF,
        maxIslands: tF,
        serverNowMs: KF,
        nowMs: zF,
        actions: CF,
        full: qF,
        waits: gF,
        answered: iF,
        mode: lF,
        setMode: sF,
        pending: ZF,
        onSent: yF,
        switchTo: JF,
        leave: RF,
        coopOn: DF,
        openSocial: hF,
        t: bF
      } = FF;
      const OF = VW(),
        YF = oF.baf2IslandActive,
        XF = YF ? null : function(FF, jF) {
          if (FF <= 0) return null;
          const pF = jF - FF;
          if (pF < iv) return [`${iz}islandsPlayedJustNow`];
          if (pF < lz) return [`${iz}islandsPlayedMinutes`, {
            minutes: String(Math.floor(pF / iv))
          }];
          if (pF < sz) return [`${iz}islandsPlayedHours`, {
            hours: String(Math.floor(pF / lz))
          }];
          const HF = Math.floor(pF / sz);
          return 1 === HF ? [`${iz}islandsPlayedDay`] : [`${iz}islandsPlayedDays`, {
            days: String(HF)
          }]
        }(oF.baf2IslandLastPlayedMs, KF),
        QF = void 0 === (mF = oF.baf2IslandItems) ? null : 0 === mF ? [`${iz}islandsItemsNone`] : 1 === mF ? [`${iz}islandsItemsOne`] : [`${iz}islandsItems`, {
          count: String(mF)
        }];
      var mF;
      const IF = function(FF) {
          return FF ? 1 === FF ? [`${iz}islandsWaitingOne`] : [`${iz}islandsWaiting`, {
            count: String(FF)
          }] : null
        }(oF.baf2IslandWaiting),
        MF = oF.baf2IslandUnreadable,
        TF = oF.baf2IslandCoop,
        LF = az(oF, CF, vF, qF, DF, WF),
        xF = (0, HF.useRef)(null);
      ez(null !== lF, xF);
      const fF = () => {
          var FF;
          sF(null), null === (FF = xF.current) || void 0 === FF || FF.focus()
        },
        aF = (FF, jF) => {
          fF(), null !== FF && yF(FF, jF)
        },
        VF = (FF, jF) => bF(`${Zq}${FF}`, {
          time: Jv(bF, jF)
        });
      return (0, Dv.jsxs)("li", {
        ref: xF,
        tabIndex: -1,
        className: bo()("Baf2IslandCard", {
          Active: YF,
          Pending: ZF,
          Shared: void 0 !== TF
        }),
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Dv.jsx)("strong", {
            className: "Baf2IslandName",
            children: oF.baf2IslandName
          }), YF && (0, Dv.jsx)("span", {
            className: "Baf2IslandBadge",
            children: bF(`${Zq}islandsOnThis`)
          }), TF && (0, Dv.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: bF(`${Zq}islandsShared`)
          })]
        }), "member" === (null === TF || void 0 === TF ? void 0 : TF.baf2CoopRole) && (0, Dv.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Tz(bF, `${Zq}islandsSharedBy`, {
            owner: TF.baf2CoopOwner
          })
        }), void 0 !== MF && (0, Dv.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: bF("newer" === MF ? `${Zq}islandsUnreadable` : `${Zq}islandsDamaged`)
        }), "corrupt" === MF && qF && (0, Dv.jsx)("p", {
          className: "Baf2IslandStats",
          children: bF(`${Zq}islandsDamagedFull`)
        }), void 0 === MF && (0, Dv.jsxs)(Dv.Fragment, {
          children: [(0, Dv.jsx)(uz, {
            tier: oF.baf2IslandTier,
            t: bF
          }), (0, Dv.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Dv.jsx)("span", {
              children: 1 === oF.baf2IslandQuestsDone ? bF(`${Zq}islandsQuestsDoneOne`) : bF(`${Zq}islandsQuestsDone`, {
                count: String(oF.baf2IslandQuestsDone)
              })
            }), (0, Dv.jsx)("span", {
              children: 1 === oF.baf2IslandMachines ? bF(`${Zq}islandsMachinesOne`) : bF(`${Zq}islandsMachines`, {
                count: String(oF.baf2IslandMachines)
              })
            }), QF && (0, Dv.jsx)("span", {
              children: bF(QF[0], QF[1])
            }), IF && (0, Dv.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: bF(IF[0], IF[1])
            }), XF && (0, Dv.jsx)("span", {
              children: bF(XF[0], XF[1])
            })]
          })]
        }), TF && void 0 === TF.baf2CoopState && "people" !== lF && (0, Dv.jsx)(Dq, {
          members: TF.baf2CoopMembers,
          t: bF
        }), null === lF && (0, Dv.jsx)(hq, {
          card: oF,
          answered: iF,
          nowMs: zF,
          t: bF
        }), LF.note && (0, Dv.jsx)(rz, {
          note: LF.note,
          className: bo()({
            Unreachable: void 0 !== (null === TF || void 0 === TF ? void 0 : TF.baf2CoopState)
          }),
          t: bF
        }), "rename" === lF && (0, Dv.jsx)(Jq, {
          card: oF,
          canRename: "enabled" === LF.rename,
          done: aF,
          t: bF
        }), "delete" === lF && (0, Dv.jsx)(Rq, {
          card: oF,
          canDelete: "enabled" === LF.delete,
          done: FF => {
            aF(FF, TF ? "delete" : void 0)
          },
          t: bF
        }), "people" === lF && (0, Dv.jsx)(bq, {
          card: oF,
          view: LF,
          blocked: WF,
          maxIslands: tF,
          answered: iF,
          nowMs: zF,
          done: fF,
          openSocial: hF,
          t: bF
        }), "leave" === lF && (0, Dv.jsx)(Yq, {
          className: "Leave",
          text: Tz(bF, `${Zq}islandsLeaveConfirm`, {
            island: oF.baf2IslandName,
            owner: null !== (jF = null === (pF = oF.baf2IslandCoop) || void 0 === pF ? void 0 : pF.baf2CoopOwner) && void 0 !== jF ? jF : ""
          }),
          ConfirmButton: yW.H,
          confirmLabel: bF(`${Zq}islandsLeaveYes`),
          canConfirm: "enabled" === LF.leave,
          send: () => yq(OF, oF),
          done: FF => {
            aF(FF, "leave"), null !== FF && YF && RF()
          },
          t: bF
        }), "unshare" === lF && (0, Dv.jsx)(Yq, {
          className: "Unshare",
          text: Tz(bF, `${Zq}islandsStopSharingConfirm`, {
            island: oF.baf2IslandName
          }),
          ConfirmButton: yW.o,
          confirmLabel: bF(`${Zq}islandsStopSharing`),
          canConfirm: "enabled" === LF.unshare,
          send: () => OF.sendIslandEdit(`baf2coopunshare ${oF.baf2IslandId}`),
          done: FF => {
            aF(FF), null !== FF && RF()
          },
          t: bF
        }), null === lF && !ZF && (0, Dv.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": oF.baf2IslandName,
          children: [Xq(LF.switch) && (0, Dv.jsx)(yW.o, {
            disabled: "enabled" !== LF.switch,
            onClick: JF,
            children: "tryAgain" === LF.switchLabel ? bF(`${Zq}islandsTryAgain`) : gF.switch > 0 ? VF("islandsSwitchIn", gF.switch) : bF(`${Zq}islandsSwitch`)
          }), Xq(LF.rename) && (0, Dv.jsx)(yW.f, {
            disabled: "enabled" !== LF.rename,
            onClick: () => {
              sF("rename")
            },
            children: bF(`${Zq}islandsRename`)
          }), Xq(LF.people) && (0, Dv.jsx)(yW.f, {
            disabled: "enabled" !== LF.people,
            onClick: () => {
              sF("people")
            },
            children: bF("players" === LF.peopleLabel ? `${Zq}islandsPlayersButton` : `${Zq}islandsInviteButton`)
          }), Xq(LF.unshare) && (0, Dv.jsx)(yW.f, {
            disabled: "enabled" !== LF.unshare,
            onClick: () => {
              sF("unshare")
            },
            children: bF(`${Zq}islandsStopSharing`)
          }), Xq(LF.dismiss) && (0, Dv.jsx)(yW.f, {
            disabled: "enabled" !== LF.dismiss,
            onClick: () => {
              yF(yq(OF, oF), "dismiss"), YF && RF()
            },
            children: bF(`${Zq}islandsDismiss`)
          }), Xq(LF.leave) && (0, Dv.jsx)(yW.L, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== LF.leave,
            onClick: () => {
              sF("leave")
            },
            children: YF && gF.switch > 0 ? VF("islandsLeaveIn", gF.switch) : bF(`${Zq}islandsLeave`)
          }), Xq(LF.delete) && (0, Dv.jsx)(yW.L, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== LF.delete,
            onClick: () => {
              sF("delete")
            },
            children: gF.change > 0 && LF.deleteWaits ? VF("islandsDeleteIn", gF.change) : bF(`${Zq}islandsDelete`)
          })]
        })]
      })
    }
    const mq = "buildAFactory2Game:";

    function Iq(FF) {
      let {
        invite: jF,
        actions: pF,
        full: oF,
        maxIslands: vF,
        waitSeconds: WF,
        focus: tF,
        focused: KF,
        join: zF,
        decline: CF,
        t: qF
      } = FF;
      const [gF, iF] = (0, HF.useState)(!1), lF = (0, HF.useRef)(null);
      ez(gF, lF), (0, HF.useEffect)((() => {
        var FF;
        tF && (iF(!0), null === (FF = lF.current) || void 0 === FF || FF.focus(), KF())
      }), [tF, KF]);
      const sF = function(FF, jF, pF, HF, oF) {
          return pF ? {
            join: !1,
            note: {
              key: `${iz}islandsJoinTooMany`,
              params: {
                max: String(HF)
              }
            }
          } : FF.baf2InvitePlayers >= oF ? {
            join: !1,
            note: {
              key: `${iz}islandsJoinFull`
            }
          } : {
            join: jF.switch,
            note: null
          }
        }(jF, pF, oF, vF, 10),
        ZF = jF.baf2InviteIsland,
        yF = jF.baf2InvitePlayers,
        JF = () => {
          var FF;
          iF(!1), null === (FF = lF.current) || void 0 === FF || FF.focus()
        },
        RF = WF > 0 && null === sF.note ? qF(`${mq}islandsJoinIn`, {
          time: Jv(qF, WF)
        }) : qF(`${mq}islandsJoin`);
      return (0, Dv.jsxs)("li", {
        ref: lF,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...gF ? Az(JF) : {},
        children: [(0, Dv.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Dv.jsx)("strong", {
            className: "Baf2IslandName",
            children: ZF
          })
        }), (0, Dv.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Tz(qF, `${mq}islandsInvitedBy`, {
            owner: jF.baf2InviteOwner
          })
        }), (0, Dv.jsx)(uz, {
          tier: jF.baf2InviteTier,
          t: qF
        }), (0, Dv.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Dv.jsx)("span", {
            children: 1 === yF ? qF(`${mq}islandsPlayersCountOne`) : qF(`${mq}islandsPlayersCount`, {
              count: String(yF)
            })
          })
        }), sF.note && (0, Dv.jsx)(rz, {
          note: sF.note,
          t: qF
        }), gF && (0, Dv.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Tz(qF, `${mq}islandsJoinConfirm`, {
            island: ZF
          })
        }), !gF && (0, Dv.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": ZF,
          children: [(0, Dv.jsx)(yW.o, {
            disabled: !sF.join,
            onClick: () => {
              var FF;
              iF(!0), null === (FF = lF.current) || void 0 === FF || FF.focus()
            },
            children: RF
          }), (0, Dv.jsx)(yW.f, {
            onClick: CF,
            children: qF(`${mq}islandsDecline`)
          })]
        }), gF && (0, Dv.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Dv.jsx)(yW.o, {
            disabled: !sF.join,
            onClick: zF,
            children: qF(`${mq}islandsJoinYes`)
          }), (0, Dv.jsx)(yW.f, {
            onClick: JF,
            children: qF(`${mq}islandsCancel`)
          })]
        })]
      })
    }

    function Mq(FF) {
      let {
        invites: jF,
        actions: pF,
        full: HF,
        maxIslands: oF,
        waitSeconds: vF,
        focus: WF,
        focused: tF,
        leave: KF,
        declined: zF,
        t: CF
      } = FF;
      const qF = VW();
      return (0, Dv.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Dv.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: CF(`${mq}islandsInvitesTitle`)
        }), (0, Dv.jsx)("ul", {
          className: "Baf2IslandCards",
          children: jF.map((FF => {
            const jF = FF.baf2InviteId;
            return (0, Dv.jsx)(Iq, {
              invite: FF,
              actions: pF,
              full: HF,
              maxIslands: oF,
              waitSeconds: vF,
              focus: WF === jF,
              focused: tF,
              join: () => {
                qF.send(`baf2coopaccept ${jF}`), KF()
              },
              decline: () => {
                qF.send(`baf2coopdecline ${jF}`), zF(jF)
              },
              t: CF
            }, jF)
          }))
        })]
      })
    }
    const Tq = "buildAFactory2Game:";

    function Lq(FF) {
      let {
        cards: jF,
        activeName: pF,
        canStart: oF,
        waitSeconds: vF,
        leave: WF,
        t: tF
      } = FF;
      const KF = VW(),
        [zF, CF] = (0, HF.useState)(!1),
        [qF, gF] = (0, HF.useState)(""),
        iF = (0, HF.useRef)(null);
      ez(zF, iF), (0, HF.useEffect)((() => {
        var FF;
        zF && (null === (FF = iF.current) || void 0 === FF || FF.focus())
      }), [zF]);
      const lF = Rz(jF),
        sF = yz(qF),
        ZF = Jz(sF),
        yF = () => {
          oF && !ZF && (KF.send("" === sF || sF === lF ? uF : `${uF} ${sF}`), WF())
        },
        JF = () => {
          var FF;
          CF(!1), null === (FF = iF.current) || void 0 === FF || FF.focus()
        };
      return (0, Dv.jsxs)("li", {
        ref: iF,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...zF ? Az(JF) : {},
        children: [(0, Dv.jsx)("strong", {
          className: "Baf2IslandName",
          children: tF(`${Tq}islandsNewTitle`)
        }), !zF && (0, Dv.jsx)("p", {
          className: "Baf2IslandStats",
          children: tF(`${Tq}islandsNewNote`)
        }), zF && (0, Dv.jsxs)(Dv.Fragment, {
          children: [(0, Dv.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Tz(tF, `${Tq}islandsNewConfirm`, {
              name: pF
            })
          }), (0, Dv.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [tF(`${Tq}islandsNewNameLabel`), (0, Dv.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: qF,
              placeholder: lF,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Uz,
              onChange: FF => {
                gF(FF.target.value)
              },
              ...Bz(yF, JF)
            })]
          }), ZF && (0, Dv.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: tF(`${Tq}islandsNameReserved`)
          })]
        }), (0, Dv.jsxs)("div", {
          className: bo()("Baf2IslandButtons", {
            Stacked: zF
          }),
          children: [(0, Dv.jsx)(yW.o, {
            disabled: !oF || zF && ZF,
            onClick: () => {
              if (!zF) return gF(lF), void CF(!0);
              yF()
            },
            children: vF > 0 ? tF(`${Tq}islandsNewIn`, {
              time: Jv(tF, vF)
            }) : tF(zF ? `${Tq}islandsNewConfirmButton` : `${Tq}islandsNew`)
          }), zF && (0, Dv.jsx)(yW.f, {
            onClick: JF,
            children: tF(`${Tq}islandsCancel`)
          })]
        })]
      })
    }

    function xq(FF) {
      var jF, pF;
      let {
        message: oF,
        arrivedAtMs: vF,
        close: WF,
        leave: tF,
        openSocial: KF
      } = FF;
      const zF = VW(),
        {
          t: CF
        } = (0, Qo.C)(),
        qF = cz(1e3),
        [gF, iF] = (0, HF.useState)(null),
        [lF, sF] = (0, HF.useState)(new Map),
        [ZF, yF] = (0, HF.useState)(new Set),
        JF = oF.baf2IslandCards,
        RF = function(FF, jF, pF, HF) {
          return (null !== FF && void 0 !== FF ? FF : []).filter((FF => jF + FF.baf2InviteLeftMs > pF && !HF.has(FF.baf2InviteId)))
        }(oF.baf2IslandsInvites, vF, qF, ZF),
        DF = RF.map((FF => FF.baf2InviteId)).join(" "),
        hF = (0, HF.useRef)(null),
        bF = Gz(hF);
      Sz(), (0, HF.useEffect)((() => {
        var FF, jF;
        null !== (FF = hF.current) && void 0 !== FF && FF.contains(document.activeElement) || (null === (jF = hF.current) || void 0 === jF || jF.focus())
      }), [oF, DF]), (0, HF.useEffect)((() => {
        sF((FF => function(FF, jF, pF, HF) {
          const oF = new Map;
          for (const vF of jF) {
            const jF = FF.get(vF.baf2IslandId);
            jF && (void 0 !== jF.untilGone || HF < jF.answer) && Qz(jF, vF, pF) && oF.set(vF.baf2IslandId, jF)
          }
          return oF.size === FF.size ? FF : oF
        }(FF, oF.baf2IslandCards, Date.now(), oF.baf2IslandsAnswered)))
      }), [oF]);
      const OF = Zz(vF, oF.baf2IslandsWaitMs, qF),
        YF = oF.baf2IslandsBlocked,
        XF = Oz(YF, OF),
        QF = function(FF, jF) {
          const pF = Oz(FF, 0);
          return {
            switch: pF.switch ? jF : 0,
            change: pF.change ? jF : 0
          }
        }(YF, OF),
        mF = JF.length >= oF.baf2IslandsMax,
        IF = JF.length > 0,
        MF = function(FF, jF, pF) {
          return FF + Math.max(0, pF - jF)
        }(oF.baf2IslandsNowMs, vF, qF),
        TF = null !== (jF = null === (pF = JF.find((FF => FF.baf2IslandActive))) || void 0 === pF ? void 0 : pF.baf2IslandName) && void 0 !== jF ? jF : "",
        LF = function(FF) {
          const jF = FF.filter(fz).length;
          return jF <= 1 && jF < FF.length
        }(JF),
        xF = !0 === oF.baf2IslandsCoop,
        fF = function(FF, jF) {
          const pF = FF.find((FF => FF.baf2IslandActive)),
            HF = null === pF || void 0 === pF ? void 0 : pF.baf2IslandCoop;
          return pF && "member" === (null === HF || void 0 === HF ? void 0 : HF.baf2CoopRole) ? {
            key: `${iz}islandsKeepOwnMember`,
            names: {
              owner: HF.baf2CoopOwner,
              island: pF.baf2IslandName
            }
          } : {
            key: jF ? `${iz}islandsKeepOwn` : `${iz}islandsKeepOwnSolo`
          }
        }(JF, xF),
        [aF, VF] = (0, HF.useState)(null);
      (0, HF.useEffect)((() => {
        void 0 !== oF.baf2IslandsFocusInvite && VF(oF.baf2IslandsFocusInvite)
      }), [oF]);
      const EF = (0, HF.useCallback)((() => {
          VF(null)
        }), []),
        dF = gF ? JF.find((FF => FF.baf2IslandId === gF.id)) : void 0,
        nF = gF && dF && "hidden" !== az(dF, XF, LF, mF, xF, YF)[gF.mode] ? gF : null;
      return (0, Dv.jsx)(ZW.b, {
        close: WF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Dv.jsxs)("section", {
          ref: hF,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: bF ? {
            marginTop: `${bF.marginTop}px`,
            maxHeight: `${bF.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              children: [(0, Dv.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: CF(`${Tq}islandsTitle`)
              }), IF && (0, Dv.jsx)("p", {
                children: CF(`${Tq}islandsSubtitle`, {
                  count: String(JF.length),
                  max: String(oF.baf2IslandsMax)
                })
              })]
            }), (0, Dv.jsx)(yW.h, {
              ariaLabel: CF(`${Tq}islandsClose`),
              onClick: WF
            })]
          }), (0, Dv.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== YF && (0, Dv.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Tz(CF, Dz(YF, hz(JF)), {
                island: TF
              })
            }), IF && RF.length > 0 && (0, Dv.jsx)(Mq, {
              invites: RF,
              actions: XF,
              full: mF,
              maxIslands: oF.baf2IslandsMax,
              waitSeconds: QF.switch,
              focus: aF,
              focused: EF,
              leave: tF,
              declined: FF => {
                yF((jF => new Set(jF).add(FF)))
              },
              t: CF
            }), IF && (0, Dv.jsxs)(Dv.Fragment, {
              children: [mF && (0, Dv.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: CF(`${Tq}islandsFull`, {
                  max: String(oF.baf2IslandsMax)
                })
              }), (0, Dv.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Tz(CF, fF.key, fF.names)
              }), (0, Dv.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [JF.map((FF => {
                  const jF = FF.baf2IslandId;
                  return (0, Dv.jsx)(Qq, {
                    card: FF,
                    keepOwn: LF,
                    coopOn: xF,
                    openSocial: KF,
                    blocked: YF,
                    maxIslands: oF.baf2IslandsMax,
                    serverNowMs: MF,
                    nowMs: qF,
                    actions: XF,
                    full: mF,
                    waits: QF,
                    answered: oF.baf2IslandsAnswered,
                    mode: (null === nF || void 0 === nF ? void 0 : nF.id) === jF ? nF.mode : null,
                    setMode: FF => {
                      iF(null === FF ? null : {
                        id: jF,
                        mode: FF
                      })
                    },
                    pending: Qz(lF.get(jF), FF, qF),
                    onSent: (pF, HF) => {
                      sF((oF => {
                        const vF = {
                          atMs: Date.now(),
                          from: FF.baf2IslandName,
                          answer: pF
                        };
                        return new Map(oF).set(jF, HF ? {
                          ...vF,
                          untilGone: HF
                        } : vF)
                      }))
                    },
                    leave: tF,
                    switchTo: () => {
                      zF.send(`baf2islandswitch ${jF}`), tF()
                    },
                    t: CF
                  }, jF)
                })), !mF && (0, Dv.jsx)(Lq, {
                  cards: JF,
                  activeName: TF,
                  canStart: XF.change,
                  waitSeconds: QF.change,
                  leave: tF,
                  t: CF
                })]
              })]
            })]
          })]
        })
      })
    }
    var fq = pF(4474);
    const aq = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Aj: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Vq = Object.keys(aq),
      Eq = new Set([...Object.keys(uj), ...[...fj.Press.recipes, ...fj["Wire Mill"].recipes].map((FF => FF.output))]),
      dq = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      nq = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Bq = / Bar$|Alloy$/,
      Aq = /Porkchop|Beef|Mutton|Venison|Steak/,
      Uq = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const eq = (0, HF.memo)((function(FF) {
      let {
        item: jF,
        name: pF,
        amount: HF,
        selected: oF,
        small: vF,
        onPick: WF
      } = FF;
      return (0, Dv.jsxs)("button", {
        type: "button",
        className: bo()("Baf2TermTile", {
          On: oF,
          Small: vF
        }),
        "aria-label": `${pF}: ${HF}`,
        "aria-pressed": oF,
        onClick: () => {
          WF(jF)
        },
        children: [(0, Dv.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Dv.jsx)(Io.c, {
            itemName: jF,
            amount: 0
          })
        }), (0, Dv.jsx)("span", {
          className: "Baf2TermCount",
          children: Zv(HF, 1e4)
        }), !vF && (0, Dv.jsx)("span", {
          className: "Baf2TermName",
          children: pF
        })]
      })
    }));

    function Gq(FF) {
      let {
        store: jF,
        close: pF,
        send: oF
      } = FF;
      const {
        t: vF
      } = (0, Qo.C)(), {
        isTouchScreen: WF
      } = (0, Ro.p)(["isTouchScreen"]);
      ! function(FF) {
        const [jF, pF] = (0, HF.useState)(FF.version);
        (0, HF.useEffect)((() => (pF(FF.version), FF.subscribe((() => {
          pF(FF.version)
        })))), [FF])
      }(jF);
      const [tF, KF] = (0, HF.useState)("all"), [zF, CF] = (0, HF.useState)(!1), [qF, gF] = (0, HF.useState)(""), [iF, lF] = (0, HF.useState)(""), [sF, ZF] = (0, HF.useState)(null), [yF, JF] = (0, HF.useState)(!1), [RF, DF, hF] = function() {
        const FF = (0, HF.useRef)(null),
          [jF, pF] = (0, HF.useState)(!1),
          oF = () => {
            const jF = FF.current;
            pF(null !== jF && jF.scrollLeft + jF.clientWidth < jF.scrollWidth - 1)
          };
        return (0, HF.useEffect)(oF), (0, HF.useEffect)((() => {
          const jF = FF.current;
          if (!jF) return;
          const pF = new ResizeObserver(oF);
          return pF.observe(jF), () => {
            pF.disconnect()
          }
        }), []), [FF, jF, oF]
      }(), bF = (0, HF.useMemo)((() => new Map), [vF]), OF = FF => {
        let jF = bF.get(FF);
        return void 0 === jF && (jF = function(FF, jF) {
          const pF = /^(.+) \((.+)\)$/.exec(FF);
          return pF ? jF(pF[2], pF[1]) : FF
        }((0, jv.c)(vF, FF), ((FF, jF) => vF("buildAFactory2Game:terminalTileKind", {
          kind: FF,
          base: jF
        }))), bF.set(FF, jF)), jF
      }, YF = jF.isReadOnly(), XF = yF && !YF, QF = jF.recent(), mF = jF.items(), IF = iF.trim().toLowerCase(), MF = XF ? jF.heldItems(sF) : ("recent" === tF ? QF : mF).filter((FF => {
        const jF = OF(FF);
        return ("all" === tF || "recent" === tF || function(FF) {
          return zv(FF) ? "farm" : dq.test(FF) ? "nuclear" : Bq.test(FF) ? "bars" : Aq.test(FF) ? "farm" : nq.test(FF) ? "Aj" : Eq.has(FF) ? "parts" : Uq.test(FF) ? "farm" : "other"
        }(FF) === tF) && ("" === IF || jF.toLowerCase().includes(IF)) && ("" === qF || jF.toUpperCase().startsWith(qF))
      })), TF = new Set(mF.map((FF => OF(FF).charAt(0).toUpperCase()))), LF = FF => XF ? jF.heldAmount(FF) : jF.amount(FF), xF = !XF && "recent" !== tF && QF.length > 0, fF = function(FF, jF) {
        return null !== FF && jF.includes(FF) ? FF : null
      }(sF, xF ? [...MF, ...QF] : MF), aF = null === fF ? 0 : jF.amount(fF), VF = null === fF ? 0 : LF(fF), EF = (0, HF.useCallback)((FF => {
        ZF((jF => jF === FF ? null : FF))
      }), []), dF = FF => VF > 0 || XF && null === fF && "fill" === FF && MF.length > 0, nF = XF ? [
        ["one", vF("buildAFactory2Game:terminalStoreOne")],
        ["stack", vF("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", vF(null === fF ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", vF("buildAFactory2Game:terminalTakeOne")],
        ["stack", vF("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", vF("buildAFactory2Game:terminalFill")]
      ], BF = XF ? vF("buildAFactory2Game:terminalStoreEmpty") : "" !== qF ? vF("buildAFactory2Game:terminalEmptyLetter", {
        letter: qF
      }) : "" !== IF ? vF("buildAFactory2Game:terminalEmptySearch", {
        query: iF
      }) : vF("buildAFactory2Game:terminalEmpty");
      return (0, Dv.jsx)(ZW.b, {
        close: pF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Dv.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              children: [(0, Dv.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: vF(jF.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Dv.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Dv.jsx)("span", {
                  className: bo()({
                    Off: XF
                  }),
                  children: vF("buildAFactory2Game:terminalSubtitle", {
                    count: String(jF.siloCount())
                  })
                }), !YF && (0, Dv.jsx)("span", {
                  className: bo()({
                    Off: !XF
                  }),
                  children: vF("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !YF && (0, Dv.jsx)(fq.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: vF("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: vF("buildAFactory2Game:terminalModeStore")
              }],
              value: XF ? "store" : "take",
              onChange: FF => {
                JF("store" === FF), ZF(null)
              },
              ariaLabel: vF("buildAFactory2Game:terminalModes")
            }), (0, Dv.jsx)(yW.h, {
              onClick: pF
            })]
          }), (0, Dv.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Dv.jsxs)("div", {
              className: bo()("Baf2TermTools", {
                Hidden: XF
              }),
              children: [(0, Dv.jsx)("div", {
                ref: RF,
                className: bo()("Baf2TermChips", {
                  MoreRight: DF
                }),
                onScroll: hF,
                children: zF ? (0, Dv.jsxs)(Dv.Fragment, {
                  children: [(0, Dv.jsx)("button", {
                    type: "button",
                    "aria-label": vF("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      CF(!1), gF("")
                    },
                    children: "\u2190"
                  }), [...TF].sort().map((FF => (0, Dv.jsx)("button", {
                    type: "button",
                    className: bo()({
                      On: qF === FF
                    }),
                    onClick: () => {
                      gF(qF === FF ? "" : FF)
                    },
                    children: FF
                  }, FF)))]
                }) : (0, Dv.jsxs)(Dv.Fragment, {
                  children: [(0, Dv.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      CF(!0)
                    },
                    children: vF("buildAFactory2Game:terminalLetters")
                  }), Vq.map((FF => (0, Dv.jsx)("button", {
                    type: "button",
                    className: bo()({
                      On: tF === FF
                    }),
                    onClick: () => {
                      KF(FF)
                    },
                    children: vF(aq[FF])
                  }, FF)))]
                })
              }), !WF && (0, Dv.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: iF,
                placeholder: vF("buildAFactory2Game:terminalSearch"),
                "aria-label": vF("buildAFactory2Game:terminalSearch"),
                onChange: FF => {
                  lF(FF.target.value)
                },
                onKeyDown: FF => {
                  FF.stopPropagation()
                }
              }), (0, Dv.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": vF("buildAFactory2Game:terminalResort"),
                title: vF("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  jF.resort()
                },
                children: "\u21c5"
              })]
            }), xF && (0, Dv.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Dv.jsx)("span", {
                children: vF(aq.recent)
              }), QF.map((FF => (0, Dv.jsx)(eq, {
                item: FF,
                name: OF(FF),
                amount: jF.amount(FF),
                selected: fF === FF,
                small: !0,
                onPick: EF
              }, FF)))]
            }), (0, Dv.jsx)("div", {
              className: "Baf2TermTiles",
              children: MF.length > 0 ? MF.map((FF => (0, Dv.jsx)(eq, {
                item: FF,
                name: OF(FF),
                amount: LF(FF),
                selected: fF === FF,
                onPick: EF
              }, FF))) : (0, Dv.jsx)("p", {
                className: "Baf2TermEmpty",
                children: BF
              })
            }), (0, Dv.jsxs)("div", {
              className: bo()("Baf2TermActions", {
                Hidden: XF && 0 === MF.length
              }),
              children: [(0, Dv.jsx)("span", {
                className: "Baf2TermPicked",
                children: YF ? (0, Dv.jsxs)(Dv.Fragment, {
                  children: [null !== fF && aF > 0 ? OF(fF) : vF("buildAFactory2Game:terminalVisiting"), (0, Dv.jsx)("small", {
                    children: vF("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== fF ? (0, Dv.jsxs)(Dv.Fragment, {
                  children: [OF(fF), (0, Dv.jsx)("small", {
                    children: vF("buildAFactory2Game:terminalStored", {
                      amount: aF.toLocaleString()
                    })
                  })]
                }) : vF(XF ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !YF && nF.map((FF => {
                let [pF, HF] = FF;
                const vF = "fill" === pF ? yW.l : yW.f;
                return (0, Dv.jsx)(vF, {
                  className: "Baf2TermTake",
                  disabled: !dF(pF),
                  onClick: () => {
                    (FF => {
                      dF(FF) && oF(null === fF ? jF.putAll() : XF ? jF.put(FF, fF) : jF.take(FF, fF))
                    })(pF)
                  },
                  children: HF
                }, pF)
              }))]
            })]
          })]
        })
      })
    }

    function Sq(FF) {
      let {
        kind: jF,
        icon: pF,
        label: HF,
        number: oF,
        preview: vF,
        note: WF,
        tone: tF = null,
        share: KF,
        onExplain: zF
      } = FF;
      return (0, Dv.jsxs)("button", {
        type: "button",
        className: bo()("NxLane", jF, {
          Warn: "warn" === tF,
          Danger: "danger" === tF
        }),
        onClick: zF,
        children: [(0, Dv.jsxs)("span", {
          className: "NxLaneHead",
          children: [pF, (0, Dv.jsx)("span", {
            className: "NxLaneLabel",
            children: HF
          })]
        }), (0, Dv.jsxs)("span", {
          className: "NxLaneNum",
          children: [oF, vF && (0, Dv.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", vF]
          })]
        }), (0, Dv.jsx)("span", {
          className: "NxLaneNote",
          children: WF
        }), void 0 !== KF && (0, Dv.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, KF)) + "%"
          }
        })]
      })
    }

    function wq(FF) {
      let {
        kind: jF,
        step: pF,
        short: HF,
        planned: oF
      } = FF;
      return (0, Dv.jsx)("i", {
        className: bo()("NxPipe", jF, `Step${pF}`, {
          Short: HF,
          Planned: oF
        }),
        "aria-hidden": "true"
      })
    }

    function cq(FF) {
      let {
        max: jF,
        bands: pF,
        ticks: HF,
        now: oF,
        settle: vF,
        settleTone: WF,
        onExplain: tF
      } = FF;
      const KF = FF => Math.max(0, Math.min(jF, FF)) / jF * 100 + "%";
      let zF = 0;
      return (0, Dv.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: tF,
        children: [(0, Dv.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [pF.map((FF => {
            const jF = {
              bottom: KF(zF),
              height: `calc(${KF(FF.upTo)} - ${KF(zF)})`
            };
            return zF = FF.upTo, (0, Dv.jsx)("i", {
              className: bo()("NxGaugeBand", FF.kind),
              style: jF
            }, FF.kind)
          })), null !== oF && (0, Dv.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: KF(oF)
            }
          }), void 0 !== vF && null !== vF && (0, Dv.jsx)("i", {
            className: bo()("NxGaugeSettle", {
              Bad: "bad" === WF
            }),
            style: {
              bottom: KF(vF)
            }
          })]
        }), (0, Dv.jsx)("span", {
          className: "NxGaugeTicks",
          children: HF.map((FF => (0, Dv.jsx)("small", {
            style: {
              bottom: KF(FF)
            },
            children: FF
          }, FF)))
        })]
      })
    }

    function uq(FF) {
      const [jF, pF] = (0, HF.useState)(null), [oF, vF] = (0, HF.useState)((() => {
        try {
          return null === window.localStorage.getItem(FF)
        } catch {
          return !1
        }
      })), WF = (0, HF.useRef)(null);
      (0, HF.useEffect)((() => () => {
        null !== WF.current && clearTimeout(WF.current)
      }), []);
      const tF = (0, HF.useCallback)((jF => {
          pF(jF), vF(!1);
          try {
            window.localStorage.setItem(FF, "1")
          } catch {}
          null !== WF.current && clearTimeout(WF.current), WF.current = setTimeout((() => {
            WF.current = null, pF(null)
          }), 5e3)
        }), [FF]),
        KF = (0, HF.useCallback)(((jF, pF) => {
          const HF = `${FF}:${jF}`;
          try {
            if (null !== window.localStorage.getItem(HF)) return;
            window.localStorage.setItem(HF, "1")
          } catch {
            return
          }
          tF(pF)
        }), [tF, FF]);
      return {
        explained: jF,
        hinting: oF,
        explain: tF,
        explainOnce: KF
      }
    }

    function rq(FF) {
      let {
        text: jF,
        tone: pF,
        explained: HF
      } = FF;
      return (0, Dv.jsxs)("p", {
        className: bo()("NxStatus", null === HF ? pF : "Explain"),
        "aria-live": "polite",
        children: [null !== HF && (0, Dv.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== HF && void 0 !== HF ? HF : jF]
      })
    }
    const kq = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Pq(FF, jF) {
      const pF = Number(FF[jF]);
      return 1 === pF || 2 === pF || 3 === pF ? pF : 0
    }

    function Nq(FF) {
      return !!JK("reactor", FF.baf2RxNeed) || void 0 !== FF.baf2RxLayout && FF.baf2RxNeed.some((FF => {
        let [jF, pF] = FF;
        return pF > 0 && kq.includes(jF)
      }))
    }
    const Fg = "buildAFactory2Game:";

    function jg(FF) {
      let {
        status: jF,
        store: pF,
        busy: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)();
      return function(FF) {
        return 0 !== (FF.baf2RxFlags & sj) && (!FF.baf2RxFormed || void 0 !== FF.baf2RxLayout)
      }(jF) ? (0, Dv.jsx)(yW.l, {
        disabled: !Nq(jF) || HF,
        onClick: () => {
          pF.tap("fill", (() => {
            pF.send("fill")
          }))
        },
        children: oF(void 0 !== jF.baf2RxLayout ? `${Fg}rxFillLayout` : `${Fg}rxFill`)
      }) : null
    }

    function pg(FF) {
      let {
        status: jF,
        store: pF,
        readOnly: oF,
        bare: vF = !1
      } = FF;
      const {
        t: WF
      } = (0, Qo.C)(), tF = jF.baf2RxLayout, [KF, zF, CF] = jF.baf2RxDims, qF = (0, HF.useMemo)((() => {
        if (void 0 === tF) return 0;
        const FF = Uint8Array.from(tF, ((FF, jF) => Pq(tF, jF)));
        return rt([KF - 2, zF - 2, CF - 2], FF).max
      }), [tF, KF, zF, CF]);
      return void 0 === tF ? null : (0, Dv.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!vF && (0, Dv.jsx)("span", {
          className: "Baf2RxHint",
          children: WF(`${Fg}rxLayoutLine`, {
            amount: XK(qF)
          })
        }), !oF && (0, Dv.jsx)(yW.f, {
          onClick: () => {
            pF.send("layout", 0)
          },
          children: WF(`${Fg}rxLayoutHide`)
        })]
      })
    }
    const Hg = "buildAFactory2Game:",
      og = {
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

    function vg(FF) {
      let {
        id: jF,
        title: pF,
        body: HF,
        bodyParams: oF,
        yes: vF,
        cancel: WF,
        confirm: tF
      } = FF;
      const {
        t: KF
      } = (0, Qo.C)();
      return (0, Dv.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": jF,
        children: [(0, Dv.jsx)("h3", {
          id: jF,
          children: KF(pF)
        }), (0, Dv.jsx)("p", {
          children: KF(HF, oF)
        }), (0, Dv.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Dv.jsx)(yW.g, {
            onClick: WF,
            children: KF(`${Hg}rxCancel`)
          }), (0, Dv.jsx)(yW.H, {
            onClick: tF,
            children: KF(vF)
          })]
        })]
      })
    }

    function Wg(FF) {
      const [jF, pF] = (0, HF.useState)((() => FF.get()));
      return (0, HF.useEffect)((() => (pF(FF.get()), FF.subscribe((() => {
        pF(FF.get())
      })))), [FF]), jF
    }

    function tg(FF) {
      let {
        kind: jF,
        cap: pF,
        busy: oF = !1,
        whyNot: vF = null,
        apart: WF
      } = FF;
      const {
        t: tF
      } = (0, Qo.C)(), [KF, zF] = (0, HF.useState)(!1), CF = null !== vF, qF = (0, HF.useRef)(null);
      if ((0, HF.useEffect)((() => {
          CF && zF(!1)
        }), [CF]), (0, HF.useLayoutEffect)((() => {
          var FF;
          const jF = null === (FF = qF.current) || void 0 === FF ? void 0 : FF.firstElementChild;
          CF ? null === jF || void 0 === jF || jF.setAttribute("aria-disabled", "true") : oF || null === jF || void 0 === jF || jF.removeAttribute("aria-disabled")
        })), !KF || CF) return (0, Dv.jsx)("span", {
        ref: qF,
        className: "Baf2RxApartWrap",
        children: (0, Dv.jsx)(yW.g, {
          disabled: oF,
          className: bo()({
            Baf2RxNotYet: CF
          }),
          onClick: () => {
            vF ? vF() : zF(!0)
          },
          children: tF(`${Hg}rxApart`)
        })
      });
      const gF = "battery" === jF,
        iF = void 0 === pF ? `${Hg}batApartConfirmBodyPlan` : `${Hg}batApartConfirmBody`;
      return (0, Dv.jsx)(vg, {
        id: `baf2ApartTitle_${jF}`,
        title: gF ? `${Hg}batApartConfirmTitle` : `${Hg}rxApartConfirmTitle`,
        body: gF ? iF : `${Hg}rxApartConfirmBody`,
        bodyParams: void 0 === pF ? void 0 : {
          cap: pF
        },
        yes: `${Hg}rxApart`,
        cancel: () => {
          zF(!1)
        },
        confirm: () => {
          zF(!1), WF()
        }
      })
    }

    function Kg(FF) {
      let {
        mood: jF,
        big: pF
      } = FF;
      const HF = og[jF],
        oF = [];
      return HF.rows.forEach(((FF, jF) => {
        for (let pF = 0; pF < FF.length; pF++) "." !== FF[pF] && oF.push((0, Dv.jsx)("rect", {
          x: pF + 1,
          y: jF + 1,
          width: 1,
          height: 1,
          fill: "w" === FF[pF] ? "#8fd3ff" : HF.colour
        }, `${pF},${jF}`))
      })), (0, Dv.jsxs)("svg", {
        className: bo()("Baf2RxFace", {
          Big: pF,
          Alarm: "alarm" === jF
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Dv.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Dv.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), oF]
      })
    }

    function zg(FF) {
      return sv(FF, "+").replace("+", "")
    }

    function Cg(FF) {
      let {
        kind: jF,
        dims: pF,
        cap: HF,
        disabled: oF,
        compact: vF,
        resize: WF
      } = FF;
      const {
        t: tF
      } = (0, Qo.C)(), {
        min: KF,
        max: zF
      } = np(jF), CF = Math.min(HF, zF), qF = [`${Hg}rxWide`, `${Hg}rxTall`, `${Hg}rxDeep`], gF = {
        w: String(pF[0]),
        h: String(pF[1]),
        d: String(pF[2]),
        blocks: String(YK(jF, pF))
      };
      return (0, Dv.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Dv.jsx)("div", {
          className: "Baf2RxSteppers",
          children: pF.map(((FF, jF) => {
            const vF = HF => {
                const oF = [pF[0], pF[1], pF[2]];
                oF[jF] = FF + HF, WF(oF)
              },
              gF = FF >= CF;
            return (0, Dv.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Dv.jsx)("button", {
                type: "button",
                "aria-label": tF(`${Hg}rxSmaller`),
                disabled: oF || FF <= KF,
                onClick: () => {
                  vF(-1)
                },
                children: "\u2212"
              }), (0, Dv.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [FF, (0, Dv.jsx)("small", {
                  children: tF(qF[jF])
                })]
              }), (0, Dv.jsx)("button", {
                type: "button",
                "aria-label": tF(`${Hg}rxBigger`),
                disabled: oF || gF,
                onClick: () => {
                  vF(1)
                },
                children: gF && HF < zF ? "\ud83d\udd12" : "+"
              })]
            }, qF[jF])
          }))
        }), !vF && (0, Dv.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === jF ? tF(`${Hg}rxSizeLine`, {
            ...gF,
            water: String(OK(pF))
          }) : tF(`${Hg}batSizeLine`, gF)
        })]
      })
    }

    function qg(FF) {
      let {
        on: jF,
        label: pF,
        disabled: HF,
        locked: oF,
        pending: vF,
        toggle: WF
      } = FF;
      return (0, Dv.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": jF,
        disabled: HF,
        "aria-disabled": oF || void 0,
        className: bo()("Baf2RxSwitch", {
          On: jF,
          Locked: oF,
          Pending: vF
        }),
        onClick: WF,
        children: [(0, Dv.jsx)("span", {
          className: "Baf2RxKnob"
        }), pF]
      })
    }
    const gg = "buildAFactory2Game:",
      ig = .95;

    function lg(FF, jF) {
      return 0 !== (FF.baf2RxFlags & jF)
    }

    function sg(FF) {
      return "cryo" === FF ? PF.p : PF.s
    }

    function Zg(FF) {
      var jF, pF, HF, oF, vF, WF, tF, KF, zF;
      return FF.baf2RxCryo ? {
        Ii: "cryo",
        usePerS: null !== (oF = FF.baf2RxCryoUse) && void 0 !== oF ? oF : 0,
        needPerS: null !== (vF = FF.baf2RxCryoNeed) && void 0 !== vF ? vF : 0,
        inPerS: null !== (WF = FF.baf2RxCryoIn) && void 0 !== WF ? WF : 0,
        stored: null !== (tF = FF.baf2RxCryoStored) && void 0 !== tF ? tF : 0,
        makersShort: null !== (KF = FF.baf2RxMixersShort) && void 0 !== KF ? KF : 0,
        waterBeside: null !== (zF = FF.baf2RxWaterUse) && void 0 !== zF ? zF : 0,
        pct: FF.baf2RxWater
      } : {
        Ii: "water",
        usePerS: null !== (jF = FF.baf2RxWaterUse) && void 0 !== jF ? jF : 0,
        needPerS: null !== (pF = FF.baf2RxWaterNeed) && void 0 !== pF ? pF : 0,
        inPerS: FF.baf2RxWaterIn,
        stored: FF.baf2RxWaterStored,
        makersShort: null !== (HF = FF.baf2RxCondensersShort) && void 0 !== HF ? HF : 0,
        waterBeside: 0,
        pct: FF.baf2RxWater
      }
    }

    function yg(FF) {
      const jF = "running" === FF.baf2RxState || "idle" === FF.baf2RxState;
      return FF.baf2RxFormed && FF.baf2RxTarget !== FF.baf2RxThrottle && jF ? Jg(FF, FF.baf2RxTarget) : null
    }

    function Jg(FF, jF) {
      const [pF, HF, oF, , , , vF, , WF] = FF.baf2RxStats, tF = lg(FF, ij), KF = Zg(FF), zF = KF.pct / 100, {
        gen: CF,
        out: qF,
        load: gF
      } = function(FF, jF, pF, HF) {
        const oF = pF ? Ut : 1,
          vF = Math.min(FF.fuelHeat * oF * Math.max(0, Math.min(1, jF)), FF.size * oF);
        return {
          gen: vF,
          out: vF,
          load: tK(vF, FF.cooling, HF)
        }
      }({
        fuelHeat: pF,
        cooling: HF,
        size: oF
      }, jF / 100, tF, zF), iF = zK(vF || ut(...FF.baf2RxDims)), lF = FF.baf2RxHeat, sF = Math.abs(gF - lF), ZF = function(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PF.s;
        const vF = pF ? Ut : 1,
          WF = Math.min(FF.fuelHeat * vF * jF / 100, FF.size * vF),
          tF = WF,
          KF = FF.fuelHeat * vF,
          zF = FF.cooling * WK(HF.pct / 100),
          CF = KF > 0 && zF < FF.size * vF ? Math.floor(100 * zF / KF) : 100,
          qF = WF * oF - HF.inPerS;
        return {
          out: tF,
          hotAbove: CF >= 100 ? null : Math.max(0, CF),
          waterSecs: HF.pct >= 100 && qF > 1e-6 ? Math.max(0, HF.stored) / qF : null
        }
      }({
        fuelHeat: pF,
        cooling: HF,
        size: oF
      }, jF, tF, {
        pct: KF.pct,
        inPerS: KF.inPerS,
        stored: KF.stored
      }, sg(KF.Ii));
      return {
        pct: jF,
        out: qF,
        coolPerS: CF * sg(KF.Ii),
        pelletsPerMin: WF > 0 ? qF / WF * 60 : 0,
        settle: gF,
        settleS: sF > 2 ? iF * Math.log(sF / 2) : 0,
        overheatS: gF > 100 && lF < 100 ? iF * Math.log((gF - lF) / (gF - 100)) : null,
        hotAbove: ZF.hotAbove,
        coolantSecs: ZF.waterSecs
      }
    }

    function Rg(FF) {
      return FF.baf2RxThrottle <= 0 && "running" !== FF.baf2RxState ? 0 : Jg(FF, FF.baf2RxTarget).pelletsPerMin / 60
    }

    function Dg(FF, jF) {
      if (FF <= 0 || jF <= 0) return 0;
      const pF = FF / jF;
      return pF < .25 ? 1 : pF < .5 ? 2 : pF < .8 ? 3 : 4
    }

    function hg(FF, jF) {
      const pF = {};
      for (const [HF, oF] of Object.entries(jF.params)) pF[HF] = "time" === HF ? Jv(FF, oF) : "amount" === HF ? XK(oF) : String(Math.round(oF));
      return FF(jF.key, pF)
    }

    function bg(FF, jF) {
      return {
        key: `${gg}${FF}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: jF
      }
    }

    function Og(FF) {
      var jF;
      const pF = lg(FF, ij),
        HF = "running" === FF.baf2RxState,
        oF = iK(FF),
        vF = FF.baf2RxHeat;
      var WF;
      if (HF && vF > Bt) return {
        key: null !== (WF = oF.fix) && void 0 !== WF ? WF : `${gg}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const tF = HF ? Jg(FF, FF.baf2RxTarget).coolantSecs : null,
        KF = "cryo" === Zg(FF).Ii;
      if (null !== tF && tF >= 1 && tF <= 30) return bg(KF ? "rxWarnCryo" : "rxWarnWater", "bad");
      const zF = wt(ut(...FF.baf2RxDims)).waste,
        CF = HF ? RK(FF, zF, Rg(FF)).fullInS : null;
      if (null !== CF && CF <= 120 && FF.baf2RxWaste >= .5 * zF) return bg("rxWarnWaste", "warn");
      if (null !== tF && tF >= 1) return bg(KF ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: tF
      });
      const qF = "noWater" === FF.baf2RxState && vF > Bt;
      if (FF.baf2RxDamage >= 1 && !qF) return bg("rxDamagedHeals", "warn", {
        pct: FF.baf2RxDamage
      });
      if (FF.baf2RxCryoCut) return bg("rxFix_cryoCut", "warn");
      const gF = Zg(FF);
      if ("noWater" === FF.baf2RxState && "cryo" === gF.Ii) return bg("noWater" === FF.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const iF = oF.fix === `${gg}rxFix_scramCool` || "idle" === FF.baf2RxState && FF.baf2RxTarget <= 0;
      if (iF && FF.baf2RxFuel <= 0) return bg("rxFix_noFuel", "warn");
      if (iF && FF.baf2RxWaterIn <= 0 && (null !== (jF = FF.baf2RxCryoIn) && void 0 !== jF ? jF : 0) <= 0) return bg("rxFix_noWater", "warn");
      const lF = oF.fix === `${gg}rxFix_scramCool` ? sK(FF) : null;
      if (null !== lF) return {
        key: lF.key,
        params: {
          amount: lF.amount
        },
        tone: "info"
      };
      if ("running" !== FF.baf2RxState && "idle" !== FF.baf2RxState && null !== oF.fix) return {
        key: oF.fix,
        params: {},
        tone: "scram" === FF.baf2RxState ? "info" : qF ? "bad" : "warn"
      };
      var sF;
      if ("idle" === FF.baf2RxState && FF.baf2RxTarget <= 0) return {
        key: null !== (sF = oF.fix) && void 0 !== sF ? sF : `${gg}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const ZF = FF.baf2RxCryoStarved;
      if ("cryo" === gF.Ii && ZF && gF.needPerS > 0 && gF.usePerS < ig * gF.needPerS) return bg("noWater" === ZF ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const yF = "cryo" === gF.Ii,
        JF = gF.needPerS > 0 && gF.usePerS < ig * gF.needPerS;
      if (yF ? JF || gF.makersShort > 0 && gF.pct < 100 : gF.pct < 100) {
        const jF = yF && JF ? Math.floor(100 * gF.usePerS / gF.needPerS) : Math.min(100, gF.pct);
        if (gF.makersShort > 0) {
          return bg(`${yF?"rxCryoShortLine":"rxWaterShortLine"}${1===gF.makersShort?"One":""}${!yF&&FF.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: jF,
            count: gF.makersShort
          })
        }
        return bg(yF ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: jF
        })
      }
      const RF = function(FF) {
        const [jF, pF, HF] = FF.baf2RxStats, oF = Zg(FF), vF = KK({
          fuelHeat: jF,
          cooling: pF,
          size: HF
        }, "cryo" === oF.Ii ? PF.f : 1, !0);
        return Math.max(0, vF * sg(oF.Ii) - oF.inPerS)
      }(FF);
      if (pF && RF > 0) return bg("cryo" === gF.Ii ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(RF)
      });
      if (vF >= oK) return bg("rxHotLine", "warn");
      const DF = Jg(FF, FF.baf2RxTarget);
      var hF;
      if (null !== DF.overheatS) return bg("rxWillOverheat", "bad", {
        pct: FF.baf2RxTarget,
        time: DF.overheatS,
        safe: null !== (hF = DF.hotAbove) && void 0 !== hF ? hF : 100
      });
      if (Math.abs(DF.settle - vF) >= 3) return bg("rxSettling", "info", {
        pct: FF.baf2RxTarget,
        heat: Math.round(DF.settle),
        time: DF.settleS
      });
      const bF = sK(FF);
      if (null !== bF) return {
        key: bF.key,
        params: {
          amount: bF.amount
        },
        tone: "info"
      };
      const OF = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== jF && ("running" !== jF || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === FF.rods ? `${CK}rxLimitNoRods` : `${CK}rxLimit_${HK(FF)}`
      }({
        rods: FF.baf2RxStats[3],
        ...lK(FF)
      }, FF.baf2RxState, FF.baf2RxOut >= ig * FF.baf2RxMaxNow, !1);
      if (OF === `${gg}rxLimit_size`) {
        const [jF, , pF, HF] = FF.baf2RxStats, oF = HF > 0 && jF > 0 ? Math.ceil(pF / (jF / HF) - 1e-9) : HF, vF = FF.baf2RxDims.every((FF => FF >= np("reactor").max));
        if (oF < HF) return bg(vF ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: oF,
          have: HF
        });
        if (vF) return bg("rxLimit_sizeMax", "info")
      }
      return null !== OF ? {
        key: OF,
        params: {},
        tone: "info"
      } : bg("rxSteady", "ok", {
        pct: FF.baf2RxTarget
      })
    }

    function Yg(FF) {
      var jF;
      if (FF.melted) return bg("rxMeltedBody", "bad");
      if (-1 === FF.bad) return bg("rxFix_noRoom", "warn");
      if (FF.bad > 0) return bg(1 === FF.bad ? "rxBadOne" : "rxBad", "warn", {
        count: FF.bad
      });
      if (FF.left > 0) {
        const jF = 1 === FF.left ? "One" : "";
        return bg(FF.canFill ? `rxPlanLeft${jF}` : `rxPlanLeftNoFill${jF}`, "info", {
          count: FF.left
        })
      }
      if (0 === FF.rods) return bg("rxLimitNoRods", "warn");
      const pF = null !== (jF = FF.idle) && void 0 !== jF ? jF : 0;
      return pF > 0 ? bg(1 === pF ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: pF
      }) : bg("rxPlanReady", "ok")
    }

    function Xg(FF) {
      return Math.floor(Math.max(0, FF[1] - 1) / 2)
    }

    function Qg(FF) {
      if (FF >= Pt && FF < Nt) {
        const jF = FF - Pt;
        return {
          key: 0 === jF ? `${gg}rxWhy_rodAlone` : 1 === jF ? `${gg}rxWhy_rodOne` : `${gg}rxWhy_rod`,
          params: {
            count: String(jF),
            heat: String(Tt * (1 + Lt * jF))
          }
        }
      }
      return FF === Nt ? {
        key: `${gg}rxWhy_channel`,
        params: {
          amount: String(ft)
        }
      } : FF === FK ? {
        key: `${gg}rxWhy_deadChannel`,
        params: {}
      } : FF === jK ? {
        key: `${gg}rxWhy_graphite`,
        params: {}
      } : {
        key: `${gg}rxWhy_core`,
        params: {}
      }
    }
    const mg = "buildAFactory2Game:";

    function Ig(FF, jF) {
      return 0 !== (FF.baf2RxFlags & jF)
    }

    function Mg(FF) {
      let {
        status: jF,
        pending: pF,
        store: HF,
        explain: oF
      } = FF;
      const {
        t: vF
      } = (0, Qo.C)(), WF = Ig(jF, gj), tF = jF.baf2RxTarget, KF = jF.baf2RxThrottle, zF = function(FF) {
        return {
          press: () => {
            FF.throttlePress()
          },
          drag: jF => {
            FF.throttleDrag(jF)
          },
          release: () => {
            FF.throttleRelease()
          }
        }
      }(HF), CF = null === (qF = Jg(jF, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, qF - 10),
        red: qF
      };
      var qF;
      return (0, Dv.jsxs)("div", {
        className: bo()("Baf2RxThrottle", {
          Off: WF
        }),
        onClick: () => {
          WF && oF(`${mg}rxWhy_startFirst`)
        },
        children: [(0, Dv.jsx)("span", {
          className: "HideNarrow",
          children: vF(`${mg}rxThrottle`)
        }), (0, Dv.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Dv.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: tF,
            disabled: WF,
            style: WF ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": vF(`${mg}rxThrottle`),
            onPointerDown: () => {
              zF.press();
              const FF = () => {
                window.removeEventListener("pointerup", FF), window.removeEventListener("pointercancel", FF), zF.release()
              };
              window.addEventListener("pointerup", FF), window.addEventListener("pointercancel", FF)
            },
            onKeyUp: zF.release,
            onChange: FF => {
              zF.drag(Number(FF.target.value))
            }
          }), (0, Dv.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${CF.amber}%, #ffb020 ${CF.amber}% ${CF.red}%, #ff3b30 ${CF.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Dv.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${KF}% + ${8*(1-KF/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Dv.jsxs)("b", {
          children: [`${tF}%`, (0, Dv.jsx)("i", {
            className: bo()("Baf2RxPendingDot", {
              On: pF
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Tg(FF) {
      let {
        status: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)(), HF = Jg(jF, jF.baf2RxTarget), oF = Zg(jF).Ii, vF = pF("cryo" === oF ? `${mg}rxRateCryo` : `${mg}rxRateWater`, {
        rate: zg(HF.coolPerS)
      }), WF = pF(`${mg}rxChain`, {
        pct: String(jF.baf2RxTarget),
        out: XK(HF.out),
        heat: String(Math.round(HF.settle)),
        coolant: vF
      }), tF = null !== HF.coolantSecs ? HF.coolantSecs >= 1 ? pF("cryo" === oF ? `${mg}rxThrottleCryoOut` : `${mg}rxThrottleWaterOut`, {
        time: Jv(pF, HF.coolantSecs)
      }) : pF("cryo" === oF ? `${mg}rxThrottleCryoDry` : `${mg}rxThrottleWaterDry`) : null;
      return (0, Dv.jsxs)("p", {
        className: "Baf2RxChain",
        children: [WF, null !== tF ? (0, Dv.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", tF]
        }) : (0, Dv.jsxs)("span", {
          children: [" \xb7 ", pF(`${mg}rxChainPellets`, {
            amount: QK(HF.pelletsPerMin)
          })]
        })]
      })
    }

    function Lg(FF) {
      let {
        view: jF,
        store: pF,
        explain: oF,
        explainOnce: vF
      } = FF;
      const {
        t: WF
      } = (0, Qo.C)(), {
        status: tF
      } = jF, [KF, zF] = (0, HF.useState)(!1), CF = Ig(tF, gj), gF = Ig(tF, ij), iF = !Ig(tF, Zj), lF = tF.baf2RxHeat > 100;
      return (0, Dv.jsxs)(Dv.Fragment, {
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Dv.jsx)(Mg, {
            status: tF,
            pending: jF.throttlePending,
            store: pF,
            explain: oF
          }), (0, Dv.jsx)(qg, {
            on: gF,
            label: gF ? WF(`${mg}rxOdLeft`, {
              time: Jv(WF, tF.baf2RxOdLeft)
            }) : WF(`${mg}rxOverdrive`),
            locked: iF,
            pending: 0 !== (jF.pendingFlags & ij),
            toggle: () => {
              iF ? oF(`${mg}rxOverdriveTier`, {
                amount: String(qF(13))
              }) : gF ? pF.setFlag(ij, !1) : jF.odConfirmed ? pF.setFlag(ij, !0) : zF(!0)
            }
          }), CF || jF.startGuard ? (0, Dv.jsx)(yW.o, {
            disabled: jF.busy.has("start") || jF.startGuard,
            onClick: () => {
              pF.tap("start", (() => {
                pF.setFlag(gj, !1)
              }))
            },
            children: WF(jF.startGuard ? `${mg}rxStarting` : `${mg}rxStart`)
          }) : (0, Dv.jsx)("span", {
            className: bo()("Baf2RxScram", {
              Pulse: lF
            }),
            children: (0, Dv.jsx)(yW.H, {
              onClick: () => {
                pF.shutDown()
              },
              children: WF(`${mg}rxScram`)
            })
          })]
        }), (0, Dv.jsx)(Tg, {
          status: tF
        }), KF && (0, Dv.jsx)(vg, {
          id: "baf2RxOdTitle",
          title: `${mg}rxOdConfirmTitle`,
          body: `${mg}rxOdConfirmBody`,
          yes: `${mg}rxOdConfirm`,
          cancel: () => {
            zF(!1)
          },
          confirm: () => {
            zF(!1), pF.tap("odConfirm", (() => {
              pF.confirmOverdrive(), pF.setFlag(ij, !0)
            })), vF(`${mg}rxWhy_overdrive`)
          }
        })]
      })
    }

    function xg(FF) {
      let {
        view: jF,
        store: pF,
        keepSize: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), {
        status: vF
      } = jF;
      return (0, Dv.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Dv.jsx)(Cg, {
          kind: "reactor",
          dims: jF.dims,
          cap: vF.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: FF => {
            pF.resize(FF)
          }
        }), HF ? (0, Dv.jsx)(yW.g, {
          onClick: HF,
          children: oF(`${mg}rxKeepSize`)
        }) : (0, Dv.jsxs)(Dv.Fragment, {
          children: [(0, Dv.jsx)(qg, {
            on: jF.guide,
            label: oF(`${mg}rxGuide`),
            toggle: () => {
              pF.toggleGuide()
            }
          }), Ig(vF, Jj) && (0, Dv.jsx)(qg, {
            on: jF.starter,
            label: oF(`${mg}rxStarter`),
            toggle: () => {
              pF.toggleStarter()
            }
          }), (0, Dv.jsx)(jg, {
            status: vF,
            store: pF,
            busy: jF.busy.has("fill")
          })]
        })]
      })
    }

    function fg(FF) {
      let {
        need: jF,
        kind: pF = "reactor",
        explain: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), vF = jF.length <= 3, WF = jF.reduce(((FF, jF) => {
        let [, pF] = jF;
        return FF + pF
      }), 0);
      return (0, Dv.jsxs)("div", {
        className: bo()("Baf2RxParts", {
          Compact: !vF
        }),
        onClick: () => {
          HF("battery" === pF ? `${mg}batWhy_store` : `${mg}rxShellHint`)
        },
        children: [WF > 0 && (0, Dv.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === WF ? oF(`${mg}rxBlocksOne`) : oF(`${mg}rxBlocks`, {
            blocks: String(WF)
          })
        }), 0 === jF.length ? (0, Dv.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: oF("battery" === pF ? `${mg}batPartsDone` : `${mg}rxShellDone`)
        }) : yK(jF).map((FF => {
          let [jF, pF, HF] = FF;
          const WF = function(FF) {
            const jF = bK[FF];
            if (void 0 === jF) return null;
            const [pF, HF, oF] = DK[jF].colour.map((FF => Math.round(255 * FF)));
            return `rgb(${pF}, ${HF}, ${oF})`
          }(jF);
          return (0, Dv.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, jv.c)(oF, jF),
            children: [(0, Dv.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === WF ? {
                visibility: "hidden"
              } : {
                background: WF
              },
              title: oF(`${mg}rxShopGhost`)
            }), (0, Dv.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Dv.jsx)(Io.c, {
                itemName: jF,
                amount: 0
              })
            }), (0, Dv.jsx)("span", {
              className: "Baf2RxChipName",
              children: vF ? `${pF} ${tF=(0,jv.c)(oF,jF),tF.replace(/^(Reactor|Battery) (?=\S)/,"")}` : pF
            }), HF >= pF ? (0, Dv.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Dv.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: vF ? oF(`${mg}rxShopShort`, {
                count: String(pF - HF)
              }) : "\u2212" + (pF - HF)
            })]
          }, jF);
          var tF
        }))]
      })
    }
    const ag = "buildAFactory2Game:";

    function Vg(FF) {
      var jF, pF, oF, vF, WF, tF, KF;
      let {
        store: zF,
        close: CF
      } = FF;
      const {
        t: qF
      } = (0, Qo.C)(), gF = VW(), iF = Wg(zF), {
        explained: lF,
        explain: sF
      } = uq("baf2RxExplained"), ZF = (0, HF.useCallback)(((FF, jF) => {
        sF(qF(FF, jF))
      }), [sF, qF]), yF = null === iF || void 0 === iF ? void 0 : iF.status, JF = !0 === (null === yF || void 0 === yF ? void 0 : yF.baf2BatReadOnly), RF = FF => {
        yF && gF.send(qj(yF.baf2BatAt, FF))
      }, [DF, hF, bF] = null !== (jF = null === iF || void 0 === iF ? void 0 : iF.dims) && void 0 !== jF ? jF : [0, 0, 0], OF = XK(null !== (pF = null === iF || void 0 === iF ? void 0 : iF.Nq) && void 0 !== pF ? pF : 0), YF = !0 === (null === yF || void 0 === yF ? void 0 : yF.baf2BatFormed), XF = null !== (oF = null === yF || void 0 === yF ? void 0 : yF.baf2BatStored) && void 0 !== oF ? oF : 0, QF = Math.max(1, null !== (vF = null === yF || void 0 === yF ? void 0 : yF.baf2BatIslandCap) && void 0 !== vF ? vF : 1), mF = Math.min(100, 100 * XF / QF), IF = null === yF || void 0 === yF ? void 0 : yF.baf2BatNetPerS, MF = function(FF, jF, pF) {
        return pF > 0 && jF >= pF ? "full" : void 0 !== FF && FF >= .05 ? "charging" : void 0 !== FF && FF <= -.05 && jF > 0 ? "draining" : "steady"
      }(IF, XF, null !== (WF = null === yF || void 0 === yF ? void 0 : yF.baf2BatIslandCap) && void 0 !== WF ? WF : 0), TF = null !== (tF = null === yF || void 0 === yF ? void 0 : yF.baf2BatMadePerS) && void 0 !== tF ? tF : 0, LF = null !== (KF = null === yF || void 0 === yF ? void 0 : yF.baf2BatUsedPerS) && void 0 !== KF ? KF : 0;
      let xF, fF = {},
        aF = "info";
      if (yF)
        if (YF) "charging" === MF ? (xF = `${ag}batLine_charging`, fF = {
          time: Jv(qF, (QF - XF) / Math.max(.05, null !== IF && void 0 !== IF ? IF : 0))
        }, aF = "ok") : "draining" === MF ? (xF = `${ag}batLine_draining`, fF = {
          time: Jv(qF, XF / Math.max(.05, -(null !== IF && void 0 !== IF ? IF : 0)))
        }, aF = "warn") : xF = "full" === MF ? `${ag}batLine_full` : XF <= 0 && LF > 0 ? `${ag}batLine_empty` : `${ag}batLine_steady`;
        else {
          var VF;
          const FF = Yg({
            left: yF.baf2BatNeed.reduce(((FF, jF) => {
              let [, pF] = jF;
              return FF + pF
            }), 0),
            bad: yF.baf2BatBad,
            rods: 1,
            canFill: !0 === yF.baf2BatCanFill,
            melted: !1
          });
          xF = FF.key, fF = {
            count: String(null !== (VF = FF.params.count) && void 0 !== VF ? VF : 0)
          }, aF = FF.tone
        }
      else xF = `${ag}batLine_steady`;
      const EF = Math.max(TF, LF, 1);
      return (0, Dv.jsx)(ZW.b, {
        close: CF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Dv.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Dv.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Dv.jsx)(Io.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Dv.jsxs)("div", {
                children: [(0, Dv.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: qF(`${ag}batTitle`)
                }), yF && (0, Dv.jsxs)("p", {
                  className: bo()("Baf2RxSubtitle", {
                    good: YF && "charging" === MF,
                    warn: YF && "draining" === MF
                  }),
                  children: [DF, "\xd7", hF, "\xd7", bF, " \xb7 ", qF(YF ? `${ag}batState_${MF}` : `${ag}rxSubPlanShort`)]
                })]
              })]
            }), (0, Dv.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [yF && !JF && (0, Dv.jsx)(tg, {
                kind: "battery",
                cap: YF ? OF : void 0,
                busy: null === iF || void 0 === iF ? void 0 : iF.busy.has("apart"),
                apart: () => {
                  zF.tap("apart", (() => {
                    RF("apart")
                  }))
                }
              }), (0, Dv.jsx)(yW.h, {
                onClick: CF
              })]
            })]
          }), iF && yF && (0, Dv.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Dv.jsxs)("div", {
              className: bo()("Baf2RxFlow Baf2BatFlow", {
                Plan: !YF
              }),
              children: [(0, Dv.jsx)(Sq, {
                kind: "Power",
                label: qF(`${ag}batMade`),
                number: YF ? `\u26a1 ${XK(TF)}/s` : "\u2014",
                note: qF(`${ag}batMadeNote`),
                share: YF ? TF / EF : void 0,
                onExplain: () => {
                  ZF(`${ag}batWhy_made`)
                }
              }), (0, Dv.jsx)(wq, {
                kind: "Power",
                step: YF ? Dg(TF, EF) : 0,
                planned: !YF
              }), (0, Dv.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  ZF(`${ag}batWhy_store`)
                },
                children: [(0, Dv.jsx)(cq, {
                  max: 100,
                  bands: [{
                    upTo: YF ? mF : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Dv.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Dv.jsx)("b", {
                    className: "Baf2BatStored",
                    children: YF ? qF(`${ag}batStoredOf`, {
                      amount: XK(XF),
                      cap: XK(yF.baf2BatIslandCap)
                    }) : qF(`${ag}batWillHold`, {
                      cap: OF
                    })
                  }), (0, Dv.jsx)("span", {
                    children: qF(`${ag}batAdds`, {
                      cap: OF
                    })
                  }), YF && (0, Dv.jsx)("small", {
                    children: qF(`${ag}batBreakNote`, {
                      cap: OF
                    })
                  })]
                })]
              }), (0, Dv.jsx)(wq, {
                kind: "Power",
                step: YF ? Dg(LF, EF) : 0,
                planned: !YF
              }), (0, Dv.jsx)(Sq, {
                kind: "Power",
                label: qF(`${ag}batUsed`),
                number: YF ? `\u26a1 ${XK(LF)}/s` : "\u2014",
                note: qF(`${ag}batUsedNote`),
                share: YF ? LF / EF : void 0,
                onExplain: () => {
                  ZF(`${ag}batWhy_used`)
                }
              })]
            }), (0, Dv.jsx)(rq, {
              text: qF(xF, fF),
              tone: aF,
              explained: lF
            }), JF ? (0, Dv.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: qF(`${ag}rxNotYours`)
            }) : !YF && (0, Dv.jsxs)(Dv.Fragment, {
              children: [(0, Dv.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Dv.jsx)(Cg, {
                  kind: "battery",
                  dims: iF.dims,
                  cap: yF.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: FF => {
                    zF.resize(FF)
                  }
                }), (0, Dv.jsx)(qg, {
                  on: iF.guide,
                  label: qF(`${ag}rxGuide`),
                  toggle: () => {
                    zF.toggleGuide()
                  }
                }), yF.baf2BatCanFill && (0, Dv.jsx)(yW.l, {
                  disabled: !JK("battery", yF.baf2BatNeed) || iF.busy.has("fill"),
                  onClick: () => {
                    zF.tap("fill", (() => {
                      RF("fill")
                    }))
                  },
                  children: qF(`${ag}rxFill`)
                })]
              }), (0, Dv.jsx)(fg, {
                need: yF.baf2BatNeed,
                kind: "battery",
                explain: ZF
              })]
            })]
          })]
        })
      })
    }
    const Eg = "buildAFactory2Game:",
      dg = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function ng(FF, jF) {
      return FF === kt ? null : jF ? "#4a4440" : FF < Nt ? dg[FF - Pt] : FF === Nt ? "#3fd0f0" : FF === FK ? "#2c3e4c" : "#55585e"
    }

    function Bg(FF) {
      let {
        inner: jF,
        looks: pF,
        layer: HF,
        setLayer: oF,
        glow: vF,
        melted: WF,
        explain: tF
      } = FF;
      const {
        t: KF
      } = (0, Qo.C)(), [zF, CF, qF] = jF, gF = Math.max(0, Math.min(CF - 1, HF)), iF = [];
      for (let sF = 0; sF < qF; sF++)
        for (let FF = 0; FF < zF; FF++) {
          var lF;
          const jF = null !== (lF = pF[(gF * qF + sF) * zF + FF]) && void 0 !== lF ? lF : kt,
            HF = ng(jF, WF),
            oF = jF >= Pt && jF < Nt;
          iF.push(null === HF ? (0, Dv.jsx)("circle", {
            cx: FF + .5,
            cy: sF + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${FF},${sF}`) : (0, Dv.jsx)("rect", {
            x: FF + .06,
            y: sF + .06,
            width: .88,
            height: .88,
            fill: HF,
            opacity: oF && !WF ? .5 + .5 * vF : 1,
            onClick: FF => {
              FF.stopPropagation();
              const pF = Qg(jF);
              tF(pF.key, pF.params)
            }
          }, `${FF},${sF}`))
        }
      return (0, Dv.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Dv.jsx)("svg", {
          className: bo()("Baf2RxMapGrid", {
            Melted: WF
          }),
          viewBox: `0 0 ${Math.max(1,zF)} ${Math.max(1,qF)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": KF(`${Eg}rxWhy_core`),
          onClick: () => {
            tF(`${Eg}rxWhy_core`, {})
          },
          children: iF
        }), CF > 1 && (0, Dv.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Dv.jsx)("button", {
            type: "button",
            "aria-label": KF(`${Eg}rxLayerDown`),
            disabled: gF <= 0,
            onClick: () => {
              oF(gF - 1)
            },
            children: "\u25bc"
          }), (0, Dv.jsxs)("span", {
            children: [(0, Dv.jsx)("span", {
              className: "HideNarrow",
              children: KF(`${Eg}rxLayer`, {
                n: String(gF + 1),
                of: String(CF)
              })
            }), (0, Dv.jsx)("span", {
              className: "ShowNarrow",
              children: KF(`${Eg}rxLayerShort`, {
                n: String(gF + 1),
                of: String(CF)
              })
            })]
          }), (0, Dv.jsx)("button", {
            type: "button",
            "aria-label": KF(`${Eg}rxLayerUp`),
            disabled: gF >= CF - 1,
            onClick: () => {
              oF(gF + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Ag = "buildAFactory2Game:",
      Ug = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: At,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: gK,
        kind: "red"
      }],
      eg = [50, At, 100];

    function Gg(FF) {
      let {
        stats: jF,
        t: pF,
        explain: HF
      } = FF;
      const oF = HK(jF),
        vF = Math.max(1, jF.fuelHeat, jF.cooling, jF.size),
        WF = [
          ["fuel", `${Ag}rxBarRods`, jF.fuelHeat],
          ["cooling", `${Ag}rxBarCooling`, jF.cooling],
          ["size", `${Ag}rxBarSize`, jF.size]
        ];
      return (0, Dv.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          HF(`${Ag}rxWhy_bars`)
        },
        children: [(0, Dv.jsx)("span", {
          className: "Baf2RxMostLine",
          children: pF(`${Ag}rxMost`, {
            amount: XK(Math.min(jF.fuelHeat, jF.cooling, jF.size))
          })
        }), (0, Dv.jsx)("span", {
          className: "Baf2RxMostBars",
          children: WF.map((FF => {
            let [jF, HF, WF] = FF;
            return (0, Dv.jsxs)("span", {
              className: bo()("Baf2RxMostBar", jF, {
                Low: jF === oF
              }),
              children: [(0, Dv.jsx)("small", {
                children: pF(HF)
              }), (0, Dv.jsx)("i", {
                children: (0, Dv.jsx)("b", {
                  style: {
                    width: 100 * WF / vF + "%"
                  }
                })
              })]
            }, jF)
          }))
        })]
      })
    }

    function Sg(FF) {
      var jF;
      let {
        view: pF,
        heat: oF,
        settle: vF,
        settleLine: WF,
        settleBad: tF,
        explain: KF
      } = FF;
      const {
        t: zF
      } = (0, Qo.C)(), {
        status: CF
      } = pF, qF = CF.baf2RxAt.join(","), [gF, iF] = (0, HF.useState)((() => Xg(pF.inner)));
      (0, HF.useEffect)((() => {
        iF(Xg(pF.inner))
      }), [qF, pF.inner[1]]);
      const lF = null !== (jF = pF.plan) && void 0 !== jF ? jF : lK(CF),
        sF = pF.plan ? pF.plan.powerPerUnit : CF.baf2RxStats[8],
        ZF = null === oF ? null : "alarm" === (yF = qK(CF)) ? "red" : "hot" === yF ? "hot" : "warm" === yF ? "warm" : "cold";
      var yF;
      const JF = !CF.baf2RxFormed && function(FF, jF) {
          return 0 !== (FF.baf2RxFlags & jF)
        }(CF, lj),
        RF = CF.baf2RxDamage,
        DF = CF.baf2RxDamageTrend;
      return (0, Dv.jsxs)("div", {
        className: bo()("Baf2RxCore", null !== ZF && void 0 !== ZF ? ZF : "plan"),
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Dv.jsx)(Bg, {
            inner: pF.inner,
            looks: pF.looks,
            layer: gF,
            setLayer: iF,
            glow: CF.baf2RxFormed ? CF.baf2RxThrottle / 100 : 1,
            melted: JF,
            explain: KF
          }), (0, Dv.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              KF(`${Ag}rxWhy_heat`)
            },
            children: [null !== oF ? (0, Dv.jsxs)(Dv.Fragment, {
              children: [(0, Dv.jsx)("b", {
                children: zF(`${Ag}rxHeatPct`, {
                  pct: String(oF)
                })
              }), (0, Dv.jsx)("span", {
                className: bo()("Baf2RxBand", ZF),
                children: zF(`${Ag}rxBand_${ZF}`)
              })]
            }) : (0, Dv.jsx)("b", {
              children: zF(`${Ag}rxHeat`)
            }), null !== WF && (0, Dv.jsx)("span", {
              className: bo()("Baf2RxSettle", {
                Bad: tF
              }),
              children: WF
            }), RF >= 1 && (0, Dv.jsxs)("span", {
              className: bo()("Baf2RxDamage", DF),
              children: [zF(`${Ag}rxDamageLine`, {
                pct: String(RF)
              }), " \xb7 ", zF(`${Ag}rxDamage_${DF}`), (0, Dv.jsx)("i", {
                children: (0, Dv.jsx)("b", {
                  style: {
                    width: `${Math.min(100,RF)}%`
                  }
                })
              })]
            })]
          }), (0, Dv.jsx)(cq, {
            max: gK,
            bands: Ug,
            ticks: eg,
            now: oF,
            settle: vF,
            settleTone: tF ? "bad" : null,
            onExplain: () => {
              KF(`${Ag}rxWhy_heat`)
            }
          })]
        }), (0, Dv.jsx)(Gg, {
          stats: lF,
          t: zF,
          explain: KF
        }), sF > 0 && (0, Dv.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            KF(`${Ag}rxWhy_perPellet`)
          },
          children: zF(`${Ag}rxPerPellet`, {
            amount: XK(sF)
          })
        })]
      })
    }

    function wg(FF, jF) {
      var pF;
      if (!FF.baf2RxStore) return {
        note: jF(`${Ag}rxUpTo`, {
          amount: XK(FF.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [HF, oF] = FF.baf2RxStore, vF = oF > 0 ? HF / oF : 0, WF = String(Math.floor(100 * vF)), tF = null !== (pF = FF.baf2RxStoreNetPerS) && void 0 !== pF ? pF : 0, KF = function(FF) {
        var jF, pF;
        const [HF, oF] = null !== (jF = FF.baf2RxStore) && void 0 !== jF ? jF : [0, 0], vF = null !== (pF = FF.baf2RxStoreNetPerS) && void 0 !== pF ? pF : 0;
        return oF > 0 && HF >= oF - 1 ? "running" === FF.baf2RxState ? `${gg}rxStoreFull` : `${gg}rxStoreFullOnly` : vF > .05 ? `${gg}rxStoreLine` : vF < -.05 ? "running" === FF.baf2RxState ? `${gg}rxStoreUsesMore` : `${gg}rxStoreDraining` : `${gg}rxStorePct`
      }(FF);
      return {
        note: jF(KF, KF === `${Ag}rxStoreLine` ? {
          pct: WF,
          time: Jv(jF, (oF - HF) / tF)
        } : {
          pct: WF
        }),
        share: vF
      }
    }

    function cg(FF) {
      let {
        view: jF,
        explain: pF,
        preview: HF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), {
        status: vF
      } = jF, WF = wt(ut(...jF.dims)), tF = Rg(vF), KF = Math.min(Math.round(vF.baf2RxFuel), WF.fuel), zF = "running" === vF.baf2RxState, CF = zF ? Dg(vF.baf2RxOut, vF.baf2RxMaxNow) : 0, qF = function(FF, jF, pF) {
        const HF = Zg(FF),
          oF = "cryo" === HF.Ii,
          vF = pF ? pF.coolantSecs : HF.pct >= 100 && FF.baf2RxOut >= 1 ? Jg(FF, FF.baf2RxThrottle).coolantSecs : null;
        let WF, tF = !1;
        if (HF.pct < 100) {
          const pF = 1 === HF.makersShort,
            vF = !oF && FF.baf2RxCryoOpen ? "OrCryo" : "";
          WF = HF.makersShort > 0 ? jF(oF ? `${Ag}rxCryoAddMixer${pF?"":"s"}` : `${Ag}rxWaterAddCondenser${pF?"":"s"}${vF}`, {
            count: String(HF.makersShort)
          }) : jF(`${Ag}rxWaterNeeds`, {
            rate: zg(HF.needPerS)
          })
        } else if (null !== vF) WF = jF(`${Ag}rxWaterRunsOut`, {
          time: Jv(jF, vF)
        });
        else if (HF.waterBeside > 0) WF = jF(`${Ag}rxCryoPlusWater`, {
          rate: zg(HF.waterBeside)
        });
        else {
          const FF = function(FF) {
            return FF.inPerS <= 0 ? "rxWaterNoSupply" : FF.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(HF);
          tF = "rxWaterNoSupply" === FF, WF = jF(`${Ag}${FF}`, {
            amount: XK(HF.stored)
          })
        }
        return {
          kind: oF ? "Cryo" : "Water",
          label: jF(oF ? `${Ag}rxCryo` : `${Ag}rxWater`),
          number: `${zg(HF.usePerS)}/s`,
          preview: pF ? `${zg(pF.coolPerS)}/s` : null,
          note: WF,
          tone: "noWater" === FF.baf2RxState ? "danger" : tF ? "warn" : (KF = HF.pct, zF = vF, KF < 100 ? "danger" : null === zF ? null : zF < 300 ? "danger" : "warn"),
          share: HF.pct / 100,
          why: oF ? `${Ag}rxWhy_cryo` : `${Ag}rxWhy_water`,
          short: HF.pct < 100
        };
        var KF, zF
      }(vF, oF, HF), gF = RK(vF, WF.waste, tF), iF = wg(vF, oF), lF = Jg(vF, vF.baf2RxTarget), sF = zF && Math.abs(lF.settle - vF.baf2RxHeat) >= 3, ZF = HF ? HF.pelletsPerMin / 60 : null;
      return (0, Dv.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Dv.jsx)(Sq, {
            kind: "Fuel",
            label: oF(`${Ag}rxFuel`),
            number: String(KF),
            preview: null !== ZF && ZF > 0 && vF.baf2RxFuel > 0 ? Jv(oF, vF.baf2RxFuel / ZF) : null,
            note: vF.baf2RxFuel <= 0 ? oF(`${Ag}rxFuelEmpty`) : tF > 0 ? oF(`${Ag}rxFuelLeft`, {
              time: Jv(oF, vF.baf2RxFuel / tF)
            }) : oF(1 === KF ? `${Ag}rxFuelPellet` : `${Ag}rxFuelPellets`),
            tone: "noFuel" === vF.baf2RxState ? "danger" : vF.baf2RxFuel < 2 ? "warn" : null,
            share: vF.baf2RxFuel / WF.fuel,
            onExplain: () => {
              pF(`${Ag}rxWhy_fuel`)
            }
          }), (0, Dv.jsx)(Sq, {
            kind: qF.kind,
            label: qF.label,
            number: qF.number,
            preview: qF.preview,
            note: qF.note,
            tone: qF.tone,
            share: qF.share,
            onExplain: () => {
              pF(qF.why)
            }
          })]
        }), (0, Dv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Dv.jsx)(wq, {
            kind: "Fuel",
            step: CF,
            short: "noFuel" === vF.baf2RxState
          }), (0, Dv.jsx)(wq, {
            kind: qF.kind,
            step: CF,
            short: qF.short || "noWater" === vF.baf2RxState
          })]
        }), (0, Dv.jsx)(Sg, {
          view: jF,
          heat: vF.baf2RxHeat,
          settle: Math.min(gK, lF.settle),
          settleLine: sF ? oF(`${Ag}rxHeatSettles`, {
            pct: String(Math.round(lF.settle)),
            time: Jv(oF, lF.settleS)
          }) : null,
          settleBad: lF.settle > 100,
          explain: pF
        }), (0, Dv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Dv.jsx)(wq, {
            kind: "Power",
            step: CF
          }), (0, Dv.jsx)(wq, {
            kind: "Waste",
            step: zF && vF.baf2RxFuel - vF.baf2RxPu > 0 ? CF : 0,
            short: gF.full
          })]
        }), (0, Dv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Dv.jsx)(Sq, {
            kind: "Power",
            label: oF(`${Ag}rxPowerOut`),
            number: `\u26a1 ${XK(vF.baf2RxOut)}/s`,
            preview: HF ? XK(HF.out) : null,
            note: iF.note,
            share: iF.share,
            onExplain: () => {
              pF(`${Ag}rxWhy_power`)
            }
          }), (0, Dv.jsx)(Sq, {
            kind: "Waste",
            label: oF(`${Ag}rxWaste`),
            number: `${Math.floor(vF.baf2RxWaste)}/${WF.waste}`,
            note: gF.full ? oF(`${Ag}rxWasteFull`) : null !== gF.fullInS ? oF(`${Ag}rxWasteFullIn`, {
              time: Jv(oF, gF.fullInS)
            }) : oF(`${Ag}rxWasteSpent`),
            tone: "wasteFull" === vF.baf2RxState ? "danger" : gF.full ? "warn" : null,
            share: vF.baf2RxWaste / WF.waste,
            onExplain: () => {
              pF(`${Ag}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function ug(FF) {
      let {
        view: jF,
        explain: pF
      } = FF;
      const {
        t: HF
      } = (0, Qo.C)(), oF = jF.plan;
      if (!oF) return null;
      const vF = oF.fuelHeat <= 0 ? null : oF.cooling > 0 ? Math.min(gK, 100 * oF.fuelHeat / oF.cooling) : gK,
        WF = HF(`${Ag}rxPlanAtFull`);
      return (0, Dv.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Dv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Dv.jsx)(Sq, {
            kind: "Fuel",
            label: HF(`${Ag}rxFuel`),
            number: HF(`${Ag}rxPlanPerMin`, {
              amount: QK(oF.pelletsPerMin)
            }),
            note: HF(`${Ag}rxPlanPellets`),
            onExplain: () => {
              pF(`${Ag}rxWhy_fuel`)
            }
          }), (0, Dv.jsx)(Sq, {
            kind: "Water",
            label: HF(`${Ag}rxWater`),
            number: `${zg(oF.waterPerS)}/s`,
            note: jF.status.baf2RxCryoOpen && oF.waterPerS > 0 ? HF(`${Ag}rxPlanOrCryo`, {
              rate: zg(KK(oF, PF.f) * PF.p)
            }) : WF,
            onExplain: () => {
              pF(`${Ag}rxWhy_water`)
            }
          })]
        }), (0, Dv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Dv.jsx)(wq, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Dv.jsx)(wq, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Dv.jsx)(Sg, {
          view: jF,
          heat: null,
          settle: vF,
          settleLine: null === vF ? null : HF(`${Ag}rxPlanHeat`, {
            pct: String(Math.round(vF))
          }),
          settleBad: null !== vF && vF > 100,
          explain: pF
        }), (0, Dv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Dv.jsx)(wq, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Dv.jsx)(wq, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Dv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Dv.jsx)(Sq, {
            kind: "Power",
            label: HF(`${Ag}rxPowerOut`),
            number: `\u26a1 ${XK(oF.max)}/s`,
            note: WF,
            onExplain: () => {
              pF(`${Ag}rxWhy_power`)
            }
          }), (0, Dv.jsx)(Sq, {
            kind: "Waste",
            label: HF(`${Ag}rxWaste`),
            number: HF(`${Ag}rxPlanPerMin`, {
              amount: QK(oF.pelletsPerMin)
            }),
            note: HF(`${Ag}rxWasteSpent`),
            onExplain: () => {
              pF(`${Ag}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const rg = "buildAFactory2Game:",
      kg = {
        key: `${rg}rxWaiting`,
        params: {},
        tone: "info"
      };

    function Pg(FF, jF) {
      return 0 !== (FF.baf2RxFlags & jF)
    }

    function Ng(FF) {
      var jF, pF;
      let {
        store: oF,
        close: vF
      } = FF;
      const {
        t: WF
      } = (0, Qo.C)(), tF = Wg(oF), {
        explained: KF,
        hinting: zF,
        explain: CF,
        explainOnce: qF
      } = uq("baf2RxExplained"), gF = (0, HF.useCallback)(((FF, jF) => {
        CF(WF(FF, jF))
      }), [CF, WF]), iF = (0, HF.useCallback)(((FF, jF) => {
        qF(FF, WF(FF, jF))
      }), [qF, WF]), [lF, sF] = (0, HF.useState)(!1), [ZF, yF] = (0, HF.useState)(!1), JF = null === tF || void 0 === tF ? void 0 : tF.status, RF = null === JF || void 0 === JF ? void 0 : JF.baf2RxAt.join(","), DF = !0 === (null === JF || void 0 === JF ? void 0 : JF.baf2RxFormed);
      (0, HF.useEffect)((() => {
        yF(!1), sF(!1)
      }), [RF, DF]), (0, HF.useEffect)((() => (oF.opened(), () => {
        oF.closed()
      })), [oF]);
      const hF = void 0 !== JF && Pg(JF, yj),
        bF = JF ? DF ? qK(JF) : null !== tF && void 0 !== tF && tF.plan ? function(FF, jF) {
          if (FF <= 0) return "off";
          if (jF <= 0) return "alarm";
          const pF = 100 * FF / jF;
          return pF < 50 ? "calm" : pF < oK ? "warm" : pF <= 100 ? "hot" : "alarm"
        }(tF.plan.fuelHeat, tF.plan.cooling) : "off" : "off",
        OF = JF ? iK(JF) : null,
        YF = tF ? tF.waiting ? kg : DF ? Og(tF.status) : function(FF) {
          var jF, pF;
          const {
            status: HF
          } = FF;
          return Yg({
            left: HF.baf2RxNeed.reduce(((FF, jF) => {
              let [, pF] = jF;
              return FF + pF
            }), 0),
            bad: HF.baf2RxBad,
            rods: null !== (jF = null === (pF = FF.plan) || void 0 === pF ? void 0 : pF.rods) && void 0 !== jF ? jF : 0,
            canFill: Pg(HF, sj),
            melted: Pg(HF, lj),
            idle: FF.looks.reduce(((FF, jF) => FF + (jF === FK ? 1 : 0)), 0)
          })
        }(tF) : null,
        XF = zF && null !== YF && ("ok" === YF.tone || "info" === YF.tone),
        QF = JF ? function(FF) {
          const jF = 0 !== (FF.baf2RxFlags & gj),
            pF = FF.baf2RxHeat < et;
          return 0 !== (FF.baf2RxFlags & lj) || pF && (jF || !FF.baf2RxFormed) ? null : FF.baf2RxFormed && !jF ? {
            key: `${CK}rxApartScram`,
            params: {}
          } : {
            key: `${CK}rxApartCooling`,
            params: {
              pct: String(et)
            }
          }
        }(JF) : null,
        [mF, IF, MF] = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.dims) && void 0 !== jF ? jF : [0, 0, 0],
        TF = `${mF}\xd7${IF}\xd7${MF}`;
      return (0, Dv.jsx)(ZW.b, {
        close: vF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Dv.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Dv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Dv.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Dv.jsx)(Kg, {
                mood: bF
              }), (0, Dv.jsxs)("div", {
                children: [(0, Dv.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: WF(`${rg}rxTitle`)
                }), tF && (0, Dv.jsxs)("p", {
                  className: bo()("Baf2RxSubtitle", DF && (null === OF || void 0 === OF ? void 0 : OF.tone)),
                  children: [DF && !hF ? (0, Dv.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": WF(`${rg}rxChangeSize`),
                    onClick: () => {
                      if (!JF) return;
                      const FF = Pg(JF, gj);
                      var jF;
                      (jF = {
                        scram: FF,
                        heat: JF.baf2RxHeat
                      }).scram && jF.heat < et ? sF(!0) : gF(FF ? `${rg}rxResizeCooling` : `${rg}rxResizeHot`, {
                        pct: String(et)
                      })
                    },
                    children: [TF, " \u270e"]
                  }) : TF, " \xb7 ", WF(DF ? null !== (pF = null === OF || void 0 === OF ? void 0 : OF.label) && void 0 !== pF ? pF : `${rg}rxState_running` : `${rg}rxSubPlanShort`)]
                })]
              })]
            }), (0, Dv.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [tF && !hF && (0, Dv.jsx)(tg, {
                kind: "reactor",
                busy: tF.busy.has("apart"),
                whyNot: QF ? () => {
                  gF(QF.key, QF.params)
                } : null,
                apart: () => {
                  oF.tap("apart", (() => {
                    oF.send("apart")
                  }))
                }
              }), (0, Dv.jsx)(yW.h, {
                onClick: vF
              })]
            })]
          }), tF && YF && (0, Dv.jsxs)("div", {
            className: "Baf2RxBody",
            children: [DF ? (0, Dv.jsx)(cg, {
              view: tF,
              explain: gF,
              preview: yg(tF.status)
            }) : (0, Dv.jsx)(ug, {
              view: tF,
              explain: gF
            }), (0, Dv.jsx)(rq, {
              text: XF ? `${hg(WF,YF)} ${WF(`${rg}rxTapHint`)}` : hg(WF, YF),
              tone: YF.tone,
              explained: KF
            }), hF ? (0, Dv.jsxs)(Dv.Fragment, {
              children: [(0, Dv.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: WF(`${rg}rxNotYours`)
              }), (0, Dv.jsx)(pg, {
                status: tF.status,
                store: oF,
                readOnly: !0
              })]
            }) : DF && !ZF ? (0, Dv.jsxs)(Dv.Fragment, {
              children: [(0, Dv.jsx)(Lg, {
                view: tF,
                store: oF,
                explain: gF,
                explainOnce: iF
              }), void 0 !== tF.status.baf2RxLayout && Nq(tF.status) && (0, Dv.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Dv.jsx)(pg, {
                  status: tF.status,
                  store: oF,
                  readOnly: !1,
                  bare: !0
                }), (0, Dv.jsx)(jg, {
                  status: tF.status,
                  store: oF,
                  busy: tF.busy.has("fill")
                })]
              })]
            }) : (0, Dv.jsxs)(Dv.Fragment, {
              children: [(0, Dv.jsx)(xg, {
                view: tF,
                store: oF,
                keepSize: DF ? () => {
                  yF(!1)
                } : void 0
              }), ZK(tF.dims, tF.status.baf2RxDims) && (0, Dv.jsx)(fg, {
                need: tF.status.baf2RxNeed,
                explain: gF
              }), (0, Dv.jsx)(pg, {
                status: tF.status,
                store: oF,
                readOnly: !1
              })]
            }), lF && (0, Dv.jsx)(vg, {
              id: "baf2ResizeTitle",
              title: `${rg}rxResizeConfirmTitle`,
              body: `${rg}rxResizeConfirmBody`,
              yes: `${rg}rxChangeSize`,
              cancel: () => {
                sF(!1)
              },
              confirm: () => {
                sF(!1), yF(!0)
              }
            })]
          })]
        })
      })
    }
    class Fi {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(FF) {
        this.view = FF;
        for (const jF of this.listeners) jF()
      }
      get() {
        return this.view
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function ji(FF) {
      let {
        commands: jF,
        store: pF,
        power: oF,
        water: vF,
        reactor: WF,
        battery: tF,
        collider: KF,
        terminal: zF,
        quests: CF,
        tutorial: qF,
        close: gF,
        leave: iF,
        askIslands: lF,
        showCore: sF,
        openSocial: ZF
      } = FF;
      const {
        userContext: yF
      } = (0, It.c)(), JF = mt.featureFlags.useSocialFeatures && yF.isLoggedIn(), [RF, DF] = (0, HF.useState)((() => pF.get()));
      (0, HF.useEffect)((() => pF.subscribe((() => {
        DF(pF.get())
      }))), [pF]);
      const hF = "islands" === (null === RF || void 0 === RF ? void 0 : RF.kind) ? RF.backToCore : void 0;
      return (0, Dv.jsxs)(aW.Provider, {
        value: jF,
        children: ["core" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(qq, {
          view: RF.core,
          close: gF,
          askIslands: lF
        }), "dropMap" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(sq, {
          message: RF.dropMap,
          quests: CF,
          close: gF,
          leave: iF
        }), "islands" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(xq, {
          message: RF.islands,
          arrivedAtMs: RF.arrivedAtMs,
          close: hF ? () => {
            sF(hF)
          } : gF,
          leave: iF,
          openSocial: JF ? ZF : null
        }), "quests" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(MC, {
          store: CF,
          tutorial: qF,
          close: gF
        }), "transfer" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(Pz, {
          message: RF.transfer,
          arrivedAtMs: RF.arrivedAtMs,
          close: gF,
          leave: iF
        }), "power" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(XW, {
          store: oF,
          close: gF
        }), "water" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(Ct, {
          store: vF,
          close: gF
        }), "reactor" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(Ng, {
          store: WF,
          close: gF
        }), "battery" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(Vg, {
          store: tF,
          close: gF
        }), "collider" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(gz, {
          store: KF,
          close: gF
        }), "terminal" === (null === RF || void 0 === RF ? void 0 : RF.kind) && (0, Dv.jsx)(Gq, {
          store: zF,
          close: gF,
          send: FF => {
            jF.send(FF)
          }
        })]
      })
    }
    var Hi = pF(40825);

    function oi(FF, jF) {
      return FF.distSq - jF.distSq
    }
    class vi {
      constructor() {
        this.list = [], this.pool = []
      }
      add(FF, jF, pF, HF) {
        let oF = this.pool[this.list.length];
        oF || (oF = {
          x: 0,
          y: 0,
          distSq: 0,
          element: jF,
          liftRem: pF,
          dot: HF
        }, this.pool.push(oF)), oF.x = FF.x, oF.y = FF.y, oF.distSq = FF.distSq, oF.element = jF, oF.liftRem = pF, oF.dot = HF, this.list.push(oF)
      }
    }
    class Wi {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = FF, this.sizes = new WeakMap, this.observer = new ResizeObserver((FF => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const jF of FF) {
            const FF = jF.borderBoxSize[0];
            "dot" !== jF.target.dataset.crowded && 0 !== FF.inlineSize && 0 !== FF.blockSize && this.sizes.set(jF.target, {
              width: FF.inlineSize,
              height: FF.blockSize
            })
          }
        })), this.remPx = 16, this.Wq = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.RJ = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.RJ)
      }
      observe(FF) {
        this.observer.observe(FF)
      }
      unobserve(FF) {
        this.observer.unobserve(FF)
      }
      run(FF) {
        const jF = FF.list;
        jF.sort(oi);
        const pF = this.pxPerVw,
          HF = this.pxPerVh;
        this.Wq.length = 0, this.hud && this.Wq.push(...this.hud.boxes(performance.now()));
        for (const vF of jF) {
          var oF;
          const FF = this.sizes.get(vF.element);
          let jF = "no";
          if (FF && FF.width > 0) {
            const oF = vF.x * pF,
              WF = vF.y * HF - vF.liftRem * this.remPx;
            this.fit(oF, WF, FF.width, FF.height) || (jF = vF.dot && this.fit(oF, WF, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (oF = vF.element.dataset.crowded) && void 0 !== oF ? oF : "no") !== jF && ("no" === jF ? delete vF.element.dataset.crowded : vF.element.dataset.crowded = jF), "hidden" !== jF && (0, Hi.e)(vF.element, vF.x, vF.y)
        }
        jF.length = 0
      }
      fit(FF, jF, pF, HF) {
        const oF = FF - pF / 2,
          vF = FF + pF / 2,
          WF = jF - HF,
          tF = this.Wq;
        for (let KF = 0; KF < tF.length; KF += 4)
          if (oF < tF[KF + 1] - 2 && vF > tF[KF] + 2 && WF < tF[KF + 3] - 2 && jF > tF[KF + 2] + 2) return !1;
        return tF.push(oF, vF, WF, jF), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.RJ)
      }
    }
    const ti = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Ki {
      constructor() {
        this.cards = ti.map((FF => document.getElementsByClassName(FF))), this.watched = ti.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(FF) {
        FF - this.refreshedAt > 1e3 && (this.refreshedAt = FF, this.stale = !0);
        for (let pF = 0; pF < this.cards.length; pF++) {
          var jF;
          const FF = null !== (jF = this.cards[pF][0]) && void 0 !== jF ? jF : null;
          FF !== this.watched[pF] && this.watch(pF, FF)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let FF = 0; FF < this.watched.length; FF++) this.watch(FF, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const FF = this.list;
        FF.length = 0;
        for (const jF of this.watched) {
          if (!jF || jF.closest(".NoRoom")) continue;
          const pF = jF.getBoundingClientRect();
          let HF = pF.top,
            oF = pF.bottom;
          if (jF === this.watched[0] && this.hud) {
            const FF = this.hud.getBoundingClientRect();
            HF = Math.max(HF, FF.top), oF = Math.min(oF, FF.bottom)
          }
          pF.width > 0 && oF > HF && FF.push(pF.left, pF.right, HF, oF)
        }
      }
      watch(FF, jF) {
        const pF = this.watched[FF];
        var HF, oF;
        (pF && this.sizes.unobserve(pF), this.watched[FF] = jF, this.stale = !0, jF && this.sizes.observe(jF), 0 === FF) && (null === (HF = this.hud) || void 0 === HF || HF.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (oF = null === jF || void 0 === jF ? void 0 : jF.closest(".Baf2QuestHud")) && void 0 !== oF ? oF : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var zi = pF(40827);
    class Ci {
      constructor(FF) {
        this.onElement = FF, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(FF) {
        const jF = [];
        for (let pF = 0; pF + 4 < FF.length; pF += 5) {
          const HF = [FF[pF], FF[pF + 1], FF[pF + 2]];
          jF.push({
            key: HF.join(","),
            pos: HF,
            status: po[FF[pF + 3]],
            kind: mj[FF[pF + 4]]
          })
        }
        this.markers = jF, this.keys = new Set(jF.map((FF => {
          let {
            key: jF
          } = FF;
          return jF
        }))), this.notify()
      }
      covers(FF) {
        return this.keys.has(FF)
      }
      get() {
        return this.markers
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      bind(FF) {
        let jF = this.refs.get(FF);
        return jF || (jF = jF => {
          const pF = this.elements.get(FF);
          var HF, oF;
          pF && (null === (HF = this.onElement) || void 0 === HF || HF.call(this, pF, !1));
          jF ? (this.elements.set(FF, jF), null === (oF = this.onElement) || void 0 === oF || oF.call(this, jF, !0)) : (this.elements.delete(FF), this.refs.delete(FF))
        }, this.refs.set(FF, jF)), jF
      }
      onAfterRender(FF, jF, pF) {
        for (const HF of this.markers) {
          const oF = this.elements.get(HF.key);
          if (!oF) continue;
          const vF = (0, zi.d)(oF, FF, jF, HF.pos, 1.05, 24);
          vF && pF.add(vF, oF, .45, !0)
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }
    const qi = {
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
    const gi = (0, HF.memo)((function(FF) {
        let {
          status: jF,
          kind: pF,
          bindRef: HF
        } = FF;
        const {
          t: oF
        } = (0, Qo.C)(), vF = function(FF, jF) {
          var pF;
          if ("noFuel" === FF) {
            var HF, oF;
            const FF = null === (HF = fj[jF]) || void 0 === HF || null === (oF = HF.fuels) || void 0 === oF ? void 0 : oF.find((FF => Hp.includes(FF)));
            return null !== FF && void 0 !== FF ? FF : qi.noFuel
          }
          return void 0 !== (null === (pF = fj[jF]) || void 0 === pF ? void 0 : pF.cryoMade) ? "noOutlet" === FF ? "Fluid Pipe" : "noInput" === FF ? "Biomass" : qi[FF] : qi[FF]
        }(jF, pF);
        return (0, Dv.jsxs)("div", {
          className: bo()("Baf2StallMarker", jF),
          ref: HF,
          hidden: !0,
          children: [vF && (0, Dv.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Dv.jsx)(Io.c, {
              itemName: vF,
              amount: 0
            })
          }), (0, Dv.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === jF ? "?" : "!"
          }), (0, Dv.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: oF(`buildAFactory2Game:stallTag_${jF}`)
          })]
        })
      })),
      ii = (0, HF.memo)((function(FF) {
        let {
          controller: jF
        } = FF;
        const [pF, oF] = (0, HF.useState)((() => jF.get()));
        return (0, HF.useEffect)((() => (oF(jF.get()), jF.subscribe((() => {
          oF(jF.get())
        })))), [jF]), (0, Dv.jsx)("div", {
          className: "Baf2StallMarkers",
          children: pF.map((FF => (0, Dv.jsx)(gi, {
            status: FF.status,
            kind: FF.kind,
            bindRef: jF.bind(FF.key)
          }, FF.key)))
        })
      })),
      li = sp.i + 150;
    class si {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(FF, jF) {
        const pF = jF - FF;
        null === this.offset || pF < this.offset ? this.offset = pF : this.offset = Math.min(pF, this.offset + .02 * (jF - this.sampledAt)), this.sampledAt = jF
      }
      toLocal(FF) {
        var jF;
        return FF + (null !== (jF = this.offset) && void 0 !== jF ? jF : 0) + li
      }
    }
    var Zi = pF(40829);
    const yi = 15 * Math.PI / 180,
      Ji = Math.SQRT2,
      Ri = [4, 2];

    function Di(FF, jF) {
      const pF = [1 / 0, 1 / 0, 1 / 0],
        HF = [-1 / 0, -1 / 0, -1 / 0];
      for (const KF of FF)
        for (let FF = 0; FF < 3; FF++) pF[FF] = Math.min(pF[FF], KF[FF]), HF[FF] = Math.max(HF[FF], KF[FF]);
      const oF = (pF[0] + HF[0]) / 2,
        vF = (pF[1] + HF[1]) / 2,
        WF = (pF[2] + HF[2]) / 2;
      let tF = 0;
      for (const KF of FF) tF = Math.max(tF, Math.hypot(KF[0] - oF, KF[1] - vF, KF[2] - WF));
      return {
        x: oF,
        y: vF,
        z: WF,
        r: tF + jF
      }
    }

    function bi(FF, jF, pF) {
      const HF = jF.x - FF.x,
        oF = jF.y - FF.y,
        vF = jF.z - FF.z,
        WF = Math.sqrt(HF * HF + oF * oF + vF * vF);
      if (WF <= jF.r + 8) return 1;
      const tF = jF.r / WF,
        KF = Math.sqrt(1 - tF * tF),
        zF = KF < -FF.cosHalf,
        CF = (HF * FF.dx + oF * FF.dy + vF * FF.dz) / WF;
      if (!zF && CF < FF.cosHalf * KF - FF.sinHalf * tF) return 0;
      const qF = pF * Ji * FF.frameMs * FF.pxPerBlock / (WF - jF.r);
      for (let gF = 0; gF < Ri.length; gF++)
        if (qF * Ri[gF] <= 1) return Ri[gF];
      return 1
    }

    function Oi(FF, jF) {
      return {
        name: FF,
        at: jF,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Yi = [0, 0, 0];

    function Xi(FF, jF, pF) {
      let [, HF, oF, vF, WF, tF] = jF;
      const KF = sp.e * (null !== WF && void 0 !== WF ? WF : 1),
        zF = [];
      for (let iF = 0; iF < HF.length; iF += 3) zF.push([HF[iF] + .5, HF[iF + 1] + .65, HF[iF + 2] + .5]);
      const CF = [];
      for (let iF = 0; iF < zF.length - 1; iF++) {
        const [FF, jF] = [zF[iF], zF[iF + 1]];
        CF.push([(FF[0] + jF[0]) / 2, (FF[1] + jF[1]) / 2, (FF[2] + jF[2]) / 2])
      }
      const qF = zF.slice(1, -1),
        gF = new Uint8Array(qF.length);
      for (const iF of null !== tF && void 0 !== tF ? tF : []) gF[iF >> 1] |= 1 & iF ? 2 : 1;
      return {
        island: FF,
        length: qF.length,
        loop: vF,
        cellsPerMs: KF,
        edges: CF,
        OZ: qF,
        bounds: Di([...CF, ...qF], .3),
        changed: !0,
        culled: !1,
        hide: gF,
        items: oF.map((FF => {
          let [jF, HF] = FF;
          return Oi(jF, (0, sp.B)(jF, HF, pF, KF).at)
        }))
      }
    }

    function Qi(FF, jF) {
      const {
        items: pF
      } = FF;
      if (0 === pF.length) return;
      const HF = FF.length / FF.cellsPerMs,
        oF = Math.floor((jF - pF[0].at) / HF) - 1;
      if (oF > 0)
        for (const vF of pF) vF.at += oF * HF
    }

    function mi(FF, jF) {
      const pF = Math.min(Math.floor(jF), FF.length - 1),
        HF = FF.hide[pF];
      return 0 !== HF && 0 !== (HF & (jF - pF < .5 ? 1 : 2))
    }

    function Ii(FF, jF) {
      const pF = Math.min(Math.floor(jF), FF.length - 1),
        HF = jF - pF,
        oF = HF < .5,
        vF = oF ? FF.edges[pF] : FF.OZ[pF],
        WF = oF ? FF.OZ[pF] : FF.edges[pF + 1],
        tF = oF ? 2 * HF : 2 * HF - 1;
      Yi[0] = vF[0] + (WF[0] - vF[0]) * tF, Yi[1] = vF[1] + (WF[1] - vF[1]) * tF, Yi[2] = vF[2] + (WF[2] - vF[2]) * tF
    }
    const Mi = Math.PI / 4;
    class Ti {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new si, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.RJ = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(FF) {
        const jF = performance.now();
        this.clock.sample(FF.baf2BeltLinesAt, jF), this.queue(FF.baf2BeltLinesAt, FF, 0, null, null, 0), this.applyDue(jF)
      }
      onMoves(FF) {
        const jF = performance.now(),
          pF = FF.baf2BeltMovesAt;
        this.clock.sample(pF, jF);
        for (const [HF, oF, vF, WF] of FF.baf2BeltMoveList) null === oF ? this.queue(pF - vF, null, HF, null, null, null !== WF && void 0 !== WF ? WF : 0) : this.queue(pF - vF, null, HF, oF, null !== WF && void 0 !== WF ? WF : null, 0);
        this.applyDue(jF)
      }
      start(FF) {
        this.pool = new Zi.b(FF, {
          scale: .3,
          yaw: Mi
        }, 64), this.RJ(), window.addEventListener("resize", this.RJ)
      }
      onAfterRender(FF) {
        const {
          pool: jF
        } = this;
        if (!jF) return;
        const pF = performance.now(),
          HF = pF - this.lastRenderAt;
        this.lastRenderAt = pF, HF < 100 && (this.frameMs += .1 * (HF - this.frameMs));
        const oF = pF + this.frameMs;
        this.applyDue(oF);
        const vF = FF.cameraPosition,
          WF = jF.follow(vF);
        this.setView(FF, vF);
        const tF = this.frame++;
        for (let KF = 0; KF < this.shown.length; KF++) {
          const FF = this.shown[KF],
            pF = bi(this.view, FF.bounds, FF.cellsPerMs),
            HF = FF.culled && 0 !== pF;
          if (FF.culled = 0 === pF, !WF && !FF.changed && !HF && (0 === pF || (tF + KF) % pF !== 0)) continue;
          FF.changed = !1, FF.loop && (Qi(FF, oF), (0, sp.y)(FF.items, FF.length, oF, FF.cellsPerMs));
          let vF = FF.length;
          for (let tF = 0; tF < FF.items.length; tF++) {
            const pF = FF.items[tF],
              HF = (0, sp.E)(pF.at, vF, oF, FF.cellsPerMs);
            if (vF = HF - sp.p, mi(FF, HF)) {
              null === pF.kind || pF.hidden || (pF.kind.hide(pF.slot), pF.hidden = !0);
              continue
            }
            let KF = pF.kind;
            if (null === KF) {
              if (KF = jF.kindOf(pF.name), null === KF) continue;
              pF.kind = KF, pF.slot = KF.take(), pF.hidden = !0, pF.drawn = NaN
            } else if (HF === pF.drawn && !pF.hidden && !WF) continue;
            Ii(FF, HF), KF.write(pF.slot, Yi[0], Yi[1], Yi[2]), pF.hidden = !1, pF.drawn = HF
          }
        }
        jF.commit()
      }
      dispose() {
        var FF;
        window.removeEventListener("resize", this.RJ), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (FF = this.pool) || void 0 === FF || FF.dispose(), this.pool = null
      }
      setView(FF, jF) {
        const {
          cameraDir: pF,
          lastDir: HF
        } = this, oF = FF.cameraDirection;
        for (let CF = 0; CF < 3; CF++) HF[CF] = pF[CF], pF[CF] = oF[CF];
        const vF = pF[0] * HF[0] + pF[1] * HF[1] + pF[2] * HF[2],
          WF = Number.isNaN(vF) ? 0 : Math.acos(Math.min(1, Math.max(-1, vF))),
          {
            width: tF,
            height: KF
          } = this,
          zF = FF.tanHalfFovX;
        ! function(FF, jF, pF, HF, oF, vF, WF) {
          let tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          FF.x = jF[0], FF.y = jF[1], FF.z = jF[2], FF.dx = pF[0], FF.dy = pF[1], FF.dz = pF[2];
          const KF = Math.min(Math.PI, Math.atan(Math.sqrt(HF * HF + oF * oF)) + yi + tF);
          FF.cosHalf = Math.cos(KF), FF.sinHalf = Math.sin(KF), FF.pxPerBlock = vF / (2 * oF), FF.frameMs = WF
        }(this.view, jF, pF, zF, zF * KF / tF, KF * window.devicePixelRatio, this.frameMs, WF)
      }
      queue(FF, jF, pF, HF, oF, vF) {
        const WF = Math.max(this.clock.toLocal(FF), this.lastPendingAt);
        this.lastPendingAt = WF, this.pending.push({
          at: WF,
          lines: jF,
          line: pF,
          name: HF,
          pos: oF,
          idx: vF
        })
      }
      applyDue(FF) {
        const {
          pending: jF
        } = this;
        for (; this.pendingHead < jF.length && jF[this.pendingHead].at <= FF;) {
          const FF = jF[this.pendingHead++];
          if (FF.lines) this.applyLines(FF.lines, FF.at), FF.lines = null;
          else {
            const jF = this.lines.get(FF.line);
            jF && this.applyMove(jF, FF, FF.at)
          }
        }
        this.pendingHead === jF.length ? (jF.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > jF.length && (jF.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(FF, jF) {
        this.clearIsland(FF.baf2BeltIsland);
        for (const pF of FF.baf2BeltLineList) this.lines.set(pF[0], Xi(FF.baf2BeltIsland, pF, jF));
        this.shown = [...this.lines.values()]
      }
      applyMove(FF, jF, pF) {
        let {
          name: HF,
          pos: oF,
          idx: vF
        } = jF;
        FF.changed = !0, FF.loop && (Qi(FF, pF), (0, sp.y)(FF.items, FF.length, pF, FF.cellsPerMs)), null !== HF && null !== oF ? (0, sp.A)(FF.items, FF.length, Oi(HF, pF), oF, pF, FF.cellsPerMs) : null !== HF ? FF.items.push(Oi(HF, pF)) : FF.items.length > vF && this.release((0, sp.F)(FF.items, FF.length, pF, FF.cellsPerMs, vF))
      }
      clearIsland(FF) {
        for (const [jF, pF] of this.lines)
          if (pF.island === FF) {
            for (const FF of pF.items) this.release(FF);
            this.lines.delete(jF)
          }
      }
      release(FF) {
        null !== FF.kind && (FF.kind.release(FF.slot), FF.kind = null, FF.slot = -1, FF.hidden = !0, FF.drawn = NaN)
      }
    }
    var Li = pF(38984),
      xi = pF(40844);

    function fi(FF) {
      let {
        depth: jF,
        store: pF,
        t: oF
      } = FF;
      const vF = function(FF) {
        const [jF, pF] = (0, HF.useState)(FF.lastPlayerY());
        return (0, Nz.h)(Vo, pF), (0, HF.useEffect)((() => {
          pF(FF.lastPlayerY())
        }), [FF]), jF
      }(pF);
      if (null === vF) return null;
      const [WF, tF] = jF, KF = vF > WF ? WF : null !== tF && vF < tF ? tF : null, zF = {
        y: yv(vF),
        target: null === KF ? "" : yv(KF)
      };
      return (0, Dv.jsx)("span", {
        className: bo()("Baf2QuestDepth", {
          Reached: null === KF
        }),
        children: oF(`${HC}${null===KF?"questDepthReached":"questDepth"}`, zF)
      })
    }

    function ai(FF) {
      let {
        also: jF,
        view: pF,
        t: HF
      } = FF;
      return (0, Dv.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Dv.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Dv.jsx)("strong", {
            children: HF(`${HC}questAlsoDownHere`)
          }), (0, Dv.jsx)("span", {
            className: "Baf2QuestChips",
            children: jF.map((FF => {
              let [jF, oF, vF, WF] = FF;
              return (0, Dv.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": HF(`${HC}questAlsoItem`, {
                  item: vC(HF, pF.itemNames[jF], jF),
                  have: String(oF),
                  need: String(vF)
                }),
                children: [(0, Dv.jsx)(KC, {
                  item: jF
                }), (0, Dv.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${oF}/${vF}`
                }), null !== WF && (0, Dv.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: HF(`${HC}questAlsoDepth`, {
                    y: yv(WF)
                  })
                })]
              }, jF)
            }))
          })]
        })]
      })
    }
    var Vi = pF(4989),
      Ei = pF(2364);

    function di(FF) {
      let {
        expanded: jF,
        inventoryOpen: pF,
        children: oF
      } = FF;
      const vF = (0, HF.useRef)(null);
      return (0, HF.useEffect)((() => {
        const FF = vF.current,
          jF = null === FF || void 0 === FF ? void 0 : FF.closest(".RightElements"),
          HF = null === FF || void 0 === FF ? void 0 : FF.firstElementChild;
        if (!FF || !jF || !HF) return;
        const oF = Ei.d.add(FF);
        let WF = "";
        const tF = (0, xi.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [jF, HF], (() => {
          const oF = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === oF.length) return;
          const vF = Math.max(...oF.map((FF => FF.getBoundingClientRect().bottom))),
            tF = jF.getBoundingClientRect(),
            KF = pF ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (KF) {
            const jF = parseFloat(getComputedStyle(HF).marginLeft) + parseFloat(getComputedStyle(HF).marginRight),
              pF = tF.right - KF.getBoundingClientRect().right - 8 - jF;
            FF.style.setProperty("--baf2-quest-room", `${pF}px`), FF.classList.toggle("NoRoom", pF < 150)
          } else FF.style.removeProperty("--baf2-quest-room"), FF.classList.remove("NoRoom");
          const zF = vF - tF.top + 8,
            CF = function(FF, jF, pF) {
              const HF = jF.getBoundingClientRect(),
                oF = FF.getBoundingClientRect(),
                vF = (0, Vi.h)(oF.left, oF.right, HF.top + pF);
              if (null !== vF && vF < HF.bottom) return vF - HF.top;
              return HF.height - (parseFloat(getComputedStyle(jF).paddingBottom) || 0)
            }(FF, jF, zF) - 8,
            qF = window.innerHeight / 2 - tF.top,
            {
              top: gF,
              maxHeight: iF
            } = function(FF, jF, pF, HF, oF) {
              const vF = Math.min(pF, Math.max(0, jF - FF)),
                WF = oF ? FF : Math.max(FF, Math.min(HF - vF / 2, jF - vF));
              return {
                top: WF,
                maxHeight: Math.max(0, jF - WF)
              }
            }(zF, CF, function(FF) {
              const jF = FF.firstElementChild,
                pF = jF ? jF.scrollHeight - jF.clientHeight : 0;
              return FF.getBoundingClientRect().height + Math.max(0, pF)
            }(HF), qF, (0, Rv.c)()),
            lF = `${gF} ${iF} ${FF.classList.contains("NoRoom")}`;
          lF !== WF && (WF = lF, FF.style.top = `${gF}px`, FF.style.maxHeight = `${iF}px`, Ei.d.changed())
        }));
        return () => {
          tF(), oF()
        }
      }), [pF]), (0, Dv.jsx)("div", {
        ref: vF,
        className: bo()("Baf2QuestHud", {
          Expanded: jF
        }),
        children: oF
      })
    }

    function ni(FF) {
      let {
        amount: jF,
        t: pF
      } = FF;
      return (0, Dv.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Dv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Dv.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: pF(`${HC}questStepsDone`, {
            amount: String(jF)
          })
        })]
      })
    }

    function Bi(FF) {
      let {
        pulse: jF
      } = FF;
      return 0 === jF ? null : (0, Dv.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, jF)
    }

    function Ai(FF) {
      var jF;
      let {
        store: pF
      } = FF;
      const oF = (0, Nz.j)(ao, pF.get()),
        [vF, WF] = (0, HF.useState)(!1),
        {
          t: tF
        } = (0, Qo.C)(),
        KF = (0, Rv.g)(),
        {
          openInGameMenuName: zF,
          openEverythingMenuName: CF
        } = (0, Ro.p)(["openInGameMenuName", "openEverythingMenuName"]),
        qF = "inventory" === zF && null === CF,
        gF = null !== zF && !qF || null !== CF;
      if (! function(FF) {
          return null !== FF.name || null !== FF.side
        }(oF) || gF || "off" === oF.tutorial) return null;
      const iF = eo(oF.rows),
        lF = iF.filter((FF => FF.done)).length,
        sF = function(FF, jF) {
          const pF = wo(FF);
          let HF = 0;
          return FF.filter(((FF, oF) => !!FF.justFinished || !(FF.done || oF < pF || HF > jF) && (HF++, !0)))
        }(oF.rows, KF ? 0 : 2),
        ZF = KF ? sF : function(FF, jF) {
          const pF = jF.filter((FF => !FF.justFinished));
          if (pF.length < 2) return [...jF];
          const HF = FF.indexOf(pF[0]),
            oF = FF.indexOf(pF[pF.length - 1]),
            vF = new Set(eo(FF));
          return FF.filter(((FF, pF) => jF.includes(FF) || FF.done && vF.has(FF) && pF > HF && pF < oF))
        }(oF.rows, sF),
        yF = vF ? oF.rows : ZF,
        JF = vF || KF ? [] : function(FF, jF) {
          const pF = new Array(jF.length + 1).fill(0),
            HF = new Set(eo(FF));
          let oF = 0;
          for (const vF of FF) oF < jF.length && vF === jF[oF] ? oF++ : vF.done && HF.has(vF) && pF[oF]++;
          return pF
        }(oF.rows, ZF),
        RF = vF || ZF.length < oF.rows.length || null !== oF.reward,
        DF = Uo(oF),
        hF = DF ? tF(`${HC}questLineComplete`) : oF.tier ? qC(tF, oF.tier) : tF(`${HC}currentQuest`),
        bF = function(FF) {
          var jF, pF;
          if (Uo(FF)) return null;
          const HF = null === (jF = FF.chapters) || void 0 === jF ? void 0 : jF.find((jF => {
            let [pF] = jF;
            return pF === FF.tier
          }));
          if (!HF) return null;
          const oF = HF[1].filter((FF => !FF[4]));
          if (0 === oF.length) return null;
          const vF = null === (pF = FF.name) || void 0 === pF ? void 0 : pF[0],
            WF = FF => oF.findIndex((jF => jF[0] === vF && (!FF || !jF[3]))),
            tF = WF(!0),
            KF = tF >= 0 ? tF : WF(!1);
          if (KF >= 0) return [KF + 1, oF.length];
          const zF = oF.filter((FF => FF[3])).length;
          return [Math.min(zF + 1, oF.length), oF.length]
        }(oF);
      return (0, Dv.jsx)(Li.h, {
        placement: "topRight",
        children: (0, Dv.jsx)(di, {
          expanded: vF,
          inventoryOpen: qF,
          children: (0, Dv.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: oC,
            children: [null !== oF.name && (0, Dv.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Dv.jsx)(Bi, {
                pulse: oF.pulse
              }), (0, Dv.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Dv.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [hF, bF && (0, Dv.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": tF(`${HC}questPlaceLabel`, {
                      n: String(bF[0]),
                      total: String(bF[1])
                    }),
                    children: tF(`${HC}questPlace`, {
                      n: String(bF[0]),
                      total: String(bF[1])
                    })
                  }), oF.tier && oF.core && !DF && (0, Dv.jsx)(gC, {
                    core: oF.core,
                    t: tF
                  })]
                })
              }), (0, Dv.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: tF(`${HC}${oF.name[0]}`, WC(oF.name[1]))
              }), (iF.length > 1 || RF) && (0, Dv.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [iF.length > 1 && (0, Dv.jsx)(iC, {
                  rows: iF,
                  t: tF
                }), RF && (0, Dv.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": vF,
                  onClick: () => {
                    WF(!vF)
                  },
                  children: [(0, Dv.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: tF(`${HC}questStepsToggle`, {
                      done: String(lF),
                      total: String(iF.length)
                    })
                  }), (0, Dv.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: vF ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Dv.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [yF.map(((FF, jF) => {
                  var vF;
                  const WF = FF.current && oF.depth;
                  return (0, Dv.jsxs)(HF.Fragment, {
                    children: [(null !== (vF = JF[jF]) && void 0 !== vF ? vF : 0) > 0 && (0, Dv.jsx)(ni, {
                      amount: JF[jF],
                      t: tF
                    }), (0, Dv.jsx)(lC, {
                      row: FF,
                      view: oF,
                      t: tF,
                      extra: WF && (0, Dv.jsx)(fi, {
                        depth: WF,
                        store: pF,
                        t: tF
                      })
                    })]
                  }, FF.id)
                })), (null !== (jF = JF[yF.length]) && void 0 !== jF ? jF : 0) > 0 && (0, Dv.jsx)(ni, {
                  amount: JF[yF.length],
                  t: tF
                }), oF.also.length > 0 && (0, Dv.jsx)(ai, {
                  also: oF.also,
                  view: oF,
                  t: tF
                })]
              }), vF && oF.reward && (0, Dv.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [tF(`${HC}questReward`), (0, Dv.jsx)(KC, {
                  item: oF.reward
                }), vC(tF, oF.itemNames[oF.reward], oF.reward)]
              })]
            }), oF.side && (0, Dv.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Bo(oF, Date.now()) && (0, Dv.jsx)(Bi, {
                pulse: oF.sideCameUpAt
              }), (0, Dv.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: tF(`${HC}questSide`)
              }), (0, Dv.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: tF(`${HC}${oF.side.name[0]}`, WC(oF.side.name[1]))
              }), (0, Dv.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Dv.jsx)(lC, {
                  row: oF.side.row,
                  view: oF,
                  t: tF
                })
              })]
            })]
          })
        })
      })
    }
    const Ui = "baf2ToastView";
    class ei {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = FF, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: FF,
          holdMs: jF
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const FF = this.dropCovered();
          FF && this.show(FF.message, FF.holdMs)
        }), 250));
        const pF = this.dropCovered();
        null !== pF && (pF.holdMs > 0 || "baf2ToastCelebrate" === pF.message.baf2ToastStyle) && "baf2ToastCelebrate" !== FF.baf2ToastStyle && this.show(pF.message, pF.holdMs);
        const HF = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== FF.baf2ToastStyle && HF > 0) return this.pending = {
          message: FF,
          holdMs: jF
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const FF = this.pending;
          this.pending = null, FF && this.present(FF.message, FF.holdMs)
        }), HF));
        this.present(FF, jF)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(FF, jF) {
        this.clearTimers(), this.pending = null;
        const pF = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: FF.baf2ToastText,
          style: FF.baf2ToastStyle,
          swapped: pF,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === FF.baf2ToastStyle ? 1500 : jF), this.Hq();
        const HF = Math.min(8e3, Math.max(1e3, FF.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), HF)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Hq(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Hq()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const FF = this.covering;
        return this.covering = null, FF
      }
      Hq() {
        xo.l.Hq(Ui, this.view, !0)
      }
    }
    var Gi = pF(68);
    const Si = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function wi(FF) {
      let {
        store: jF
      } = FF;
      const pF = (0, Nz.j)(Ui, jF.get()),
        {
          openInGameMenuName: HF,
          openEverythingMenuName: oF
        } = (0, Ro.p)(["openInGameMenuName", "openEverythingMenuName"]),
        vF = pF && (0, Dv.jsxs)("div", {
          className: bo()("Baf2Toast", Si[pF.style], {
            Swapped: pF.swapped,
            Leaving: pF.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === pF.style && (0, Dv.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Dv.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Dv.jsx)(Mo.d, {
              text: pF.text
            })
          })]
        }, pF.id);
      return null !== HF && null === oF ? (0, Gi.createPortal)((0, Dv.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: vF
      }), document.body) : (0, Dv.jsx)(Li.h, {
        children: vF
      })
    }
    const ci = "baf2AreaView";
    class ui {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.dz = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.dz = null
      }
      arrive(FF, jF) {
        jF && function(FF) {
          return "home" === FF.baf2AreaPlace && void 0 !== FF.baf2AreaNameText
        }(FF) ? this.dz = FF : this.show(FF)
      }
      release() {
        const FF = this.dz;
        null !== FF && this.show(FF)
      }
      show(FF) {
        this.clearTimer(), this.dz = null;
        const jF = void 0 === FF.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: FF,
          ms: jF
        }, this.Hq(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Hq()
        }), jF)
      }
      dispose() {
        this.clearTimer(), this.dz = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Hq() {
        xo.l.Hq(ci, this.view, !0)
      }
    }
    var ri = pF(2355);

    function ki(FF) {
      var jF;
      let {
        store: pF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), vF = (0, Nz.j)(ci, pF.get()), [WF, tF] = (0, HF.useState)(null);
      if ((0, ri.g)(WF), !vF) return null;
      const {
        area: KF
      } = vF, zF = KF.baf2AreaResetMinutes;
      return (0, Dv.jsxs)("div", {
        ref: tF,
        className: "Baf2AreaBanner",
        "data-baf2-place": KF.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${vF.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Dv.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), KF.baf2AreaHeading && (0, Dv.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: oF(KF.baf2AreaHeading)
        }), (0, Dv.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (jF = KF.baf2AreaNameText) && void 0 !== jF ? jF : oF(KF.baf2AreaName)
        }), KF.baf2AreaNote && (0, Dv.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: oF(KF.baf2AreaNote)
        }), void 0 !== zF && (0, Dv.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: oF("buildAFactory2Game:areaWildsReset", {
            time: Jv(oF, 60 * zF)
          })
        })]
      }, vF.id)
    }
    const Pi = "baf2GearGauge";
    class Ni {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      uZ(FF) {
        var jF;
        if (this.clearLinger(), null === FF.gearPowerKind) return void this.set(null);
        const pF = "jetpack" === FF.gearPowerKind && (HF = FF.gearChargeState, oF = FF.gearCharge, "flying" === HF || "charging" === HF || "outOfCharge" === HF || "ceiling" === HF || "offPlot" === HF || "noPower" === HF && oF <= 0);
        var HF, oF;
        const vF = !0 === (null === (jF = this.view) || void 0 === jF ? void 0 : jF.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          WF = pF || "jetpack" === FF.gearPowerKind && vF;
        this.set({
          gauge: FF,
          jetShown: WF
        }), WF && !pF && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(FF) {
        this.view = FF, xo.l.Hq(Pi, FF, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Fl = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function jl(FF) {
      let {
        store: jF
      } = FF;
      const pF = (0, Nz.j)(Pi, jF.get());
      return pF ? "jetpack" === pF.gauge.gearPowerKind ? (0, Dv.jsx)(pl, {
        view: pF
      }) : (0, Dv.jsx)(Hl, {
        gauge: pF.gauge
      }) : null
    }

    function pl(FF) {
      let {
        view: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)(), {
        gauge: HF
      } = jF, oF = HF.gearChargeMax > 0 ? Math.max(0, Math.min(1, HF.gearCharge / HF.gearChargeMax)) : 0, vF = Fl[HF.gearChargeState], WF = vF ? pF(vF) : null;
      return (0, Dv.jsxs)("div", {
        className: bo()("Baf2JetArc", {
          Shown: jF.jetShown,
          Low: oF < .2,
          Warm: oF >= .2 && oF < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - oF)
        },
        "aria-hidden": !jF.jetShown,
        children: [(0, Dv.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Dv.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: ol,
            pathLength: 100
          }), (0, Dv.jsx)("path", {
            className: "Baf2JetArcFill",
            d: ol,
            pathLength: 100
          })]
        }), (0, Dv.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * oF), "%"]
        }), WF && (0, Dv.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: WF
        })]
      })
    }

    function Hl(FF) {
      let {
        gauge: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)(), HF = function(FF, jF) {
        switch (jF.gearPowerKind) {
          case "skyPack":
            return FF("buildAFactory2Game:gearSkyPack", {
              charge: jF.gearCharge,
              max: jF.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return FF("buildAFactory2Game:gearIslandDraw", {
              power: kF(jF.gearIslandPower),
              cost: kF(jF.gearCostPerUse)
            });
          case "barrier":
            return FF("buildAFactory2Game:gearBarrier", {
              shield: Math.round(jF.gearCharge),
              max: jF.gearChargeMax,
              power: kF(jF.gearIslandPower)
            });
          default:
            return null
        }
      }(pF, jF);
      return null === HF ? null : (0, Dv.jsx)(Li.h, {
        children: (0, Dv.jsx)("div", {
          className: bo()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === jF.gearChargeState || "outOfCharge" === jF.gearChargeState
          }),
          role: "status",
          children: HF
        })
      })
    }
    const ol = (() => {
      const FF = FF => {
        const jF = FF * Math.PI / 180;
        return `${(40*Math.cos(jF)).toFixed(2)} ${(40*Math.sin(jF)).toFixed(2)}`
      };
      return `M ${FF(160)} A 40 40 0 1 1 ${FF(380)}`
    })();
    class vl {
      constructor(FF) {
        this.onElement = FF, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      uZ(FF) {
        let jF = FF.baf2LabelsReset || FF.baf2LabelsIsland !== this.island;
        jF && (this.labels.clear(), this.island = FF.baf2LabelsIsland);
        for (const [pF, HF, oF, vF, WF] of FF.baf2LabelsList) {
          const FF = `${pF},${HF},${oF}`,
            tF = this.labels.get(FF);
          null === vF ? jF = this.labels.delete(FF) || jF : tF && tF.item === vF && (tF.count === WF || tF.count >= 0 && WF >= 0) ? tF.count !== WF && (tF.count = WF, this.writeCount(FF, WF)) : (this.labels.set(FF, {
            key: FF,
            pos: [pF, HF, oF],
            item: vF,
            count: WF
          }), this.writeCount(FF, WF), jF = !0)
        }
        if (this.changes++, jF) {
          this.snapshot = [...this.labels.values()];
          for (const FF of this.listeners) FF()
        }
      }
      bindCount(FF) {
        const jF = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${FF}`;
        let pF = this.countRefs.get(jF);
        return pF || (pF = pF => {
          var HF, oF;
          pF ? (this.countElements.set(jF, pF), this.writeCount(FF, null !== (HF = null === (oF = this.labels.get(FF)) || void 0 === oF ? void 0 : oF.count) && void 0 !== HF ? HF : -1)) : (this.countElements.delete(jF), this.countRefs.delete(jF))
        }, this.countRefs.set(jF, pF)), pF
      }
      setCountWords(FF) {
        this.countWords = FF;
        for (const [jF, pF] of this.labels) this.writePart(`words|${jF}`, FF(pF.count), pF.count)
      }
      writeCount(FF, jF) {
        this.writePart(`bare|${FF}`, Zv(jF), jF), this.countElements.has(`words|${FF}`) && this.writePart(`words|${FF}`, this.countWords(jF), jF)
      }
      writePart(FF, jF, pF) {
        const HF = this.countElements.get(FF);
        if (!HF || pF < 0) return;
        const oF = HF.firstChild;
        oF && 3 === oF.nodeType && !oF.nextSibling ? oF.nodeValue !== jF && (oF.nodeValue = jF) : HF.textContent !== jF && (HF.textContent = jF)
      }
      list() {
        return this.snapshot
      }
      at(FF) {
        return this.labels.get(`${FF[0]},${FF[1]},${FF[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      bind(FF) {
        let jF = this.refs.get(FF);
        return jF || (jF = jF => {
          const pF = this.elements.get(FF);
          var HF, oF;
          pF && (null === (HF = this.onElement) || void 0 === HF || HF.call(this, pF, !1));
          jF ? (this.elements.set(FF, jF), null === (oF = this.onElement) || void 0 === oF || oF.call(this, jF, !0)) : (this.elements.delete(FF), this.refs.delete(FF))
        }, this.refs.set(FF, jF)), jF
      }
      onAfterRender(FF, jF, pF, HF) {
        for (const oF of this.snapshot) {
          const vF = this.elements.get(oF.key);
          if (!vF) continue;
          if (HF(oF.key)) {
            (0, Hi.h)(vF, !0);
            continue
          }
          const WF = (0, zi.d)(vF, FF, jF, oF.pos, 1.1, 24);
          WF && pF.add(WF, vF, 0, !1)
        }
      }
    }
    const Wl = (0, HF.memo)((function(FF) {
        let {
          item: jF
        } = FF;
        return (0, Dv.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Dv.jsx)(Io.c, {
            itemName: jF,
            amount: 0
          })
        })
      })),
      tl = (0, HF.memo)((function(FF) {
        let {
          label: jF,
          bindRef: pF,
          countRef: HF,
          wordsRef: oF
        } = FF;
        return (0, Dv.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: pF,
          hidden: !0,
          children: [(0, Dv.jsx)(Wl, {
            item: jF.item
          }), jF.count >= 0 && (0, Dv.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Dv.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: oF
            }), (0, Dv.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: HF
            })]
          })]
        })
      })),
      Kl = (0, HF.memo)((function(FF) {
        let {
          store: jF
        } = FF;
        const {
          t: pF
        } = (0, Qo.C)(), [oF, vF] = (0, HF.useState)((() => jF.list()));
        return (0, HF.useEffect)((() => (vF(jF.list()), jF.subscribe((() => {
          vF(jF.list())
        })))), [jF]), (0, HF.useEffect)((() => {
          jF.setCountWords((FF => pF("buildAFactory2Game:labelSiloCount", {
            count: Zv(FF)
          })))
        }), [jF, pF]), (0, Dv.jsx)("div", {
          className: "Baf2IslandLabels",
          children: oF.map((FF => -2 === FF.count ? null : (0, Dv.jsx)(tl, {
            label: FF,
            bindRef: jF.bind(FF.key),
            countRef: jF.bindCount(FF.key),
            wordsRef: jF.bindCount(FF.key, "words")
          }, FF.key)))
        })
      })),
      zl = {
        read: () => !0,
        write: () => {}
      };

    function Cl(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }

    function ql(FF) {
      let [jF, pF, HF, oF, vF, WF, tF, KF, zF, CF, qF, gF] = FF;
      const iF = void 0 === qF || void 0 === gF ? function(FF) {
        return [Math.floor((FF - 1) / 2), 0]
      }(vF) : [qF, gF];
      return {
        kind: 0 === KF ? "reactor" : "battery",
        box: Up([jF, pF, HF], oF, vF, WF, tF, iF),
        formed: 1 === zF,
        level: CF
      }
    }
    class gl {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zl;
        this.guideSetting = FF, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = FF.read()
      }
      uZ(FF) {
        var jF;
        const pF = new Map;
        for (const HF of FF.baf2RxPlanList) {
          const FF = ql(HF);
          pF.set(Cl(FF.box.ctrl), FF)
        }
        this.plans = pF, this.layouts = new Map((null !== (jF = FF.baf2RxLayouts) && void 0 !== jF ? jF : []).map((FF => {
          let [jF, pF, HF, oF] = FF;
          return [Cl([jF, pF, HF]), oF]
        }))), this.predicted.clear(), FF.baf2RxFormedAt && (this.formed = {
          ctrl: FF.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const HF of [...this.startersOff]) {
          const FF = pF.get(HF);
          FF && !FF.formed || this.startersOff.delete(HF)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((FF => this.planByKey(FF)))
      }
      planAt(FF) {
        return this.planByKey(Cl(FF))
      }
      predictSize(FF, jF) {
        this.predicted.set(Cl(FF), jF), this.changed()
      }
      unpredict(FF) {
        this.predicted.delete(Cl(FF)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(FF) {
        var jF;
        const pF = Cl(FF);
        return this.predicted.has(pF) ? null : null !== (jF = this.layouts.get(pF)) && void 0 !== jF ? jF : null
      }
      showsStarter(FF) {
        return !this.startersOff.has(Cl(FF))
      }
      setStarter(FF, jF) {
        const pF = Cl(FF);
        jF ? this.startersOff.delete(pF) : this.startersOff.add(pF), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(FF) {
        this.guide = FF, this.guideSetting.write(FF), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(FF) {
        const jF = this.plans.get(FF);
        if (!jF) return null;
        const pF = this.predicted.get(FF);
        return pF ? {
          ...jF,
          box: Gp(jF.box, jF.kind, pF[0], pF[1], pF[2])
        } : jF
      }
      changed() {
        this.version++;
        for (const FF of this.listeners) FF()
      }
    }
    var il = pF(182);
    const ll = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function sl(FF, jF, pF, HF) {
      const oF = FF.length / 3;
      for (let vF = 0; vF < ll.length / 3; vF++) FF.push(ll[3 * vF] * HF[0] / 2 + pF[0], ll[3 * vF + 1] * HF[1] / 2 + pF[1], ll[3 * vF + 2] * HF[2] / 2 + pF[2]);
      for (let vF = oF; vF < oF + 24; vF += 4) jF.push(vF, vF + 1, vF + 2, vF, vF + 2, vF + 3)
    }

    function Zl(FF, jF, pF) {
      const HF = jF[0][0],
        oF = [],
        vF = [];
      for (const [WF, tF] of jF) sl(oF, vF, [WF[0] - HF[0], WF[1] - HF[1], WF[2] - HF[2]], tF);
      return FF.createGameMesh({
        positions: oF,
        indices: vF
      }, pF, HF)
    }

    function yl(FF, jF) {
      const pF = FF.w - 2,
        HF = FF.d - 2;
      return 1 === function(FF, jF, pF, HF) {
        const [oF, vF, WF] = FF;
        if (Number(oF <= 2) + Number(vF <= 2) + Number(WF <= 2) >= 2) return function(FF, jF, pF) {
          return (FF + jF + pF) % 2 === 0 ? 1 : 3
        }(jF, pF, HF);
        const [tF, KF] = oF >= vF && oF >= WF ? [pF, HF] : vF >= WF ? [jF, HF] : [jF, pF];
        return tF % 2 === 0 && KF % 2 === 0 ? 1 : 3
      }([pF, FF.h - 2, HF], jF % pF, Math.floor(jF / (pF * HF)), Math.floor(jF / pF) % HF) ? "rod" : "channel"
    }

    function Jl(FF, jF, pF) {
      if ("reactor" !== FF.kind || FF.formed || !jF) return !1;
      const HF = cp(FF.box);
      for (let oF = 0; oF < HF; oF++) {
        const FF = pF(oF);
        if (null !== FF && Mp(FF)) return !1
      }
      return !0
    }

    function Rl(FF, jF, pF, HF, oF) {
      var vF;
      let WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const tF = jH(FF.box, jF),
        KF = vH(FF.kind, tF, pF);
      if ("wrong" === KF || "blocked" === KF) return "wrong";
      if (!oF) return null;
      if ("inside" === tF && "reactor" === FF.kind && "Air" === Tp(pF)) {
        if (null !== WF) {
          var zF;
          const pF = kq[Pq(WF, pH(FF.box, jF))];
          return pF && null !== (zF = hK(pF)) && void 0 !== zF ? zF : null
        }
        if (HF) return yl(FF.box, pH(FF.box, jF))
      }
      if ("missing" !== KF) return null;
      const CF = WH(FF.kind, tF);
      return null === CF ? null : null !== (vF = hK(CF)) && void 0 !== vF ? vF : null
    }
    const Dl = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function hl(FF, jF, pF) {
      const HF = pF => {
        const HF = jF(Np(FF.box, pF));
        return null !== HF && function(FF, jF) {
          return "reactor" !== FF.kind || jF !== kp(FF.box) && "inside" !== jH(FF.box, jF)
        }(FF, pF) && "ok" !== vH(FF.kind, jH(FF.box, pF), HF)
      };
      if (pF) {
        const vF = FH(FF.box, [Math.floor(pF[0]), Math.floor(pF[1]), Math.floor(pF[2])]);
        if (vF >= 0 && (HF(vF) || (oF = vF, "reactor" === FF.kind && "inside" === jH(FF.box, oF) && "Air" === jF(Np(FF.box, oF))))) return vF
      }
      var oF;
      const vF = cp(FF.box);
      for (let WF = 0; WF < vF; WF++)
        if (HF(WF)) return WF;
      return -1
    }

    function bl(FF, jF) {
      return Math.floor(jF / (FF.w * FF.d))
    }

    function Ol(FF, jF, pF) {
      return pF >= 0 && bl(FF, jF) > bl(FF, pF)
    }

    function Yl(FF, jF) {
      return jF >= 0 && FF.h >= 3 && bl(FF, jF) === FF.h - 1
    }

    function Xl(FF) {
      const jF = Tp(FF);
      return jF === Jp || "Collider" === jF || "Laser" === jF || jF.startsWith("_Collider ")
    }

    function Ql(FF, jF, pF, HF) {
      if (HF(FF)) return null;
      if (!Dl.every((jF => {
          let [HF, oF, vF] = jF;
          const WF = pF([FF[0] + HF, FF[1] + oF, FF[2] + vF]);
          return null !== WF && !dp("reactor", WF) && "reactor" !== Lp(WF)
        }))) return null;
      const oF = np("reactor").min,
        vF = Up([FF[0], FF[1], FF[2]], function(FF, jF) {
          const pF = jF[0] - (FF[0] + .5),
            HF = jF[2] - (FF[2] + .5);
          return Math.abs(pF) >= Math.abs(HF) ? pF >= 0 ? 2 : 4 : HF >= 0 ? 1 : 3
        }(FF, jF), oF, oF, oF, ep("reactor", oF)),
        WF = kp(vF);
      let tF = !0;
      for (let KF = 0; KF < cp(vF) && tF; KF++) {
        if (KF === WF) continue;
        const FF = Np(vF, KF),
          jF = pF(FF);
        tF = !HF(FF) && (null === jF || !Xl(jF))
      }
      return {
        box: vF,
        fits: tF
      }
    }
    const ml = DK,
      Il = "baf2Goal",
      Ml = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Tl = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Ll = .4;

    function xl(FF, jF) {
      let [pF, HF, oF] = FF;
      const vF = IK([pF - .02, HF - .02, oF - .02], [pF + 1.02, HF + 1.02, oF + 1.02], .07);
      return jF && (vF.push([
        [pF + .5, HF + 1 + .7, oF + .5],
        [.08, 1.4, .08]
      ]), vF.push([
        [pF + .5, HF + 1 + 1.4 + .2, oF + .5],
        [Ll, Ll, Ll]
      ])), vF
    }

    function fl(FF, jF) {
      let [pF, HF, oF] = jF;
      return FF.isBlockInLoadedChunk(pF, HF, oF) ? FF.blockIdToBlockName(FF.getBlockId(pF, HF, oF)) : null
    }
    let al = null;
    const Vl = new Set;
    let El = null;

    function dl(FF) {
      al = FF;
      for (const jF of Vl) jF(FF)
    }
    class nl {
      constructor(FF) {
        var jF;
        this.plans = FF, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (jF = FF => {
          var jF, pF;
          this.setGoal(null !== (jF = null === FF || void 0 === FF ? void 0 : FF.goal) && void 0 !== jF ? jF : null, null !== (pF = null === FF || void 0 === FF ? void 0 : FF.startsBattery) && void 0 !== pF && pF)
        }, El ??= [xo.l.subscribe("setDirectionArrow", (FF => {
          let {
            id: jF,
            position: pF,
            text: HF
          } = FF;
          jF === Il && dl({
            goal: [Math.floor(pF[0]), Math.floor(pF[1]), Math.floor(pF[2])],
            startsBattery: JSON.stringify(null !== HF && void 0 !== HF ? HF : null).includes("arrowStartBattery")
          })
        })), xo.l.subscribe("clearDirectionArrow", (FF => {
          let {
            id: jF
          } = FF;
          null !== jF && jF !== Il || dl(null)
        }))], Vl.add(jF), jF(al), () => {
          Vl.delete(jF)
        })
      }
      onAfterRender(FF, jF) {
        const pF = performance.now();
        if (this.cues.length > 0) {
          const jF = .55 + .45 * Math.sin(pF / 1100 * Math.PI * 2);
          for (const pF of this.cues) FF.setGameMesh(pF, {
            visibility: jF
          })
        }
        if (pF - this.lastCheckMs < 150) return;
        this.lastCheckMs = pF;
        const HF = this.plans.all().filter((FF => {
            const [pF, HF, oF] = FF.box.ctrl;
            return (!FF.formed || null !== this.plans.layoutOf(FF.box.ctrl)) && (pF - jF[0]) ** 2 + (HF - jF[1]) ** 2 + (oF - jF[2]) ** 2 <= 2304
          })),
          oF = function(FF, jF) {
            const pF = il.i.Jq,
              HF = new Map;
            for (const vF of jF) {
              const jF = Np(vF.box, 0),
                WF = Np(vF.box, cp(vF.box) - 1),
                tF = [Math.min(jF[0], WF[0]), Math.min(jF[1], WF[1]), Math.min(jF[2], WF[2])].map((FF => Math.floor(FF / pF))),
                KF = [Math.max(jF[0], WF[0]), Math.max(jF[1], WF[1]), Math.max(jF[2], WF[2])].map((FF => Math.floor(FF / pF)));
              for (let pF = tF[0]; pF <= KF[0]; pF++)
                for (let jF = tF[1]; jF <= KF[1]; jF++)
                  for (let vF = tF[2]; vF <= KF[2]; vF++) {
                    var oF;
                    HF.set(`${pF},${jF},${vF}`, null !== (oF = FF.getChunkVersion(pF, jF, vF)) && void 0 !== oF ? oF : -1)
                  }
            }
            return HF
          }(FF, HF);
        this.plans.getVersion() === this.storeVersion && (function(FF, jF) {
          if (FF.size !== jF.size) return !1;
          for (const [pF, HF] of FF)
            if (jF.get(pF) !== HF) return !1;
          return !0
        }(oF, this.chunkVersions) || pF - this.lastRescanMs < 600) || (this.lastRescanMs = pF, this.storeVersion = this.plans.getVersion(), this.chunkVersions = oF, this.redraw(FF, HF))
      }
      dispose(FF) {
        this.unwatch(), al = null, this.clearMeshes(FF), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(FF, jF) {
        var pF;
        (null === FF || void 0 === FF ? void 0 : FF.join()) === (null === (pF = this.goal) || void 0 === pF ? void 0 : pF.join()) && jF === this.startsBattery || (this.goal = FF, this.startsBattery = jF, this.storeVersion = -1)
      }
      redraw(FF, jF) {
        const pF = jF => fl(FF, jF),
          HF = new Map,
          oF = [],
          vF = this.plans.guideOn();
        for (const zF of jF) {
          const FF = vF && Jl(zF, this.plans.showsStarter(zF.box.ctrl), (FF => pF(Np(zF.box, FF)))),
            jF = "reactor" === zF.kind ? this.plans.layoutOf(zF.box.ctrl) : null,
            WF = vF && !zF.formed ? hl(zF, pF, this.goal) : -1;
          WF >= 0 && oF.push([Np(zF.box, WF), Yl(zF.box, WF)]);
          const tF = cp(zF.box);
          for (let oF = 0; oF < tF; oF++) {
            const tF = Np(zF.box, oF),
              KF = pF(tF),
              CF = null === KF ? null : Rl(zF, oF, KF, FF, vF, jF);
            if (null !== CF) {
              const FF = "wrong" !== CF && Ol(zF.box, oF, WF),
                jF = FF ? `${CF}Dim` : CF;
              let pF = HF.get(jF);
              pF || (pF = {
                draw: {
                  ghost: CF,
                  dim: FF
                },
                list: []
              }, HF.set(jF, pF)), pF.list.push(tF)
            }
          }
        }
        if (vF && this.startsBattery && this.goal) {
          const [FF, jF, oF] = this.goal, vF = [];
          for (const [HF, WF, tF] of Ml) {
            const KF = [FF + HF, jF + WF, oF + tF];
            "Air" === pF(KF) && vF.push(KF)
          }
          if (vF.length > 0) {
            var WF;
            const FF = null !== (WF = HF.get("cell")) && void 0 !== WF ? WF : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            FF.list.push(...vF), HF.set("cell", FF)
          }
        }
        const tF = [...HF.keys()].sort(),
          KF = [...tF.map((FF => `${FF}:${HF.get(FF).list.join(";")}`)), `cue:${oF.join(";")}`].join("|");
        if (KF !== this.shownKey) {
          this.shownKey = KF, this.clearMeshes(FF);
          for (const jF of tF) {
            const {
              draw: pF,
              list: oF
            } = HF.get(jF);
            this.meshes.push(this.build(FF, pF, oF))
          }
          for (const [jF, pF] of oF) this.cues.push(Zl(FF, xl(jF, pF), Tl))
        }
      }
      build(FF, jF, pF) {
        let {
          ghost: HF,
          dim: oF
        } = jF;
        const {
          size: vF,
          colour: WF,
          alpha: tF
        } = ml[HF], KF = pF[0], zF = [], CF = [];
        for (const [qF, gF, iF] of pF) sl(zF, CF, [qF - KF[0] + .5, gF - KF[1] + .5, iF - KF[2] + .5], [vF, vF, vF]);
        return FF.createGameMesh({
          positions: zF,
          indices: CF
        }, {
          rgb: WF,
          alpha: tF * (oF ? .3 : 1)
        }, KF)
      }
      clearMeshes(FF) {
        for (const jF of [...this.meshes, ...this.cues]) FF.disposeGameMesh(jF);
        this.meshes = [], this.cues = []
      }
    }
    const Bl = [.56, .83, 1],
      Al = [1, .3, .25];
    class Ul {
      constructor(FF) {
        this.plans = FF, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(FF, jF, pF) {
        var HF;
        const oF = performance.now();
        if (oF - this.lastCheckMs < 150) return;
        this.lastCheckMs = oF;
        const vF = jF => fl(FF, jF),
          WF = null === (HF = FF.cHF(jF)) || void 0 === HF ? void 0 : HF.name,
          tF = WF && "Reactor Frame" === Tp(WF) ? FF.getTargetedBlock() : null,
          KF = tF ? [tF.MZ[0], tF.MZ[1], tF.MZ[2]] : null,
          zF = null !== KF && "Air" === vF(KF) && KF.every(((FF, jF) => Math.abs(FF + .5 - pF[jF]) <= 8)) ? Ql(KF, pF, vF, (FF => this.inPlan(FF))) : null,
          CF = zF ? `${zF.box.ctrl.join()}|${zF.box.rot}|${zF.fits}` : "";
        CF !== this.shownKey && this.show(FF, CF, zF)
      }
      dispose(FF) {
        this.clear(FF), this.shownKey = ""
      }
      inPlan(FF) {
        return this.plans.all().some((jF => FH(jF.box, FF) >= 0))
      }
      show(FF, jF, pF) {
        if (this.clear(FF), this.shownKey = jF, !pF) return;
        const {
          box: HF,
          fits: oF
        } = pF, vF = oF ? Bl : Al, {
          lo: WF,
          hi: tF
        } = mK(HF);
        this.meshes.push(Zl(FF, IK(WF, tF, .05), {
          rgb: vF,
          alpha: 1
        }));
        const KF = [],
          zF = Np(HF, 0)[1];
        for (let CF = 0; CF < HF.w * HF.d; CF++) {
          const [FF, , jF] = Np(HF, CF);
          KF.push([
            [FF + .5, zF + .02 + .01, jF + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(Zl(FF, KF, {
          rgb: vF,
          alpha: .25
        }))
      }
      clear(FF) {
        for (const jF of this.meshes) FF.disposeGameMesh(jF);
        this.meshes = []
      }
    }
    const el = "buildAFactory2Game:";

    function Gl(FF, jF, pF) {
      const HF = FF => {
          const [pF, HF, oF] = FF.box.ctrl;
          return pF === jF[0] && HF === jF[1] && oF === jF[2]
        },
        oF = FF.find((FF => HF(FF) || FH(FF.box, jF) >= 0));
      if (!oF) return null;
      const vF = function(FF, jF, pF) {
        const {
          w: HF,
          h: oF,
          d: vF
        } = FF.box, WF = "reactor" === FF.kind ? `${el}rxTitle` : `${el}batTitle`;
        if (FF.formed) return {
          key: `${el}lookPlanFormed`,
          kindKey: WF,
          w: HF,
          h: oF,
          d: vF,
          count: 0
        };
        let tF = 0,
          KF = 0;
        for (let CF = 0; CF < cp(FF.box); CF++) {
          const jF = pF(Np(FF.box, CF)),
            HF = null === jF ? "ok" : vH(FF.kind, jH(FF.box, CF), jF);
          tF += "missing" === HF ? 1 : 0, KF += "wrong" === HF || "blocked" === HF ? 1 : 0
        }
        const zF = function(FF, jF, pF) {
          if (jF < 0 || null === pF) return;
          const HF = jH(FF.box, jF),
            oF = vH(FF.kind, HF, pF);
          return "blocked" === oF ? `${el}lookWhy_blocked` : "wrong" === oF ? "ctrl" === HF ? `${el}lookWhy_ctrl` : `${el}lookWhy_reactor_${HF}` : void 0
        }(FF, FH(FF.box, jF), pF([jF[0], jF[1], jF[2]]));
        if (tF > 0) return {
          key: `${el}lookPlanToBuild`,
          kindKey: WF,
          w: HF,
          h: oF,
          d: vF,
          count: tF,
          why: zF
        };
        if (KF > 0) return {
          key: `${el}lookPlanTakeOut`,
          kindKey: WF,
          w: HF,
          h: oF,
          d: vF,
          count: KF,
          why: zF
        };
        return {
          key: "reactor" === FF.kind ? `${el}lookPlanNoRods` : `${el}lookPlanDone`,
          kindKey: WF,
          w: HF,
          h: oF,
          d: vF,
          count: 0
        }
      }(oF, jF, pF);
      return "reactor" === oF.kind && HF(oF) ? {
        ...vF,
        ctrl: !0
      } : vF
    }

    function Sl(FF, jF) {
      return FF === jF || null !== FF && null !== jF && FF.key === jF.key && FF.kindKey === jF.kindKey && FF.w === jF.w && FF.h === jF.h && FF.d === jF.d && FF.count === jF.count && FF.why === jF.why && FF.ctrl === jF.ctrl
    }

    function wl() {
      return performance.now()
    }
    class cl {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wl;
        this.ticket = FF, this.sent = jF, this.backstopMs = pF, this.now = HF, this.queuedAt = void 0, this.queuedAt = HF()
      }
      answered() {
        const FF = this.now(),
          jF = this.sent.leftAt(this.ticket);
        return null !== jF && FF - jF > 4e3 || FF - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class ul {
      constructor() {
        this.echoes = []
      }
      add(FF) {
        this.echoes = this.echoes.filter((FF => !FF.answered())), this.echoes.push(FF)
      }
      answered() {
        var FF, jF;
        return null === (FF = null === (jF = this.echoes.at(-1)) || void 0 === jF ? void 0 : jF.answered()) || void 0 === FF || FF
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((FF => FF.answered()))
      }
      age() {
        var FF, jF;
        return null !== (FF = null === (jF = this.echoes.at(-1)) || void 0 === jF ? void 0 : jF.age()) && void 0 !== FF ? FF : null
      }
      clear() {
        this.echoes = []
      }
    }
    class rl {
      constructor(FF) {
        this.send = FF, this.value = null, this.sent = null, this.echoes = new ul, this.down = !1, this.timer = null
      }
      shown(FF) {
        return null === this.value ? FF : this.down || this.value !== this.sent ? this.value : FF === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), FF) : this.value
      }
      pendingFor(FF) {
        return null !== this.value && this.value === this.sent && FF !== this.value ? this.echoes.age() : null
      }
      assume(FF, jF) {
        this.disarm(), this.down = !1, this.value = FF, this.sent = FF, this.echoes.clear(), this.echoes.add(jF)
      }
      press() {
        this.down = !0
      }
      drag(FF) {
        this.value = FF, this.arm(this.down ? 1e3 : 400)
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
      arm(FF) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), FF)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class kl {
      constructor() {
        this.pending = new Map
      }
      set(FF, jF, pF) {
        var HF;
        const oF = null !== (HF = this.pending.get(FF)) && void 0 !== HF ? HF : {
          on: jF,
          echoes: new ul
        };
        oF.on = jF, oF.echoes.add(pF), this.pending.set(FF, oF)
      }
      shown(FF) {
        let jF = FF;
        for (const [pF, {
            on: HF,
            echoes: oF
          }] of this.pending) 0 !== (FF & pF) === HF && oF.agreeCounts() || oF.answered() ? this.pending.delete(pF) : jF = HF ? jF | pF : jF & ~pF;
        return jF
      }
      pendingMask() {
        let FF = 0;
        for (const jF of this.pending.keys()) FF |= jF;
        return FF
      }
      pendingFor(FF) {
        let jF = null;
        for (const [HF, {
            on: oF,
            echoes: vF
          }] of this.pending) {
          if (void 0 !== FF && 0 !== (FF & HF) === oF) continue;
          const WF = vF.age();
          var pF;
          if (null !== WF) jF = Math.max(null !== (pF = jF) && void 0 !== pF ? pF : 0, WF)
        }
        return jF
      }
      clear() {
        this.pending.clear()
      }
    }
    class Pl {
      constructor() {
        this.dims = null, this.echoes = new ul, this.unmet = null
      }
      shown(FF) {
        var jF;
        return this.dims && (Nl(this.dims, FF) && this.echoes.agreeCounts() || this.echoes.answered()) && (Nl(this.dims, FF) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (jF = this.dims) && void 0 !== jF ? jF : FF
      }
      takeUnmet() {
        const FF = this.unmet;
        return this.unmet = null, FF
      }
      set(FF, jF) {
        this.dims = FF, this.echoes.add(jF)
      }
      pendingFor(FF) {
        return null === this.dims || FF && Nl(this.dims, FF) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Nl(FF, jF) {
      return FF[0] === jF[0] && FF[1] === jF[1] && FF[2] === jF[2]
    }
    class Fs {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wl;
        this.now = FF, this.taps = new Map
      }
      tap(FF, jF, pF) {
        return !this.busy(FF) && (this.taps.set(FF, {
          at: this.now(),
          done: jF
        }), pF(), !0)
      }
      settle(FF) {
        for (const [jF, pF] of [...this.taps]) pF.done(FF) && this.taps.delete(jF)
      }
      busy(FF) {
        const jF = this.taps.get(FF);
        return !!jF && (!(this.now() - jF.at >= 3e3) || (this.taps.delete(FF), !1))
      }
      busyIds() {
        const FF = new Set;
        for (const jF of [...this.taps.keys()]) this.busy(jF) && FF.add(jF);
        return FF
      }
      clear() {
        this.taps.clear()
      }
    }

    function ps(FF) {
      return {
        send: jF => FF.track(jF),
        sendUrgent: (jF, pF) => FF.track(jF, {
          urgent: !0,
          supersedes: pF
        }),
        leftAt: jF => FF.leftAt(jF),
        holdReserve: () => FF.holdUrgentReserve(),
        answerMs: IW
      }
    }

    function Hs() {
      return performance.now()
    }

    function os(FF) {
      const jF = FF.baf2RxNeed.map((FF => {
        let [jF, pF] = FF;
        return [jF, pF]
      }));
      return JSON.stringify([FF.baf2RxFormed, jF, FF.baf2RxBad, FF.baf2RxCells])
    }

    function vs(FF, jF) {
      const pF = 0 !== (jF & gj),
        HF = 0 !== (FF.baf2RxFlags & gj);
      return !pF || HF || "running" !== FF.baf2RxState && "idle" !== FF.baf2RxState ? !pF && HF && "scram" === FF.baf2RxState && FF.baf2RxFuel > 0 ? "idle" : FF.baf2RxState : "scram"
    }

    function Ws(FF) {
      return JSON.stringify([FF.baf2BatFormed, FF.baf2BatNeed, FF.baf2BatBad])
    }

    function ts(FF) {
      return FF.join(",")
    }
    class Ks {
      constructor() {
        this.listeners = new Set
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class zs {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(FF, jF) {
        this.lastAt = FF, this.lastUntil = FF + jF
      }
      answered(FF) {
        return this.lastAt >= FF || FF < this.lastUntil
      }
    }
    class Cs {
      constructor(FF, jF) {
        this.link = FF, this.now = jF, this.hold = new Pl, this.picked = null, this.notTaken = null
      }
      shown(FF) {
        const jF = this.hold.shown(FF);
        if (this.hold.takeUnmet() && this.picked) {
          var pF;
          const {
            plans: jF,
            ctrl: HF,
            at: oF
          } = this.picked;
          this.picked = null, jF.unpredict(HF), null === (pF = this.notTaken) || void 0 === pF || pF.call(this, FF, oF)
        }
        return jF
      }
      pendingFor(FF) {
        return this.hold.pendingFor(FF)
      }
      Di(FF, jF, pF) {
        FF.predictSize(jF, pF), this.picked = {
          plans: FF,
          ctrl: jF,
          at: this.now()
        };
        const HF = this.link.send(qj(jF, "plan", ...pF));
        this.hold.set(pF, new cl(HF, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class qs {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hs;
        this.plans = FF, this.readInterior = jF, this.link = pF, this.now = HF, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new kl, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Ks, this.redraw = null, this.releaseReserve = null, this.size = new Cs(pF, HF), this.oneShots = new Fs(HF), this.throttle = new rl((FF => this.echo(this.link.send(this.command("throttle", FF)))))
      }
      set(FF) {
        !FF.baf2RxOpen && this.raw && ts(this.raw.baf2RxAt) === ts(FF.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(FF), this.Hq(FF)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(FF) {
        this.size.notTaken = FF
      }
      resize(FF) {
        this.raw && (this.size.Di(this.plans, this.raw.baf2RxAt, FF), this.Hq(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const FF = this.raw.baf2RxAt;
        this.plans.setStarter(FF, !this.plans.showsStarter(FF)), this.Hq(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Hq(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Hq(this.raw)
      }
      send(FF) {
        if (this.raw) {
          for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
          this.link.send(this.command(FF, ...pF))
        }
      }
      tap(FF, jF) {
        this.raw && this.oneShots.tap(FF, function(FF, jF) {
          if ("start" === FF) return FF => 0 === (FF.baf2RxFlags & gj);
          if ("odConfirm" === FF) return FF => 0 !== (FF.baf2RxFlags & ij);
          const pF = os(jF);
          return FF => os(FF) !== pF
        }(FF, this.raw), jF) && ("start" === FF && (this.startedAt = this.now()), this.Hq(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(gj, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(FF, jF) {
        if (!this.raw) return;
        const pF = FF === gj ? this.command(jF ? "scram" : "start") : this.command("od", jF ? 1 : 0),
          HF = jF && FF === gj,
          oF = `${Cj} ${this.raw.baf2RxAt.join(" ")} `,
          vF = this.echo(HF ? this.link.sendUrgent(pF, (FF => {
            const jF = FF.startsWith(oF) ? FF.slice(oF.length).split(" ")[0] : null;
            return "throttle" === jF || "start" === jF
          })) : this.link.send(pF));
        this.flags.set(FF, jF, vF), HF && this.throttle.assume(0, vF), this.Hq(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(FF) {
        this.throttle.drag(FF), this.raw && this.Hq(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Hq(this.raw)
      }
      subscribe(FF) {
        return this.listeners.subscribe(FF)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var FF;
        this.throttle.release(), null === (FF = this.releaseReserve) || void 0 === FF || FF.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(FF) {
        for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
        return qj(this.raw.baf2RxAt, FF, ...pF)
      }
      echo(FF) {
        return new cl(FF, this.link, this.link.answerMs, this.now)
      }
      Hq(FF) {
        var jF;
        this.raw = FF;
        const pF = this.flags.shown(FF.baf2RxFlags),
          HF = {
            ...FF,
            baf2RxFlags: pF,
            baf2RxTarget: this.throttle.shown(FF.baf2RxTarget),
            baf2RxState: vs(FF, pF)
          },
          oF = this.size.shown(HF.baf2RxDims),
          vF = this.throttle.pendingFor(),
          WF = [this.throttle.pendingFor(FF.baf2RxTarget), this.flags.pendingFor(FF.baf2RxFlags), this.size.pendingFor(FF.baf2RxDims)].filter((FF => null !== FF)),
          tF = WF.length > 0 ? Math.max(...WF) : null,
          KF = this.oneShots.busyIds(),
          zF = HF.baf2RxAt;
        let CF, qF, gF = null,
          iF = [Math.max(0, oF[0] - 2), Math.max(0, oF[1] - 2), Math.max(0, oF[2] - 2)];
        if (HF.baf2RxFormed) {
          const [FF, jF, pF] = HF.baf2RxDims;
          iF = [Math.max(0, FF - 2), Math.max(0, jF - 2), Math.max(0, pF - 2)], CF = Array.from(HF.baf2RxCells, Number), qF = `${iF.join(",")}:${HF.baf2RxCells}`
        } else {
          var lF;
          const FF = null === (lF = this.plans.planAt(zF)) || void 0 === lF ? void 0 : lF.box,
            jF = FF ? Gp(FF, "reactor", ...oF) : Up(zF, 1, ...oF, ep("reactor", oF[0])),
            pF = this.readInterior(jF);
          gF = rt(iF, pF), CF = pF, qF = `${iF.join(",")}:${pF.join("")}`
        }(null === (jF = this.looksOf) || void 0 === jF ? void 0 : jF.key) !== qF && (this.looksOf = {
          key: qF,
          looks: pK(iF, CF)
        }), this.view = {
          status: HF,
          dims: oF,
          plan: gF,
          inner: iF,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(zF),
          odConfirmed: this.odConfirmed || 0 !== (HF.baf2RxFlags & Rj),
          guide: this.plans.guideOn(),
          throttlePending: null !== vF,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== tF && tF >= 5e3,
          busy: KF,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== tF || KF.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Hq(this.raw)
        }), 250))
      }
    }
    class gs {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hs;
        this.plans = FF, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Ks, this.redraw = null, this.size = new Cs(jF, pF), this.oneShots = new Fs(pF)
      }
      set(FF) {
        !FF.baf2BatOpen && this.view && ts(this.view.status.baf2BatAt) === ts(FF.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(FF), this.Hq(FF)
      }
      tap(FF, jF) {
        if (!this.view) return;
        const pF = Ws(this.view.status);
        this.oneShots.tap(FF, (FF => Ws(FF) !== pF), jF) && this.Hq(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(FF) {
        this.size.notTaken = FF
      }
      resize(FF) {
        this.view && (this.size.Di(this.plans, this.view.status.baf2BatAt, FF), this.Hq(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Hq(this.view.status)
      }
      subscribe(FF) {
        return this.listeners.subscribe(FF)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Hq(FF) {
        const jF = this.size.shown(FF.baf2BatDims),
          pF = this.oneShots.busyIds();
        this.view = {
          status: FF,
          dims: jF,
          Nq: ZK(jF, FF.baf2BatDims) ? FF.baf2BatCapacity : vK(...jF),
          guide: this.plans.guideOn(),
          busy: pF
        }, this.listeners.notify(), pF.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Hq(this.view.status)
        }), 250))
      }
    }
    const is = "buildAFactory2Game:";

    function ls() {
      var FF;
      const jF = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!jF) return null;
      const pF = jF.querySelector(".ExitButton");
      return function(FF, jF) {
        const pF = jF ? jF.left - 8 : FF.right;
        return {
          left: FF.left,
          top: FF.top,
          width: Math.max(0, pF - FF.left),
          height: FF.height
        }
      }(jF.getBoundingClientRect(), null !== (FF = null === pF || void 0 === pF ? void 0 : pF.getBoundingClientRect()) && void 0 !== FF ? FF : null)
    }
    const ss = (0, HF.memo)((function(FF) {
      let {
        store: jF
      } = FF;
      const {
        t: pF
      } = (0, Qo.C)(), [oF, vF] = (0, HF.useState)((() => jF.get())), [WF, tF] = (0, HF.useState)((() => performance.now()));
      (0, HF.useEffect)((() => (vF(jF.get()), jF.subscribe((() => {
        vF(jF.get()), tF(performance.now())
      })))), [jF]);
      const {
        alarm: KF,
        boomAt: zF
      } = oF, CF = null !== KF && null !== KF.secs, [qF, gF] = (0, HF.useState)(null);
      (0, HF.useEffect)((() => {
        if (!CF) return;
        gF(ls());
        const FF = setInterval((() => {
          tF(performance.now()), gF(ls())
        }), 250);
        return () => {
          clearInterval(FF)
        }
      }), [CF]);
      const [iF, lF] = (0, HF.useState)(null);
      (0, ri.g)(iF);
      const [sF, ZF] = (0, HF.useState)(!1);
      return (0, HF.useEffect)((() => {
        if (zF === -1 / 0) return;
        ZF(!0);
        const FF = setTimeout((() => {
          ZF(!1)
        }), 1300);
        return () => {
          clearTimeout(FF)
        }
      }), [zF]), (0, Dv.jsxs)(Dv.Fragment, {
        children: [null !== KF && (0, Dv.jsx)("div", {
          ref: lF,
          className: "Baf2RxSiren",
          role: "alert",
          children: pF(KF.hot ? `${is}rxAlarmSiren` : `${is}rxAlarmDamaged`, {
            amount: String(KF.damage)
          })
        }), null !== KF && null !== KF.secs && (0, Dv.jsx)("div", {
          className: qF ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== qF && void 0 !== qF ? qF : void 0,
          "aria-live": "assertive",
          children: pF(`${is}rxAlarmCountdown`, {
            amount: String((yF = KF.secs, JF = WF - KF.receivedAt, Math.max(1, Math.ceil(yF - JF / 1e3))))
          })
        }), sF && (0, Dv.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var yF, JF
    }));
    class Zs {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      uZ(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const pF = FF.baf2RxAlarmAt.join(",");
        let HF = this.snapshot.boomAt;
        if (FF.baf2RxAlarmBoom) this.byReactor.delete(pF), HF = jF;
        else if (FF.baf2RxAlarmDamage <= 0) this.byReactor.delete(pF);
        else {
          var oF;
          this.byReactor.set(pF, {
            damage: FF.baf2RxAlarmDamage,
            secs: null !== (oF = FF.baf2RxAlarmSecs) && void 0 !== oF ? oF : null,
            hot: !0 === FF.baf2RxAlarmHot,
            receivedAt: jF
          })
        }
        this.Hq(HF)
      }
      retain(FF) {
        let jF = !1;
        for (const pF of [...this.byReactor.keys()]) FF.has(pF) || (this.byReactor.delete(pF), jF = !0);
        jF && this.Hq(this.snapshot.boomAt)
      }
      has(FF) {
        return this.byReactor.has(FF)
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Hq(FF) {
        let jF = null;
        for (const pF of this.byReactor.values())(!jF || pF.damage > jF.damage) && (jF = pF);
        this.snapshot = {
          alarm: jF,
          boomAt: FF
        };
        for (const pF of this.listeners) pF()
      }
    }
    const ys = {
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

    function Rs(FF) {
      return [FF[0], FF[1], FF[2]]
    }

    function Ds(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }
    class hs {
      constructor(FF) {
        if (this.plans = FF, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var FF;
            return {
              active: this.glows.flatMap((FF => {
                let {
                  record: jF
                } = FF;
                return jF ? [jF] : []
              })),
              log: [...null !== (FF = this.devLog) && void 0 !== FF ? FF : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var FF;
        return null !== (FF = this.devLog) && void 0 !== FF ? FF : []
      }
      check(FF, jF, pF) {
        const HF = new Set(jF.map((FF => Ds(FF.box.ctrl))));
        for (const WF of function(FF, jF) {
            const pF = [],
              HF = new Map(FF);
            FF.clear();
            for (const oF of jF) {
              const jF = Cl(oF.box.ctrl),
                vF = oF.formed ? oF.level : 0;
              FF.set(jF, vF), vF > 0 && 0 === HF.get(jF) && pF.push(oF)
            }
            return pF
          }(this.levels, this.plans.all())) HF.has(Ds(WF.box.ctrl)) && this.show(FF, WF, "on", pF);
        const oF = this.plans.lastFormed();
        if (null === oF || oF.receivedAt <= this.flashedAt) return null;
        this.flashedAt = oF.receivedAt;
        const vF = function(FF, jF) {
          var pF;
          const HF = Cl(FF);
          return null !== (pF = jF.find((FF => Cl(FF.box.ctrl) === HF))) && void 0 !== pF ? pF : null
        }(oF.ctrl, jF);
        return vF && this.show(FF, vF, "formed", pF), vF
      }
      fade(FF, jF) {
        0 !== this.glows.length && (this.glows = this.glows.filter((pF => {
          let {
            mesh: HF,
            glow: oF,
            startMs: vF,
            record: WF
          } = pF;
          const tF = (jF - vF) / ys[oF].ms;
          return tF >= 1 ? (FF.disposeGameMesh(HF), WF && (WF.endMs = jF), !1) : (FF.setGameMesh(HF, {
            visibility: "formed" === oF ? 1 - tF : Math.sin(Math.PI * tF)
          }), !0)
        })))
      }
      dispose(FF) {
        for (const {
            mesh: pF
          }
          of this.glows) FF.disposeGameMesh(pF);
        this.glows = [], this.levels.clear();
        const jF = "undefined" !== typeof window ? window : null;
        (null === jF || void 0 === jF ? void 0 : jF.baf2Glows) === this.devAccessor && delete jF.baf2Glows
      }
      show(FF, jF, pF, HF) {
        const {
          lo: oF,
          hi: vF
        } = mK(jF.box);
        let WF = null;
        this.devLog && (WF = {
          glow: pF,
          ctrl: Rs(jF.box.ctrl),
          lo: Rs(oF),
          hi: Rs(vF),
          startMs: HF,
          endMs: null
        }, this.devLog.push(WF), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(FF, pF, IK(oF, vF, ys[pF].thick)),
          glow: pF,
          startMs: HF,
          record: WF
        })
      }
      build(FF, jF, pF) {
        const HF = Zl(FF, pF, {
          rgb: ys[jF].colour,
          alpha: 1
        });
        return FF.setGameMesh(HF, {
          visibility: 0
        }), HF
      }
    }
    const bs = 1 / .6,
      Os = {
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
        blendMode: Mt.g.Standard,
        soft: !0
      },
      Ys = {
        ...Os,
        size: [.25, .4],
        count: 2
      };

    function Xs(FF) {
      return {
        colours: [FF, FF],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Mt.g.Add,
        soft: !1
      }
    }
    const Qs = Xs([150, 225, 255]),
      ms = Xs([185, 145, 255]),
      Is = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Ms(FF) {
      const jF = fj[FF];
      return null === jF.fuelSlot || op(jF) ? Is.includes(FF) ? ms : Qs : Os
    }
    const Ts = {
        kind: "smokePuff"
      },
      Ls = [.2, .025, .2];

    function xs(FF, jF) {
      const [
        [pF, HF, oF],
        [vF, WF, tF]
      ] = FF.colours;
      return {
        texture: FF.soft ? Ts : "square_particle",
        Nq: jF,
        minLifeTime: FF.life[0] / bs,
        maxLifeTime: FF.life[1] / bs,
        minEmitPower: FF.power[0] * bs,
        maxEmitPower: FF.power[1] * bs,
        minSize: FF.size[0],
        maxSize: FF.size[1],
        emitRate: 0,
        gravity: [0, FF.lift * bs * bs, 0],
        dir1: [-FF.spread, 1, -FF.spread],
        dir2: [FF.spread, 1, FF.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [pF, HF, oF, FF.alpha],
          maxColor: [vF, WF, tF, FF.alpha]
        }, {
          timeFraction: 1,
          minColor: [pF, HF, oF, 0],
          maxColor: [vF, WF, tF, 0]
        }],
        blendMode: FF.blendMode
      }
    }
    class fs {
      constructor(FF) {
        this.fixed = FF, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(FF, jF, pF) {
        var HF;
        if (pF === this.lastFrame) return !1;
        this.lastFrame = pF;
        const oF = this.at;
        oF[0] = jF[0] + .5, oF[1] = jF[1] + 1.025, oF[2] = jF[2] + .5;
        const vF = null !== (HF = this.fixed) && void 0 !== HF ? HF : tF() ? Ys : Os;
        let WF = this.particles.get(vF);
        return WF || (WF = FF.createParticles(function(FF) {
          return xs(FF, Math.ceil(12 * FF.count * FF.life[1]) + FF.count)
        }(vF), {
          pos: oF,
          half: Ls
        }), this.particles.set(vF, WF)), WF.moveTo(oF), WF.emit(vF.count), !0
      }
      dispose() {
        for (const FF of this.particles.values()) FF.stop();
        this.particles.clear()
      }
    }
    class as {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(FF) {
        this.indexed = !0;
        for (const jF of mj) {
          const pF = Ms(jF);
          for (let HF = 1; HF <= 4; HF++) {
            const oF = FF.blockNameToBlockId(`${jF}|meta|rot${HF}|Running`, !0);
            if (null === oF) continue;
            let vF = this.pufferIndexByStyle.get(pF);
            void 0 === vF && (vF = this.pufferList.push(new fs(pF === Os ? null : pF)) - 1, this.pufferIndexByStyle.set(pF, vF)), this.pufferIndexById[oF] = vF + 1
          }
        }
      }
      onAfterRender(FF, jF) {
        this.indexed || this.index(FF);
        const pF = performance.now(),
          HF = 0 === this.lastMs ? 0 : Math.min(pF - this.lastMs, 250) / 1e3;
        this.lastMs = pF, this.frame++, FF.particlesEnabled() ? (this.scan(FF, jF), this.puff(FF, HF)) : this.sources = []
      }
      dispose() {
        for (const FF of this.pufferList) FF.dispose();
        this.sources = [], this.found = []
      }
      scan(FF, jF) {
        0 === this.scanRow && (this.origin = [Math.floor(jF[0]) - 12, Math.floor(jF[1]) - 6, Math.floor(jF[2]) - 12]);
        const pF = Math.min(this.scanRow + 16, 325),
          [HF, oF, vF] = this.origin,
          WF = this.hits;
        WF.length = 0;
        for (let tF = this.scanRow; tF < pF; tF++) {
          const jF = HF + tF % 25,
            pF = oF + Math.floor(tF / 25);
          FF.scanBlocks(jF, pF, vF, jF + 1, pF + 1, vF + 25, this.pufferIndexById, WF)
        }
        for (let tF = 0; tF < WF.length; tF += 4) {
          const FF = WF[tF + 3];
          this.found.push({
            pos: [WF[tF], WF[tF + 1], WF[tF + 2]],
            Qt: FF,
            puffer: this.pufferList[this.pufferIndexById[FF] - 1]
          })
        }
        this.scanRow = pF, 325 === pF && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(FF, jF) {
        const pF = this.sources.length;
        if (0 !== pF) {
          this.budget = Math.min(this.budget + Math.min(pF / 1.2, 12) * jF, 2);
          for (let jF = 0; jF < pF && this.budget >= 1; jF++) {
            const jF = this.sources[this.cursor % pF];
            this.cursor = (this.cursor + 1) % pF, FF.getBlockId(jF.pos[0], jF.pos[1], jF.pos[2]) === jF.Qt && (jF.puffer.puff(FF, jF.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Vs = {
        ...Xs([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Es = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function ds(FF) {
      return 0 === FF.spots.length ? 0 : Math.min(1 * FF.level, 4)
    }

    function ns(FF) {
      return 0 === FF.glass.length ? 0 : Math.min(.75 * FF.level, 3)
    }

    function Bs(FF) {
      return `${FF.ctrl.join(",")}:${FF.rot}:${FF.cu},${FF.cv}:${FF.w},${FF.h},${FF.d}`
    }

    function As(FF, jF) {
      const pF = jF.w - 2,
        HF = jF.h - 2,
        oF = jF.d - 2,
        vF = [];
      for (let WF = 0; WF < pF * HF * oF; WF++) {
        const tF = WF % pF,
          KF = Math.floor(WF / pF) % oF,
          zF = Math.floor(WF / (pF * oF));
        if (tF > 0 && tF < pF - 1 && KF > 0 && KF < oF - 1 && zF > 0 && zF < HF - 1) continue;
        const CF = Np(jF, HH(jF, WF)),
          qF = fl(FF, CF);
        if (null !== qF && "Fuel Rod" === Tp(qF))
          for (const jF of Es) {
            const pF = [CF[0] + jF[0], CF[1] + jF[1], CF[2] + jF[2]];
            es(FF, pF) && vF.push(Gs(pF, jF))
          }
      }
      return vF
    }

    function Us(FF, jF) {
      const {
        lo: pF,
        hi: HF
      } = mK(jF), oF = [];
      for (let vF = pF[0]; vF < HF[0]; vF++)
        for (let jF = pF[1]; jF < HF[1]; jF++) {
          const WF = vF === pF[0] || vF === HF[0] - 1 || jF === pF[1] || jF === HF[1] - 1 ? 1 : Math.max(1, HF[2] - 1 - pF[2]);
          for (let tF = pF[2]; tF < HF[2]; tF += WF) {
            const WF = [vF, jF, tF];
            if (!es(FF, WF)) continue;
            const KF = vF === pF[0] ? Es[1] : vF === HF[0] - 1 ? Es[0] : tF === pF[2] ? Es[5] : tF === HF[2] - 1 ? Es[4] : jF === pF[1] ? Es[3] : Es[2];
            oF.push(Gs(WF, KF))
          }
        }
      return oF
    }

    function es(FF, jF) {
      const pF = fl(FF, jF);
      return null !== pF && "Reactor Glass" === Tp(pF)
    }

    function Gs(FF, jF) {
      return [
        [FF[0] + .5 + .55 * jF[0], FF[1] + .5 + .55 * jF[1], FF[2] + .5 + .55 * jF[2]],
        [0 === jF[0] ? .4 : .02, 0 === jF[1] ? .4 : .02, 0 === jF[2] ? .4 : .02]
      ]
    }
    class Ss {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(FF, jF, pF, HF) {
        const oF = [],
          vF = new Set;
        for (const zF of jF) {
          var WF, tF, KF;
          const {
            box: jF
          } = zF;
          if ("reactor" !== zF.kind || zF.level <= 0 || (jF.ctrl[0] - pF[0]) ** 2 + (jF.ctrl[1] - pF[1]) ** 2 + (jF.ctrl[2] - pF[2]) ** 2 > 576) continue;
          const CF = Bs(jF);
          vF.add(CF);
          let qF = this.spots.get(CF);
          if ((!qF || HF - qF.at > 3e3) && (qF = {
              at: HF,
              spots: As(FF, jF),
              glass: Us(FF, jF)
            }, this.spots.set(CF, qF)), 0 === qF.spots.length && 0 === qF.glass.length) continue;
          const gF = this.sparking.find((FF => FF.key === CF));
          oF.push({
            key: CF,
            level: zF.level,
            spots: qF.spots,
            glass: qF.glass,
            budget: null !== (WF = null === gF || void 0 === gF ? void 0 : gF.budget) && void 0 !== WF ? WF : 0,
            cursor: null !== (tF = null === gF || void 0 === gF ? void 0 : gF.cursor) && void 0 !== tF ? tF : 0,
            glassBudget: null !== (KF = null === gF || void 0 === gF ? void 0 : gF.glassBudget) && void 0 !== KF ? KF : 0
          })
        }
        for (const zF of this.spots.keys()) vF.has(zF) || this.spots.delete(zF);
        this.sparking = oF
      }
      emit(FF, jF, pF) {
        var HF;
        if (0 === this.sparking.length || !FF.particlesEnabled() || pF === this.lastFrame) return;
        this.lastFrame = pF;
        let oF = 0,
          vF = 0;
        for (const lF of this.sparking) oF += ds(lF), vF += ns(lF);
        const WF = oF > 8 ? 8 / oF : 1,
          tF = vF > 6 ? 6 / vF : 1;
        let KF, zF = null,
          CF = null;
        for (const lF of this.sparking) lF.budget = Math.min(lF.budget + ds(lF) * WF * jF, 2), lF.budget >= 1 && (!zF || lF.budget > zF.budget) && (zF = lF), lF.glassBudget = Math.min(lF.glassBudget + ns(lF) * tF * jF, 2), lF.glassBudget >= 1 && (!CF || lF.glassBudget > CF.glassBudget) && (CF = lF);
        if (zF) zF.budget--, KF = zF.spots[zF.cursor++ % zF.spots.length];
        else {
          if (!CF) return;
          CF.glassBudget--, KF = CF.glass[Math.floor(Math.random() * CF.glass.length)]
        }
        const [qF, gF] = KF, iF = null !== (HF = this.emitter) && void 0 !== HF ? HF : this.create(FF, qF, gF);
        iF.moveTo(qF, gF), iF.emit(Vs.count)
      }
      dispose() {
        var FF;
        null === (FF = this.emitter) || void 0 === FF || FF.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(FF, jF, pF) {
        const HF = Math.ceil(14 * Vs.count * Vs.life[1]) + Vs.count;
        return this.emitter = FF.createParticles(xs(Vs, HF), {
          pos: jF,
          half: pF
        }), this.emitter
      }
    }
    const ws = [2, 3.2],
      cs = 1 / 3,
      us = 1 / .6,
      rs = {
        texture: Ts,
        Nq: Math.ceil(18 * ws[1]) + 4,
        minLifeTime: ws[0] / us,
        maxLifeTime: ws[1] / us,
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
        blendMode: Mt.g.Standard
      };
    class ks {
      constructor(FF) {
        this.plans = FF, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Ss, this.frame = 0, this.outline = new hs(FF)
      }
      onAfterRender(FF, jF, pF) {
        const HF = performance.now(),
          oF = 0 === this.lastMs ? 0 : Math.min(HF - this.lastMs, 250) / 1e3;
        if (this.lastMs = HF, this.outline.fade(FF, HF), this.puff(FF, oF, pF), this.sparks.emit(FF, oF, this.frame++), HF - this.lastCheckMs < 150) return;
        this.lastCheckMs = HF;
        const vF = this.plans.all().filter((FF => FF.formed && Ps(FF.box.ctrl, pF) <= 4096));
        this.plumes = vF.filter((FF => "reactor" === FF.kind && FF.level > 0)).map((FF => ({
          box: FF.box,
          level: FF.level
        }))), this.updateHums(FF, jF, vF, pF), this.sparks.update(FF, vF, pF, HF), this.chimeFormed(FF, jF, vF, HF)
      }
      dispose(FF) {
        var jF;
        this.outline.dispose(FF), null === (jF = this.steam) || void 0 === jF || jF.dispose(), this.steam = null, this.sparks.dispose();
        for (const pF of this.hums.values()) pF.stop();
        this.hums.clear()
      }
      chimeFormed(FF, jF, pF, HF) {
        const oF = this.outline.check(FF, pF, HF);
        oF && FF.playSound(jF, "exp_levelup", .6, 1, {
          Qv: [oF.box.ctrl[0] + .5, oF.box.ctrl[1], oF.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(FF, jF, pF) {
        const HF = this.plumes;
        if (0 === HF.length || !FF.particlesEnabled()) return void(this.plumeBudget = 0);
        const oF = HF.reduce(((FF, jF) => FF + 3 * jF.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + oF * jF, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let vF = this.plumeCursor % (oF / 3);
        this.plumeCursor++;
        let WF = HF[0];
        for (const qF of HF) {
          if (vF < qF.level) {
            WF = qF;
            break
          }
          vF -= qF.level
        }
        const {
          lo: tF,
          hi: KF
        } = mK(WF.box);
        if (function(FF, jF, pF) {
            const HF = Math.max(FF[0] - pF[0], 0, pF[0] - jF[0]),
              oF = Math.max(FF[2] - pF[2], 0, pF[2] - jF[2]);
            return Math.hypot(HF, pF[1] - jF[1], oF)
          }(tF, KF, pF) < 6 && Math.random() > cs) return;
        const zF = [(tF[0] + KF[0]) / 2, KF[1] + .05, (tF[2] + KF[2]) / 2],
          CF = [(KF[0] - tF[0]) / 2 - .5, .05, (KF[2] - tF[2]) / 2 - .5];
        this.steam ??= FF.createParticles(rs, {
          pos: zF,
          half: CF
        }), this.steam.moveTo(zF, CF), this.steam.emit(1)
      }
      updateHums(FF, jF, pF, HF) {
        const oF = new Map;
        for (const WF of pF) "reactor" === WF.kind && WF.level > 0 && Ps(WF.box.ctrl, HF) <= 576 && oF.set(`${vF=WF.box.ctrl,`${vF[0]},${vF[1]},${vF[2]}`}:${WF.level}`, WF);
        var vF;
        for (const [WF, tF] of this.hums) oF.has(WF) || (tF.stop(), this.hums.delete(WF));
        for (const [WF, tF] of oF) {
          if (this.hums.has(WF)) continue;
          const {
            lo: pF,
            hi: HF
          } = mK(tF.box), oF = [(pF[0] + HF[0]) / 2, pF[1], (pF[2] + HF[2]) / 2], vF = FF.playSound(jF, "rocketEngineLoop", .08 + .06 * tF.level, .55, {
            Qv: oF,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          vF && this.hums.set(WF, vF)
        }
      }
    }

    function Ps(FF, jF) {
      return (FF[0] - jF[0]) ** 2 + (FF[1] - jF[1]) ** 2 + (FF[2] - jF[2]) ** 2
    }
    class Ns {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      uZ(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const HF = [FF.baf2BombAt[0], FF.baf2BombAt[1], FF.baf2BombAt[2]],
          oF = FF.baf2BombR;
        if (FF.baf2BombBoom) {
          const FF = Math.hypot(jF[0] - HF[0], jF[1] - HF[1], jF[2] - HF[2]);
          this.Hq({
            fuse: null,
            blast: {
              at: HF,
              r: oF,
              receivedAt: pF,
              distance: FF,
              flash: FF <= 3 * oF
            }
          })
        } else this.Hq({
          ...this.snapshot,
          fuse: FF.baf2BombMs > 0 ? {
            at: HF,
            r: oF,
            endsAt: pF + FF.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Hq(FF) {
        this.snapshot = FF;
        for (const jF of this.listeners) jF()
      }
    }
    const FZ = (0, HF.memo)((function(FF) {
      var jF;
      let {
        store: pF
      } = FF;
      const {
        t: oF
      } = (0, Qo.C)(), [vF, WF] = (0, HF.useState)((() => pF.get())), [tF, KF] = (0, HF.useState)((() => performance.now()));
      (0, HF.useEffect)((() => (WF(pF.get()), pF.subscribe((() => {
        WF(pF.get()), KF(performance.now())
      })))), [pF]);
      const {
        fuse: zF,
        blast: CF
      } = vF;
      (0, HF.useEffect)((() => {
        if (!zF) return;
        const FF = setInterval((() => {
          KF(performance.now())
        }), 250);
        return () => {
          clearInterval(FF)
        }
      }), [zF]);
      const [qF, gF] = (0, HF.useState)(null);
      (0, ri.g)(qF);
      const [iF, lF] = (0, HF.useState)(!1);
      (0, HF.useEffect)((() => {
        if (null === CF || void 0 === CF || !CF.flash) return;
        lF(!0);
        const FF = setTimeout((() => {
          lF(!1)
        }), 2500);
        return () => {
          clearTimeout(FF)
        }
      }), [CF]);
      const sF = zF ? function(FF, jF) {
        return FF.endsAt <= jF ? 0 : Math.ceil((FF.endsAt - jF) / 1e3)
      }(zF, tF) : 0;
      return (0, Dv.jsxs)(Dv.Fragment, {
        children: [sF > 0 && (0, Dv.jsx)("div", {
          ref: gF,
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: oF("buildAFactory2Game:bombCountdown", {
            amount: String(sF),
            radius: String(null !== (jF = null === zF || void 0 === zF ? void 0 : zF.r) && void 0 !== jF ? jF : 0)
          })
        }), iF && (0, Dv.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function jZ(FF) {
      const jF = Math.min(4, Math.max(1, FF / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * FF / 4)),
        capSpread: Math.min(5 * FF / 8, 24 * jF),
        capThick: 6 * jF,
        stemHalfWidth: 3 * jF,
        puffScale: jF
      }
    }
    class pZ {
      constructor() {
        this.dz = !1
      }
      hold(FF) {
        FF.getCameraFar() < 1e3 && (FF.setCameraFar(1e3), this.dz = !0)
      }
      release(FF) {
        this.dz && (this.dz = !1, FF.setCameraFar(null))
      }
    }
    const HZ = 1 / .6,
      oZ = [.2, .1, .2],
      vZ = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      WZ = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Mt.g.Standard,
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
      tZ = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Mt.g.Standard,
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
      KZ = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Mt.g.Standard,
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
      zZ = {
        texture: Ts,
        Nq: Math.ceil(120) + 4,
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
        blendMode: Mt.g.Add
      };
    class CZ {
      constructor(FF) {
        this.store = FF, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new pZ, this.timers = []
      }
      onAfterRender(FF, jF) {
        const pF = performance.now(),
          HF = 0 === this.lastMs ? 0 : Math.min(pF - this.lastMs, 250) / 1e3;
        this.lastMs = pF;
        const {
          fuse: oF,
          blast: vF
        } = this.store.get();
        null !== vF && vF !== this.shownBlast && (this.shownBlast = vF, this.startBlast(FF, jF, vF, pF));
        const WF = FF.particlesEnabled();
        null !== oF && oF.endsAt > pF && WF ? this.emitBeacon(FF, oF, HF, pF) : this.beaconBudget = 0, null !== this.cloud && (pF - this.cloud.startMs > 33e3 ? this.disposeCloud(FF) : (this.far.hold(FF), WF && this.emitCloud(FF, HF, pF)))
      }
      dispose(FF) {
        var jF;
        null === (jF = this.beacon) || void 0 === jF || jF.dispose(), this.beacon = null, this.disposeCloud(FF);
        for (const pF of this.timers) clearTimeout(pF);
        this.timers.length = 0
      }
      emitBeacon(FF, jF, pF, HF) {
        const oF = jF.endsAt - HF < 5e3 ? 350 : 1e3,
          vF = .5 + .5 * Math.sin(2 * Math.PI * HF / oF);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * vF * pF, 4), this.beaconBudget < 1) return;
        const WF = Math.floor(this.beaconBudget);
        this.beaconBudget -= WF;
        const [tF, KF, zF] = jF.at, CF = [tF + .5, KF + 1.1, zF + .5];
        this.beacon ??= FF.createParticles(zZ, {
          pos: CF,
          half: oZ
        }), this.beacon.moveTo(CF), this.beacon.emit(WF)
      }
      startBlast(FF, jF, pF, HF) {
        var oF;
        null === (oF = this.beacon) || void 0 === oF || oF.dispose(), this.beacon = null, this.disposeCloud(FF);
        const vF = (0, mt.isMobile)() ? .5 : 1;
        this.streams = [WZ, tZ, KZ].map((FF => {
          const jF = Math.round(FF.count * vF);
          return {
            spec: FF,
            particles: null,
            rate: jF / ((FF.toMs - FF.fromMs) / 1e3),
            budget: 0,
            left: jF
          }
        })), this.cloud = {
          blast: pF,
          startMs: HF
        };
        const WF = Math.max(.25, 1 - pF.distance / (6 * pF.r)),
          tF = pF.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [pF, HF, oF] of vZ) gZ(FF, jF, pF, WF * HF, oF)
        }), tF))
      }
      emitCloud(FF, jF, pF) {
        const {
          blast: HF,
          startMs: oF
        } = this.cloud, vF = pF - oF, [WF, tF, KF] = HF.at, zF = jZ(HF.r);
        for (const CF of this.streams) {
          const {
            spec: pF
          } = CF;
          if (CF.left <= 0 || vF < pF.fromMs) continue;
          CF.budget += CF.rate * jF;
          const oF = Math.min(Math.floor(CF.budget), CF.left);
          if (oF < 1) continue;
          CF.budget -= oF, CF.left -= oF;
          const qF = CF.particles ??= this.createStream(FF, pF, HF);
          if (pF === WZ) {
            const FF = zF.stemHalfWidth;
            qF.moveTo([WF, tF + 1, KF], [FF, 1, FF])
          } else if (pF === tZ) {
            const FF = zF.capSpread * Math.min(1, (vF - pF.fromMs) / 3e3),
              jF = Math.sqrt(Math.random()),
              HF = 2 * Math.random() * Math.PI,
              oF = Math.cos(HF) * jF,
              CF = Math.sin(HF) * jF,
              gF = WF + oF * FF,
              iF = KF + CF * FF,
              lF = zF.capThick,
              sF = tF + zF.capHeight + lF * (1 - jF * jF) * 2;
            qF.setDirections([.7 * oF, .05, .7 * CF], [oF, .2, CF]), qF.moveTo([gF, sF, iF], [lF, lF, lF])
          } else {
            this.ringAngle += 2.39996;
            const FF = Math.cos(this.ringAngle),
              jF = Math.sin(this.ringAngle);
            qF.setDirections([FF, .05, jF], [FF, .1, jF]), qF.moveTo([WF + 2 * FF, tF + .5, KF + 2 * jF], [0, .5, 0])
          }
          qF.emit(oF)
        }
      }
      createStream(FF, jF, pF) {
        const {
          r: HF
        } = pF, oF = Math.max(jF.life[0], HF / 25), vF = jF === KZ ? [.9 * oF, oF] : jF.life, WF = jZ(HF), tF = jF === KZ ? 1 : WF.puffScale, KF = {
          texture: Ts,
          Nq: jF.count + 4,
          minLifeTime: vF[0] / HZ,
          maxLifeTime: vF[1] / HZ,
          minSize: jF.size[0] * tF,
          maxSize: jF.size[1] * tF,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, jF.gravity * HZ * HZ, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: jF.from[0],
            maxColor: jF.from[1]
          }, {
            timeFraction: .6,
            minColor: qZ(jF.from[0], jF.to[0]),
            maxColor: qZ(jF.from[1], jF.to[1])
          }, {
            timeFraction: 1,
            minColor: jF.to[0],
            maxColor: jF.to[1]
          }],
          blendMode: jF.blend
        };
        if (jF === WZ) {
          const FF = WF.capHeight / ((vF[0] + vF[1]) / 2);
          KF.minEmitPower = .9 * FF * HZ, KF.maxEmitPower = 1.05 * FF * HZ, KF.dir1 = [-.1, 1, -.1], KF.dir2 = [.1, 1, .1]
        } else jF === tZ ? (KF.minEmitPower = 1.2, KF.maxEmitPower = 2, KF.dir1 = [-1, .05, -1], KF.dir2 = [1, .2, 1]) : (KF.minEmitPower = 39.583333333333336, KF.maxEmitPower = 41.66666666666667, KF.dir1 = [1, 0, 0], KF.dir2 = [1, 0, 0]);
        return FF.createParticles(KF, {
          pos: pF.at
        })
      }
      disposeCloud(FF) {
        for (const pF of this.streams) {
          var jF;
          null === (jF = pF.particles) || void 0 === jF || jF.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(FF)
      }
    }

    function qZ(FF, jF) {
      return [(FF[0] + jF[0]) / 2, (FF[1] + jF[1]) / 2, (FF[2] + jF[2]) / 2, .75 * FF[3]]
    }

    function gZ(FF, jF, pF, HF, oF) {
      try {
        FF.playSound(jF, pF, HF, oF)
      } catch (vF) {
        console.error(vF)
      }
    }
    const iZ = {
        Nq: 720,
        perS: 100
      },
      lZ = {
        Nq: 320,
        perS: 44
      };
    class sZ {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(FF, jF) {
        this.zone = {
          centre: [...FF.centre],
          r: FF.r,
          band: FF.band ? [FF.band[0], FF.band[1]] : void 0
        }, this.endsAt = jF
      }
      stop() {
        this.zone = null
      }
      uZ(FF, jF) {
        const {
          baf2FalloutMs: pF,
          baf2FalloutAt: HF,
          baf2FalloutR: oF,
          baf2FalloutY: vF
        } = FF;
        pF > 0 && HF && void 0 !== oF ? this.start({
          centre: HF,
          r: oF,
          band: vF
        }, jF + pF) : this.stop()
      }
      perS(FF, jF, pF) {
        const HF = this.zone;
        if (!HF) return 0;
        const oF = this.endsAt - FF;
        return oF <= 0 ? (this.zone = null, 0) : HF.band && (jF[1] < HF.band[0] || jF[1] > HF.band[1]) || Math.hypot(jF[0] - HF.centre[0], jF[2] - HF.centre[2]) > HF.r ? 0 : pF.perS * Math.min(1, oF / 5e3)
      }
    }
    const ZZ = [5, 7],
      yZ = [24, 8, 24],
      JZ = .5,
      RZ = 1 / .6,
      DZ = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class hZ {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mt.isMobile)();
        this.state = new sZ, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(FF) {
          return FF ? lZ : iZ
        }(FF)
      }
      startFallout(FF, jF) {
        this.state.start(FF, jF)
      }
      stopFallout() {
        this.state.stop()
      }
      uZ(FF) {
        this.state.uZ(FF, performance.now())
      }
      onAfterRender(FF, jF) {
        var pF;
        const HF = performance.now(),
          oF = 0 === this.lastMs ? 0 : Math.min(HF - this.lastMs, 250) / 1e3;
        this.lastMs = HF;
        const vF = this.state.perS(HF, jF, this.tier);
        if (vF <= 0 || !FF.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + vF * oF, vF / 4);
        const WF = Math.floor(this.budget);
        if (WF < 1) return;
        this.budget -= WF;
        const tF = this.at;
        tF[0] = jF[0], tF[1] = jF[1] + 12, tF[2] = jF[2];
        const KF = null !== (pF = this.systems) && void 0 !== pF ? pF : this.create(FF, tF),
          zF = this.amounts;
        zF[0] = 0, zF[1] = 0;
        for (let CF = 0; CF < WF; CF++) zF[Math.random() < .3 ? 1 : 0]++;
        for (let CF = 0; CF < KF.length; CF++) zF[CF] > 0 && (KF[CF].moveTo(tF, yZ), KF[CF].emit(zF[CF]))
      }
      dispose() {
        for (const jF of null !== (FF = this.systems) && void 0 !== FF ? FF : []) {
          var FF;
          jF.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(FF, jF) {
        return this.systems = DZ.map((pF => {
          let {
            rgba: [HF, oF, vF, WF],
            share: tF
          } = pF;
          const KF = {
            texture: "square_particle",
            Nq: Math.ceil(this.tier.Nq * tF),
            minLifeTime: ZZ[0] / RZ,
            maxLifeTime: ZZ[1] / RZ,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [JZ, -1, JZ],
            colorGradients: [{
              timeFraction: 0,
              minColor: [HF, oF, vF, 0]
            }, {
              timeFraction: .15,
              minColor: [HF, oF, vF, WF]
            }, {
              timeFraction: .8,
              minColor: [HF, oF, vF, WF]
            }, {
              timeFraction: 1,
              minColor: [HF, oF, vF, 0]
            }],
            blendMode: Mt.g.Standard
          };
          return FF.createParticles(KF, {
            pos: jF,
            half: yZ
          })
        })), this.systems
      }
    }
    const bZ = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function OZ(FF) {
      const jF = /\|rot(\d)/.exec(FF);
      return bZ[jF ? Number(jF[1]) : 1]
    }
    var YZ = pF(646),
      XZ = pF(40787);
    const QZ = new Set(YZ.m);

    function mZ(FF) {
      if (-2 !== FF.count) return null;
      const jF = eF(FF.item);
      return null !== jF && QZ.has(jF) ? jF : null
    }

    function IZ(FF) {
      const {
        width: jF,
        height: pF
      } = (0, XZ.b)(FF).hitBoxDimensions;
      return .55 / Math.max(jF, pF)
    }

    function MZ(FF, jF, pF) {
      if (!pF) return !1;
      const HF = FF[0] + .5 - jF[0],
        oF = FF[1] + .5 - jF[1],
        vF = FF[2] + .5 - jF[2];
      return HF * HF + oF * oF + vF * vF <= 576
    }

    function TZ(FF, jF) {
      return Math.atan2(FF[0], FF[2]) + Math.PI + jF
    }

    function LZ(FF, jF) {
      const pF = 2 * Math.PI;
      return (FF + pF * jF / 1e4) % pF
    }
    class xZ {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = FF, this.now = jF, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = FF.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(FF, jF) {
        if (0 === this.farms.size) return;
        const pF = this.now(),
          HF = Number.isNaN(this.frameMs) ? 0 : Math.min(pF - this.frameMs, 100);
        this.frameMs = pF, pF - this.checkedMs >= 1e3 && (this.checkedMs = pF, this.check(FF, jF));
        for (const oF of this.farms.values()) oF.shown && oF.running && null !== oF.model && HF > 0 && (oF.spin = LZ(oF.spin, HF), oF.model.setPose(oF.feet, TZ(oF.front, oF.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const FF of this.farms.values()) this.drop(FF);
        this.farms.clear()
      }
      sync() {
        const FF = new Set;
        for (const jF of this.labels.list()) {
          const pF = mZ(jF);
          if (null === pF) continue;
          FF.add(jF.key);
          const HF = this.farms.get(jF.key);
          if ((null === HF || void 0 === HF ? void 0 : HF.mob) === pF) continue;
          HF && this.drop(HF);
          const [oF, vF, WF] = jF.pos;
          this.farms.set(jF.key, {
            pos: jF.pos,
            feet: [oF + .5, vF + 1, WF + .5],
            mob: pF,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [jF, pF] of this.farms) FF.has(jF) || (this.drop(pF), this.farms.delete(jF));
        this.checkedMs = -1 / 0
      }
      check(FF, jF) {
        for (const pF of this.farms.values()) {
          const [HF, oF, vF] = pF.pos, WF = fl(FF, pF.pos);
          null !== WF && Tp(WF) === aF && MZ(pF.pos, jF, "Air" === fl(FF, [HF, oF + 1, vF])) ? (pF.running = WF.endsWith("|Running"), pF.front = OZ(WF), null === pF.model && (pF.model = FF.createMobModel(pF.mob, IZ(pF.mob)), null === pF.model) || (pF.model.setPose(pF.feet, TZ(pF.front, pF.spin)), pF.shown || (pF.model.setVisible(!0), pF.shown = !0))) : (pF.shown && null !== pF.model && pF.model.setVisible(!1), pF.shown = !1)
        }
      }
      drop(FF) {
        var jF;
        null === (jF = FF.model) || void 0 === jF || jF.dispose(), FF.model = null, FF.shown = !1
      }
    }
    class fZ {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(FF) {
        var jF;
        this.island = FF.baf2ColIsland, this.islandSite = (jF = FF.baf2ColSite) && 8 === jF.length ? {
          spawnXZ: [jF[0], jF[1]],
          coreXZ: [jF[2], jF[3]],
          minXZ: [jF[4], jF[5]],
          maxXZ: [jF[6], jF[7]]
        } : null, this.views = FF.baf2ColList.map((FF => ({
          entry: vo(FF)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(FF) {
        this.status = FF, this.emit()
      }
      onOpen(FF) {
        this.openHeld = FF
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
        return this.views.map((FF => FF.entry))
      }
      entryAtRoot(FF) {
        var jF;
        return null === (jF = this.views.find((jF => {
          let {
            entry: pF
          } = jF;
          return pF.focus[0] === FF[0] && pF.focus[1] === FF[1] + 1 && pF.focus[2] === FF[2]
        }))) || void 0 === jF ? void 0 : jF.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(FF, jF) {
        return aK(this.entries(), FF, jF)
      }
      lookSource() {
        return {
          handles: FF => iH(FF) >= 0 || lH(FF),
          line: (FF, jF) => this.lookLine(FF, jF),
          version: () => this.beamsVersion
        }
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const FF of this.listeners) FF()
      }
    }
    const aZ = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((FF => FF / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((FF => [FF, FF + 1, FF + 2, FF, FF + 2, FF + 3]))
    };

    function VZ(FF, jF, pF, HF, oF, vF, WF) {
      let tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const KF = Math.cos(tF),
        zF = Math.sin(tF),
        CF = FF.positions.length / 3,
        {
          positions: qF,
          indices: gF
        } = aZ;
      for (let iF = 0; iF < qF.length; iF += 3) {
        const tF = qF[iF] * oF,
          CF = qF[iF + 2] * WF;
        FF.positions.push(jF + tF * KF + CF * zF, pF + qF[iF + 1] * vF, HF - tF * zF + CF * KF)
      }
      for (const iF of gF) FF.indices.push(CF + iF)
    }

    function EZ(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return jF < 1 ? {
        rgb: FF,
        alpha: jF
      } : {
        rgb: FF,
        alpha: 1,
        opaque: !0
      }
    }
    class dZ {
      constructor(FF, jF) {
        this.style = FF, this.perSource = jF, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(FF) {
        this.sources = FF, 0 === FF.length && (this.budget = 0)
      }
      Mq(FF, jF, pF) {
        const HF = this.sources.length;
        if (0 !== HF) {
          var oF, vF;
          this.budget = Math.min(this.budget + (oF = HF, vF = this.perSource, Math.min(oF * vF, rK) * jF), 2);
          for (let jF = 0; jF < HF && this.budget >= 1; jF++) {
            const jF = this.sources[this.cursor % HF];
            this.cursor = (this.cursor + 1) % HF;
            if (!(Math.max(Math.abs(jF.x - pF[0]), Math.abs(jF.y - pF[1]), Math.abs(jF.z - pF[2])) > 32)) return this.puff(FF, jF), void this.budget--
          }
        }
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.dispose(), this.particles = null, this.sources = []
      }
      puff(FF, jF) {
        let {
          x: pF,
          y: HF,
          z: oF,
          h: vF,
          faces: WF
        } = jF;
        const tF = function(FF, jF, pF, HF, oF) {
            const [vF, WF, tF] = oF[Math.floor(Math.random() * oF.length)], KF = .04, zF = (FF, jF, pF) => FF > 0 ? jF + pF + KF : FF < 0 ? jF - KF : jF + .1, CF = (FF, jF, pF) => FF > 0 ? jF + pF + KF : FF < 0 ? jF - KF : jF + pF - .1, qF = [zF(vF, FF, 1), zF(WF, jF, HF), zF(tF, pF, 1)], gF = [CF(vF, FF, 1), CF(WF, jF, HF), CF(tF, pF, 1)];
            return {
              pos: [(qF[0] + gF[0]) / 2, (qF[1] + gF[1]) / 2, (qF[2] + gF[2]) / 2],
              half: [(gF[0] - qF[0]) / 2, (gF[1] - qF[1]) / 2, (gF[2] - qF[2]) / 2],
              out: [vF, WF, tF]
            }
          }(pF, HF, oF, vF, WF),
          {
            style: KF
          } = this,
          zF = this.particles ??= FF.createParticles(xs(KF, Math.ceil(KF.count * rK * KF.life[1]) + 4), tF);
        zF.moveTo(tF.pos, tF.half);
        const [CF, qF, gF] = tF.out, iF = KF.spread;
        zF.setDirections([CF - iF, .6 + qF, gF - iF], [CF + iF, 1 + qF, gF + iF]), zF.emit(KF.count)
      }
    }
    const nZ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class BZ {
      constructor() {
        this.green = new dZ(PK.green, cK), this.pink = new dZ(PK.pink, uK), this.colliders = [], this.lastMs = 0
      }
      setSources(FF) {
        this.colliders = FF;
        const jF = [],
          pF = [];
        for (const HF of FF) {
          const [FF, oF, vF] = HF.focus;
          jF.push({
            x: FF,
            y: oF - 1,
            z: vF,
            h: 2,
            faces: nZ
          });
          for (let jF = 0; jF < 4; jF++) {
            if (!HF.live[jF]) continue;
            const [FF, oF, vF] = yH(HF.focus, jF, tH.LASER_D), [WF, , tF] = ZH[jF], KF = nZ.filter((FF => FF[0] !== WF || FF[2] !== tF || 0 !== FF[1]));
            pF.push({
              x: FF,
              y: oF,
              z: vF,
              h: 1,
              faces: KF
            })
          }
        }
        this.green.setSources(jF), this.pink.setSources(pF)
      }
      onAfterRender(FF) {
        const jF = performance.now(),
          pF = 0 === this.lastMs ? 0 : Math.min(jF - this.lastMs, 250) / 1e3;
        if (this.lastMs = jF, 0 === this.colliders.length || !FF.particlesEnabled()) return;
        const HF = FF.getCameraPosition();
        this.green.Mq(FF, pF, HF), this.pink.Mq(FF, pF, HF)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const AZ = 1.04,
      UZ = EZ([1, 120 / 255, 220 / 255]),
      eZ = EZ([1, .25, .25], .35);
    class GZ {
      constructor(FF) {
        this.store = FF, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new BZ
      }
      onAfterRender(FF) {
        this.store.version() !== this.builtVersion && this.rebuild(FF);
        const jF = performance.now();
        for (const pF of this.beams) {
          const HF = 1 + .35 * Math.sin(jF / 700 * Math.PI * 2 + pF.phase);
          FF.setGameMesh(pF.mesh, {
            scale: [pF.alongX ? 1 : HF, HF, pF.alongX ? HF : 1]
          })
        }
        this.glow.onAfterRender(FF)
      }
      dispose(FF) {
        this.clear(FF), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(FF) {
        this.clear(FF), this.builtVersion = this.store.version();
        const jF = [];
        for (const {
            entry: pF
          }
          of this.store.colliders()) pF.on && pF.live.some(Boolean) && (this.addBeams(FF, pF), jF.push(pF)), pF.blockers.length > 0 && this.addMarkers(FF, pF);
        this.glow.setSources(jF)
      }
      addBeams(FF, jF) {
        const [pF, HF, oF] = jF.focus, vF = wK - .25, WF = (.25 + wK) / 2;
        for (let tF = 0; tF < 4; tF++) {
          if (!jF.live[tF]) continue;
          const [KF, , zF] = ZH[tF], CF = 0 !== KF, qF = {
            positions: [],
            indices: []
          };
          VZ(qF, 0, 0, 0, CF ? vF : .2, .2, CF ? .2 : vF);
          const gF = [pF + .5 + KF * WF, HF + .5, oF + .5 + zF * WF],
            iF = FF.createGameMesh(qF, UZ, gF);
          this.meshes.push(iF), this.beams.push({
            mesh: iF,
            alongX: CF,
            phase: tF * Math.PI / 2
          })
        }
      }
      addMarkers(FF, jF) {
        const pF = jF.blockers[0],
          HF = {
            positions: [],
            indices: []
          };
        for (const [oF, vF, WF] of jF.blockers) VZ(HF, oF - pF[0] + .5, vF - pF[1] + .5, WF - pF[2] + .5, AZ, AZ, AZ);
        this.meshes.push(FF.createGameMesh(HF, eZ, pF))
      }
      clear(FF) {
        for (const jF of this.meshes) FF.disposeGameMesh(jF);
        this.meshes = [], this.beams = []
      }
    }
    const SZ = [.56, .83, 1],
      wZ = [1, .73, .08],
      cZ = [1, .25, .25],
      uZ = [.85, .85, .85],
      rZ = [.3, .45, .6];

    function kZ(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const WF = oF / 2,
        tF = oF + vF;
      for (const KF of [-WF, WF])
        for (const oF of [-WF, WF]) VZ(FF, jF, pF + KF, HF + oF, tF, vF, vF), VZ(FF, jF + KF, pF, HF + oF, vF, tF, vF), VZ(FF, jF + KF, pF + oF, HF, vF, vF, tF)
    }

    function PZ(FF) {
      return jF => FF.isBlockInLoadedChunk(jF[0], jF[1], jF[2]) && 0 === FF.getBlockId(jF[0], jF[1], jF[2])
    }

    function NZ(FF) {
      return FF.map((FF => {
        let {
          free: jF,
          blocked: pF,
          gaps: HF,
          supports: oF
        } = FF;
        return `${jF.join(";")}|${pF.join(";")}|${HF.join(";")}|${oF.join(";")}`
      })).join("/")
    }

    function Fy(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const vF = jF[0],
        WF = {
          positions: [],
          indices: []
        };
      for (const [tF, KF, zF] of jF) kZ(WF, tF - vF[0] + .5, KF - vF[1] + .5, zF - vF[2] + .5, HF, oF);
      return FF.createGameMesh(WF, pF, vF)
    }
    class jy {
      constructor(FF) {
        this.store = FF, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(FF, jF, pF) {
        var HF;
        const oF = null === (HF = FF.cHF(jF)) || void 0 === HF ? void 0 : HF.name;
        if (oF !== zH && oF !== KH) return void("" !== this.shownKey && this.show(FF, "", []));
        const vF = performance.now();
        if (vF - this.lastCheckMs >= 200 && (this.lastCheckMs = vF, oF === zH ? this.check(FF, pF) : this.preview(FF, pF)), this.pulses.length > 0) {
          const jF = 1 + .12 * Math.sin(vF / 1e3 * 1.25 * Math.PI * 2),
            pF = [jF, jF, jF];
          for (const HF of this.pulses) FF.setGameMesh(HF, {
            scale: pF
          })
        }
      }
      dispose(FF) {
        this.clear(FF), this.shownKey = ""
      }
      check(FF, jF) {
        const pF = PZ(FF),
          HF = [];
        for (const {
            entry: vF
          }
          of this.store.colliders()) {
          vF.focus.every(((FF, pF) => Math.abs(FF + .5 - jF[pF]) <= tH.GHOST_REACH)) && HF.push(SK(vF, pF))
        }
        const oF = NZ(HF);
        oF !== this.shownKey && this.show(FF, oF, HF)
      }
      preview(FF, jF) {
        const pF = FF.getTargetedBlock(),
          HF = pF ? [pF.MZ[0], pF.MZ[1], pF.MZ[2]] : null,
          oF = null !== HF && HF.every(((FF, pF) => Math.abs(FF + .5 - jF[pF]) <= 8)),
          vF = this.store.site(),
          WF = oF && vF ? function(FF, jF, pF) {
            const HF = sH(FF);
            if (!HF.every(jF)) return null;
            const oF = DH(FF, pF);
            return {
              column: HF,
              spots: SK({
                focus: HF[1],
                lasers: [!1, !1, !1, !1],
                open: oF,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, jF),
              fits: oF.filter(Boolean).length >= tH.MIN_SPOTS
            }
          }(HF, PZ(FF), vF) : null,
          tF = WF ? [WF.spots] : [],
          KF = WF ? `preview ${HF.join(",")}|${WF.fits}|${NZ(tF)}` : "";
        var zF, CF;
        KF !== this.shownKey && this.show(FF, KF, tF, null !== (zF = null === WF || void 0 === WF ? void 0 : WF.column) && void 0 !== zF ? zF : [], null === (CF = null === WF || void 0 === WF ? void 0 : WF.fits) || void 0 === CF || CF)
      }
      show(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(FF), this.shownKey = jF, HF.length > 0 && this.meshes.push(Fy(FF, HF, EZ(oF ? uZ : cZ)));
        for (const {
            free: vF,
            blocked: WF,
            gaps: tF,
            supports: KF
          }
          of pF) {
          for (const [jF, pF, HF] of vF) {
            const oF = {
              positions: [],
              indices: []
            };
            kZ(oF, 0, 0, 0);
            const vF = FF.createGameMesh(oF, EZ(SZ), [jF + .5, pF + .5, HF + .5]);
            this.meshes.push(vF), this.pulses.push(vF)
          }
          WF.length > 0 && this.meshes.push(Fy(FF, WF, EZ(wZ))), tF.length > 0 && this.meshes.push(Fy(FF, tF, EZ(cZ), 1.06, .07)), KF.length > 0 && this.meshes.push(Fy(FF, KF, EZ(rZ)))
        }
      }
      clear(FF) {
        for (const jF of this.meshes) FF.disposeGameMesh(jF);
        this.meshes = [], this.pulses = []
      }
    }
    class py {
      constructor() {
        this.stored = new Map, this.dz = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(FF) {
        if (!FF.baf2TermOpen) return !1;
        FF.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [jF, pF] of FF.baf2TermItems) pF > 0 ? this.stored.set(jF, pF) : this.stored.delete(jF);
        if (FF.baf2TermHeld && (this.dz = new Map(FF.baf2TermHeld)), this.pending = this.pending.filter((jF => jF.seq > FF.baf2TermAcked)), this.silos = FF.baf2TermSilos, this.readOnly = FF.baf2TermReadOnly, this.pocket = !0 === FF.baf2TermPocket, FF.baf2TermReset) this.resort();
        else {
          const FF = new Set(this.order);
          for (const jF of this.stored.keys()) FF.has(jF) || this.order.push(jF)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((FF, jF) => this.amount(jF) - this.amount(FF) || FF.localeCompare(jF))), this.changed()
      }
      take(FF, jF) {
        const pF = tj(FF, this.amount(jF));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: jF,
          amount: pF,
          put: !1
        }), this.recents = [jF, ...this.recents.filter((FF => FF !== jF))].slice(0, 6), this.changed(), pj(this.seq, FF, jF)
      }
      put(FF, jF) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: jF,
          amount: tj(FF, this.heldAmount(jF)),
          put: !0
        }), this.changed(), Hj(this.seq, FF, jF)
      }
      putAll() {
        this.seq++;
        for (const FF of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: FF,
          amount: this.heldAmount(FF),
          put: !0
        });
        return this.changed(), oj(this.seq)
      }
      amount(FF) {
        var jF;
        let pF = null !== (jF = this.stored.get(FF)) && void 0 !== jF ? jF : 0;
        for (const HF of this.pending) HF.item === FF && (pF += HF.put ? HF.amount : -HF.amount);
        return Math.max(0, pF)
      }
      heldAmount(FF) {
        var jF;
        let pF = null !== (jF = this.dz.get(FF)) && void 0 !== jF ? jF : 0;
        for (const HF of this.pending) HF.put && HF.item === FF && (pF -= HF.amount);
        return Math.max(0, pF)
      }
      heldItems() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((jF => jF === FF || this.heldAmount(jF) > 0))
      }
      items() {
        return this.order.filter((FF => this.amount(FF) > 0))
      }
      recent() {
        return this.recents.filter((FF => this.amount(FF) > 0))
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
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      changed() {
        this.version++;
        for (const FF of this.listeners) FF()
      }
    }
    var Hy = pF(40737);
    const oy = {
      isBlock: FF => void 0 !== TF.i[FF],
      harvestType: FF => {
        var jF;
        return null === (jF = TF.i[FF]) || void 0 === jF ? void 0 : jF.harvestType
      },
      harvestLevel: FF => {
        var jF;
        return null === (jF = TF.i[FF]) || void 0 === jF ? void 0 : jF.harvestLevel
      },
      dropsNothing: FF => {
        var jF;
        return null === (null === (jF = TF.i[FF]) || void 0 === jF ? void 0 : jF.drops)
      },
      displayName: FF => {
        var jF;
        return null === (jF = cW.n[FF]) || void 0 === jF ? void 0 : jF.displayName
      },
      description: FF => {
        var jF;
        return null === (jF = cW.n[FF]) || void 0 === jF ? void 0 : jF.description
      },
      harvests: FF => {
        var jF;
        return null === (jF = cW.n[FF]) || void 0 === jF ? void 0 : jF.harvests
      },
      level: FF => {
        var jF;
        return null === (jF = cW.n[FF]) || void 0 === jF ? void 0 : jF.level
      }
    };

    function vy(FF, jF, pF) {
      return function(FF, jF, pF, HF) {
        var oF, vF;
        const WF = jF.split("|")[0],
          tF = FF.isBlock(jF) ? jF : FF.isBlock(WF) ? WF : null;
        if (null === tF || "rock" !== FF.harvestType(tF) || FF.dropsNothing(tF) && !EH.has(WF)) return null;
        const KF = pF && "rock" === FF.harvests(pF) ? null !== (oF = FF.level(pF)) && void 0 !== oF ? oF : 0 : null,
          zF = null !== (vF = null !== HF && void 0 !== HF ? HF : FF.harvestLevel(tF)) && void 0 !== vF ? vF : 0;
        return (null !== KF ? zF <= KF : 0 === FF.harvestLevel(tF)) ? null : mH(FF, zF)
      }(oy, FF, jF, pF)
    }

    function Wy(FF, jF) {
      return function(FF, jF, pF) {
        if (jF === QH[0]) return [(0, fF.de)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, fF.H.whiteUiText)];
        const HF = pF.split("|")[0],
          oF = FF.isBlock(HF) ? FF.displayName(HF) : void 0,
          vF = "string" === typeof oF ? oF : oF && "translationKey" in oF ? `$t(${oF.translationKey})` : HF;
        return [(0, fF.de)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: vF
          }
        }, fF.H.whiteUiText), (0, fF.de)({
          translationKey: `item:${(0,fF.De)(jF)}`
        }, fF.H.yellowUiText)]
      }(oy, FF, jF)
    }
    const ty = "buildAFactory2Game:";
    const Ky = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function zy(FF) {
      return FF.endsWith(" Ore")
    }
    const Cy = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      qy = [],
      gy = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Cy,
        plan: null,
        atomic: qy
      },
      iy = "buildAFactory2Game:",
      ly = new Set(["Splitter", "Sorting Gate"]),
      sy = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Zy {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = FF, this.planAt = jF, this.tierOf = pF, this.Qt = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.dz = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = gy, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(FF, jF, pF) {
        var HF, oF, vF;
        let WF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const tF = null !== (HF = null === (oF = FF.cHF(jF)) || void 0 === oF ? void 0 : oF.name) && void 0 !== HF ? HF : null,
          KF = FF.isPlayerCrouching(jF),
          zF = 0 === pF ? null : this.resolve(FF, pF),
          CF = null !== zF && null !== WF && ly.has(zF.rootName) && function(FF, jF) {
            return sy.some((pF => {
              let [HF, oF] = pF;
              const vF = FF.getBlockId(jF[0] + HF, jF[1], jF[2] + oF);
              return 0 !== vF && "Express Belt" === FF.getMetaInfo(vF).rootName
            }))
          }(FF, WF),
          qF = this.updatePlan(0 === pF ? null : WF),
          gF = this.tierOf(),
          iF = null === WF ? null : (0, Hy.g)(pF),
          lF = null !== iF && null !== WF && (0, Hy.i)(function(FF) {
            return (jF, pF, HF) => FF.getBlockId(jF, pF, HF)
          }(FF), WF[0], WF[1], WF[2], iF),
          sF = this.readAfloat(FF, pF, WF);
        if (pF === this.Qt && lF === this.missesMaker && sF === this.afloat && tF === this.dz && KF === this.crouching && CF === this.express && gF === this.tier && !qF && (!this.targetsLive || !this.liveMoved(WF))) return;
        this.Qt = pF, this.missesMaker = lF, this.afloat = sF, this.dz = tF, this.crouching = KF, this.express = CF;
        const ZF = CF && zF ? function(FF) {
          if (null === FF.info) return null;
          return FF.express ??= {
            ...FF.info,
            detail: `${iy}lookKeepsUpExpress`,
            detailItem: null
          }, FF.express
        }(zF) : null !== zF && lF && null !== iF ? this.besideMaker(zF, pF, iF) : null !== zF && sF ? this.hanging(zF) : null !== (vF = null === zF || void 0 === zF ? void 0 : zF.info) && void 0 !== vF ? vF : null;
        this.tier = gF;
        const yF = zF && ZF ? function(FF, jF) {
          var pF, HF;
          const oF = TF.i[FF];
          if (!FF.endsWith(" Ore") || "rock" !== (null === oF || void 0 === oF ? void 0 : oF.harvestType) || 0 === oF.harvestLevel) return null;
          const vF = null !== (pF = oF.harvestLevel) && void 0 !== pF ? pF : 0,
            WF = jF ? cW.n[jF] : void 0;
          if ("rock" === (null === WF || void 0 === WF ? void 0 : WF.harvests) && (null !== (HF = WF.level) && void 0 !== HF ? HF : 0) >= vF) return null;
          const tF = (KF = vF, mH(oy, KF));
          var KF;
          if (null === tF) return null;
          const zF = (0, jv.b)(tF),
            CF = /^[AEIOU]/.test(tF) ? "An" : "";
          if ("rock" === (null === WF || void 0 === WF ? void 0 : WF.harvests) && jF) return {
            key: `${iy}lookToolTooWeak${CF}`,
            dz: (0, jv.b)(jF),
            needed: zF
          };
          return {
            key: tF === QH[0] ? `${iy}lookNeedAnyPickaxe` : `${iy}lookNeedPickaxe${CF}`,
            dz: null,
            needed: zF
          }
        }(zF.rootName, tF) : null;
        this.targetsLive = !0 === (null === zF || void 0 === zF ? void 0 : zF.live) && null !== WF;
        let JF = null;
        this.targetsLive && zF && WF && this.live && (this.livePos[0] = WF[0], this.livePos[1] = WF[1], this.livePos[2] = WF[2], this.liveVersion = this.live.version(), JF = this.live.line(zF.rootName, WF));
        const RF = null === ZF ? Cy : function(FF, jF, pF) {
            const HF = function(FF, jF, pF) {
              const HF = xp(FF);
              if (null === HF) return null;
              const oF = `${ty}lookPortMode_${HF}`,
                vF = BH(jF);
              if (vF && pF) return {
                mode: null,
                detail: oF,
                next: `${ty}lookWrenchPickUp`,
                nextState: null
              };
              const WF = fp(FF),
                tF = null === WF ? null : xp(WF);
              return null === tF ? {
                mode: null,
                detail: oF,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: oF,
                next: vF ? `${ty}lookWrenchNext` : `${ty}lookPortWrench`,
                nextState: `${ty}lookPortState_${tF}`
              }
            }(FF, jF, pF);
            if (null !== HF) return HF;
            const oF = jo(FF, jF, pF);
            return null === oF.mode && null === oF.next ? Cy : oF
          }(FF.blockIdToBlockName(pF), tF, KF),
          DF = this.plan,
          hF = zF && ZF ? this.rowsOf(zF.rootName, gF) : qy,
          bF = this.snapshot;
        if (!(null === ZF ? !bF.visible : bF.visible && ZF === bF.info && (OF = yF, YF = bF.tool, OF === YF || null !== OF && null !== YF && OF.key === YF.key && OF.dz === YF.dz && OF.needed === YF.needed) && function(FF, jF) {
            return FF === jF || null !== FF && null !== jF && FF.key === jF.key && JSON.stringify([FF.params, FF.keys]) === JSON.stringify([jF.params, jF.keys])
          }(JF, bF.live) && function(FF, jF) {
            return FF.mode === jF.mode && FF.detail === jF.detail && FF.next === jF.next && FF.nextState === jF.nextState
          }(RF, bF.wrench) && Sl(DF, bF.plan) && hF === bF.atomic)) {
          var OF, YF;
          this.snapshot = null === ZF ? {
            ...bF,
            visible: !1
          } : {
            info: ZF,
            visible: !0,
            tool: yF,
            live: JF,
            wrench: RF,
            plan: DF,
            atomic: hF
          };
          for (const FF of this.listeners) FF()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = gy, this.Qt = 0, this.dz = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(FF, jF, pF) {
        if (null === pF || 0 === jF || !tF() || !zy(this.resolve(FF, jF).rootName)) return !1;
        const HF = `${pF[0]},${pF[1]},${pF[2]},${jF}`,
          oF = performance.now();
        return HF === this.afloatKey && oF - this.afloatAt < yy ? this.afloat : (this.afloatKey = HF, this.afloatAt = oF, function(FF, jF) {
          for (const [pF, HF, oF] of Ky) {
            const vF = jF(FF[0] + pF, FF[1] + HF, FF[2] + oF);
            if (void 0 === vF || null !== vF && !zy(vF)) return !1
          }
          return !0
        }(pF, ((jF, pF, HF) => function(FF, jF, pF, HF) {
          if (!FF.isBlockInLoadedChunk(jF, pF, HF)) return;
          const oF = FF.getBlockId(jF, pF, HF);
          return 0 === oF ? null : FF.getMetaInfo(oF).rootName
        }(FF, jF, pF, HF))))
      }
      liveMoved(FF) {
        var jF;
        const {
          livePos: pF
        } = this;
        return null === FF || FF[0] !== pF[0] || FF[1] !== pF[1] || FF[2] !== pF[2] || (null === (jF = this.live) || void 0 === jF ? void 0 : jF.version()) !== this.liveVersion
      }
      updatePlan(FF) {
        const jF = null === FF ? "" : FF.join(","),
          pF = performance.now();
        if (jF === this.planPos && pF - this.planMs < 250) return !1;
        this.planPos = jF, this.planMs = pF;
        const HF = null === FF ? null : this.planAt([FF[0], FF[1], FF[2]]),
          oF = !Sl(HF, this.plan);
        return this.plan = HF, oF
      }
      besideMaker(FF, jF, pF) {
        let {
          info: HF
        } = FF;
        if (null === HF) return null;
        let oF = this.besideMakerById.get(jF);
        if (void 0 === oF) {
          const FF = "cryo" === pF ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          oF = {
            ...HF,
            detail: `${iy}${FF}`,
            detailItem: null
          }, this.besideMakerById.set(jF, oF)
        }
        return oF
      }
      hanging(FF) {
        let {
          info: jF,
          rootName: pF
        } = FF;
        if (null === jF) return null;
        let HF = this.afloatByRoot.get(pF);
        return void 0 === HF && (HF = {
          ...jF,
          detail: `${iy}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(pF, HF)), HF
      }
      rowsOf(FF, jF) {
        if (null === jF) return qy;
        const pF = `${FF}|${jF}`;
        let HF = this.rowsByKey.get(pF);
        if (void 0 === HF) {
          const oF = function(FF, jF) {
            var pF;
            if (!(FF in fj)) return [];
            const HF = null !== (pF = aj[FF]) && void 0 !== pF ? pF : [],
              oF = new Map;
            for (const WF of Ev(FF, jF))
              if ((HF.includes(WF) || Vv(WF.output) && fv(WF.output) > rF(FF)) && fv(WF.output) <= jF) {
                var vF;
                const FF = null !== (vF = oF.get(WF.output)) && void 0 !== vF ? vF : [];
                FF.push(WF.input), oF.set(WF.output, FF)
              } return nv([...oF], (FF => {
              let [jF] = FF;
              return -fv(jF)
            })).map((FF => {
              let [jF, pF] = FF;
              return {
                output: jF,
                inputs: pF
              }
            }))
          }(FF, jF);
          HF = oF.length > 0 ? oF : qy, this.rowsByKey.set(pF, HF)
        }
        return HF
      }
      resolve(FF, jF) {
        const {
          rootId: pF,
          rootName: HF
        } = FF.getMetaInfo(jF), oF = (0, lp.i)(HF) ? jF : pF;
        let vF = this.byRootId.get(oF);
        const WF = tF();
        if (void 0 === vF || vF.nuclear !== WF) {
          var KF;
          const pF = function(FF) {
            return aH(oy, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF)
          }(HF, FF.blockIdToBlockName(jF));
          vF = {
            info: pF,
            rootName: HF,
            live: null !== pF && !0 === (null === (KF = this.live) || void 0 === KF ? void 0 : KF.handles(HF)),
            nuclear: WF
          }, this.byRootId.set(oF, vF)
        }
        return vF
      }
    }
    const yy = 500;
    const Jy = (0, HF.memo)((function(FF) {
      var jF, pF;
      let {
        store: oF
      } = FF;
      const {
        t: vF
      } = (0, Qo.C)(), [WF, tF] = (0, HF.useState)((() => oF.get()));
      (0, HF.useEffect)((() => (tF(oF.get()), oF.subscribe((() => {
        tF(oF.get())
      })))), [oF]);
      const {
        openInGameMenuName: KF,
        openEverythingMenuName: zF,
        isTouchScreen: CF
      } = (0, Ro.p)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: qF,
        tool: gF,
        live: iF,
        wrench: lF,
        atomic: sF
      } = WF, ZF = WF.visible && null === KF && null === zF, [yF, JF] = (0, HF.useState)(null);
      if ((0, ri.g)(ZF ? yF : null), null === qF) return null;
      const RF = null !== lF.detail ? vF(lF.detail) : null !== (jF = WF.plan) && void 0 !== jF && jF.ctrl ? vF("buildAFactory2Game:lookPlanCtrl") : null !== qF.detail ? vF(qF.detail, null === qF.detailItem ? void 0 : {
        item: vF(qF.detailItem)
      }) : null;
      return (0, Dv.jsxs)("div", {
        ref: JF,
        className: bo()("Baf2LookTarget", {
          Visible: ZF
        }),
        "aria-hidden": !ZF,
        children: [(0, Dv.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: vF(qF.name)
        }), null !== WF.plan && (0, Dv.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: vF(WF.plan.key, {
            kind: vF(WF.plan.kindKey),
            w: String(WF.plan.w),
            h: String(WF.plan.h),
            d: String(WF.plan.d),
            count: String(WF.plan.count)
          })
        }), void 0 !== (null === (pF = WF.plan) || void 0 === pF ? void 0 : pF.why) && (0, Dv.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: vF(WF.plan.why)
        }), null !== lF.mode && (0, Dv.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: vF(lF.mode)
        }), null !== gF ? (0, Dv.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: vF(gF.key, {
            item: vF(gF.needed),
            dz: null === gF.dz ? "" : vF(gF.dz)
          })
        }) : null !== iF ? (0, Dv.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: vF(iF.key, NK(vF, iF))
        }) : null !== RF && (0, Dv.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: RF
        }), sF.length > 0 && (0, Dv.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: vF("buildAFactory2Game:lookAtomicRecipes", {
            list: sF.map((FF => {
              let {
                output: jF,
                inputs: pF
              } = FF;
              const HF = pF.length > 1 ? ` ${vF("buildAFactory2Game:recipeMore",{count:String(pF.length-1)})}` : "";
              return `${vF((0,jv.b)(pF[0]))}${HF} \u2192 ${vF((0,jv.b)(jF))}`
            })).join(", ")
          })
        }), null !== lF.next && (0, Dv.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: vF(lF.next, {
            state: null === lF.nextState ? "" : vF(lF.nextState),
            use: vF(CF ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var Ry = pF(40853);
    const Dy = [],
      hy = [
        [0, -1, 0]
      ];

    function by(FF) {
      const jF = [FF];
      for (let pF = 1; pF <= 4; pF++) pF > 1 && jF.push(`${FF}|meta|rot${pF}`), jF.push(`${FF}|meta|rot${pF}|Running`);
      return jF
    }

    function Oy(FF, jF) {
      return [Math.floor(FF[0] / jF), Math.floor(FF[1] / jF), Math.floor(FF[2] / jF)]
    }

    function Yy(FF, jF, pF) {
      return `${FF},${jF},${pF}`
    }

    function Xy(FF) {
      const jF = FF.split("|")[0];
      if (!zp(jF)) return Dy;
      const pF = fj[jF];
      if (jp(pF)) return hy;
      const HF = OZ(FF);
      return pp(pF) ? [
        [-HF[0], -HF[1], -HF[2]]
      ] : Oo(pF) ? function(FF, jF) {
        const pF = FF[0] - 2 * jF[0],
          HF = FF[2] - 2 * jF[2],
          oF = [];
        for (let vF = -1; vF <= 1; vF++)
          for (let jF = -1; jF <= 1; jF++) oF.push([pF + vF, FF[1], HF + jF]);
        return oF
      }([0, 0, 0], HF) : Dy
    }
    const Qy = [.5, .5, .5],
      my = [.2, .8, .3],
      Iy = [.45, 1, .5];
    class My {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(FF) {
        this.indexed = !0;
        for (const jF of mj)
          for (const pF of by(jF)) {
            const jF = FF.blockNameToBlockId(pF, !0),
              HF = Xy(pF);
            null !== jF && HF.length > 0 && (this.offsetsList.push(HF), this.offsetsIndexById[jF] = this.offsetsList.length)
          }
      }
      onAfterRender(FF, jF) {
        this.indexed || this.index(FF);
        const pF = performance.now();
        if (pF - this.lastCheckMs < 100) return;
        this.lastCheckMs = pF, this.checks++;
        const HF = il.i.Jq,
          [oF, vF, WF] = Oy(jF, HF);
        let tF = !1;
        const KF = [];
        let zF = 0;
        for (let CF = oF - 2; CF <= oF + 2; CF++)
          for (let jF = vF - 1; jF <= vF + 1; jF++)
            for (let oF = WF - 2; oF <= WF + 2; oF++) {
              const vF = zF++,
                WF = Yy(CF, jF, oF),
                qF = FF.getChunkVersion(CF, jF, oF);
              let gF = this.chunks.get(WF);
              null !== qF ? (gF || (gF = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(WF, gF)), gF.seenAt = this.checks, gF.checkedVersion !== qF && (gF.checkedVersion = qF, tF = !0), gF.scannedVersion !== qF && pF - gF.scannedAt >= 500 && KF.push({
                slot: vF,
                entry: gF,
                origin: [CF * HF, jF * HF, oF * HF]
              })) : (tF ||= void 0 !== gF, this.chunks.delete(WF))
            }
        this.scanDue(FF, KF) && (tF = !0);
        for (const [CF, qF] of this.chunks) qF.seenAt !== this.checks && (tF ||= qF.machines.length > 0, this.chunks.delete(CF));
        for (const CF of this.chunks.values())
          for (const [jF, pF, HF] of CF.cellChunks)(Math.abs(jF - oF) > 2 || Math.abs(pF - vF) > 1 || Math.abs(HF - WF) > 2) && this.watchCellChunk(FF, jF, pF, HF) && (tF = !0);
        for (const [CF, qF] of this.cellChunks) qF.seenAt !== this.checks && this.cellChunks.delete(CF);
        tF && this.refresh(FF)
      }
      dispose(FF) {
        this.clearMeshes(FF), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(FF, jF) {
        const pF = Math.max(jF.findIndex((FF => {
          let {
            slot: jF
          } = FF;
          return jF >= this.scanFrom
        })), 0);
        let HF = 96;
        for (let oF = 0; oF < jF.length; oF++) {
          const {
            slot: vF,
            entry: WF,
            origin: tF
          } = jF[(pF + oF) % jF.length];
          if (HF -= this.scan(FF, WF, tF), HF <= 0) {
            this.scanFrom = vF + 1;
            break
          }
        }
        return jF.length > 0
      }
      scan(FF, jF, pF) {
        let [HF, oF, vF] = pF;
        const WF = il.i.Jq,
          tF = this.hits;
        tF.length = 0;
        const KF = FF.scanBlocks(HF, oF, vF, HF + WF, oF + WF, vF + WF, this.offsetsIndexById, tF),
          zF = [];
        for (let CF = 0; CF < tF.length; CF += 4) zF.push({
          pos: [tF[CF], tF[CF + 1], tF[CF + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[tF[CF + 3]] - 1]
        });
        return jF.machines = zF, jF.cellChunks = function(FF, jF) {
          const pF = new Set,
            HF = [];
          for (const {
              pos: oF,
              offsets: vF
            }
            of FF)
            for (const [FF, WF, tF] of vF) {
              const vF = Oy([oF[0] + FF, oF[1] + WF, oF[2] + tF], jF),
                KF = Yy(...vF);
              pF.has(KF) || (pF.add(KF), HF.push(vF))
            }
          return HF
        }(zF, WF), jF.scannedVersion = jF.checkedVersion, jF.scannedAt = performance.now(), Math.max(KF, 1)
      }
      watchCellChunk(FF, jF, pF, HF) {
        const oF = Yy(jF, pF, HF),
          vF = FF.getChunkVersion(jF, pF, HF),
          WF = this.cellChunks.get(oF);
        return null === vF ? this.cellChunks.delete(oF) : (null === WF || void 0 === WF ? void 0 : WF.version) === vF ? (WF.seenAt = this.checks, !1) : (this.cellChunks.set(oF, {
          version: vF,
          seenAt: this.checks
        }), !0)
      }
      refresh(FF) {
        const jF = function(FF, jF) {
            const pF = new Set,
              HF = [];
            for (const {
                pos: oF,
                offsets: vF
              }
              of FF)
              for (const [FF, WF, tF] of vF) {
                const vF = oF[0] + FF,
                  KF = oF[1] + WF,
                  zF = oF[2] + tF,
                  CF = `${vF},${KF},${zF}`;
                pF.has(CF) || (pF.add(CF), jF(vF, KF, zF) && HF.push([vF, KF, zF]))
              }
            return HF
          }([...this.chunks.values()].flatMap((FF => FF.machines)), ((jF, pF, HF) => FF.isBlockInLoadedChunk(jF, pF, HF) && 0 === FF.getBlockId(jF, pF, HF))),
          pF = jF.join(";");
        pF !== this.shownKey && (this.shownKey = pF, this.clearMeshes(FF), jF.length > 0 && (this.meshes = [this.build(FF, jF, !1), this.build(FF, jF, !0)]))
      }
      build(FF, jF, pF) {
        const HF = jF[0],
          oF = [],
          vF = [];
        for (const [WF, tF, KF] of jF)(0, Ry.d)(oF, vF, [WF - HF[0] + .5, tF - HF[1] + .5, KF - HF[2] + .5], Qy, pF);
        return FF.createGameMesh({
          positions: oF,
          indices: vF
        }, {
          rgb: pF ? Iy : my,
          alpha: .4
        }, HF)
      }
      clearMeshes(FF) {
        for (const jF of this.meshes) FF.disposeGameMesh(jF);
        this.meshes = []
      }
    }
    const Ty = 1 / .6,
      Ly = 200,
      xy = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      fy = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      ay = 2 * Math.PI / 3;
    class Vy {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xy;
        this.style = FF, this.particles = null, this.points = new Float32Array(800), this.budget = Ly, this.lastMs = 0
      }
      static blade() {
        return new Vy(fy)
      }
      uZ(FF, jF) {
        const pF = Math.min(jF.arcStruck, jF.arcPoints.length);
        this.draw(FF, [jF.arcFrom, ...jF.arcPoints], jF.arcPoints.slice(0, pF))
      }
      onBlade(FF, jF) {
        const [pF, HF, oF] = jF.bladeCentre, [vF, WF] = jF.bladeFacing, tF = pF - 1.5 * vF, KF = oF - 1.5 * WF, zF = Math.atan2(WF, vF), CF = [];
        for (let qF = 0; qF <= 8; qF++) {
          const FF = zF - ay / 2 + ay * qF / 8;
          CF.push([tF + 2.5 * Math.cos(FF), HF, KF + 2.5 * Math.sin(FF)])
        }
        this.draw(FF, CF, jF.bladeStruck)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
      draw(FF, jF, pF) {
        if (!FF.particlesEnabled() || jF.length < 2) return;
        const HF = performance.now();
        this.budget = Math.min(Ly, this.budget + (HF - this.lastMs) / 1e3 * Ly), this.lastMs = HF;
        const oF = [];
        let vF = 0,
          WF = jF[0];
        for (const yF of jF.slice(1)) {
          const FF = Math.min(48, Math.round(Math.hypot(yF[0] - WF[0], yF[1] - WF[1], yF[2] - WF[2]) * this.style.perBlock));
          oF.push([WF, yF, FF]), vF += FF, WF = yF
        }
        const tF = pF.length;
        vF += 10 * tF;
        const KF = vF > this.budget ? this.budget / vF : 1;
        if (0 === vF || KF * vF < 1) return;
        const zF = jF[0],
          [CF, qF, gF] = zF,
          iF = this.points;
        let lF = 0;
        const sF = (FF, jF, pF, HF) => {
          const oF = 4 * lF;
          iF[oF] = FF - CF, iF[oF + 1] = jF - qF, iF[oF + 2] = pF - gF, iF[oF + 3] = HF, lF++
        };
        oF.forEach(((FF, jF) => {
          let [pF, HF, oF] = FF;
          const vF = Math.min(Math.floor(oF * KF), Ly - lF),
            WF = Math.hypot(HF[0] - pF[0], HF[1] - pF[1], HF[2] - pF[2]),
            tF = 0 === jF && WF > 0 ? Math.min(.5, .1 * WF) / WF : 0;
          for (let KF = 0; KF < vF; KF++) {
            const FF = tF + (KF + .5) / vF * (1 - tF);
            sF(pF[0] + (HF[0] - pF[0]) * FF, pF[1] + (HF[1] - pF[1]) * FF, pF[2] + (HF[2] - pF[2]) * FF, .15)
          }
        }));
        const ZF = Math.floor(10 * KF);
        for (let yF = 0; yF < tF; yF++) {
          const [FF, jF, HF] = pF[yF];
          for (let pF = 0; pF < ZF && lF < Ly; pF++) sF(FF, jF, HF, 2.5)
        }
        this.budget -= lF, this.particles ??= FF.createParticles(function(FF) {
          const [jF, pF] = FF.colours;
          return {
            texture: "square_particle",
            Nq: 400,
            minLifeTime: FF.life[0] / Ty,
            maxLifeTime: FF.life[1] / Ty,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [jF[0], jF[1], jF[2], 1],
              maxColor: [pF[0], pF[1], pF[2], 1]
            }, {
              timeFraction: 1,
              minColor: [jF[0], jF[1], jF[2], 0],
              maxColor: [pF[0], pF[1], pF[2], 0]
            }],
            blendMode: Mt.g.Add
          }
        }(this.style), {
          pos: zF
        }), this.particles.emitPoints(zF, iF, lF)
      }
    }
    const Ey = new Set(["Sky Spring"]);

    function dy(FF, jF, pF) {
      const HF = FF.split("|")[0];
      return "Air" !== jF || pF || ! function(FF) {
        const jF = FF.split("|")[0];
        return void 0 !== Wp[jF] || Ey.has(jF)
      }(HF) ? null : FF
    }
    class ny {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(FF) {
        const jF = FF - this.lastTapAt >= 300;
        return this.lastTapAt = FF, jF
      }
    }
    class By {
      constructor() {
        this.presses = new ny, this.predicted = null
      }
      tap(FF, jF) {
        const pF = this.presses.isNewPress(jF);
        return pF && (this.predicted = {
          station: FF,
          at: jF
        }), pF
      }
      consumeServerOpen(FF, jF) {
        const pF = this.predicted;
        return !(null === pF || pF.station !== FF || jF - pF.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Ay {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(FF, jF) {
        return FF && (this.thrustAt = jF), jF - this.thrustAt < 200
      }
    }
    const Uy = [.1, .05, .1],
      ey = {
        texture: "effect_5",
        Nq: Math.ceil(48),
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
        blendMode: Mt.g.OneOne
      };
    class Gy {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Ay, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      uZ(FF, jF) {
        for (const [pF, HF] of jF.baf2JetFlames) FF.isLocalPlayer(pF) || (HF ? this.lit.add(pF) : this.lit.delete(pF))
      }
      onAfterRender(FF, jF) {
        const pF = performance.now(),
          HF = this.hold.lit(this.selfThrusting(FF, jF), pF);
        for (const [oF, vF] of this.flames)(oF === jF ? HF : this.lit.has(oF)) || this.setEmitting(vF, !1), oF === jF || FF.getPositionView(oF) ? !vF.emitting && pF - vF.offAt >= 1300 && (vF.particles.stop(), this.flames.delete(oF)) : (vF.particles.dispose(), this.flames.delete(oF), this.lit.delete(oF));
        HF && this.draw(FF, jF, jF);
        for (const oF of this.lit) this.draw(FF, jF, oF)
      }
      dispose() {
        for (const FF of this.flames.values()) FF.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(FF, jF) {
        var pF;
        const HF = FF.getLocalPlayerMovement();
        return !!HF && (null !== (oF = {
          option: null !== (pF = FF.getClientOption(jF, "jumpHoldThrust")) && void 0 !== pF ? pF : null,
          jumping: HF.jumpHeld,
          onGround: HF.onGround,
          alive: FF.isAlive(jF)
        }).option && oF.option.maxUpSpeed >= 0 && oF.jumping && !oF.onGround && oF.alive);
        var oF
      }
      draw(FF, jF, pF) {
        var HF, oF;
        const vF = this.pos;
        if (!FF.readDrawnPosition(pF, vF)) return;
        const WF = FF.readDrawnPosition(jF, this.camera) ? this.camera : vF;
        if (!((vF[0] - WF[0]) ** 2 + (vF[1] - WF[1]) ** 2 + (vF[2] - WF[2]) ** 2 < 1600) || !FF.particlesEnabled()) {
          const FF = this.flames.get(pF);
          return void(FF && this.setEmitting(FF, !1))
        }
        const tF = null !== (HF = this.flames.get(pF)) && void 0 !== HF ? HF : this.create(FF, pF, vF),
          KF = null !== (oF = FF.getDrawnHeading(pF)) && void 0 !== oF ? oF : 0,
          zF = this.at;
        zF[0] = vF[0] - .35 * Math.sin(KF), zF[1] = vF[1] + 1.05, zF[2] = vF[2] - .35 * Math.cos(KF), tF.particles.moveTo(zF), this.setEmitting(tF, !0)
      }
      setEmitting(FF, jF) {
        FF.emitting !== jF && (FF.emitting = jF, jF || (FF.offAt = performance.now()), FF.particles.setEmitRate(jF ? 60 : 0))
      }
      create(FF, jF, pF) {
        const HF = {
          particles: FF.createParticles(ey, {
            pos: pF,
            half: Uy
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(jF, HF), HF
      }
    }

    function Sy(FF) {
      return "Reactor Frame" === oH("reactor", FF)
    }

    function wy(FF) {
      return dp("reactor", FF) && !Sy(FF) && (FF.startsWith("Reactor Glass") || FF.startsWith("Reactor Port"))
    }
    const cy = "baf2Goal";
    class uy {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [xo.l.subscribe("setDirectionArrow", (FF => {
          let {
            id: jF,
            position: pF
          } = FF;
          jF === cy && (this.goal = pF, this.checkedAt = -1 / 0)
        })), xo.l.subscribe("clearDirectionArrow", (FF => {
          let {
            id: jF
          } = FF;
          null !== jF && jF !== cy || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const FF of this.subs) xo.l.unsubscribe(FF)
      }
      sideOf(FF, jF, pF, HF) {
        const oF = this.goal;
        if (!oF) return 0;
        pF - this.checkedAt > 1e3 && (this.checkedAt = pF, this.open = function(FF, jF) {
          const [pF, HF, oF] = FF.map(Math.floor);
          if (!wy(jF(pF, HF, oF))) return null;
          for (const [vF, WF] of [
              [1, 0],
              [0, 1]
            ]) {
            const FF = jF(pF + vF, HF, oF + WF),
              tF = jF(pF - vF, HF, oF - WF);
            if (Sy(tF) && wy(FF)) return [vF, 0, WF];
            if (Sy(FF) && wy(tF)) return [0 - vF, 0, 0 - WF]
          }
          return null
        }(oF, ((jF, pF, HF) => FF.blockIdToBlockName(FF.getBlockId(jF, pF, HF)))));
        const vF = this.open;
        if (!vF) return 0;
        const WF = HF(oF);
        if (Math.abs(WF.x - jF.x) > .05 || Math.abs(WF.y - jF.y) > .05) return 0;
        const tF = HF([oF[0] + vF[0], oF[1], oF[2] + vF[2]]).x - WF.x;
        return Math.abs(tF) < .3 ? 0 : tF > 0 ? 1 : -1
      }
    }
    class ry {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new uy, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.xl = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.RJ = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((FF => {
          for (const jF of FF) jF.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(jF.target, jF.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.xl || this.clear()
        }, window.addEventListener("resize", this.RJ)
      }
      onAfterRender(FF, jF) {
        var pF;
        this.api = FF, this.project = null !== (pF = null === jF || void 0 === jF ? void 0 : jF.projectWorldPosToScreenPos) && void 0 !== pF ? pF : null, this.queued || this.xl || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.xl = !0;
        for (const FF of this.moved.keys()) FF.style.transform = "";
        this.moved.clear();
        for (const FF of this.sideLabels.keys()) FF.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.RJ)
      }
      clear() {
        for (const vF of this.moved.keys()) vF.isConnected || this.moved.delete(vF);
        for (const vF of this.sideLabels.keys()) vF.isConnected || this.sideLabels.delete(vF);
        if (0 === this.arrows.length) return;
        const FF = performance.now(),
          jF = FF - this.refreshedAt > 1e3;
        jF && (this.refreshedAt = FF, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const pF = this.trackerBox(),
          HF = this.barsBox(),
          oF = this.toastBox(jF);
        (pF || HF || oF) && jF && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let vF = 0; vF < this.arrows.length; vF++) {
          const jF = this.arrows[vF];
          this.labelOffsets.set(jF, this.runLabelAside(jF, FF));
          const WF = (pF ? this.shiftLeftOf(jF, pF) : 0) || this.shiftOnScreen(jF),
            tF = Math.min(HF ? this.liftAbove(jF, HF, WF) : 0, oF ? this.liftAbove(jF, oF, WF) : 0),
            KF = this.moved.get(jF);
          if (0 !== WF || 0 !== tF) {
            const FF = 0 === tF ? `translateX(${WF}px)` : `translate(${WF}px, ${tF}px)`;
            KF !== FF && (jF.style.transform = FF, this.moved.set(jF, FF))
          } else void 0 !== KF && (jF.style.transform = "", this.moved.delete(jF))
        }
      }
      trackerBox() {
        var FF, jF;
        const pF = null !== (FF = this.tracker) && void 0 !== FF && FF.isConnected ? this.tracker : null !== (jF = this.trackers[0]) && void 0 !== jF ? jF : null;
        if (pF !== this.tracker && this.watch(pF), this.boxStale && pF) {
          var HF, oF, vF;
          this.boxStale = !1;
          const FF = pF.closest(".NoRoom") ? null : pF.getBoundingClientRect(),
            jF = FF && FF.width > 0 ? null === (HF = this.hud) || void 0 === HF ? void 0 : HF.getBoundingClientRect() : void 0,
            WF = FF && jF ? Math.max(FF.top, jF.top) : null !== (oF = null === FF || void 0 === FF ? void 0 : FF.top) && void 0 !== oF ? oF : 0,
            tF = FF && jF ? Math.min(FF.bottom, jF.bottom) : null !== (vF = null === FF || void 0 === FF ? void 0 : FF.bottom) && void 0 !== vF ? vF : 0;
          this.box = FF && FF.width > 0 && tF > WF ? {
            left: FF.left,
            top: WF,
            right: FF.right,
            bottom: tF
          } : null
        }
        return pF ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var FF;
          this.barsStale = !1;
          const jF = null === (FF = this.statBars[0]) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
          this.bars = jF && jF.width > 0 && jF.height > 0 ? {
            left: jF.left,
            top: jF.top,
            right: jF.right,
            bottom: jF.bottom
          } : null
        }
        return this.bars
      }
      toastBox(FF) {
        var jF;
        const pF = null !== (jF = this.toasts[0]) && void 0 !== jF ? jF : null;
        if (pF !== this.toastEl || FF && pF) {
          this.toastEl = pF;
          const FF = null === pF || void 0 === pF ? void 0 : pF.getBoundingClientRect();
          this.toast = FF && FF.width > 0 && FF.height > 0 ? {
            left: FF.left,
            top: FF.top,
            right: FF.right,
            bottom: FF.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(FF, jF, pF) {
        var HF;
        const oF = this.anchorOf(FF);
        if (!oF) return 0;
        const vF = oF.x + pF + (null !== (HF = this.labelOffsets.get(FF)) && void 0 !== HF ? HF : 0),
          {
            halfWidth: WF,
            labelled: tF
          } = this.extentOf(FF),
          KF = oF.y + this.em * (tF ? 6.2 : 3);
        return KF < jF.top - 6 || vF + WF < jF.left - 6 || vF - WF > jF.right + 6 ? 0 : jF.top - 6 - KF
      }
      watch(FF) {
        var jF, pF;
        this.tracker && this.sizes.unobserve(this.tracker), null === (jF = this.hud) || void 0 === jF || jF.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = FF, this.hud = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.closest(".Baf2QuestHud")) && void 0 !== pF ? pF : null, this.box = null, this.boxStale = !0, FF && this.sizes.observe(FF), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(FF, jF) {
        var pF;
        const HF = this.anchorOf(FF);
        if (!HF) return 0;
        const {
          y: oF
        } = HF, vF = HF.x + (null !== (pF = this.labelOffsets.get(FF)) && void 0 !== pF ? pF : 0), WF = this.em, {
          halfWidth: tF,
          labelled: KF
        } = this.extentOf(FF), zF = oF - WF, CF = vF + tF;
        return oF + WF * (KF ? 6.2 : 3) < jF.top || zF > jF.bottom || CF < jF.left - 6 || vF - tF > jF.right ? 0 : Math.max(jF.left - 6 - CF, 6 - (vF - tF))
      }
      shiftOnScreen(FF) {
        var jF;
        const pF = this.anchorOf(FF);
        if (!pF) return 0;
        const {
          halfWidth: HF
        } = this.extentOf(FF), oF = pF.x + (null !== (jF = this.labelOffsets.get(FF)) && void 0 !== jF ? jF : 0), vF = oF + HF - (this.innerWidth - 6);
        return vF > 0 ? -vF : Math.max(0, 6 - (oF - HF))
      }
      runLabelAside(FF, jF) {
        var pF;
        let HF = null;
        for (let WF = 0; WF < FF.children.length; WF++) FF.children[WF].classList.contains("DirectionArrowLabel") && (HF = FF.children[WF]);
        if (!HF) return 0;
        const oF = FF.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(FF) : null,
          vF = (oF && this.api ? this.side.sideOf(this.api, {
            x: oF.x / this.innerWidth * 100,
            y: oF.y / this.innerHeight * 100
          }, jF, this.project) : 0) * this.halfWidthOf(HF);
        return vF !== (null !== (pF = this.sideLabels.get(HF)) && void 0 !== pF ? pF : 0) && (HF.style.transform = 0 === vF ? "" : `translateX(-50%) translateX(${vF}px)`, 0 === vF ? this.sideLabels.delete(HF) : this.sideLabels.set(HF, vF)), vF
      }
      extentOf(FF) {
        let jF = this.em,
          pF = !1;
        for (let HF = 0; HF < FF.children.length; HF++) {
          const oF = FF.children[HF],
            vF = oF.classList.contains("DirectionArrowLabel");
          pF ||= vF, (vF || oF.classList.contains("DirectionArrowDistance")) && (jF = Math.max(jF, this.halfWidthOf(oF)))
        }
        return {
          halfWidth: jF,
          labelled: pF
        }
      }
      halfWidthOf(FF) {
        let jF = this.halfWidths.get(FF);
        return void 0 === jF && (jF = FF.offsetWidth / 2, this.halfWidths.set(FF, jF), this.sizes.observe(FF), this.labels.add(FF)), jF
      }
      forgetGoneLabels() {
        for (const FF of this.labels) FF.isConnected || (this.sizes.unobserve(FF), this.halfWidths.delete(FF), this.labels.delete(FF))
      }
      anchorOf(FF) {
        const jF = FF.style.translate,
          pF = this.anchors.get(FF);
        if (pF && pF.translate === jF && pF.innerWidth === this.innerWidth && pF.innerHeight === this.innerHeight) return pF;
        const HF = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(jF);
        if (!HF) return null;
        const oF = {
          translate: jF,
          x: parseFloat(HF[1]) / 100 * this.innerWidth,
          y: parseFloat(HF[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(FF, oF), oF
      }
    }
    const ky = "Baf2ArrowText";

    function Py(FF, jF) {
      const pF = FF.rows.find((FF => FF.current));
      return xF(FF.tutorial) && null !== pF && void 0 !== pF && pF.item && Go(pF) && IF(pF.item).includes(jF) ? pF.item : null
    }
    const Ny = new class {
      constructor(FF) {
        this.select = FF, this.picks = new Map
      }
      open(FF, jF, pF) {
        const HF = Py(jF, FF);
        null !== HF && this.Di(FF, HF, pF)
      }
      follow(FF, jF) {
        if (tF())
          for (const [pF, {
              item: HF,
              had: oF
            }] of this.picks) {
            const vF = Py(FF, pF);
            vF !== HF && (null !== vF && jF(HF) > oF ? this.Di(pF, vF, jF) : this.picks.delete(pF))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Di(FF, jF, pF) {
        this.picks.set(FF, {
          item: jF,
          had: pF(jF)
        }), this.select(FF, jF)
      }
    }(fo.m);

    function FJ(FF) {
      return jF => {
        let pF = 0;
        for (const HF of FF.getInventoryItems())(null === HF || void 0 === HF ? void 0 : HF.name) === jF && (pF += null === HF.amount ? 1 : Math.max(HF.amount, 0));
        return pF
      }
    }

    function jJ(FF, jF, pF, HF) {
      FF.getClientOption(jF, "canCraft") && "inventory" !== Ro.e.get("openInGameMenuName") && (Ny.open(pF, HF.get(), FJ(FF)), xo.l.Hq("toggleMenu", `inventory|${pF}`))
    }
    let pJ = null,
      HJ = !1;

    function oJ(FF) {
      const jF = (0, Rv.c)();
      FF === pJ && jF === HJ || (pJ = FF, HJ = jF, (0, fo.p)(function(FF, jF) {
        const pF = new Map;
        for (let HF = FF + 1; HF <= oF.length; HF++) {
          const oF = Bv(HF, FF, jF);
          if (oF)
            for (const jF of yF(HF).unlocks) pF.set(jF, {
              ...oF,
              stepsAway: HF - FF
            })
        }
        return pF
      }(FF, jF)))
    }

    function vJ() {
      return (0, fo.v)(nv(Object.keys(mF), fv)), () => {
        (0, fo.v)([])
      }
    }

    function WJ(FF, jF, pF) {
      var HF, oF;
      const vF = FF.getTargetedBlock();
      if (!vF || ! function(FF, jF, pF) {
          if ("Chest" !== jF) return !1;
          const HF = FF.split("|")[0];
          if (!zp(HF) || 0 === fj[HF].outputSlots.length) return !1;
          const oF = OZ(FF);
          return pF[0] === oF[0] && pF[1] === oF[1] && pF[2] === oF[2]
        }(pF, null === (HF = FF.cHF(jF)) || void 0 === HF ? void 0 : HF.name, vF.normal)) return !1;
      const [WF, tF, KF] = vF.MZ, zF = FF.getBlockId(WF, tF, KF);
      return 0 === zF || !0 === (null === (oF = TF.i[zF]) || void 0 === oF ? void 0 : oF.canBePlacedOver)
    }
    var tJ = pF(38723);
    const KJ = new Set(sp.d);
    class zJ {
      constructor(FF) {
        this.toasts = FF, this.lastAt = -1 / 0
      }
      onAltAction(FF, jF, pF) {
        const HF = FF.getTargetedBlock();
        if (!HF || function(FF) {
            const jF = FF.split("|")[0];
            return zp(jF) || null !== YH(jF) || XF(jF) || sp.d.includes(jF)
          }(pF) && !KJ.has(pF.split("|")[0])) return;
        const oF = FF.cHF(jF);
        if (!oF || !KJ.has(oF.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const vF = oF.typeObj.id,
          [WF, tF, KF] = HF.MZ,
          zF = FF.getBlockId(WF, tF, KF),
          CF = TF.i[zF];
        (0 === zF || null !== CF && void 0 !== CF && CF.Ii || null !== CF && void 0 !== CF && CF.canBePlacedOver) && FF.isSolidToPlayerBlockId(vF) && FF.canModifyBlockAt(WF, tF, KF) && FF.sHF(WF, tF, KF, vF) && !FF.sHF(WF, tF, KF, vF, jF) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, fF.de)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, fF.H.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class CJ {
      constructor(FF) {
        this.show = FF, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(FF, jF, pF) {
        var HF;
        if (!jF) return this.started = null, void this.gatedThisHold.clear();
        if (!FF) return void(this.started = null);
        const oF = `${FF.x},${FF.y},${FF.z},${FF.dz}`;
        if (oF === this.started) return;
        this.started = oF;
        const vF = VH(FF.y) ? vy(FF.block, FF.dz, FF.level) : null;
        if (null === vF || this.gatedThisHold.has(oF)) return;
        this.gatedThisHold.add(oF);
        const WF = FF.block.split("|")[0];
        pF - (null !== (HF = this.hintedAt.get(WF)) && void 0 !== HF ? HF : -1 / 0) < 5e3 || (this.hintedAt.set(WF, pF), this.show({
          baf2ToastText: Wy(vF, FF.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var qJ = pF(29);

    function gJ(FF, jF) {
      const pF = [...FF.baf2CoreBankPaused];
      for (const [oF] of FF.baf2CoreBanked) pF.push(oF);
      for (const WF of oF) {
        for (const {
            item: FF
          }
          of WF.cost) pF.push(FF);
        for (const FF of WF.newDeposits) pF.push(FF.block);
        for (const FF of WF.unlocks) pF.push(FF, MF(FF));
        WF.reward && pF.push(WF.reward);
        for (const {
            item: FF
          }
          of null !== (HF = null === (vF = WF.charge) || void 0 === vF ? void 0 : vF.items) && void 0 !== HF ? HF : []) {
          var HF, vF;
          pF.push(FF)
        }
      }
      return {
        message: FF,
        itemNames: jF([...new Set(pF)])
      }
    }
    const iJ = "baf2MultiblockGuide";
    const lJ = new Map;
    const sJ = function(FF, jF, pF, oF) {
      let {
        localPlayerId: vF
      } = oF;
      const WF = new qt,
        tF = new Fi,
        zF = new Ki,
        CF = new Wi(zF),
        qF = (FF, jF) => {
          jF ? CF.observe(FF) : CF.unobserve(FF)
        },
        gF = new vi,
        iF = new Ci(qF),
        lF = FF => iF.covers(FF),
        sF = new Ti;
      let ZF;
      const yF = new fW((FF => {
          ZF.sendCommand(FF)
        })),
        JF = () => {
          yF.send("baf2questbook")
        },
        RF = FF => function(FF, jF, pF) {
          const HF = {};
          for (const oF of pF) {
            let pF = lJ.get(oF);
            void 0 === pF && (pF = FF.getItemStat(jF, oF, "displayName"), lJ.set(oF, pF)), HF[oF] = pF
          }
          return HF
        }(ZF, vF, FF),
        DF = new no(JF),
        hF = new ei((() => Ro.e.get("loadingOverlayVisible"))),
        bF = new hC(yF, DF, hF),
        OF = new ui,
        YF = new zJ(hF),
        QF = new CJ((FF => {
          hF.show(FF, FF.baf2ToastMs)
        })),
        mF = new vl(qF),
        IF = new xZ(mF),
        MF = new RW,
        LF = new py,
        xF = new kW,
        VF = new gl({
          read: () => !1 !== qJ.j.getItem(iJ),
          write: FF => {
            qJ.j.setItem(iJ, FF)
          }
        }),
        EF = new nl(VF),
        dF = new Ul(VF),
        nF = new qs(VF, (FF => function(FF, jF) {
          const pF = ut(jF.w, jF.h, jF.d),
            HF = new Uint8Array(pF);
          for (let oF = 0; oF < pF; oF++) {
            const pF = fl(FF, Np(jF, HH(jF, oF)));
            HF[oF] = null === pF ? 0 : Gt(pF)
          }
          return HF
        }(ZF, FF)), ps(yF)),
        BF = new gs(VF, ps(yF)),
        AF = new zs,
        GF = (FF, jF) => {
          let [pF, HF, oF] = FF;
          AF.answered(jF) || hF.show({
            baf2ToastText: [(0, fF.de)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: pF,
                h: HF,
                d: oF
              }
            }, fF.H.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      nF.onSizeNotTaken(GF), BF.onSizeNotTaken(GF);
      const SF = new Zs,
        wF = new ks(VF),
        uF = new Ns,
        rF = new CZ(uF),
        kF = new hZ,
        NF = new fZ,
        Fj = new GZ(NF),
        jj = new jy(NF),
        pj = NF.lookSource(),
        Hj = new Zy({
          handles: FF => pj.handles(FF) || FF === aF,
          line: (FF, jF) => FF === aF ? function(FF, jF, pF) {
            var HF;
            const oF = eF(null === (HF = jF.at(pF)) || void 0 === HF ? void 0 : HF.item);
            return null === oF ? {
              key: `${iy}lookFarmEmpty`
            } : {
              key: FF.blockIdToBlockName(FF.getBlockId(pF[0], pF[1], pF[2])).endsWith("|Running") ? `${iy}lookFarmRunning` : `${iy}lookFarmWaiting`,
              keys: {
                mob: UF(oF)
              }
            }
          }(ZF, mF, jF) : pj.line(FF, jF),
          version: () => pj.version() + mF.version()
        }, (FF => Gl(VF.all(), FF, (FF => fl(ZF, FF)))), (() => DF.get().tier)),
        oj = new as,
        vj = new My,
        Wj = new Vy,
        tj = Vy.blade(),
        Kj = new Gy,
        zj = new Ni,
        Cj = new ry,
        gj = new By,
        ij = new ny;
      let lj = -1 / 0,
        sj = 0,
        Zj = -1 / 0,
        yj = -1 / 0;
      const Jj = () => {
          yF.send("baf2islandsclose"), yj = Date.now()
        },
        Rj = [];

      function Dj(FF) {
        var jF, pF, HF, oF, vF, WF, KF;
        "core" === (null === (jF = tF.get()) || void 0 === jF ? void 0 : jF.kind) && "core" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && yF.send("baf2coreclose"), "power" === (null === (pF = tF.get()) || void 0 === pF ? void 0 : pF.kind) && "power" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && yF.send("baf2powerclose"), "water" === (null === (HF = tF.get()) || void 0 === HF ? void 0 : HF.kind) && "water" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && yF.send(PF.w), "terminal" === (null === (oF = tF.get()) || void 0 === oF ? void 0 : oF.kind) && "terminal" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && yF.send("baf2terminalclose"), "islands" === (null === (vF = tF.get()) || void 0 === vF ? void 0 : vF.kind) && "islands" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && Jj();
        const zF = NF.getStatus();
        "collider" === (null === (WF = tF.get()) || void 0 === WF ? void 0 : WF.kind) && "collider" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && zF && yF.send(LK(zF, "close"));
        const CF = FF => "reactor" === FF || "battery" === FF;
        if (CF(null === (KF = tF.get()) || void 0 === KF ? void 0 : KF.kind) && !CF(null === FF || void 0 === FF ? void 0 : FF.kind)) {
          var qF, gF, iF;
          const FF = "reactor" === (null === (qF = tF.get()) || void 0 === qF ? void 0 : qF.kind) ? null === (gF = nF.get()) || void 0 === gF ? void 0 : gF.status.baf2RxAt : null === (iF = BF.get()) || void 0 === iF ? void 0 : iF.status.baf2BatAt;
          FF && yF.send(qj(FF, "close"))
        }
        "quests" === (null === FF || void 0 === FF ? void 0 : FF.kind) && JF(), tF.set(FF), null === FF && OF.release()
      }

      function hj() {
        (0, Jo.k)(), Dj(null)
      }
      let bj = new Set,
        Oj = !1;
      const Yj = {
        onCreate: FF => {
          ZF = FF, ZF.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const jF of mj) {
            const FF = fj[jF].inputSlots ? Qt(WF) : Ot(jF, WF, MF, yF);
            Rj.push((0, Zo.f)(jF, FF))
          }
          Rj.push((0, Jo.P)((0, HF.createElement)(HF.Fragment, null, (0, HF.createElement)(ii, {
            controller: iF
          }), (0, HF.createElement)(Kl, {
            store: mF
          }), (0, HF.createElement)(Jy, {
            store: Hj
          }), (0, HF.createElement)(Ai, {
            store: DF
          }), (0, HF.createElement)(wi, {
            store: hF
          }), (0, HF.createElement)(ki, {
            store: OF
          }), (0, HF.createElement)(jl, {
            store: zj
          }), (0, HF.createElement)(ss, {
            store: SF
          }), (0, HF.createElement)(FZ, {
            store: uF
          })), {
            content: (0, HF.createElement)(ji, {
              commands: yF,
              store: tF,
              power: MF,
              water: xF,
              reactor: nF,
              battery: BF,
              collider: NF,
              terminal: LF,
              quests: DF,
              tutorial: bF,
              close: Jo.n,
              leave: () => {
                OF.dropHeld(), (0, Jo.k)()
              },
              askIslands: () => {
                yj = -1 / 0, lj = Date.now(), sj = yF.send(cF)
              },
              openSocial: () => {
                (0, Jo.k)(), Ro.e.set({
                  openEverythingMenuName: qp.q.SOCIAL
                })
              },
              showCore: FF => {
                Dj({
                  kind: "core",
                  core: FF
                }), yF.send("baf2corereopen")
              }
            }),
            onClose: () => {
              Dj(null)
            }
          })), Rj.push((0, yo.s)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Dj({
                kind: "quests"
              }), (0, Jo.E)()
            }
          })), Rj.push(function(FF, jF) {
            let pF = null,
              HF = () => {};
            const oF = jF => {
              var oF;
              let {
                tutorial: vF,
                tutorialKnown: WF
              } = jF;
              (null === (oF = pF) || void 0 === oF ? void 0 : oF.tutorial) === vF && pF.tutorialKnown === WF || (pF = {
                tutorial: vF,
                tutorialKnown: WF
              }, HF = (0, yo.s)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: RC[vF],
                icon: {
                  kind: "icon",
                  name: JC[vF]
                },
                iconOnly: !0,
                disabled: !WF,
                className: "Baf2TutorialButton",
                onClick: () => {
                  FF.next()
                }
              }))
            };
            oF(jF.get());
            const vF = xo.l.subscribe(ao, oF);
            return () => {
              xo.l.unsubscribe(vF), HF()
            }
          }(bF, DF)), Oj = !1, Rj.push((0, Rv.h)((() => {
            null !== pJ && oJ(pJ)
          }))), Rj.push(vJ()), Rj.push(function() {
            const FF = xo.l.subscribe(ao, No),
              jF = () => {
                if (Po) {
                  const FF = Po;
                  Po = null, (0, fo.t)(FF)
                }
              },
              pF = xo.l.subscribe("toggleMenu", (FF => {
                "inventory" === (null === FF || void 0 === FF ? void 0 : FF.split("|")[0]) && jF()
              })),
              HF = xo.l.subscribe("appManagerUpdated|openInGameMenuName", (FF => {
                "inventory" === FF && jF()
              }));
            return () => {
              xo.l.unsubscribe(FF), xo.l.unsubscribe(pF), xo.l.unsubscribe(HF)
            }
          }()), Rj.push(function(FF) {
            const jF = FJ(FF),
              pF = xo.l.subscribe(ao, (FF => {
                Ny.follow(FF, jF)
              }));
            return () => {
              xo.l.unsubscribe(pF), Ny.clear()
            }
          }(ZF)), Rj.push(function() {
            const FF = document.documentElement,
              jF = (0, xi.e)(".InvenBodyRight", [], (() => {
                const jF = document.querySelector(".InvenBodyRight");
                jF && FF.style.setProperty("--baf2-backpack-width", `${jF.offsetWidth}px`)
              }));
            return () => {
              jF(), FF.style.removeProperty("--baf2-backpack-width")
            }
          }()), Rj.push(function() {
            const FF = document.documentElement;
            return FF.classList.add(ky), () => {
              FF.classList.remove(ky)
            }
          }()), Rj.push((() => {
            CF.dispose(), zF.dispose()
          })), sF.start(ZF), Rj.push((() => {
            sF.dispose(), Kj.dispose(), IF.dispose()
          }))
        },
        onClose: () => {
          (0, fo.t)([]), Po = null, ko = new Set, pJ = null, (0, fo.p)(new Map), lJ.clear();
          for (const FF of Rj) FF();
          DF.dispose(), Hj.dispose(), hF.dispose(), OF.dispose(), oj.dispose(), vj.dispose(ZF), EF.dispose(ZF), dF.dispose(ZF), wF.dispose(ZF), rF.dispose(ZF), uF.dispose(), kF.dispose(), VF.dispose(), nF.dispose(), BF.dispose(), SF.dispose(), Wj.dispose(), tj.dispose(), zj.dispose(), Fj.dispose(ZF), jj.dispose(ZF), NF.dispose(), Cj.dispose(), yF.clear()
        },
        onAfterRender: (FF, jF) => {
          var pF, HF, oF;
          try {
            sF.onAfterRender(jF)
          } catch (zF) {
            console.error("Error drawing BAF2 belt items", zF)
          }
          try {
            Kj.onAfterRender(ZF, vF)
          } catch (zF) {
            console.error("Error drawing BAF2 jet flames", zF)
          }
          Oj || (Oj = !0, yF.send("baf2clientready"));
          const WF = ZF.getPositionView(vF);
          iF.onAfterRender(jF, WF, gF), mF.onAfterRender(jF, WF, gF, lF), CF.run(gF), oj.onAfterRender(ZF, WF), vj.onAfterRender(ZF, WF), IF.onAfterRender(ZF, WF), EF.onAfterRender(ZF, WF), dF.onAfterRender(ZF, vF, WF), wF.onAfterRender(ZF, vF, WF), rF.onAfterRender(ZF, vF), kF.onAfterRender(ZF, WF), DF.onPlayerY(WF[1]), Fj.onAfterRender(ZF), jj.onAfterRender(ZF, vF, WF);
          const KF = ZF.getTargetedBlock();
          Hj.onAfterRender(ZF, vF, null !== (pF = null === KF || void 0 === KF ? void 0 : KF.QFF) && void 0 !== pF ? pF : 0, null !== (HF = null === KF || void 0 === KF ? void 0 : KF.position) && void 0 !== HF ? HF : null), Cj.onAfterRender(ZF, jF), QF.onMining(function(FF, jF) {
            var pF, HF;
            const oF = FF.getMiningBlock();
            if (!oF) return null;
            const vF = (0, TF.f)(FF.getBlockId(oF[0], oF[1], oF[2])),
              WF = null !== (pF = null === (HF = FF.cHF(jF)) || void 0 === HF ? void 0 : HF.name) && void 0 !== pF ? pF : null,
              tF = FF.getItemStat(jF, vF.split("|")[0], "harvestLevel");
            return {
              block: vF,
              x: oF[0],
              y: oF[1],
              z: oF[2],
              dz: WF,
              level: tF
            }
          }(ZF, vF), ZF.isMining(), performance.now()), "dropMap" === (null === (oF = tF.get()) || void 0 === oF ? void 0 : oF.kind) && VH(WF[1]) && hj()
        },
        onPlayerChangeBlock: (FF, jF, pF, HF, oF, WF) => {
          FF === vF && function(FF, jF, pF, HF, oF, vF, WF) {
            const tF = dy(vF, WF, FF.isPlayerCrouching(jF));
            if (null === tF) return;
            if (FF.PZ(pF, HF, oF, tF), !FF.getClientOption(jF, "canPickUpItems")) return;
            const KF = Wp[tF.split("|")[0]];
            var zF, CF, qF;
            void 0 !== KF && (zF = FF.getInventoryItems(), CF = KF, qF = il.i.maxItemStackSize, FF.getInventoryFreeSlotCount(jF) > 0 || zF.some((FF => null !== FF && FF.name === CF && null !== FF.amount && FF.amount < qF))) && FF.playSound(jF, (0, tJ.f)("pickUp"), .5, 1)
          }(ZF, FF, jF, pF, HF, oF, WF)
        },
        onPlayerAltAction: (FF, jF, pF, HF, oF) => {
          var WF, tF;
          if (!ZF.getClientOption(vF, "canPickUpItems")) return;
          const KF = null !== (WF = null === (tF = ZF.cHF(vF)) || void 0 === tF ? void 0 : tF.name) && void 0 !== WF ? WF : null,
            zF = function(FF, jF) {
              const pF = FF.split("|")[0];
              return XF(pF) && jF !== Wo && "Sky Pack" !== jF ? pF : null
            }(oF, KF);
          if (null !== zF) return void(gj.tap(zF, performance.now()) && jJ(ZF, vF, zF, DF));
          if (!BH(KF)) return;
          const CF = ij.isNewPress(performance.now()),
            qF = function(FF, jF, pF) {
              return !BH(jF) || pF ? null : rH(FF)
            }(oF, KF, ZF.isPlayerCrouching(vF));
          null !== qF && CF && ZF.PZ(jF, pF, HF, qF)
        },
        onPlayerAttemptAltAction: (FF, jF, pF, HF, oF) => {
          if (function(FF, jF, pF, HF, oF) {
              "Workbench" === HF.split("|")[0] && FF.getClientOption(pF, "canCraft") && (Ny.open("Workbench", oF.get(), FJ(FF)), jF.send("baf2station Workbench"))
            }(ZF, yF, vF, oF, DF), WJ(ZF, vF, oF)) return "preventAction";
          YF.onAltAction(ZF, vF, oF)
        },
        onReceivedMessageFromServer: (FF, jF) => {
          if ("baf2MachineStatus" === FF) {
            var pF, HF, oF, zF, CF, qF, gF, lF, JF, bF, YF, XF, QF, IF, TF, fF;
            const FF = jF,
              vF = FF.baf2MachineTaught;
            WF.set(FF.baf2MachinePos, {
              status: FF.baf2MachineStatus,
              power: null !== (pF = FF.baf2MachinePower) && void 0 !== pF ? pF : null,
              opLeftMs: null !== (HF = FF.baf2MachineOpLeftMs) && void 0 !== HF ? HF : null,
              dug: FF.baf2MachineYield ? {
                item: FF.baf2MachineYield,
                name: RF([FF.baf2MachineYield])[FF.baf2MachineYield]
              } : null,
              powerCap: null !== (oF = FF.baf2MachinePowerCap) && void 0 !== oF ? oF : null,
              powerRates: null !== (zF = FF.baf2MachinePowerRates) && void 0 !== zF ? zF : null,
              coupled: !0 === FF.baf2MachineCoupled,
              couplerLevel: null !== (CF = FF.baf2MachineCoupler) && void 0 !== CF ? CF : 1,
              taught: vF,
              taughtName: vF ? RF([vF])[vF] : null,
              tier: null !== (qF = FF.baf2MachineTier) && void 0 !== qF ? qF : null,
              input: null !== (gF = FF.baf2MachineInput) && void 0 !== gF ? gF : null,
              inertCoupler: null !== (lF = FF.baf2MachineInertCoupler) && void 0 !== lF ? lF : null,
              inputShort: null !== (JF = FF.baf2MachineInputShort) && void 0 !== JF ? JF : null,
              field: null !== (bF = FF.baf2MachineField) && void 0 !== bF ? bF : null,
              noSeeds: !0 === FF.baf2MachineNoSeeds,
              fuelFed: !0 === FF.baf2MachineFuelFed,
              fuelFeeds: !0 === FF.baf2MachineFuelFeeds,
              coreFull: !0 === FF.baf2MachineCoreFull,
              waterUnpowered: !0 === FF.baf2MachineWaterUnpowered,
              powerShort: !0 === FF.baf2MachinePowerShort,
              powerWait: !0 === FF.baf2MachinePowerWait,
              reactorPowered: !0 === FF.baf2MachineReactorPowered,
              fuelLeftMs: null !== (YF = FF.baf2MachineFuelLeftMs) && void 0 !== YF ? YF : null,
              burning: null !== (XF = FF.baf2MachineBurning) && void 0 !== XF ? XF : null,
              fuelKeep: null !== (QF = FF.baf2MachineFuelKeep) && void 0 !== QF ? QF : null,
              water: null !== (IF = FF.baf2MachineWater) && void 0 !== IF ? IF : null,
              farm: null !== (TF = FF.baf2MachineFarm) && void 0 !== TF ? TF : null,
              cryo: null !== (fF = FF.baf2MachineCryo) && void 0 !== fF ? fF : null
            })
          } else if ("baf2StationOpen" === FF) {
            const FF = jF.baf2Station;
            gj.consumeServerOpen(FF, performance.now()) || jJ(ZF, vF, FF, DF)
          } else if ("baf2Power" === FF) {
            const FF = jF;
            MF.set(FF), FF.baf2PowerOpen && (Dj({
              kind: "power"
            }), (0, Jo.E)())
          } else if (FF === PF.E) {
            const FF = jF;
            xF.set(FF), FF.baf2WaterOpen && (Dj({
              kind: "water"
            }), (0, Jo.E)())
          } else if ("baf2RxPlans" === FF) {
            var aF, EF, dF;
            const FF = jF;
            VF.uZ(FF);
            const pF = new Set(FF.baf2RxPlanList.map((FF => {
              let [jF, pF, HF] = FF;
              return `${jF},${pF},${HF}`
            })));
            SF.retain(pF);
            const HF = null === (aF = tF.get()) || void 0 === aF ? void 0 : aF.kind,
              oF = "reactor" === HF ? null === (EF = nF.get()) || void 0 === EF ? void 0 : EF.status.baf2RxAt : "battery" === HF ? null === (dF = BF.get()) || void 0 === dF ? void 0 : dF.status.baf2BatAt : void 0;
            oF && bj.has(oF.join(",")) && !pF.has(oF.join(",")) && hj(), bj = pF
          } else if ("baf2RxStatus" === FF) {
            const FF = jF;
            nF.set(FF), FF.baf2RxOpen && (Dj({
              kind: "reactor"
            }), (0, Jo.E)())
          } else if ("baf2BatStatus" === FF) {
            const FF = jF;
            BF.set(FF), FF.baf2BatOpen && (Dj({
              kind: "battery"
            }), (0, Jo.E)())
          } else if ("baf2RxAlarm" === FF) SF.uZ(jF);
          else if ("baf2Bomb" === FF) uF.uZ(jF, ZF.getPositionView(vF));
          else if ("baf2Fallout" === FF) kF.uZ(jF);
          else if ("baf2ColBeams" === FF) NF.onBeams(jF);
          else if ("baf2ColStatus" === FF) {
            const FF = jF;
            var UF, eF;
            if (NF.onStatus(FF), FF.baf2ColOpen) NF.onOpen(null !== (UF = null === (eF = ZF.cHF(vF)) || void 0 === eF ? void 0 : eF.name) && void 0 !== UF ? UF : null), Dj({
              kind: "collider"
            }), (0, Jo.E)()
          } else if ("baf2Terminal" === FF) {
            const FF = jF;
            var GF;
            if (LF.apply(FF)) FF.baf2TermReset && (Dj({
              kind: "terminal"
            }), (0, Jo.E)());
            else "terminal" === (null === (GF = tF.get()) || void 0 === GF ? void 0 : GF.kind) && (tF.set(null), (0, Jo.k)())
          } else if ("baf2Core" === FF) {
            var wF;
            const FF = jF;
            if (KF(!0 === FF.baf2CoreNuclear), function(FF, jF) {
                return "core" === (null === FF || void 0 === FF ? void 0 : FF.kind) && jF.baf2CoreTier > FF.core.message.baf2CoreTier
              }(tF.get(), FF)) return void(0, Jo.k)();
            if (FF.baf2CoreRefresh && "core" !== (null === (wF = tF.get()) || void 0 === wF ? void 0 : wF.kind)) return;
            Dj({
              kind: "core",
              core: gJ(FF, RF)
            }), FF.baf2CoreRefresh || (0, Jo.E)()
          } else if ("baf2WrenchUndo" === FF) {
            const {
              baf2WrenchPos: FF,
              baf2WrenchBlock: pF
            } = jF;
            ZF.PZ(FF[0], FF[1], FF[2], pF)
          } else if ("baf2Toast" === FF) {
            const FF = jF;
            AF.heard(performance.now(), FF.baf2ToastMs), hF.show(FF)
          } else if ("baf2Area" === FF) OF.arrive(jF, null !== tF.get());
          else if ("baf2Quest" === FF) {
            const FF = jF;
            KF(!0 === FF.baf2QuestNuclear), DF.set(FF, function(FF, jF) {
              var pF, HF, oF, vF, WF;
              const tF = [];
              for (const [, , CF, , , , , , qF, gF] of FF.baf2QuestSteps) null !== CF && tF.push(CF), tF.push(...null !== qF && void 0 !== qF ? qF : [], ...null !== gF && void 0 !== gF ? gF : []);
              FF.baf2QuestReward && tF.push(FF.baf2QuestReward);
              const KF = null === (pF = FF.baf2QuestSide) || void 0 === pF ? void 0 : pF[2][2];
              KF && tF.push(KF), tF.push(...null !== (HF = null === (oF = FF.baf2QuestSide) || void 0 === oF ? void 0 : oF[2][8]) && void 0 !== HF ? HF : [], ...null !== (vF = null === (WF = FF.baf2QuestSide) || void 0 === WF ? void 0 : WF[2][9]) && void 0 !== vF ? vF : []);
              for (const [CF] of null !== (zF = FF.baf2QuestAlso) && void 0 !== zF ? zF : []) {
                var zF;
                tF.push(CF)
              }
              return jF(tF)
            }(FF, RF)), oJ(FF.baf2QuestTier)
          } else if ("baf2Route" === FF) ! function(FF, jF) {
            let {
              baf2RouteCells: pF,
              baf2RouteInto: HF
            } = jF;
            0 !== pF.length && HF ? FF.setRouteChevrons({
              cells: pF.map(((FF, jF) => {
                const [oF, , vF] = function(FF, jF, pF) {
                  const HF = pF + 1 < FF.length ? FF[pF + 1] : jF;
                  return [HF[0] - FF[pF][0], 0, HF[2] - FF[pF][2]]
                }(pF, HF, jF);
                return {
                  pos: FF,
                  way: [oF, vF]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : FF.setRouteChevrons(null)
          }(ZF, jF);
          else if ("baf2QuestBook" === FF) DF.setBook(jF);
          else if ("baf2Stalls" === FF) iF.set(jF.baf2StallCells);
          else if (FF === sp.m) sF.onMoves(jF);
          else if (FF === sp.g) sF.onLines(jF);
          else if ("baf2Labels" === FF) mF.uZ(jF);
          else if ("baf2DropMap" === FF) Dj({
            kind: "dropMap",
            dropMap: jF
          }), (0, Jo.E)();
          else if ("baf2Islands" === FF) {
            var rF, Fj;
            const FF = jF;
            if (yF.syncIslandEdits(FF.baf2IslandsAnswered), !FF.baf2IslandsOpen && "islands" !== (null === (rF = tF.get()) || void 0 === rF ? void 0 : rF.kind)) return;
            if (FF.baf2IslandsOpen) {
              var jj, pj;
              const jF = Ro.e.get("openEverythingMenuName"),
                pF = yF.sent() >= sj,
                HF = "other" !== (ij = {
                  askedAtMs: lj,
                  askSent: pF,
                  reaskedAtMs: Zj,
                  nowMs: Date.now(),
                  panel: null !== (jj = null === (pj = tF.get()) || void 0 === pj ? void 0 : pj.kind) && void 0 !== jj ? jj : null,
                  inGameMenu: Ro.e.get("openInGameMenuName"),
                  everythingMenu: null === jF ? null : jF === qp.q.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== FF.baf2IslandsFocusInvite
                }).everythingMenu && (!!ij.focusInvite || "islands" === ij.panel && "clientGame" === ij.inGameMenu || !(ij.nowMs - ij.reaskedAtMs < mz) && (ij.askSent && ij.nowMs - ij.askedAtMs < mz ? "core" === ij.panel && "clientGame" === ij.inGameMenu && null === ij.everythingMenu : "shop" === ij.everythingMenu || null === ij.inGameMenu));
              if (pF && (lj = -1 / 0), Zj = -1 / 0, !HF) return void Jj()
            }
            const pF = (oj = FF.baf2IslandsOpen, vj = "islands" === (null === (Fj = tF.get()) || void 0 === Fj ? void 0 : Fj.kind), Cj = yj, qj = Date.now(), oj && !vj && qj - Cj < mz);
            Dj({
              kind: "islands",
              islands: FF,
              arrivedAtMs: Date.now(),
              backToCore: Iz(tF.get())
            }), pF && (yj = -1 / 0, Zj = Date.now(), yF.send(cF)), FF.baf2IslandsOpen && ("clientGame" !== Ro.e.get("openInGameMenuName") && (0, Do.c)(), (0, Jo.E)())
          } else if ("baf2CoopTransfer" === FF) {
            var Hj;
            const FF = jF;
            FF.baf2TransferOn ? (Dj({
              kind: "transfer",
              transfer: FF,
              arrivedAtMs: Date.now()
            }), (0, Jo.E)()) : "transfer" === (null === (Hj = tF.get()) || void 0 === Hj ? void 0 : Hj.kind) && (0, Jo.k)()
          } else "baf2IslandLeft" === FF ? (OF.dropHeld(), null !== tF.get() && hj(), "inventory" === Ro.e.get("openInGameMenuName") && (0, Do.c)()) : "baf2Arc" === FF ? Wj.uZ(ZF, jF) : "baf2Blade" === FF ? tj.onBlade(ZF, jF) : "baf2JetFlame" === FF ? Kj.uZ(ZF, jF) : "baf2GearPower" === FF && zj.uZ(jF);
          var oj, vj, Cj, qj, ij
        }
      };
      return Yj
    }
  },
  40813: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF,
      c: () => tF
    });
    var HF = pF(362),
      oF = pF(36058),
      vF = pF(4842);

    function WF(FF) {
      const jF = (0, vF.e)(FF);
      return (0, HF.Zb)(FF, void 0 === jF ? void 0 : (0, oF.displayNameOf)(jF))
    }

    function tF(FF, jF) {
      return FF(WF(jF))
    }
  },
  40844: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      const HF = new Set,
        oF = new ResizeObserver(pF),
        vF = () => {
          const jF = new Set(document.querySelectorAll(FF));
          let vF = !1;
          for (const FF of HF) jF.has(FF) || (oF.unobserve(FF), HF.delete(FF), vF = !0);
          for (const FF of jF) HF.has(FF) || (oF.observe(FF), WF.observe(FF, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), HF.add(FF));
          vF && pF()
        },
        WF = new MutationObserver((jF => {
          jF.some((FF => "attributes" === FF.type)) && pF(), jF.some((jF => function(FF, jF, pF) {
            if ("childList" !== FF.type) return !1;
            for (const HF of FF.addedNodes)
              if (HF instanceof Element && (HF.matches(jF) || HF.querySelector(jF))) return !0;
            for (const HF of FF.removedNodes)
              if (HF instanceof Element)
                for (const FF of pF)
                  if (HF.contains(FF)) return !0;
            return !1
          }(jF, FF, HF))) && vF()
        }));
      WF.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const tF of jF) oF.observe(tF);
      return window.addEventListener("resize", pF), vF(), pF(), () => {
        oF.disconnect(), WF.disconnect(), window.removeEventListener("resize", pF)
      }
    }
    pF.d(jF, {
      e: () => HF
    })
  },
  40827: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(40825);
    const oF = 5,
      vF = [0, 0, 0],
      WF = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function tF(FF, jF, pF, tF, KF, zF) {
      let [CF, qF, gF] = tF;
      const iF = (CF + .5 - pF[0]) ** 2 + (qF - pF[1]) ** 2 + (gF + .5 - pF[2]) ** 2;
      let lF = null;
      iF <= zF ** 2 && (vF[0] = CF + .5, vF[1] = qF + KF, vF[2] = gF + .5, lF = jF.projectWorldPosToViewport(vF));
      const sF = null !== lF && lF.x > -oF && lF.x < 100 + oF && lF.y > -oF && lF.y < 100 + oF;
      return (0, HF.h)(FF, !sF), sF ? (WF.x = lF.x, WF.y = lF.y, WF.distSq = iF, WF) : null
    }
  },
  40822: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      g: () => tF,
      h: () => WF
    });
    var HF = pF(869);
    const oF = "(max-height: 420px), (max-width: 650px)";

    function vF() {
      return (0, HF.e)(oF)
    }

    function WF(FF) {
      return (0, HF.h)(oF, FF)
    }

    function tF() {
      return (0, HF.g)(oF)
    }
  },
  40825: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => vF
    });
    const HF = new WeakMap;

    function oF(FF) {
      let jF = HF.get(FF);
      return jF || (jF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, HF.set(FF, jF)), jF
    }

    function vF(FF, jF) {
      const pF = oF(FF);
      pF.hidden !== jF && (pF.hidden = jF, FF.hidden = jF)
    }

    function WF(FF, jF, pF) {
      const HF = oF(FF);
      HF.x === jF && HF.y === pF || (HF.x = jF, HF.y = pF, FF.style.translate = `${jF}vw ${pF}vh`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);