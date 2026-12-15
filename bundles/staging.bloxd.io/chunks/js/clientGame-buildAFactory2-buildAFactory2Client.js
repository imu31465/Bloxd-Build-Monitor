export const id = 13;
export const ids = [13];
export const modules = {
  41500: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      h: () => zO
    });
    const kO = new Map;

    function LO(OO) {
      var yO;
      return null === OO ? null : null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
    }

    function zO(OO, yO) {
      return kO.set(OO, yO), () => {
        kO.get(OO) === yO && kO.delete(OO)
      }
    }
  },
  65326: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(45168);
    const LO = [0, 0, 0];
    class zO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LO;
        this.pool = OO, this.origin = yO, this.count = 0, this.free = []
      }
      take() {
        var OO;
        const yO = null !== (OO = this.free.pop()) && void 0 !== OO ? OO : this.count++;
        return yO >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, yO + 1)), this.hide(yO), yO
      }
      release(OO) {
        this.hide(OO), this.free.push(OO)
      }
      write(OO, yO, EO, LO) {
        const {
          records: zO
        } = this.pool, {
          origin: nO
        } = this, dO = OO * kO.b;
        zO[dO] = yO - nO[0], zO[dO + 1] = EO - nO[1], zO[dO + 2] = LO - nO[2], zO[dO + kO.e] = 0, this.pool.markDirty(OO)
      }
      hide(OO) {
        this.pool.records[OO * kO.b + kO.e] = 1, this.pool.markDirty(OO)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class nO {
      constructor(OO, yO, EO) {
        this.api = OO, this.model = yO, this.initialCapacity = EO, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(OO) {
        let yO = this.kinds.get(OO);
        if (void 0 === yO) {
          const EO = this.api.createInstancePool({
            ...this.model,
            item: OO
          }, this.initialCapacity);
          null === EO || void 0 === EO || EO.setOrigin(this.origin[0], this.origin[1], this.origin[2]), yO = EO && new zO(EO, this.origin), this.kinds.set(OO, yO)
        }
        return yO
      }
      follow(OO) {
        const {
          origin: yO
        } = this;
        if (Math.abs(OO[0] - yO[0]) <= 512 && Math.abs(OO[1] - yO[1]) <= 512 && Math.abs(OO[2] - yO[2]) <= 512) return !1;
        yO[0] = Math.floor(OO[0]), yO[1] = Math.floor(OO[1]), yO[2] = Math.floor(OO[2]);
        for (const EO of this.kinds.values()) null === EO || void 0 === EO || EO.pool.setOrigin(yO[0], yO[1], yO[2]);
        return !0
      }
      commit() {
        for (const OO of this.kinds.values()) null === OO || void 0 === OO || OO.commit()
      }
      dispose() {
        for (const OO of this.kinds.values()) null === OO || void 0 === OO || OO.dispose();
        this.kinds.clear()
      }
    }
  },
  65297: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => WD
    });
    var kO = EO(58);
    const LO = [{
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
      zO = 10;
    let nO = !0;

    function dO() {
      return nO
    }

    function BO(OO) {
      nO = OO
    }
    const HO = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function QO() {
      return nO ? LO.length : zO
    }

    function hO(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = LO[OO - 1]) || void 0 === EO ? void 0 : EO.reactorTier) && void 0 !== yO ? yO : 0
    }

    function VO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hO(OO) > 0;
      return EO && !nO ? "hidden" : OO <= yO ? "open" : EO ? yO < 5 ? "hidden" : yO < zO ? "teaser" : "locked" : "locked"
    }

    function tO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: kO,
        n: LO
      } = bO(OO);
      return {
        key: yO[kO],
        params: {
          [kO]: EO ? String(LO) : LO
        }
      }
    }
    const gO = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function wO(OO, yO) {
      return hO(OO) > 0 && yO < zO
    }

    function bO(OO) {
      const yO = hO(OO);
      if (yO > 0) return {
        kind: "atomic",
        n: yO,
        short: `A${yO}`
      };
      const EO = function(OO) {
        return OO >= 6 && OO <= 10 ? OO - 6 + 1 : 0
      }(OO);
      return EO > 0 ? {
        kind: "stage",
        n: EO,
        short: `S${EO}`
      } : {
        kind: "tier",
        n: OO,
        short: String(OO)
      }
    }

    function DO(OO) {
      return LO[Math.max(1, Math.min(OO, LO.length)) - 1]
    }

    function UO(OO, yO) {
      return OO < yO ? function(OO) {
        var yO;
        return null !== (yO = LO[OO]) && void 0 !== yO ? yO : null
      }(OO) : null
    }
    const RO = "baf2CoreRequest";

    function KO(OO) {
      var yO;
      return null !== (yO = OO.baf2CoreOpen) && void 0 !== yO ? yO : zO
    }
    const cO = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function FO(OO) {
      return cO.includes(OO)
    }
    const fO = (OO, yO) => yO.map((yO => [yO, [OO]])),
      GO = Object.fromEntries([...fO("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...fO("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...fO("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...fO("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...fO("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...fO("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...fO("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...fO("Parts Bench", ["Focus Lens"]), ...fO("Machine Bench", ["Laser", "Collider"]), ...fO("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...fO("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...fO("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...fO("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...fO("Tool Bench", ["Mob Cage"]), ...fO("Tool Bench", ["Pocket Terminal"]), ...fO("Tool Bench", ["Comet Beacon"]), ...fO("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function ZO(OO) {
      var yO;
      return null !== (yO = GO[OO]) && void 0 !== yO ? yO : ["Workbench"]
    }

    function vO(OO) {
      return ZO(OO)[0]
    }
    LO.slice(1).map(((OO, yO) => `Core Tier ${yO+2}`));
    var JO = EO(12305);
    const pO = ["on", "hud", "off"];

    function mO(OO) {
      return "on" === OO
    }
    const jO = "baf2RxRequest";

    function sO(OO, yO) {
      for (var EO = arguments.length, kO = new Array(EO > 2 ? EO - 2 : 0), LO = 2; LO < EO; LO++) kO[LO - 2] = arguments[LO];
      return {
        baf2RxAt: [OO[0], OO[1], OO[2]],
        baf2RxVerb: yO,
        baf2RxArgs: kO
      }
    }
    const oO = 2,
      iO = 4,
      lO = 8,
      TO = 16,
      uO = 32,
      qO = 64,
      xO = 128,
      NO = 256,
      IO = 512;
    var YO = EO(404);
    const XO = "Mob Farm",
      aO = {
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
      CO = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      PO = {
        1: 20,
        2: 60,
        3: 120
      },
      rO = "Caged ",
      WO = " Spawner Block";

    function AO(OO) {
      return `lifeform:${(0,YO.ud)(OO)}`
    }

    function eO(OO) {
      if (!OO) return null;
      if (OO.startsWith(rO)) {
        const yO = OO.slice(6);
        return CO.includes(yO) ? yO : null
      }
      if (OO.endsWith(WO)) {
        const yO = OO.slice(0, -14);
        return void 0 !== aO[yO] ? yO : null
      }
      return null
    }

    function SO(OO) {
      return !0 === OO.mobFarm
    }

    function MO(OO, yO) {
      return PO[aO[yO]] * OO.opMs / 1e3
    }
    const Oy = new Map;
    const yy = "baf2IslandsRequest",
      Ey = "baf2CoopRequest";

    function ky(OO) {
      const yO = LO.findIndex((yO => yO.unlocks.includes(OO)));
      return yO < 0 ? 1 : yO + 1
    }

    function Ly(OO) {
      return Math.floor(OO).toLocaleString("en-US")
    }
    var zy = EO(44351);
    const ny = "baf2TerminalRequest";

    function dy(OO, yO) {
      const EO = "number" === typeof OO ? OO : "one" === OO ? 1 : "stack" === OO ? 99 : yO;
      return Math.min(yO, EO)
    }
    const By = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Hy(OO) {
      return [0, 1, 2, 3].map((yO => 0 !== (OO & 1 << yO)))
    }

    function Qy(OO) {
      const yO = [];
      for (let EO = 8; EO + 2 < OO.length; EO += 3) yO.push([OO[EO], OO[EO + 1], OO[EO + 2]]);
      return {
        focus: [OO[0], OO[1], OO[2]],
        lasers: Hy(OO[3]),
        open: Hy(OO[4]),
        live: Hy(OO[5]),
        on: 1 === OO[6],
        state: By[OO[7]],
        blockers: yO
      }
    }
    const hy = "baf2ColRequest",
      Vy = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      ty = [{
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
    const gy = "Biomass",
      wy = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function by(OO) {
      return {
        input: gy,
        inputAmount: 1,
        output: OO,
        outputAmount: 1
      }
    }
    const Dy = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Uy = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Ry = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Ky = function(OO, yO) {
        return {
          input: OO,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: yO,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      cy = function(OO, yO) {
        return {
          ...Ky(OO, yO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Fy = Uy.map((OO => cy(OO, "Biomass", 2))),
      fy = {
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
          recipes: [Ky("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Ky("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Ky("Raw Gold", "Gold Grit", 2), Ky("Messy Stone", "Sand"), Ky("Gravel", "Sand"), Ky("Raw Voltite", "Voltite Dust", 2), Ky("Moonstone", "Moonstone Dust", 4), Ky("Wheat Seeds", "Fertiliser"), Ky("Raw Uranium", "Uranium Grit", 2), cy("Mossy Messy Stone", "Sand"), ...Fy],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Ky("Iron Grit", "Iron Bar"), Ky("Copper Grit", "Copper Bar"), Ky("Gold Grit", "Gold Bar"), Ky("Raw Iron", "Iron Bar"), Ky("Raw Copper", "Copper Bar"), Ky("Raw Gold", "Gold Bar"), Ky("Sand", "Glass"), Ky("Messy Stone", "Stone"), ...YO.Bc.map((OO => Ky(OO, "Charcoal", 1, 4))), Ky("Wheat", "Bread", 1, 2), ...Uy.map(((OO, yO) => cy(OO, Ry[yO])))],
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
          recipes: [Ky("Iron Bar", "Iron Plate"), Ky("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Ky("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Ky("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Ky("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Ky("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Ky("Raw Gold", "Gold Grit", 3), Ky("Raw Voltite", "Voltite Dust", 3), Ky("Messy Stone", "Sand", 2), Ky("Gravel", "Sand", 2), Ky("Moonstone", "Moonstone Dust", 6), Ky("Raw Uranium", "Uranium Grit", 3), cy("Mossy Messy Stone", "Sand", 2), ...Fy],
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
          table: Vy
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Ky("Coal", "Diamond", 1, 24), Ky("Voltite Dust", "Moonstone", 1, 12)],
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
        ...zy.h
      },
      Gy = {
        Crusher: [Ky("Spent Pellet", "Glow Dust"), Ky("Wheat Seeds", "Biomass"), Ky("Wheat", "Biomass"), Ky("Dead Bush", "Biomass"), Ky("Dusk Moss", "Biomass"), Ky("Rotten Flesh", "Biomass"), Ky("Bone", "Biomass", 2)],
        "Shatter Mill": [Ky("Spent Pellet", "Glow Dust"), Ky("Wheat Seeds", "Biomass"), Ky("Wheat", "Biomass"), Ky("Dead Bush", "Biomass"), Ky("Dusk Moss", "Biomass"), Ky("Rotten Flesh", "Biomass"), Ky("Bone", "Biomass", 2), ...YO.Bc.map((OO => Ky(OO, "Biomass")))],
        Smelter: [Ky("Biomass", "Fertiliser", 2)],
        Press: [Ky("Coal", "Graphite", 1, 4)]
      },
      Zy = "Power Coupler",
      vy = "Advanced Coupler",
      Jy = "Nova Coupler",
      py = [{
        item: Zy,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: vy,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Jy,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const my = new Map;

    function jy(OO) {
      var yO, EO;
      return null !== (yO = null !== (EO = OO.fuelSlot) && void 0 !== EO ? EO : OO.couplerSlot) && void 0 !== yO ? yO : null
    }

    function sy(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!OO.couplable) throw new Error(`${OO.kind} takes no Power Coupler`);
      let EO = my.get(OO);
      EO || (EO = [], my.set(OO, EO));
      let kO = EO[yO];
      if (!kO) {
        var LO;
        const {
          divisor: zO,
          powerPerS: nO
        } = py[yO - 1], dO = OO.opMs / zO, BO = void 0 !== OO.fluidMade || void 0 !== OO.cryoMade ? OO.powerPerOp : nO * dO / 1e3;
        kO = {
          ...OO,
          fuelSlot: null,
          couplerSlot: null !== (LO = jy(OO)) && void 0 !== LO ? LO : void 0,
          opMs: dO,
          powerPerOp: BO,
          coupled: !0
        }, yO > 1 && (kO = {
          ...kO,
          couplerLevel: yO
        }), EO[yO] = kO
      }
      return kO
    }
    const oy = new Map;
    const iy = new Map;

    function ly(OO, yO) {
      if (null === yO || (EO = yO, !wy.includes(EO))) return OO;
      var EO;
      let kO = iy.get(yO);
      return kO || (kO = {
        ...OO,
        recipes: [by(yO)]
      }, iy.set(yO, kO)), kO
    }

    function Ty(OO) {
      return !0 === OO.synth
    }
    const uy = (OO, yO, EO, kO) => ({
        output: OO,
        outputAmount: yO,
        tier: EO,
        inputs: kO.map((OO => {
          let [yO, EO] = OO;
          return {
            item: yO,
            amount: EO
          }
        }))
      }),
      qy = Object.fromEntries([uy("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), uy("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), uy("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), uy("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), uy("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), uy("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), uy("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), uy("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), uy("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), uy("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), uy("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), uy("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), uy("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), uy("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), uy("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), uy("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), uy("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), uy("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), uy("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), uy("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), uy("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), uy("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), uy("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), uy("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), uy("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), uy("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), uy("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), uy("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), uy("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), uy("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((OO => [OO.output, OO]))),
      xy = new Map;

    function Ny(OO, yO) {
      let EO = fy[OO];
      if (yO.atomic && (EO = function(OO) {
          const yO = Gy[OO.kind];
          if (!yO) return OO;
          let EO = oy.get(OO.kind);
          if (!EO) {
            const kO = new Set(yO.map((OO => OO.input))),
              LO = OO.recipes.filter((OO => !kO.has(OO.input)));
            EO = {
              ...OO,
              recipes: [...LO, ...yO]
            }, oy.set(OO.kind, EO)
          }
          return EO
        }(EO)), EO.synth) return ly(EO, yO.taught);
      if (yO.coupled && EO.couplable) return sy(EO, yO.level);
      const kO = EO.inputSlots && null !== yO.taught ? qy[yO.taught] : void 0;
      if (!kO) return EO;
      const LO = `${OO}|${kO.output}`;
      let zO = xy.get(LO);
      return zO || (zO = {
        ...EO,
        bench: kO
      }, xy.set(LO, zO)), zO
    }
    const Iy = ["Diamond", "Moonstone"];

    function Yy(OO) {
      return new Set(OO.flatMap((OO => OO.bonus ? [OO.output, OO.bonus.item] : [OO.output])).filter((OO => !Iy.includes(OO))))
    }
    const Xy = Object.values(fy).flatMap((OO => OO.recipes));
    Yy(Xy.filter((OO => !0 !== OO.nuclear))), Yy([...Xy.filter((OO => !0 === OO.nuclear)), ...Object.values(Gy).flat()]);

    function ay(OO) {
      return null === OO.inputSlot && void 0 === OO.inputSlots && void 0 === OO.powerMade && void 0 === OO.fluidMade && !OO.treeCutter && void 0 === OO.table
    }

    function Cy(OO) {
      return !0 === OO.treeCutter
    }
    const Py = ["Voltite Cell"];

    function ry(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = OO.fuels) || void 0 === EO ? void 0 : EO.some((OO => Py.includes(OO)))) && void 0 !== yO && yO
    }
    const Wy = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(YO.Bc.map((OO => [OO, 8e3]))),
        ...Object.fromEntries(YO.Oc.map((OO => [OO, 2e3]))),
        "Voltite Cell": 12e4
      },
      Ay = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      ey = {
        "Uranium Deposit": 4e3
      };

    function Sy(OO) {
      var yO;
      return null !== (yO = Object.keys(Ay).find((yO => Ay[yO] === OO))) && void 0 !== yO ? yO : null
    }

    function My(OO) {
      return Dy.includes(OO)
    }

    function OE(OO) {
      return !0 !== OO.nuclear || dO()
    }
    var yE = EO(399);
    var EE = EO(12378),
      kE = EO(12310),
      LE = EO(12391),
      zE = EO(12371);
    const nE = "Reactor Controller",
      dE = "Reactor Port",
      BE = "Battery Cell",
      HE = ["fuel", "water", "waste"],
      QE = {
        fuel: dE,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      hE = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      VE = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      tE = "Reactor Frame",
      gE = "Reactor Glass",
      wE = {
        edge: [tE],
        cap: [gE, dE],
        wall: [gE, dE],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [nE]
      },
      bE = {
        edge: [BE],
        cap: [BE],
        wall: [BE],
        inside: [BE],
        ctrl: [BE]
      },
      DE = ["edge", "cap", "wall", "inside"],
      UE = ["Reactor Slag"];

    function RE(OO) {
      return UE.includes(KE(OO))
    }

    function KE(OO) {
      const yO = OO.indexOf("|");
      return yO < 0 ? OO : OO.slice(0, yO)
    }

    function cE(OO) {
      return KE(OO) === nE ? "reactor" : null
    }

    function FE(OO) {
      return KE(OO) !== dE ? null : OO.endsWith("|Water") ? "water" : OO.endsWith("|Waste") ? "waste" : "fuel"
    }

    function fE(OO) {
      const yO = FE(OO);
      return null === yO ? null : vE(QE[HE[(HE.indexOf(yO) + 1) % HE.length]], function(OO) {
        return OO.includes(GE)
      }(OO))
    }
    const GE = "|meta|rot1|Formed",
      ZE = new Set([tE, gE, dE]);

    function vE(OO, yO) {
      var EO;
      const kO = KE(OO);
      if (!ZE.has(kO)) return OO;
      if (kO !== dE) return yO ? kO + GE : kO;
      const LO = null !== (EO = FE(OO)) && void 0 !== EO ? EO : "fuel";
      return yO ? "fuel" === LO ? kO + GE : `${kO}${GE}|${"water"===LO?"Water":"Waste"}` : QE[LO]
    }

    function JE(OO, yO) {
      const EO = PE(OO, yO);
      if ("Air" === EO) return !1;
      const kO = "reactor" === OO ? wE : bE;
      return DE.some((OO => kO[OO].includes(EO))) || "reactor" === OO && UE.includes(EO)
    }

    function pE(OO) {
      return VE[OO]
    }

    function mE(OO) {
      var yO;
      return null !== (yO = hE[OO]) && void 0 !== yO ? yO : hE[1]
    }

    function jE(OO) {
      const [yO, , EO] = mE(OO);
      return [EO, 0, -yO]
    }

    function sE(OO, yO, EO, kO, LO, zO) {
      return {
        ctrl: [OO[0], OO[1], OO[2]],
        rot: hE[yO] ? yO : 1,
        w: EO,
        h: kO,
        d: LO,
        cu: zO[0],
        cv: zO[1]
      }
    }

    function oE(OO, yO) {
      return "reactor" === OO ? [Math.floor((yO - 1) / 2), 0] : [0, 0]
    }

    function iE(OO, yO, EO, kO, LO) {
      let zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO.rot;
      if (EO === OO.w && kO === OO.h && LO === OO.d && zO === OO.rot) return OO;
      const [nO] = oE(yO, OO.w);
      if (OO.cu === nO && OO.cv <= 1) return sE(OO.ctrl, zO, EO, kO, LO, oE(yO, EO));
      const dO = (OO, yO) => Math.max(1, Math.min(yO, OO));
      return sE(OO.ctrl, zO, EO, kO, LO, [dO(OO.cu, EO - 2), 0 === OO.cv ? 0 : dO(OO.cv, kO - 2)])
    }
    const lE = 11,
      TE = 2 * lE + 1;
    new Uint8Array(TE * TE * TE);

    function uE(OO) {
      return OO.w * OO.h * OO.d
    }

    function qE(OO) {
      const yO = jE(OO.rot);
      return [OO.ctrl[0] - yO[0] * OO.cu, OO.ctrl[1] - OO.cv, OO.ctrl[2] - yO[2] * OO.cu]
    }

    function xE(OO) {
      return OO.cv * OO.d * OO.w + OO.cu
    }

    function NE(OO, yO) {
      const EO = yO % OO.w,
        kO = Math.floor(yO / OO.w) % OO.d;
      return [EO, Math.floor(yO / (OO.w * OO.d)), kO]
    }

    function IE(OO, yO) {
      const [EO, kO, LO] = NE(OO, yO), zO = qE(OO), nO = mE(OO.rot), dO = jE(OO.rot);
      return [zO[0] + dO[0] * EO - nO[0] * LO, zO[1] + kO, zO[2] + dO[2] * EO - nO[2] * LO]
    }

    function YE(OO, yO) {
      const EO = qE(OO),
        kO = mE(OO.rot),
        LO = jE(OO.rot),
        zO = yO[0] - EO[0],
        nO = yO[2] - EO[2],
        dO = zO * LO[0] + nO * LO[2],
        BO = -(zO * kO[0] + nO * kO[2]),
        HO = yO[1] - EO[1];
      return dO < 0 || dO >= OO.w || HO < 0 || HO >= OO.h || BO < 0 || BO >= OO.d ? -1 : (HO * OO.d + BO) * OO.w + dO
    }

    function XE(OO, yO) {
      if (yO === xE(OO)) return "ctrl";
      const [EO, kO, LO] = NE(OO, yO), zO = 0 === kO || kO === OO.h - 1, nO = Number(0 === EO || EO === OO.w - 1) + Number(zO) + Number(0 === LO || LO === OO.d - 1);
      return nO >= 2 ? "edge" : 1 === nO ? zO ? "cap" : "wall" : "inside"
    }

    function aE(OO, yO) {
      const [EO, kO, LO] = NE(OO, yO);
      return 0 === EO || EO === OO.w - 1 || 0 === kO || kO === OO.h - 1 || 0 === LO || LO === OO.d - 1 ? -1 : ((kO - 1) * (OO.d - 2) + (LO - 1)) * (OO.w - 2) + (EO - 1)
    }

    function CE(OO, yO) {
      const EO = OO.w - 2,
        kO = OO.d - 2,
        LO = yO % EO + 1,
        zO = Math.floor(yO / EO) % kO + 1;
      return ((Math.floor(yO / (EO * kO)) + 1) * OO.d + zO) * OO.w + LO
    }

    function PE(OO, yO) {
      const EO = KE(yO);
      return "reactor" === OO && EO === nE ? tE : EO
    }

    function rE(OO, yO, EO) {
      const kO = "ctrl" === yO ? KE(EO) : PE(OO, EO);
      return ("reactor" === OO ? wE : bE)[yO].includes(kO) ? "ok" : "Air" === kO ? "missing" : JE(OO, EO) ? "wrong" : "blocked"
    }

    function WE(OO, yO) {
      return "battery" === OO ? BE : "inside" === yO ? null : function(OO, yO) {
        if ("inside" === yO || "ctrl" === yO || "battery" === OO) return null;
        return "edge" === yO ? tE : gE
      }(OO, yO)
    }
    const AE = {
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
      eE = "Collider",
      SE = "Laser",
      ME = "Star Alloy",
      Ok = "Glow Dust",
      yk = [eE, "_Collider Focus"];

    function Ek(OO) {
      return yk.indexOf(KE(OO))
    }

    function kk(OO) {
      return KE(OO) === SE
    }

    function Lk(OO) {
      return [
        [OO[0], OO[1], OO[2]],
        [OO[0], OO[1] + 1, OO[2]]
      ]
    }
    const zk = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function nk(OO, yO, EO) {
      const kO = zk[yO];
      return [OO[0] + kO[0] * EO, OO[1], OO[2] + kO[2] * EO]
    }

    function dk(OO, yO) {
      if (yO[1] !== OO[1]) return null;
      const EO = yO[0] - OO[0],
        kO = yO[2] - OO[2];
      if (0 !== EO === (0 !== kO)) return null;
      const LO = Math.abs(EO + kO);
      if (LO > AE.LASER_D) return null;
      return {
        dir: kO < 0 ? 0 : EO > 0 ? 1 : kO > 0 ? 2 : 3,
        qB: LO
      }
    }

    function Bk(OO, yO, EO) {
      const kO = yO => Math.abs(OO[0] - yO[0]) <= 1 && Math.abs(OO[1] - yO[1]) <= 1;
      return kO(yO) || kO(EO)
    }

    function Hk(OO, yO) {
      return function(OO, yO, EO, kO) {
        return [0, 1, 2, 3].map((LO => {
          for (let zO = 1; zO <= AE.LASER_D; zO++) {
            const nO = nk(OO, LO, zO);
            if (Bk([nO[0], nO[2]], yO, EO) || !kO(nO)) return !1
          }
          return !0
        }))
      }(Lk(OO)[1], yO.spawnXZ, yO.coreXZ, (OO => OO[1] >= EE.k && OO[1] < EE.k + EE.o && OO[0] >= yO.minXZ[0] && OO[0] <= yO.maxXZ[0] && OO[2] >= yO.minXZ[1] && OO[2] <= yO.maxXZ[1]))
    }
    const Qk = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function hk(OO) {
      return Math.max(48 + 16 * OO, DO(OO).machineAllowance)
    }
    const Vk = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function tk(OO) {
      const yO = OO.split("|")[0];
      return Vk.includes(yO) ? "Solar Panel" : yO === LE.e ? "Fluid Pipe" : Ek(yO) >= 0 ? "Collider" : (EO = yO, Qk.includes(EO) ? yO : null);
      var EO
    }
    const gk = "buildAFactory2Game:solarPanelDescription";
    const wk = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function bk(OO, yO) {
      var EO;
      return null !== (EO = wk.find((EO => {
        var kO;
        return (null !== (kO = OO.level(EO)) && void 0 !== kO ? kO : 0) >= yO
      }))) && void 0 !== EO ? EO : null
    }
    const Dk = "buildAFactory2Game:";
    let Uk = null;
    const Rk = {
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
      Kk = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      ck = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Fk = {
        "Loot Chest": `${Dk}lookRuinChestName`
      };

    function fk(OO, yO) {
      var EO, kO, LO;
      let zO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yO;
      if ("Solar Panel" === tk(yO)) return {
        name: (0, YO.zd)(OO.displayName("Solar Panel")),
        detail: gk,
        detailItem: null
      };
      const nO = yO.endsWith(" Ore"),
        BO = (Uk ??= new Set([...Object.keys((0, kE.j)()), ...Object.keys((0, LE.s)())].map((OO => OO.split("|")[0]))), Uk).has(yO),
        HO = nO || BO ? null : function(OO) {
          var yO;
          return OO.endsWith(" Log") && !OO.startsWith("Barkless ") ? "lookLog" : OO.endsWith(" Sapling") ? "lookSapling" : OO.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (yO = Rk[OO]) && void 0 !== yO ? yO : null
        }(yO);
      if (!OO.isBlock(yO) || !nO && !BO && null === HO) return null;
      const QO = null !== (EO = Fk[yO]) && void 0 !== EO ? EO : (0, YO.Db)(yO, null !== (kO = OO.displayName(zO)) && void 0 !== kO ? kO : OO.displayName(yO));
      if (null !== HO) return {
        name: QO,
        detail: `${Dk}${HO}`,
        detailItem: null
      };
      const hO = null !== (LO = Kk[yO]) && void 0 !== LO ? LO : dO() ? ck[yO] : void 0;
      if (BO && void 0 !== hO) return {
        name: QO,
        detail: `${Dk}${hO}`,
        detailItem: null
      };
      const VO = Ay[yO];
      if (void 0 !== VO) return {
        name: QO,
        detail: `${Dk}lookDeposit`,
        detailItem: (0, YO.Db)(VO, OO.displayName(VO))
      };
      const tO = OO.harvestLevel(yO);
      if (nO && "rock" === OO.harvestType(yO) && 0 !== tO) {
        const yO = bk(OO, null !== tO && void 0 !== tO ? tO : 0);
        if (yO === wk[0]) return {
          name: QO,
          detail: `${Dk}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== yO) return {
          name: QO,
          detail: `${Dk}lookPickaxe`,
          detailItem: (0, YO.Db)(yO, OO.displayName(yO))
        }
      }
      return {
        name: QO,
        detail: (0, YO.zd)(OO.description(yO)),
        detailItem: null
      }
    }

    function Gk(OO) {
      return OO < EE.k - 24
    }
    const Zk = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const vk = "Wrench",
      Jk = "Nova Wrench";

    function pk(OO) {
      return OO === vk || OO === Jk
    }
    const mk = [...EE.M, "Belt Lift", "Belt Drop"];
    const jk = ["Belt Lift", "Belt Drop"],
      sk = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function ik(OO) {
      return OO.split("|")[0]
    }

    function lk(OO) {
      const yO = /\|rot(\d)/.exec(OO);
      return yO ? Number(yO[1]) : 1
    }

    function Tk(OO) {
      return OO % 4 + 1
    }

    function uk(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === yO && "" === EO ? OO : `${OO}|meta|rot${yO}${EO}`
    }

    function qk(OO) {
      return ik(OO) === EE.z ? (0, EE.U)(OO) ? "gateRight" : "gateLeft" : (0, EE.X)(OO)
    }

    function xk(OO) {
      const yO = ik(OO),
        EO = lk(OO);
      if (EE.M.includes(yO)) return (0, EE.N)(yO, Tk(EO), null);
      if (yO === EE.g) return (0, EE.ab)(Tk(EO), (0, EE.V)(OO));
      if (yO === EE.C) {
        const kO = sk[(0, EE.X)(OO)];
        return null === kO ? uk(yO, Tk(EO)) : uk(yO, EO, EE.G[kO])
      }
      return yO === EE.z ? (0, EE.U)(OO) ? uk(yO, Tk(EO)) : uk(yO, EO, EE.j) : zE.b.includes(yO) && !jk.includes(yO) || My(yO) ? uk(yO, Tk(EO)) : null
    }

    function Nk(OO) {
      return zE.b.includes(OO) || My(OO) || null !== tk(OO)
    }

    function Ik(OO) {
      return "Solar Panel" === tk(OO)
    }
    const Yk = "buildAFactory2Game:",
      Xk = {
        leftFront: `${Yk}lookSplitDetail_leftFront`,
        frontRight: `${Yk}lookSplitDetail_frontRight`,
        gateRight: `${Yk}lookGateDetail_gateRight`
      };

    function ak(OO, yO) {
      var EO;
      let kO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const LO = qk(OO),
        zO = null === LO ? null : `${Yk}${LO.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${LO}`,
        nO = null === LO ? null : null !== (EO = Xk[LO]) && void 0 !== EO ? EO : null;
      if (pk(yO) && kO) {
        const EO = ik(OO);
        return yO === Jk && dO() && function(OO) {
          return mk.includes(ik(OO))
        }(OO) ? {
          mode: zO,
          detail: nO,
          next: `${Yk}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: zO,
          detail: nO,
          next: Nk(EO) && !Ik(EO) ? `${Yk}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const BO = pk(yO) ? xk(OO) : null;
      if (null === BO) return {
        mode: zO,
        detail: nO,
        next: null,
        nextState: null
      };
      const HO = qk(BO);
      return null === HO || lk(BO) !== lk(OO) ? {
        mode: zO,
        detail: nO,
        next: `${Yk}lookWrenchTurn`,
        nextState: null
      } : {
        mode: zO,
        detail: nO,
        next: `${Yk}lookWrenchNext`,
        nextState: `${Yk}lookWrenchState_${HO}`
      }
    }
    const Ck = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Pk = "Arc Caster",
      rk = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Wk = (Object.values(rk), "Jet Chestplate"),
      Ak = "Nova Jet Chestplate",
      ek = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Sk = Object.values(ek);

    function Mk(OO, yO, EO) {
      return Math.min(function(OO) {
        return dO() && hO(OO) >= 5 ? 20 : 10
      }(EO), Math.floor(function(OO, yO) {
        return Math.max(0, OO) + (dO() ? Math.max(0, yO) : 0)
      }(OO, yO) / 5))
    }

    function OL(OO, yO, EO) {
      const kO = Mk(yO, EO, OO),
        LO = hO(OO),
        zO = (LO >= 3 ? 55 : LO >= 1 ? 50 : OO >= 8 ? 45 : 30) + kO,
        nO = Math.max(100 + kO, 2 * zO);
      return {
        arcDamage: zO,
        arcPierce: OO >= 7 ? 2 : 1,
        arcChain: OO >= 10,
        barrierMax: (LO >= 4 ? 100 : LO >= 2 ? 90 : OO >= 9 ? 80 : OO >= 6 ? 60 : 40) + 5 * kO,
        barrierRegenPerS: LO >= 5 ? 20 : OO >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * kO,
        novaShieldRegenPerS: 32,
        bladeDamage: nO,
        bladePunch: Math.round(.5 * nO),
        forgeRank: kO
      }
    }
    const yL = {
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
    var EL = EO(41500),
      kL = EO(4119),
      LL = EO(4114),
      zL = EO(21),
      nL = EO(1962),
      dL = EO(1235),
      BL = EO(1245),
      HL = EO(1230),
      QL = EO.n(HL);

    function hL(OO) {
      return !0 === OO.field
    }
    const VL = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function tL(OO) {
      return VL.has(OO) ? `buildAFactory2Game:itemPlural_${(0,YO.ud)(OO)}` : null
    }
    var gL = EO(1358),
      wL = EO(1674),
      bL = EO(2574),
      DL = EO(2391),
      UL = EO(1700),
      RL = EO(41492),
      KL = EO(24),
      cL = EO(41487),
      FL = EO(45172);
    const fL = "baf2QuestView",
      GL = "baf2PlayerY",
      ZL = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class vL {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = OO, this.view = {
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
      set(OO, yO) {
        var EO, kO, LO, zO, nO, dO, BO, HO;
        const QO = JSON.stringify(OO.baf2QuestName) === JSON.stringify(this.view.name),
          hO = new Set(this.view.rows.filter((OO => OO.done)).map((OO => OO.id))),
          VO = new Set(this.view.rows.filter((OO => OO.justFinished)).map((OO => OO.id))),
          tO = OO.baf2QuestSide,
          gO = null !== tO && !0 === OO.baf2QuestSideFocus;
        let wO = !1,
          bO = 0;
        const DO = OO.baf2QuestSteps.map((OO => {
            const yO = lL(OO, ZL.has(OO[0]) ? OO[0] : "" + bO++),
              EO = QO && yO.done && !hO.has(yO.id);
            return yO.justFinished = EO || QO && yO.done && VO.has(yO.id), wO ||= EO, yO
          })),
          UO = iL(DO);
        UO >= 0 && !gO && (DO[UO].current = !0);
        const RO = !QO && null !== OO.baf2QuestName,
          KO = JSON.stringify(tO && [tO[0], tO[1]]),
          cO = KO === JSON.stringify(null !== (EO = null === (kO = this.view.side) || void 0 === kO ? void 0 : kO.name) && void 0 !== EO ? EO : null),
          FO = null !== tO && !this.sidesSeen.has(KO);
        FO && this.sidesSeen.add(KO), this.serverTutorial = null !== (LO = OO.baf2QuestTutorial) && void 0 !== LO ? LO : "on", (null !== (zO = OO.baf2QuestTutorialSeq) && void 0 !== zO ? zO : 0) >= this.pickSeq && this.endPick();
        const fO = !QO || !cO || OO.baf2QuestTier !== this.view.tier;
        this.view = {
          name: OO.baf2QuestName,
          rows: DO,
          reward: OO.baf2QuestReward,
          goal: OO.baf2QuestGoal,
          pulse: this.view.pulse + (wO || RO ? 1 : 0),
          itemNames: yO,
          side: tO && {
            name: [tO[0], tO[1]],
            row: {
              ...lL(tO[2], "side"),
              current: gO
            },
            goal: null !== (nO = tO[3]) && void 0 !== nO ? nO : null
          },
          sideCameUpAt: FO ? Date.now() : this.view.sideCameUpAt,
          tier: OO.baf2QuestTier,
          core: OO.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (dO = OO.baf2QuestAlso) && void 0 !== dO ? dO : [],
          depth: null !== (BO = OO.baf2QuestDepth) && void 0 !== BO ? BO : null,
          tutorial: null !== (HO = this.pickedTutorial) && void 0 !== HO ? HO : this.serverTutorial,
          tutorialKnown: !0
        }, this.Bh(), wO && this.scheduleClear(), fO && this.requestBook()
      }
      setTutorial(OO) {
        return this.endPick(), this.pickedTutorial = OO, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Bh()
        }), FL.e), this.view = {
          ...this.view,
          tutorial: OO
        }, this.Bh(), this.pickSeq
      }
      onPlayerY(OO) {
        const yO = Math.floor(OO);
        yO !== this.playerY && (this.playerY = yO, this.view.depth && KL.l.Bh(GL, yO))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(OO) {
        this.view = {
          ...this.view,
          chapters: OO.baf2BookChapters
        }, this.Bh()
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
            rows: this.view.rows.map((OO => OO.justFinished ? {
              ...OO,
              justFinished: !1
            } : OO))
          }, this.Bh()
        }), 2400)
      }
      Bh() {
        KL.l.Bh(fL, this.view, !0)
      }
    }

    function JL(OO, yO) {
      return OO.sideCameUpAt > 0 && yO - OO.sideCameUpAt < 2400
    }

    function pL(OO) {
      return (null === OO.name || mL(OO)) && null === OO.side && null !== OO.chapters
    }

    function mL(OO) {
      var yO;
      return "quest_forgeOngoing" === (null === (yO = OO.name) || void 0 === yO ? void 0 : yO[0])
    }

    function jL(OO) {
      return OO.filter((OO => !ZL.has(OO.key)))
    }

    function sL(OO) {
      return OO.key.startsWith("stepCraft")
    }

    function oL(OO, yO) {
      const EO = new Set,
        kO = OO.side ? [...OO.rows, OO.side.row] : OO.rows;
      for (const zO of kO)
        if (!zO.done) {
          !zO.item || yO && !sL(zO) || EO.add(zO.item);
          for (const [OO, yO, kO] of null !== (LO = zO.chips) && void 0 !== LO ? LO : []) {
            var LO;
            yO < kO && EO.add(OO)
          }
        } return EO
    }

    function iL(OO) {
      const yO = OO.findIndex((OO => !OO.done && !OO.away));
      return yO >= 0 ? yO : OO.findIndex((OO => !OO.done))
    }

    function lL(OO, yO) {
      let [EO, kO, LO, zO, nO, dO, BO, HO, QO, hO] = OO;
      return {
        id: yO,
        key: EO,
        params: kO,
        item: LO,
        amount: zO,
        total: nO,
        done: dO,
        chips: null !== BO && void 0 !== BO ? BO : null,
        current: !1,
        away: !0 === HO,
        madeFor: null !== QO && void 0 !== QO ? QO : [],
        also: null !== hO && void 0 !== hO ? hO : [],
        justFinished: !1
      }
    }
    const TL = "baf2QuestItems",
      uL = new Set;
    let qL = new Set,
      xL = null;

    function NL(OO) {
      var yO;
      const EO = mO(OO.tutorial),
        kO = EO ? oL(OO, !0) : uL;
      "inventory" === (null === (yO = dL.c.topDialog()) || void 0 === yO ? void 0 : yO.menu) ? (xL = null, (0, cL.s)(kO)) : xL = kO;
      const LO = EO ? oL(OO, !1) : uL;
      (0, RL.c)(LO, qL) || (qL = LO, KL.l.Bh(TL, qL))
    }

    function IL() {
      const OO = KL.l.subscribe(fL, NL),
        yO = KL.l.subscribe("appManagerUpdated|menuStack", (OO => {
          "inventory" === (0, BL.r)(OO) && (() => {
            if (xL) {
              const OO = xL;
              xL = null, (0, cL.s)(OO)
            }
          })()
        }));
      return () => {
        KL.l.unsubscribe(OO), KL.l.unsubscribe(yO)
      }
    }

    function YL() {
      return (0, UL.d)(TL, (() => qL))
    }
    var XL = EO(65306);
    const aL = [{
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

    function CL(OO, yO) {
      return [`Deposit Seed (${OO})`, {
        item: Ay[`${OO} Deposit`],
        amount: yO
      }]
    }
    const PL = Object.fromEntries([CL("Coal", 8), CL("Iron", 8), CL("Copper", 8), CL("Gold", 6), CL("Voltite", 4), CL("Uranium", 4)]),
      rL = "Relay Coil",
      WL = new Map;

    function AL(OO) {
      let yO = WL.get(OO);
      if (!yO) {
        const EO = Math.max(1, OO);
        yO = aL.filter((OO => {
          var yO;
          return EO >= OO.fromTier && EO <= (null !== (yO = OO.untilTier) && void 0 !== yO ? yO : 1 / 0)
        })).map((OO => OO.later && EO >= OO.later.tier ? {
          ...OO,
          weight: OO.later.weight
        } : OO)), WL.set(OO, yO)
      }
      return yO
    }

    function eL(OO) {
      return AL(OO).some((OO => {
        let {
          item: yO
        } = OO;
        return yO === rL
      }))
    }

    function SL(OO) {
      return OO.startsWith("Deposit Seed (")
    }

    function ML(OO, yO) {
      const EO = AL(OO);
      return yO ? EO.filter((OO => yO(OO.item))) : EO
    }

    function Oz(OO) {
      return OO.reduce(((OO, yO) => OO + yO.weight), 0)
    }

    function yz(OO, yO) {
      const EO = ML(OO, yO),
        kO = Oz(EO);
      return EO.map((OO => ({
        find: OO,
        chance: OO.weight / kO
      })))
    }
    const Ez = 6e4,
      kz = new Intl.NumberFormat("en-US");

    function Lz(OO, yO) {
      const EO = OO >= 10 ? Math.round(OO) : Math.round(10 * OO) / 10;
      return 0 === EO ? "0" : `${yO}${kz.format(EO)}`
    }

    function zz(OO) {
      return OO < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? kz.format(OO) : OO < 1e6 ? `${OO<1e5?Math.floor(OO/100)/10:Math.floor(OO/1e3)}k` : Math.floor(OO / 1e5) / 10 + "M"
    }

    function nz(OO) {
      return OO < 0 ? "\u2212" + -OO : String(OO)
    }

    function dz(OO, yO) {
      const EO = Math.max(1, Math.round(yO));
      if (EO < 60) return OO("buildAFactory2Game:durationSeconds", {
        seconds: String(EO)
      });
      const kO = Math.round(EO / 60);
      if (kO < 60) return OO("buildAFactory2Game:durationMinutes", {
        minutes: String(kO)
      });
      const LO = String(Math.floor(kO / 60));
      return kO % 60 === 0 ? OO("buildAFactory2Game:durationWholeHours", {
        hours: LO
      }) : OO("buildAFactory2Game:durationHours", {
        hours: LO,
        minutes: String(kO % 60)
      })
    }
    var Bz = EO(65312),
      Hz = EO(1265);

    function Qz(OO, yO) {
      return null !== OO && OO > yO + 1
    }

    function hz(OO) {
      const yO = 100 * OO;
      return String(yO <= 0 || yO >= 1 ? Math.round(yO) : Math.max(.1, Math.round(10 * yO) / 10))
    }

    function Vz(OO) {
      let {
        item: yO,
        amount: EO
      } = OO;
      return (0, Hz.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Hz.jsx)(bL.c, {
            itemName: yO,
            amount: 0
          })
        }), EO > 1 && (0, Hz.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", EO]
        })]
      })
    }

    function tz(OO) {
      let {
        label: yO,
        names: EO
      } = OO;
      const [LO, zO] = (0, kO.useState)(!1), nO = EO.join(" / ");
      return (0, Hz.jsxs)(Hz.Fragment, {
        children: [(0, Hz.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: nO,
          "aria-expanded": LO,
          onClick: () => {
            zO(!LO)
          },
          children: yO
        }), LO && (0, Hz.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: nO
        })]
      })
    }

    function gz(OO) {
      let {
        tier: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)(), {
        key: kO,
        params: LO
      } = tO(yO, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), zO = EO(`buildAFactory2Game:${kO}`, LO);
      return (0, Hz.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Hz.jsx)(wL.c, {
          name: "lock"
        }), zO]
      })
    }
    const wz = (0, kO.createContext)(null);

    function bz() {
      const {
        t: OO
      } = (0, gL.B)(), yO = (0, kO.useContext)(wz);
      return (0, kO.useEffect)((() => null === yO || void 0 === yO ? void 0 : yO()), [yO]), (0, Hz.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: OO("buildAFactory2Game:recipeForQuest"),
        "aria-label": OO("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Dz(OO) {
      let {
        title: yO,
        count: EO,
        children: LO,
        startOpen: zO = !0
      } = OO;
      const {
        t: nO
      } = (0, gL.B)(), [dO, BO] = (0, kO.useState)((() => zO && !(0, Bz.b)())), [HO, QO] = (0, kO.useState)(0), hO = (0, kO.useCallback)((() => (QO((OO => OO + 1)), () => {
        QO((OO => OO - 1))
      })), []);
      return (0, Hz.jsxs)("div", {
        className: QL()("Baf2Recipes", {
          Open: dO
        }),
        children: [(0, Hz.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            BO(!dO)
          },
          "aria-expanded": dO,
          children: [nO("buildAFactory2Game:recipesToggle", {
            title: yO,
            count: String(EO)
          }), (0, Hz.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: dO ? "\u25be" : "\u25b8"
          })]
        }), dO && (0, Hz.jsxs)(wz.Provider, {
          value: hO,
          children: [(0, Hz.jsx)("ul", {
            className: "Baf2RecipeList",
            children: LO
          }), HO > 0 && (0, Hz.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Hz.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), nO("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Uz = "buildAFactory2Game:",
      Rz = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Kz = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      cz = {
        "Uranium Grit": zO,
        "Raw Uranium": zO
      };

    function Fz(OO) {
      var yO;
      return null !== (yO = cz[OO]) && void 0 !== yO ? yO : Math.max(ky(OO), Kz[OO] ? ky(Kz[OO]) : 1, function(OO) {
        const yO = LO.findIndex((yO => yO.cost.some((yO => yO.item === OO))));
        return yO > zO ? yO : 1
      }(OO))
    }

    function fz(OO, yO) {
      return Gz(yO) ? Fz(yO) : function(OO) {
        if (Rz.has(OO)) return 1;
        const yO = LO.findIndex((yO => yO.newDeposits.some((yO => {
          let {
            block: EO
          } = yO;
          return EO === OO
        }))));
        return yO < 0 ? 1 : yO + 1
      }(OO)
    }

    function Gz(OO) {
      return OO in cz || hO(Fz(OO)) > 0
    }

    function Zz(OO, yO) {
      return Ny(OO, {
        coupled: !1,
        taught: null,
        atomic: dO() && yO >= 11
      }).recipes
    }

    function vz(OO, yO) {
      const EO = VO(OO, yO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hO(OO) > 0);
      return "open" === EO || "locked" === EO
    }

    function Jz(OO, yO) {
      return OO.map(((OO, EO) => ({
        value: OO,
        idx: EO,
        tier: yO(OO)
      }))).sort(((OO, yO) => OO.tier - yO.tier || OO.idx - yO.idx)).map((OO => {
        let {
          value: yO
        } = OO;
        return yO
      }))
    }

    function pz(OO, yO, EO) {
      const kO = VO(OO, yO);
      if ("hidden" === kO || "open" === kO) return null;
      if ("teaser" === kO) return {
        tag: {
          translationKey: `${Uz}${EO?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Uz}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const LO = tO(OO, {
          tier: EO ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        zO = tO(OO, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Uz}${LO.key}`,
          params: LO.params
        },
        reason: {
          translationKey: `${Uz}${zO.key}`,
          params: zO.params
        }
      }
    }

    function mz(OO) {
      return !SL(OO)
    }

    function jz(OO) {
      let {
        seconds: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)();
      return (0, Hz.jsx)(Dz, {
        title: EO("buildAFactory2Game:recipesCuts", {
          seconds: yO
        }),
        count: 1,
        children: (0, Hz.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Hz.jsx)(Vz, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Hz.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Hz.jsx)(Vz, {
            item: "Maple Log",
            amount: 1
          }), (0, Hz.jsx)("span", {
            className: "Baf2RecipeName",
            children: EO("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function sz(OO) {
      let {
        fertilised: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)();
      return (0, Hz.jsxs)(Dz, {
        title: EO("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Hz.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Hz.jsx)(Vz, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Hz.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Hz.jsx)(Vz, {
            item: "Wheat",
            amount: 1
          }), (0, Hz.jsx)(Vz, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Hz.jsx)("span", {
            className: "Baf2RecipeName",
            children: EO("buildAFactory2Game:recipeField")
          })]
        }), (0, Hz.jsxs)("li", {
          className: QL()("Baf2Recipe", {
            InUse: yO
          }),
          children: [(0, Hz.jsx)(Vz, {
            item: "Fertiliser",
            amount: 1
          }), (0, Hz.jsx)("span", {
            className: "Baf2RecipeName",
            children: EO("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function oz(OO) {
      let {
        tier: yO,
        seconds: EO
      } = OO;
      const {
        t: kO
      } = (0, gL.B)(), LO = function(OO) {
        return OO >= 5 ? ty : Vy
      }(yO);
      return (0, Hz.jsx)(Dz, {
        title: kO("buildAFactory2Game:recipesBringsUp", {
          seconds: EO
        }),
        count: LO.length,
        children: LO.map((OO => {
          let {
            item: yO,
            chance: EO
          } = OO;
          return (0, Hz.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Hz.jsx)(Vz, {
              item: yO,
              amount: 1
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, XL.h)(kO, yO)
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: kO("buildAFactory2Game:recipeChance", {
                percent: hz(EO)
              })
            })]
          }, yO)
        }))
      })
    }

    function iz(OO) {
      let {
        tier: yO,
        seconds: EO,
        noSeeds: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), zO = YL(), nO = yz(yO, kO ? mz : void 0), dO = kO && yz(yO).length > nO.length, BO = eL(yO);
      return (0, Hz.jsxs)(Dz, {
        title: LO("buildAFactory2Game:recipesRecycles", {
          seconds: EO
        }),
        count: nO.length,
        children: [nO.map((OO => {
          let {
            find: yO,
            chance: EO
          } = OO;
          return (0, Hz.jsxs)("li", {
            className: "Baf2Recipe",
            children: [zO.has(yO.item) && (0, Hz.jsx)(bz, {}), (0, Hz.jsx)(Vz, {
              item: yO.item,
              amount: yO.amount
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, XL.h)(LO, yO.item)
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: LO("buildAFactory2Game:recipeChance", {
                percent: hz(EO)
              })
            })]
          }, yO.item)
        })), dO && (0, Hz.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Hz.jsx)("span", {
            className: "Baf2RecipeName",
            children: LO("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), BO && (0, Hz.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Hz.jsx)("span", {
            className: "Baf2RecipeName",
            children: LO("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function lz(OO) {
      let {
        tier: yO,
        seconds: EO
      } = OO;
      const {
        t: kO
      } = (0, gL.B)(), LO = Object.entries(PL).filter((OO => {
        let [, {
          item: EO
        }] = OO;
        return vz(Fz(EO), yO, Gz(EO))
      }));
      return (0, Hz.jsx)(Dz, {
        title: kO("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: EO
        }),
        count: LO.length,
        children: LO.map((OO => {
          let [yO, {
            item: EO,
            amount: LO
          }] = OO;
          return (0, Hz.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Hz.jsx)(Vz, {
              item: yO,
              amount: 1
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Hz.jsx)(Vz, {
              item: EO,
              amount: LO
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, XL.h)(kO, EO)
            })]
          }, yO)
        }))
      })
    }

    function Tz(OO) {
      let {
        tier: yO,
        seconds: EO
      } = OO;
      const {
        t: kO
      } = (0, gL.B)(), LO = YL(), zO = Jz(Object.entries(Ay).filter((OO => {
        let [EO, kO] = OO;
        return vz(fz(EO, kO), yO, Gz(kO))
      })), (OO => {
        let [yO, EO] = OO;
        return fz(yO, EO)
      }));
      return (0, Hz.jsx)(Dz, {
        title: kO("buildAFactory2Game:recipesDigs", {
          seconds: EO
        }),
        count: zO.length,
        children: zO.map((OO => {
          let [EO, zO] = OO;
          const nO = fz(EO, zO),
            dO = nO > yO ? nO : null,
            BO = ey[EO],
            HO = null === dO && LO.has(zO);
          return (0, Hz.jsxs)("li", {
            className: QL()("Baf2Recipe", {
              Locked: null !== dO,
              Far: Qz(dO, yO)
            }),
            children: [HO && (0, Hz.jsx)(bz, {}), (0, Hz.jsx)(Vz, {
              item: EO,
              amount: 1
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Hz.jsx)(Vz, {
              item: zO,
              amount: 1
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, XL.h)(kO, zO)
            }), void 0 !== BO && (0, Hz.jsx)("span", {
              className: "Baf2RecipeMore",
              children: kO("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / BO)
              })
            }), null !== dO && (0, Hz.jsx)(gz, {
              tier: dO
            })]
          }, EO)
        }))
      })
    }

    function uz(OO) {
      var yO;
      let {
        def: EO,
        seconds: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)();
      return (0, Hz.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Hz.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (yO = EO.fuels) && void 0 !== yO ? yO : []).map((OO => (0, Hz.jsx)(Vz, {
            item: OO,
            amount: 1
          }, OO))), (0, Hz.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Hz.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Hz.jsx)(wL.c, {
              name: "bolt"
            }), LO("buildAFactory2Game:recipePower", {
              power: Ly(EO.powerMade),
              seconds: kO
            })]
          })]
        })
      })
    }

    function qz(OO) {
      let {
        def: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)();
      return (0, Hz.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Hz.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Hz.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Hz.jsx)(wL.c, {
              name: "bolt"
            }), EO("buildAFactory2Game:recipeMixer", {
              cryo: Lz((0, zy.E)(yO, yO.cryoMade), "")
            })]
          })
        })
      })
    }

    function xz(OO) {
      let {
        def: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)();
      return (0, Hz.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Hz.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Hz.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Hz.jsx)(wL.c, {
              name: "bolt"
            }), EO("buildAFactory2Game:recipeCondenser", {
              power: Lz((0, zy.E)(yO, yO.powerPerOp), ""),
              water: Lz((0, zy.E)(yO, yO.fluidMade), "")
            })]
          })
        })
      })
    }

    function Nz(OO) {
      let {
        kind: yO,
        def: EO,
        input: kO,
        tier: LO,
        noSeeds: zO = !1
      } = OO;
      const nO = String(EO.opMs / 1e3);
      return Cy(EO) ? (0, Hz.jsx)(jz, {
        seconds: nO
      }) : EO.field ? (0, Hz.jsx)(sz, {
        fertilised: null !== kO
      }) : EO.table ? (0, Hz.jsx)(oz, {
        tier: LO,
        seconds: nO
      }) : EO.recycles ? (0, Hz.jsxs)(Hz.Fragment, {
        children: [(0, Hz.jsx)(iz, {
          tier: LO,
          seconds: nO,
          noSeeds: zO
        }), (0, Hz.jsx)(lz, {
          tier: LO,
          seconds: nO
        })]
      }) : ay(EO) ? (0, Hz.jsx)(Tz, {
        tier: LO,
        seconds: nO
      }) : void 0 !== EO.fluidMade ? (0, Hz.jsx)(xz, {
        def: EO
      }) : void 0 !== EO.cryoMade ? (0, Hz.jsx)(qz, {
        def: EO
      }) : void 0 !== EO.powerMade ? (0, Hz.jsx)(uz, {
        def: EO,
        seconds: nO
      }) : (0, Hz.jsx)(Iz, {
        kind: yO,
        input: kO,
        tier: LO,
        seconds: nO
      })
    }

    function Iz(OO) {
      let {
        kind: yO,
        input: EO,
        tier: kO,
        seconds: LO
      } = OO;
      const {
        t: zO
      } = (0, gL.B)(), nO = YL(), dO = Jz(function(OO) {
        const yO = new Map;
        for (const LO of OO) {
          var EO, kO;
          const OO = [LO.output, LO.outputAmount, LO.inputAmount, null === (EO = LO.bonus) || void 0 === EO ? void 0 : EO.item, null === (kO = LO.bonus) || void 0 === kO ? void 0 : kO.chance].join("|"),
            zO = yO.get(OO);
          zO ? zO.inputs.push(LO.input) : yO.set(OO, {
            inputs: [LO.input],
            inputAmount: LO.inputAmount,
            output: LO.output,
            outputAmount: LO.outputAmount,
            bonus: LO.bonus
          })
        }
        return [...yO.values()]
      }(Zz(yO, kO).filter(OE)), (OO => Fz(OO.output))).filter((OO => vz(Fz(OO.output), kO, Gz(OO.output))));
      return (0, Hz.jsx)(Dz, {
        title: zO("buildAFactory2Game:recipesEach", {
          seconds: LO
        }),
        count: dO.length,
        children: dO.map((OO => {
          const yO = null !== EO && OO.inputs.includes(EO),
            LO = OO.inputs.length > 3 ? [yO ? EO : OO.inputs[0]] : OO.inputs,
            dO = Fz(OO.output) > kO ? Fz(OO.output) : null,
            BO = null === dO && nO.has(OO.output);
          return (0, Hz.jsxs)("li", {
            className: QL()("Baf2Recipe", {
              InUse: yO,
              Locked: null !== dO,
              Far: Qz(dO, kO)
            }),
            children: [BO && (0, Hz.jsx)(bz, {}), LO.map(((yO, EO) => (0, Hz.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [EO > 0 && (0, Hz.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Hz.jsx)(Vz, {
                item: yO,
                amount: OO.inputAmount
              })]
            }, yO))), LO.length < OO.inputs.length && (0, Hz.jsx)(tz, {
              label: zO("buildAFactory2Game:recipeMore", {
                count: String(OO.inputs.length - LO.length)
              }),
              names: OO.inputs.filter((OO => !LO.includes(OO))).map((OO => (0, XL.h)(zO, OO)))
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Hz.jsx)(Vz, {
              item: OO.output,
              amount: OO.outputAmount
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, XL.h)(zO, OO.output)
            }), OO.bonus && (0, Hz.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [zO("buildAFactory2Game:recipeBonus", {
                percent: hz(OO.bonus.chance)
              }), (0, Hz.jsx)(Vz, {
                item: OO.bonus.item,
                amount: 1
              })]
            }), null !== dO && (0, Hz.jsx)(gz, {
              tier: dO
            })]
          }, `${OO.output}|${OO.inputs[0]}`)
        }))
      })
    }

    function Yz(OO) {
      let {
        taught: yO,
        tier: EO
      } = OO;
      const {
        t: kO
      } = (0, gL.B)(), LO = YL(), zO = Jz(Object.values(qy), (OO => OO.tier)).filter((OO => vz(OO.tier, EO)));
      return (0, Hz.jsx)(Dz, {
        title: kO("buildAFactory2Game:benchCanMake"),
        count: zO.length,
        startOpen: !1,
        children: zO.map((OO => {
          const zO = OO.tier > EO,
            nO = !zO && LO.has(OO.output);
          return (0, Hz.jsxs)("li", {
            className: QL()("Baf2Recipe", {
              InUse: OO.output === yO,
              Locked: zO,
              Far: Qz(zO ? OO.tier : null, EO)
            }),
            children: [nO && (0, Hz.jsx)(bz, {}), (0, Hz.jsx)(Vz, {
              item: OO.output,
              amount: OO.outputAmount
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, XL.h)(kO, OO.output)
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), OO.inputs.map((OO => (0, Hz.jsx)(Vz, {
              item: OO.item,
              amount: OO.amount
            }, OO.item))), zO && (0, Hz.jsx)(gz, {
              tier: OO.tier
            })]
          }, OO.output)
        }))
      })
    }
    var Xz, az, Cz, Pz, rz;
    const Wz = fy.Generator,
      Az = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      ez = 1e3 * (null !== (Xz = Wz.powerMade) && void 0 !== Xz ? Xz : 0) / Wz.opMs,
      Sz = Math.min(...(null !== (az = Wz.fuels) && void 0 !== az ? az : []).map((OO => Wy[OO]))) / 1e3,
      Mz = fy["Volt Engine"],
      On = 1e3 * (null !== (Cz = Mz.powerMade) && void 0 !== Cz ? Cz : 0) / Mz.opMs,
      yn = Wy[null !== (Pz = null === (rz = Mz.fuels) || void 0 === rz ? void 0 : rz[0]) && void 0 !== Pz ? Pz : ""] / 1e3;

    function En(OO) {
      let {
        item: yO,
        label: EO,
        value: kO,
        note: LO,
        dim: zO
      } = OO;
      return (0, Hz.jsxs)("li", {
        className: QL()("Baf2PowerRow", {
          Dim: zO
        }),
        children: [(0, Hz.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Hz.jsx)(bL.c, {
            itemName: yO,
            amount: 0
          })
        }), (0, Hz.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Hz.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: EO
          }), LO && (0, Hz.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: LO
          })]
        }), (0, Hz.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: kO
        })]
      })
    }

    function kn(OO, yO, EO, kO) {
      var LO;
      const zO = void 0 === kO ? fy[OO] : function(OO, yO) {
          if (null === yO) return OO;
          let EO = Oy.get(yO);
          return EO || (EO = {
            ...OO,
            powerPerOp: MO(OO, yO),
            farmMob: yO
          }, Oy.set(yO, EO)), EO
        }(fy[OO], kO),
        nO = yO && zO.couplable ? sy(zO, EO) : zO;
      return 1e3 * (null !== (LO = nO.powerPerOp) && void 0 !== LO ? LO : 0) / nO.opMs
    }

    function Ln(OO) {
      var yO, EO, kO, LO, zO, nO, dO, BO;
      let {
        message: HO
      } = OO;
      const {
        t: QO
      } = (0, gL.B)(), hO = (OO, yO) => QO("buildAFactory2Game:powerPerSecond", {
        rate: Lz(OO, yO)
      }), [VO, tO] = HO.baf2PowerGenerators, gO = HO.baf2PowerGeneratorFuel, wO = HO.baf2PowerSunPanels, bO = null !== (yO = HO.baf2PowerSunShare) && void 0 !== yO ? yO : 1, DO = HO.baf2PowerVaults, UO = HO.baf2PowerUsers, [RO, KO] = null !== (EO = HO.baf2PowerEngines) && void 0 !== EO ? EO : [0, 0], cO = null !== (kO = HO.baf2PowerEngineCells) && void 0 !== kO ? kO : 0, FO = null !== (LO = HO.baf2PowerPads) && void 0 !== LO ? LO : 0, fO = null !== (zO = HO.baf2PowerCharge) && void 0 !== zO ? zO : 0, [GO, ZO] = null !== (nO = HO.baf2PowerReactors) && void 0 !== nO ? nO : [0, 0], [vO, JO] = null !== (dO = HO.baf2PowerBatteries) && void 0 !== dO ? dO : [0, 0];
      let pO = QO("buildAFactory2Game:powerEngineCells", {
        amount: String(cO)
      });
      cO > 0 && KO > 0 && (pO = QO("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(cO),
        time: dz(QO, cO * yn / KO)
      }));
      let mO = QO("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(gO)
      });
      gO > 0 && tO > 0 && (mO = QO("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(gO),
        time: dz(QO, gO * Sz / tO)
      }));
      const jO = VO + RO + wO + GO;
      return (0, Hz.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Hz.jsxs)("section", {
          children: [(0, Hz.jsxs)("h3", {
            children: [QO("buildAFactory2Game:powerMaking"), (0, Hz.jsx)("span", {
              children: hO(HO.baf2PowerMadePerS, "+")
            })]
          }), (0, Hz.jsxs)("ul", {
            children: [0 === jO && (0, Hz.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: QO("buildAFactory2Game:powerNoMakers")
            }), VO > 0 && (0, Hz.jsx)(En, {
              item: "Generator",
              label: `${(0,XL.h)(QO,"Generator")} \xd7${VO}`,
              note: `${QO("buildAFactory2Game:powerRunning",{amount:String(tO)})} \xb7 ${mO}`,
              value: hO(tO * ez, "+"),
              dim: 0 === tO
            }), RO > 0 && (0, Hz.jsx)(En, {
              item: "Volt Engine",
              label: `${(0,XL.h)(QO,"Volt Engine")} \xd7${RO}`,
              note: `${QO("buildAFactory2Game:powerRunning",{amount:String(KO)})} \xb7 ${pO}`,
              value: hO(KO * On, "+"),
              dim: 0 === KO
            }), wO > 0 && (0, Hz.jsx)(En, {
              item: "Solar Panel",
              label: `${(0,XL.h)(QO,"Solar Panel")} \xd7${wO}`,
              note: QO(bO < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: hO(4 * wO * bO, "+")
            }), GO > 0 && (0, Hz.jsx)(En, {
              item: "Reactor Frame",
              label: `${QO("buildAFactory2Game:powerReactors")} \xd7${GO}`,
              note: QO("buildAFactory2Game:powerRunning", {
                amount: String(ZO)
              }),
              value: hO(null !== (BO = HO.baf2PowerReactorPerS) && void 0 !== BO ? BO : 0, "+"),
              dim: 0 === ZO
            })]
          })]
        }), (0, Hz.jsxs)("section", {
          children: [(0, Hz.jsxs)("h3", {
            children: [QO("buildAFactory2Game:powerStorage"), (0, Hz.jsx)("span", {
              children: Ly(HO.baf2PowerCap)
            })]
          }), (DO > 0 || vO > 0) && (0, Hz.jsxs)("ul", {
            children: [DO > 0 && (0, Hz.jsx)(En, {
              item: "Charge Vault",
              label: `${(0,XL.h)(QO,"Charge Vault")} \xd7${DO}`,
              value: `+${Ly(8e3*DO)}`
            }), vO > 0 && (0, Hz.jsx)(En, {
              item: "Battery Cell",
              label: `${QO("buildAFactory2Game:powerBatteries")} \xd7${vO}`,
              value: `+${Ly(JO)}`
            })]
          })]
        }), (0, Hz.jsxs)("section", {
          children: [(0, Hz.jsxs)("h3", {
            children: [QO("buildAFactory2Game:powerUsing"), (0, Hz.jsx)("span", {
              children: hO(HO.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Hz.jsxs)("ul", {
            children: [0 === UO.length && 0 === FO && 0 === fO && (0, Hz.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: QO("buildAFactory2Game:powerNoUsers")
            }), UO.map((OO => {
              let [yO, EO, kO, LO, zO = 1, nO] = OO, dO = EO ? QO(Az[zO - 1], {
                name: (0, XL.h)(QO, yO)
              }) : (0, XL.h)(QO, yO);
              return void 0 !== nO && (dO = QO("buildAFactory2Game:powerFarmName", {
                name: dO,
                mob: QO(AO(nO))
              })), (0, Hz.jsx)(En, {
                item: yO,
                label: `${dO} \xd7${kO}`,
                note: QO("buildAFactory2Game:powerRunning", {
                  amount: String(LO)
                }),
                value: LO > 0 ? hO(LO * kn(yO, EO, zO, nO), "\u2212") : QO("buildAFactory2Game:powerIdle"),
                dim: 0 === LO
              }, `${yO}|${EO}|${zO}|${nO}`)
            })), FO > 0 && (0, Hz.jsx)(En, {
              item: "Charging Pad",
              label: `${(0,XL.h)(QO,"Charging Pad")} \xd7${FO}`,
              value: QO("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), fO > 0 && (0, Hz.jsx)(En, {
              item: "Homestead Core",
              label: QO("buildAFactory2Game:powerCharge"),
              value: hO(fO, "\u2212")
            }), HO.baf2PowerStarved > 0 && (0, Hz.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Hz.jsx)(wL.c, {
                name: "triangle-exclamation"
              }), QO("buildAFactory2Game:powerStarved", {
                amount: String(HO.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var zn = EO(6501),
      nn = EO(1768),
      dn = EO(40989);
    class Bn extends dn.c {}

    function Hn(OO, yO) {
      const EO = () => {
          const EO = OO.get();
          if (!EO || !yO) return EO;
          const [kO, LO, zO] = EO.baf2PowerAt;
          return kO === yO[0] && LO === yO[1] && zO === yO[2] ? EO : null
        },
        [LO, zO] = (0, kO.useState)(EO);
      return (0, kO.useEffect)((() => (zO(EO()), OO.subscribe((() => {
        zO(EO())
      })))), [OO, ...null !== yO && void 0 !== yO ? yO : []]), LO
    }

    function Qn(OO) {
      return {
        stored: OO.baf2PowerStored,
        cap: OO.baf2PowerCap,
        madePerS: OO.baf2PowerMadePerS,
        usedPerS: OO.baf2PowerUsedPerS
      }
    }

    function hn(OO) {
      let {
        stored: yO,
        cap: EO
      } = OO;
      return (0, Hz.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Hz.jsx)("div", {
          style: {
            width: `${Math.min(100,100*yO/Math.max(1,EO))}%`
          }
        })
      })
    }

    function Vn(OO) {
      let {
        figures: yO,
        labelled: EO = !1
      } = OO;
      const {
        t: kO
      } = (0, gL.B)(), LO = yO.madePerS - yO.usedPerS, {
        text: zO,
        draining: nO
      } = function(OO, yO) {
        let {
          stored: EO,
          cap: kO,
          madePerS: LO,
          usedPerS: zO
        } = yO;
        const nO = LO - zO;
        return EO >= kO ? {
          text: OO("buildAFactory2Game:powerFull"),
          draining: !1
        } : nO > .05 ? {
          text: OO("buildAFactory2Game:powerFullIn", {
            time: dz(OO, (kO - EO) / nO)
          }),
          draining: !1
        } : nO < -.05 ? {
          text: OO("buildAFactory2Game:powerEmptyIn", {
            time: dz(OO, EO / -nO)
          }),
          draining: !0
        } : {
          text: OO("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(kO, yO);
      return (0, Hz.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Hz.jsx)(hn, {
          stored: yO.stored,
          cap: yO.cap
        }), (0, Hz.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Hz.jsx)("span", {
            children: kO(EO ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Ly(yO.stored),
              cap: Ly(yO.cap)
            })
          }), (0, Hz.jsxs)("span", {
            className: QL()("Baf2PowerNet", {
              Draining: nO
            }),
            children: [kO("buildAFactory2Game:powerPerSecond", {
              rate: Lz(Math.abs(LO), LO < 0 ? "\u2212" : "+")
            }), " \xb7 ", zO]
          })]
        })]
      })
    }

    function tn(OO) {
      let {
        stored: yO,
        cap: EO,
        rates: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)();
      return kO ? (0, Hz.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Hz.jsx)(Vn, {
          figures: {
            stored: yO,
            cap: EO,
            madePerS: kO[0],
            usedPerS: kO[1]
          },
          labelled: !0
        })
      }) : (0, Hz.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Hz.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Hz.jsx)(hn, {
            stored: yO,
            cap: EO
          }), (0, Hz.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Hz.jsx)("span", {
              children: LO("buildAFactory2Game:powerStoredLabelled", {
                stored: Ly(yO),
                cap: Ly(EO)
              })
            })
          })]
        })
      })
    }

    function gn(OO) {
      let {
        store: yO,
        close: EO
      } = OO;
      const {
        t: kO
      } = (0, gL.B)(), LO = Hn(yO);
      return (0, Hz.jsx)(zn.e, {
        close: EO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Hz.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              children: [(0, Hz.jsx)("h2", {
                id: "baf2PowerTitle",
                children: kO("buildAFactory2Game:powerTitle")
              }), (0, Hz.jsx)("p", {
                children: kO("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Hz.jsx)(nn.h, {
              onClick: EO
            })]
          }), LO && (0, Hz.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Hz.jsx)(Vn, {
              figures: Qn(LO)
            }), (0, Hz.jsx)(Ln, {
              message: LO
            })]
          })]
        })
      })
    }

    function wn(OO) {
      var yO;
      let {
        kind: EO,
        def: LO,
        KE: zO,
        power: nO,
        stored: dO,
        cap: BO
      } = OO;
      const {
        t: HO
      } = (0, gL.B)(), QO = Hn(nO, zO), [hO, VO] = (0, kO.useState)(!1);
      return (0, Hz.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Hz.jsx)(Nz, {
          kind: EO,
          def: LO,
          input: null,
          tier: null !== (yO = null === QO || void 0 === QO ? void 0 : QO.baf2PowerTier) && void 0 !== yO ? yO : 1
        }), (0, Hz.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: HO("buildAFactory2Game:powerTitle")
        }), QO && (0, Hz.jsx)(Vn, {
          figures: Qn(QO)
        }), !QO && (0, Hz.jsx)(tn, {
          stored: dO,
          cap: BO,
          rates: null
        }), QO && (0, Hz.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            VO(!hO)
          },
          "aria-expanded": hO,
          children: HO(hO ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), QO && hO && (0, Hz.jsx)(Ln, {
          message: QO
        })]
      })
    }
    class bn {
      constructor(OO) {
        this.sendMessageToServer = OO, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(OO, yO) {
        this.sendMessageToServer(OO, yO)
      }
      sendIslandEdit(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = EO, this.send(OO, yO), this.islandEdits.count
      }
      syncIslandEdits(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: EO
        } = this, kO = yO - EO.lastAtMs < FL.e;
        EO.count = kO ? Math.max(EO.count, OO) : OO
      }
    }
    const Dn = (0, kO.createContext)(null);

    function Un() {
      const OO = (0, kO.useContext)(Dn);
      if (!OO) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return OO
    }

    function Rn(OO, yO) {
      return null !== yO && void 0 !== yO ? yO : 1 === OO
    }

    function Kn(OO, yO) {
      return OO.every((OO => {
        var EO;
        let [kO, , LO] = OO;
        return !Rn(LO, null === (EO = yO.get(kO)) || void 0 === EO ? void 0 : EO.hh)
      }))
    }

    function cn(OO, yO, EO) {
      if (0 === OO.size) return OO;
      const kO = new Map(OO);
      for (const [LO, zO] of OO) {
        const OO = yO.find((OO => {
          let [yO] = OO;
          return yO === LO
        }));
        (!OO || zO.hh === (1 === OO[2]) || zO.atMs < EO) && kO.delete(LO)
      }
      return kO
    }

    function Fn(OO) {
      var yO;
      let {
        KE: EO,
        input: LO,
        drops: zO,
        seconds: nO
      } = OO;
      const {
        t: dO
      } = (0, gL.B)(), BO = Un(), [HO, QO] = (0, kO.useState)(new Map);
      (0, kO.useEffect)((() => {
        zO && QO((OO => cn(OO, zO, Date.now() - FL.e)))
      }), [zO]), (0, kO.useEffect)((() => {
        const OO = function(OO, yO) {
          let EO = null;
          for (const {
              atMs: kO
            }
            of OO.values()) EO = null === EO ? kO : Math.min(EO, kO);
          return null === EO ? null : EO + yO
        }(HO, FL.e);
        if (null === OO || !zO) return;
        const yO = setTimeout((() => {
          QO((OO => cn(OO, zO, Date.now() - FL.e)))
        }), Math.max(0, OO - Date.now()) + 1);
        return () => {
          clearTimeout(yO)
        }
      }), [HO, zO]);
      const hO = eO(LO),
        VO = null !== hO && null !== zO && Kn(zO, HO),
        tO = function(OO, yO, EO) {
          return null === OO || null === yO || Kn(yO, EO) ? 0 : PO[aO[OO]]
        }(hO, zO, HO);
      return (0, Hz.jsxs)(Dz, {
        title: dO("buildAFactory2Game:farmDropsTitle", {
          seconds: nO
        }),
        count: null !== (yO = null === zO || void 0 === zO ? void 0 : zO.length) && void 0 !== yO ? yO : 0,
        children: [tO > 0 && (0, Hz.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: dO("buildAFactory2Game:farmDropsPower", {
            power: String(tO)
          })
        }), (null === hO || !zO) && (0, Hz.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: dO("buildAFactory2Game:farmDropsEmpty")
        }), VO && (0, Hz.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: dO("buildAFactory2Game:farmDropsAllVoided")
        }), null !== hO && (null === zO || void 0 === zO ? void 0 : zO.map((OO => {
          var yO;
          let [kO, LO, zO] = OO;
          const nO = LO < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            hO = Rn(zO, null === (yO = HO.get(kO)) || void 0 === yO ? void 0 : yO.hh);
          return (0, Hz.jsxs)("li", {
            className: QL()("Baf2Recipe Baf2FarmDrop", {
              Voided: !hO
            }),
            children: [(0, Hz.jsx)(Vz, {
              item: kO,
              amount: 1
            }), (0, Hz.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, XL.h)(dO, kO)
            }), (0, Hz.jsx)("span", {
              className: "Baf2FarmRate",
              children: dO(nO, {
                amount: String(LO)
              })
            }), (0, Hz.jsx)("button", {
              type: "button",
              className: QL()("Baf2FarmToggle SmallTextBold", {
                Kept: hO
              }),
              "aria-pressed": hO,
              onClick: () => {
                QO(new Map(HO).set(kO, {
                  hh: !hO,
                  atMs: Date.now()
                })), BO.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [EO[0], EO[1], EO[2]],
                  baf2FarmVoidItem: kO
                })
              },
              children: dO(hO ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, kO)
        })))]
      })
    }
    var fn;
    const Gn = String(null !== (fn = fy.Synthesizer.waterPerOp) && void 0 !== fn ? fn : 0);

    function Zn(OO) {
      let {
        KE: yO,
        taught: EO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), zO = Un(), [nO, dO] = (0, kO.useState)(null);
      (0, kO.useEffect)((() => {
        null !== nO && EO === nO && dO(null)
      }), [nO, EO]);
      const BO = null !== nO && void 0 !== nO ? nO : EO;
      let HO = LO("buildAFactory2Game:synthPick");
      return null !== BO && (HO = LO("buildAFactory2Game:synthGrows", {
        name: (0, XL.h)(LO, BO),
        input: (0, XL.h)(LO, gy),
        water: Gn
      })), (0, Hz.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Hz.jsx)("div", {
          className: QL()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === BO
          }),
          children: HO
        }), (0, Hz.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: wy.map(((OO, EO) => {
            const kO = (0, XL.h)(LO, OO),
              nO = OO === BO;
            return (0, Hz.jsx)("li", {
              children: (0, Hz.jsx)("button", {
                type: "button",
                className: QL()("Baf2SynthTile", {
                  Selected: nO
                }),
                title: kO,
                "aria-label": kO,
                "aria-pressed": nO,
                onClick: () => {
                  nO || (dO(OO), zO.send("baf2Synth", {
                    baf2SynthAt: [yO[0], yO[1], yO[2]],
                    baf2SynthChoice: EO
                  }))
                },
                children: (0, Hz.jsx)(bL.c, {
                  itemName: OO,
                  amount: 0
                })
              })
            }, OO)
          }))
        })]
      })
    }
    const vn = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Jn(OO) {
      let {
        kind: yO,
        tier: EO,
        coupled: kO,
        level: LO,
        slot: zO
      } = OO;
      const {
        t: nO
      } = (0, gL.B)(), BO = ky(Zy);
      if (!kO && null !== EO && EO < BO) return (0, Hz.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Hz.jsx)(wL.c, {
            name: "lock"
          })
        }), (0, Hz.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: nO("buildAFactory2Game:upgradeLocked")
        }), (0, Hz.jsx)("span", {
          className: "Baf2TierTag",
          children: nO("buildAFactory2Game:tierTag", {
            tier: String(BO)
          })
        })]
      });
      const HO = function(OO, yO) {
          if (dO() && "Crusher" !== OO && null !== yO) {
            if (pn(Jy, yO)) return {
              item: Jy,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (pn(vy, yO)) return {
              item: vy,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Zy,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(yO, EO),
        QO = nO(kO ? vn[LO - 1] : HO.emptyKey),
        hO = null !== EO ? function(OO, yO, EO, kO) {
          if (!dO() || !EO || "Crusher" === OO || yO < 10) return null;
          const LO = ky(Jy);
          if (kO < 3 && LO > 1 && (2 === kO || yO >= LO)) return {
            tier: LO,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const zO = ky(vy);
          if (1 === kO && zO > 1) return {
            tier: zO,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(yO, EO, kO, LO) : null;
      return (0, Hz.jsxs)("div", {
        className: QL()("Baf2UpgradeSocket", {
          Fitted: kO
        }),
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [kO && zO, !kO && (0, Hz.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Hz.jsx)(bL.c, {
              itemName: HO.item,
              amount: 0
            })
          })]
        }), (0, Hz.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Hz.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: nO("buildAFactory2Game:upgradeTitle")
          }), (0, Hz.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: QO
          }), kO && LO >= 2 && "Crusher" === yO && (0, Hz.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: nO("buildAFactory2Game:couplerCrusherHint")
          }), hO && null !== EO && EO < hO.tier && (0, Hz.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Hz.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Hz.jsx)(wL.c, {
                name: "lock"
              })
            }), nO(hO.lockedKey), (0, Hz.jsx)("span", {
              className: "Baf2TierTag",
              children: nO("buildAFactory2Game:tierTag", {
                tier: String(hO.tier)
              })
            })]
          }), hO && null !== EO && EO >= hO.tier && (0, Hz.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: nO(hO.nextKey)
          })]
        })]
      })
    }

    function pn(OO, yO) {
      const EO = ky(OO);
      return EO > 1 && yO >= EO
    }
    var mn = EO(41956);
    const jn = (0, zy.E)(fy.Condenser, fy.Condenser.fluidMade),
      sn = .05;
    class Tn extends dn.c {}

    function un(OO) {
      return Lz(OO, "")
    }

    function qn(OO, yO, EO) {
      return OO(yO ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: EO
      })
    }

    function xn(OO, yO, EO, kO) {
      return EO <= sn && kO <= sn ? null : kO <= sn || EO <= sn ? qn(OO, yO, kO <= sn ? Lz(EO, "+") : Lz(kO, "\u2212")) : OO(yO ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: un(EO),
        used: un(kO)
      })
    }

    function Nn(OO, yO) {
      return Math.min(100, 100 * OO / Math.max(1, yO))
    }

    function In(OO) {
      let {
        stored: yO,
        cap: EO,
        netPerS: kO,
        rates: LO,
        cryo: zO
      } = OO;
      const {
        t: nO
      } = (0, gL.B)(), dO = function(OO, yO, EO, kO) {
        return EO <= 0 ? OO("buildAFactory2Game:waterNoStorage") : yO >= EO ? OO("buildAFactory2Game:powerFull") : kO > sn ? OO("buildAFactory2Game:powerFullIn", {
          time: dz(OO, (EO - yO) / kO)
        }) : kO < -.05 ? yO <= 0 ? OO("buildAFactory2Game:waterEmpty") : OO("buildAFactory2Game:powerEmptyIn", {
          time: dz(OO, yO / -kO)
        }) : OO("buildAFactory2Game:powerSteady")
      }(nO, yO, EO, kO), BO = EO > 0 && yO < EO && Math.abs(kO) <= sn, HO = nO(zO ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), QO = null !== LO ? `${LO} \xb7 ${dO}` : BO ? HO : `${HO} \xb7 ${dO}`;
      return (0, Hz.jsxs)(Hz.Fragment, {
        children: [(0, Hz.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Hz.jsx)("div", {
            style: {
              width: `${Nn(yO,EO)}%`
            }
          })
        }), (0, Hz.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Hz.jsx)("span", {
            children: EO > 0 && nO("buildAFactory2Game:powerStored", {
              stored: (0, zy.L)(yO),
              cap: (0, zy.L)(EO)
            })
          }), (0, Hz.jsx)("span", {
            className: QL()("Baf2WaterNet", {
              Draining: kO < -.05
            }),
            children: QO
          })]
        })]
      })
    }

    function Yn(OO) {
      let {
        water: yO,
        at: EO,
        side: kO = null
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), zO = Un(), [nO, dO, BO] = yO;
      return (0, Hz.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Hz.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: LO(null === kO ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${kO}`)
          }), (0, Hz.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              zO.send(zy.x, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [EO[0], EO[1], EO[2]],
                baf2WaterOpenCryo: "cryoOut" === kO
              })
            },
            children: LO("buildAFactory2Game:waterDetails")
          })]
        }), (0, Hz.jsx)(In, {
          stored: nO,
          cap: dO,
          netPerS: BO,
          rates: qn(LO, "cryoOut" === kO, Lz(Math.abs(BO), BO < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === kO
        })]
      })
    }

    function Xn(OO, yO) {
      var EO, kO, LO;
      const zO = !0 === yO.baf2WaterCryo,
        nO = null !== (EO = null === (kO = yO.baf2WaterMakers.find((OO => OO[0] === (zO ? zy.c : "Condenser")))) || void 0 === kO ? void 0 : kO[1]) && void 0 !== EO ? EO : 0,
        dO = [],
        BO = (yO, EO, kO) => {
          yO > 0 && dO.push(OO(1 === yO ? EO : kO, {
            count: String(yO)
          }))
        };
      return zO ? BO(nO, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : BO(nO, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), BO(null !== (LO = yO.baf2WaterPipes) && void 0 !== LO ? LO : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), BO(yO.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), dO.join(" \xb7 ")
    }

    function an(OO, yO) {
      if (!0 === yO.baf2WaterCryo) return function(OO, yO) {
        const EO = fy[zy.c];
        switch (yO.baf2WaterThis) {
          case "pipe":
            return {
              text: OO("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: OO("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var kO;
            const [LO, zO] = null !== (kO = yO.baf2WaterThisRates) && void 0 !== kO ? kO : [(0, zy.E)(EO, EO.cryoMade), (0, zy.E)(EO, EO.powerPerOp)];
            return !0 === yO.baf2WaterDriven ? {
              text: OO("buildAFactory2Game:cryoThisMixerDriven", {
                rate: un(LO)
              }),
              bad: !1
            } : {
              text: OO("buildAFactory2Game:cryoThisMixer", {
                rate: un(LO),
                power: un(zO)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: OO("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(OO, yO);
      const EO = !0 === yO.baf2WaterDriven,
        kO = fy.Condenser;
      switch (yO.baf2WaterThis) {
        case "pipe":
          return {
            text: OO("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: OO("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: OO("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: OO("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: OO("buildAFactory2Game:waterThisTank", {
              tank: (0, zy.L)(zy.o),
              cap: (0, zy.L)(yO.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var LO;
          const [zO, nO] = null !== (LO = yO.baf2WaterThisRates) && void 0 !== LO ? LO : [jn, (0, zy.E)(kO, kO.powerPerOp)];
          return EO ? {
            text: OO("buildAFactory2Game:waterThisCondenserDriven", {
              rate: un(zO)
            }),
            bad: !1
          } : {
            text: OO("buildAFactory2Game:waterThisCondenser", {
              rate: un(zO),
              power: un(nO)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: OO("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Cn(OO, yO) {
      const EO = yO.baf2WaterMakers.some((OO => !0 === OO[5]));
      if (!0 === yO.baf2WaterCryo) {
        const kO = yO.baf2WaterUsedPerS - yO.baf2WaterMadePerS,
          LO = EO || kO <= sn ? 0 : (0, zy.B)(kO);
        return 0 === LO ? null : LO > 1 ? OO("buildAFactory2Game:cryoNextMixers", {
          mixers: String(LO)
        }) : OO("buildAFactory2Game:cryoNextOne")
      }
      const kO = EO ? null : function(OO, yO) {
        const EO = yO - OO;
        return EO <= sn ? null : Math.ceil(EO / jn)
      }(yO.baf2WaterMadePerS, yO.baf2WaterUsedPerS);
      return null === kO ? null : kO > 1 ? OO("buildAFactory2Game:waterNextCondensers", {
        condensers: String(kO)
      }) : OO("buildAFactory2Game:waterNextOne")
    }

    function Pn(OO) {
      let {
        item: yO,
        label: EO,
        note: kO,
        value: LO,
        dim: zO,
        bad: nO
      } = OO;
      return (0, Hz.jsxs)("li", {
        className: QL()("Baf2WaterRow", {
          Dim: zO,
          Bad: nO
        }),
        children: [(0, Hz.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Hz.jsx)(bL.c, {
            itemName: yO,
            amount: 0
          })
        }), (0, Hz.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Hz.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: EO
          }), kO && (0, Hz.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: kO
          })]
        }), (0, Hz.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: LO
        })]
      })
    }

    function rn(OO) {
      return mn.n[OO] ? OO : "Reactor Port"
    }

    function Wn(OO) {
      let {
        message: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)(), kO = !0 === yO.baf2WaterCryo, LO = (OO, yO) => qn(EO, kO, Lz(OO, yO));
      return (0, Hz.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Hz.jsxs)("section", {
          children: [(0, Hz.jsxs)("h3", {
            children: [EO("buildAFactory2Game:waterMakes"), (0, Hz.jsx)("span", {
              children: LO(yO.baf2WaterMadePerS, "+")
            })]
          }), (0, Hz.jsxs)("ul", {
            children: [0 === yO.baf2WaterMakers.length && (0, Hz.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: EO(kO ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), yO.baf2WaterMakers.map((OO => {
              let [yO, kO, zO, nO, dO, BO] = OO;
              const HO = EO("buildAFactory2Game:powerRunning", {
                amount: String(zO)
              });
              let QO = dO > 0 ? EO("buildAFactory2Game:waterMakerPower", {
                running: HO,
                power: un(dO)
              }) : HO;
              return BO && (QO = EO(0 === zO && nO <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Hz.jsx)(Pn, {
                item: yO,
                label: `${(0,XL.h)(EO,yO)} \xd7${kO}`,
                note: QO,
                value: zO > 0 || BO && nO > 0 ? LO(nO, "+") : EO("buildAFactory2Game:powerIdle"),
                dim: 0 === zO && !BO,
                bad: BO
              }, yO)
            }))]
          })]
        }), (0, Hz.jsxs)("section", {
          children: [(0, Hz.jsxs)("h3", {
            children: [EO("buildAFactory2Game:waterUses"), (0, Hz.jsx)("span", {
              children: LO(yO.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Hz.jsxs)("ul", {
            children: [0 === yO.baf2WaterUsers.length && (0, Hz.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: EO(kO ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), yO.baf2WaterUsers.map((OO => {
              let [yO, kO, zO, nO] = OO;
              const dO = mn.n[yO] ? (0, XL.h)(EO, yO) : yO;
              return (0, Hz.jsx)(Pn, {
                item: rn(yO),
                label: kO > 1 ? `${dO} \xd7${kO}` : dO,
                note: nO ? EO("buildAFactory2Game:waterPortFirst") : void 0,
                value: zO > 0 ? LO(zO, "\u2212") : EO("buildAFactory2Game:powerIdle"),
                dim: 0 === zO
              }, yO)
            }))]
          })]
        })]
      })
    }

    function An(OO) {
      var yO, EO, kO, LO, zO;
      let {
        store: nO,
        close: dO
      } = OO;
      const {
        t: BO
      } = (0, gL.B)(), HO = (0, dn.f)(nO), QO = null !== (yO = null === HO || void 0 === HO ? void 0 : HO.baf2WaterStored) && void 0 !== yO ? yO : 0, hO = null !== (EO = null === HO || void 0 === HO ? void 0 : HO.baf2WaterCap) && void 0 !== EO ? EO : 0, VO = null !== (kO = null === HO || void 0 === HO ? void 0 : HO.baf2WaterMadePerS) && void 0 !== kO ? kO : 0, tO = null !== (LO = null === HO || void 0 === HO ? void 0 : HO.baf2WaterUsedPerS) && void 0 !== LO ? LO : 0, gO = null !== (zO = null === HO || void 0 === HO ? void 0 : HO.baf2WaterNetPerS) && void 0 !== zO ? zO : VO - tO, wO = HO && an(BO, HO), bO = HO && Cn(BO, HO), DO = !0 === (null === HO || void 0 === HO ? void 0 : HO.baf2WaterCryo);
      return (0, Hz.jsx)(zn.e, {
        close: dO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Hz.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== HO && hO <= 0 ? (0, Hz.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Hz.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Hz.jsx)(bL.c, {
                  itemName: DO ? LE.i : zy.j,
                  amount: 0
                })
              }), (0, Hz.jsxs)("div", {
                children: [(0, Hz.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: BO(DO ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), HO && (0, Hz.jsx)("p", {
                  children: Xn(BO, HO)
                })]
              })]
            }), (0, Hz.jsx)(nn.h, {
              onClick: dO
            })]
          }), HO && wO && (0, Hz.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Hz.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Hz.jsx)(In, {
                stored: QO,
                cap: hO,
                netPerS: gO,
                cryo: DO,
                rates: xn(BO, DO, VO, tO)
              })
            }), (0, Hz.jsx)("div", {
              className: QL()("Baf2WaterThis", {
                Bad: wO.bad
              }),
              children: wO.text
            }), HO.baf2WaterDriven && (0, Hz.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Hz.jsx)(wL.c, {
                name: "bolt"
              }), BO(DO ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), bO && (0, Hz.jsx)("p", {
              className: "Baf2WaterNext",
              children: bO
            }), (0, Hz.jsx)(Wn, {
              message: HO
            })]
          })]
        })
      })
    }

    function en(OO) {
      let {
        requests: yO,
        children: EO
      } = OO;
      return (0, Hz.jsx)(Dn.Provider, {
        value: yO,
        children: (0, Hz.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: OO => {
            OO.repeat && "Enter" === OO.key && (OO.preventDefault(), OO.stopPropagation())
          },
          children: EO
        })
      })
    }
    class Sn {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(OO, yO) {
        const EO = this.get(OO);
        EO && null === yO.opLeftMs && null === yO.fuelLeftMs && yO.status === EO.status ? yO = {
          ...yO,
          opLeftMs: EO.opLeftMs,
          fuelLeftMs: EO.fuelLeftMs,
          burning: EO.burning
        } : this.updates++, this.pos = OO, this.view = yO;
        for (const kO of this.listeners) kO()
      }
      get(OO) {
        return null !== this.pos && this.pos[0] === OO[0] && this.pos[1] === OO[1] && this.pos[2] === OO[2] ? this.view : null
      }
      forget(OO) {
        null !== this.get(OO) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function Mn(OO, yO, EO, kO) {
      return "noFuel" === yO && kO && !ry(fy[OO]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === yO && !0 === (null === EO || void 0 === EO ? void 0 : EO.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === yO && !0 === (null === EO || void 0 === EO ? void 0 : EO.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === yO && !0 === (null === EO || void 0 === EO ? void 0 : EO.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === yO && !0 === (null === EO || void 0 === EO ? void 0 : EO.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Od(yO, EO) ? "buildAFactory2Game:machineStatus_noInputShort" : function(OO, yO) {
        const EO = fy[OO];
        if ("noFuel" === yO && void 0 !== EO.fuels) return ry(EO) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (EO.mobFarm && ("noInput" === yO || "badInput" === yO)) return `buildAFactory2Game:machineStatus_${yO}MobFarm`;
        if ("outputFull" === yO && (void 0 !== EO.table || EO.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === yO && Ty(EO)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== EO.cryoMade && ("noInput" === yO || "noOutlet" === yO || "fluidFull" === yO)) return `buildAFactory2Game:machineStatus_${yO}Mixer`;
        return `buildAFactory2Game:machineStatus_${yO}`
      }(OO, yO)
    }

    function Od(OO, yO) {
      return "noInput" === OO && null !== yO && void 0 !== yO && yO.input && yO.inputShort ? {
        input: yO.input,
        short: yO.inputShort
      } : null
    }

    function yd(OO) {
      return hL(OO) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== OO.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Ed(OO) {
      const yO = (0, YO.ud)(OO);
      return `Baf2Pane Baf2Pane${yO.charAt(0).toUpperCase()}${yO.slice(1)}`
    }

    function kd(OO, yO) {
      const [EO, LO] = (0, kO.useState)((() => OO.get(yO)));
      return (0, kO.useEffect)((() => {
        LO(OO.get(yO));
        const EO = OO.subscribe((() => {
          LO(OO.get(yO))
        }));
        return () => {
          EO(), OO.forget(yO)
        }
      }), [OO, ...yO]), EO
    }

    function Ld(OO, yO, EO, kO) {
      const LO = fy[OO],
        zO = yO && LO.couplable ? sy(LO, EO) : LO,
        nO = null !== kO && ay(zO) ? function(OO, yO) {
          var EO;
          return null !== (EO = null !== yO && ay(OO) ? ey[yO] : void 0) && void 0 !== EO ? EO : OO.opMs
        }(zO, Sy(kO)) : zO.opMs;
      return nO === zO.opMs ? zO : {
        ...zO,
        opMs: nO
      }
    }

    function zd(OO) {
      let {
        running: yO,
        opMs: EO,
        opLeftMs: kO,
        updateCount: LO
      } = OO;
      return (0, Hz.jsx)("div", {
        className: QL()("Baf2MachineProgress", {
          Running: yO
        }),
        children: (0, Hz.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: EO / 1e3 + "s",
            animationDelay: null === kO ? void 0 : (kO - EO) / 1e3 + "s"
          }
        }, LO)
      })
    }

    function nd(OO) {
      let {
        running: yO,
        leftMs: EO,
        periodMs: kO,
        updateCount: LO
      } = OO;
      const {
        t: zO
      } = (0, gL.B)(), nO = Math.min(Math.max(null !== EO && void 0 !== EO ? EO : 0, 0), kO), dO = yO && nO > 0, BO = zO("buildAFactory2Game:machineBarFuel");
      return (0, Hz.jsx)("div", {
        className: QL()("Baf2FuelBurn", {
          Draining: dO
        }),
        role: "img",
        title: BO,
        "aria-label": BO,
        children: (0, Hz.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: dO ? {
            animationDuration: kO / 1e3 + "s",
            animationDelay: (nO - kO) / 1e3 + "s"
          } : {
            transform: `scaleY(${nO/kO})`
          }
        }, LO)
      })
    }

    function dd(OO, yO, EO) {
      let [kO, LO] = EO;
      const zO = 1 !== kO ? tL(yO) : null;
      return {
        amount: kO,
        have: LO,
        item: OO(zO || (0, XL.d)(yO))
      }
    }

    function Bd(OO) {
      return ay(OO) ? "buildAFactory2Game:machineBarMining" : Cy(OO) ? "buildAFactory2Game:machineBarCutting" : void 0 !== OO.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Hd(OO) {
      var yO, EO, kO, LO, zO, nO, dO, BO, HO, QO, hO, VO, tO, gO, wO, bO, DO, UO, RO;
      let {
        kind: KO,
        KE: cO,
        store: FO,
        power: fO,
        renderSlot: GO
      } = OO;
      const {
        t: ZO
      } = (0, gL.B)(), vO = kd(FO, cO), JO = fy[KO], pO = null !== (yO = null === vO || void 0 === vO ? void 0 : vO.coupled) && void 0 !== yO && yO, mO = null !== (EO = null === vO || void 0 === vO ? void 0 : vO.couplerLevel) && void 0 !== EO ? EO : 1, jO = Ld(KO, pO, mO, null !== (kO = null === vO || void 0 === vO || null === (LO = vO.dug) || void 0 === LO ? void 0 : LO.item) && void 0 !== kO ? kO : null), sO = null !== (zO = null === vO || void 0 === vO ? void 0 : vO.status) && void 0 !== zO ? zO : null, oO = null !== (nO = null === vO || void 0 === vO ? void 0 : vO.power) && void 0 !== nO ? nO : null, iO = null !== (dO = null === vO || void 0 === vO ? void 0 : vO.opLeftMs) && void 0 !== dO ? dO : null, lO = null !== (BO = null === vO || void 0 === vO ? void 0 : vO.dug) && void 0 !== BO ? BO : null, TO = null !== lO && ay(JO) ? ey[null !== (HO = Sy(lO.item)) && void 0 !== HO ? HO : ""] : void 0, uO = void 0 === TO ? null : 6e4 / TO, qO = null !== (QO = null === vO || void 0 === vO ? void 0 : vO.powerCap) && void 0 !== QO ? QO : 4e3, xO = null !== (hO = null === vO || void 0 === vO ? void 0 : vO.tier) && void 0 !== hO ? hO : null, NO = void 0 !== jO.powerMade, IO = null !== JO.fuelSlot ? GO(JO.fuelSlot) : null, YO = jy(JO), XO = !pO && !0 === (null === vO || void 0 === vO ? void 0 : vO.fuelFed), aO = !pO && !0 === (null === vO || void 0 === vO ? void 0 : vO.fuelFeeds), CO = null !== JO.fuelSlot && !pO, PO = null !== (VO = null === vO || void 0 === vO ? void 0 : vO.fuelLeftMs) && void 0 !== VO ? VO : null, rO = function(OO, yO, EO) {
        var kO;
        const LO = null === yO ? void 0 : Wy[yO];
        return Math.max(null !== (kO = null !== LO && void 0 !== LO ? LO : EO) && void 0 !== kO ? kO : 0, OO.opMs)
      }(jO, null !== (tO = null === vO || void 0 === vO ? void 0 : vO.burning) && void 0 !== tO ? tO : null, PO), WO = null !== (gO = null === vO || void 0 === vO ? void 0 : vO.fuelKeep) && void 0 !== gO ? gO : null, AO = null === sO ? null : Mn(KO, sO, vO, XO), eO = null === sO ? null : Od(sO, vO);
      return (0, Hz.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Hz.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ZO((0, XL.d)(KO))
          }), lO && (0, Hz.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [ZO("Tree Cutter" === KO ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Hz.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Hz.jsx)(bL.c, {
                itemName: lO.item,
                amount: 0
              })
            }), (0, Hz.jsx)(DL.b, {
              text: lO.name
            })]
          }), null !== uO && (0, Hz.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: ZO("buildAFactory2Game:machineDigsFixed", {
              perMin: String(uO)
            })
          }), (null === vO || void 0 === vO ? void 0 : vO.field) && (0, Hz.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Hz.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Hz.jsx)(bL.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), ZO("buildAFactory2Game:machineField", {
              planted: String(vO.field[0]),
              ripe: String(vO.field[1])
            })]
          }), (0, Hz.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Hz.jsxs)("div", {
              className: QL()("Baf2MachineColumn", {
                Baf2Burns: CO
              }),
              children: [null !== jO.inputSlot && (0, Hz.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Hz.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ZO(yd(jO))
                }), GO(jO.inputSlot)]
              }), null !== JO.fuelSlot && !pO && (0, Hz.jsxs)("div", {
                className: QL()("Baf2MachineSlot", {
                  Baf2FuelFed: XO
                }),
                children: [(0, Hz.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [XO && (0, Hz.jsx)(wL.c, {
                    name: "fire"
                  }), ZO("buildAFactory2Game:machineFuel")]
                }), (0, Hz.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Hz.jsx)(nd, {
                    running: "running" === sO,
                    leftMs: PO,
                    periodMs: rO,
                    updateCount: FO.updateCount
                  }), IO]
                })]
              }), null !== JO.fuelSlot && pO && (0, Hz.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Hz.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ZO("buildAFactory2Game:machineFuel")
                }), (0, Hz.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: ZO("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": ZO("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Hz.jsx)(wL.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Hz.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Hz.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ZO(Bd(jO))
              }), (0, Hz.jsx)(zd, {
                running: "running" === sO,
                opMs: jO.opMs,
                opLeftMs: iO,
                updateCount: FO.updateCount
              })]
            }), jO.outputSlots.length > 0 && (0, Hz.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Hz.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ZO("buildAFactory2Game:machineOutput")
              }), (0, Hz.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: jO.outputSlots.map((OO => (0, Hz.jsx)("div", {
                  children: GO(OO)
                }, OO)))
              })]
            }), null !== oO && NO && (0, Hz.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Hz.jsx)("div", {
                style: {
                  height: 100 * oO / qO + "%"
                }
              })
            })]
          }), CO && null !== WO && (0, Hz.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Hz.jsx)(wL.c, {
              name: "arrows-rotate"
            }), ZO(Cy(jO) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(WO)
            })]
          }), (XO || aO) && (0, Hz.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Hz.jsx)(wL.c, {
              name: "fire"
            }), ZO(XO ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), JO.couplable && (0, Hz.jsx)(Jn, {
            kind: KO,
            tier: xO,
            coupled: pO,
            level: mO,
            slot: YO === JO.fuelSlot ? IO : null !== YO ? GO(YO) : null
          }), null !== oO && !NO && !0 === (null === vO || void 0 === vO ? void 0 : vO.reactorPowered) && (0, Hz.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: ZO("buildAFactory2Game:machineReactorPowered")
          }), null !== oO && !NO && !0 !== (null === vO || void 0 === vO ? void 0 : vO.reactorPowered) && (0, Hz.jsx)(tn, {
            stored: oO,
            cap: qO,
            rates: null !== (wO = null === vO || void 0 === vO ? void 0 : vO.powerRates) && void 0 !== wO ? wO : null
          }), (null === vO || void 0 === vO ? void 0 : vO.water) && (0, Hz.jsx)(Yn, {
            water: vO.water,
            at: cO,
            side: vO.cryo ? "waterIn" : null
          }), (null === vO || void 0 === vO ? void 0 : vO.cryo) && (0, Hz.jsx)(Yn, {
            water: vO.cryo,
            at: cO,
            side: "cryoOut"
          }), null !== vO && void 0 !== vO && vO.inertCoupler ? (0, Hz.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: ZO("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, XL.h)(ZO, vO.inertCoupler)
            })
          }) : null !== AO && (0, Hz.jsx)("div", {
            className: QL()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== sO
            }),
            children: ZO(AO, eO ? dd(ZO, eO.input, eO.short) : void 0)
          })]
        }), (0, Hz.jsxs)("div", {
          className: QL()("Baf2MachineSide", {
            Baf2SynthSide: Ty(JO)
          }),
          children: [Ty(JO) && (0, Hz.jsx)(Zn, {
            KE: cO,
            taught: null !== (bO = null === vO || void 0 === vO ? void 0 : vO.taught) && void 0 !== bO ? bO : null
          }, cO.join(",")), NO && (0, Hz.jsx)(wn, {
            kind: KO,
            def: jO,
            KE: cO,
            power: fO,
            stored: null !== oO && void 0 !== oO ? oO : 0,
            cap: qO
          }), SO(JO) && (0, Hz.jsx)(Fn, {
            KE: cO,
            input: null !== (DO = null === vO || void 0 === vO ? void 0 : vO.input) && void 0 !== DO ? DO : null,
            drops: null !== (UO = null === vO || void 0 === vO ? void 0 : vO.farm) && void 0 !== UO ? UO : null,
            seconds: String(jO.opMs / 1e3)
          }), !NO && !SO(JO) && !Ty(JO) && (0, Hz.jsx)(Nz, {
            kind: KO,
            def: jO,
            input: null !== (RO = null === vO || void 0 === vO ? void 0 : vO.input) && void 0 !== RO ? RO : null,
            tier: null !== xO && void 0 !== xO ? xO : 1,
            noSeeds: !0 === (null === vO || void 0 === vO ? void 0 : vO.noSeeds)
          })]
        })]
      })
    }

    function Qd(OO, yO, EO, kO) {
      var LO;
      const zO = fy[OO],
        nO = [zO.inputSlot, zO.fuelSlot, ...null !== (LO = zO.inputSlots) && void 0 !== LO ? LO : []].filter((OO => null !== OO));
      return {
        render: LO => {
          let {
            KE: zO,
            renderSlot: nO
          } = LO;
          return (0, Hz.jsx)(en, {
            requests: kO,
            children: (0, Hz.jsx)(Hd, {
              kind: OO,
              KE: zO,
              store: yO,
              power: EO,
              renderSlot: nO
            })
          })
        },
        quickMoveRange: nO.length > 0 ? [Math.min(...nO), Math.max(...nO) + 1] : [0, 0],
        className: Ed(OO)
      }
    }
    const hd = "Assembler";

    function Vd(OO) {
      var yO, EO, kO, LO, zO, nO, dO, BO, HO;
      let {
        KE: QO,
        store: hO,
        renderSlot: VO
      } = OO;
      const {
        t: tO
      } = (0, gL.B)(), gO = kd(hO, QO), wO = null !== (yO = null === gO || void 0 === gO ? void 0 : gO.tier) && void 0 !== yO ? yO : 1, bO = null !== (EO = null === gO || void 0 === gO ? void 0 : gO.taught) && void 0 !== EO ? EO : null, DO = Ny(hd, {
        coupled: !1,
        taught: bO
      }), UO = null !== (kO = DO.bench) && void 0 !== kO ? kO : null, RO = null !== (LO = null === gO || void 0 === gO ? void 0 : gO.status) && void 0 !== LO ? LO : null, KO = null !== (zO = null === gO || void 0 === gO ? void 0 : gO.power) && void 0 !== zO ? zO : null, cO = null !== (nO = null === gO || void 0 === gO ? void 0 : gO.powerCap) && void 0 !== nO ? nO : 4e3;
      return (0, Hz.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Hz.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: tO((0, XL.d)(hd))
          }), UO && (0, Hz.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [tO("buildAFactory2Game:benchMakes"), (0, Hz.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Hz.jsx)(bL.c, {
                itemName: UO.output,
                amount: 0
              })
            }), (null === gO || void 0 === gO ? void 0 : gO.taughtName) && (0, Hz.jsx)(DL.b, {
              text: gO.taughtName
            }), UO.outputAmount > 1 && (0, Hz.jsxs)("span", {
              children: ["\xd7", UO.outputAmount]
            })]
          }), !UO && (0, Hz.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: tO("buildAFactory2Game:benchTeachHint")
          }), (0, Hz.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Hz.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (dO = DO.inputSlots) && void 0 !== dO ? dO : []).map(((OO, yO) => {
                const EO = null === UO || void 0 === UO ? void 0 : UO.inputs[yO];
                return (0, Hz.jsxs)("div", {
                  className: QL()("Baf2BenchInput", {
                    Spare: !EO
                  }),
                  children: [(0, Hz.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [VO(OO), EO && (0, Hz.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Hz.jsx)(bL.c, {
                        itemName: EO.item,
                        amount: 0
                      })
                    })]
                  }), (0, Hz.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: EO ? `\xd7${EO.amount}` : "\xa0"
                  })]
                }, OO)
              }))
            }), (0, Hz.jsx)(zd, {
              running: "running" === RO,
              opMs: DO.opMs,
              opLeftMs: null !== (BO = null === gO || void 0 === gO ? void 0 : gO.opLeftMs) && void 0 !== BO ? BO : null,
              updateCount: hO.updateCount
            }), (0, Hz.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Hz.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: tO("buildAFactory2Game:machineOutput")
              }), (0, Hz.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: DO.outputSlots.map((OO => (0, Hz.jsx)("div", {
                  children: VO(OO)
                }, OO)))
              })]
            })]
          }), null !== KO && (0, Hz.jsx)(tn, {
            stored: KO,
            cap: cO,
            rates: null !== (HO = null === gO || void 0 === gO ? void 0 : gO.powerRates) && void 0 !== HO ? HO : null
          }), null !== RO && (0, Hz.jsx)("div", {
            className: QL()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== RO
            }),
            children: tO(Mn(hd, RO, gO, !1))
          }), UO && UO.inputs.length > 1 && (0, Hz.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: tO("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Hz.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Hz.jsx)(Yz, {
            taught: bO,
            tier: wO
          }), UO && (0, Hz.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: tO("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function td(OO) {
      var yO;
      const EO = null !== (yO = fy[hd].inputSlots) && void 0 !== yO ? yO : [];
      return {
        render: yO => {
          let {
            KE: EO,
            renderSlot: kO
          } = yO;
          return (0, Hz.jsx)(Vd, {
            KE: EO,
            store: OO,
            renderSlot: kO
          })
        },
        quickMoveRange: [Math.min(...EO), Math.max(...EO) + 1],
        className: Ed(hd)
      }
    }
    var gd = EO(92),
      wd = EO(1284),
      bd = EO(3784);
    const Dd = 600,
      Ud = .5,
      Rd = 4,
      Kd = 1200,
      cd = 140,
      Fd = 100,
      fd = 32,
      Gd = 16,
      Zd = 100.5,
      vd = 90,
      Jd = 1.5,
      pd = 50;

    function md(OO) {
      switch (KE(OO)) {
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
    const jd = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function sd(OO) {
      const yO = Math.ceil(60 * OO / Fd);
      return {
        fuel: Math.max(fd, yO),
        waste: Math.max(Gd, yO)
      }
    }

    function od(OO, yO, EO) {
      const [kO, LO, zO] = [OO - 2, yO - 2, EO - 2];
      return 2 * (kO * LO + LO * zO + zO * kO) * cd
    }

    function ld(OO, yO, EO) {
      return Math.max(0, OO - 2) * Math.max(0, yO - 2) * Math.max(0, EO - 2)
    }

    function Td(OO, yO) {
      const [EO, kO, LO] = OO, zO = EO * kO * LO, nO = new Float32Array(zO);
      let dO = 0,
        BO = 0,
        HO = 0,
        QO = 0,
        hO = 0;
      const VO = (OO, zO, nO) => OO < 0 || OO >= EO || zO < 0 || zO >= kO || nO < 0 || nO >= LO ? 0 : yO[(zO * LO + nO) * EO + OO];
      for (let bO = 0; bO < kO; bO++)
        for (let OO = 0; OO < LO; OO++)
          for (let kO = 0; kO < EO; kO++) {
            const zO = (bO * LO + OO) * EO + kO,
              tO = yO[zO];
            if (1 === tO) {
              dO++;
              let yO = 0;
              for (const [EO, LO, zO] of jd) {
                const nO = VO(kO + EO, bO + LO, OO + zO);
                1 !== nO && 2 !== nO || yO++
              }
              nO[zO] = Dd * (1 + Ud * Math.min(yO, Rd)), QO += nO[zO]
            } else if (2 === tO) BO++;
            else if (3 === tO) {
              HO++;
              jd.some((yO => {
                let [EO, LO, zO] = yO;
                return 1 === VO(kO + EO, bO + LO, OO + zO)
              })) && (hO += Kd)
            }
          }
      const tO = od(EO + 2, kO + 2, LO + 2),
        gO = Math.min(QO, hO, tO),
        wO = dO > 0 ? QO * Fd / dO : 0;
      return {
        rods: dO,
        graphite: BO,
        channels: HO,
        fuelHeat: QO,
        cooling: hO,
        size: tO,
        max: gO,
        vol: zO,
        powerPerUnit: wO,
        pelletsPerMin: wO > 0 ? gO / wO * 60 : 0,
        waterPerS: gO * zy.m,
        rodHeat: nO
      }
    }
    const ud = 0,
      qd = 1,
      xd = 6,
      Nd = 7,
      Id = 8;

    function Yd(OO, yO) {
      const [EO, kO, LO] = OO, zO = new Uint8Array(EO * kO * LO), nO = (OO, zO, nO) => OO < 0 || OO >= EO || zO < 0 || zO >= kO || nO < 0 || nO >= LO ? 0 : yO[(zO * LO + nO) * EO + OO];
      for (let dO = 0; dO < kO; dO++)
        for (let OO = 0; OO < LO; OO++)
          for (let kO = 0; kO < EO; kO++) {
            const BO = (dO * LO + OO) * EO + kO,
              HO = yO[BO];
            if (1 === HO) {
              let yO = 0;
              for (const [EO, LO, zO] of jd) {
                const BO = nO(kO + EO, dO + LO, OO + zO);
                yO += 1 === BO || 2 === BO ? 1 : 0
              }
              zO[BO] = qd + Math.min(yO, Rd)
            } else if (3 === HO) {
              const yO = jd.some((yO => {
                let [EO, LO, zO] = yO;
                return 1 === nO(kO + EO, dO + LO, OO + zO)
              }));
              zO[BO] = yO ? xd : Nd
            } else 2 === HO && (zO[BO] = Id)
          }
      return zO
    }

    function Xd(OO) {
      return OO.fuelHeat <= OO.cooling && OO.fuelHeat <= OO.size ? "fuel" : OO.cooling <= OO.size ? "cooling" : "size"
    }
    const Cd = vd;

    function Pd(OO, yO, EO) {
      return Math.round(OO * yO * EO * 25e3 * (1 + .25 * (Math.min(OO, yO, EO) - 2)))
    }

    function rd(OO) {
      return Math.max(0, Math.min(zy.f, OO))
    }

    function Wd(OO, yO, EO) {
      const kO = yO * rd(EO);
      return OO <= 0 ? 0 : kO > 0 ? Math.min(200, 100 * OO / kO) : 200
    }

    function Ad(OO, yO) {
      const EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Jd : 1;
      return Math.min(OO.fuelHeat * EO, OO.cooling * rd(yO), OO.size * EO)
    }

    function ed(OO) {
      return 2 + OO / 10
    }
    const Sd = "buildAFactory2Game:";

    function Md(OO) {
      var yO;
      return null !== (yO = OO.baf2RxMood) && void 0 !== yO ? yO : function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const EO = [
          ["calm", 50],
          ["warm", Cd],
          ["hot", Zd]
        ];
        for (const [kO, LO] of EO)
          if (OO < LO + (kO === yO ? 3 : 0)) return kO;
        return "alarm"
      }(OO.baf2RxHeat)
    }
    const OB = 120;

    function yB(OO) {
      const yO = OO.baf2RxState;
      if ("running" === yO && OO.baf2RxHeat > Zd) return {
        label: `${Sd}rxState_tooHot`,
        tone: "bad",
        fix: `${Sd}rxFix_tooHot`
      };
      switch (yO) {
        case "running":
          return {
            label: `${Sd}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Sd}rxState_idle`, tone: "off", fix: `${Sd}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Sd}rxState_scram`, tone: "off", fix: OO.baf2RxHeat < pd ? `${Sd}rxFix_scramCool` : `${Sd}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Sd}rxState_${yO}`, tone: "off", fix: `${Sd}rxFix_${yO}`
          };
        case "melted":
          return {
            label: `${Sd}rxState_melted`, tone: "bad", fix: `${Sd}rxFix_melted`
          };
        default:
          return {
            label: `${Sd}rxState_${yO}`, tone: "warn", fix: `${Sd}rxFix_${yO}`
          }
      }
    }

    function EB(OO) {
      const [yO, EO, kO] = OO.baf2RxStats;
      return {
        fuelHeat: yO,
        cooling: EO * (OO.baf2RxCryo ? Math.max(1, rd(OO.baf2RxWater / 100)) : 1),
        size: kO
      }
    }

    function kB(OO) {
      var yO;
      const EO = "idle" === OO.baf2RxState || "running" === OO.baf2RxState && OO.baf2RxHeat <= Zd || "scram" === OO.baf2RxState && OO.baf2RxHeat < pd;
      if (0 === (OO.baf2RxFlags & IO) || !OO.baf2RxFormed || !EO) return null;
      const {
        fuelHeat: kO,
        cooling: LO,
        size: zO
      } = EB(OO), nO = Math.min(kO, LO, zO), dO = Xd({
        fuelHeat: kO,
        cooling: LO,
        size: zO
      }), BO = "cooling" === dO && !0 === OO.baf2RxCryoOpen && !OO.baf2RxCryo, HO = null !== (yO = OO.baf2RxCells) && void 0 !== yO ? yO : "", QO = ("fuel" === dO || "cooling" === dO && !0 === OO.baf2RxCryo) && HO.length > 0 && !HO.includes(String(0)), hO = BO ? "Cryo" : "scram" === OO.baf2RxState ? "Off" : "";
      return nO < 12e3 ? {
        key: `${Sd}rxGrow_${QO?"full":dO}${hO}`,
        amount: nO
      } : null
    }

    function LB(OO, yO) {
      return OO[0] === yO[0] && OO[1] === yO[1] && OO[2] === yO[2]
    }

    function zB(OO) {
      return [...OO].sort(((OO, yO) => Number(yO[2] < yO[1]) - Number(OO[2] < OO[1])))
    }

    function nB(OO, yO) {
      return yO.some((yO => {
        let [EO, kO] = yO;
        return !(kO <= 0) && ["edge", "cap", "wall", "inside"].some((yO => EO === WE(OO, yO)))
      }))
    }

    function dB(OO, yO, EO) {
      const kO = OO.baf2RxFuel - OO.baf2RxPu > 0 ? EO : 0;
      return {
        full: OO.baf2RxWaste > yO - 3,
        fullInS: kO > 0 ? Math.max(0, yO - OO.baf2RxWaste) / kO : null
      }
    }
    const BB = {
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

    function HB(OO) {
      return QB[OO]
    }
    const QB = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function hB(OO) {
      let [yO, EO, kO] = OO;
      return Math.ceil(od(yO, EO, kO) * zy.m)
    }

    function VB(OO, yO) {
      return "battery" === OO ? yO[0] * yO[1] * yO[2] : function(OO) {
        let [yO, EO, kO] = OO;
        return yO * EO * kO - Math.max(0, yO - 2) * Math.max(0, EO - 2) * Math.max(0, kO - 2)
      }(yO) - 1
    }

    function tB(OO) {
      const yO = Math.max(0, OO);
      if (yO < 10) return String(Math.round(10 * yO) / 10);
      if (yO < 1e4) return Math.round(yO).toLocaleString("en-US");
      if (yO < 1e6) return `${yO<1e5?(Math.floor(yO/100)/10).toFixed(1):Math.floor(yO/1e3)}k`;
      const EO = yO / 1e6;
      return `${EO<10?(Math.floor(100*EO)/100).toFixed(2):EO<100?(Math.floor(10*EO)/10).toFixed(1):Math.floor(EO)}M`
    }

    function gB(OO) {
      return OO <= 0 ? "0" : OO >= 10 ? String(Math.round(OO)) : OO.toFixed(OO >= 1 ? 1 : 2)
    }

    function wB(OO) {
      const yO = IE(OO, 0),
        EO = IE(OO, uE(OO) - 1);
      return {
        lo: [Math.min(yO[0], EO[0]), Math.min(yO[1], EO[1]), Math.min(yO[2], EO[2])],
        hi: [Math.max(yO[0], EO[0]) + 1, Math.max(yO[1], EO[1]) + 1, Math.max(yO[2], EO[2]) + 1]
      }
    }
    const bB = "buildAFactory2Game:",
      DB = [`${bB}colNorth`, `${bB}colEast`, `${bB}colSouth`, `${bB}colWest`];

    function UB(OO) {
      return function(OO) {
        if (!Number.isFinite(OO)) return "";
        const yO = Math.max(1, Math.round(OO));
        if (yO < 60) return `${yO}s`;
        const EO = yO % 60;
        return 0 === EO ? yO / 60 + "m" : `${Math.floor(yO/60)}m ${EO}s`
      }(function(OO) {
        const yO = AE.FOCUS_BY_LASERS[Math.max(0, Math.min(4, OO))];
        return yO > 0 ? AE.NOVA_FOCUS / yO : 1 / 0
      }(OO))
    }

    function RB(OO) {
      const yO = Math.abs(Math.round(OO));
      return yO < 1e3 ? Math.round(OO).toLocaleString("en-US") : yO < 1e6 ? `${yO<1e5?(OO/1e3).toFixed(1).replace(/\.0$/,""):Math.round(OO/1e3)}k` : `${(OO/1e6).toFixed(yO<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function KB(OO, yO, EO) {
      if (Ek(yO) >= 0) {
        const yO = function(OO, yO) {
          return OO.find((OO => {
            let {
              focus: EO
            } = OO;
            return EO[0] === yO[0] && EO[2] === yO[2] && (yO[1] === EO[1] || yO[1] === EO[1] - 1)
          }))
        }(OO, EO);
        if (!yO) return null;
        const LO = function(OO) {
          let yO = 0,
            EO = 0;
          for (let kO = 0; kO < 4; kO++) yO += OO.laser[kO] ? 1 : 0, EO += OO.live[kO] ? 1 : 0;
          return {
            lasers: yO,
            live: EO,
            focusPerS: AE.FOCUS_BY_LASERS[EO],
            drawPerS: AE.LASER_DRAW * EO
          }
        }({
          laser: yO.lasers,
          live: yO.live
        });
        if (0 === LO.lasers || "noLasers" === yO.state) return {
          key: `${bB}lookColNoLasers`
        };
        if (0 === LO.live) return {
          key: `${bB}lookColOff_blocked`
        };
        if (!(yO.on && LO.live > 0) && ("running" !== (kO = yO.state) && "slowed" !== kO)) return {
          key: `${bB}lookColOff_${yO.state}`
        };
        if (LO.live < LO.lasers) return {
          key: `${bB}lookColLasersSome`,
          params: {
            lasers: String(LO.lasers),
            live: String(LO.live)
          }
        };
        const zO = yO.open.filter(Boolean).length;
        return zO < 4 ? {
          key: `${bB}lookColLasersSpots`,
          params: {
            live: String(LO.live),
            spots: String(zO),
            time: UB(LO.live)
          }
        } : {
          key: `${bB}lookColLasers`,
          params: {
            live: String(LO.live),
            time: UB(LO.live)
          }
        }
      }
      var kO;
      if (!kk(yO)) return null;
      const LO = function(OO, yO) {
        for (const EO of OO) {
          const OO = dk(EO.focus, [yO[0], yO[1], yO[2]]);
          if (OO && OO.qB === AE.LASER_D && EO.lasers[OO.dir]) return {
            entry: EO,
            dir: OO.dir
          }
        }
        return null
      }(OO, EO);
      if (!LO) return {
        key: `${bB}lookLaserNoCollider`
      };
      const {
        entry: zO,
        dir: nO
      } = LO;
      return zO.open[nO] ? zO.live[nO] ? {
        key: zO.on ? `${bB}lookLaserFiring` : `${bB}lookLaserReady`
      } : {
        key: `${bB}lookLaserBlocked`
      } : {
        key: `${bB}lookLaserClosed`
      }
    }

    function cB(OO, yO) {
      const EO = [];
      for (let kO = 1; kO < AE.LASER_D; kO++) OO & 1 << yO * (AE.LASER_D - 1) + kO - 1 && EO.push(kO);
      return EO
    }
    const FB = {
      firing: `${bB}colSlotFiring`,
      ready: `${bB}colSlotReady`,
      blocked: `${bB}colSlotBlocked`,
      empty: `${bB}colSlotEmpty`,
      closed: `${bB}colSlotClosed`
    };

    function fB(OO, yO, EO, kO) {
      let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const zO = Hy(OO),
        nO = Hy(yO),
        dO = Hy(EO),
        BO = dO.filter(Boolean).length,
        HO = zO.filter(Boolean).length,
        QO = [0, 1, 2, 3].map((OO => nO[OO] ? zO[OO] ? dO[OO] ? kO ? "firing" : "ready" : "blocked" : (OO => cB(LO, OO).length > 0)(OO) ? "blocked" : "empty" : "closed")),
        hO = QO.indexOf("blocked"),
        VO = hO < 0 && HO > 0 ? QO.indexOf("empty") : -1;
      return QO.map(((OO, yO) => {
        const EO = yO === hO ? {
          key: `${bB}colSlotClear`
        } : yO === VO ? {
          key: `${bB}colSlotAdd`,
          params: {
            time: UB(Math.min(4, BO + 1))
          }
        } : null;
        return {
          dir: yO,
          tone: OO,
          title: {
            key: "blocked" !== OO || zO[yO] ? FB[OO] : `${bB}colSlotGap`,
            keys: {
              dir: DB[yO]
            }
          },
          hint: EO
        }
      }))
    }

    function GB(OO) {
      var yO;
      return "noPower" === OO.baf2ColState && OO.baf2ColRxState ? yB({
        baf2RxState: OO.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (yO = OO.baf2ColRxHeat) && void 0 !== yO ? yO : 0
      }) : null
    }

    function ZB(OO) {
      const yO = Hy(OO.baf2ColSpots).filter(Boolean).length,
        EO = Hy(OO.baf2ColLive);
      let kO = 0,
        LO = 0;
      return Hy(OO.baf2ColLasers).forEach(((OO, yO) => {
        OO && (kO++, LO += EO[yO] ? 0 : 1)
      })), LO > 0 ? {
        key: `${bB}colSubSome`,
        params: {
          blocked: String(LO),
          lasers: String(kO)
        }
      } : yO < 4 ? {
        key: `${bB}colSubSpots`,
        params: {
          lasers: String(kO),
          spots: String(yO)
        }
      } : {
        key: `${bB}colSub`,
        params: {
          lasers: String(kO)
        }
      }
    }

    function vB(OO) {
      const yO = GB(OO);
      if ("idle" === OO.baf2ColRxState && yO) return {
        key: `${bB}colState_noPowerIdle`
      };
      if (yO) return {
        key: `${bB}colState_noPowerReactor`,
        keys: {
          state: yO.label
        }
      };
      if ("noInput" !== OO.baf2ColState) return {
        key: `${bB}colState_${OO.baf2ColState}`
      };
      const EO = String(Math.max(0, AE.NOVA_SA - OO.baf2ColSa)),
        kO = String(Math.max(0, AE.NOVA_GD - OO.baf2ColGd));
      return "0" !== EO && "0" !== kO ? {
        key: `${bB}colState_noInput`,
        params: {
          sa: EO,
          gd: kO
        }
      } : "0" !== EO ? {
        key: `${bB}colState_noStarAlloy`,
        params: {
          sa: EO
        }
      } : "0" !== kO ? {
        key: `${bB}colState_noGlowDust`,
        params: {
          gd: kO
        }
      } : {
        key: `${bB}colState_running`
      }
    }

    function JB(OO) {
      return OO.baf2ColP < 0 ? `${bB}colNext` : function(OO) {
        const yO = OO.baf2ColState;
        return OO.baf2ColP >= 0 && ("blocked" === yO || "noLasers" === yO || "noPower" === yO)
      }(OO) ? `${bB}colStalled` : null === pB(OO) ? `${bB}colMaking` : `${bB}colNovaIn`
    }

    function pB(OO) {
      if (OO.baf2ColP < 0 || OO.baf2ColWant <= 0) return null;
      const yO = OO.baf2ColFocusPerS * Math.min(1, OO.baf2ColDraw / OO.baf2ColWant);
      return yO > 0 ? Math.max(0, AE.NOVA_FOCUS - OO.baf2ColP) / yO : null
    }

    function mB(OO, yO) {
      const EO = [];
      for (let kO = 1; kO <= 3; kO++) {
        const LO = [OO[0], OO[1] - kO, OO[2]];
        if (!yO(LO)) return EO;
        EO.push(LO)
      }
      return []
    }

    function jB(OO, yO) {
      const EO = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let kO = 0; kO < 4; kO++) {
        const LO = kO,
          zO = nk(OO.focus, LO, AE.LASER_D);
        if (OO.lasers[kO] || !OO.open[kO] || !yO(zO)) continue;
        const nO = [];
        for (let EO = 1; EO < AE.LASER_D; EO++) {
          const kO = nk(OO.focus, LO, EO);
          yO(kO) || nO.push(kO)
        }
        EO.supports.push(...mB(zO, yO)), 0 === nO.length ? EO.free.push(zO) : (EO.blocked.push(zO), EO.gaps.push(...nO))
      }
      return EO
    }
    const sB = AE.LASER_D - .25,
      oB = 4,
      iB = 2,
      lB = 16;
    const TB = {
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
        blendMode: bd.f.Standard,
        soft: !0
      },
      uB = {
        green: TB,
        pink: {
          ...TB,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function qB(OO, yO) {
      const EO = {
        ...yO.params
      };
      for (const [LO, zO] of Object.entries(null !== (kO = yO.keys) && void 0 !== kO ? kO : {})) {
        var kO;
        EO[LO] = OO(zO)
      }
      return EO
    }
    const xB = "buildAFactory2Game:",
      NB = 2 * AE.LASER_D + 1,
      IB = AE.LASER_D;

    function YB(OO) {
      return OO(`${xB}colFocusTip`, {
        need: RB(AE.NOVA_FOCUS)
      })
    }

    function XB(OO, yO) {
      return OO(yO.key, qB(OO, yO))
    }

    function aB(OO) {
      const yO = OO.getStatus();
      return {
        status: yO,
        entry: yO ? OO.entryAtRoot(yO.baf2ColAt) : void 0
      }
    }

    function CB(OO, yO) {
      return {
        left: 100 * (IB + OO) / NB + "%",
        top: 100 * (IB + yO) / NB + "%"
      }
    }

    function PB(OO) {
      let {
        status: yO,
        entry: EO
      } = OO;
      const kO = Hy(yO.baf2ColLasers),
        LO = Hy(yO.baf2ColSpots),
        zO = Hy(yO.baf2ColLive),
        nO = !0 === (null === EO || void 0 === EO ? void 0 : EO.on),
        dO = AE.LASER_D,
        BO = [];
      for (let tO = 0; tO < 4; tO++) {
        const [OO, , yO] = zk[tO];
        if (zO[tO]) {
          const EO = 100 * (dO - 1) / NB,
            kO = OO + yO > 0 ? 100 * (IB + 1) / NB : 100 * (IB - (dO - 1)) / NB,
            LO = 100 * (IB + .35) / NB,
            zO = 30 / NB,
            HO = 0 !== OO ? {
              left: `${kO}%`,
              width: `${EO}%`,
              top: `${LO}%`,
              height: `${zO}%`
            } : {
              top: `${kO}%`,
              height: `${EO}%`,
              left: `${LO}%`,
              width: `${zO}%`
            };
          BO.push((0, Hz.jsx)("i", {
            className: QL()("Baf2ColDiagramBeam", {
              Off: !nO
            }),
            style: HO
          }, `beam${tO}`))
        }
        const EO = kO[tO] ? "Baf2ColDiagramLaser" : LO[tO] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        BO.push((0, Hz.jsx)("i", {
          className: EO,
          style: CB(OO * dO, yO * dO)
        }, `spot${tO}`))
      }
      for (let tO = 0; tO < 4; tO++) {
        if (kO[tO] || !LO[tO]) continue;
        const [OO, , EO] = zk[tO];
        for (const kO of cB(null !== (HO = yO.baf2ColGaps) && void 0 !== HO ? HO : 0, tO)) {
          var HO;
          BO.push((0, Hz.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: CB(OO * kO, EO * kO)
          }, `gap${tO},${kO}`))
        }
      }
      for (const [tO, , gO] of null !== (QO = null === EO || void 0 === EO ? void 0 : EO.blockers) && void 0 !== QO ? QO : []) {
        var QO, hO, VO;
        const OO = tO - (null !== (hO = null === EO || void 0 === EO ? void 0 : EO.focus[0]) && void 0 !== hO ? hO : 0),
          yO = gO - (null !== (VO = null === EO || void 0 === EO ? void 0 : EO.focus[2]) && void 0 !== VO ? VO : 0);
        BO.push((0, Hz.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: CB(OO, yO)
        }, `block${OO},${yO}`))
      }
      return (0, Hz.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [BO, (0, Hz.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function rB(OO) {
      let {
        status: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)(), kO = Hy(yO.baf2ColLive).filter(Boolean).length;
      return (0, Hz.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: YB(EO),
          children: EO(`${xB}colLadder`)
        }), (0, Hz.jsx)("ul", {
          children: [1, 2, 3, 4].map((OO => (0, Hz.jsx)("li", {
            className: QL()({
              On: OO === kO
            }),
            children: EO(`${xB}colLadderChip`, {
              lasers: String(OO),
              time: UB(OO)
            })
          }, OO)))
        })]
      })
    }

    function WB(OO) {
      let {
        item: yO,
        held: EO,
        need: kO,
        cap: LO
      } = OO;
      const {
        t: zO
      } = (0, gL.B)(), nO = Math.min(EO, kO);
      return (0, Hz.jsxs)("li", {
        className: QL()("Baf2ColTile", {
          Short: EO < kO
        }),
        children: [(0, Hz.jsx)(AB, {
          item: yO
        }), (0, Hz.jsx)("b", {
          className: "Baf2ColTileValue",
          children: zO(`${xB}colOutOf`, {
            amount: String(nO),
            cap: String(kO)
          })
        }), (0, Hz.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Hz.jsx)("i", {
            style: {
              width: 100 * nO / kO + "%"
            }
          })
        }), EO > kO && (0, Hz.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: zO(`${xB}colIntakeHeld`, {
            amount: String(EO),
            cap: String(LO)
          })
        })]
      })
    }

    function AB(OO) {
      let {
        item: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)();
      return (0, Hz.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Hz.jsx)(bL.c, {
            itemName: yO,
            amount: 0
          })
        }), (0, Hz.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, XL.h)(EO, yO)
        })]
      })
    }

    function eB(OO) {
      switch (OO.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function SB(OO) {
      var yO, EO, LO;
      let {
        store: zO,
        close: nO
      } = OO;
      const {
        t: dO
      } = (0, gL.B)(), BO = Un(), {
        status: HO,
        entry: QO
      } = function(OO) {
        const [yO, EO] = (0, kO.useState)((() => aB(OO)));
        return (0, kO.useEffect)((() => (EO(aB(OO)), OO.subscribe((() => {
          EO(aB(OO))
        })))), [OO]), yO
      }(zO), [hO, VO] = (0, kO.useState)(null), tO = null === HO || void 0 === HO ? void 0 : HO.baf2ColHold;
      (0, kO.useEffect)((() => {
        VO(null)
      }), [tO]);
      const gO = (0, kO.useRef)({
          p: -1,
          n: 0
        }),
        wO = null !== (yO = null === HO || void 0 === HO ? void 0 : HO.baf2ColP) && void 0 !== yO ? yO : -1;
      wO < gO.current.p && gO.current.n++, gO.current.p = wO;
      const bO = (0, kO.useRef)(null),
        [DO] = (0, kO.useState)((() => {
          return (OO = zO.heldAtOpen()) === ME || OO === Ok ? {
            key: `${bB}colBeltItIn`,
            item: OO
          } : null;
          var OO
        }));
      if (!HO) return null;
      const UO = HO.baf2ColMember,
        RO = HO.baf2ColP >= 0,
        KO = function(OO, yO) {
          if (OO.baf2ColP >= 0 && OO.baf2ColDraw > 0) {
            const yO = OO.baf2ColWant > 0 ? Math.min(1, OO.baf2ColDraw / OO.baf2ColWant) : 0;
            return {
              focus: OO.baf2ColFocusPerS * yO,
              draw: OO.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === OO.baf2ColState && yO && yO.draw > 0 ? {
            ...yO,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(HO, bO.current);
      bO.current = KO.draw > 0 ? KO : null;
      const cO = "slowed" === HO.baf2ColState || "noPower" === HO.baf2ColState,
        FO = pB(HO),
        fO = null !== hO && void 0 !== hO ? hO : HO.baf2ColHold,
        GO = function(OO) {
          var yO, EO;
          return "idle" === OO.baf2ColRxState ? null : null !== (yO = null === (EO = GB(OO)) || void 0 === EO ? void 0 : EO.fix) && void 0 !== yO ? yO : null
        }(HO),
        ZO = null === GO && null === DO ? function(OO) {
          var yO;
          const EO = OO.baf2ColSentTo;
          if (!EO) return null;
          const kO = null !== (yO = OO.baf2ColSentHeld) && void 0 !== yO ? yO : null;
          return {
            key: null === kO ? `${bB}colNovaSentToMachine` : `${bB}colNovaSentTo`,
            target: EO,
            held: kO
          }
        }(HO) : null,
        vO = RO ? dO(`${xB}colFocusOf`, {
          focus: RB(HO.baf2ColP),
          need: RB(AE.NOVA_FOCUS)
        }) : null;
      return (0, Hz.jsx)(zn.e, {
        close: nO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Hz.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Hz.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Hz.jsx)(bL.c, {
                  itemName: eE,
                  amount: 0
                })
              }), (0, Hz.jsxs)("div", {
                children: [(0, Hz.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, XL.h)(dO, eE)
                }), (0, Hz.jsx)("p", {
                  children: XB(dO, ZB(HO))
                })]
              })]
            }), (0, Hz.jsx)(nn.h, {
              onClick: nO
            })]
          }), (0, Hz.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Hz.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Hz.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Hz.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: dO(JB(HO), {
                    time: null === FO ? "" : dz(dO, FO)
                  })
                }), (0, Hz.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Hz.jsx)("i", {
                    style: {
                      width: (RO ? 100 * HO.baf2ColP / AE.NOVA_FOCUS : 0) + "%"
                    }
                  }, gO.current.n)
                }), (0, Hz.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Hz.jsxs)("span", {
                    title: YB(dO),
                    children: [(0, Hz.jsx)("b", {
                      children: RB(KO.focus)
                    }), " ", dO(`${xB}colFocusPerS`)]
                  }), (0, Hz.jsxs)("span", {
                    className: QL()("Baf2ColDraw", {
                      Short: cO
                    }),
                    children: [(0, Hz.jsx)(wL.c, {
                      name: "bolt"
                    }), cO ? dO(`${xB}colDrawOf`, {
                      draw: RB(HO.baf2ColDraw),
                      want: RB(HO.baf2ColWant)
                    }) : dO(`${xB}colPowerPerS`, {
                      rate: RB(KO.draw)
                    })]
                  }), null !== vO && (0, Hz.jsx)("span", {
                    className: "Soft",
                    children: vO
                  })]
                })]
              }), (0, Hz.jsx)("p", {
                className: QL()("Baf2ColState", eB(HO)),
                children: XB(dO, vB(HO))
              }), null !== GO && (0, Hz.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dO(GO)
              }), null === GO && null !== DO && (0, Hz.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dO(DO.key, {
                  item: (0, XL.h)(dO, DO.item)
                })
              }), ZO && (0, Hz.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dO(ZO.key, {
                  target: (0, XL.h)(dO, ZO.target),
                  amount: String(null !== (EO = ZO.held) && void 0 !== EO ? EO : 0)
                })
              }), (0, Hz.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Hz.jsx)(WB, {
                  item: ME,
                  held: HO.baf2ColSa,
                  need: AE.NOVA_SA,
                  cap: AE.SA_CAP
                }), (0, Hz.jsx)(WB, {
                  item: Ok,
                  held: HO.baf2ColGd,
                  need: AE.NOVA_GD,
                  cap: AE.GD_CAP
                }), (0, Hz.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Hz.jsx)(AB, {
                    item: "Nova Matter"
                  }), (0, Hz.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: dO(`${xB}colNovaHeld`, {
                      amount: String(HO.baf2ColOut),
                      cap: String(AE.OUT_CAP)
                    })
                  }), UO && (0, Hz.jsx)(nn.j, {
                    className: "Baf2ColTake",
                    disabled: 0 === HO.baf2ColOut,
                    onClick: () => {
                      BO.send(hy, {
                        baf2ColAt: HO.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: dO(`${xB}colTake`)
                  })]
                })]
              }), UO && (0, Hz.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": fO,
                className: QL()("Baf2ColHold", {
                  On: fO
                }),
                onClick: OO => {
                  OO.detail > 0 && OO.currentTarget.blur(), VO(!fO), BO.send(hy, {
                    baf2ColAt: HO.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !fO
                  })
                },
                children: [(0, Hz.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Hz.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Hz.jsx)("b", {
                    children: dO(`${xB}colHold`)
                  }), (0, Hz.jsx)("span", {
                    children: dO(`${xB}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Hz.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Hz.jsx)(PB, {
                status: HO,
                entry: QO
              }), (0, Hz.jsx)("ul", {
                className: "Baf2ColSlots",
                children: fB(HO.baf2ColLasers, HO.baf2ColSpots, HO.baf2ColLive, KO.beamsOn, null !== (LO = HO.baf2ColGaps) && void 0 !== LO ? LO : 0).map((OO => (0, Hz.jsxs)("li", {
                  className: OO.tone,
                  children: [(0, Hz.jsx)("b", {
                    children: XB(dO, OO.title)
                  }), null !== OO.hint && (0, Hz.jsx)("span", {
                    children: XB(dO, OO.hint)
                  })]
                }, OO.dir)))
              }), (0, Hz.jsx)(rB, {
                status: HO
              })]
            })]
          })]
        })
      })
    }
    const MB = "buildAFactory2Game:",
      OH = 36e5,
      yH = 864e5;

    function EH(OO, yO, EO) {
      return Math.max(0, Math.ceil((OO + yO - Math.max(EO, OO)) / 1e3))
    }

    function kH(OO) {
      return OO.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function LH(OO) {
      return "Homestead" === OO
    }

    function zH(OO) {
      return function(OO) {
        let yO = 0;
        for (const EO of OO) {
          const OO = /^Island ([1-9]\d{0,5})$/.exec(EO);
          OO && (yO = Math.max(yO, Number(OO[1])))
        }
        return `Island ${yO+1}`
      }(OO.map((OO => OO.baf2IslandName)))
    }

    function nH(OO, yO) {
      return function(OO) {
        return `${MB}islandsBlocked${OO[0].toUpperCase()}${OO.slice(1)}`
      }("degraded" === OO && 0 === yO ? "stuck" : OO)
    }

    function dH(OO) {
      return OO.filter((OO => {
        var yO;
        return !OO.baf2IslandActive && void 0 === OO.baf2IslandUnreadable && void 0 === (null === (yO = OO.baf2IslandCoop) || void 0 === yO ? void 0 : yO.baf2CoopState)
      })).length
    }

    function BH(OO) {
      return "coopMoving" === OO || "coopUnreachable" === OO
    }

    function HH(OO, yO) {
      const EO = yO > 0;
      return {
        change: null === OO && !EO,
        switch: (null === OO || "degraded" === OO || BH(OO)) && !EO,
        rename: "loading" !== OO && "degraded" !== OO && "stuck" !== OO
      }
    }

    function QH(OO, yO) {
      return void 0 === OO || "corrupt" === OO && yO
    }
    const hH = FL.e + 15e3;

    function VH(OO, yO, EO) {
      if (null !== OO && void 0 !== OO && OO.untilGone) {
        var kO;
        return !("dismiss" === OO.untilGone && void 0 === (null === (kO = yO.baf2IslandCoop) || void 0 === kO ? void 0 : kO.baf2CoopState)) && EO - OO.atMs < hH
      }
      return void 0 !== OO && EO - OO.atMs < FL.e && yO.baf2IslandName === OO.from
    }

    function tH(OO) {
      return "core" === (null === OO || void 0 === OO ? void 0 : OO.kind) ? OO.core : "islands" === (null === OO || void 0 === OO ? void 0 : OO.kind) ? OO.backToCore : void 0
    }

    function gH(OO) {
      return `\0${OO}\0`
    }

    function wH(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kO = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const zO of Object.keys(EO)) kO[zO] = gH(zO);
      let LO = Object.keys(kO).length > 0 ? OO(yO, kO) : OO(yO);
      for (const [zO, nO] of Object.entries(EO)) LO = LO.split(gH(zO)).join(nO);
      return LO
    }

    function bH(OO, yO) {
      return OO ? yO ? "enabled" : "disabled" : "hidden"
    }
    const DH = {
      removed: `${MB}islandsCoopRemoved`,
      deleted: `${MB}islandsCoopDeleted`,
      notReady: `${MB}islandsCoopNotReady`,
      gone: `${MB}islandsCoopGone`
    };

    function UH(OO) {
      var yO;
      return "member" !== (null === (yO = OO.baf2IslandCoop) || void 0 === yO ? void 0 : yO.baf2CoopRole) && "newer" !== OO.baf2IslandUnreadable
    }

    function RH(OO, yO, EO, kO, LO, zO) {
      const nO = OO.baf2IslandActive,
        dO = OO.baf2IslandUnreadable,
        BO = OO.baf2IslandCoop,
        HO = function(OO, yO, EO) {
          return {
            switch: OO.switch && void 0 === yO,
            delete: OO.change && QH(yO, EO)
          }
        }(yO, dO, kO),
        QO = nO && void 0 !== BO && void 0 === BO.baf2CoopState && "coopUnreachable" === zO,
        hO = {
          switch: bH((!nO || QO) && void 0 === dO, QO || HO.switch),
          switchLabel: QO ? "tryAgain" : "switch",
          rename: bH(!0, yO.rename),
          delete: bH(!nO, HO.delete),
          deleteWaits: !nO && QH(dO, kO),
          people: bH(void 0 !== OO.baf2IslandInvitable || LO && nO && void 0 === dO && void 0 === BO, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        VO = !nO && HO.delete;
      if (void 0 === BO) return EO ? {
        ...hO,
        delete: bH(!nO, !1),
        deleteWaits: !1,
        note: VO ? {
          key: `${MB}islandsCoopKeepOwn`
        } : null
      } : hO;
      const tO = BO.baf2CoopState,
        gO = BO.baf2CoopMembers.length > 1,
        wO = {
          ...hO,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== tO && "member" === BO.baf2CoopRole) return {
        ...wO,
        dismiss: bH(!0, yO.rename),
        note: {
          key: DH[tO],
          names: {
            owner: BO.baf2CoopOwner
          }
        }
      };
      if (void 0 !== tO) {
        let OO = {
          key: `${MB}islandsCoopOwnLost`
        };
        return VO && gO ? OO = {
          key: `${MB}islandsCoopDeleteMembers`
        } : VO && EO && (OO = {
          key: `${MB}islandsCoopKeepOwn`
        }), {
          ...wO,
          delete: bH(!nO, HO.delete && !gO && !EO),
          deleteWaits: hO.deleteWaits && !gO && !EO,
          note: OO
        }
      }
      if ("member" === BO.baf2CoopRole) return {
        ...hO,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: bH(!0, nO ? yO.switch : yO.rename)
      };
      const bO = BO.baf2CoopManageHere;
      let DO = null;
      var UO;
      bO || nO ? VO && gO ? DO = {
        key: `${MB}islandsCoopDeleteMembers`
      } : VO && EO && (DO = {
        key: `${MB}islandsCoopKeepOwn`
      }) : DO = {
        key: null !== (UO = BO.baf2CoopLeft) && void 0 !== UO && UO.length ? `${MB}islandsCoopManageThereClaim` : `${MB}islandsCoopManageThere`
      };
      return {
        ...hO,
        rename: bH(!0, yO.rename && bO),
        delete: bH(!nO, HO.delete && !gO && !EO),
        deleteWaits: hO.deleteWaits && !gO && !EO,
        people: "enabled",
        peopleLabel: "players",
        unshare: bH(bO && nO && !gO, yO.change),
        remove: bO,
        note: DO
      }
    }

    function KH(OO) {
      var yO;
      const EO = OO.baf2IslandCoop;
      if ("owner" !== (null === EO || void 0 === EO ? void 0 : EO.baf2CoopRole) || void 0 !== EO.baf2CoopState || null === (yO = EO.baf2CoopLeft) || void 0 === yO || !yO.length) return null;
      const kO = OO.baf2IslandActive && EO.baf2CoopManageHere;
      return {
        left: EO.baf2CoopLeft,
        claim: kO,
        goThere: !kO && EO.baf2CoopManageHere
      }
    }

    function cH(OO) {
      return OO.baf2CoopMembers.length >= OO.baf2CoopMax
    }

    function FH(OO, yO, EO) {
      return void 0 !== OO && yO < OO.answer && EO - OO.atMs < FL.e
    }
    const fH = "buildAFactory2Game:";

    function GH(OO, yO) {
      return {
        onKeyDown: EO => {
          EO.stopPropagation(), EO.nativeEvent.isComposing || 229 === EO.nativeEvent.keyCode || ("Enter" === EO.key ? (EO.preventDefault(), OO()) : "Escape" === EO.key && (EO.preventDefault(), yO()))
        }
      }
    }

    function ZH(OO) {
      return {
        onKeyDown: yO => {
          "Escape" !== yO.key || yO.nativeEvent.isComposing || (yO.preventDefault(), yO.stopPropagation(), OO())
        }
      }
    }

    function vH(OO) {
      OO.currentTarget.select()
    }

    function JH(OO, yO) {
      (0, kO.useEffect)((() => {
        var EO;
        OO && (null === (EO = yO.current) || void 0 === EO || EO.scrollIntoView({
          block: "nearest"
        }))
      }), [OO, yO])
    }

    function pH(OO) {
      const [yO, EO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        const yO = document.querySelector(".UiRequests"),
          kO = OO.current;
        if (!yO || !kO || "undefined" === typeof ResizeObserver) return;
        const LO = () => {
          const OO = yO.getBoundingClientRect(),
            LO = kO.getBoundingClientRect(),
            zO = kO.parentElement,
            nO = zO && parseFloat(getComputedStyle(zO).paddingTop) || 0,
            dO = function(OO, yO, EO, kO) {
              if (!OO || OO.height <= 0 || OO.right <= yO.left || OO.left >= yO.right) return null;
              const LO = Math.max(kO, OO.bottom + 8);
              return {
                marginTop: Math.round(LO - kO),
                maxHeight: Math.max(0, Math.floor(EO - LO - kO))
              }
            }(OO, LO, window.innerHeight, nO);
          EO((OO => (null === OO || void 0 === OO ? void 0 : OO.marginTop) === (null === dO || void 0 === dO ? void 0 : dO.marginTop) && (null === OO || void 0 === OO ? void 0 : OO.maxHeight) === (null === dO || void 0 === dO ? void 0 : dO.maxHeight) ? OO : dO))
        };
        LO();
        const zO = new ResizeObserver(LO);
        return zO.observe(yO), window.addEventListener("resize", LO), () => {
          zO.disconnect(), window.removeEventListener("resize", LO)
        }
      }), [OO]), yO
    }

    function mH() {
      (0, kO.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function jH(OO) {
      (0, kO.useEffect)((() => {
        var yO;
        null === (yO = OO.current) || void 0 === yO || yO.focus()
      }), [OO])
    }

    function sH(OO) {
      const [yO, EO] = (0, kO.useState)(Date.now);
      return (0, kO.useEffect)((() => {
        const yO = window.setInterval((() => {
          EO(Date.now())
        }), OO);
        return () => {
          window.clearInterval(yO)
        }
      }), [OO]), yO
    }

    function oH(OO) {
      let {
        tier: yO,
        t: EO
      } = OO;
      const {
        kind: kO,
        short: LO
      } = bO(yO), zO = tO(yO, gO), nO = EO(`${fH}${zO.key}`, {
        ...zO.params,
        name: EO(`${fH}${DO(yO).nameKey}`)
      });
      return (0, Hz.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Hz.jsx)("span", {
          className: QL()("Baf2IslandTierPip", {
            Stage: "tier" !== kO
          }),
          "aria-hidden": "true",
          children: LO
        }), nO]
      })
    }

    function iH(OO) {
      let {
        note: yO,
        className: EO,
        t: kO
      } = OO;
      return (0, Hz.jsx)("p", {
        className: QL()("Baf2IslandNote", EO),
        children: wH(kO, yO.key, yO.names, yO.params)
      })
    }
    const lH = "buildAFactory2Game:";

    function TH(OO) {
      let {
        message: yO,
        arrivedAtMs: EO,
        close: LO,
        leave: zO
      } = OO;
      const nO = Un(),
        {
          t: dO
        } = (0, gL.B)(),
        BO = sH(1e3),
        HO = (0, kO.useRef)(null);
      mH(), (0, kO.useEffect)((() => {
        var OO;
        null === (OO = HO.current) || void 0 === OO || OO.focus()
      }), []);
      const QO = EH(EO, yO.baf2TransferInMs, BO),
        hO = EO + yO.baf2TransferInMs - 1e3,
        [VO, tO] = (0, kO.useState)(null);
      (0, kO.useEffect)((() => {
        const OO = window.setTimeout((() => {
          tO(hO)
        }), Math.max(0, hO - Date.now()));
        return () => {
          window.clearTimeout(OO)
        }
      }), [hO]);
      const gO = VO === hO || BO >= hO,
        wO = yO.baf2TransferIsland,
        bO = yO.baf2TransferOwner;
      return (0, Hz.jsx)(zn.e, {
        close: LO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Hz.jsxs)("section", {
          ref: HO,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              children: [(0, Hz.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === bO ? wH(dO, `${lH}islandsTransferOwn`, {
                  island: wO
                }) : wH(dO, `${lH}islandsTransfer`, {
                  island: wO,
                  owner: bO
                })
              }), (0, Hz.jsx)("p", {
                children: gO ? dO(`${lH}islandsTransferNow`) : dO(`${lH}islandsTransferIn`, {
                  time: dz(dO, QO)
                })
              })]
            }), (0, Hz.jsx)(nn.h, {
              ariaLabel: dO(`${lH}islandsClose`),
              onClick: LO
            })]
          }), !gO && (0, Hz.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Hz.jsx)("p", {
              className: "Baf2TransferNote",
              children: dO(`${lH}islandsTransferNote`)
            }), (0, Hz.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Hz.jsx)(nn.d, {
                onClick: () => {
                  nO.send(Ey, {
                    baf2CoopAction: "stay"
                  }), zO()
                },
                children: dO(`${lH}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var uH = EO(1759),
      qH = EO(1295),
      xH = EO.n(qH);
    const NH = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const IH = "buildAFactory2Game:",
      YH = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function XH(OO, yO, EO) {
      return void 0 === yO ? EO : "string" === typeof yO ? yO : Array.isArray(yO) ? yO.map((yO => "string" === typeof yO ? yO : "translationKey" in yO ? OO(yO.translationKey) : "")).join("") : OO(yO.translationKey)
    }

    function aH(OO) {
      const yO = {};
      for (const [EO, kO] of Object.entries(null !== OO && void 0 !== OO ? OO : {})) yO[EO] = kO < 0 ? nz(kO) : kO.toLocaleString("en-US");
      return yO
    }

    function CH(OO, yO) {
      const EO = yO ? "touch" : "mouse";
      return {
        use: OO(`${IH}lookUse_${EO}`),
        Use: OO(`${IH}lookUseStart_${EO}`)
      }
    }
    const PH = (0, kO.memo)((function(OO) {
      let {
        item: yO
      } = OO;
      return (0, Hz.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Hz.jsx)(bL.c, {
          itemName: yO,
          amount: 0
        })
      })
    }));

    function rH(OO) {
      let {
        label: yO,
        percent: EO,
        progress: kO
      } = OO;
      return (0, Hz.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${yO}: ${kO}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": EO,
          children: (0, Hz.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${EO}%`
            }
          })
        }), (0, Hz.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: kO
        })]
      })
    }

    function WH(OO) {
      let {
        chips: yO
      } = OO;
      return (0, Hz.jsx)("span", {
        className: "Baf2QuestChips",
        children: yO.map((OO => {
          let [yO, EO, kO] = OO;
          const LO = EO >= kO;
          return (0, Hz.jsxs)("span", {
            className: QL()("Baf2QuestChip", {
              Met: LO
            }),
            children: [(0, Hz.jsx)(PH, {
              item: yO
            }), (0, Hz.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: LO ? `\u2713${kO}` : `${EO}/${kO}`
            })]
          }, yO)
        }))
      })
    }

    function AH(OO, yO) {
      const {
        key: EO,
        params: kO
      } = tO(yO, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return OO(`${IH}${EO}`, {
        ...kO,
        name: OO(`${IH}${DO(yO).nameKey}`)
      })
    }

    function eH(OO) {
      let {
        core: yO,
        t: EO
      } = OO;
      const [kO, LO] = yO, zO = LO > 0 ? Math.floor(100 * kO / LO) : 100;
      return (0, Hz.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": EO(`${IH}questCoreLabel`, {
          have: String(kO),
          need: String(LO)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": zO,
        children: [(0, Hz.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: EO(`${IH}questCore`, {
            percent: String(zO)
          })
        }), (0, Hz.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Hz.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${zO}%`
            }
          })
        })]
      })
    }

    function SH(OO) {
      let {
        rows: yO,
        t: EO
      } = OO;
      const kO = yO.filter((OO => OO.done)).length;
      return (0, Hz.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": EO(`${IH}questStepsProgress`, {
          done: String(kO),
          total: String(yO.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": yO.length,
        "aria-valuenow": kO,
        children: yO.map((OO => (0, Hz.jsx)("span", {
          className: QL()("Baf2QuestSegment", {
            Done: OO.done,
            Current: OO.current
          })
        }, OO.id)))
      })
    }
    const MH = (0, kO.memo)(yQ, OQ);

    function OQ(OO, yO) {
      const EO = EO => OO.view.itemNames[EO] === yO.view.itemNames[EO];
      return OO.t === yO.t && OO.extra === yO.extra && (null === OO.row.item || EO(OO.row.item)) && OO.row.madeFor.every(EO) && OO.row.also.every(EO) && xH()(OO.row, yO.row)
    }

    function yQ(OO) {
      let {
        row: yO,
        view: EO,
        t: kO,
        extra: LO
      } = OO;
      const {
        isTouchScreen: zO
      } = (0, zL.r)(["isTouchScreen"]), nO = yO.item ? function(OO, yO, EO) {
        return 1 !== EO && NH.has(OO) ? tL(yO) : null
      }(yO.key, yO.item, yO.total) : null, dO = nO ? kO(nO) : yO.item ? XH(kO, EO.itemNames[yO.item], yO.item) : "", BO = yO.also.map((OO => XH(kO, EO.itemNames[OO], OO))), HO = BO.join(", "), QO = function(OO, yO) {
        var EO;
        return yO.length < 2 ? null !== (EO = yO[0]) && void 0 !== EO ? EO : "" : OO(`${IH}listAnd`, {
          rest: yO.slice(0, -1).join(OO(`${IH}listComma`)),
          last: yO[yO.length - 1]
        })
      }(kO, [dO, ...BO]), hO = kO(`${IH}${yO.key}`, {
        ...CH(kO, zO),
        ...aH(yO.params),
        item: dO,
        also: HO,
        itemList: QO,
        total: String(yO.total)
      }), [VO, ...tO] = hO.split("\n"), gO = yO.total > 1 && !yO.done && !yO.away;
      return (0, Hz.jsxs)("li", {
        className: QL()("Baf2QuestStep", {
          Done: yO.done,
          Current: yO.current,
          JustFinished: yO.justFinished,
          Away: yO.away
        }),
        children: [!yO.done && null !== yO.item && (0, Hz.jsx)(PH, {
          item: yO.item
        }), (yO.done || null === yO.item) && (0, Hz.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: yO.done ? "\u2713" : "\u25cb"
        }), (0, Hz.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Hz.jsx)("strong", {
            children: VO
          }), tO.length > 0 && (0, Hz.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: tO.join(" ")
          }), !yO.done && yO.madeFor.length > 0 && (0, Hz.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: kO("buildAFactory2Game:questRowFor", {
              items: yO.madeFor.map((OO => XH(kO, EO.itemNames[OO], OO))).join(" \u2192 ")
            })
          }), gO && (0, Hz.jsx)(rH, {
            label: VO,
            percent: Math.round(100 * yO.amount / yO.total),
            progress: `${yO.amount.toLocaleString("en-US")}/${yO.total.toLocaleString("en-US")}`
          }), !yO.done && !yO.away && yO.chips && yO.chips.length > 0 && (0, Hz.jsx)(WH, {
            chips: yO.chips
          }), LO]
        })]
      })
    }
    const EQ = "buildAFactory2Game:",
      kQ = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      LQ = {
        on: `${EQ}tutorialButtonOn`,
        hud: `${EQ}tutorialButtonHud`,
        off: `${EQ}tutorialButtonOff`
      },
      zQ = {
        on: `${EQ}tutorialPickedOn`,
        hud: `${EQ}tutorialPickedHud`,
        off: `${EQ}tutorialPickedOff`
      };
    class nQ {
      constructor(OO, yO, EO) {
        this.requests = OO, this.quests = yO, this.toasts = EO
      }
      next() {
        const OO = function(OO) {
            return pO[(pO.indexOf(OO) + 1) % pO.length]
          }(this.quests.get().tutorial),
          yO = this.quests.setTutorial(OO);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: OO,
          baf2TutorialSeq: yO
        }), this.toasts.show({
          baf2ToastText: [(0, YO.ad)({
            translationKey: zQ[OO]
          }, YO.v.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function dQ(OO, yO) {
      let [EO, kO] = yO;
      return OO(`${IH}${EO}`, aH(kO))
    }

    function BQ(OO) {
      let [yO, EO] = OO;
      return yO + JSON.stringify(EO)
    }

    function HQ(OO) {
      let {
        goal: yO,
        t: EO
      } = OO;
      return yO ? (0, Hz.jsx)("span", {
        className: "Baf2BookGoal",
        children: EO(`${IH}${yO}`)
      }) : null
    }

    function QQ(OO) {
      let {
        view: yO,
        t: EO
      } = OO;
      if (!yO.name) return null;
      const kO = jL(yO.rows);
      return (0, Hz.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: EO(`${IH}currentQuest`)
        }), (0, Hz.jsx)("strong", {
          className: "Baf2BookTitle",
          children: dQ(EO, yO.name)
        }), (0, Hz.jsx)(HQ, {
          goal: yO.goal,
          t: EO
        }), kO.length > 1 && (0, Hz.jsx)(SH, {
          rows: kO,
          t: EO
        }), (0, Hz.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: yO.rows.map((OO => (0, Hz.jsx)(MH, {
            row: OO,
            view: yO,
            t: EO
          }, OO.id)))
        }), yO.reward && (0, Hz.jsxs)("span", {
          className: "Baf2BookReward",
          children: [EO(`${IH}questReward`), (0, Hz.jsx)(PH, {
            item: yO.reward
          }), XH(EO, yO.itemNames[yO.reward], yO.reward)]
        })]
      })
    }

    function hQ(OO) {
      let {
        quest: yO,
        upcoming: EO,
        t: kO
      } = OO;
      return (0, Hz.jsxs)("li", {
        className: QL()("Baf2BookQuest", {
          Done: yO[3],
          Upcoming: EO
        }),
        children: [(0, Hz.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: yO[3] ? "\u2713" : "\u25cb"
        }), (0, Hz.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Hz.jsx)("strong", {
            className: "Baf2BookTitle",
            children: dQ(kO, yO)
          }), (0, Hz.jsx)(HQ, {
            goal: yO[2],
            t: kO
          })]
        })]
      })
    }

    function VQ(OO) {
      let {
        done: yO,
        total: EO,
        t: kO
      } = OO;
      const LO = EO > 0 ? Math.round(100 * yO / EO) : 0,
        zO = kO(`${IH}questBookChapterProgress`, {
          done: String(yO),
          total: String(EO)
        });
      return (0, Hz.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": zO,
          "aria-valuemin": 0,
          "aria-valuemax": EO,
          "aria-valuenow": yO,
          children: (0, Hz.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${LO}%`
            }
          })
        }), (0, Hz.jsx)("span", {
          className: "Baf2BookProgressText",
          children: zO
        })]
      })
    }

    function tQ(OO) {
      let {
        view: yO,
        tier: EO,
        quests: kO,
        t: LO
      } = OO;
      const zO = EO === yO.tier,
        nO = (null !== kO && void 0 !== kO ? kO : []).filter((OO => !OO[4])),
        dO = (null !== kO && void 0 !== kO ? kO : []).filter((OO => OO[4])),
        BO = nO.filter((OO => OO[3])).length,
        HO = zO && yO.name ? BQ(yO.name) : null,
        QO = nO.findIndex((OO => !OO[3] && BQ(OO) === HO));
      return (0, Hz.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Hz.jsx)("h3", {
            children: AH(LO, EO)
          }), nO.length > 0 && (0, Hz.jsx)(VQ, {
            done: BO,
            total: nO.length,
            t: LO
          }), zO && yO.core && (0, Hz.jsx)(eH, {
            core: yO.core,
            t: LO
          })]
        }), (0, Hz.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === kO && zO && (0, Hz.jsx)(QQ, {
            view: yO,
            t: LO
          }), nO.map(((OO, EO) => EO === QO ? (0, Hz.jsx)(QQ, {
            view: yO,
            t: LO
          }, BQ(OO)) : (0, Hz.jsx)(hQ, {
            quest: OO,
            upcoming: !OO[3],
            t: LO
          }, BQ(OO))))]
        }), zO && yO.side && (0, Hz.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Hz.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: LO(`${IH}questSide`)
          }), (0, Hz.jsx)("strong", {
            className: "Baf2BookTitle",
            children: dQ(LO, yO.side.name)
          }), (0, Hz.jsx)(HQ, {
            goal: yO.side.goal,
            t: LO
          }), (0, Hz.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Hz.jsx)(MH, {
              row: yO.side.row,
              view: yO,
              t: LO
            })
          })]
        }), dO.length > 0 && (0, Hz.jsxs)(Hz.Fragment, {
          children: [(0, Hz.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: LO(`${IH}questBookSidesDone`)
          }), (0, Hz.jsx)("ol", {
            className: "Baf2BookQuests",
            children: dO.map((OO => (0, Hz.jsx)(hQ, {
              quest: OO,
              upcoming: !1,
              t: LO
            }, BQ(OO))))
          })]
        })]
      })
    }

    function gQ(OO) {
      var yO, EO, zO;
      let {
        store: nO,
        tutorial: dO,
        close: BO
      } = OO;
      const {
        t: HO
      } = (0, gL.B)(), hO = (0, uH.k)(fL, nO.get()), VO = null !== (yO = hO.tier) && void 0 !== yO ? yO : 1, [tO, gO] = (0, kO.useState)(null), DO = (null === tO || void 0 === tO ? void 0 : tO.at) === VO ? tO.tier : VO, UO = (0, kO.useRef)(null), RO = null !== hO.chapters;
      (0, kO.useEffect)((() => {
        var OO;
        UO.current && (UO.current.scrollTop = 0);
        const yO = null === (OO = UO.current) || void 0 === OO ? void 0 : OO.querySelector(".Baf2BookQuest.Current");
        if (UO.current && yO) {
          const OO = yO.getBoundingClientRect().bottom - UO.current.getBoundingClientRect().bottom;
          OO > 0 && (UO.current.scrollTop += Math.min(OO, yO.getBoundingClientRect().top - UO.current.getBoundingClientRect().top))
        }
      }), [DO, RO]);
      const KO = null === (EO = hO.chapters) || void 0 === EO ? void 0 : EO.find((OO => {
        let [yO] = OO;
        return yO === DO
      }));
      return (0, Hz.jsx)(zn.e, {
        close: BO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Hz.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: YH,
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: HO(`${IH}questBookTitle`)
            }), (0, Hz.jsx)(nn.j, {
              className: "Baf2BookTutorialButton",
              disabled: !hO.tutorialKnown,
              ariaLabel: HO(LQ[hO.tutorial]),
              title: HO(LQ[hO.tutorial]),
              onClick: () => {
                dO.next()
              },
              children: (0, Hz.jsx)(wL.c, {
                name: kQ[hO.tutorial]
              })
            }), (0, Hz.jsx)(nn.h, {
              onClick: BO
            })]
          }), (0, Hz.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": HO(`${IH}questBookChapters`),
            "data-pad-initial-area": !0,
            children: LO.slice(0, QO()).map(((OO, yO) => {
              const EO = yO + 1,
                {
                  kind: kO,
                  short: LO
                } = bO(EO),
                zO = wO(EO, VO),
                nO = zO ? HO(`${IH}coreAtomicHidden`) : AH(HO, EO);
              return (0, Hz.jsx)("li", {
                children: (0, Hz.jsx)("button", {
                  type: "button",
                  className: QL()({
                    Stage: "tier" !== kO,
                    Atomic: "atomic" === kO,
                    Current: EO === VO,
                    Selected: EO === DO
                  }),
                  disabled: EO > VO,
                  "aria-pressed": EO === DO,
                  "aria-label": nO,
                  title: zO ? void 0 : nO,
                  onClick: () => {
                    gO({
                      tier: EO,
                      at: VO
                    })
                  },
                  children: zO ? "?" : LO
                })
              }, OO.nameKey)
            }))
          }), (0, Hz.jsxs)("div", {
            ref: UO,
            className: "Baf2BookBody",
            children: [pL(hO) && DO === VO && (0, Hz.jsx)("p", {
              className: "Baf2BookEmpty",
              children: HO(`${IH}questBookAllDone`)
            }), (0, Hz.jsx)(tQ, {
              view: hO,
              tier: DO,
              quests: null !== (zO = null === KO || void 0 === KO ? void 0 : KO[1]) && void 0 !== zO ? zO : null,
              t: HO
            })]
          })]
        })
      })
    }
    const wQ = "buildAFactory2Game:";

    function bQ(OO) {
      let {
        tiers: yO,
        from: EO,
        tier: kO,
        shown: LO,
        nt: zO
      } = OO;
      const {
        t: nO
      } = (0, gL.B)(), dO = yO.map(((OO, yO) => {
        const dO = EO + yO,
          {
            kind: BO,
            short: HO
          } = bO(dO),
          QO = wO(dO, kO);
        return (0, Hz.jsx)("li", {
          children: (0, Hz.jsx)("button", {
            type: "button",
            className: QL()({
              Stage: "tier" !== BO,
              Silhouette: QO,
              Reached: dO <= kO,
              Current: dO === kO,
              Next: dO === kO + 1,
              Selected: dO === LO
            }),
            disabled: QO,
            "aria-pressed": dO === LO,
            "aria-label": QO ? nO(`${wQ}coreAtomicHidden`) : void 0,
            title: QO ? void 0 : nO(`${wQ}${OO.nameKey}`),
            onClick: () => {
              zO(dO)
            },
            children: QO ? "?" : HO
          })
        }, OO.nameKey)
      }));
      return (0, Hz.jsx)(Hz.Fragment, {
        children: dO
      })
    }

    function DQ(OO) {
      let {
        id: yO,
        label: EO,
        tiers: kO,
        from: LO,
        ...zO
      } = OO;
      return (0, Hz.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Hz.jsx)("span", {
          id: yO,
          className: "Baf2CoreLadderLabel",
          children: EO
        }), (0, Hz.jsx)("ol", {
          "aria-labelledby": yO,
          children: (0, Hz.jsx)(bQ, {
            ...zO,
            tiers: kO,
            from: LO
          })
        })]
      })
    }

    function UQ(OO) {
      const {
        t: yO
      } = (0, gL.B)(), EO = LO.findIndex((OO => void 0 !== OO.stage)), kO = LO.findIndex((OO => void 0 !== OO.reactorTier)), zO = EO < 0 ? LO : LO.slice(0, EO), nO = EO < 0 ? [] : LO.slice(EO, kO < 0 ? void 0 : kO), BO = kO < 0 || !dO() ? [] : LO.slice(kO);
      return (0, Hz.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Hz.jsx)(DQ, {
          ...OO,
          id: "baf2CoreTiersLabel",
          label: yO(`${wQ}coreTiersLabel`),
          tiers: zO,
          from: 1
        }), nO.length > 0 && (0, Hz.jsx)(DQ, {
          ...OO,
          id: "baf2CoreStagesLabel",
          label: yO(`${wQ}coreStagesLabel`),
          tiers: nO,
          from: EO + 1
        }), BO.length > 0 && (0, Hz.jsx)(DQ, {
          ...OO,
          id: "baf2CoreAtomicLabel",
          label: yO(`${wQ}coreAtomicLabel`),
          tiers: BO,
          from: kO + 1
        })]
      })
    }
    const RQ = "buildAFactory2Game:";

    function KQ(OO) {
      let {
        item: yO,
        itemNames: EO,
        children: kO
      } = OO;
      return (0, Hz.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Hz.jsx)(bL.c, {
            itemName: yO,
            amount: 0
          })
        }), (0, Hz.jsx)(DL.b, {
          text: EO[yO]
        }), kO]
      })
    }

    function cQ(OO) {
      const yO = new Map;
      for (const {
          block: kO
        }
        of OO.newDeposits) {
        var EO;
        yO.set(kO, (null !== (EO = yO.get(kO)) && void 0 !== EO ? EO : 0) + 1)
      }
      return [...yO]
    }

    function FQ(OO) {
      let {
        value: yO,
        label: EO,
        more: kO
      } = OO;
      return (0, Hz.jsxs)("li", {
        children: [(0, Hz.jsx)("strong", {
          children: yO
        }), (0, Hz.jsx)("span", {
          children: EO
        }), kO > 0 && (0, Hz.jsxs)("em", {
          children: ["+", kO]
        })]
      })
    }

    function fQ(OO) {
      let {
        items: yO,
        itemNames: EO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), [zO, nO] = (0, kO.useState)(null), dO = null !== zO && yO.includes(zO) ? zO : null;
      return (0, Hz.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Hz.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: LO(`${RQ}coreRewardUnlocks`)
        }), (0, Hz.jsx)("ul", {
          children: yO.map((OO => (0, Hz.jsx)("li", {
            children: (0, Hz.jsx)("button", {
              type: "button",
              className: QL()("Baf2PanelIcon", {
                Picked: OO === dO
              }),
              title: (0, XL.h)(LO, OO),
              "aria-label": (0, XL.h)(LO, OO),
              "aria-pressed": OO === dO,
              onClick: () => {
                nO(OO === dO ? null : OO)
              },
              children: (0, Hz.jsx)(bL.c, {
                itemName: OO,
                amount: 0
              })
            })
          }, OO)))
        }), (0, Hz.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== dO && (0, Hz.jsxs)(Hz.Fragment, {
            children: [(0, Hz.jsx)(DL.b, {
              text: EO[dO]
            }), " \xb7 ", (0, Hz.jsx)(DL.b, {
              text: EO[vO(dO)]
            })]
          }), null === dO && LO(`${RQ}coreRecipeTap`)]
        })]
      })
    }

    function GQ(OO) {
      var yO, EO;
      let {
        def: kO,
        tier: LO,
        itemNames: zO
      } = OO;
      const {
        t: nO
      } = (0, gL.B)(), dO = LO > 1 ? DO(LO - 1) : void 0, BO = Math.round(2 * kO.islandRadius), HO = dO ? Math.round(2 * dO.islandRadius) : BO, QO = LO >= 3 ? hk(LO) : null;
      return (0, Hz.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Hz.jsxs)("ul", {
          className: QL()("Baf2CoreStats", {
            Four: null !== QO
          }),
          children: [(0, Hz.jsx)(FQ, {
            value: `${BO}\xd7${BO}`,
            label: nO(`${RQ}coreStatIsland`),
            more: BO - HO
          }), (0, Hz.jsx)(FQ, {
            value: String(kO.machineAllowance),
            label: nO(`${RQ}coreStatMachines`),
            more: kO.machineAllowance - (null !== (yO = null === dO || void 0 === dO ? void 0 : dO.machineAllowance) && void 0 !== yO ? yO : kO.machineAllowance)
          }), (0, Hz.jsx)(FQ, {
            value: String(kO.beltAllowance),
            label: nO(`${RQ}coreStatBelts`),
            more: kO.beltAllowance - (null !== (EO = null === dO || void 0 === dO ? void 0 : dO.beltAllowance) && void 0 !== EO ? EO : kO.beltAllowance)
          }), null !== QO && (0, Hz.jsx)(FQ, {
            value: String(QO),
            label: nO(`${RQ}coreStatStorage`),
            more: QO - (dO ? hk(LO - 1) : QO)
          })]
        }), kO.reward && (0, Hz.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Hz.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: nO(`${RQ}coreRewardItem`)
          }), (0, Hz.jsx)(KQ, {
            item: kO.reward,
            itemNames: zO
          })]
        }), kO.newDeposits.length > 0 && (0, Hz.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Hz.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: nO(kO.newDeposits.length > 1 ? `${RQ}coreRewardDeposits` : `${RQ}coreRewardDeposit`)
          }), cQ(kO).map((OO => {
            let [yO, EO] = OO;
            return (0, Hz.jsx)(KQ, {
              item: yO,
              itemNames: zO,
              children: EO > 1 && ` \xd7${EO}`
            }, yO)
          }))]
        }), kO.unlocks.length > 0 && (0, Hz.jsx)(fQ, {
          items: kO.unlocks,
          itemNames: zO
        }), (0, Hz.jsx)(ZQ, {
          tier: LO
        })]
      })
    }

    function ZQ(OO) {
      let {
        tier: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)(), kO = yL[yO];
      if (!kO) return null;
      const LO = OL(yO, 0, 0).barrierMax !== OL(yO - 1, 0, 0).barrierMax;
      return (0, Hz.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Hz.jsx)(bL.c, {
            itemName: LO ? rk.Chestplate : Pk,
            amount: 0
          })
        }), EO(`${RQ}gearPerkLine`, {
          perk: EO(`${RQ}${kO}`)
        })]
      })
    }

    function vQ(OO, yO) {
      return null === OO ? yO : OO.value
    }

    function JQ(OO, yO, EO, kO) {
      return null === OO || EO - OO.atMs >= kO ? null : Object.is(OO.value, yO) ? OO.armed ? null : OO : OO.armed ? OO : {
        ...OO,
        armed: !0
      }
    }

    function pQ(OO, yO) {
      const EO = yO.filter((yO => {
        var EO;
        return !1 !== (null === (EO = OO.get(yO)) || void 0 === EO ? void 0 : EO.value)
      }));
      for (const [kO, LO] of OO) LO.value && !yO.includes(kO) && EO.push(kO);
      return EO
    }

    function mQ(OO, yO) {
      const [EO, LO] = (0, kO.useState)((() => new Map)), zO = () => {
        LO((yO => function(OO, yO, EO, kO) {
          var LO;
          let zO = null;
          for (const [nO, dO] of OO) {
            const LO = JQ(dO, yO(nO), EO, kO);
            LO !== dO && (zO ??= new Map(OO), null === LO ? zO.delete(nO) : zO.set(nO, LO))
          }
          return null !== (LO = zO) && void 0 !== LO ? LO : OO
        }(yO, OO, Date.now(), FL.e)))
      };
      (0, kO.useEffect)((() => {
        zO()
      }), [yO]), (0, kO.useEffect)((() => {
        if (0 === EO.size) return;
        const OO = Math.min(...[...EO.values()].map((OO => OO.atMs))),
          yO = setTimeout(zO, Math.max(0, OO + FL.e - Date.now()) + 1);
        return () => {
          clearTimeout(yO)
        }
      }), [EO, yO]);
      return [EO, (yO, EO) => {
        LO((kO => {
          const LO = new Map(kO);
          return LO.set(yO, function(OO, yO, EO) {
            return {
              value: OO,
              atMs: EO,
              armed: !Object.is(OO, yO)
            }
          }(EO, OO(yO), Date.now())), LO
        }))
      }]
    }
    const jQ = "buildAFactory2Game:";

    function sQ(OO) {
      let {
        message: yO,
        itemNames: EO
      } = OO;
      const LO = Un(),
        {
          t: zO
        } = (0, gL.B)(),
        [nO, dO] = (0, kO.useState)(!1),
        [BO, HO] = function(OO) {
          const [yO, EO] = mQ((yO => OO.includes(yO)), OO);
          return [pQ(yO, OO), EO]
        }(yO.baf2CoreBankPaused),
        QO = new Set(BO),
        hO = [...yO.baf2CoreBanked];
      for (const kO of QO) hO.some((OO => {
        let [yO] = OO;
        return yO === kO
      })) || hO.push([kO, 0]);
      return 0 === hO.length ? null : (0, Hz.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Hz.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": nO,
          onClick: () => {
            dO(!nO)
          },
          children: [(0, Hz.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: zO(`${jQ}coreBankedLater`)
          }), (0, Hz.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: hO.map((OO => {
              let [yO, EO] = OO;
              const kO = QO.has(yO);
              return (0, Hz.jsxs)("span", {
                className: QL()({
                  Paused: kO
                }),
                title: kO ? zO(`${jQ}coreBankPausedTag`) : void 0,
                children: [(0, Hz.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Hz.jsx)(bL.c, {
                    itemName: yO,
                    amount: 0
                  })
                }), EO, kO && (0, Hz.jsx)(wL.c, {
                  name: "pause"
                })]
              }, yO)
            }))
          }), (0, Hz.jsx)(wL.c, {
            name: nO ? "angle-up" : "angle-down"
          })]
        }), nO && (0, Hz.jsxs)(Hz.Fragment, {
          children: [(0, Hz.jsx)("ul", {
            children: hO.map((OO => {
              let [yO, kO] = OO;
              const nO = QO.has(yO);
              return (0, Hz.jsxs)("li", {
                children: [(0, Hz.jsxs)(KQ, {
                  item: yO,
                  itemNames: EO,
                  children: [(0, Hz.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: kO
                  }), nO && (0, Hz.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: zO(`${jQ}coreBankPausedTag`)
                  })]
                }), (0, Hz.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Hz.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === kO,
                    onClick: () => {
                      LO.send(RO, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: yO,
                        baf2CoreAmount: kO
                      })
                    },
                    children: zO(`${jQ}coreTake`)
                  }), (0, Hz.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      LO.send(RO, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: yO
                      }), HO(yO, !nO)
                    },
                    children: zO(nO ? `${jQ}coreBankResume` : `${jQ}coreBankStop`)
                  })]
                })]
              }, yO)
            }))
          }), (0, Hz.jsx)("p", {
            className: "Baf2CoreHint",
            children: zO(`${jQ}coreBankNote`)
          })]
        })]
      })
    }
    const oQ = "buildAFactory2Game:";

    function iQ(OO) {
      const yO = Math.max(0, Math.floor(OO));
      return `${Math.floor(yO/60)}:${String(yO%60).padStart(2,"0")}`
    }

    function lQ(OO) {
      let {
        item: yO
      } = OO;
      return (0, Hz.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Hz.jsx)(bL.c, {
          itemName: yO,
          amount: 0
        })
      })
    }

    function TQ() {
      return (0, Hz.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Hz.jsx)(wL.c, {
          name: "bolt"
        })
      })
    }

    function uQ(OO) {
      let {
        charge: yO,
        hint: EO,
        itemNames: kO
      } = OO;
      const LO = Un(),
        {
          t: zO
        } = (0, gL.B)(),
        [nO, dO, BO, HO, QO, hO, VO] = yO,
        [tO, gO] = function(OO) {
          var yO;
          const [EO, kO] = mQ((() => OO), OO);
          return [vQ(null !== (yO = EO.get("")) && void 0 !== yO ? yO : null, OO), OO => {
            kO("", OO)
          }]
        }(VO),
        wO = tO === VO ? hO : !tO,
        bO = HO >= QO,
        DO = nO.find((OO => {
          let [, yO, EO] = OO;
          return EO < .9 * yO
        }));
      let UO = `${oQ}coreChargeWaiting`,
        KO = {};
      return bO ? UO = `${oQ}coreChargeDone` : tO ? UO = `${oQ}coreChargeStopped` : wO && EO ? (UO = `${oQ}${EO[0]}`, KO = {
        item: (0, XL.h)(zO, EO[1])
      }) : wO && DO ? (UO = `${oQ}coreChargeShort`, KO = {
        item: (0, XL.h)(zO, DO[0])
      }) : wO && dO > 0 && !BO ? UO = `${oQ}coreChargePower` : wO && (UO = `${oQ}coreChargeRunning`), (0, Hz.jsxs)("div", {
        className: QL()("Baf2CoreCharge", {
          Waiting: !wO && !bO,
          Done: bO
        }),
        children: [(0, Hz.jsxs)("h4", {
          children: [zO(`${oQ}coreChargeTitle`), (0, Hz.jsx)("span", {
            children: zO(`${oQ}coreChargeProgress`, {
              done: iQ(HO),
              need: iQ(QO)
            })
          })]
        }), (0, Hz.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Hz.jsx)("div", {
            style: {
              width: 100 * Math.min(HO, QO) / QO + "%"
            }
          })
        }), (0, Hz.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [nO.map((OO => {
            var yO;
            let [EO, LO, nO] = OO;
            const dO = nO >= .9 * LO;
            return (0, Hz.jsxs)("li", {
              className: QL()({
                Done: dO,
                Short: wO && !dO
              }),
              children: [(0, Hz.jsx)(lQ, {
                item: EO
              }), (0, Hz.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Hz.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Hz.jsx)(DL.b, {
                    text: null !== (yO = kO[EO]) && void 0 !== yO ? yO : EO
                  }), (0, Hz.jsx)("span", {
                    children: zO(`${oQ}coreChargeItem`, {
                      now: String(nO),
                      need: String(LO)
                    })
                  })]
                }), (0, Hz.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Hz.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*nO/LO)}%`
                    }
                  })
                })]
              })]
            }, EO)
          })), dO > 0 && (0, Hz.jsxs)("li", {
            className: QL()("Baf2CoreChargePower", {
              Short: wO && !BO
            }),
            children: [(0, Hz.jsx)(TQ, {}), (0, Hz.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Hz.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Hz.jsx)("span", {
                  children: zO(`${oQ}coreChargePowerRow`, {
                    power: Ly(dO)
                  })
                })
              })
            })]
          })]
        }), (0, Hz.jsx)("p", {
          className: "Baf2CoreHint",
          children: zO(UO, KO)
        }), !bO && (wO || tO) && (0, Hz.jsx)("button", {
          type: "button",
          className: QL()("Baf2CoreChargeToggle", {
            Stopped: tO
          }),
          onClick: () => {
            LO.send(RO, {
              baf2CoreAction: "chargePause"
            }), gO(!tO)
          },
          children: zO(tO ? `${oQ}coreChargeRestart` : `${oQ}coreChargeStop`)
        })]
      })
    }

    function qQ(OO) {
      let {
        charge: yO,
        reached: EO,
        itemNames: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)();
      return (0, Hz.jsxs)("div", {
        className: QL()("Baf2CoreCharge", {
          Done: EO
        }),
        children: [(0, Hz.jsxs)("h4", {
          children: [LO(`${oQ}coreChargeTitle`), (0, Hz.jsx)("span", {
            children: LO(`${oQ}coreChargeSpecTime`, {
              time: iQ(yO.seconds)
            })
          })]
        }), (0, Hz.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [yO.items.map((OO => {
            var yO;
            let {
              item: zO,
              amount: nO
            } = OO;
            return (0, Hz.jsxs)("li", {
              className: QL()({
                Done: EO
              }),
              children: [(0, Hz.jsx)(lQ, {
                item: zO
              }), (0, Hz.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Hz.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Hz.jsx)(DL.b, {
                    text: null !== (yO = kO[zO]) && void 0 !== yO ? yO : zO
                  }), (0, Hz.jsx)("span", {
                    children: LO(`${oQ}coreChargeSpecItem`, {
                      need: String(nO)
                    })
                  })]
                })
              })]
            }, zO)
          })), yO.powerPerS > 0 && (0, Hz.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Hz.jsx)(TQ, {}), (0, Hz.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Hz.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Hz.jsx)("span", {
                  children: LO(`${oQ}coreChargePowerRow`, {
                    power: Ly(yO.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const xQ = "buildAFactory2Game:";

    function NQ(OO) {
      let {
        def: yO,
        reached: EO,
        banked: kO,
        itemNames: LO
      } = OO;
      const {
        t: zO
      } = (0, gL.B)();
      return (0, Hz.jsx)("ul", {
        className: "Baf2CoreCost",
        children: yO.cost.map((OO => {
          let {
            item: yO,
            amount: nO
          } = OO;
          const dO = EO ? 0 : kO(yO);
          return (0, Hz.jsx)("li", {
            children: (0, Hz.jsx)(KQ, {
              item: yO,
              itemNames: LO,
              children: (0, Hz.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: dO > 0 ? zO(`${xQ}coreBankedFor`, {
                  amount: String(dO),
                  total: String(nO)
                }) : `\xd7${nO}`
              })
            })
          }, yO)
        }))
      })
    }

    function IQ(OO, yO) {
      if (yO >= QO()) return OO(`${xQ}coreMaxTier`);
      const EO = HO[yO + 1];
      return EO && !EO.startsWith("upgradeCore") ? OO(`${xQ}coreGateQuest`, {
        quest: OO(`${xQ}quest_${EO}`)
      }) : OO(`${xQ}coreGateClosed`)
    }

    function YQ() {
      const {
        t: OO
      } = (0, gL.B)(), yO = Un(), EO = (0, kO.useRef)(null), LO = (0, kO.useRef)(Date.now());
      return JH(!0, EO), (0, Hz.jsx)("div", {
        ref: EO,
        className: "Baf2CoreGrow",
        children: (0, Hz.jsx)(nn.j, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - LO.current >= 600 && yO.send(RO, {
              baf2CoreAction: "submit"
            })
          },
          children: OO(`${xQ}coreGrow`)
        })
      })
    }

    function XQ(OO) {
      let {
        message: yO,
        itemNames: EO,
        next: kO
      } = OO;
      const LO = Un(),
        {
          t: zO
        } = (0, gL.B)(),
        nO = yO.baf2CoreTier,
        dO = yO.baf2CoreReady,
        BO = yO.baf2CoreNeeds.filter((OO => {
          let [, yO, EO, kO] = OO;
          return kO > 0 && yO < EO
        })),
        HO = yO.baf2CoreNeeds.every((OO => {
          let [, yO, EO] = OO;
          return yO >= EO
        })),
        QO = yO.baf2CoreKeep;
      return (0, Hz.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [dO && (0, Hz.jsx)(YQ, {}), (0, Hz.jsx)("h3", {
            children: zO(`${xQ}coreBring`)
          }), (0, Hz.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: yO.baf2CoreNeeds.map((OO => {
              let [yO, kO, nO, dO] = OO;
              return (0, Hz.jsxs)("li", {
                className: QL()({
                  Done: kO >= nO
                }),
                children: [(0, Hz.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Hz.jsx)(bL.c, {
                    itemName: yO,
                    amount: 0
                  })
                }), (0, Hz.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Hz.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Hz.jsx)(DL.b, {
                      text: EO[yO]
                    }), (0, Hz.jsxs)("span", {
                      children: [kO, "/", nO]
                    })]
                  }), (0, Hz.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Hz.jsx)("div", {
                      style: {
                        width: 100 * kO / nO + "%"
                      }
                    }), dO > 0 && (0, Hz.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * dO / nO + "%"
                      }
                    })]
                  })]
                }), dO > 0 && kO < nO && (0, Hz.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    LO.send(RO, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: yO
                    })
                  },
                  children: zO(`${xQ}coreDeposit`, {
                    amount: String(dO)
                  })
                })]
              }, yO)
            }))
          }), yO.baf2CoreCharge && (0, Hz.jsx)(uQ, {
            charge: yO.baf2CoreCharge,
            hint: yO.baf2CoreChargeHint,
            itemNames: EO
          }), !dO && BO.length > 1 && (0, Hz.jsx)(nn.j, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              LO.send(RO, {
                baf2CoreAction: "submit"
              })
            },
            children: zO(`${xQ}coreHandOver`)
          }), !dO && void 0 !== QO && (0, Hz.jsx)("p", {
            className: "Baf2CoreHint",
            children: zO(`${xQ}coreKeepRest`, {
              item: (0, XL.h)(zO, QO)
            })
          }), !dO && !HO && 0 === BO.length && void 0 === QO && (0, Hz.jsx)("p", {
            className: "Baf2CoreHint",
            children: zO(`${xQ}coreNothingHeld`)
          }), (0, Hz.jsx)(sQ, {
            message: yO,
            itemNames: EO
          })]
        }), (0, Hz.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Hz.jsx)("h3", {
            children: zO(`${xQ}coreRewards`)
          }), (0, Hz.jsx)(GQ, {
            def: kO,
            tier: nO + 1,
            itemNames: EO
          })]
        })]
      })
    }

    function aQ(OO) {
      let {
        message: yO,
        itemNames: EO,
        shown: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), zO = yO.baf2CoreTier, nO = DO(kO), dO = kO <= zO, BO = new Map(yO.baf2CoreBanked), HO = !UO(zO, KO(yO)) && kO === zO;
      return (0, Hz.jsxs)("div", {
        className: QL()("Baf2CoreBody", {
          Locked: !dO
        }),
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Hz.jsx)("h3", {
            children: LO(dO ? `${xQ}coreItTook` : `${xQ}coreItNeeds`)
          }), 0 === nO.cost.length && (0, Hz.jsx)("p", {
            className: "Baf2CoreHint",
            children: LO(`${xQ}coreTierStart`)
          }), nO.cost.length > 0 && (0, Hz.jsx)(NQ, {
            def: nO,
            reached: dO,
            banked: OO => {
              var yO;
              return function(OO, yO, EO, kO) {
                let LO = OO;
                for (let nO = yO + 2; nO <= EO; nO++) {
                  var zO;
                  const OO = DO(nO).cost.find((OO => OO.item === kO)),
                    yO = Math.min(LO, null !== (zO = null === OO || void 0 === OO ? void 0 : OO.amount) && void 0 !== zO ? zO : 0);
                  if (nO === EO) return yO;
                  LO -= yO
                }
                return 0
              }(null !== (yO = BO.get(OO)) && void 0 !== yO ? yO : 0, zO, kO, OO)
            },
            itemNames: EO
          }), nO.charge && (0, Hz.jsx)(qQ, {
            charge: nO.charge,
            reached: dO,
            itemNames: EO
          }), HO && (0, Hz.jsxs)(Hz.Fragment, {
            children: [(0, Hz.jsx)("p", {
              className: "Baf2CoreHint",
              children: IQ(LO, zO)
            }), (0, Hz.jsx)(sQ, {
              message: yO,
              itemNames: EO
            })]
          })]
        }), (0, Hz.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Hz.jsx)("h3", {
            children: LO(dO ? `${xQ}coreGave` : `${xQ}coreLockedRewards`)
          }), (0, Hz.jsx)(GQ, {
            def: nO,
            tier: kO,
            itemNames: EO
          })]
        })]
      })
    }

    function CQ(OO, yO) {
      const {
        key: EO,
        params: kO
      } = tO(yO - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return OO(`${xQ}${EO}`, kO)
    }
    const PQ = "buildAFactory2Game:",
      rQ = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      WQ = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function AQ(OO) {
      let {
        view: yO,
        close: EO,
        askIslands: LO
      } = OO;
      const {
        t: zO
      } = (0, gL.B)(), [nO, dO] = (0, kO.useState)(!1);
      (0, kO.useEffect)((() => {
        if (!nO) return;
        const OO = window.setTimeout((() => {
          dO(!1)
        }), FL.e);
        return () => {
          window.clearTimeout(OO)
        }
      }), [nO]);
      const {
        message: BO,
        itemNames: HO
      } = yO, QO = BO.baf2CoreTier, hO = DO(QO), VO = UO(QO, KO(BO)), [wO, bO] = BO.baf2CoreMachines, [RO, cO] = BO.baf2CoreBelts, FO = BO.baf2CoreStorage, fO = BO.baf2CoreReady, [GO, ZO] = (0, kO.useState)(null), vO = (null === GO || void 0 === GO ? void 0 : GO.at) === QO && GO.ready === fO ? GO.tier : VO ? QO + 1 : QO;
      let JO = "coreTierLocked";
      vO <= QO ? JO = "coreTierReached" : vO === QO + 1 && (JO = "coreTierNext");
      const pO = zO(`${PQ}${DO(vO).nameKey}`),
        mO = vO === QO + 1 ? VO : null,
        jO = tO(vO, {
          tier: JO,
          stage: rQ[JO],
          atomic: WQ[JO]
        }),
        sO = zO(`${PQ}${jO.key}`, {
          ...jO.params,
          name: pO
        }),
        oO = tO(QO, gO),
        iO = zO(`${PQ}${oO.key}`, {
          ...oO.params,
          name: zO(`${PQ}${hO.nameKey}`)
        });
      return (0, Hz.jsx)(zn.e, {
        close: EO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Hz.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              children: [(0, Hz.jsx)("h2", {
                id: "baf2CoreTitle",
                children: zO(`${PQ}coreTitle`)
              }), void 0 !== BO.baf2CoreIslandName && (0, Hz.jsx)("p", {
                className: "Baf2CoreIsland",
                children: BO.baf2CoreIslandName
              }), (0, Hz.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Hz.jsx)("span", {
                  children: iO
                }), (0, Hz.jsx)("span", {
                  className: QL()({
                    Full: wO >= bO
                  }),
                  children: zO(`${PQ}coreMachineCount`, {
                    amount: String(wO),
                    total: String(bO)
                  })
                }), (0, Hz.jsx)("span", {
                  className: QL()({
                    Full: RO >= cO
                  }),
                  children: zO(`${PQ}coreBeltCount`, {
                    amount: String(RO),
                    total: String(cO)
                  })
                }), void 0 !== FO && (0, Hz.jsx)("span", {
                  className: QL()({
                    Full: FO[0] >= FO[1]
                  }),
                  children: zO(`${PQ}coreStorageCount`, {
                    amount: String(FO[0]),
                    total: String(FO[1])
                  })
                })]
              })]
            }), (0, Hz.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [BO.baf2CoreIslands && (0, Hz.jsx)(nn.d, {
                className: "Baf2CoreIslandsButton",
                disabled: nO,
                onClick: () => {
                  dO(!0), LO()
                },
                children: zO(`${PQ}islandsOpenButton`)
              }), (0, Hz.jsx)(nn.h, {
                onClick: EO
              })]
            })]
          }), (0, Hz.jsx)(UQ, {
            tier: QO,
            shown: vO,
            nt: OO => {
              ZO({
                tier: OO,
                at: QO,
                ready: fO
              })
            }
          }), (0, Hz.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [sO, vO > QO + 1 && (0, Hz.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: CQ(zO, vO)
            })]
          }), 6 === vO && vO > QO && (0, Hz.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: zO(`${PQ}coreStagesNote`)
          }), 11 === vO && vO > QO && (0, Hz.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: zO(`${PQ}coreAtomicNote`)
          }), mO && (0, Hz.jsx)(XQ, {
            message: BO,
            itemNames: HO,
            next: mO
          }), !mO && (0, Hz.jsx)(aQ, {
            message: BO,
            itemNames: HO,
            shown: vO
          })]
        })
      })
    }
    const eQ = {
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
    const SQ = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: rL,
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

    function MQ(OO) {
      return OO.baf2DropCometOreOnly ? "dropCometOre" : OO.baf2DropCometIsotope ? "seed" === OO.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Oh(OO) {
      let {
        message: yO,
        quests: EO,
        close: LO,
        leave: zO
      } = OO;
      const nO = Un(),
        {
          t: dO
        } = (0, gL.B)(),
        BO = (0, uH.k)(fL, EO.get()),
        HO = function(OO) {
          var yO;
          if (!mO(OO.tutorial)) return null;
          const EO = OO.rows.find((OO => OO.current)),
            kO = EO ? eQ[EO.key] : void 0;
          return null !== (yO = null !== kO && void 0 !== kO ? kO : OO.side ? eQ[OO.side.row.key] : void 0) && void 0 !== yO ? yO : null
        }(BO),
        QO = null === BO.tier || eL(BO.tier),
        hO = QO ? SQ : SQ.filter((OO => {
          let {
            item: yO
          } = OO;
          return yO !== rL
        })),
        [VO, tO] = (0, kO.useState)(null),
        gO = null !== VO && void 0 !== VO ? VO : !yO.baf2DropFoundSalvage && QO,
        wO = yO.baf2DropRuinDistance,
        bO = yO.baf2DropComet,
        DO = yO.baf2DropOldWorks,
        UO = yO.baf2DropGrove,
        RO = function(OO) {
          return 2 + Number(void 0 !== OO.baf2DropComet) + Number(!!OO.baf2DropOwedComet || void 0 !== OO.baf2DropOwedWaitMinutes) + Number(void 0 !== OO.baf2DropDigDistance) + Number(void 0 !== OO.baf2DropOldWorks) + Number(void 0 !== OO.baf2DropGrove)
        }(yO),
        KO = OO => {
          nO.send("baf2Drop", {
            baf2DropTo: OO
          }), zO()
        };
      let cO = dO("buildAFactory2Game:dropRuinNone");
      if (null !== wO) {
        let OO = yO.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        yO.baf2DropRuinOldWorks && (OO = "dropRuinOldWorks");
        const EO = void 0 === yO.baf2DropRuinCluster ? dO("buildAFactory2Game:dropRuinOpen") : dO("buildAFactory2Game:dropRuinCluster", {
          count: String(yO.baf2DropRuinCluster)
        });
        cO = `${dO(`buildAFactory2Game:${OO}`,{distance:String(wO)})} ${EO}`
      }
      let FO = dO("buildAFactory2Game:dropBelowDescription");
      void 0 !== yO.baf2DropBelowLook && (FO = dO("buildAFactory2Game:dropBelowLook", {
        look: dO(yO.baf2DropBelowLook)
      }));
      const fO = "buildAFactory2Game:wildsRegion_survivorGrove" === yO.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        GO = dz(dO, 60 * function(OO) {
          const [yO, EO] = (0, kO.useState)((() => Date.now())), [LO, zO] = (0, kO.useState)(yO);
          return (0, kO.useEffect)((() => {
            const OO = Date.now();
            EO(OO), zO(OO)
          }), [OO]), (0, kO.useEffect)((() => {
            const OO = window.setInterval((() => {
              zO(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(OO)
            }
          }), []), Math.max(1, OO.baf2DropRenewMinutes - Math.floor((LO - yO) / 6e4))
        }(yO)),
        ZO = function(OO, yO, EO) {
          return "ruin" === OO && !EO || "owed" === OO && !yO.baf2DropOwedComet ? null : OO
        }(HO, yO, null !== wO),
        vO = function(OO) {
          for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
          return QL()("Baf2DropTile", ...EO, {
            Wanted: ZO === OO
          })
        };
      return (0, Hz.jsx)(zn.e, {
        close: LO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Hz.jsxs)("section", {
          className: QL()("Baf2Panel Baf2DropMap", {
            Many: RO >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              children: [(0, Hz.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: dO("buildAFactory2Game:dropMapTitle")
              }), (0, Hz.jsx)("p", {
                children: dO("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Hz.jsx)(nn.h, {
              onClick: LO
            })]
          }), (0, Hz.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== bO && (0, Hz.jsxs)(nn.A, {
              className: vO("comet", "Baf2DropComet"),
              onClick: () => {
                KO("comet")
              },
              children: [(0, Hz.jsx)("strong", {
                children: dO("buildAFactory2Game:dropComet")
              }), (0, Hz.jsx)("span", {
                children: dO(`buildAFactory2Game:${MQ(yO)}`, {
                  distance: String(bO)
                })
              })]
            }), yO.baf2DropOwedComet && (0, Hz.jsxs)(nn.A, {
              className: vO("owed", "Baf2DropComet"),
              onClick: () => {
                KO("owed")
              },
              children: [(0, Hz.jsx)("strong", {
                children: dO("buildAFactory2Game:dropOwedComet")
              }), (0, Hz.jsx)("span", {
                children: yO.baf2DropOwedIsotope ? dO("buildAFactory2Game:dropOwedIsotopeDescription") : dO("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== yO.baf2DropOwedWaitMinutes && (0, Hz.jsxs)(nn.A, {
              className: vO("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Hz.jsx)("strong", {
                children: dO("buildAFactory2Game:dropOwedComet")
              }), (0, Hz.jsx)("span", {
                children: dO("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(yO.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Hz.jsxs)(nn.d, {
              className: vO("below"),
              onClick: () => {
                KO("below")
              },
              children: [(0, Hz.jsx)("strong", {
                children: dO("buildAFactory2Game:dropBelow")
              }), (0, Hz.jsx)("span", {
                children: FO
              })]
            }), void 0 !== yO.baf2DropDigDistance && (0, Hz.jsxs)(nn.o, {
              className: vO("dig"),
              onClick: () => {
                KO("dig")
              },
              children: [(0, Hz.jsx)("strong", {
                children: dO("buildAFactory2Game:dropDig")
              }), (0, Hz.jsx)("span", {
                children: dO("buildAFactory2Game:dropDigDescription", {
                  distance: String(yO.baf2DropDigDistance),
                  y: nz(yO.baf2DropDigY)
                })
              })]
            }), void 0 !== UO && (0, Hz.jsxs)(nn.o, {
              className: vO("grove", "Baf2DropGrove"),
              onClick: () => {
                KO("grove")
              },
              children: [(0, Hz.jsx)("strong", {
                children: dO("buildAFactory2Game:dropGrove")
              }), (0, Hz.jsx)("span", {
                children: dO(`buildAFactory2Game:${fO}`, {
                  distance: String(UO)
                })
              })]
            }), (0, Hz.jsxs)(nn.j, {
              className: vO("ruin"),
              disabled: null === wO,
              onClick: () => {
                KO("ruin")
              },
              children: [(0, Hz.jsx)("strong", {
                children: dO("buildAFactory2Game:dropRuin")
              }), (0, Hz.jsx)("span", {
                children: cO
              })]
            }), void 0 !== DO && (0, Hz.jsxs)(nn.N, {
              className: vO("works"),
              onClick: () => {
                KO("works")
              },
              children: [(0, Hz.jsx)("strong", {
                children: dO("buildAFactory2Game:dropOldWorks")
              }), (0, Hz.jsx)("span", {
                children: dO("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(DO)
                })
              })]
            })]
          }), (0, Hz.jsx)("p", {
            className: "Baf2DropRenew",
            children: dO("buildAFactory2Game:dropRenew", {
              time: GO
            })
          }), (0, Hz.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: gO,
            onToggle: OO => {
              OO.currentTarget.open !== gO && tO(OO.currentTarget.open)
            },
            children: [(0, Hz.jsx)("summary", {
              children: dO("buildAFactory2Game:dropSalvageWhat")
            }), (0, Hz.jsx)("p", {
              children: dO("buildAFactory2Game:dropSalvageIntro")
            }), (0, Hz.jsx)("ul", {
              children: hO.map((OO => {
                let {
                  item: yO,
                  nameKey: EO,
                  useKey: kO,
                  params: LO
                } = OO;
                return (0, Hz.jsxs)("li", {
                  children: [(0, Hz.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Hz.jsx)(bL.c, {
                      itemName: yO,
                      amount: 0
                    })
                  }), (0, Hz.jsxs)("span", {
                    children: [(0, Hz.jsx)("strong", {
                      children: dO(EO)
                    }), ": ", dO(kO, LO)]
                  })]
                }, yO)
              }))
            })]
          })]
        })
      })
    }
    const yh = "buildAFactory2Game:";

    function Eh(OO, yO) {
      return OO.sendIslandEdit(Ey, {
        baf2CoopAction: "leave",
        baf2IslandId: yO.baf2IslandId
      })
    }

    function kh(OO) {
      let {
        card: yO,
        canRename: EO,
        done: LO,
        t: zO
      } = OO;
      const nO = Un(),
        [dO, BO] = (0, kO.useState)(yO.baf2IslandName),
        HO = kH(dO),
        QO = "" === HO || LH(HO),
        hO = () => {
          !QO && EO && (HO !== yO.baf2IslandName ? LO(nO.sendIslandEdit(yy, {
            baf2IslandsAction: "rename",
            baf2IslandId: yO.baf2IslandId,
            baf2IslandName: HO
          })) : LO(null))
        },
        VO = () => {
          LO(null)
        };
      return (0, Hz.jsxs)("div", {
        className: "Baf2IslandForm",
        ...ZH(VO),
        children: [(0, Hz.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [zO(`${yh}islandsRenameLabel`), (0, Hz.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: dO,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: vH,
            onChange: OO => {
              BO(OO.target.value)
            },
            ...GH(hO, VO)
          })]
        }), "" === HO && (0, Hz.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: zO(`${yh}islandsRenameEmpty`)
        }), LH(HO) && (0, Hz.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: zO(`${yh}islandsNameReserved`)
        }), (0, Hz.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Hz.jsx)(nn.o, {
            disabled: QO || !EO,
            onClick: hO,
            children: zO(`${yh}islandsRenameSave`)
          }), (0, Hz.jsx)(nn.d, {
            onClick: VO,
            children: zO(`${yh}islandsCancel`)
          })]
        })]
      })
    }

    function Lh(OO) {
      let {
        card: yO,
        canDelete: EO,
        done: LO,
        t: zO
      } = OO;
      const nO = Un(),
        [dO, BO] = (0, kO.useState)(""),
        HO = function(OO, yO) {
          return kH(OO).toLowerCase() === kH(yO).toLowerCase()
        }(dO, yO.baf2IslandName),
        QO = () => {
          HO && EO && LO(nO.sendIslandEdit(yy, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: yO.baf2IslandId
          }))
        },
        hO = () => {
          LO(null)
        },
        VO = gH("name"),
        [tO, gO = ""] = zO(`${yh}islandsDeleteConfirm`, {
          name: VO
        }).split(VO);
      return (0, Hz.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...ZH(hO),
        children: [(0, Hz.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Hz.jsxs)("span", {
            children: [tO, (0, Hz.jsx)("strong", {
              children: yO.baf2IslandName
            }), gO]
          }), (0, Hz.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: dO,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: vH,
            onChange: OO => {
              BO(OO.target.value)
            },
            ...GH(QO, hO)
          })]
        }), KH(yO) && (0, Hz.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: zO(`${yh}islandsDeleteLeftBack`)
        }), (0, Hz.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Hz.jsx)(nn.N, {
            disabled: !HO || !EO,
            onClick: QO,
            children: zO(`${yh}islandsDeleteForGood`)
          }), (0, Hz.jsx)(nn.d, {
            onClick: hO,
            children: zO(`${yh}islandsCancel`)
          })]
        })]
      })
    }

    function zh(OO) {
      let {
        members: yO,
        t: EO
      } = OO;
      const kO = yO.length;
      return (0, Hz.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Hz.jsxs)("span", {
          children: [1 === kO ? EO(`${yh}islandsPlayersOne`) : EO(`${yh}islandsPlayers`, {
            count: String(kO)
          }), " "]
        }), yO.map(((OO, yO) => (0, Hz.jsxs)("span", {
          className: QL()("Baf2IslandMember", {
            Here: OO.baf2MemberHere
          }),
          title: OO.baf2MemberHere ? EO(`${yh}islandsPlayerHere`) : void 0,
          children: [OO.baf2MemberName, yO < kO - 1 ? ", " : ""]
        }, OO.baf2MemberKey)))]
      })
    }

    function nh(OO) {
      let {
        card: yO,
        answered: EO,
        nowMs: LO,
        t: zO
      } = OO;
      const nO = Un(),
        [dO, BO] = (0, kO.useState)(new Map),
        HO = KH(yO);
      if (!HO) return null;
      return (0, Hz.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Hz.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: zO(`${yh}islandsLeftTitle`)
        }), (0, Hz.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: HO.left.map((OO => {
            const kO = OO.baf2LeftKey,
              QO = FH(dO.get(kO), EO, LO),
              hO = function(OO) {
                return 1 === OO ? [`${MB}islandsLeftItemsOne`] : [`${MB}islandsLeftItems`, {
                  count: String(OO)
                }]
              }(OO.baf2LeftItems);
            return (0, Hz.jsx)("li", {
              className: QL()("Baf2IslandPerson", {
                Pending: QO
              }),
              children: (0, Hz.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Hz.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: OO.baf2LeftName
                }), (0, Hz.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: zO(hO[0], hO[1])
                }), HO.claim && (0, Hz.jsx)(nn.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: QO,
                  onClick: () => {
                    (OO => {
                      const EO = nO.sendIslandEdit(Ey, {
                        baf2CoopAction: "claim",
                        baf2IslandId: yO.baf2IslandId,
                        baf2LeftKey: OO
                      });
                      BO((yO => new Map(yO).set(OO, {
                        atMs: Date.now(),
                        answer: EO
                      })))
                    })(kO)
                  },
                  children: zO(`${yh}islandsClaim`)
                })]
              })
            }, kO)
          }))
        }), HO.goThere && (0, Hz.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: zO(`${yh}islandsClaimGoThere`)
        })]
      })
    }

    function dh(OO) {
      let {
        card: yO,
        view: EO,
        blocked: LO,
        maxIslands: zO,
        answered: nO,
        nowMs: dO,
        done: BO,
        openSocial: HO,
        t: QO
      } = OO;
      const hO = Un(),
        [VO, tO] = (0, kO.useState)(new Map),
        [gO, wO] = (0, kO.useState)(new Map),
        [bO, DO] = (0, kO.useState)(null),
        UO = (0, kO.useRef)(null);
      jH(UO);
      const RO = yO.baf2IslandId,
        KO = yO.baf2IslandCoop,
        cO = null !== KO && void 0 !== KO && KO.baf2CoopMembers.some((OO => OO.baf2MemberKey === bO)) ? bO : null,
        FO = function(OO, yO) {
          const EO = OO.baf2IslandCoop;
          return EO && cH(EO) || null !== yO ? void 0 : OO.baf2IslandInvitable
        }(yO, LO),
        fO = function(OO, yO) {
          const EO = OO.baf2IslandCoop;
          return EO && cH(EO) ? {
            key: `${MB}islandsCoopFull`,
            params: {
              max: String(EO.baf2CoopMax)
            }
          } : void 0 !== OO.baf2IslandInvitable && null === yO || EO && !EO.baf2CoopManageHere ? null : "degraded" === yO || "stuck" === yO ? {
            key: `${MB}islandsInviteNotLoaded`
          } : null === yO || function(OO) {
            return "notHome" === OO || "wilds" === OO || "visiting" === OO
          }(yO) || BH(yO) ? {
            key: `${MB}islandsInviteGoThere`
          } : {
            key: `${MB}islandsInviteBusy`
          }
        }(yO, LO),
        GO = () => {
          var OO;
          DO(null), null === (OO = UO.current) || void 0 === OO || OO.focus()
        };
      return (0, Hz.jsxs)("div", {
        ref: UO,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...ZH(null === cO ? BO : GO),
        children: [KO && (0, Hz.jsxs)(Hz.Fragment, {
          children: [(0, Hz.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: QO(`${yh}islandsPlayersTitle`, {
              count: String(KO.baf2CoopMembers.length),
              max: String(KO.baf2CoopMax)
            })
          }), (0, Hz.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: KO.baf2CoopMembers.map(((OO, yO) => {
              const kO = OO.baf2MemberKey,
                LO = FH(VO.get(kO), nO, dO);
              return (0, Hz.jsxs)("li", {
                className: QL()("Baf2IslandPerson", {
                  Pending: LO
                }),
                children: [(0, Hz.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Hz.jsx)("span", {
                    className: QL()("Baf2IslandPersonName", {
                      Here: OO.baf2MemberHere
                    }),
                    children: OO.baf2MemberName
                  }), OO.baf2MemberHere && (0, Hz.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: QO(`${yh}islandsPlayerHere`)
                  }), 0 === yO && (0, Hz.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: QO(`${yh}islandsPlayerOwner`)
                  }), EO.remove && yO > 0 && !LO && cO !== kO && (0, Hz.jsx)(nn.R, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var OO;
                      DO(kO), null === (OO = UO.current) || void 0 === OO || OO.focus()
                    },
                    children: QO(`${yh}islandsRemove`)
                  })]
                }), cO === kO && (0, Hz.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Hz.jsx)("p", {
                    children: wH(QO, `${yh}islandsRemoveConfirm`, {
                      player: OO.baf2MemberName
                    })
                  }), (0, Hz.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Hz.jsx)(nn.N, {
                      onClick: () => {
                        (OO => {
                          const yO = hO.sendIslandEdit(Ey, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: RO,
                            baf2MemberKey: OO.baf2MemberKey
                          });
                          tO((EO => new Map(EO).set(OO.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: yO
                          }))), GO()
                        })(OO)
                      },
                      children: QO(`${yh}islandsRemoveYes`)
                    }), (0, Hz.jsx)(nn.d, {
                      onClick: GO,
                      children: QO(`${yh}islandsCancel`)
                    })]
                  })]
                })]
              }, kO)
            }))
          })]
        }), (void 0 !== FO || null !== fO) && (0, Hz.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: QO(`${yh}islandsInviteTitle`)
        }), !KO && (void 0 !== FO || null !== fO) && (0, Hz.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: QO(`${yh}islandsInviteShareNote`)
        }), 0 === (null === FO || void 0 === FO ? void 0 : FO.length) && (0, Hz.jsx)(Bh, {
          openSocial: HO,
          t: QO
        }), void 0 !== FO && FO.length > 0 && (0, Hz.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: FO.map((OO => {
            const yO = !0 === OO.baf2InvitableSent || FH(gO.get(OO.baf2InvitableId), nO, dO);
            return (0, Hz.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Hz.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Hz.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: OO.baf2InvitableName
                }), OO.baf2InvitableFull && !yO && (0, Hz.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: QO(`${yh}islandsInviteTheirFull`, {
                    max: String(zO)
                  })
                }), (yO || !OO.baf2InvitableFull) && (0, Hz.jsx)(nn.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: yO,
                  onClick: () => {
                    (OO => {
                      const yO = hO.sendIslandEdit(Ey, {
                        baf2CoopAction: "invite",
                        baf2IslandId: RO,
                        baf2InvitableId: OO
                      });
                      wO((EO => new Map(EO).set(OO, {
                        atMs: Date.now(),
                        answer: yO
                      })))
                    })(OO.baf2InvitableId)
                  },
                  children: QO(yO ? `${yh}islandsInvited` : `${yh}islandsInvite`)
                })]
              })
            }, OO.baf2InvitableId)
          }))
        }), fO && (0, Hz.jsx)(iH, {
          note: fO,
          t: QO
        }), (0, Hz.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Hz.jsx)(nn.d, {
            onClick: BO,
            children: QO(`${yh}islandsDone`)
          })
        })]
      })
    }

    function Bh(OO) {
      let {
        openSocial: yO,
        t: EO
      } = OO;
      return (0, Hz.jsxs)(Hz.Fragment, {
        children: [(0, Hz.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: EO(yO ? `${yh}islandsInviteNobody` : `${yh}islandsInviteNobodyGuest`)
        }), yO && (0, Hz.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Hz.jsx)(nn.d, {
            onClick: yO,
            children: EO("socialBar:social")
          })
        })]
      })
    }

    function Hh(OO) {
      let {
        className: yO,
        text: EO,
        ConfirmButton: LO,
        confirmLabel: zO,
        canConfirm: nO,
        send: dO,
        done: BO,
        t: HO
      } = OO;
      const QO = (0, kO.useRef)(null);
      jH(QO);
      const hO = () => {
        BO(null)
      };
      return (0, Hz.jsxs)("div", {
        ref: QO,
        tabIndex: -1,
        className: QL()("Baf2IslandForm", yO),
        ...ZH(hO),
        children: [(0, Hz.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: EO
        }), (0, Hz.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Hz.jsx)(LO, {
            disabled: !nO,
            onClick: () => {
              nO && BO(dO())
            },
            children: zO
          }), (0, Hz.jsx)(nn.d, {
            onClick: hO,
            children: HO(`${yh}islandsCancel`)
          })]
        })]
      })
    }

    function Qh(OO) {
      return "hidden" !== OO
    }

    function hh(OO) {
      var yO, EO;
      let {
        card: LO,
        keepOwn: zO,
        blocked: nO,
        maxIslands: dO,
        serverNowMs: BO,
        nowMs: HO,
        actions: QO,
        full: hO,
        waits: VO,
        answered: tO,
        mode: gO,
        setMode: wO,
        pending: bO,
        onSent: DO,
        switchTo: UO,
        leave: RO,
        coopOn: KO,
        openSocial: cO,
        t: FO
      } = OO;
      const fO = Un(),
        GO = LO.baf2IslandActive,
        ZO = GO ? null : function(OO, yO) {
          if (OO <= 0) return null;
          const EO = yO - OO;
          if (EO < Ez) return [`${MB}islandsPlayedJustNow`];
          if (EO < OH) return [`${MB}islandsPlayedMinutes`, {
            minutes: String(Math.floor(EO / Ez))
          }];
          if (EO < yH) return [`${MB}islandsPlayedHours`, {
            hours: String(Math.floor(EO / OH))
          }];
          const kO = Math.floor(EO / yH);
          return 1 === kO ? [`${MB}islandsPlayedDay`] : [`${MB}islandsPlayedDays`, {
            days: String(kO)
          }]
        }(LO.baf2IslandLastPlayedMs, BO),
        vO = void 0 === (JO = LO.baf2IslandItems) ? null : 0 === JO ? [`${MB}islandsItemsNone`] : 1 === JO ? [`${MB}islandsItemsOne`] : [`${MB}islandsItems`, {
          count: String(JO)
        }];
      var JO;
      const pO = function(OO) {
          return OO ? 1 === OO ? [`${MB}islandsWaitingOne`] : [`${MB}islandsWaiting`, {
            count: String(OO)
          }] : null
        }(LO.baf2IslandWaiting),
        mO = LO.baf2IslandUnreadable,
        jO = LO.baf2IslandCoop,
        sO = RH(LO, QO, zO, hO, KO, nO),
        oO = (0, kO.useRef)(null);
      JH(null !== gO, oO);
      const iO = () => {
          var OO;
          wO(null), null === (OO = oO.current) || void 0 === OO || OO.focus()
        },
        lO = (OO, yO) => {
          iO(), null !== OO && DO(OO, yO)
        },
        TO = (OO, yO) => FO(`${yh}${OO}`, {
          time: dz(FO, yO)
        });
      return (0, Hz.jsxs)("li", {
        ref: oO,
        tabIndex: -1,
        className: QL()("Baf2IslandCard", {
          Active: GO,
          Pending: bO,
          Shared: void 0 !== jO
        }),
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Hz.jsx)("strong", {
            className: "Baf2IslandName",
            children: LO.baf2IslandName
          }), GO && (0, Hz.jsx)("span", {
            className: "Baf2IslandBadge",
            children: FO(`${yh}islandsOnThis`)
          }), jO && (0, Hz.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: FO(`${yh}islandsShared`)
          })]
        }), "member" === (null === jO || void 0 === jO ? void 0 : jO.baf2CoopRole) && (0, Hz.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: wH(FO, `${yh}islandsSharedBy`, {
            owner: jO.baf2CoopOwner
          })
        }), void 0 !== mO && (0, Hz.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: FO("newer" === mO ? `${yh}islandsUnreadable` : `${yh}islandsDamaged`)
        }), "corrupt" === mO && hO && (0, Hz.jsx)("p", {
          className: "Baf2IslandStats",
          children: FO(`${yh}islandsDamagedFull`)
        }), void 0 === mO && (0, Hz.jsxs)(Hz.Fragment, {
          children: [(0, Hz.jsx)(oH, {
            tier: LO.baf2IslandTier,
            t: FO
          }), (0, Hz.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Hz.jsx)("span", {
              children: 1 === LO.baf2IslandQuestsDone ? FO(`${yh}islandsQuestsDoneOne`) : FO(`${yh}islandsQuestsDone`, {
                count: String(LO.baf2IslandQuestsDone)
              })
            }), (0, Hz.jsx)("span", {
              children: 1 === LO.baf2IslandMachines ? FO(`${yh}islandsMachinesOne`) : FO(`${yh}islandsMachines`, {
                count: String(LO.baf2IslandMachines)
              })
            }), vO && (0, Hz.jsx)("span", {
              children: FO(vO[0], vO[1])
            }), pO && (0, Hz.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: FO(pO[0], pO[1])
            }), ZO && (0, Hz.jsx)("span", {
              children: FO(ZO[0], ZO[1])
            })]
          })]
        }), jO && void 0 === jO.baf2CoopState && "people" !== gO && (0, Hz.jsx)(zh, {
          members: jO.baf2CoopMembers,
          t: FO
        }), null === gO && (0, Hz.jsx)(nh, {
          card: LO,
          answered: tO,
          nowMs: HO,
          t: FO
        }), sO.note && (0, Hz.jsx)(iH, {
          note: sO.note,
          className: QL()({
            Unreachable: void 0 !== (null === jO || void 0 === jO ? void 0 : jO.baf2CoopState)
          }),
          t: FO
        }), "rename" === gO && (0, Hz.jsx)(kh, {
          card: LO,
          canRename: "enabled" === sO.rename,
          done: lO,
          t: FO
        }), "delete" === gO && (0, Hz.jsx)(Lh, {
          card: LO,
          canDelete: "enabled" === sO.delete,
          done: OO => {
            lO(OO, jO ? "delete" : void 0)
          },
          t: FO
        }), "people" === gO && (0, Hz.jsx)(dh, {
          card: LO,
          view: sO,
          blocked: nO,
          maxIslands: dO,
          answered: tO,
          nowMs: HO,
          done: iO,
          openSocial: cO,
          t: FO
        }), "leave" === gO && (0, Hz.jsx)(Hh, {
          className: "Leave",
          text: wH(FO, `${yh}islandsLeaveConfirm`, {
            island: LO.baf2IslandName,
            owner: null !== (yO = null === (EO = LO.baf2IslandCoop) || void 0 === EO ? void 0 : EO.baf2CoopOwner) && void 0 !== yO ? yO : ""
          }),
          ConfirmButton: nn.N,
          confirmLabel: FO(`${yh}islandsLeaveYes`),
          canConfirm: "enabled" === sO.leave,
          send: () => Eh(fO, LO),
          done: OO => {
            lO(OO, "leave"), null !== OO && GO && RO()
          },
          t: FO
        }), "unshare" === gO && (0, Hz.jsx)(Hh, {
          className: "Unshare",
          text: wH(FO, `${yh}islandsStopSharingConfirm`, {
            island: LO.baf2IslandName
          }),
          ConfirmButton: nn.o,
          confirmLabel: FO(`${yh}islandsStopSharing`),
          canConfirm: "enabled" === sO.unshare,
          send: () => fO.sendIslandEdit(Ey, {
            baf2CoopAction: "unshare",
            baf2IslandId: LO.baf2IslandId
          }),
          done: OO => {
            lO(OO), null !== OO && RO()
          },
          t: FO
        }), null === gO && !bO && (0, Hz.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": LO.baf2IslandName,
          children: [Qh(sO.switch) && (0, Hz.jsx)(nn.o, {
            disabled: "enabled" !== sO.switch,
            onClick: UO,
            children: "tryAgain" === sO.switchLabel ? FO(`${yh}islandsTryAgain`) : VO.switch > 0 ? TO("islandsSwitchIn", VO.switch) : FO(`${yh}islandsSwitch`)
          }), Qh(sO.rename) && (0, Hz.jsx)(nn.d, {
            disabled: "enabled" !== sO.rename,
            onClick: () => {
              wO("rename")
            },
            children: FO(`${yh}islandsRename`)
          }), Qh(sO.people) && (0, Hz.jsx)(nn.d, {
            disabled: "enabled" !== sO.people,
            onClick: () => {
              wO("people")
            },
            children: FO("players" === sO.peopleLabel ? `${yh}islandsPlayersButton` : `${yh}islandsInviteButton`)
          }), Qh(sO.unshare) && (0, Hz.jsx)(nn.d, {
            disabled: "enabled" !== sO.unshare,
            onClick: () => {
              wO("unshare")
            },
            children: FO(`${yh}islandsStopSharing`)
          }), Qh(sO.dismiss) && (0, Hz.jsx)(nn.d, {
            disabled: "enabled" !== sO.dismiss,
            onClick: () => {
              DO(Eh(fO, LO), "dismiss"), GO && RO()
            },
            children: FO(`${yh}islandsDismiss`)
          }), Qh(sO.leave) && (0, Hz.jsx)(nn.R, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== sO.leave,
            onClick: () => {
              wO("leave")
            },
            children: GO && VO.switch > 0 ? TO("islandsLeaveIn", VO.switch) : FO(`${yh}islandsLeave`)
          }), Qh(sO.delete) && (0, Hz.jsx)(nn.R, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== sO.delete,
            onClick: () => {
              wO("delete")
            },
            children: VO.change > 0 && sO.deleteWaits ? TO("islandsDeleteIn", VO.change) : FO(`${yh}islandsDelete`)
          })]
        })]
      })
    }
    const Vh = "buildAFactory2Game:";

    function th(OO) {
      let {
        invite: yO,
        actions: EO,
        full: LO,
        maxIslands: zO,
        waitSeconds: nO,
        focus: dO,
        focused: BO,
        join: HO,
        decline: QO,
        t: hO
      } = OO;
      const [VO, tO] = (0, kO.useState)(!1), gO = (0, kO.useRef)(null);
      JH(VO, gO), (0, kO.useEffect)((() => {
        var OO;
        dO && (tO(!0), null === (OO = gO.current) || void 0 === OO || OO.focus(), BO())
      }), [dO, BO]);
      const wO = function(OO, yO, EO, kO, LO) {
          return EO ? {
            join: !1,
            note: {
              key: `${MB}islandsJoinTooMany`,
              params: {
                max: String(kO)
              }
            }
          } : OO.baf2InvitePlayers >= LO ? {
            join: !1,
            note: {
              key: `${MB}islandsJoinFull`
            }
          } : {
            join: yO.switch,
            note: null
          }
        }(yO, EO, LO, zO, 10),
        bO = yO.baf2InviteIsland,
        DO = yO.baf2InvitePlayers,
        UO = () => {
          var OO;
          tO(!1), null === (OO = gO.current) || void 0 === OO || OO.focus()
        },
        RO = nO > 0 && null === wO.note ? hO(`${Vh}islandsJoinIn`, {
          time: dz(hO, nO)
        }) : hO(`${Vh}islandsJoin`);
      return (0, Hz.jsxs)("li", {
        ref: gO,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...VO ? ZH(UO) : {},
        children: [(0, Hz.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Hz.jsx)("strong", {
            className: "Baf2IslandName",
            children: bO
          })
        }), (0, Hz.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: wH(hO, `${Vh}islandsInvitedBy`, {
            owner: yO.baf2InviteOwner
          })
        }), (0, Hz.jsx)(oH, {
          tier: yO.baf2InviteTier,
          t: hO
        }), (0, Hz.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Hz.jsx)("span", {
            children: 1 === DO ? hO(`${Vh}islandsPlayersCountOne`) : hO(`${Vh}islandsPlayersCount`, {
              count: String(DO)
            })
          })
        }), wO.note && (0, Hz.jsx)(iH, {
          note: wO.note,
          t: hO
        }), VO && (0, Hz.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: wH(hO, `${Vh}islandsJoinConfirm`, {
            island: bO
          })
        }), !VO && (0, Hz.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": bO,
          children: [(0, Hz.jsx)(nn.o, {
            disabled: !wO.join,
            onClick: () => {
              var OO;
              tO(!0), null === (OO = gO.current) || void 0 === OO || OO.focus()
            },
            children: RO
          }), (0, Hz.jsx)(nn.d, {
            onClick: QO,
            children: hO(`${Vh}islandsDecline`)
          })]
        }), VO && (0, Hz.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Hz.jsx)(nn.o, {
            disabled: !wO.join,
            onClick: HO,
            children: hO(`${Vh}islandsJoinYes`)
          }), (0, Hz.jsx)(nn.d, {
            onClick: UO,
            children: hO(`${Vh}islandsCancel`)
          })]
        })]
      })
    }

    function gh(OO) {
      let {
        invites: yO,
        actions: EO,
        full: kO,
        maxIslands: LO,
        waitSeconds: zO,
        focus: nO,
        focused: dO,
        leave: BO,
        declined: HO,
        t: QO
      } = OO;
      const hO = Un();
      return (0, Hz.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Hz.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: QO(`${Vh}islandsInvitesTitle`)
        }), (0, Hz.jsx)("ul", {
          className: "Baf2IslandCards",
          children: yO.map((OO => {
            const yO = OO.baf2InviteId;
            return (0, Hz.jsx)(th, {
              invite: OO,
              actions: EO,
              full: kO,
              maxIslands: LO,
              waitSeconds: zO,
              focus: nO === yO,
              focused: dO,
              join: () => {
                hO.send(Ey, {
                  baf2CoopAction: "accept",
                  baf2InviteId: yO
                }), BO()
              },
              decline: () => {
                hO.send(Ey, {
                  baf2CoopAction: "decline",
                  baf2InviteId: yO
                }), HO(yO)
              },
              t: QO
            }, yO)
          }))
        })]
      })
    }
    const wh = "buildAFactory2Game:";

    function bh(OO) {
      let {
        cards: yO,
        activeName: EO,
        canStart: LO,
        waitSeconds: zO,
        leave: nO,
        t: dO
      } = OO;
      const BO = Un(),
        [HO, QO] = (0, kO.useState)(!1),
        [hO, VO] = (0, kO.useState)(""),
        tO = (0, kO.useRef)(null);
      JH(HO, tO), (0, kO.useEffect)((() => {
        var OO;
        HO && (null === (OO = tO.current) || void 0 === OO || OO.focus())
      }), [HO]);
      const gO = zH(yO),
        wO = kH(hO),
        bO = LH(wO),
        DO = () => {
          LO && !bO && (BO.send(yy, {
            baf2IslandsAction: "new",
            baf2IslandName: wO === gO ? "" : wO
          }), nO())
        },
        UO = () => {
          var OO;
          QO(!1), null === (OO = tO.current) || void 0 === OO || OO.focus()
        };
      return (0, Hz.jsxs)("li", {
        ref: tO,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...HO ? ZH(UO) : {},
        children: [(0, Hz.jsx)("strong", {
          className: "Baf2IslandName",
          children: dO(`${wh}islandsNewTitle`)
        }), !HO && (0, Hz.jsx)("p", {
          className: "Baf2IslandStats",
          children: dO(`${wh}islandsNewNote`)
        }), HO && (0, Hz.jsxs)(Hz.Fragment, {
          children: [(0, Hz.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: wH(dO, `${wh}islandsNewConfirm`, {
              name: EO
            })
          }), (0, Hz.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [dO(`${wh}islandsNewNameLabel`), (0, Hz.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: hO,
              placeholder: gO,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: vH,
              onChange: OO => {
                VO(OO.target.value)
              },
              ...GH(DO, UO)
            })]
          }), bO && (0, Hz.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: dO(`${wh}islandsNameReserved`)
          })]
        }), (0, Hz.jsxs)("div", {
          className: QL()("Baf2IslandButtons", {
            Stacked: HO
          }),
          children: [(0, Hz.jsx)(nn.o, {
            disabled: !LO || HO && bO,
            onClick: () => {
              if (!HO) return VO(gO), void QO(!0);
              DO()
            },
            children: zO > 0 ? dO(`${wh}islandsNewIn`, {
              time: dz(dO, zO)
            }) : dO(HO ? `${wh}islandsNewConfirmButton` : `${wh}islandsNew`)
          }), HO && (0, Hz.jsx)(nn.d, {
            onClick: UO,
            children: dO(`${wh}islandsCancel`)
          })]
        })]
      })
    }

    function Dh(OO) {
      var yO, EO;
      let {
        message: LO,
        arrivedAtMs: zO,
        close: nO,
        leave: dO,
        openSocial: BO
      } = OO;
      const HO = Un(),
        {
          t: QO
        } = (0, gL.B)(),
        hO = sH(1e3),
        [VO, tO] = (0, kO.useState)(null),
        [gO, wO] = (0, kO.useState)(new Map),
        [bO, DO] = (0, kO.useState)(new Set),
        UO = LO.baf2IslandCards,
        RO = function(OO, yO, EO, kO) {
          return (null !== OO && void 0 !== OO ? OO : []).filter((OO => yO + OO.baf2InviteLeftMs > EO && !kO.has(OO.baf2InviteId)))
        }(LO.baf2IslandsInvites, zO, hO, bO),
        KO = RO.map((OO => OO.baf2InviteId)).join(" "),
        cO = (0, kO.useRef)(null),
        FO = pH(cO);
      mH(), (0, kO.useEffect)((() => {
        var OO, yO;
        null !== (OO = cO.current) && void 0 !== OO && OO.contains(document.activeElement) || (null === (yO = cO.current) || void 0 === yO || yO.focus())
      }), [LO, KO]), (0, kO.useEffect)((() => {
        wO((OO => function(OO, yO, EO, kO) {
          const LO = new Map;
          for (const zO of yO) {
            const yO = OO.get(zO.baf2IslandId);
            yO && (void 0 !== yO.untilGone || kO < yO.answer) && VH(yO, zO, EO) && LO.set(zO.baf2IslandId, yO)
          }
          return LO.size === OO.size ? OO : LO
        }(OO, LO.baf2IslandCards, Date.now(), LO.baf2IslandsAnswered)))
      }), [LO]);
      const fO = EH(zO, LO.baf2IslandsWaitMs, hO),
        GO = LO.baf2IslandsBlocked,
        ZO = HH(GO, fO),
        vO = function(OO, yO) {
          const EO = HH(OO, 0);
          return {
            switch: EO.switch ? yO : 0,
            change: EO.change ? yO : 0
          }
        }(GO, fO),
        JO = UO.length >= LO.baf2IslandsMax,
        pO = UO.length > 0,
        mO = function(OO, yO, EO) {
          return OO + Math.max(0, EO - yO)
        }(LO.baf2IslandsNowMs, zO, hO),
        jO = null !== (yO = null === (EO = UO.find((OO => OO.baf2IslandActive))) || void 0 === EO ? void 0 : EO.baf2IslandName) && void 0 !== yO ? yO : "",
        sO = function(OO) {
          const yO = OO.filter(UH).length;
          return yO <= 1 && yO < OO.length
        }(UO),
        oO = !0 === LO.baf2IslandsCoop,
        iO = function(OO, yO) {
          const EO = OO.find((OO => OO.baf2IslandActive)),
            kO = null === EO || void 0 === EO ? void 0 : EO.baf2IslandCoop;
          return EO && "member" === (null === kO || void 0 === kO ? void 0 : kO.baf2CoopRole) ? {
            key: `${MB}islandsKeepOwnMember`,
            names: {
              owner: kO.baf2CoopOwner,
              island: EO.baf2IslandName
            }
          } : {
            key: yO ? `${MB}islandsKeepOwn` : `${MB}islandsKeepOwnSolo`
          }
        }(UO, oO),
        [lO, TO] = (0, kO.useState)(null);
      (0, kO.useEffect)((() => {
        void 0 !== LO.baf2IslandsFocusInvite && TO(LO.baf2IslandsFocusInvite)
      }), [LO]);
      const uO = (0, kO.useCallback)((() => {
          TO(null)
        }), []),
        qO = VO ? UO.find((OO => OO.baf2IslandId === VO.id)) : void 0,
        xO = VO && qO && "hidden" !== RH(qO, ZO, sO, JO, oO, GO)[VO.mode] ? VO : null;
      return (0, Hz.jsx)(zn.e, {
        close: nO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Hz.jsxs)("section", {
          ref: cO,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: FO ? {
            marginTop: `${FO.marginTop}px`,
            maxHeight: `${FO.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              children: [(0, Hz.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: QO(`${wh}islandsTitle`)
              }), pO && (0, Hz.jsx)("p", {
                children: QO(`${wh}islandsSubtitle`, {
                  count: String(UO.length),
                  max: String(LO.baf2IslandsMax)
                })
              })]
            }), (0, Hz.jsx)(nn.h, {
              ariaLabel: QO(`${wh}islandsClose`),
              onClick: nO
            })]
          }), (0, Hz.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== GO && (0, Hz.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: wH(QO, nH(GO, dH(UO)), {
                island: jO
              })
            }), pO && RO.length > 0 && (0, Hz.jsx)(gh, {
              invites: RO,
              actions: ZO,
              full: JO,
              maxIslands: LO.baf2IslandsMax,
              waitSeconds: vO.switch,
              focus: lO,
              focused: uO,
              leave: dO,
              declined: OO => {
                DO((yO => new Set(yO).add(OO)))
              },
              t: QO
            }), pO && (0, Hz.jsxs)(Hz.Fragment, {
              children: [JO && (0, Hz.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: QO(`${wh}islandsFull`, {
                  max: String(LO.baf2IslandsMax)
                })
              }), (0, Hz.jsx)("p", {
                className: "Baf2IslandsNote",
                children: wH(QO, iO.key, iO.names)
              }), (0, Hz.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [UO.map((OO => {
                  const yO = OO.baf2IslandId;
                  return (0, Hz.jsx)(hh, {
                    card: OO,
                    keepOwn: sO,
                    coopOn: oO,
                    openSocial: BO,
                    blocked: GO,
                    maxIslands: LO.baf2IslandsMax,
                    serverNowMs: mO,
                    nowMs: hO,
                    actions: ZO,
                    full: JO,
                    waits: vO,
                    answered: LO.baf2IslandsAnswered,
                    mode: (null === xO || void 0 === xO ? void 0 : xO.id) === yO ? xO.mode : null,
                    setMode: OO => {
                      tO(null === OO ? null : {
                        id: yO,
                        mode: OO
                      })
                    },
                    pending: VH(gO.get(yO), OO, hO),
                    onSent: (EO, kO) => {
                      wO((LO => {
                        const zO = {
                          atMs: Date.now(),
                          from: OO.baf2IslandName,
                          answer: EO
                        };
                        return new Map(LO).set(yO, kO ? {
                          ...zO,
                          untilGone: kO
                        } : zO)
                      }))
                    },
                    leave: dO,
                    switchTo: () => {
                      HO.send(yy, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: yO
                      }), dO()
                    },
                    t: QO
                  }, yO)
                })), !JO && (0, Hz.jsx)(bh, {
                  cards: UO,
                  activeName: jO,
                  canStart: ZO.change,
                  waitSeconds: vO.change,
                  leave: dO,
                  t: QO
                })]
              })]
            })]
          })]
        })
      })
    }
    var Uh = EO(4740);
    const Rh = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        OL: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Kh = Object.keys(Rh),
      ch = new Set([...Object.keys(qy), ...[...fy.Press.recipes, ...fy["Wire Mill"].recipes].map((OO => OO.output))]),
      Fh = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      fh = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Gh = / Bar$|Alloy$/,
      Zh = /Porkchop|Beef|Mutton|Venison|Steak/,
      vh = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Jh = (0, kO.memo)((function(OO) {
      let {
        item: yO,
        name: EO,
        amount: kO,
        selected: LO,
        small: zO,
        onPick: nO
      } = OO;
      return (0, Hz.jsxs)("button", {
        type: "button",
        className: QL()("Baf2TermTile", {
          On: LO,
          Small: zO
        }),
        "aria-label": `${EO}: ${kO}`,
        "aria-pressed": LO,
        onClick: () => {
          nO(yO)
        },
        children: [(0, Hz.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Hz.jsx)(bL.c, {
            itemName: yO,
            amount: 0
          })
        }), (0, Hz.jsx)("span", {
          className: "Baf2TermCount",
          children: zz(kO, 1e4)
        }), !zO && (0, Hz.jsx)("span", {
          className: "Baf2TermName",
          children: EO
        })]
      })
    }));

    function ph(OO) {
      let {
        store: yO,
        close: EO,
        send: LO
      } = OO;
      const {
        t: zO
      } = (0, gL.B)(), {
        isTouchScreen: nO
      } = (0, zL.r)(["isTouchScreen"]);
      ! function(OO) {
        const [yO, EO] = (0, kO.useState)(OO.version);
        (0, kO.useEffect)((() => (EO(OO.version), OO.subscribe((() => {
          EO(OO.version)
        })))), [OO])
      }(yO);
      const [dO, BO] = (0, kO.useState)("all"), [HO, QO] = (0, kO.useState)(!1), [hO, VO] = (0, kO.useState)(""), [tO, gO] = (0, kO.useState)(""), [wO, bO] = (0, kO.useState)(null), [DO, UO] = (0, kO.useState)(!1), [RO, KO, cO] = function() {
        const OO = (0, kO.useRef)(null),
          [yO, EO] = (0, kO.useState)(!1),
          LO = () => {
            const yO = OO.current;
            EO(null !== yO && yO.scrollLeft + yO.clientWidth < yO.scrollWidth - 1)
          };
        return (0, kO.useEffect)(LO), (0, kO.useEffect)((() => {
          const yO = OO.current;
          if (!yO) return;
          const EO = new ResizeObserver(LO);
          return EO.observe(yO), () => {
            EO.disconnect()
          }
        }), []), [OO, yO, LO]
      }(), FO = (0, kO.useMemo)((() => new Map), [zO]), fO = OO => {
        let yO = FO.get(OO);
        return void 0 === yO && (yO = function(OO, yO) {
          const EO = /^(.+) \((.+)\)$/.exec(OO);
          return EO ? yO(EO[2], EO[1]) : OO
        }((0, XL.h)(zO, OO), ((OO, yO) => zO("buildAFactory2Game:terminalTileKind", {
          kind: OO,
          base: yO
        }))), FO.set(OO, yO)), yO
      }, GO = yO.isReadOnly(), ZO = DO && !GO, vO = yO.recent(), JO = yO.items(), pO = tO.trim().toLowerCase(), mO = ZO ? yO.heldItems(wO) : ("recent" === dO ? vO : JO).filter((OO => {
        const yO = fO(OO);
        return ("all" === dO || "recent" === dO || function(OO) {
          return SL(OO) ? "farm" : Fh.test(OO) ? "nuclear" : Gh.test(OO) ? "bars" : Zh.test(OO) ? "farm" : fh.test(OO) ? "OL" : ch.has(OO) ? "parts" : vh.test(OO) ? "farm" : "other"
        }(OO) === dO) && ("" === pO || yO.toLowerCase().includes(pO)) && ("" === hO || yO.toUpperCase().startsWith(hO))
      })), jO = new Set(JO.map((OO => fO(OO).charAt(0).toUpperCase()))), sO = OO => ZO ? yO.heldAmount(OO) : yO.amount(OO), oO = !ZO && "recent" !== dO && vO.length > 0, iO = function(OO, yO) {
        return null !== OO && yO.includes(OO) ? OO : null
      }(wO, oO ? [...mO, ...vO] : mO), lO = null === iO ? 0 : yO.amount(iO), TO = null === iO ? 0 : sO(iO), uO = (0, kO.useCallback)((OO => {
        bO((yO => yO === OO ? null : OO))
      }), []), qO = OO => TO > 0 || ZO && null === iO && "fill" === OO && mO.length > 0, xO = ZO ? [
        ["one", zO("buildAFactory2Game:terminalStoreOne")],
        ["stack", zO("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", zO(null === iO ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", zO("buildAFactory2Game:terminalTakeOne")],
        ["stack", zO("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", zO("buildAFactory2Game:terminalFill")]
      ], NO = ZO ? zO("buildAFactory2Game:terminalStoreEmpty") : "" !== hO ? zO("buildAFactory2Game:terminalEmptyLetter", {
        letter: hO
      }) : "" !== pO ? zO("buildAFactory2Game:terminalEmptySearch", {
        query: tO
      }) : zO("buildAFactory2Game:terminalEmpty");
      return (0, Hz.jsx)(zn.e, {
        close: EO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Hz.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              children: [(0, Hz.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: zO(yO.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Hz.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Hz.jsx)("span", {
                  className: QL()({
                    Off: ZO
                  }),
                  children: zO("buildAFactory2Game:terminalSubtitle", {
                    count: String(yO.siloCount())
                  })
                }), !GO && (0, Hz.jsx)("span", {
                  className: QL()({
                    Off: !ZO
                  }),
                  children: zO("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !GO && (0, Hz.jsx)(Uh.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: zO("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: zO("buildAFactory2Game:terminalModeStore")
              }],
              value: ZO ? "store" : "take",
              onChange: OO => {
                UO("store" === OO), bO(null)
              },
              ariaLabel: zO("buildAFactory2Game:terminalModes")
            }), (0, Hz.jsx)(nn.h, {
              onClick: EO
            })]
          }), (0, Hz.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Hz.jsxs)("div", {
              className: QL()("Baf2TermTools", {
                Hidden: ZO
              }),
              children: [(0, Hz.jsx)("div", {
                ref: RO,
                className: QL()("Baf2TermChips", {
                  MoreRight: KO
                }),
                onScroll: cO,
                children: HO ? (0, Hz.jsxs)(Hz.Fragment, {
                  children: [(0, Hz.jsx)("button", {
                    type: "button",
                    "aria-label": zO("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      QO(!1), VO("")
                    },
                    children: "\u2190"
                  }), [...jO].sort().map((OO => (0, Hz.jsx)("button", {
                    type: "button",
                    className: QL()({
                      On: hO === OO
                    }),
                    onClick: () => {
                      VO(hO === OO ? "" : OO)
                    },
                    children: OO
                  }, OO)))]
                }) : (0, Hz.jsxs)(Hz.Fragment, {
                  children: [(0, Hz.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      QO(!0)
                    },
                    children: zO("buildAFactory2Game:terminalLetters")
                  }), Kh.map((OO => (0, Hz.jsx)("button", {
                    type: "button",
                    className: QL()({
                      On: dO === OO
                    }),
                    onClick: () => {
                      BO(OO)
                    },
                    children: zO(Rh[OO])
                  }, OO)))]
                })
              }), !nO && (0, Hz.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: tO,
                placeholder: zO("buildAFactory2Game:terminalSearch"),
                "aria-label": zO("buildAFactory2Game:terminalSearch"),
                onChange: OO => {
                  gO(OO.target.value)
                },
                onKeyDown: OO => {
                  OO.stopPropagation()
                }
              }), (0, Hz.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": zO("buildAFactory2Game:terminalResort"),
                title: zO("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  yO.resort()
                },
                children: "\u21c5"
              })]
            }), oO && (0, Hz.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Hz.jsx)("span", {
                children: zO(Rh.recent)
              }), vO.map((OO => (0, Hz.jsx)(Jh, {
                item: OO,
                name: fO(OO),
                amount: yO.amount(OO),
                selected: iO === OO,
                small: !0,
                onPick: uO
              }, OO)))]
            }), (0, Hz.jsx)("div", {
              className: "Baf2TermTiles",
              children: mO.length > 0 ? mO.map((OO => (0, Hz.jsx)(Jh, {
                item: OO,
                name: fO(OO),
                amount: sO(OO),
                selected: iO === OO,
                onPick: uO
              }, OO))) : (0, Hz.jsx)("p", {
                className: "Baf2TermEmpty",
                children: NO
              })
            }), (0, Hz.jsxs)("div", {
              className: QL()("Baf2TermActions", {
                Hidden: ZO && 0 === mO.length
              }),
              children: [(0, Hz.jsx)("span", {
                className: "Baf2TermPicked",
                children: GO ? (0, Hz.jsxs)(Hz.Fragment, {
                  children: [null !== iO && lO > 0 ? fO(iO) : zO("buildAFactory2Game:terminalVisiting"), (0, Hz.jsx)("small", {
                    children: zO("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== iO ? (0, Hz.jsxs)(Hz.Fragment, {
                  children: [fO(iO), (0, Hz.jsx)("small", {
                    children: zO("buildAFactory2Game:terminalStored", {
                      amount: lO.toLocaleString()
                    })
                  })]
                }) : zO(ZO ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !GO && xO.map((OO => {
                let [EO, kO] = OO;
                const zO = "fill" === EO ? nn.j : nn.d;
                return (0, Hz.jsx)(zO, {
                  className: "Baf2TermTake",
                  disabled: !qO(EO),
                  onClick: () => {
                    (OO => {
                      qO(OO) && LO(null === iO ? yO.putAll() : ZO ? yO.put(OO, iO) : yO.take(OO, iO))
                    })(EO)
                  },
                  children: kO
                }, EO)
              }))]
            })]
          })]
        })
      })
    }

    function mh(OO) {
      let {
        kind: yO,
        icon: EO,
        label: kO,
        number: LO,
        preview: zO,
        note: nO,
        tone: dO = null,
        share: BO,
        onExplain: HO
      } = OO;
      return (0, Hz.jsxs)("button", {
        type: "button",
        className: QL()("NxLane", yO, {
          Warn: "warn" === dO,
          Danger: "danger" === dO
        }),
        onClick: HO,
        children: [(0, Hz.jsxs)("span", {
          className: "NxLaneHead",
          children: [EO, (0, Hz.jsx)("span", {
            className: "NxLaneLabel",
            children: kO
          })]
        }), (0, Hz.jsxs)("span", {
          className: "NxLaneNum",
          children: [LO, zO && (0, Hz.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", zO]
          })]
        }), (0, Hz.jsx)("span", {
          className: "NxLaneNote",
          children: nO
        }), void 0 !== BO && (0, Hz.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, BO)) + "%"
          }
        })]
      })
    }

    function jh(OO) {
      let {
        kind: yO,
        step: EO,
        short: kO,
        planned: LO
      } = OO;
      return (0, Hz.jsx)("i", {
        className: QL()("NxPipe", yO, `Step${EO}`, {
          Short: kO,
          Planned: LO
        }),
        "aria-hidden": "true"
      })
    }

    function sh(OO) {
      let {
        max: yO,
        bands: EO,
        ticks: kO,
        now: LO,
        settle: zO,
        settleTone: nO,
        onExplain: dO
      } = OO;
      const BO = OO => Math.max(0, Math.min(yO, OO)) / yO * 100 + "%";
      let HO = 0;
      return (0, Hz.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: dO,
        children: [(0, Hz.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [EO.map((OO => {
            const yO = {
              bottom: BO(HO),
              height: `calc(${BO(OO.upTo)} - ${BO(HO)})`
            };
            return HO = OO.upTo, (0, Hz.jsx)("i", {
              className: QL()("NxGaugeBand", OO.kind),
              style: yO
            }, OO.kind)
          })), null !== LO && (0, Hz.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: BO(LO)
            }
          }), void 0 !== zO && null !== zO && (0, Hz.jsx)("i", {
            className: QL()("NxGaugeSettle", {
              Bad: "bad" === nO
            }),
            style: {
              bottom: BO(zO)
            }
          })]
        }), (0, Hz.jsx)("span", {
          className: "NxGaugeTicks",
          children: kO.map((OO => (0, Hz.jsx)("small", {
            style: {
              bottom: BO(OO)
            },
            children: OO
          }, OO)))
        })]
      })
    }

    function oh(OO) {
      const [yO, EO] = (0, kO.useState)(null), [LO, zO] = (0, kO.useState)((() => {
        try {
          return null === window.localStorage.getItem(OO)
        } catch {
          return !1
        }
      })), nO = (0, kO.useRef)(null);
      (0, kO.useEffect)((() => () => {
        null !== nO.current && clearTimeout(nO.current)
      }), []);
      const dO = (0, kO.useCallback)((yO => {
          EO(yO), zO(!1);
          try {
            window.localStorage.setItem(OO, "1")
          } catch {}
          null !== nO.current && clearTimeout(nO.current), nO.current = setTimeout((() => {
            nO.current = null, EO(null)
          }), 5e3)
        }), [OO]),
        BO = (0, kO.useCallback)(((yO, EO) => {
          const kO = `${OO}:${yO}`;
          try {
            if (null !== window.localStorage.getItem(kO)) return;
            window.localStorage.setItem(kO, "1")
          } catch {
            return
          }
          dO(EO)
        }), [dO, OO]);
      return {
        explained: yO,
        hinting: LO,
        explain: dO,
        explainOnce: BO
      }
    }

    function ih(OO) {
      let {
        text: yO,
        tone: EO,
        explained: kO
      } = OO;
      return (0, Hz.jsxs)("p", {
        className: QL()("NxStatus", null === kO ? EO : "Explain"),
        "aria-live": "polite",
        children: [null !== kO && (0, Hz.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== kO && void 0 !== kO ? kO : yO]
      })
    }
    const lh = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Th(OO, yO) {
      const EO = Number(OO[yO]);
      return 1 === EO || 2 === EO || 3 === EO ? EO : 0
    }

    function uh(OO) {
      return !!nB("reactor", OO.baf2RxNeed) || void 0 !== OO.baf2RxLayout && OO.baf2RxNeed.some((OO => {
        let [yO, EO] = OO;
        return EO > 0 && lh.includes(yO)
      }))
    }
    const qh = "buildAFactory2Game:";

    function xh(OO) {
      let {
        status: yO,
        store: EO,
        busy: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)();
      return function(OO) {
        return 0 !== (OO.baf2RxFlags & TO) && (!OO.baf2RxFormed || void 0 !== OO.baf2RxLayout)
      }(yO) ? (0, Hz.jsx)(nn.j, {
        disabled: !uh(yO) || kO,
        onClick: () => {
          EO.tap("fill", (() => {
            EO.send("fill")
          }))
        },
        children: LO(void 0 !== yO.baf2RxLayout ? `${qh}rxFillLayout` : `${qh}rxFill`)
      }) : null
    }

    function Nh(OO) {
      let {
        status: yO,
        store: EO,
        readOnly: LO,
        bare: zO = !1
      } = OO;
      const {
        t: nO
      } = (0, gL.B)(), dO = yO.baf2RxLayout, [BO, HO, QO] = yO.baf2RxDims, hO = (0, kO.useMemo)((() => {
        if (void 0 === dO) return 0;
        const OO = Uint8Array.from(dO, ((OO, yO) => Th(dO, yO)));
        return Td([BO - 2, HO - 2, QO - 2], OO).max
      }), [dO, BO, HO, QO]);
      return void 0 === dO ? null : (0, Hz.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!zO && (0, Hz.jsx)("span", {
          className: "Baf2RxHint",
          children: nO(`${qh}rxLayoutLine`, {
            amount: tB(hO)
          })
        }), !LO && (0, Hz.jsx)(nn.d, {
          onClick: () => {
            EO.send("layout", 0)
          },
          children: nO(`${qh}rxLayoutHide`)
        })]
      })
    }
    const Ih = "buildAFactory2Game:",
      Yh = {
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

    function Xh(OO) {
      let {
        id: yO,
        title: EO,
        body: kO,
        bodyParams: LO,
        yes: zO,
        cancel: nO,
        confirm: dO
      } = OO;
      const {
        t: BO
      } = (0, gL.B)();
      return (0, Hz.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": yO,
        children: [(0, Hz.jsx)("h3", {
          id: yO,
          children: BO(EO)
        }), (0, Hz.jsx)("p", {
          children: BO(kO, LO)
        }), (0, Hz.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Hz.jsx)(nn.g, {
            onClick: nO,
            children: BO(`${Ih}rxCancel`)
          }), (0, Hz.jsx)(nn.N, {
            onClick: dO,
            children: BO(zO)
          })]
        })]
      })
    }

    function ah(OO) {
      const [yO, EO] = (0, kO.useState)((() => OO.get()));
      return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
        EO(OO.get())
      })))), [OO]), yO
    }

    function Ch(OO) {
      let {
        kind: yO,
        cap: EO,
        busy: LO = !1,
        whyNot: zO = null,
        apart: nO
      } = OO;
      const {
        t: dO
      } = (0, gL.B)(), [BO, HO] = (0, kO.useState)(!1), QO = null !== zO, hO = (0, kO.useRef)(null);
      if ((0, kO.useEffect)((() => {
          QO && HO(!1)
        }), [QO]), (0, kO.useLayoutEffect)((() => {
          var OO;
          const yO = null === (OO = hO.current) || void 0 === OO ? void 0 : OO.firstElementChild;
          QO ? null === yO || void 0 === yO || yO.setAttribute("aria-disabled", "true") : LO || null === yO || void 0 === yO || yO.removeAttribute("aria-disabled")
        })), !BO || QO) return (0, Hz.jsx)("span", {
        ref: hO,
        className: "Baf2RxApartWrap",
        children: (0, Hz.jsx)(nn.g, {
          disabled: LO,
          className: QL()({
            Baf2RxNotYet: QO
          }),
          onClick: () => {
            zO ? zO() : HO(!0)
          },
          children: dO(`${Ih}rxApart`)
        })
      });
      const VO = "battery" === yO,
        tO = void 0 === EO ? `${Ih}batApartConfirmBodyPlan` : `${Ih}batApartConfirmBody`;
      return (0, Hz.jsx)(Xh, {
        id: `baf2ApartTitle_${yO}`,
        title: VO ? `${Ih}batApartConfirmTitle` : `${Ih}rxApartConfirmTitle`,
        body: VO ? tO : `${Ih}rxApartConfirmBody`,
        bodyParams: void 0 === EO ? void 0 : {
          cap: EO
        },
        yes: `${Ih}rxApart`,
        cancel: () => {
          HO(!1)
        },
        confirm: () => {
          HO(!1), nO()
        }
      })
    }

    function Ph(OO) {
      let {
        mood: yO,
        big: EO
      } = OO;
      const kO = Yh[yO],
        LO = [];
      return kO.rows.forEach(((OO, yO) => {
        for (let EO = 0; EO < OO.length; EO++) "." !== OO[EO] && LO.push((0, Hz.jsx)("rect", {
          x: EO + 1,
          y: yO + 1,
          width: 1,
          height: 1,
          fill: "w" === OO[EO] ? "#8fd3ff" : kO.colour
        }, `${EO},${yO}`))
      })), (0, Hz.jsxs)("svg", {
        className: QL()("Baf2RxFace", {
          Big: EO,
          Alarm: "alarm" === yO
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Hz.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Hz.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), LO]
      })
    }

    function rh(OO) {
      return Lz(OO, "+").replace("+", "")
    }

    function Wh(OO) {
      let {
        kind: yO,
        dims: EO,
        cap: kO,
        disabled: LO,
        compact: zO,
        resize: nO
      } = OO;
      const {
        t: dO
      } = (0, gL.B)(), {
        min: BO,
        max: HO
      } = pE(yO), QO = Math.min(kO, HO), hO = [`${Ih}rxWide`, `${Ih}rxTall`, `${Ih}rxDeep`], VO = {
        w: String(EO[0]),
        h: String(EO[1]),
        d: String(EO[2]),
        blocks: String(VB(yO, EO))
      };
      return (0, Hz.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Hz.jsx)("div", {
          className: "Baf2RxSteppers",
          children: EO.map(((OO, yO) => {
            const zO = kO => {
                const LO = [EO[0], EO[1], EO[2]];
                LO[yO] = OO + kO, nO(LO)
              },
              VO = OO >= QO;
            return (0, Hz.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Hz.jsx)("button", {
                type: "button",
                "aria-label": dO(`${Ih}rxSmaller`),
                disabled: LO || OO <= BO,
                onClick: () => {
                  zO(-1)
                },
                children: "\u2212"
              }), (0, Hz.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [OO, (0, Hz.jsx)("small", {
                  children: dO(hO[yO])
                })]
              }), (0, Hz.jsx)("button", {
                type: "button",
                "aria-label": dO(`${Ih}rxBigger`),
                disabled: LO || VO,
                onClick: () => {
                  zO(1)
                },
                children: VO && kO < HO ? "\ud83d\udd12" : "+"
              })]
            }, hO[yO])
          }))
        }), !zO && (0, Hz.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === yO ? dO(`${Ih}rxSizeLine`, {
            ...VO,
            water: String(hB(EO))
          }) : dO(`${Ih}batSizeLine`, VO)
        })]
      })
    }

    function Ah(OO) {
      let {
        on: yO,
        label: EO,
        disabled: kO,
        locked: LO,
        pending: zO,
        toggle: nO
      } = OO;
      return (0, Hz.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": yO,
        disabled: kO,
        "aria-disabled": LO || void 0,
        className: QL()("Baf2RxSwitch", {
          On: yO,
          Locked: LO,
          Pending: zO
        }),
        onClick: nO,
        children: [(0, Hz.jsx)("span", {
          className: "Baf2RxKnob"
        }), EO]
      })
    }
    const eh = "buildAFactory2Game:",
      Sh = .95;

    function Mh(OO, yO) {
      return 0 !== (OO.baf2RxFlags & yO)
    }

    function OV(OO) {
      return "cryo" === OO ? zy.l : zy.m
    }

    function yV(OO) {
      var yO, EO, kO, LO, zO, nO, dO, BO, HO;
      return OO.baf2RxCryo ? {
        kV: "cryo",
        usePerS: null !== (LO = OO.baf2RxCryoUse) && void 0 !== LO ? LO : 0,
        needPerS: null !== (zO = OO.baf2RxCryoNeed) && void 0 !== zO ? zO : 0,
        inPerS: null !== (nO = OO.baf2RxCryoIn) && void 0 !== nO ? nO : 0,
        stored: null !== (dO = OO.baf2RxCryoStored) && void 0 !== dO ? dO : 0,
        makersShort: null !== (BO = OO.baf2RxMixersShort) && void 0 !== BO ? BO : 0,
        waterBeside: null !== (HO = OO.baf2RxWaterUse) && void 0 !== HO ? HO : 0,
        pct: OO.baf2RxWater
      } : {
        kV: "water",
        usePerS: null !== (yO = OO.baf2RxWaterUse) && void 0 !== yO ? yO : 0,
        needPerS: null !== (EO = OO.baf2RxWaterNeed) && void 0 !== EO ? EO : 0,
        inPerS: OO.baf2RxWaterIn,
        stored: OO.baf2RxWaterStored,
        makersShort: null !== (kO = OO.baf2RxCondensersShort) && void 0 !== kO ? kO : 0,
        waterBeside: 0,
        pct: OO.baf2RxWater
      }
    }

    function EV(OO) {
      const yO = "running" === OO.baf2RxState || "idle" === OO.baf2RxState;
      return OO.baf2RxFormed && OO.baf2RxTarget !== OO.baf2RxThrottle && yO ? kV(OO, OO.baf2RxTarget) : null
    }

    function kV(OO, yO) {
      const [EO, kO, LO, , , , zO, , nO] = OO.baf2RxStats, dO = Mh(OO, iO), BO = yV(OO), HO = BO.pct / 100, {
        gen: QO,
        out: hO,
        load: VO
      } = function(OO, yO, EO, kO) {
        const LO = EO ? Jd : 1,
          zO = Math.min(OO.fuelHeat * LO * Math.max(0, Math.min(1, yO)), OO.size * LO);
        return {
          gen: zO,
          out: zO,
          load: Wd(zO, OO.cooling, kO)
        }
      }({
        fuelHeat: EO,
        cooling: kO,
        size: LO
      }, yO / 100, dO, HO), tO = ed(zO || ld(...OO.baf2RxDims)), gO = OO.baf2RxHeat, wO = Math.abs(VO - gO), bO = function(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zy.m;
        const zO = EO ? Jd : 1,
          nO = Math.min(OO.fuelHeat * zO * yO / 100, OO.size * zO),
          dO = nO,
          BO = OO.fuelHeat * zO,
          HO = OO.cooling * rd(kO.pct / 100),
          QO = BO > 0 && HO < OO.size * zO ? Math.floor(100 * HO / BO) : 100,
          hO = nO * LO - kO.inPerS;
        return {
          out: dO,
          hotAbove: QO >= 100 ? null : Math.max(0, QO),
          waterSecs: kO.pct >= 100 && hO > 1e-6 ? Math.max(0, kO.stored) / hO : null
        }
      }({
        fuelHeat: EO,
        cooling: kO,
        size: LO
      }, yO, dO, {
        pct: BO.pct,
        inPerS: BO.inPerS,
        stored: BO.stored
      }, OV(BO.kV));
      return {
        pct: yO,
        out: hO,
        coolPerS: QO * OV(BO.kV),
        pelletsPerMin: nO > 0 ? hO / nO * 60 : 0,
        settle: VO,
        settleS: wO > 2 ? tO * Math.log(wO / 2) : 0,
        overheatS: VO > 100 && gO < 100 ? tO * Math.log((VO - gO) / (VO - 100)) : null,
        hotAbove: bO.hotAbove,
        coolantSecs: bO.waterSecs
      }
    }

    function LV(OO) {
      return OO.baf2RxThrottle <= 0 && "running" !== OO.baf2RxState ? 0 : kV(OO, OO.baf2RxTarget).pelletsPerMin / 60
    }

    function zV(OO, yO) {
      if (OO <= 0 || yO <= 0) return 0;
      const EO = OO / yO;
      return EO < .25 ? 1 : EO < .5 ? 2 : EO < .8 ? 3 : 4
    }

    function nV(OO, yO) {
      const EO = {};
      for (const [kO, LO] of Object.entries(yO.params)) EO[kO] = "time" === kO ? dz(OO, LO) : "amount" === kO ? tB(LO) : String(Math.round(LO));
      return OO(yO.key, EO)
    }

    function dV(OO, yO) {
      return {
        key: `${eh}${OO}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: yO
      }
    }

    function BV(OO) {
      var yO;
      const EO = Mh(OO, iO),
        kO = "running" === OO.baf2RxState,
        LO = yB(OO),
        zO = OO.baf2RxHeat;
      var nO;
      if (kO && zO > Zd) return {
        key: null !== (nO = LO.fix) && void 0 !== nO ? nO : `${eh}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const dO = kO ? kV(OO, OO.baf2RxTarget).coolantSecs : null,
        BO = "cryo" === yV(OO).kV;
      if (null !== dO && dO >= 1 && dO <= 30) return dV(BO ? "rxWarnCryo" : "rxWarnWater", "bad");
      const HO = sd(ld(...OO.baf2RxDims)).waste,
        QO = kO ? dB(OO, HO, LV(OO)).fullInS : null;
      if (null !== QO && QO <= 120 && OO.baf2RxWaste >= .5 * HO) return dV("rxWarnWaste", "warn");
      if (null !== dO && dO >= 1) return dV(BO ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: dO
      });
      const hO = "noWater" === OO.baf2RxState && zO > Zd;
      if (OO.baf2RxDamage >= 1 && !hO) return dV("rxDamagedHeals", "warn", {
        pct: OO.baf2RxDamage
      });
      if (OO.baf2RxCryoCut) return dV("rxFix_cryoCut", "warn");
      const VO = yV(OO);
      if ("noWater" === OO.baf2RxState && "cryo" === VO.kV) return dV("noWater" === OO.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const tO = LO.fix === `${eh}rxFix_scramCool` || "idle" === OO.baf2RxState && OO.baf2RxTarget <= 0;
      if (tO && OO.baf2RxFuel <= 0) return dV("rxFix_noFuel", "warn");
      if (tO && OO.baf2RxWaterIn <= 0 && (null !== (yO = OO.baf2RxCryoIn) && void 0 !== yO ? yO : 0) <= 0) return dV("rxFix_noWater", "warn");
      const gO = LO.fix === `${eh}rxFix_scramCool` ? kB(OO) : null;
      if (null !== gO) return {
        key: gO.key,
        params: {
          amount: gO.amount
        },
        tone: "info"
      };
      if ("running" !== OO.baf2RxState && "idle" !== OO.baf2RxState && null !== LO.fix) return {
        key: LO.fix,
        params: {},
        tone: "scram" === OO.baf2RxState ? "info" : hO ? "bad" : "warn"
      };
      var wO;
      if ("idle" === OO.baf2RxState && OO.baf2RxTarget <= 0) return {
        key: null !== (wO = LO.fix) && void 0 !== wO ? wO : `${eh}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const bO = OO.baf2RxCryoStarved;
      if ("cryo" === VO.kV && bO && VO.needPerS > 0 && VO.usePerS < Sh * VO.needPerS) return dV("noWater" === bO ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const DO = "cryo" === VO.kV,
        UO = VO.needPerS > 0 && VO.usePerS < Sh * VO.needPerS;
      if (DO ? UO || VO.makersShort > 0 && VO.pct < 100 : VO.pct < 100) {
        const yO = DO && UO ? Math.floor(100 * VO.usePerS / VO.needPerS) : Math.min(100, VO.pct);
        if (VO.makersShort > 0) {
          return dV(`${DO?"rxCryoShortLine":"rxWaterShortLine"}${1===VO.makersShort?"One":""}${!DO&&OO.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: yO,
            count: VO.makersShort
          })
        }
        return dV(DO ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: yO
        })
      }
      const RO = function(OO) {
        const [yO, EO, kO] = OO.baf2RxStats, LO = yV(OO), zO = Ad({
          fuelHeat: yO,
          cooling: EO,
          size: kO
        }, "cryo" === LO.kV ? zy.f : 1, !0);
        return Math.max(0, zO * OV(LO.kV) - LO.inPerS)
      }(OO);
      if (EO && RO > 0) return dV("cryo" === VO.kV ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(RO)
      });
      if (zO >= Cd) return dV("rxHotLine", "warn");
      const KO = kV(OO, OO.baf2RxTarget);
      var cO;
      if (null !== KO.overheatS) return dV("rxWillOverheat", "bad", {
        pct: OO.baf2RxTarget,
        time: KO.overheatS,
        safe: null !== (cO = KO.hotAbove) && void 0 !== cO ? cO : 100
      });
      if (Math.abs(KO.settle - zO) >= 3) return dV("rxSettling", "info", {
        pct: OO.baf2RxTarget,
        heat: Math.round(KO.settle),
        time: KO.settleS
      });
      const FO = kB(OO);
      if (null !== FO) return {
        key: FO.key,
        params: {
          amount: FO.amount
        },
        tone: "info"
      };
      const fO = function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== yO && ("running" !== yO || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === OO.rods ? `${Sd}rxLimitNoRods` : `${Sd}rxLimit_${Xd(OO)}`
      }({
        rods: OO.baf2RxStats[3],
        ...EB(OO)
      }, OO.baf2RxState, OO.baf2RxOut >= Sh * OO.baf2RxMaxNow, !1);
      if (fO === `${eh}rxLimit_size`) {
        const [yO, , EO, kO] = OO.baf2RxStats, LO = kO > 0 && yO > 0 ? Math.ceil(EO / (yO / kO) - 1e-9) : kO, zO = OO.baf2RxDims.every((OO => OO >= pE("reactor").max));
        if (LO < kO) return dV(zO ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: LO,
          have: kO
        });
        if (zO) return dV("rxLimit_sizeMax", "info")
      }
      return null !== fO ? {
        key: fO,
        params: {},
        tone: "info"
      } : dV("rxSteady", "ok", {
        pct: OO.baf2RxTarget
      })
    }

    function HV(OO) {
      var yO;
      if (OO.melted) return dV("rxMeltedBody", "bad");
      if (-1 === OO.bad) return dV("rxFix_noRoom", "warn");
      if (OO.bad > 0) return dV(1 === OO.bad ? "rxBadOne" : "rxBad", "warn", {
        count: OO.bad
      });
      if (OO.left > 0) {
        const yO = 1 === OO.left ? "One" : "";
        return dV(OO.canFill ? `rxPlanLeft${yO}` : `rxPlanLeftNoFill${yO}`, "info", {
          count: OO.left
        })
      }
      if (0 === OO.rods) return dV("rxLimitNoRods", "warn");
      const EO = null !== (yO = OO.idle) && void 0 !== yO ? yO : 0;
      return EO > 0 ? dV(1 === EO ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: EO
      }) : dV("rxPlanReady", "ok")
    }

    function QV(OO) {
      return Math.floor(Math.max(0, OO[1] - 1) / 2)
    }

    function hV(OO) {
      if (OO >= qd && OO < xd) {
        const yO = OO - qd;
        return {
          key: 0 === yO ? `${eh}rxWhy_rodAlone` : 1 === yO ? `${eh}rxWhy_rodOne` : `${eh}rxWhy_rod`,
          params: {
            count: String(yO),
            heat: String(Dd * (1 + Ud * yO))
          }
        }
      }
      return OO === xd ? {
        key: `${eh}rxWhy_channel`,
        params: {
          amount: String(Kd)
        }
      } : OO === Nd ? {
        key: `${eh}rxWhy_deadChannel`,
        params: {}
      } : OO === Id ? {
        key: `${eh}rxWhy_graphite`,
        params: {}
      } : {
        key: `${eh}rxWhy_core`,
        params: {}
      }
    }
    const VV = "buildAFactory2Game:";

    function tV(OO, yO) {
      return 0 !== (OO.baf2RxFlags & yO)
    }

    function gV(OO) {
      let {
        status: yO,
        pending: EO,
        store: kO,
        explain: LO
      } = OO;
      const {
        t: zO
      } = (0, gL.B)(), nO = tV(yO, oO), dO = yO.baf2RxTarget, BO = yO.baf2RxThrottle, HO = function(OO) {
        return {
          press: () => {
            OO.throttlePress()
          },
          drag: yO => {
            OO.throttleDrag(yO)
          },
          release: () => {
            OO.throttleRelease()
          }
        }
      }(kO), QO = null === (hO = kV(yO, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, hO - 10),
        red: hO
      };
      var hO;
      return (0, Hz.jsxs)("div", {
        className: QL()("Baf2RxThrottle", {
          Off: nO
        }),
        onClick: () => {
          nO && LO(`${VV}rxWhy_startFirst`)
        },
        children: [(0, Hz.jsx)("span", {
          className: "HideNarrow",
          children: zO(`${VV}rxThrottle`)
        }), (0, Hz.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Hz.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: dO,
            disabled: nO,
            style: nO ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": zO(`${VV}rxThrottle`),
            onPointerDown: () => {
              HO.press();
              const OO = () => {
                window.removeEventListener("pointerup", OO), window.removeEventListener("pointercancel", OO), HO.release()
              };
              window.addEventListener("pointerup", OO), window.addEventListener("pointercancel", OO)
            },
            onKeyUp: HO.release,
            onChange: OO => {
              HO.drag(Number(OO.target.value))
            }
          }), (0, Hz.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${QO.amber}%, #ffb020 ${QO.amber}% ${QO.red}%, #ff3b30 ${QO.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Hz.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${BO}% + ${8*(1-BO/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Hz.jsxs)("b", {
          children: [`${dO}%`, (0, Hz.jsx)("i", {
            className: QL()("Baf2RxPendingDot", {
              On: EO
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function wV(OO) {
      let {
        status: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)(), kO = kV(yO, yO.baf2RxTarget), LO = yV(yO).kV, zO = EO("cryo" === LO ? `${VV}rxRateCryo` : `${VV}rxRateWater`, {
        rate: rh(kO.coolPerS)
      }), nO = EO(`${VV}rxChain`, {
        pct: String(yO.baf2RxTarget),
        out: tB(kO.out),
        heat: String(Math.round(kO.settle)),
        coolant: zO
      }), dO = null !== kO.coolantSecs ? kO.coolantSecs >= 1 ? EO("cryo" === LO ? `${VV}rxThrottleCryoOut` : `${VV}rxThrottleWaterOut`, {
        time: dz(EO, kO.coolantSecs)
      }) : EO("cryo" === LO ? `${VV}rxThrottleCryoDry` : `${VV}rxThrottleWaterDry`) : null;
      return (0, Hz.jsxs)("p", {
        className: "Baf2RxChain",
        children: [nO, null !== dO ? (0, Hz.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", dO]
        }) : (0, Hz.jsxs)("span", {
          children: [" \xb7 ", EO(`${VV}rxChainPellets`, {
            amount: gB(kO.pelletsPerMin)
          })]
        })]
      })
    }

    function bV(OO) {
      let {
        view: yO,
        store: EO,
        explain: LO,
        explainOnce: zO
      } = OO;
      const {
        t: nO
      } = (0, gL.B)(), {
        status: dO
      } = yO, [BO, HO] = (0, kO.useState)(!1), QO = tV(dO, oO), VO = tV(dO, iO), tO = !tV(dO, uO), gO = dO.baf2RxHeat > 100;
      return (0, Hz.jsxs)(Hz.Fragment, {
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Hz.jsx)(gV, {
            status: dO,
            pending: yO.throttlePending,
            store: EO,
            explain: LO
          }), (0, Hz.jsx)(Ah, {
            on: VO,
            label: VO ? nO(`${VV}rxOdLeft`, {
              time: dz(nO, dO.baf2RxOdLeft)
            }) : nO(`${VV}rxOverdrive`),
            locked: tO,
            pending: 0 !== (yO.pendingFlags & iO),
            toggle: () => {
              tO ? LO(`${VV}rxOverdriveTier`, {
                amount: String(hO(13))
              }) : VO ? EO.setFlag(iO, !1) : yO.odConfirmed ? EO.setFlag(iO, !0) : HO(!0)
            }
          }), QO || yO.startGuard ? (0, Hz.jsx)(nn.o, {
            disabled: yO.busy.has("start") || yO.startGuard,
            onClick: () => {
              EO.tap("start", (() => {
                EO.setFlag(oO, !1)
              }))
            },
            children: nO(yO.startGuard ? `${VV}rxStarting` : `${VV}rxStart`)
          }) : (0, Hz.jsx)("span", {
            className: QL()("Baf2RxScram", {
              Pulse: gO
            }),
            children: (0, Hz.jsx)(nn.N, {
              onClick: () => {
                EO.shutDown()
              },
              children: nO(`${VV}rxScram`)
            })
          })]
        }), (0, Hz.jsx)(wV, {
          status: dO
        }), BO && (0, Hz.jsx)(Xh, {
          id: "baf2RxOdTitle",
          title: `${VV}rxOdConfirmTitle`,
          body: `${VV}rxOdConfirmBody`,
          yes: `${VV}rxOdConfirm`,
          cancel: () => {
            HO(!1)
          },
          confirm: () => {
            HO(!1), EO.tap("odConfirm", (() => {
              EO.confirmOverdrive(), EO.setFlag(iO, !0)
            })), zO(`${VV}rxWhy_overdrive`)
          }
        })]
      })
    }

    function DV(OO) {
      let {
        view: yO,
        store: EO,
        keepSize: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), {
        status: zO
      } = yO;
      return (0, Hz.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Hz.jsx)(Wh, {
          kind: "reactor",
          dims: yO.dims,
          cap: zO.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: OO => {
            EO.resize(OO)
          }
        }), kO ? (0, Hz.jsx)(nn.g, {
          onClick: kO,
          children: LO(`${VV}rxKeepSize`)
        }) : (0, Hz.jsxs)(Hz.Fragment, {
          children: [(0, Hz.jsx)(Ah, {
            on: yO.guide,
            label: LO(`${VV}rxGuide`),
            toggle: () => {
              EO.toggleGuide()
            }
          }), tV(zO, xO) && (0, Hz.jsx)(Ah, {
            on: yO.starter,
            label: LO(`${VV}rxStarter`),
            toggle: () => {
              EO.toggleStarter()
            }
          }), (0, Hz.jsx)(xh, {
            status: zO,
            store: EO,
            busy: yO.busy.has("fill")
          })]
        })]
      })
    }

    function UV(OO) {
      let {
        need: yO,
        kind: EO = "reactor",
        explain: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), zO = yO.length <= 3, nO = yO.reduce(((OO, yO) => {
        let [, EO] = yO;
        return OO + EO
      }), 0);
      return (0, Hz.jsxs)("div", {
        className: QL()("Baf2RxParts", {
          Compact: !zO
        }),
        onClick: () => {
          kO("battery" === EO ? `${VV}batWhy_store` : `${VV}rxShellHint`)
        },
        children: [nO > 0 && (0, Hz.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === nO ? LO(`${VV}rxBlocksOne`) : LO(`${VV}rxBlocks`, {
            blocks: String(nO)
          })
        }), 0 === yO.length ? (0, Hz.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: LO("battery" === EO ? `${VV}batPartsDone` : `${VV}rxShellDone`)
        }) : zB(yO).map((OO => {
          let [yO, EO, kO] = OO;
          const nO = function(OO) {
            const yO = QB[OO];
            if (void 0 === yO) return null;
            const [EO, kO, LO] = BB[yO].colour.map((OO => Math.round(255 * OO)));
            return `rgb(${EO}, ${kO}, ${LO})`
          }(yO);
          return (0, Hz.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, XL.h)(LO, yO),
            children: [(0, Hz.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === nO ? {
                visibility: "hidden"
              } : {
                background: nO
              },
              title: LO(`${VV}rxShopGhost`)
            }), (0, Hz.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Hz.jsx)(bL.c, {
                itemName: yO,
                amount: 0
              })
            }), (0, Hz.jsx)("span", {
              className: "Baf2RxChipName",
              children: zO ? `${EO} ${dO=(0,XL.h)(LO,yO),dO.replace(/^(Reactor|Battery) (?=\S)/,"")}` : EO
            }), kO >= EO ? (0, Hz.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Hz.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: zO ? LO(`${VV}rxShopShort`, {
                count: String(EO - kO)
              }) : "\u2212" + (EO - kO)
            })]
          }, yO);
          var dO
        }))]
      })
    }
    const RV = "buildAFactory2Game:";

    function KV(OO) {
      var yO, EO, LO, zO, nO, dO, BO;
      let {
        store: HO,
        close: QO
      } = OO;
      const {
        t: hO
      } = (0, gL.B)(), VO = Un(), tO = ah(HO), {
        explained: gO,
        explain: wO
      } = oh("baf2RxExplained"), bO = (0, kO.useCallback)(((OO, yO) => {
        wO(hO(OO, yO))
      }), [wO, hO]), DO = null === tO || void 0 === tO ? void 0 : tO.status, UO = !0 === (null === DO || void 0 === DO ? void 0 : DO.baf2BatReadOnly), RO = OO => {
        DO && VO.send(jO, sO(DO.baf2BatAt, OO))
      }, [KO, cO, FO] = null !== (yO = null === tO || void 0 === tO ? void 0 : tO.dims) && void 0 !== yO ? yO : [0, 0, 0], fO = tB(null !== (EO = null === tO || void 0 === tO ? void 0 : tO.capacity) && void 0 !== EO ? EO : 0), GO = !0 === (null === DO || void 0 === DO ? void 0 : DO.baf2BatFormed), ZO = null !== (LO = null === DO || void 0 === DO ? void 0 : DO.baf2BatStored) && void 0 !== LO ? LO : 0, vO = Math.max(1, null !== (zO = null === DO || void 0 === DO ? void 0 : DO.baf2BatIslandCap) && void 0 !== zO ? zO : 1), JO = Math.min(100, 100 * ZO / vO), pO = null === DO || void 0 === DO ? void 0 : DO.baf2BatNetPerS, mO = function(OO, yO, EO) {
        return EO > 0 && yO >= EO ? "full" : void 0 !== OO && OO >= .05 ? "charging" : void 0 !== OO && OO <= -.05 && yO > 0 ? "draining" : "steady"
      }(pO, ZO, null !== (nO = null === DO || void 0 === DO ? void 0 : DO.baf2BatIslandCap) && void 0 !== nO ? nO : 0), oO = null !== (dO = null === DO || void 0 === DO ? void 0 : DO.baf2BatMadePerS) && void 0 !== dO ? dO : 0, iO = null !== (BO = null === DO || void 0 === DO ? void 0 : DO.baf2BatUsedPerS) && void 0 !== BO ? BO : 0;
      let lO, TO = {},
        uO = "info";
      if (DO)
        if (GO) "charging" === mO ? (lO = `${RV}batLine_charging`, TO = {
          time: dz(hO, (vO - ZO) / Math.max(.05, null !== pO && void 0 !== pO ? pO : 0))
        }, uO = "ok") : "draining" === mO ? (lO = `${RV}batLine_draining`, TO = {
          time: dz(hO, ZO / Math.max(.05, -(null !== pO && void 0 !== pO ? pO : 0)))
        }, uO = "warn") : lO = "full" === mO ? `${RV}batLine_full` : ZO <= 0 && iO > 0 ? `${RV}batLine_empty` : `${RV}batLine_steady`;
        else {
          var qO;
          const OO = HV({
            left: DO.baf2BatNeed.reduce(((OO, yO) => {
              let [, EO] = yO;
              return OO + EO
            }), 0),
            bad: DO.baf2BatBad,
            rods: 1,
            canFill: !0 === DO.baf2BatCanFill,
            melted: !1
          });
          lO = OO.key, TO = {
            count: String(null !== (qO = OO.params.count) && void 0 !== qO ? qO : 0)
          }, uO = OO.tone
        }
      else lO = `${RV}batLine_steady`;
      const xO = Math.max(oO, iO, 1);
      return (0, Hz.jsx)(zn.e, {
        close: QO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Hz.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Hz.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Hz.jsx)(bL.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Hz.jsxs)("div", {
                children: [(0, Hz.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: hO(`${RV}batTitle`)
                }), DO && (0, Hz.jsxs)("p", {
                  className: QL()("Baf2RxSubtitle", {
                    good: GO && "charging" === mO,
                    warn: GO && "draining" === mO
                  }),
                  children: [KO, "\xd7", cO, "\xd7", FO, " \xb7 ", hO(GO ? `${RV}batState_${mO}` : `${RV}rxSubPlanShort`)]
                })]
              })]
            }), (0, Hz.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [DO && !UO && (0, Hz.jsx)(Ch, {
                kind: "battery",
                cap: GO ? fO : void 0,
                busy: null === tO || void 0 === tO ? void 0 : tO.busy.has("apart"),
                apart: () => {
                  HO.tap("apart", (() => {
                    RO("apart")
                  }))
                }
              }), (0, Hz.jsx)(nn.h, {
                onClick: QO
              })]
            })]
          }), tO && DO && (0, Hz.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Hz.jsxs)("div", {
              className: QL()("Baf2RxFlow Baf2BatFlow", {
                Plan: !GO
              }),
              children: [(0, Hz.jsx)(mh, {
                kind: "Power",
                label: hO(`${RV}batMade`),
                number: GO ? `\u26a1 ${tB(oO)}/s` : "\u2014",
                note: hO(`${RV}batMadeNote`),
                share: GO ? oO / xO : void 0,
                onExplain: () => {
                  bO(`${RV}batWhy_made`)
                }
              }), (0, Hz.jsx)(jh, {
                kind: "Power",
                step: GO ? zV(oO, xO) : 0,
                planned: !GO
              }), (0, Hz.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  bO(`${RV}batWhy_store`)
                },
                children: [(0, Hz.jsx)(sh, {
                  max: 100,
                  bands: [{
                    upTo: GO ? JO : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Hz.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Hz.jsx)("b", {
                    className: "Baf2BatStored",
                    children: GO ? hO(`${RV}batStoredOf`, {
                      amount: tB(ZO),
                      cap: tB(DO.baf2BatIslandCap)
                    }) : hO(`${RV}batWillHold`, {
                      cap: fO
                    })
                  }), (0, Hz.jsx)("span", {
                    children: hO(`${RV}batAdds`, {
                      cap: fO
                    })
                  }), GO && (0, Hz.jsx)("small", {
                    children: hO(`${RV}batBreakNote`, {
                      cap: fO
                    })
                  })]
                })]
              }), (0, Hz.jsx)(jh, {
                kind: "Power",
                step: GO ? zV(iO, xO) : 0,
                planned: !GO
              }), (0, Hz.jsx)(mh, {
                kind: "Power",
                label: hO(`${RV}batUsed`),
                number: GO ? `\u26a1 ${tB(iO)}/s` : "\u2014",
                note: hO(`${RV}batUsedNote`),
                share: GO ? iO / xO : void 0,
                onExplain: () => {
                  bO(`${RV}batWhy_used`)
                }
              })]
            }), (0, Hz.jsx)(ih, {
              text: hO(lO, TO),
              tone: uO,
              explained: gO
            }), UO ? (0, Hz.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: hO(`${RV}rxNotYours`)
            }) : !GO && (0, Hz.jsxs)(Hz.Fragment, {
              children: [(0, Hz.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Hz.jsx)(Wh, {
                  kind: "battery",
                  dims: tO.dims,
                  cap: DO.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: OO => {
                    HO.resize(OO)
                  }
                }), (0, Hz.jsx)(Ah, {
                  on: tO.guide,
                  label: hO(`${RV}rxGuide`),
                  toggle: () => {
                    HO.toggleGuide()
                  }
                }), DO.baf2BatCanFill && (0, Hz.jsx)(nn.j, {
                  disabled: !nB("battery", DO.baf2BatNeed) || tO.busy.has("fill"),
                  onClick: () => {
                    HO.tap("fill", (() => {
                      RO("fill")
                    }))
                  },
                  children: hO(`${RV}rxFill`)
                })]
              }), (0, Hz.jsx)(UV, {
                need: DO.baf2BatNeed,
                kind: "battery",
                explain: bO
              })]
            })]
          })]
        })
      })
    }
    const cV = "buildAFactory2Game:",
      FV = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function fV(OO, yO) {
      return OO === ud ? null : yO ? "#4a4440" : OO < xd ? FV[OO - qd] : OO === xd ? "#3fd0f0" : OO === Nd ? "#2c3e4c" : "#55585e"
    }

    function GV(OO) {
      let {
        inner: yO,
        looks: EO,
        layer: kO,
        setLayer: LO,
        glow: zO,
        melted: nO,
        explain: dO
      } = OO;
      const {
        t: BO
      } = (0, gL.B)(), [HO, QO, hO] = yO, VO = Math.max(0, Math.min(QO - 1, kO)), tO = [];
      for (let wO = 0; wO < hO; wO++)
        for (let OO = 0; OO < HO; OO++) {
          var gO;
          const yO = null !== (gO = EO[(VO * hO + wO) * HO + OO]) && void 0 !== gO ? gO : ud,
            kO = fV(yO, nO),
            LO = yO >= qd && yO < xd;
          tO.push(null === kO ? (0, Hz.jsx)("circle", {
            cx: OO + .5,
            cy: wO + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${OO},${wO}`) : (0, Hz.jsx)("rect", {
            x: OO + .06,
            y: wO + .06,
            width: .88,
            height: .88,
            fill: kO,
            opacity: LO && !nO ? .5 + .5 * zO : 1,
            onClick: OO => {
              OO.stopPropagation();
              const EO = hV(yO);
              dO(EO.key, EO.params)
            }
          }, `${OO},${wO}`))
        }
      return (0, Hz.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Hz.jsx)("svg", {
          className: QL()("Baf2RxMapGrid", {
            Melted: nO
          }),
          viewBox: `0 0 ${Math.max(1,HO)} ${Math.max(1,hO)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": BO(`${cV}rxWhy_core`),
          onClick: () => {
            dO(`${cV}rxWhy_core`, {})
          },
          children: tO
        }), QO > 1 && (0, Hz.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Hz.jsx)("button", {
            type: "button",
            "aria-label": BO(`${cV}rxLayerDown`),
            disabled: VO <= 0,
            onClick: () => {
              LO(VO - 1)
            },
            children: "\u25bc"
          }), (0, Hz.jsxs)("span", {
            children: [(0, Hz.jsx)("span", {
              className: "HideNarrow",
              children: BO(`${cV}rxLayer`, {
                n: String(VO + 1),
                of: String(QO)
              })
            }), (0, Hz.jsx)("span", {
              className: "ShowNarrow",
              children: BO(`${cV}rxLayerShort`, {
                n: String(VO + 1),
                of: String(QO)
              })
            })]
          }), (0, Hz.jsx)("button", {
            type: "button",
            "aria-label": BO(`${cV}rxLayerUp`),
            disabled: VO >= QO - 1,
            onClick: () => {
              LO(VO + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ZV = "buildAFactory2Game:",
      vV = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: vd,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: OB,
        kind: "red"
      }],
      JV = [50, vd, 100];

    function pV(OO) {
      let {
        stats: yO,
        t: EO,
        explain: kO
      } = OO;
      const LO = Xd(yO),
        zO = Math.max(1, yO.fuelHeat, yO.cooling, yO.size),
        nO = [
          ["fuel", `${ZV}rxBarRods`, yO.fuelHeat],
          ["cooling", `${ZV}rxBarCooling`, yO.cooling],
          ["size", `${ZV}rxBarSize`, yO.size]
        ];
      return (0, Hz.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          kO(`${ZV}rxWhy_bars`)
        },
        children: [(0, Hz.jsx)("span", {
          className: "Baf2RxMostLine",
          children: EO(`${ZV}rxMost`, {
            amount: tB(Math.min(yO.fuelHeat, yO.cooling, yO.size))
          })
        }), (0, Hz.jsx)("span", {
          className: "Baf2RxMostBars",
          children: nO.map((OO => {
            let [yO, kO, nO] = OO;
            return (0, Hz.jsxs)("span", {
              className: QL()("Baf2RxMostBar", yO, {
                Low: yO === LO
              }),
              children: [(0, Hz.jsx)("small", {
                children: EO(kO)
              }), (0, Hz.jsx)("i", {
                children: (0, Hz.jsx)("b", {
                  style: {
                    width: 100 * nO / zO + "%"
                  }
                })
              })]
            }, yO)
          }))
        })]
      })
    }

    function mV(OO) {
      var yO;
      let {
        view: EO,
        heat: LO,
        settle: zO,
        settleLine: nO,
        settleBad: dO,
        explain: BO
      } = OO;
      const {
        t: HO
      } = (0, gL.B)(), {
        status: QO
      } = EO, hO = QO.baf2RxAt.join(","), [VO, tO] = (0, kO.useState)((() => QV(EO.inner)));
      (0, kO.useEffect)((() => {
        tO(QV(EO.inner))
      }), [hO, EO.inner[1]]);
      const gO = null !== (yO = EO.plan) && void 0 !== yO ? yO : EB(QO),
        wO = EO.plan ? EO.plan.powerPerUnit : QO.baf2RxStats[8],
        bO = null === LO ? null : "alarm" === (DO = Md(QO)) ? "red" : "hot" === DO ? "hot" : "warm" === DO ? "warm" : "cold";
      var DO;
      const UO = !QO.baf2RxFormed && function(OO, yO) {
          return 0 !== (OO.baf2RxFlags & yO)
        }(QO, lO),
        RO = QO.baf2RxDamage,
        KO = QO.baf2RxDamageTrend;
      return (0, Hz.jsxs)("div", {
        className: QL()("Baf2RxCore", null !== bO && void 0 !== bO ? bO : "plan"),
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Hz.jsx)(GV, {
            inner: EO.inner,
            looks: EO.looks,
            layer: VO,
            setLayer: tO,
            glow: QO.baf2RxFormed ? QO.baf2RxThrottle / 100 : 1,
            melted: UO,
            explain: BO
          }), (0, Hz.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              BO(`${ZV}rxWhy_heat`)
            },
            children: [null !== LO ? (0, Hz.jsxs)(Hz.Fragment, {
              children: [(0, Hz.jsx)("b", {
                children: HO(`${ZV}rxHeatPct`, {
                  pct: String(LO)
                })
              }), (0, Hz.jsx)("span", {
                className: QL()("Baf2RxBand", bO),
                children: HO(`${ZV}rxBand_${bO}`)
              })]
            }) : (0, Hz.jsx)("b", {
              children: HO(`${ZV}rxHeat`)
            }), null !== nO && (0, Hz.jsx)("span", {
              className: QL()("Baf2RxSettle", {
                Bad: dO
              }),
              children: nO
            }), RO >= 1 && (0, Hz.jsxs)("span", {
              className: QL()("Baf2RxDamage", KO),
              children: [HO(`${ZV}rxDamageLine`, {
                pct: String(RO)
              }), " \xb7 ", HO(`${ZV}rxDamage_${KO}`), (0, Hz.jsx)("i", {
                children: (0, Hz.jsx)("b", {
                  style: {
                    width: `${Math.min(100,RO)}%`
                  }
                })
              })]
            })]
          }), (0, Hz.jsx)(sh, {
            max: OB,
            bands: vV,
            ticks: JV,
            now: LO,
            settle: zO,
            settleTone: dO ? "bad" : null,
            onExplain: () => {
              BO(`${ZV}rxWhy_heat`)
            }
          })]
        }), (0, Hz.jsx)(pV, {
          stats: gO,
          t: HO,
          explain: BO
        }), wO > 0 && (0, Hz.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            BO(`${ZV}rxWhy_perPellet`)
          },
          children: HO(`${ZV}rxPerPellet`, {
            amount: tB(wO)
          })
        })]
      })
    }

    function jV(OO, yO) {
      var EO;
      if (!OO.baf2RxStore) return {
        note: yO(`${ZV}rxUpTo`, {
          amount: tB(OO.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [kO, LO] = OO.baf2RxStore, zO = LO > 0 ? kO / LO : 0, nO = String(Math.floor(100 * zO)), dO = null !== (EO = OO.baf2RxStoreNetPerS) && void 0 !== EO ? EO : 0, BO = function(OO) {
        var yO, EO;
        const [kO, LO] = null !== (yO = OO.baf2RxStore) && void 0 !== yO ? yO : [0, 0], zO = null !== (EO = OO.baf2RxStoreNetPerS) && void 0 !== EO ? EO : 0;
        return LO > 0 && kO >= LO - 1 ? "running" === OO.baf2RxState ? `${eh}rxStoreFull` : `${eh}rxStoreFullOnly` : zO > .05 ? `${eh}rxStoreLine` : zO < -.05 ? "running" === OO.baf2RxState ? `${eh}rxStoreUsesMore` : `${eh}rxStoreDraining` : `${eh}rxStorePct`
      }(OO);
      return {
        note: yO(BO, BO === `${ZV}rxStoreLine` ? {
          pct: nO,
          time: dz(yO, (LO - kO) / dO)
        } : {
          pct: nO
        }),
        share: zO
      }
    }

    function sV(OO) {
      let {
        view: yO,
        explain: EO,
        preview: kO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), {
        status: zO
      } = yO, nO = sd(ld(...yO.dims)), dO = LV(zO), BO = Math.min(Math.round(zO.baf2RxFuel), nO.fuel), HO = "running" === zO.baf2RxState, QO = HO ? zV(zO.baf2RxOut, zO.baf2RxMaxNow) : 0, hO = function(OO, yO, EO) {
        const kO = yV(OO),
          LO = "cryo" === kO.kV,
          zO = EO ? EO.coolantSecs : kO.pct >= 100 && OO.baf2RxOut >= 1 ? kV(OO, OO.baf2RxThrottle).coolantSecs : null;
        let nO, dO = !1;
        if (kO.pct < 100) {
          const EO = 1 === kO.makersShort,
            zO = !LO && OO.baf2RxCryoOpen ? "OrCryo" : "";
          nO = kO.makersShort > 0 ? yO(LO ? `${ZV}rxCryoAddMixer${EO?"":"s"}` : `${ZV}rxWaterAddCondenser${EO?"":"s"}${zO}`, {
            count: String(kO.makersShort)
          }) : yO(`${ZV}rxWaterNeeds`, {
            rate: rh(kO.needPerS)
          })
        } else if (null !== zO) nO = yO(`${ZV}rxWaterRunsOut`, {
          time: dz(yO, zO)
        });
        else if (kO.waterBeside > 0) nO = yO(`${ZV}rxCryoPlusWater`, {
          rate: rh(kO.waterBeside)
        });
        else {
          const OO = function(OO) {
            return OO.inPerS <= 0 ? "rxWaterNoSupply" : OO.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(kO);
          dO = "rxWaterNoSupply" === OO, nO = yO(`${ZV}${OO}`, {
            amount: tB(kO.stored)
          })
        }
        return {
          kind: LO ? "Cryo" : "Water",
          label: yO(LO ? `${ZV}rxCryo` : `${ZV}rxWater`),
          number: `${rh(kO.usePerS)}/s`,
          preview: EO ? `${rh(EO.coolPerS)}/s` : null,
          note: nO,
          tone: "noWater" === OO.baf2RxState ? "danger" : dO ? "warn" : (BO = kO.pct, HO = zO, BO < 100 ? "danger" : null === HO ? null : HO < 300 ? "danger" : "warn"),
          share: kO.pct / 100,
          why: LO ? `${ZV}rxWhy_cryo` : `${ZV}rxWhy_water`,
          short: kO.pct < 100
        };
        var BO, HO
      }(zO, LO, kO), VO = dB(zO, nO.waste, dO), tO = jV(zO, LO), gO = kV(zO, zO.baf2RxTarget), wO = HO && Math.abs(gO.settle - zO.baf2RxHeat) >= 3, bO = kO ? kO.pelletsPerMin / 60 : null;
      return (0, Hz.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Hz.jsx)(mh, {
            kind: "Fuel",
            label: LO(`${ZV}rxFuel`),
            number: String(BO),
            preview: null !== bO && bO > 0 && zO.baf2RxFuel > 0 ? dz(LO, zO.baf2RxFuel / bO) : null,
            note: zO.baf2RxFuel <= 0 ? LO(`${ZV}rxFuelEmpty`) : dO > 0 ? LO(`${ZV}rxFuelLeft`, {
              time: dz(LO, zO.baf2RxFuel / dO)
            }) : LO(1 === BO ? `${ZV}rxFuelPellet` : `${ZV}rxFuelPellets`),
            tone: "noFuel" === zO.baf2RxState ? "danger" : zO.baf2RxFuel < 2 ? "warn" : null,
            share: zO.baf2RxFuel / nO.fuel,
            onExplain: () => {
              EO(`${ZV}rxWhy_fuel`)
            }
          }), (0, Hz.jsx)(mh, {
            kind: hO.kind,
            label: hO.label,
            number: hO.number,
            preview: hO.preview,
            note: hO.note,
            tone: hO.tone,
            share: hO.share,
            onExplain: () => {
              EO(hO.why)
            }
          })]
        }), (0, Hz.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Hz.jsx)(jh, {
            kind: "Fuel",
            step: QO,
            short: "noFuel" === zO.baf2RxState
          }), (0, Hz.jsx)(jh, {
            kind: hO.kind,
            step: QO,
            short: hO.short || "noWater" === zO.baf2RxState
          })]
        }), (0, Hz.jsx)(mV, {
          view: yO,
          heat: zO.baf2RxHeat,
          settle: Math.min(OB, gO.settle),
          settleLine: wO ? LO(`${ZV}rxHeatSettles`, {
            pct: String(Math.round(gO.settle)),
            time: dz(LO, gO.settleS)
          }) : null,
          settleBad: gO.settle > 100,
          explain: EO
        }), (0, Hz.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Hz.jsx)(jh, {
            kind: "Power",
            step: QO
          }), (0, Hz.jsx)(jh, {
            kind: "Waste",
            step: HO && zO.baf2RxFuel - zO.baf2RxPu > 0 ? QO : 0,
            short: VO.full
          })]
        }), (0, Hz.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Hz.jsx)(mh, {
            kind: "Power",
            label: LO(`${ZV}rxPowerOut`),
            number: `\u26a1 ${tB(zO.baf2RxOut)}/s`,
            preview: kO ? tB(kO.out) : null,
            note: tO.note,
            share: tO.share,
            onExplain: () => {
              EO(`${ZV}rxWhy_power`)
            }
          }), (0, Hz.jsx)(mh, {
            kind: "Waste",
            label: LO(`${ZV}rxWaste`),
            number: `${Math.floor(zO.baf2RxWaste)}/${nO.waste}`,
            note: VO.full ? LO(`${ZV}rxWasteFull`) : null !== VO.fullInS ? LO(`${ZV}rxWasteFullIn`, {
              time: dz(LO, VO.fullInS)
            }) : LO(`${ZV}rxWasteSpent`),
            tone: "wasteFull" === zO.baf2RxState ? "danger" : VO.full ? "warn" : null,
            share: zO.baf2RxWaste / nO.waste,
            onExplain: () => {
              EO(`${ZV}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function oV(OO) {
      let {
        view: yO,
        explain: EO
      } = OO;
      const {
        t: kO
      } = (0, gL.B)(), LO = yO.plan;
      if (!LO) return null;
      const zO = LO.fuelHeat <= 0 ? null : LO.cooling > 0 ? Math.min(OB, 100 * LO.fuelHeat / LO.cooling) : OB,
        nO = kO(`${ZV}rxPlanAtFull`);
      return (0, Hz.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Hz.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Hz.jsx)(mh, {
            kind: "Fuel",
            label: kO(`${ZV}rxFuel`),
            number: kO(`${ZV}rxPlanPerMin`, {
              amount: gB(LO.pelletsPerMin)
            }),
            note: kO(`${ZV}rxPlanPellets`),
            onExplain: () => {
              EO(`${ZV}rxWhy_fuel`)
            }
          }), (0, Hz.jsx)(mh, {
            kind: "Water",
            label: kO(`${ZV}rxWater`),
            number: `${rh(LO.waterPerS)}/s`,
            note: yO.status.baf2RxCryoOpen && LO.waterPerS > 0 ? kO(`${ZV}rxPlanOrCryo`, {
              rate: rh(Ad(LO, zy.f) * zy.l)
            }) : nO,
            onExplain: () => {
              EO(`${ZV}rxWhy_water`)
            }
          })]
        }), (0, Hz.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Hz.jsx)(jh, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Hz.jsx)(jh, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Hz.jsx)(mV, {
          view: yO,
          heat: null,
          settle: zO,
          settleLine: null === zO ? null : kO(`${ZV}rxPlanHeat`, {
            pct: String(Math.round(zO))
          }),
          settleBad: null !== zO && zO > 100,
          explain: EO
        }), (0, Hz.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Hz.jsx)(jh, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Hz.jsx)(jh, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Hz.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Hz.jsx)(mh, {
            kind: "Power",
            label: kO(`${ZV}rxPowerOut`),
            number: `\u26a1 ${tB(LO.max)}/s`,
            note: nO,
            onExplain: () => {
              EO(`${ZV}rxWhy_power`)
            }
          }), (0, Hz.jsx)(mh, {
            kind: "Waste",
            label: kO(`${ZV}rxWaste`),
            number: kO(`${ZV}rxPlanPerMin`, {
              amount: gB(LO.pelletsPerMin)
            }),
            note: kO(`${ZV}rxWasteSpent`),
            onExplain: () => {
              EO(`${ZV}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const iV = "buildAFactory2Game:";

    function lV(OO, yO) {
      return 0 !== (OO.baf2RxFlags & yO)
    }

    function TV(OO) {
      var yO, EO;
      let {
        store: LO,
        close: zO
      } = OO;
      const {
        t: nO
      } = (0, gL.B)(), dO = ah(LO), {
        explained: BO,
        hinting: HO,
        explain: QO,
        explainOnce: hO
      } = oh("baf2RxExplained"), VO = (0, kO.useCallback)(((OO, yO) => {
        QO(nO(OO, yO))
      }), [QO, nO]), tO = (0, kO.useCallback)(((OO, yO) => {
        hO(OO, nO(OO, yO))
      }), [hO, nO]), [gO, wO] = (0, kO.useState)(!1), [bO, DO] = (0, kO.useState)(!1), UO = null === dO || void 0 === dO ? void 0 : dO.status, RO = null === UO || void 0 === UO ? void 0 : UO.baf2RxAt.join(","), KO = !0 === (null === UO || void 0 === UO ? void 0 : UO.baf2RxFormed);
      (0, kO.useEffect)((() => {
        DO(!1), wO(!1)
      }), [RO, KO]), (0, kO.useEffect)((() => () => {
        LO.closed()
      }), [LO]);
      const cO = void 0 !== UO && lV(UO, qO),
        FO = UO ? KO ? Md(UO) : null !== dO && void 0 !== dO && dO.plan ? function(OO, yO) {
          if (OO <= 0) return "off";
          if (yO <= 0) return "alarm";
          const EO = 100 * OO / yO;
          return EO < 50 ? "calm" : EO < Cd ? "warm" : EO <= 100 ? "hot" : "alarm"
        }(dO.plan.fuelHeat, dO.plan.cooling) : "off" : "off",
        fO = UO ? yB(UO) : null,
        GO = dO ? KO ? BV(dO.status) : function(OO) {
          var yO, EO;
          const {
            status: kO
          } = OO;
          return HV({
            left: kO.baf2RxNeed.reduce(((OO, yO) => {
              let [, EO] = yO;
              return OO + EO
            }), 0),
            bad: kO.baf2RxBad,
            rods: null !== (yO = null === (EO = OO.plan) || void 0 === EO ? void 0 : EO.rods) && void 0 !== yO ? yO : 0,
            canFill: lV(kO, TO),
            melted: lV(kO, lO),
            idle: OO.looks.reduce(((OO, yO) => OO + (yO === Nd ? 1 : 0)), 0)
          })
        }(dO) : null,
        ZO = HO && null !== GO && ("ok" === GO.tone || "info" === GO.tone),
        vO = UO ? function(OO) {
          const yO = 0 !== (OO.baf2RxFlags & oO),
            EO = OO.baf2RxHeat < pd;
          return 0 !== (OO.baf2RxFlags & lO) || EO && (yO || !OO.baf2RxFormed) ? null : OO.baf2RxFormed && !yO ? {
            key: `${Sd}rxApartScram`,
            params: {}
          } : {
            key: `${Sd}rxApartCooling`,
            params: {
              pct: String(pd)
            }
          }
        }(UO) : null,
        [JO, pO, mO] = null !== (yO = null === dO || void 0 === dO ? void 0 : dO.dims) && void 0 !== yO ? yO : [0, 0, 0],
        jO = `${JO}\xd7${pO}\xd7${mO}`;
      return (0, Hz.jsx)(zn.e, {
        close: zO,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Hz.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Hz.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Hz.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Hz.jsx)(Ph, {
                mood: FO
              }), (0, Hz.jsxs)("div", {
                children: [(0, Hz.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: nO(`${iV}rxTitle`)
                }), dO && (0, Hz.jsxs)("p", {
                  className: QL()("Baf2RxSubtitle", KO && (null === fO || void 0 === fO ? void 0 : fO.tone)),
                  children: [KO && !cO ? (0, Hz.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": nO(`${iV}rxChangeSize`),
                    onClick: () => {
                      if (!UO) return;
                      const OO = lV(UO, oO);
                      var yO;
                      (yO = {
                        scram: OO,
                        heat: UO.baf2RxHeat
                      }).scram && yO.heat < pd ? wO(!0) : VO(OO ? `${iV}rxResizeCooling` : `${iV}rxResizeHot`, {
                        pct: String(pd)
                      })
                    },
                    children: [jO, " \u270e"]
                  }) : jO, " \xb7 ", nO(KO ? null !== (EO = null === fO || void 0 === fO ? void 0 : fO.label) && void 0 !== EO ? EO : `${iV}rxState_running` : `${iV}rxSubPlanShort`)]
                })]
              })]
            }), (0, Hz.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [dO && !cO && (0, Hz.jsx)(Ch, {
                kind: "reactor",
                busy: dO.busy.has("apart"),
                whyNot: vO ? () => {
                  VO(vO.key, vO.params)
                } : null,
                apart: () => {
                  LO.tap("apart", (() => {
                    LO.send("apart")
                  }))
                }
              }), (0, Hz.jsx)(nn.h, {
                onClick: zO
              })]
            })]
          }), dO && GO && (0, Hz.jsxs)("div", {
            className: "Baf2RxBody",
            children: [KO ? (0, Hz.jsx)(sV, {
              view: dO,
              explain: VO,
              preview: EV(dO.status)
            }) : (0, Hz.jsx)(oV, {
              view: dO,
              explain: VO
            }), (0, Hz.jsx)(ih, {
              text: ZO ? `${nV(nO,GO)} ${nO(`${iV}rxTapHint`)}` : nV(nO, GO),
              tone: GO.tone,
              explained: BO
            }), cO ? (0, Hz.jsxs)(Hz.Fragment, {
              children: [(0, Hz.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: nO(`${iV}rxNotYours`)
              }), (0, Hz.jsx)(Nh, {
                status: dO.status,
                store: LO,
                readOnly: !0
              })]
            }) : KO && !bO ? (0, Hz.jsxs)(Hz.Fragment, {
              children: [(0, Hz.jsx)(bV, {
                view: dO,
                store: LO,
                explain: VO,
                explainOnce: tO
              }), void 0 !== dO.status.baf2RxLayout && uh(dO.status) && (0, Hz.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Hz.jsx)(Nh, {
                  status: dO.status,
                  store: LO,
                  readOnly: !1,
                  bare: !0
                }), (0, Hz.jsx)(xh, {
                  status: dO.status,
                  store: LO,
                  busy: dO.busy.has("fill")
                })]
              })]
            }) : (0, Hz.jsxs)(Hz.Fragment, {
              children: [(0, Hz.jsx)(DV, {
                view: dO,
                store: LO,
                keepSize: KO ? () => {
                  DO(!1)
                } : void 0
              }), LB(dO.dims, dO.status.baf2RxDims) && (0, Hz.jsx)(UV, {
                need: dO.status.baf2RxNeed,
                explain: VO
              }), (0, Hz.jsx)(Nh, {
                status: dO.status,
                store: LO,
                readOnly: !1
              })]
            }), gO && (0, Hz.jsx)(Xh, {
              id: "baf2ResizeTitle",
              title: `${iV}rxResizeConfirmTitle`,
              body: `${iV}rxResizeConfirmBody`,
              yes: `${iV}rxChangeSize`,
              cancel: () => {
                wO(!1)
              },
              confirm: () => {
                wO(!1), DO(!0)
              }
            })]
          })]
        })
      })
    }
    class uV {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(OO) {
        this.view = OO;
        for (const yO of this.listeners) yO()
      }
      get() {
        return this.view
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function qV(OO) {
      let {
        requests: yO,
        store: EO,
        power: LO,
        water: zO,
        reactor: nO,
        battery: dO,
        collider: BO,
        terminal: HO,
        quests: QO,
        tutorial: hO,
        close: VO,
        leave: tO,
        askIslands: gO,
        showCore: wO,
        openSocial: bO
      } = OO;
      const {
        userContext: DO
      } = (0, wd.d)(), UO = gd.featureFlags.useSocialFeatures && DO.isLoggedIn(), [RO, KO] = (0, kO.useState)((() => EO.get()));
      (0, kO.useEffect)((() => EO.subscribe((() => {
        KO(EO.get())
      }))), [EO]);
      const cO = "islands" === (null === RO || void 0 === RO ? void 0 : RO.kind) ? RO.backToCore : void 0;
      return (0, Hz.jsxs)(en, {
        requests: yO,
        children: ["core" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(AQ, {
          view: RO.core,
          close: VO,
          askIslands: gO
        }), "dropMap" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(Oh, {
          message: RO.dropMap,
          quests: QO,
          close: VO,
          leave: tO
        }), "islands" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(Dh, {
          message: RO.islands,
          arrivedAtMs: RO.arrivedAtMs,
          close: cO ? () => {
            wO(cO)
          } : VO,
          leave: tO,
          openSocial: UO ? bO : null
        }), "quests" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(gQ, {
          store: QO,
          tutorial: hO,
          close: VO
        }), "transfer" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(TH, {
          message: RO.transfer,
          arrivedAtMs: RO.arrivedAtMs,
          close: VO,
          leave: tO
        }), "power" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(gn, {
          store: LO,
          close: VO
        }), "water" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(An, {
          store: zO,
          close: VO
        }), "reactor" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(TV, {
          store: nO,
          close: VO
        }), "battery" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(KV, {
          store: dO,
          close: VO
        }), "collider" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(SB, {
          store: BO,
          close: VO
        }), "terminal" === (null === RO || void 0 === RO ? void 0 : RO.kind) && (0, Hz.jsx)(ph, {
          store: HO,
          close: VO,
          send: OO => {
            yO.send(ny, OO)
          }
        })]
      })
    }
    var xV = EO(65316);

    function NV(OO, yO) {
      return OO.distSq - yO.distSq
    }
    class IV {
      constructor() {
        this.list = [], this.pool = []
      }
      add(OO, yO, EO, kO) {
        let LO = this.pool[this.list.length];
        LO || (LO = {
          x: 0,
          y: 0,
          distSq: 0,
          element: yO,
          liftRem: EO,
          dot: kO
        }, this.pool.push(LO)), LO.x = OO.x, LO.y = OO.y, LO.distSq = OO.distSq, LO.element = yO, LO.liftRem = EO, LO.dot = kO, this.list.push(LO)
      }
    }
    class YV {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = OO, this.sizes = new WeakMap, this.observer = new ResizeObserver((OO => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const yO of OO) {
            const OO = yO.borderBoxSize[0];
            "dot" !== yO.target.dataset.crowded && 0 !== OO.inlineSize && 0 !== OO.blockSize && this.sizes.set(yO.target, {
              width: OO.inlineSize,
              height: OO.blockSize
            })
          }
        })), this.remPx = 16, this.hh = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.kR = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.kR)
      }
      observe(OO) {
        this.observer.observe(OO)
      }
      unobserve(OO) {
        this.observer.unobserve(OO)
      }
      run(OO) {
        const yO = OO.list;
        yO.sort(NV);
        const EO = this.pxPerVw,
          kO = this.pxPerVh;
        this.hh.length = 0, this.hud && this.hh.push(...this.hud.boxes(performance.now()));
        for (const zO of yO) {
          var LO;
          const OO = this.sizes.get(zO.element);
          let yO = "no";
          if (OO && OO.width > 0) {
            const LO = zO.x * EO,
              nO = zO.y * kO - zO.liftRem * this.remPx;
            this.fit(LO, nO, OO.width, OO.height) || (yO = zO.dot && this.fit(LO, nO, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (LO = zO.element.dataset.crowded) && void 0 !== LO ? LO : "no") !== yO && ("no" === yO ? delete zO.element.dataset.crowded : zO.element.dataset.crowded = yO), "hidden" !== yO && (0, xV.e)(zO.element, zO.x, zO.y)
        }
        yO.length = 0
      }
      fit(OO, yO, EO, kO) {
        const LO = OO - EO / 2,
          zO = OO + EO / 2,
          nO = yO - kO,
          dO = this.hh;
        for (let BO = 0; BO < dO.length; BO += 4)
          if (LO < dO[BO + 1] - 2 && zO > dO[BO] + 2 && nO < dO[BO + 3] - 2 && yO > dO[BO + 2] + 2) return !1;
        return dO.push(LO, zO, nO, yO), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.kR)
      }
    }
    const XV = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class aV {
      constructor() {
        this.cards = XV.map((OO => document.getElementsByClassName(OO))), this.watched = XV.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(OO) {
        OO - this.refreshedAt > 1e3 && (this.refreshedAt = OO, this.stale = !0);
        for (let EO = 0; EO < this.cards.length; EO++) {
          var yO;
          const OO = null !== (yO = this.cards[EO][0]) && void 0 !== yO ? yO : null;
          OO !== this.watched[EO] && this.watch(EO, OO)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let OO = 0; OO < this.watched.length; OO++) this.watch(OO, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const OO = this.list;
        OO.length = 0;
        for (const yO of this.watched) {
          if (!yO || yO.closest(".NoRoom")) continue;
          const EO = yO.getBoundingClientRect();
          let kO = EO.top,
            LO = EO.bottom;
          if (yO === this.watched[0] && this.hud) {
            const OO = this.hud.getBoundingClientRect();
            kO = Math.max(kO, OO.top), LO = Math.min(LO, OO.bottom)
          }
          EO.width > 0 && LO > kO && OO.push(EO.left, EO.right, kO, LO)
        }
      }
      watch(OO, yO) {
        const EO = this.watched[OO];
        var kO, LO;
        (EO && this.sizes.unobserve(EO), this.watched[OO] = yO, this.stale = !0, yO && this.sizes.observe(yO), 0 === OO) && (null === (kO = this.hud) || void 0 === kO || kO.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (LO = null === yO || void 0 === yO ? void 0 : yO.closest(".Baf2QuestHud")) && void 0 !== LO ? LO : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var CV = EO(65324);
    class PV {
      constructor(OO) {
        this.onElement = OO, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(OO) {
        const yO = [];
        for (let EO = 0; EO + 4 < OO.length; EO += 5) {
          const kO = [OO[EO], OO[EO + 1], OO[EO + 2]];
          yO.push({
            key: kO.join(","),
            pos: kO,
            status: Ck[OO[EO + 3]],
            kind: Dy[OO[EO + 4]]
          })
        }
        this.markers = yO, this.keys = new Set(yO.map((OO => {
          let {
            key: yO
          } = OO;
          return yO
        }))), this.notify()
      }
      covers(OO) {
        return this.keys.has(OO)
      }
      get() {
        return this.markers
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      bind(OO) {
        let yO = this.refs.get(OO);
        return yO || (yO = yO => {
          const EO = this.elements.get(OO);
          var kO, LO;
          EO && (null === (kO = this.onElement) || void 0 === kO || kO.call(this, EO, !1));
          yO ? (this.elements.set(OO, yO), null === (LO = this.onElement) || void 0 === LO || LO.call(this, yO, !0)) : (this.elements.delete(OO), this.refs.delete(OO))
        }, this.refs.set(OO, yO)), yO
      }
      onAfterRender(OO, yO, EO) {
        for (const kO of this.markers) {
          const LO = this.elements.get(kO.key);
          if (!LO) continue;
          const zO = (0, CV.d)(LO, OO, yO, kO.pos, 1.05, 24);
          zO && EO.add(zO, LO, .45, !0)
        }
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
    }
    const rV = {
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
    const WV = (0, kO.memo)((function(OO) {
        let {
          status: yO,
          kind: EO,
          bindRef: kO
        } = OO;
        const {
          t: LO
        } = (0, gL.B)(), zO = function(OO, yO) {
          var EO;
          if ("noFuel" === OO) {
            var kO, LO;
            const OO = null === (kO = fy[yO]) || void 0 === kO || null === (LO = kO.fuels) || void 0 === LO ? void 0 : LO.find((OO => Py.includes(OO)));
            return null !== OO && void 0 !== OO ? OO : rV.noFuel
          }
          return void 0 !== (null === (EO = fy[yO]) || void 0 === EO ? void 0 : EO.cryoMade) ? "noOutlet" === OO ? "Fluid Pipe" : "noInput" === OO ? "Biomass" : rV[OO] : rV[OO]
        }(yO, EO);
        return (0, Hz.jsxs)("div", {
          className: QL()("Baf2StallMarker", yO),
          ref: kO,
          hidden: !0,
          children: [zO && (0, Hz.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Hz.jsx)(bL.c, {
              itemName: zO,
              amount: 0
            })
          }), (0, Hz.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === yO ? "?" : "!"
          }), (0, Hz.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: LO(`buildAFactory2Game:stallTag_${yO}`)
          })]
        })
      })),
      AV = (0, kO.memo)((function(OO) {
        let {
          controller: yO
        } = OO;
        const [EO, LO] = (0, kO.useState)((() => yO.get()));
        return (0, kO.useEffect)((() => (LO(yO.get()), yO.subscribe((() => {
          LO(yO.get())
        })))), [yO]), (0, Hz.jsx)("div", {
          className: "Baf2StallMarkers",
          children: EO.map((OO => (0, Hz.jsx)(WV, {
            status: OO.status,
            kind: OO.kind,
            bindRef: yO.bind(OO.key)
          }, OO.key)))
        })
      })),
      eV = zE.i + 150;
    class SV {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(OO, yO) {
        const EO = yO - OO;
        null === this.offset || EO < this.offset ? this.offset = EO : this.offset = Math.min(EO, this.offset + .02 * (yO - this.sampledAt)), this.sampledAt = yO
      }
      toLocal(OO) {
        var yO;
        return OO + (null !== (yO = this.offset) && void 0 !== yO ? yO : 0) + eV
      }
    }
    var MV = EO(65326);
    const Ot = 15 * Math.PI / 180,
      yt = Math.SQRT2,
      Et = [4, 2];

    function kt(OO, yO) {
      const EO = [1 / 0, 1 / 0, 1 / 0],
        kO = [-1 / 0, -1 / 0, -1 / 0];
      for (const BO of OO)
        for (let OO = 0; OO < 3; OO++) EO[OO] = Math.min(EO[OO], BO[OO]), kO[OO] = Math.max(kO[OO], BO[OO]);
      const LO = (EO[0] + kO[0]) / 2,
        zO = (EO[1] + kO[1]) / 2,
        nO = (EO[2] + kO[2]) / 2;
      let dO = 0;
      for (const BO of OO) dO = Math.max(dO, Math.hypot(BO[0] - LO, BO[1] - zO, BO[2] - nO));
      return {
        x: LO,
        y: zO,
        z: nO,
        r: dO + yO
      }
    }

    function Lt(OO, yO, EO) {
      const kO = yO.x - OO.x,
        LO = yO.y - OO.y,
        zO = yO.z - OO.z,
        nO = Math.sqrt(kO * kO + LO * LO + zO * zO);
      if (nO <= yO.r + 8) return 1;
      const dO = yO.r / nO,
        BO = Math.sqrt(1 - dO * dO),
        HO = BO < -OO.cosHalf,
        QO = (kO * OO.dx + LO * OO.dy + zO * OO.dz) / nO;
      if (!HO && QO < OO.cosHalf * BO - OO.sinHalf * dO) return 0;
      const hO = EO * yt * OO.frameMs * OO.pxPerBlock / (nO - yO.r);
      for (let VO = 0; VO < Et.length; VO++)
        if (hO * Et[VO] <= 1) return Et[VO];
      return 1
    }

    function zt(OO, yO) {
      return {
        name: OO,
        at: yO,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const nt = [0, 0, 0];

    function dt(OO, yO, EO) {
      let [, kO, LO, zO, nO, dO] = yO;
      const BO = zE.e * (null !== nO && void 0 !== nO ? nO : 1),
        HO = [];
      for (let tO = 0; tO < kO.length; tO += 3) HO.push([kO[tO] + .5, kO[tO + 1] + .65, kO[tO + 2] + .5]);
      const QO = [];
      for (let tO = 0; tO < HO.length - 1; tO++) {
        const [OO, yO] = [HO[tO], HO[tO + 1]];
        QO.push([(OO[0] + yO[0]) / 2, (OO[1] + yO[1]) / 2, (OO[2] + yO[2]) / 2])
      }
      const hO = HO.slice(1, -1),
        VO = new Uint8Array(hO.length);
      for (const tO of null !== dO && void 0 !== dO ? dO : []) VO[tO >> 1] |= 1 & tO ? 2 : 1;
      return {
        island: OO,
        length: hO.length,
        loop: zO,
        cellsPerMs: BO,
        edges: QO,
        Vt: hO,
        bounds: kt([...QO, ...hO], .3),
        changed: !0,
        culled: !1,
        hide: VO,
        items: LO.map((OO => {
          let [yO, kO] = OO;
          return zt(yO, (0, zE.x)(yO, kO, EO, BO).at)
        }))
      }
    }

    function Bt(OO, yO) {
      const {
        items: EO
      } = OO;
      if (0 === EO.length) return;
      const kO = OO.length / OO.cellsPerMs,
        LO = Math.floor((yO - EO[0].at) / kO) - 1;
      if (LO > 0)
        for (const zO of EO) zO.at += LO * kO
    }

    function Ht(OO, yO) {
      const EO = Math.min(Math.floor(yO), OO.length - 1),
        kO = OO.hide[EO];
      return 0 !== kO && 0 !== (kO & (yO - EO < .5 ? 1 : 2))
    }

    function Qt(OO, yO) {
      const EO = Math.min(Math.floor(yO), OO.length - 1),
        kO = yO - EO,
        LO = kO < .5,
        zO = LO ? OO.edges[EO] : OO.Vt[EO],
        nO = LO ? OO.Vt[EO] : OO.edges[EO + 1],
        dO = LO ? 2 * kO : 2 * kO - 1;
      nt[0] = zO[0] + (nO[0] - zO[0]) * dO, nt[1] = zO[1] + (nO[1] - zO[1]) * dO, nt[2] = zO[2] + (nO[2] - zO[2]) * dO
    }
    const ht = Math.PI / 4;
    class Vt {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new SV, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.kR = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(OO) {
        const yO = performance.now();
        this.clock.sample(OO.baf2BeltLinesAt, yO), this.queue(OO.baf2BeltLinesAt, OO, 0, null, null, 0), this.applyDue(yO)
      }
      onMoves(OO) {
        const yO = performance.now(),
          EO = OO.baf2BeltMovesAt;
        this.clock.sample(EO, yO);
        for (const [kO, LO, zO, nO] of OO.baf2BeltMoveList) null === LO ? this.queue(EO - zO, null, kO, null, null, null !== nO && void 0 !== nO ? nO : 0) : this.queue(EO - zO, null, kO, LO, null !== nO && void 0 !== nO ? nO : null, 0);
        this.applyDue(yO)
      }
      start(OO) {
        this.pool = new MV.b(OO, {
          scale: .3,
          yaw: ht
        }, 64), this.kR(), window.addEventListener("resize", this.kR)
      }
      onAfterRender(OO) {
        const {
          pool: yO
        } = this;
        if (!yO) return;
        const EO = performance.now(),
          kO = EO - this.lastRenderAt;
        this.lastRenderAt = EO, kO < 100 && (this.frameMs += .1 * (kO - this.frameMs));
        const LO = EO + this.frameMs;
        this.applyDue(LO);
        const zO = OO.cameraPosition,
          nO = yO.follow(zO);
        this.setView(OO, zO);
        const dO = this.frame++;
        for (let BO = 0; BO < this.shown.length; BO++) {
          const OO = this.shown[BO],
            EO = Lt(this.view, OO.bounds, OO.cellsPerMs),
            kO = OO.culled && 0 !== EO;
          if (OO.culled = 0 === EO, !nO && !OO.changed && !kO && (0 === EO || (dO + BO) % EO !== 0)) continue;
          OO.changed = !1, OO.loop && (Bt(OO, LO), (0, zE.t)(OO.items, OO.length, LO, OO.cellsPerMs));
          let zO = OO.length;
          for (let dO = 0; dO < OO.items.length; dO++) {
            const EO = OO.items[dO],
              kO = (0, zE.B)(EO.at, zO, LO, OO.cellsPerMs);
            if (zO = kO - zE.l, Ht(OO, kO)) {
              null === EO.kind || EO.hidden || (EO.kind.hide(EO.slot), EO.hidden = !0);
              continue
            }
            let BO = EO.kind;
            if (null === BO) {
              if (BO = yO.kindOf(EO.name), null === BO) continue;
              EO.kind = BO, EO.slot = BO.take(), EO.hidden = !0, EO.drawn = NaN
            } else if (kO === EO.drawn && !EO.hidden && !nO) continue;
            Qt(OO, kO), BO.write(EO.slot, nt[0], nt[1], nt[2]), EO.hidden = !1, EO.drawn = kO
          }
        }
        yO.commit()
      }
      dispose() {
        var OO;
        window.removeEventListener("resize", this.kR), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (OO = this.pool) || void 0 === OO || OO.dispose(), this.pool = null
      }
      setView(OO, yO) {
        const {
          cameraDir: EO,
          lastDir: kO
        } = this, LO = OO.cameraDirection;
        for (let QO = 0; QO < 3; QO++) kO[QO] = EO[QO], EO[QO] = LO[QO];
        const zO = EO[0] * kO[0] + EO[1] * kO[1] + EO[2] * kO[2],
          nO = Number.isNaN(zO) ? 0 : Math.acos(Math.min(1, Math.max(-1, zO))),
          {
            width: dO,
            height: BO
          } = this,
          HO = OO.tanHalfFovX;
        ! function(OO, yO, EO, kO, LO, zO, nO) {
          let dO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          OO.x = yO[0], OO.y = yO[1], OO.z = yO[2], OO.dx = EO[0], OO.dy = EO[1], OO.dz = EO[2];
          const BO = Math.min(Math.PI, Math.atan(Math.sqrt(kO * kO + LO * LO)) + Ot + dO);
          OO.cosHalf = Math.cos(BO), OO.sinHalf = Math.sin(BO), OO.pxPerBlock = zO / (2 * LO), OO.frameMs = nO
        }(this.view, yO, EO, HO, HO * BO / dO, BO * window.devicePixelRatio, this.frameMs, nO)
      }
      queue(OO, yO, EO, kO, LO, zO) {
        const nO = Math.max(this.clock.toLocal(OO), this.lastPendingAt);
        this.lastPendingAt = nO, this.pending.push({
          at: nO,
          lines: yO,
          line: EO,
          name: kO,
          pos: LO,
          idx: zO
        })
      }
      applyDue(OO) {
        const {
          pending: yO
        } = this;
        for (; this.pendingHead < yO.length && yO[this.pendingHead].at <= OO;) {
          const OO = yO[this.pendingHead++];
          if (OO.lines) this.applyLines(OO.lines, OO.at), OO.lines = null;
          else {
            const yO = this.lines.get(OO.line);
            yO && this.applyMove(yO, OO, OO.at)
          }
        }
        this.pendingHead === yO.length ? (yO.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > yO.length && (yO.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(OO, yO) {
        this.clearIsland(OO.baf2BeltIsland);
        for (const EO of OO.baf2BeltLineList) this.lines.set(EO[0], dt(OO.baf2BeltIsland, EO, yO));
        this.shown = [...this.lines.values()]
      }
      applyMove(OO, yO, EO) {
        let {
          name: kO,
          pos: LO,
          idx: zO
        } = yO;
        OO.changed = !0, OO.loop && (Bt(OO, EO), (0, zE.t)(OO.items, OO.length, EO, OO.cellsPerMs)), null !== kO && null !== LO ? (0, zE.v)(OO.items, OO.length, zt(kO, EO), LO, EO, OO.cellsPerMs) : null !== kO ? OO.items.push(zt(kO, EO)) : OO.items.length > zO && this.release((0, zE.F)(OO.items, OO.length, EO, OO.cellsPerMs, zO))
      }
      clearIsland(OO) {
        for (const [yO, EO] of this.lines)
          if (EO.island === OO) {
            for (const OO of EO.items) this.release(OO);
            this.lines.delete(yO)
          }
      }
      release(OO) {
        null !== OO.kind && (OO.kind.release(OO.slot), OO.kind = null, OO.slot = -1, OO.hidden = !0, OO.drawn = NaN)
      }
    }
    var tt = EO(41363),
      gt = EO(65329);

    function wt(OO) {
      let {
        depth: yO,
        store: EO,
        t: LO
      } = OO;
      const zO = function(OO) {
        const [yO, EO] = (0, kO.useState)(OO.lastPlayerY());
        return (0, uH.g)(GL, EO), (0, kO.useEffect)((() => {
          EO(OO.lastPlayerY())
        }), [OO]), yO
      }(EO);
      if (null === zO) return null;
      const [nO, dO] = yO, BO = zO > nO ? nO : null !== dO && zO < dO ? dO : null, HO = {
        y: nz(zO),
        target: null === BO ? "" : nz(BO)
      };
      return (0, Hz.jsx)("span", {
        className: QL()("Baf2QuestDepth", {
          Reached: null === BO
        }),
        children: LO(`${IH}${null===BO?"questDepthReached":"questDepth"}`, HO)
      })
    }

    function bt(OO) {
      let {
        also: yO,
        view: EO,
        t: kO
      } = OO;
      return (0, Hz.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Hz.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Hz.jsx)("strong", {
            children: kO(`${IH}questAlsoDownHere`)
          }), (0, Hz.jsx)("span", {
            className: "Baf2QuestChips",
            children: yO.map((OO => {
              let [yO, LO, zO, nO] = OO;
              return (0, Hz.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": kO(`${IH}questAlsoItem`, {
                  item: XH(kO, EO.itemNames[yO], yO),
                  have: String(LO),
                  need: String(zO)
                }),
                children: [(0, Hz.jsx)(PH, {
                  item: yO
                }), (0, Hz.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${LO}/${zO}`
                }), null !== nO && (0, Hz.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: kO(`${IH}questAlsoDepth`, {
                    y: nz(nO)
                  })
                })]
              }, yO)
            }))
          })]
        })]
      })
    }

    function Dt(OO) {
      const yO = OO.firstElementChild,
        EO = yO ? yO.scrollHeight - yO.clientHeight : 0;
      return OO.getBoundingClientRect().height + Math.max(0, EO)
    }

    function Ut(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (yO.every((yO => yO.bottom <= OO))) return OO;
      let kO = 0;
      for (const {
          bottom: LO
        }
        of yO) {
        if (LO > OO + EO || LO <= kO) continue;
        yO.some((OO => OO.top < LO - .5 && OO.bottom > LO + .5)) || (kO = LO)
      }
      return kO > 0 ? kO : OO
    }

    function Rt(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
      const EO = OO.getBoundingClientRect().top,
        kO = [],
        LO = document.createTreeWalker(yO, NodeFilter.SHOW_TEXT),
        zO = document.createRange(),
        nO = OO => {
          OO.height > 0 && kO.push({
            top: OO.top - EO,
            bottom: OO.bottom - EO
          })
        };
      for (let HO = LO.nextNode(); HO; HO = LO.nextNode()) {
        var dO, BO;
        if (null !== (dO = HO.textContent) && void 0 !== dO && dO.trim() && (null === (BO = HO.parentElement) || void 0 === BO || !BO.closest(".Baf2QuestStepMark"))) {
          zO.selectNodeContents(HO);
          for (const OO of zO.getClientRects()) nO(OO)
        }
      }
      for (const HO of yO.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) nO(HO.getBoundingClientRect());
      return kO
    }
    var Kt = EO(5910);

    function ct(OO) {
      let {
        expanded: yO,
        inventoryOpen: EO,
        children: LO
      } = OO;
      const zO = (0, kO.useRef)(null);
      return (0, kO.useEffect)((() => {
        const OO = zO.current,
          kO = null === OO || void 0 === OO ? void 0 : OO.closest(".RightElements"),
          LO = null === OO || void 0 === OO ? void 0 : OO.firstElementChild;
        if (!OO || !kO || !LO) return;
        return (0, gt.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [kO, LO], (() => {
          const zO = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === zO.length) return;
          const nO = Math.max(...zO.map((OO => OO.getBoundingClientRect().bottom))),
            dO = kO.getBoundingClientRect(),
            BO = EO ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (BO) {
            const yO = parseFloat(getComputedStyle(LO).marginLeft) + parseFloat(getComputedStyle(LO).marginRight),
              EO = dO.right - BO.getBoundingClientRect().right - 8 - yO;
            OO.style.setProperty("--baf2-quest-room", `${EO}px`), OO.classList.toggle("NoRoom", EO < 150)
          } else OO.style.removeProperty("--baf2-quest-room"), OO.classList.remove("NoRoom");
          const HO = nO - dO.top + 8,
            QO = function(OO, yO, EO) {
              const kO = yO.getBoundingClientRect(),
                LO = OO.getBoundingClientRect(),
                zO = (0, Kt.o)(LO.left, LO.right, kO.top + EO);
              if (null !== zO && zO < kO.bottom) return zO - kO.top;
              return kO.height - (parseFloat(getComputedStyle(yO).paddingBottom) || 0)
            }(OO, kO, HO) - 8,
            hO = window.innerHeight / 2 - dO.top;
          OO.classList.remove("Tight");
          const VO = Dt(LO),
            {
              top: tO,
              maxHeight: gO
            } = function(OO, yO, EO, kO, LO) {
              const zO = Math.min(EO, Math.max(0, yO - OO)),
                nO = LO ? OO : Math.max(OO, Math.min(kO - zO / 2, yO - zO));
              return {
                top: nO,
                maxHeight: Math.max(0, yO - nO)
              }
            }(HO, QO, VO, hO, (0, Bz.b)());
          let wO = gO;
          if (!yO && VO > gO) {
            wO = VO <= gO + 8 ? VO : Ut(gO, Rt(LO), 8);
            const yO = LO.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (yO && Rt(LO, yO).some((OO => OO.bottom > wO))) {
              OO.classList.add("Tight");
              const yO = Dt(LO);
              wO = yO <= gO + 8 ? yO : Ut(gO, Rt(LO), 8)
            }
          }
          OO.style.top = `${tO}px`, OO.style.maxHeight = `${wO}px`
        }))
      }), [EO, yO]), (0, Hz.jsx)("div", {
        ref: zO,
        className: QL()("Baf2QuestHud", {
          Expanded: yO
        }),
        children: LO
      })
    }

    function Ft(OO) {
      let {
        amount: yO,
        t: EO
      } = OO;
      return (0, Hz.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Hz.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Hz.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: EO(`${IH}questStepsDone`, {
            amount: String(yO)
          })
        })]
      })
    }

    function ft(OO) {
      let {
        pulse: yO
      } = OO;
      return 0 === yO ? null : (0, Hz.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, yO)
    }

    function Gt(OO) {
      var yO;
      let {
        store: EO
      } = OO;
      const LO = (0, uH.k)(fL, EO.get()),
        [zO, nO] = (0, kO.useState)(!1),
        {
          t: dO
        } = (0, gL.B)(),
        BO = (0, Bz.f)(),
        HO = (0, dL.h)(),
        QO = "inventory" === (0, BL.r)(HO),
        hO = HO.length > 0 && !QO;
      if (! function(OO) {
          return null !== OO.name || null !== OO.side
        }(LO) || hO || "off" === LO.tutorial) return null;
      const VO = jL(LO.rows),
        tO = VO.filter((OO => OO.done)).length,
        gO = function(OO, yO) {
          const EO = iL(OO);
          let kO = 0;
          return OO.filter(((OO, LO) => !!OO.justFinished || !(OO.done || LO < EO || kO > yO) && (kO++, !0)))
        }(LO.rows, BO ? 0 : 2),
        wO = BO ? gO : function(OO, yO) {
          const EO = yO.filter((OO => !OO.justFinished));
          if (EO.length < 2) return [...yO];
          const kO = OO.indexOf(EO[0]),
            LO = OO.indexOf(EO[EO.length - 1]),
            zO = new Set(jL(OO));
          return OO.filter(((OO, EO) => yO.includes(OO) || OO.done && zO.has(OO) && EO > kO && EO < LO))
        }(LO.rows, gO),
        bO = zO ? LO.rows : wO,
        DO = zO || BO ? [] : function(OO, yO) {
          const EO = new Array(yO.length + 1).fill(0),
            kO = new Set(jL(OO));
          let LO = 0;
          for (const zO of OO) LO < yO.length && zO === yO[LO] ? LO++ : zO.done && kO.has(zO) && EO[LO]++;
          return EO
        }(LO.rows, wO),
        UO = zO || wO.length < LO.rows.length || null !== LO.reward,
        RO = mL(LO),
        KO = RO ? dO(`${IH}questLineComplete`) : LO.tier ? AH(dO, LO.tier) : dO(`${IH}currentQuest`),
        cO = function(OO) {
          var yO, EO;
          if (mL(OO)) return null;
          const kO = null === (yO = OO.chapters) || void 0 === yO ? void 0 : yO.find((yO => {
            let [EO] = yO;
            return EO === OO.tier
          }));
          if (!kO) return null;
          const LO = kO[1].filter((OO => !OO[4]));
          if (0 === LO.length) return null;
          const zO = null === (EO = OO.name) || void 0 === EO ? void 0 : EO[0],
            nO = OO => LO.findIndex((yO => yO[0] === zO && (!OO || !yO[3]))),
            dO = nO(!0),
            BO = dO >= 0 ? dO : nO(!1);
          if (BO >= 0) return [BO + 1, LO.length];
          const HO = LO.filter((OO => OO[3])).length;
          return [Math.min(HO + 1, LO.length), LO.length]
        }(LO);
      return (0, Hz.jsx)(tt.d, {
        placement: "topRight",
        children: (0, Hz.jsx)(ct, {
          expanded: zO,
          inventoryOpen: QO,
          children: (0, Hz.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: YH,
            children: [null !== LO.name && (0, Hz.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Hz.jsx)(ft, {
                pulse: LO.pulse
              }), (0, Hz.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Hz.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [KO, cO && (0, Hz.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": dO(`${IH}questPlaceLabel`, {
                      n: String(cO[0]),
                      total: String(cO[1])
                    }),
                    children: dO(`${IH}questPlace`, {
                      n: String(cO[0]),
                      total: String(cO[1])
                    })
                  }), LO.tier && LO.core && !RO && (0, Hz.jsx)(eH, {
                    core: LO.core,
                    t: dO
                  })]
                })
              }), (0, Hz.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: dO(`${IH}${LO.name[0]}`, aH(LO.name[1]))
              }), (VO.length > 1 || UO) && (0, Hz.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [VO.length > 1 && (0, Hz.jsx)(SH, {
                  rows: VO,
                  t: dO
                }), UO && (0, Hz.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": zO,
                  onClick: () => {
                    nO(!zO)
                  },
                  children: [(0, Hz.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: dO(`${IH}questStepsToggle`, {
                      done: String(tO),
                      total: String(VO.length)
                    })
                  }), (0, Hz.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: zO ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Hz.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [bO.map(((OO, yO) => {
                  var zO;
                  const nO = OO.current && LO.depth;
                  return (0, Hz.jsxs)(kO.Fragment, {
                    children: [(null !== (zO = DO[yO]) && void 0 !== zO ? zO : 0) > 0 && (0, Hz.jsx)(Ft, {
                      amount: DO[yO],
                      t: dO
                    }), (0, Hz.jsx)(MH, {
                      row: OO,
                      view: LO,
                      t: dO,
                      extra: nO && (0, Hz.jsx)(wt, {
                        depth: nO,
                        store: EO,
                        t: dO
                      })
                    })]
                  }, OO.id)
                })), (null !== (yO = DO[bO.length]) && void 0 !== yO ? yO : 0) > 0 && (0, Hz.jsx)(Ft, {
                  amount: DO[bO.length],
                  t: dO
                }), LO.also.length > 0 && (0, Hz.jsx)(bt, {
                  also: LO.also,
                  view: LO,
                  t: dO
                })]
              }), zO && LO.reward && (0, Hz.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [dO(`${IH}questReward`), (0, Hz.jsx)(PH, {
                  item: LO.reward
                }), XH(dO, LO.itemNames[LO.reward], LO.reward)]
              })]
            }), LO.side && (0, Hz.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [JL(LO, Date.now()) && (0, Hz.jsx)(ft, {
                pulse: LO.sideCameUpAt
              }), (0, Hz.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: dO(`${IH}questSide`)
              }), (0, Hz.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: dO(`${IH}${LO.side.name[0]}`, aH(LO.side.name[1]))
              }), (0, Hz.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Hz.jsx)(MH, {
                  row: LO.side.row,
                  view: LO,
                  t: dO
                })
              })]
            })]
          })
        })
      })
    }
    const Zt = "baf2ToastView";
    class vt {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = OO, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: OO,
          holdMs: yO
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const OO = this.dropCovered();
          OO && this.show(OO.message, OO.holdMs)
        }), 250));
        const EO = this.dropCovered();
        null !== EO && (EO.holdMs > 0 || "baf2ToastCelebrate" === EO.message.baf2ToastStyle) && "baf2ToastCelebrate" !== OO.baf2ToastStyle && this.show(EO.message, EO.holdMs);
        const kO = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== OO.baf2ToastStyle && kO > 0) return this.pending = {
          message: OO,
          holdMs: yO
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const OO = this.pending;
          this.pending = null, OO && this.present(OO.message, OO.holdMs)
        }), kO));
        this.present(OO, yO)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(OO, yO) {
        this.clearTimers(), this.pending = null;
        const EO = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: OO.baf2ToastText,
          style: OO.baf2ToastStyle,
          swapped: EO,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === OO.baf2ToastStyle ? 1500 : yO), this.Bh();
        const kO = Math.min(8e3, Math.max(1e3, OO.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), kO)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Bh(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Bh()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const OO = this.covering;
        return this.covering = null, OO
      }
      Bh() {
        KL.l.Bh(Zt, this.view, !0)
      }
    }
    var Jt = EO(74);
    const pt = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function mt(OO) {
      let {
        store: yO
      } = OO;
      const EO = (0, uH.k)(Zt, yO.get()),
        kO = null !== (0, dL.m)(),
        LO = EO && (0, Hz.jsxs)("div", {
          className: QL()("Baf2Toast", pt[EO.style], {
            Swapped: EO.swapped,
            Leaving: EO.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === EO.style && (0, Hz.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Hz.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Hz.jsx)(DL.b, {
              text: EO.text
            })
          })]
        }, EO.id);
      return kO ? (0, Jt.createPortal)((0, Hz.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: LO
      }), document.body) : (0, Hz.jsx)(tt.d, {
        children: LO
      })
    }
    const jt = "baf2AreaView";
    class st {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(OO, yO) {
        yO && function(OO) {
          return "home" === OO.baf2AreaPlace && void 0 !== OO.baf2AreaNameText
        }(OO) ? this.held = OO : this.show(OO)
      }
      release() {
        const OO = this.held;
        null !== OO && this.show(OO)
      }
      show(OO) {
        this.clearTimer(), this.held = null;
        const yO = void 0 === OO.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: OO,
          ms: yO
        }, this.Bh(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Bh()
        }), yO)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Bh() {
        KL.l.Bh(jt, this.view, !0)
      }
    }

    function ot(OO) {
      var yO;
      let {
        store: EO
      } = OO;
      const {
        t: kO
      } = (0, gL.B)(), LO = (0, uH.k)(jt, EO.get());
      if (!LO) return null;
      const {
        area: zO
      } = LO, nO = zO.baf2AreaResetMinutes;
      return (0, Hz.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": zO.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${LO.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Hz.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), zO.baf2AreaHeading && (0, Hz.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: kO(zO.baf2AreaHeading)
        }), (0, Hz.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (yO = zO.baf2AreaNameText) && void 0 !== yO ? yO : kO(zO.baf2AreaName)
        }), zO.baf2AreaNote && (0, Hz.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: kO(zO.baf2AreaNote)
        }), void 0 !== nO && (0, Hz.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: kO("buildAFactory2Game:areaWildsReset", {
            time: dz(kO, 60 * nO)
          })
        })]
      }, LO.id)
    }
    const it = "baf2GearGauge";
    class lt {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      LV(OO) {
        var yO;
        if (this.clearLinger(), null === OO.gearPowerKind) return void this.set(null);
        const EO = "jetpack" === OO.gearPowerKind && (kO = OO.gearChargeState, LO = OO.gearCharge, "flying" === kO || "charging" === kO || "outOfCharge" === kO || "ceiling" === kO || "offPlot" === kO || "noPower" === kO && LO <= 0);
        var kO, LO;
        const zO = !0 === (null === (yO = this.view) || void 0 === yO ? void 0 : yO.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          nO = EO || "jetpack" === OO.gearPowerKind && zO;
        this.set({
          gauge: OO,
          jetShown: nO
        }), nO && !EO && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(OO) {
        this.view = OO, KL.l.Bh(it, OO, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Tt = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function ut(OO) {
      let {
        store: yO
      } = OO;
      const EO = (0, uH.k)(it, yO.get());
      return EO ? "jetpack" === EO.gauge.gearPowerKind ? (0, Hz.jsx)(qt, {
        view: EO
      }) : (0, Hz.jsx)(xt, {
        gauge: EO.gauge
      }) : null
    }

    function qt(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)(), {
        gauge: kO
      } = yO, LO = kO.gearChargeMax > 0 ? Math.max(0, Math.min(1, kO.gearCharge / kO.gearChargeMax)) : 0, zO = Tt[kO.gearChargeState], nO = zO ? EO(zO) : null;
      return (0, Hz.jsxs)("div", {
        className: QL()("Baf2JetArc", {
          Shown: yO.jetShown,
          Low: LO < .2,
          Warm: LO >= .2 && LO < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - LO)
        },
        "aria-hidden": !yO.jetShown,
        children: [(0, Hz.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Hz.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Nt,
            pathLength: 100
          }), (0, Hz.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Nt,
            pathLength: 100
          })]
        }), (0, Hz.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * LO), "%"]
        }), nO && (0, Hz.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: nO
        })]
      })
    }

    function xt(OO) {
      let {
        gauge: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)(), kO = function(OO, yO) {
        switch (yO.gearPowerKind) {
          case "skyPack":
            return OO("buildAFactory2Game:gearSkyPack", {
              charge: yO.gearCharge,
              max: yO.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return OO("buildAFactory2Game:gearIslandDraw", {
              power: Ly(yO.gearIslandPower),
              cost: Ly(yO.gearCostPerUse)
            });
          case "barrier":
            return OO("buildAFactory2Game:gearBarrier", {
              shield: Math.round(yO.gearCharge),
              max: yO.gearChargeMax,
              power: Ly(yO.gearIslandPower)
            });
          default:
            return null
        }
      }(EO, yO);
      return null === kO ? null : (0, Hz.jsx)(tt.d, {
        children: (0, Hz.jsx)("div", {
          className: QL()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === yO.gearChargeState || "outOfCharge" === yO.gearChargeState
          }),
          role: "status",
          children: kO
        })
      })
    }
    const Nt = (() => {
      const OO = OO => {
        const yO = OO * Math.PI / 180;
        return `${(40*Math.cos(yO)).toFixed(2)} ${(40*Math.sin(yO)).toFixed(2)}`
      };
      return `M ${OO(160)} A 40 40 0 1 1 ${OO(380)}`
    })();
    class It {
      constructor(OO) {
        this.onElement = OO, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      LV(OO) {
        let yO = OO.baf2LabelsReset || OO.baf2LabelsIsland !== this.island;
        yO && (this.labels.clear(), this.island = OO.baf2LabelsIsland);
        for (const [EO, kO, LO, zO, nO] of OO.baf2LabelsList) {
          const OO = `${EO},${kO},${LO}`,
            dO = this.labels.get(OO);
          null === zO ? yO = this.labels.delete(OO) || yO : dO && dO.item === zO && (dO.count === nO || dO.count >= 0 && nO >= 0) ? dO.count !== nO && (dO.count = nO, this.writeCount(OO, nO)) : (this.labels.set(OO, {
            key: OO,
            pos: [EO, kO, LO],
            item: zO,
            count: nO
          }), this.writeCount(OO, nO), yO = !0)
        }
        if (this.changes++, yO) {
          this.snapshot = [...this.labels.values()];
          for (const OO of this.listeners) OO()
        }
      }
      bindCount(OO) {
        const yO = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${OO}`;
        let EO = this.countRefs.get(yO);
        return EO || (EO = EO => {
          var kO, LO;
          EO ? (this.countElements.set(yO, EO), this.writeCount(OO, null !== (kO = null === (LO = this.labels.get(OO)) || void 0 === LO ? void 0 : LO.count) && void 0 !== kO ? kO : -1)) : (this.countElements.delete(yO), this.countRefs.delete(yO))
        }, this.countRefs.set(yO, EO)), EO
      }
      setCountWords(OO) {
        this.countWords = OO;
        for (const [yO, EO] of this.labels) this.writePart(`words|${yO}`, OO(EO.count), EO.count)
      }
      writeCount(OO, yO) {
        this.writePart(`bare|${OO}`, zz(yO), yO), this.countElements.has(`words|${OO}`) && this.writePart(`words|${OO}`, this.countWords(yO), yO)
      }
      writePart(OO, yO, EO) {
        const kO = this.countElements.get(OO);
        if (!kO || EO < 0) return;
        const LO = kO.firstChild;
        LO && 3 === LO.nodeType && !LO.nextSibling ? LO.nodeValue !== yO && (LO.nodeValue = yO) : kO.textContent !== yO && (kO.textContent = yO)
      }
      list() {
        return this.snapshot
      }
      at(OO) {
        return this.labels.get(`${OO[0]},${OO[1]},${OO[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      bind(OO) {
        let yO = this.refs.get(OO);
        return yO || (yO = yO => {
          const EO = this.elements.get(OO);
          var kO, LO;
          EO && (null === (kO = this.onElement) || void 0 === kO || kO.call(this, EO, !1));
          yO ? (this.elements.set(OO, yO), null === (LO = this.onElement) || void 0 === LO || LO.call(this, yO, !0)) : (this.elements.delete(OO), this.refs.delete(OO))
        }, this.refs.set(OO, yO)), yO
      }
      onAfterRender(OO, yO, EO, kO) {
        for (const LO of this.snapshot) {
          const zO = this.elements.get(LO.key);
          if (!zO) continue;
          if (kO(LO.key)) {
            (0, xV.g)(zO, !0);
            continue
          }
          const nO = (0, CV.d)(zO, OO, yO, LO.pos, 1.1, 24);
          nO && EO.add(nO, zO, 0, !1)
        }
      }
    }
    const Yt = (0, kO.memo)((function(OO) {
        let {
          item: yO
        } = OO;
        return (0, Hz.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Hz.jsx)(bL.c, {
            itemName: yO,
            amount: 0
          })
        })
      })),
      Xt = (0, kO.memo)((function(OO) {
        let {
          label: yO,
          bindRef: EO,
          countRef: kO,
          wordsRef: LO
        } = OO;
        return (0, Hz.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: EO,
          hidden: !0,
          children: [(0, Hz.jsx)(Yt, {
            item: yO.item
          }), yO.count >= 0 && (0, Hz.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Hz.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: LO
            }), (0, Hz.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: kO
            })]
          })]
        })
      })),
      Ct = (0, kO.memo)((function(OO) {
        let {
          store: yO
        } = OO;
        const {
          t: EO
        } = (0, gL.B)(), [LO, zO] = (0, kO.useState)((() => yO.list()));
        return (0, kO.useEffect)((() => (zO(yO.list()), yO.subscribe((() => {
          zO(yO.list())
        })))), [yO]), (0, kO.useEffect)((() => {
          yO.setCountWords((OO => EO("buildAFactory2Game:labelSiloCount", {
            count: zz(OO)
          })))
        }), [yO, EO]), (0, Hz.jsx)("div", {
          className: "Baf2IslandLabels",
          children: LO.map((OO => -2 === OO.count ? null : (0, Hz.jsx)(Xt, {
            label: OO,
            bindRef: yO.bind(OO.key),
            countRef: yO.bindCount(OO.key),
            wordsRef: yO.bindCount(OO.key, "words")
          }, OO.key)))
        })
      })),
      Pt = {
        read: () => !0,
        write: () => {}
      };

    function rt(OO) {
      return `${OO[0]},${OO[1]},${OO[2]}`
    }

    function Wt(OO) {
      let [yO, EO, kO, LO, zO, nO, dO, BO, HO, QO, hO, VO] = OO;
      const tO = void 0 === hO || void 0 === VO ? function(OO) {
        return [Math.floor((OO - 1) / 2), 0]
      }(zO) : [hO, VO];
      return {
        kind: 0 === BO ? "reactor" : "battery",
        box: sE([yO, EO, kO], LO, zO, nO, dO, tO),
        formed: 1 === HO,
        level: QO
      }
    }
    class At {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pt;
        this.guideSetting = OO, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = OO.read()
      }
      LV(OO) {
        var yO;
        const EO = new Map;
        for (const kO of OO.baf2RxPlanList) {
          const OO = Wt(kO);
          EO.set(rt(OO.box.ctrl), OO)
        }
        this.plans = EO, this.layouts = new Map((null !== (yO = OO.baf2RxLayouts) && void 0 !== yO ? yO : []).map((OO => {
          let [yO, EO, kO, LO] = OO;
          return [rt([yO, EO, kO]), LO]
        }))), this.predicted.clear(), OO.baf2RxFormedAt && (this.formed = {
          ctrl: OO.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const kO of [...this.startersOff]) {
          const OO = EO.get(kO);
          OO && !OO.formed || this.startersOff.delete(kO)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((OO => this.planByKey(OO)))
      }
      planAt(OO) {
        return this.planByKey(rt(OO))
      }
      predictSize(OO, yO) {
        this.predicted.set(rt(OO), yO), this.changed()
      }
      unpredict(OO) {
        this.predicted.delete(rt(OO)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(OO) {
        var yO;
        const EO = rt(OO);
        return this.predicted.has(EO) ? null : null !== (yO = this.layouts.get(EO)) && void 0 !== yO ? yO : null
      }
      showsStarter(OO) {
        return !this.startersOff.has(rt(OO))
      }
      setStarter(OO, yO) {
        const EO = rt(OO);
        yO ? this.startersOff.delete(EO) : this.startersOff.add(EO), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(OO) {
        this.guide = OO, this.guideSetting.write(OO), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(OO) {
        const yO = this.plans.get(OO);
        if (!yO) return null;
        const EO = this.predicted.get(OO);
        return EO ? {
          ...yO,
          box: iE(yO.box, yO.kind, EO[0], EO[1], EO[2])
        } : yO
      }
      changed() {
        this.version++;
        for (const OO of this.listeners) OO()
      }
    }
    var et = EO(809),
      St = EO(65138);

    function Mt(OO, yO) {
      const EO = OO.w - 2,
        kO = OO.d - 2;
      return 1 === function(OO, yO, EO, kO) {
        const [LO, zO, nO] = OO;
        if (Number(LO <= 2) + Number(zO <= 2) + Number(nO <= 2) >= 2) return function(OO, yO, EO) {
          return (OO + yO + EO) % 2 === 0 ? 1 : 3
        }(yO, EO, kO);
        const [dO, BO] = LO >= zO && LO >= nO ? [EO, kO] : zO >= nO ? [yO, kO] : [yO, EO];
        return dO % 2 === 0 && BO % 2 === 0 ? 1 : 3
      }([EO, OO.h - 2, kO], yO % EO, Math.floor(yO / (EO * kO)), Math.floor(yO / EO) % kO) ? "rod" : "channel"
    }

    function Og(OO, yO, EO) {
      if ("reactor" !== OO.kind || OO.formed || !yO) return !1;
      const kO = uE(OO.box);
      for (let LO = 0; LO < kO; LO++) {
        const OO = EO(LO);
        if (null !== OO && RE(OO)) return !1
      }
      return !0
    }

    function yg(OO, yO, EO, kO, LO) {
      var zO;
      let nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const dO = XE(OO.box, yO),
        BO = rE(OO.kind, dO, EO);
      if ("wrong" === BO || "blocked" === BO) return "wrong";
      if (!LO) return null;
      if ("inside" === dO && "reactor" === OO.kind && "Air" === KE(EO)) {
        if (null !== nO) {
          var HO;
          const EO = lh[Th(nO, aE(OO.box, yO))];
          return EO && null !== (HO = HB(EO)) && void 0 !== HO ? HO : null
        }
        if (kO) return Mt(OO.box, aE(OO.box, yO))
      }
      if ("missing" !== BO) return null;
      const QO = WE(OO.kind, dO);
      return null === QO ? null : null !== (zO = HB(QO)) && void 0 !== zO ? zO : null
    }
    const Eg = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function kg(OO, yO, EO) {
      const kO = EO => {
        const kO = yO(IE(OO.box, EO));
        return null !== kO && function(OO, yO) {
          return "reactor" !== OO.kind || yO !== xE(OO.box) && "inside" !== XE(OO.box, yO)
        }(OO, EO) && "ok" !== rE(OO.kind, XE(OO.box, EO), kO)
      };
      if (EO) {
        const zO = YE(OO.box, [Math.floor(EO[0]), Math.floor(EO[1]), Math.floor(EO[2])]);
        if (zO >= 0 && (kO(zO) || (LO = zO, "reactor" === OO.kind && "inside" === XE(OO.box, LO) && "Air" === yO(IE(OO.box, LO))))) return zO
      }
      var LO;
      const zO = uE(OO.box);
      for (let nO = 0; nO < zO; nO++)
        if (kO(nO)) return nO;
      return -1
    }

    function Lg(OO, yO) {
      return Math.floor(yO / (OO.w * OO.d))
    }

    function zg(OO, yO, EO) {
      return EO >= 0 && Lg(OO, yO) > Lg(OO, EO)
    }

    function ng(OO, yO) {
      return yO >= 0 && OO.h >= 3 && Lg(OO, yO) === OO.h - 1
    }

    function dg(OO) {
      const yO = KE(OO);
      return yO === BE || "Collider" === yO || "Laser" === yO || yO.startsWith("_Collider ")
    }

    function Bg(OO, yO, EO, kO) {
      if (kO(OO)) return null;
      if (!Eg.every((yO => {
          let [kO, LO, zO] = yO;
          const nO = EO([OO[0] + kO, OO[1] + LO, OO[2] + zO]);
          return null !== nO && !JE("reactor", nO) && "reactor" !== cE(nO)
        }))) return null;
      const LO = pE("reactor").min,
        zO = sE([OO[0], OO[1], OO[2]], function(OO, yO) {
          const EO = yO[0] - (OO[0] + .5),
            kO = yO[2] - (OO[2] + .5);
          return Math.abs(EO) >= Math.abs(kO) ? EO >= 0 ? 2 : 4 : kO >= 0 ? 1 : 3
        }(OO, yO), LO, LO, LO, oE("reactor", LO)),
        nO = xE(zO);
      let dO = !0;
      for (let BO = 0; BO < uE(zO) && dO; BO++) {
        if (BO === nO) continue;
        const OO = IE(zO, BO),
          yO = EO(OO);
        dO = !kO(OO) && (null === yO || !dg(yO))
      }
      return {
        box: zO,
        fits: dO
      }
    }
    const Hg = BB,
      Qg = "baf2Goal",
      hg = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Vg = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      tg = .4;

    function gg(OO, yO) {
      let [EO, kO, LO] = OO;
      const zO = (0, St.x)([EO - .02, kO - .02, LO - .02], [EO + 1.02, kO + 1.02, LO + 1.02], .07);
      return yO && (zO.push([
        [EO + .5, kO + 1 + .7, LO + .5],
        [.08, 1.4, .08]
      ]), zO.push([
        [EO + .5, kO + 1 + 1.4 + .2, LO + .5],
        [tg, tg, tg]
      ])), zO
    }

    function wg(OO, yO) {
      let [EO, kO, LO] = yO;
      return OO.isBlockInLoadedChunk(EO, kO, LO) ? OO.blockIdToBlockName(OO.getBlockId(EO, kO, LO)) : null
    }
    let bg = null;
    const Dg = new Set;
    let Ug = null;

    function Rg(OO) {
      bg = OO;
      for (const yO of Dg) yO(OO)
    }
    class Kg {
      constructor(OO) {
        var yO;
        this.plans = OO, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (yO = OO => {
          var yO, EO;
          this.setGoal(null !== (yO = null === OO || void 0 === OO ? void 0 : OO.goal) && void 0 !== yO ? yO : null, null !== (EO = null === OO || void 0 === OO ? void 0 : OO.startsBattery) && void 0 !== EO && EO)
        }, Ug ??= [KL.l.subscribe("setDirectionArrow", (OO => {
          let {
            id: yO,
            position: EO,
            text: kO
          } = OO;
          yO === Qg && Rg({
            goal: [Math.floor(EO[0]), Math.floor(EO[1]), Math.floor(EO[2])],
            startsBattery: JSON.stringify(null !== kO && void 0 !== kO ? kO : null).includes("arrowStartBattery")
          })
        })), KL.l.subscribe("clearDirectionArrow", (OO => {
          let {
            id: yO
          } = OO;
          null !== yO && yO !== Qg || Rg(null)
        }))], Dg.add(yO), yO(bg), () => {
          Dg.delete(yO)
        })
      }
      onAfterRender(OO, yO) {
        const EO = performance.now();
        if (this.cues.length > 0) {
          const yO = .55 + .45 * Math.sin(EO / 1100 * Math.PI * 2);
          for (const EO of this.cues) OO.setGameMesh(EO, {
            visibility: yO
          })
        }
        if (EO - this.lastCheckMs < 150) return;
        this.lastCheckMs = EO;
        const kO = this.plans.all().filter((OO => {
            const [EO, kO, LO] = OO.box.ctrl;
            return (!OO.formed || null !== this.plans.layoutOf(OO.box.ctrl)) && (EO - yO[0]) ** 2 + (kO - yO[1]) ** 2 + (LO - yO[2]) ** 2 <= 2304
          })),
          LO = function(OO, yO) {
            const EO = et.i.Zh,
              kO = new Map;
            for (const zO of yO) {
              const yO = IE(zO.box, 0),
                nO = IE(zO.box, uE(zO.box) - 1),
                dO = [Math.min(yO[0], nO[0]), Math.min(yO[1], nO[1]), Math.min(yO[2], nO[2])].map((OO => Math.floor(OO / EO))),
                BO = [Math.max(yO[0], nO[0]), Math.max(yO[1], nO[1]), Math.max(yO[2], nO[2])].map((OO => Math.floor(OO / EO)));
              for (let EO = dO[0]; EO <= BO[0]; EO++)
                for (let yO = dO[1]; yO <= BO[1]; yO++)
                  for (let zO = dO[2]; zO <= BO[2]; zO++) {
                    var LO;
                    kO.set(`${EO},${yO},${zO}`, null !== (LO = OO.getChunkVersion(EO, yO, zO)) && void 0 !== LO ? LO : -1)
                  }
            }
            return kO
          }(OO, kO);
        this.plans.getVersion() === this.storeVersion && (function(OO, yO) {
          if (OO.size !== yO.size) return !1;
          for (const [EO, kO] of OO)
            if (yO.get(EO) !== kO) return !1;
          return !0
        }(LO, this.chunkVersions) || EO - this.lastRescanMs < 600) || (this.lastRescanMs = EO, this.storeVersion = this.plans.getVersion(), this.chunkVersions = LO, this.redraw(OO, kO))
      }
      dispose(OO) {
        this.unwatch(), bg = null, this.clearMeshes(OO), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(OO, yO) {
        var EO;
        (null === OO || void 0 === OO ? void 0 : OO.join()) === (null === (EO = this.goal) || void 0 === EO ? void 0 : EO.join()) && yO === this.startsBattery || (this.goal = OO, this.startsBattery = yO, this.storeVersion = -1)
      }
      redraw(OO, yO) {
        const EO = yO => wg(OO, yO),
          kO = new Map,
          LO = [],
          zO = this.plans.guideOn();
        for (const HO of yO) {
          const OO = zO && Og(HO, this.plans.showsStarter(HO.box.ctrl), (OO => EO(IE(HO.box, OO)))),
            yO = "reactor" === HO.kind ? this.plans.layoutOf(HO.box.ctrl) : null,
            nO = zO && !HO.formed ? kg(HO, EO, this.goal) : -1;
          nO >= 0 && LO.push([IE(HO.box, nO), ng(HO.box, nO)]);
          const dO = uE(HO.box);
          for (let LO = 0; LO < dO; LO++) {
            const dO = IE(HO.box, LO),
              BO = EO(dO),
              QO = null === BO ? null : yg(HO, LO, BO, OO, zO, yO);
            if (null !== QO) {
              const OO = "wrong" !== QO && zg(HO.box, LO, nO),
                yO = OO ? `${QO}Dim` : QO;
              let EO = kO.get(yO);
              EO || (EO = {
                draw: {
                  ghost: QO,
                  dim: OO
                },
                list: []
              }, kO.set(yO, EO)), EO.list.push(dO)
            }
          }
        }
        if (zO && this.startsBattery && this.goal) {
          const [OO, yO, LO] = this.goal, zO = [];
          for (const [kO, nO, dO] of hg) {
            const BO = [OO + kO, yO + nO, LO + dO];
            "Air" === EO(BO) && zO.push(BO)
          }
          if (zO.length > 0) {
            var nO;
            const OO = null !== (nO = kO.get("cell")) && void 0 !== nO ? nO : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            OO.list.push(...zO), kO.set("cell", OO)
          }
        }
        const dO = [...kO.keys()].sort(),
          BO = [...dO.map((OO => `${OO}:${kO.get(OO).list.join(";")}`)), `cue:${LO.join(";")}`].join("|");
        if (BO !== this.shownKey) {
          this.shownKey = BO, this.clearMeshes(OO);
          for (const yO of dO) {
            const {
              draw: EO,
              list: LO
            } = kO.get(yO);
            this.meshes.push(this.build(OO, EO, LO))
          }
          for (const [yO, EO] of LO) this.cues.push((0, St.r)(OO, gg(yO, EO), Vg))
        }
      }
      build(OO, yO, EO) {
        let {
          ghost: kO,
          dim: LO
        } = yO;
        const {
          size: zO,
          colour: nO,
          alpha: dO
        } = Hg[kO], BO = EO[0], HO = [], QO = [];
        for (const [hO, VO, tO] of EO)(0, St.k)(HO, QO, [hO - BO[0] + .5, VO - BO[1] + .5, tO - BO[2] + .5], [zO, zO, zO]);
        return OO.createGameMesh({
          positions: HO,
          indices: QO
        }, {
          rgb: nO,
          alpha: dO * (LO ? .3 : 1)
        }, BO)
      }
      clearMeshes(OO) {
        for (const yO of [...this.meshes, ...this.cues]) OO.disposeGameMesh(yO);
        this.meshes = [], this.cues = []
      }
    }
    const cg = [.56, .83, 1],
      Fg = [1, .3, .25];
    class fg {
      constructor(OO) {
        this.plans = OO, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(OO, yO, EO) {
        var kO;
        const LO = performance.now();
        if (LO - this.lastCheckMs < 150) return;
        this.lastCheckMs = LO;
        const zO = yO => wg(OO, yO),
          nO = null === (kO = OO.fY(yO)) || void 0 === kO ? void 0 : kO.name,
          dO = nO && "Reactor Frame" === KE(nO) ? OO.getTargetedBlock() : null,
          BO = dO ? [dO.bt[0], dO.bt[1], dO.bt[2]] : null,
          HO = null !== BO && "Air" === zO(BO) && BO.every(((OO, yO) => Math.abs(OO + .5 - EO[yO]) <= 8)) ? Bg(BO, EO, zO, (OO => this.inPlan(OO))) : null,
          QO = HO ? `${HO.box.ctrl.join()}|${HO.box.rot}|${HO.fits}` : "";
        QO !== this.shownKey && this.show(OO, QO, HO)
      }
      dispose(OO) {
        this.clear(OO), this.shownKey = ""
      }
      inPlan(OO) {
        return this.plans.all().some((yO => YE(yO.box, OO) >= 0))
      }
      show(OO, yO, EO) {
        if (this.clear(OO), this.shownKey = yO, !EO) return;
        const {
          box: kO,
          fits: LO
        } = EO, zO = LO ? cg : Fg, {
          lo: nO,
          hi: dO
        } = wB(kO);
        this.meshes.push((0, St.r)(OO, (0, St.x)(nO, dO, .05), {
          rgb: zO,
          alpha: 1
        }));
        const BO = [],
          HO = IE(kO, 0)[1];
        for (let QO = 0; QO < kO.w * kO.d; QO++) {
          const [OO, , yO] = IE(kO, QO);
          BO.push([
            [OO + .5, HO + .02 + .01, yO + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, St.r)(OO, BO, {
          rgb: zO,
          alpha: .25
        }))
      }
      clear(OO) {
        for (const yO of this.meshes) OO.disposeGameMesh(yO);
        this.meshes = []
      }
    }
    const Gg = "buildAFactory2Game:";

    function Zg(OO, yO, EO) {
      const kO = OO => {
          const [EO, kO, LO] = OO.box.ctrl;
          return EO === yO[0] && kO === yO[1] && LO === yO[2]
        },
        LO = OO.find((OO => kO(OO) || YE(OO.box, yO) >= 0));
      if (!LO) return null;
      const zO = function(OO, yO, EO) {
        const {
          w: kO,
          h: LO,
          d: zO
        } = OO.box, nO = "reactor" === OO.kind ? `${Gg}rxTitle` : `${Gg}batTitle`;
        if (OO.formed) return {
          key: `${Gg}lookPlanFormed`,
          kindKey: nO,
          w: kO,
          h: LO,
          d: zO,
          count: 0
        };
        let dO = 0,
          BO = 0;
        for (let QO = 0; QO < uE(OO.box); QO++) {
          const yO = EO(IE(OO.box, QO)),
            kO = null === yO ? "ok" : rE(OO.kind, XE(OO.box, QO), yO);
          dO += "missing" === kO ? 1 : 0, BO += "wrong" === kO || "blocked" === kO ? 1 : 0
        }
        const HO = function(OO, yO, EO) {
          if (yO < 0 || null === EO) return;
          const kO = XE(OO.box, yO),
            LO = rE(OO.kind, kO, EO);
          return "blocked" === LO ? `${Gg}lookWhy_blocked` : "wrong" === LO ? "ctrl" === kO ? `${Gg}lookWhy_ctrl` : `${Gg}lookWhy_reactor_${kO}` : void 0
        }(OO, YE(OO.box, yO), EO([yO[0], yO[1], yO[2]]));
        if (dO > 0) return {
          key: `${Gg}lookPlanToBuild`,
          kindKey: nO,
          w: kO,
          h: LO,
          d: zO,
          count: dO,
          why: HO
        };
        if (BO > 0) return {
          key: `${Gg}lookPlanTakeOut`,
          kindKey: nO,
          w: kO,
          h: LO,
          d: zO,
          count: BO,
          why: HO
        };
        return {
          key: "reactor" === OO.kind ? `${Gg}lookPlanNoRods` : `${Gg}lookPlanDone`,
          kindKey: nO,
          w: kO,
          h: LO,
          d: zO,
          count: 0
        }
      }(LO, yO, EO);
      return "reactor" === LO.kind && kO(LO) ? {
        ...zO,
        ctrl: !0
      } : zO
    }

    function vg(OO, yO) {
      return OO === yO || null !== OO && null !== yO && OO.key === yO.key && OO.kindKey === yO.kindKey && OO.w === yO.w && OO.h === yO.h && OO.d === yO.d && OO.count === yO.count && OO.why === yO.why && OO.ctrl === yO.ctrl
    }

    function Jg() {
      return performance.now()
    }
    class pg {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jg;
        this.now = OO, this.sentAt = void 0, this.sentAt = OO()
      }
      answered() {
        return this.age() > FL.e
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class mg {
      constructor() {
        this.echoes = []
      }
      add(OO) {
        this.echoes = this.echoes.filter((OO => !OO.answered())), this.echoes.push(OO)
      }
      answered() {
        var OO, yO;
        return null === (OO = null === (yO = this.echoes.at(-1)) || void 0 === yO ? void 0 : yO.answered()) || void 0 === OO || OO
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((OO => OO.answered()))
      }
      age() {
        var OO, yO;
        return null !== (OO = null === (yO = this.echoes.at(-1)) || void 0 === yO ? void 0 : yO.age()) && void 0 !== OO ? OO : null
      }
      clear() {
        this.echoes = []
      }
    }
    class jg {
      constructor(OO) {
        this.send = OO, this.value = null, this.sent = null, this.echoes = new mg, this.down = !1, this.timer = null
      }
      shown(OO) {
        return null === this.value ? OO : this.down || this.value !== this.sent ? this.value : OO === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), OO) : this.value
      }
      pendingFor(OO) {
        return null !== this.value && this.value === this.sent && OO !== this.value ? this.echoes.age() : null
      }
      assume(OO, yO) {
        this.disarm(), this.down = !1, this.value = OO, this.sent = OO, this.echoes.clear(), this.echoes.add(yO)
      }
      press() {
        this.down = !0
      }
      drag(OO) {
        this.value = OO, this.arm(this.down ? 1e3 : 400)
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
      arm(OO) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), OO)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class sg {
      constructor() {
        this.pending = new Map
      }
      set(OO, yO, EO) {
        var kO;
        const LO = null !== (kO = this.pending.get(OO)) && void 0 !== kO ? kO : {
          on: yO,
          echoes: new mg
        };
        LO.on = yO, LO.echoes.add(EO), this.pending.set(OO, LO)
      }
      shown(OO) {
        let yO = OO;
        for (const [EO, {
            on: kO,
            echoes: LO
          }] of this.pending) 0 !== (OO & EO) === kO && LO.agreeCounts() || LO.answered() ? this.pending.delete(EO) : yO = kO ? yO | EO : yO & ~EO;
        return yO
      }
      pendingMask() {
        let OO = 0;
        for (const yO of this.pending.keys()) OO |= yO;
        return OO
      }
      pendingFor(OO) {
        let yO = null;
        for (const [kO, {
            on: LO,
            echoes: zO
          }] of this.pending) {
          if (void 0 !== OO && 0 !== (OO & kO) === LO) continue;
          const nO = zO.age();
          var EO;
          if (null !== nO) yO = Math.max(null !== (EO = yO) && void 0 !== EO ? EO : 0, nO)
        }
        return yO
      }
      clear() {
        this.pending.clear()
      }
    }
    class og {
      constructor() {
        this.dims = null, this.echoes = new mg, this.unmet = null
      }
      shown(OO) {
        var yO;
        return this.dims && (ig(this.dims, OO) && this.echoes.agreeCounts() || this.echoes.answered()) && (ig(this.dims, OO) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (yO = this.dims) && void 0 !== yO ? yO : OO
      }
      takeUnmet() {
        const OO = this.unmet;
        return this.unmet = null, OO
      }
      set(OO, yO) {
        this.dims = OO, this.echoes.add(yO)
      }
      pendingFor(OO) {
        return null === this.dims || OO && ig(this.dims, OO) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function ig(OO, yO) {
      return OO[0] === yO[0] && OO[1] === yO[1] && OO[2] === yO[2]
    }
    class lg {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Jg;
        this.now = OO, this.taps = new Map
      }
      tap(OO, yO, EO) {
        return !this.busy(OO) && (this.taps.set(OO, {
          at: this.now(),
          done: yO
        }), EO(), !0)
      }
      settle(OO) {
        for (const [yO, EO] of [...this.taps]) EO.done(OO) && this.taps.delete(yO)
      }
      busy(OO) {
        const yO = this.taps.get(OO);
        return !!yO && (!(this.now() - yO.at >= FL.e) || (this.taps.delete(OO), !1))
      }
      busyIds() {
        const OO = new Set;
        for (const yO of [...this.taps.keys()]) this.busy(yO) && OO.add(yO);
        return OO
      }
      clear() {
        this.taps.clear()
      }
    }

    function Tg() {
      return performance.now()
    }

    function ug(OO) {
      const yO = OO.baf2RxNeed.map((OO => {
        let [yO, EO] = OO;
        return [yO, EO]
      }));
      return JSON.stringify([OO.baf2RxFormed, yO, OO.baf2RxBad, OO.baf2RxCells])
    }

    function qg(OO, yO) {
      const EO = 0 !== (yO & oO),
        kO = 0 !== (OO.baf2RxFlags & oO);
      return !EO || kO || "running" !== OO.baf2RxState && "idle" !== OO.baf2RxState ? !EO && kO && "scram" === OO.baf2RxState && OO.baf2RxFuel > 0 ? "idle" : OO.baf2RxState : "scram"
    }

    function xg(OO) {
      return JSON.stringify([OO.baf2BatFormed, OO.baf2BatNeed, OO.baf2BatBad])
    }

    function Ng(OO) {
      return OO.join(",")
    }
    class Ig {
      constructor() {
        this.listeners = new Set
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Yg {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(OO, yO) {
        this.lastAt = OO, this.lastUntil = OO + yO
      }
      answered(OO) {
        return this.lastAt >= OO || OO < this.lastUntil
      }
    }
    class Xg {
      constructor(OO, yO) {
        this.send = OO, this.now = yO, this.hold = new og, this.picked = null, this.notTaken = null
      }
      shown(OO) {
        const yO = this.hold.shown(OO);
        if (this.hold.takeUnmet() && this.picked) {
          var EO;
          const {
            plans: yO,
            ctrl: kO,
            at: LO
          } = this.picked;
          this.picked = null, yO.unpredict(kO), null === (EO = this.notTaken) || void 0 === EO || EO.call(this, OO, LO)
        }
        return yO
      }
      pendingFor(OO) {
        return this.hold.pendingFor(OO)
      }
      nt(OO, yO, EO) {
        OO.predictSize(yO, EO), this.picked = {
          plans: OO,
          ctrl: yO,
          at: this.now()
        }, this.send(sO(yO, "plan", ...EO)), this.hold.set(EO, new pg(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class ag {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Tg;
        this.plans = OO, this.readInterior = yO, this.sendRequest = EO, this.now = kO, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new sg, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Ig, this.redraw = null, this.size = new Xg(EO, kO), this.oneShots = new lg(kO), this.throttle = new jg((OO => this.sendEchoed("throttle", OO)))
      }
      set(OO) {
        !OO.baf2RxOpen && this.raw && Ng(this.raw.baf2RxAt) === Ng(OO.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(OO), this.Bh(OO)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(OO) {
        this.size.notTaken = OO
      }
      resize(OO) {
        this.raw && (this.size.nt(this.plans, this.raw.baf2RxAt, OO), this.Bh(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const OO = this.raw.baf2RxAt;
        this.plans.setStarter(OO, !this.plans.showsStarter(OO)), this.Bh(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Bh(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Bh(this.raw)
      }
      send(OO) {
        if (this.raw) {
          for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
          this.sendRequest(sO(this.raw.baf2RxAt, OO, ...EO))
        }
      }
      tap(OO, yO) {
        this.raw && this.oneShots.tap(OO, function(OO, yO) {
          if ("start" === OO) return OO => 0 === (OO.baf2RxFlags & oO);
          if ("odConfirm" === OO) return OO => 0 !== (OO.baf2RxFlags & iO);
          const EO = ug(yO);
          return OO => ug(OO) !== EO
        }(OO, this.raw), yO) && ("start" === OO && (this.startedAt = this.now()), this.Bh(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(oO, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(OO, yO) {
        if (!this.raw) return;
        const EO = OO === oO ? this.sendEchoed(yO ? "scram" : "start") : this.sendEchoed("od", yO ? 1 : 0);
        this.flags.set(OO, yO, EO), yO && OO === oO && this.throttle.assume(0, EO), this.Bh(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(OO) {
        this.throttle.drag(OO), this.raw && this.Bh(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Bh(this.raw)
      }
      subscribe(OO) {
        return this.listeners.subscribe(OO)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(OO) {
        for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
        return this.sendRequest(sO(this.raw.baf2RxAt, OO, ...EO)), new pg(this.now)
      }
      Bh(OO) {
        var yO;
        this.raw = OO;
        const EO = this.flags.shown(OO.baf2RxFlags),
          kO = {
            ...OO,
            baf2RxFlags: EO,
            baf2RxTarget: this.throttle.shown(OO.baf2RxTarget),
            baf2RxState: qg(OO, EO)
          },
          LO = this.size.shown(kO.baf2RxDims),
          zO = this.throttle.pendingFor(),
          nO = [this.throttle.pendingFor(OO.baf2RxTarget), this.flags.pendingFor(OO.baf2RxFlags), this.size.pendingFor(OO.baf2RxDims)].some((OO => null !== OO)),
          dO = this.oneShots.busyIds(),
          BO = kO.baf2RxAt;
        let HO, QO, hO = null,
          VO = [Math.max(0, LO[0] - 2), Math.max(0, LO[1] - 2), Math.max(0, LO[2] - 2)];
        if (kO.baf2RxFormed) {
          const [OO, yO, EO] = kO.baf2RxDims;
          VO = [Math.max(0, OO - 2), Math.max(0, yO - 2), Math.max(0, EO - 2)], HO = Array.from(kO.baf2RxCells, Number), QO = `${VO.join(",")}:${kO.baf2RxCells}`
        } else {
          var tO;
          const OO = null === (tO = this.plans.planAt(BO)) || void 0 === tO ? void 0 : tO.box,
            yO = OO ? iE(OO, "reactor", ...LO) : sE(BO, 1, ...LO, oE("reactor", LO[0])),
            EO = this.readInterior(yO);
          hO = Td(VO, EO), HO = EO, QO = `${VO.join(",")}:${EO.join("")}`
        }(null === (yO = this.looksOf) || void 0 === yO ? void 0 : yO.key) !== QO && (this.looksOf = {
          key: QO,
          looks: Yd(VO, HO)
        }), this.view = {
          status: kO,
          dims: LO,
          plan: hO,
          inner: VO,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(BO),
          odConfirmed: this.odConfirmed || 0 !== (kO.baf2RxFlags & NO),
          guide: this.plans.guideOn(),
          throttlePending: null !== zO,
          pendingFlags: this.flags.pendingMask(),
          busy: dO,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (nO || dO.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Bh(this.raw)
        }), 250))
      }
    }
    class Cg {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Tg;
        this.plans = OO, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Ig, this.redraw = null, this.size = new Xg(yO, EO), this.oneShots = new lg(EO)
      }
      set(OO) {
        !OO.baf2BatOpen && this.view && Ng(this.view.status.baf2BatAt) === Ng(OO.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(OO), this.Bh(OO)
      }
      tap(OO, yO) {
        if (!this.view) return;
        const EO = xg(this.view.status);
        this.oneShots.tap(OO, (OO => xg(OO) !== EO), yO) && this.Bh(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(OO) {
        this.size.notTaken = OO
      }
      resize(OO) {
        this.view && (this.size.nt(this.plans, this.view.status.baf2BatAt, OO), this.Bh(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Bh(this.view.status)
      }
      subscribe(OO) {
        return this.listeners.subscribe(OO)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Bh(OO) {
        const yO = this.size.shown(OO.baf2BatDims),
          EO = this.oneShots.busyIds();
        this.view = {
          status: OO,
          dims: yO,
          capacity: LB(yO, OO.baf2BatDims) ? OO.baf2BatCapacity : Pd(...yO),
          guide: this.plans.guideOn(),
          busy: EO
        }, this.listeners.notify(), EO.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Bh(this.view.status)
        }), 250))
      }
    }
    const Pg = "buildAFactory2Game:";

    function rg() {
      var OO;
      const yO = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!yO) return null;
      const EO = yO.querySelector(".ExitButton");
      return function(OO, yO) {
        const EO = yO ? yO.left - 8 : OO.right;
        return {
          left: OO.left,
          top: OO.top,
          width: Math.max(0, EO - OO.left),
          height: OO.height
        }
      }(yO.getBoundingClientRect(), null !== (OO = null === EO || void 0 === EO ? void 0 : EO.getBoundingClientRect()) && void 0 !== OO ? OO : null)
    }
    const Wg = (0, kO.memo)((function(OO) {
      let {
        store: yO
      } = OO;
      const {
        t: EO
      } = (0, gL.B)(), [LO, zO] = (0, kO.useState)((() => yO.get())), [nO, dO] = (0, kO.useState)((() => performance.now()));
      (0, kO.useEffect)((() => (zO(yO.get()), yO.subscribe((() => {
        zO(yO.get()), dO(performance.now())
      })))), [yO]);
      const {
        alarm: BO,
        boomAt: HO
      } = LO, QO = null !== BO && null !== BO.secs, [hO, VO] = (0, kO.useState)(null);
      (0, kO.useEffect)((() => {
        if (!QO) return;
        VO(rg());
        const OO = setInterval((() => {
          dO(performance.now()), VO(rg())
        }), 250);
        return () => {
          clearInterval(OO)
        }
      }), [QO]);
      const [tO, gO] = (0, kO.useState)(!1);
      return (0, kO.useEffect)((() => {
        if (HO === -1 / 0) return;
        gO(!0);
        const OO = setTimeout((() => {
          gO(!1)
        }), 1300);
        return () => {
          clearTimeout(OO)
        }
      }), [HO]), (0, Hz.jsxs)(Hz.Fragment, {
        children: [null !== BO && (0, Hz.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: EO(BO.hot ? `${Pg}rxAlarmSiren` : `${Pg}rxAlarmDamaged`, {
            amount: String(BO.damage)
          })
        }), null !== BO && null !== BO.secs && (0, Hz.jsx)("div", {
          className: hO ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== hO && void 0 !== hO ? hO : void 0,
          "aria-live": "assertive",
          children: EO(`${Pg}rxAlarmCountdown`, {
            amount: String((wO = BO.secs, bO = nO - BO.receivedAt, Math.max(1, Math.ceil(wO - bO / 1e3))))
          })
        }), tO && (0, Hz.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var wO, bO
    }));
    class Ag {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      LV(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const EO = OO.baf2RxAlarmAt.join(",");
        let kO = this.snapshot.boomAt;
        if (OO.baf2RxAlarmBoom) this.byReactor.delete(EO), kO = yO;
        else if (OO.baf2RxAlarmDamage <= 0) this.byReactor.delete(EO);
        else {
          var LO;
          this.byReactor.set(EO, {
            damage: OO.baf2RxAlarmDamage,
            secs: null !== (LO = OO.baf2RxAlarmSecs) && void 0 !== LO ? LO : null,
            hot: !0 === OO.baf2RxAlarmHot,
            receivedAt: yO
          })
        }
        this.Bh(kO)
      }
      retain(OO) {
        let yO = !1;
        for (const EO of [...this.byReactor.keys()]) OO.has(EO) || (this.byReactor.delete(EO), yO = !0);
        yO && this.Bh(this.snapshot.boomAt)
      }
      has(OO) {
        return this.byReactor.has(OO)
      }
      get() {
        return this.snapshot
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Bh(OO) {
        let yO = null;
        for (const EO of this.byReactor.values())(!yO || EO.damage > yO.damage) && (yO = EO);
        this.snapshot = {
          alarm: yO,
          boomAt: OO
        };
        for (const EO of this.listeners) EO()
      }
    }
    const eg = {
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

    function Sg(OO) {
      return [OO[0], OO[1], OO[2]]
    }

    function Mg(OO) {
      return `${OO[0]},${OO[1]},${OO[2]}`
    }
    class Ow {
      constructor(OO) {
        if (this.plans = OO, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var OO;
            return {
              active: this.glows.flatMap((OO => {
                let {
                  record: yO
                } = OO;
                return yO ? [yO] : []
              })),
              log: [...null !== (OO = this.devLog) && void 0 !== OO ? OO : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var OO;
        return null !== (OO = this.devLog) && void 0 !== OO ? OO : []
      }
      check(OO, yO, EO) {
        const kO = new Set(yO.map((OO => Mg(OO.box.ctrl))));
        for (const nO of function(OO, yO) {
            const EO = [],
              kO = new Map(OO);
            OO.clear();
            for (const LO of yO) {
              const yO = rt(LO.box.ctrl),
                zO = LO.formed ? LO.level : 0;
              OO.set(yO, zO), zO > 0 && 0 === kO.get(yO) && EO.push(LO)
            }
            return EO
          }(this.levels, this.plans.all())) kO.has(Mg(nO.box.ctrl)) && this.show(OO, nO, "on", EO);
        const LO = this.plans.lastFormed();
        if (null === LO || LO.receivedAt <= this.flashedAt) return null;
        this.flashedAt = LO.receivedAt;
        const zO = function(OO, yO) {
          var EO;
          const kO = rt(OO);
          return null !== (EO = yO.find((OO => rt(OO.box.ctrl) === kO))) && void 0 !== EO ? EO : null
        }(LO.ctrl, yO);
        return zO && this.show(OO, zO, "formed", EO), zO
      }
      fade(OO, yO) {
        0 !== this.glows.length && (this.glows = this.glows.filter((EO => {
          let {
            mesh: kO,
            glow: LO,
            startMs: zO,
            record: nO
          } = EO;
          const dO = (yO - zO) / eg[LO].ms;
          return dO >= 1 ? (OO.disposeGameMesh(kO), nO && (nO.endMs = yO), !1) : (OO.setGameMesh(kO, {
            visibility: "formed" === LO ? 1 - dO : Math.sin(Math.PI * dO)
          }), !0)
        })))
      }
      dispose(OO) {
        for (const {
            mesh: EO
          }
          of this.glows) OO.disposeGameMesh(EO);
        this.glows = [], this.levels.clear();
        const yO = "undefined" !== typeof window ? window : null;
        (null === yO || void 0 === yO ? void 0 : yO.baf2Glows) === this.devAccessor && delete yO.baf2Glows
      }
      show(OO, yO, EO, kO) {
        const {
          lo: LO,
          hi: zO
        } = wB(yO.box);
        let nO = null;
        this.devLog && (nO = {
          glow: EO,
          ctrl: Sg(yO.box.ctrl),
          lo: Sg(LO),
          hi: Sg(zO),
          startMs: kO,
          endMs: null
        }, this.devLog.push(nO), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(OO, EO, (0, St.x)(LO, zO, eg[EO].thick)),
          glow: EO,
          startMs: kO,
          record: nO
        })
      }
      build(OO, yO, EO) {
        const kO = (0, St.r)(OO, EO, {
          rgb: eg[yO].colour,
          alpha: 1
        });
        return OO.setGameMesh(kO, {
          visibility: 0
        }), kO
      }
    }
    const yw = 1 / .6,
      Ew = {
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
        blendMode: bd.f.Standard,
        soft: !0
      },
      kw = {
        ...Ew,
        size: [.25, .4],
        count: 2
      };

    function Lw(OO) {
      return {
        colours: [OO, OO],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: bd.f.Add,
        soft: !1
      }
    }
    const zw = Lw([150, 225, 255]),
      nw = Lw([185, 145, 255]),
      dw = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Bw(OO) {
      const yO = fy[OO];
      return null === yO.fuelSlot || ry(yO) ? dw.includes(OO) ? nw : zw : Ew
    }
    const Hw = {
        kind: "smokePuff"
      },
      Qw = [.2, .025, .2];

    function hw(OO, yO) {
      const [
        [EO, kO, LO],
        [zO, nO, dO]
      ] = OO.colours;
      return {
        texture: OO.soft ? Hw : "square_particle",
        capacity: yO,
        minLifeTime: OO.life[0] / yw,
        maxLifeTime: OO.life[1] / yw,
        minEmitPower: OO.power[0] * yw,
        maxEmitPower: OO.power[1] * yw,
        minSize: OO.size[0],
        maxSize: OO.size[1],
        emitRate: 0,
        gravity: [0, OO.lift * yw * yw, 0],
        dir1: [-OO.spread, 1, -OO.spread],
        dir2: [OO.spread, 1, OO.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [EO, kO, LO, OO.alpha],
          maxColor: [zO, nO, dO, OO.alpha]
        }, {
          timeFraction: 1,
          minColor: [EO, kO, LO, 0],
          maxColor: [zO, nO, dO, 0]
        }],
        blendMode: OO.blendMode
      }
    }
    class Vw {
      constructor(OO) {
        this.fixed = OO, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(OO, yO, EO) {
        var kO;
        if (EO === this.lastFrame) return !1;
        this.lastFrame = EO;
        const LO = this.at;
        LO[0] = yO[0] + .5, LO[1] = yO[1] + 1.025, LO[2] = yO[2] + .5;
        const zO = null !== (kO = this.fixed) && void 0 !== kO ? kO : dO() ? kw : Ew;
        let nO = this.particles.get(zO);
        return nO || (nO = OO.createParticles(function(OO) {
          return hw(OO, Math.ceil(12 * OO.count * OO.life[1]) + OO.count)
        }(zO), {
          pos: LO,
          half: Qw
        }), this.particles.set(zO, nO)), nO.moveTo(LO), nO.emit(zO.count), !0
      }
      dispose() {
        for (const OO of this.particles.values()) OO.stop();
        this.particles.clear()
      }
    }
    class tw {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(OO) {
        this.indexed = !0;
        for (const yO of Dy) {
          const EO = Bw(yO);
          for (let kO = 1; kO <= 4; kO++) {
            const LO = OO.blockNameToBlockId(`${yO}|meta|rot${kO}|Running`, !0);
            if (null === LO) continue;
            let zO = this.pufferIndexByStyle.get(EO);
            void 0 === zO && (zO = this.pufferList.push(new Vw(EO === Ew ? null : EO)) - 1, this.pufferIndexByStyle.set(EO, zO)), this.pufferIndexById[LO] = zO + 1
          }
        }
      }
      onAfterRender(OO, yO) {
        this.indexed || this.index(OO);
        const EO = performance.now(),
          kO = 0 === this.lastMs ? 0 : Math.min(EO - this.lastMs, 250) / 1e3;
        this.lastMs = EO, this.frame++, OO.particlesEnabled() ? (this.scan(OO, yO), this.puff(OO, kO)) : this.sources = []
      }
      dispose() {
        for (const OO of this.pufferList) OO.dispose();
        this.sources = [], this.found = []
      }
      scan(OO, yO) {
        0 === this.scanRow && (this.origin = [Math.floor(yO[0]) - 12, Math.floor(yO[1]) - 6, Math.floor(yO[2]) - 12]);
        const EO = Math.min(this.scanRow + 16, 325),
          [kO, LO, zO] = this.origin,
          nO = this.hits;
        nO.length = 0;
        for (let dO = this.scanRow; dO < EO; dO++) {
          const yO = kO + dO % 25,
            EO = LO + Math.floor(dO / 25);
          OO.scanBlocks(yO, EO, zO, yO + 1, EO + 1, zO + 25, this.pufferIndexById, nO)
        }
        for (let dO = 0; dO < nO.length; dO += 4) {
          const OO = nO[dO + 3];
          this.found.push({
            pos: [nO[dO], nO[dO + 1], nO[dO + 2]],
            bn: OO,
            puffer: this.pufferList[this.pufferIndexById[OO] - 1]
          })
        }
        this.scanRow = EO, 325 === EO && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(OO, yO) {
        const EO = this.sources.length;
        if (0 !== EO) {
          this.budget = Math.min(this.budget + Math.min(EO / 1.2, 12) * yO, 2);
          for (let yO = 0; yO < EO && this.budget >= 1; yO++) {
            const yO = this.sources[this.cursor % EO];
            this.cursor = (this.cursor + 1) % EO, OO.getBlockId(yO.pos[0], yO.pos[1], yO.pos[2]) === yO.bn && (yO.puffer.puff(OO, yO.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const gw = {
        ...Lw([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      ww = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function bw(OO) {
      return 0 === OO.spots.length ? 0 : Math.min(1 * OO.level, 4)
    }

    function Dw(OO) {
      return 0 === OO.glass.length ? 0 : Math.min(.75 * OO.level, 3)
    }

    function Uw(OO) {
      return `${OO.ctrl.join(",")}:${OO.rot}:${OO.cu},${OO.cv}:${OO.w},${OO.h},${OO.d}`
    }

    function Rw(OO, yO) {
      const EO = yO.w - 2,
        kO = yO.h - 2,
        LO = yO.d - 2,
        zO = [];
      for (let nO = 0; nO < EO * kO * LO; nO++) {
        const dO = nO % EO,
          BO = Math.floor(nO / EO) % LO,
          HO = Math.floor(nO / (EO * LO));
        if (dO > 0 && dO < EO - 1 && BO > 0 && BO < LO - 1 && HO > 0 && HO < kO - 1) continue;
        const QO = IE(yO, CE(yO, nO)),
          hO = wg(OO, QO);
        if (null !== hO && "Fuel Rod" === KE(hO))
          for (const yO of ww) {
            const EO = [QO[0] + yO[0], QO[1] + yO[1], QO[2] + yO[2]];
            Fw(OO, EO) && zO.push(fw(EO, yO))
          }
      }
      return zO
    }

    function Kw(OO, yO) {
      const {
        lo: EO,
        hi: kO
      } = wB(yO), LO = [];
      for (let zO = EO[0]; zO < kO[0]; zO++)
        for (let yO = EO[1]; yO < kO[1]; yO++) {
          const nO = zO === EO[0] || zO === kO[0] - 1 || yO === EO[1] || yO === kO[1] - 1 ? 1 : Math.max(1, kO[2] - 1 - EO[2]);
          for (let dO = EO[2]; dO < kO[2]; dO += nO) {
            const nO = [zO, yO, dO];
            if (!Fw(OO, nO)) continue;
            const BO = zO === EO[0] ? ww[1] : zO === kO[0] - 1 ? ww[0] : dO === EO[2] ? ww[5] : dO === kO[2] - 1 ? ww[4] : yO === EO[1] ? ww[3] : ww[2];
            LO.push(fw(nO, BO))
          }
        }
      return LO
    }

    function Fw(OO, yO) {
      const EO = wg(OO, yO);
      return null !== EO && "Reactor Glass" === KE(EO)
    }

    function fw(OO, yO) {
      return [
        [OO[0] + .5 + .55 * yO[0], OO[1] + .5 + .55 * yO[1], OO[2] + .5 + .55 * yO[2]],
        [0 === yO[0] ? .4 : .02, 0 === yO[1] ? .4 : .02, 0 === yO[2] ? .4 : .02]
      ]
    }
    class Gw {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(OO, yO, EO, kO) {
        const LO = [],
          zO = new Set;
        for (const HO of yO) {
          var nO, dO, BO;
          const {
            box: yO
          } = HO;
          if ("reactor" !== HO.kind || HO.level <= 0 || (yO.ctrl[0] - EO[0]) ** 2 + (yO.ctrl[1] - EO[1]) ** 2 + (yO.ctrl[2] - EO[2]) ** 2 > 576) continue;
          const QO = Uw(yO);
          zO.add(QO);
          let hO = this.spots.get(QO);
          if ((!hO || kO - hO.at > 3e3) && (hO = {
              at: kO,
              spots: Rw(OO, yO),
              glass: Kw(OO, yO)
            }, this.spots.set(QO, hO)), 0 === hO.spots.length && 0 === hO.glass.length) continue;
          const VO = this.sparking.find((OO => OO.key === QO));
          LO.push({
            key: QO,
            level: HO.level,
            spots: hO.spots,
            glass: hO.glass,
            budget: null !== (nO = null === VO || void 0 === VO ? void 0 : VO.budget) && void 0 !== nO ? nO : 0,
            cursor: null !== (dO = null === VO || void 0 === VO ? void 0 : VO.cursor) && void 0 !== dO ? dO : 0,
            glassBudget: null !== (BO = null === VO || void 0 === VO ? void 0 : VO.glassBudget) && void 0 !== BO ? BO : 0
          })
        }
        for (const HO of this.spots.keys()) zO.has(HO) || this.spots.delete(HO);
        this.sparking = LO
      }
      emit(OO, yO, EO) {
        var kO;
        if (0 === this.sparking.length || !OO.particlesEnabled() || EO === this.lastFrame) return;
        this.lastFrame = EO;
        let LO = 0,
          zO = 0;
        for (const gO of this.sparking) LO += bw(gO), zO += Dw(gO);
        const nO = LO > 8 ? 8 / LO : 1,
          dO = zO > 6 ? 6 / zO : 1;
        let BO, HO = null,
          QO = null;
        for (const gO of this.sparking) gO.budget = Math.min(gO.budget + bw(gO) * nO * yO, 2), gO.budget >= 1 && (!HO || gO.budget > HO.budget) && (HO = gO), gO.glassBudget = Math.min(gO.glassBudget + Dw(gO) * dO * yO, 2), gO.glassBudget >= 1 && (!QO || gO.glassBudget > QO.glassBudget) && (QO = gO);
        if (HO) HO.budget--, BO = HO.spots[HO.cursor++ % HO.spots.length];
        else {
          if (!QO) return;
          QO.glassBudget--, BO = QO.glass[Math.floor(Math.random() * QO.glass.length)]
        }
        const [hO, VO] = BO, tO = null !== (kO = this.emitter) && void 0 !== kO ? kO : this.create(OO, hO, VO);
        tO.moveTo(hO, VO), tO.emit(gw.count)
      }
      dispose() {
        var OO;
        null === (OO = this.emitter) || void 0 === OO || OO.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(OO, yO, EO) {
        const kO = Math.ceil(14 * gw.count * gw.life[1]) + gw.count;
        return this.emitter = OO.createParticles(hw(gw, kO), {
          pos: yO,
          half: EO
        }), this.emitter
      }
    }
    const Zw = [2, 3.2],
      vw = 1 / 3,
      Jw = 1 / .6,
      pw = {
        texture: Hw,
        capacity: Math.ceil(18 * Zw[1]) + 4,
        minLifeTime: Zw[0] / Jw,
        maxLifeTime: Zw[1] / Jw,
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
        blendMode: bd.f.Standard
      };
    class mw {
      constructor(OO) {
        this.plans = OO, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Gw, this.frame = 0, this.outline = new Ow(OO)
      }
      onAfterRender(OO, yO, EO) {
        const kO = performance.now(),
          LO = 0 === this.lastMs ? 0 : Math.min(kO - this.lastMs, 250) / 1e3;
        if (this.lastMs = kO, this.outline.fade(OO, kO), this.puff(OO, LO, EO), this.sparks.emit(OO, LO, this.frame++), kO - this.lastCheckMs < 150) return;
        this.lastCheckMs = kO;
        const zO = this.plans.all().filter((OO => OO.formed && jw(OO.box.ctrl, EO) <= 4096));
        this.plumes = zO.filter((OO => "reactor" === OO.kind && OO.level > 0)).map((OO => ({
          box: OO.box,
          level: OO.level
        }))), this.updateHums(OO, yO, zO, EO), this.sparks.update(OO, zO, EO, kO), this.chimeFormed(OO, yO, zO, kO)
      }
      dispose(OO) {
        var yO;
        this.outline.dispose(OO), null === (yO = this.steam) || void 0 === yO || yO.dispose(), this.steam = null, this.sparks.dispose();
        for (const EO of this.hums.values()) EO.stop();
        this.hums.clear()
      }
      chimeFormed(OO, yO, EO, kO) {
        const LO = this.outline.check(OO, EO, kO);
        LO && OO.playSound(yO, "exp_levelup", .6, 1, {
          qO: [LO.box.ctrl[0] + .5, LO.box.ctrl[1], LO.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(OO, yO, EO) {
        const kO = this.plumes;
        if (0 === kO.length || !OO.particlesEnabled()) return void(this.plumeBudget = 0);
        const LO = kO.reduce(((OO, yO) => OO + 3 * yO.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + LO * yO, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let zO = this.plumeCursor % (LO / 3);
        this.plumeCursor++;
        let nO = kO[0];
        for (const hO of kO) {
          if (zO < hO.level) {
            nO = hO;
            break
          }
          zO -= hO.level
        }
        const {
          lo: dO,
          hi: BO
        } = wB(nO.box);
        if (function(OO, yO, EO) {
            const kO = Math.max(OO[0] - EO[0], 0, EO[0] - yO[0]),
              LO = Math.max(OO[2] - EO[2], 0, EO[2] - yO[2]);
            return Math.hypot(kO, EO[1] - yO[1], LO)
          }(dO, BO, EO) < 6 && Math.random() > vw) return;
        const HO = [(dO[0] + BO[0]) / 2, BO[1] + .05, (dO[2] + BO[2]) / 2],
          QO = [(BO[0] - dO[0]) / 2 - .5, .05, (BO[2] - dO[2]) / 2 - .5];
        this.steam ??= OO.createParticles(pw, {
          pos: HO,
          half: QO
        }), this.steam.moveTo(HO, QO), this.steam.emit(1)
      }
      updateHums(OO, yO, EO, kO) {
        const LO = new Map;
        for (const nO of EO) "reactor" === nO.kind && nO.level > 0 && jw(nO.box.ctrl, kO) <= 576 && LO.set(`${zO=nO.box.ctrl,`${zO[0]},${zO[1]},${zO[2]}`}:${nO.level}`, nO);
        var zO;
        for (const [nO, dO] of this.hums) LO.has(nO) || (dO.stop(), this.hums.delete(nO));
        for (const [nO, dO] of LO) {
          if (this.hums.has(nO)) continue;
          const {
            lo: EO,
            hi: kO
          } = wB(dO.box), LO = [(EO[0] + kO[0]) / 2, EO[1], (EO[2] + kO[2]) / 2], zO = OO.playSound(yO, "rocketEngineLoop", .08 + .06 * dO.level, .55, {
            qO: LO,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          zO && this.hums.set(nO, zO)
        }
      }
    }

    function jw(OO, yO) {
      return (OO[0] - yO[0]) ** 2 + (OO[1] - yO[1]) ** 2 + (OO[2] - yO[2]) ** 2
    }
    class sw {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      LV(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const kO = [OO.baf2BombAt[0], OO.baf2BombAt[1], OO.baf2BombAt[2]],
          LO = OO.baf2BombR;
        if (OO.baf2BombBoom) {
          const OO = Math.hypot(yO[0] - kO[0], yO[1] - kO[1], yO[2] - kO[2]);
          this.Bh({
            fuse: null,
            blast: {
              at: kO,
              r: LO,
              receivedAt: EO,
              distance: OO,
              flash: OO <= 3 * LO
            }
          })
        } else this.Bh({
          ...this.snapshot,
          fuse: OO.baf2BombMs > 0 ? {
            at: kO,
            r: LO,
            endsAt: EO + OO.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Bh(OO) {
        this.snapshot = OO;
        for (const yO of this.listeners) yO()
      }
    }
    const ow = (0, kO.memo)((function(OO) {
      var yO;
      let {
        store: EO
      } = OO;
      const {
        t: LO
      } = (0, gL.B)(), [zO, nO] = (0, kO.useState)((() => EO.get())), [dO, BO] = (0, kO.useState)((() => performance.now()));
      (0, kO.useEffect)((() => (nO(EO.get()), EO.subscribe((() => {
        nO(EO.get()), BO(performance.now())
      })))), [EO]);
      const {
        fuse: HO,
        blast: QO
      } = zO;
      (0, kO.useEffect)((() => {
        if (!HO) return;
        const OO = setInterval((() => {
          BO(performance.now())
        }), 250);
        return () => {
          clearInterval(OO)
        }
      }), [HO]);
      const [hO, VO] = (0, kO.useState)(!1);
      (0, kO.useEffect)((() => {
        if (null === QO || void 0 === QO || !QO.flash) return;
        VO(!0);
        const OO = setTimeout((() => {
          VO(!1)
        }), 2500);
        return () => {
          clearTimeout(OO)
        }
      }), [QO]);
      const tO = HO ? function(OO, yO) {
        return OO.endsAt <= yO ? 0 : Math.ceil((OO.endsAt - yO) / 1e3)
      }(HO, dO) : 0;
      return (0, Hz.jsxs)(Hz.Fragment, {
        children: [tO > 0 && (0, Hz.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: LO("buildAFactory2Game:bombCountdown", {
            amount: String(tO),
            radius: String(null !== (yO = null === HO || void 0 === HO ? void 0 : HO.r) && void 0 !== yO ? yO : 0)
          })
        }), hO && (0, Hz.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function iw(OO) {
      const yO = Math.min(4, Math.max(1, OO / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * OO / 4)),
        capSpread: Math.min(5 * OO / 8, 24 * yO),
        capThick: 6 * yO,
        stemHalfWidth: 3 * yO,
        puffScale: yO
      }
    }
    class lw {
      constructor() {
        this.held = !1
      }
      hold(OO) {
        OO.getCameraFar() < 1e3 && (OO.setCameraFar(1e3), this.held = !0)
      }
      release(OO) {
        this.held && (this.held = !1, OO.setCameraFar(null))
      }
    }
    const Tw = 1 / .6,
      uw = [.2, .1, .2],
      qw = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      xw = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: bd.f.Standard,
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
      Nw = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: bd.f.Standard,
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
      Iw = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: bd.f.Standard,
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
      Yw = {
        texture: Hw,
        capacity: Math.ceil(120) + 4,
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
        blendMode: bd.f.Add
      };
    class Xw {
      constructor(OO) {
        this.store = OO, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new lw, this.timers = []
      }
      onAfterRender(OO, yO) {
        const EO = performance.now(),
          kO = 0 === this.lastMs ? 0 : Math.min(EO - this.lastMs, 250) / 1e3;
        this.lastMs = EO;
        const {
          fuse: LO,
          blast: zO
        } = this.store.get();
        null !== zO && zO !== this.shownBlast && (this.shownBlast = zO, this.startBlast(OO, yO, zO, EO));
        const nO = OO.particlesEnabled();
        null !== LO && LO.endsAt > EO && nO ? this.emitBeacon(OO, LO, kO, EO) : this.beaconBudget = 0, null !== this.cloud && (EO - this.cloud.startMs > 33e3 ? this.disposeCloud(OO) : (this.far.hold(OO), nO && this.emitCloud(OO, kO, EO)))
      }
      dispose(OO) {
        var yO;
        null === (yO = this.beacon) || void 0 === yO || yO.dispose(), this.beacon = null, this.disposeCloud(OO);
        for (const EO of this.timers) clearTimeout(EO);
        this.timers.length = 0
      }
      emitBeacon(OO, yO, EO, kO) {
        const LO = yO.endsAt - kO < 5e3 ? 350 : 1e3,
          zO = .5 + .5 * Math.sin(2 * Math.PI * kO / LO);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * zO * EO, 4), this.beaconBudget < 1) return;
        const nO = Math.floor(this.beaconBudget);
        this.beaconBudget -= nO;
        const [dO, BO, HO] = yO.at, QO = [dO + .5, BO + 1.1, HO + .5];
        this.beacon ??= OO.createParticles(Yw, {
          pos: QO,
          half: uw
        }), this.beacon.moveTo(QO), this.beacon.emit(nO)
      }
      startBlast(OO, yO, EO, kO) {
        var LO;
        null === (LO = this.beacon) || void 0 === LO || LO.dispose(), this.beacon = null, this.disposeCloud(OO);
        const zO = (0, gd.isMobile)() ? .5 : 1;
        this.streams = [xw, Nw, Iw].map((OO => {
          const yO = Math.round(OO.count * zO);
          return {
            spec: OO,
            particles: null,
            rate: yO / ((OO.toMs - OO.fromMs) / 1e3),
            budget: 0,
            left: yO
          }
        })), this.cloud = {
          blast: EO,
          startMs: kO
        };
        const nO = Math.max(.25, 1 - EO.distance / (6 * EO.r)),
          dO = EO.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [EO, kO, LO] of qw) Cw(OO, yO, EO, nO * kO, LO)
        }), dO))
      }
      emitCloud(OO, yO, EO) {
        const {
          blast: kO,
          startMs: LO
        } = this.cloud, zO = EO - LO, [nO, dO, BO] = kO.at, HO = iw(kO.r);
        for (const QO of this.streams) {
          const {
            spec: EO
          } = QO;
          if (QO.left <= 0 || zO < EO.fromMs) continue;
          QO.budget += QO.rate * yO;
          const LO = Math.min(Math.floor(QO.budget), QO.left);
          if (LO < 1) continue;
          QO.budget -= LO, QO.left -= LO;
          const hO = QO.particles ??= this.createStream(OO, EO, kO);
          if (EO === xw) {
            const OO = HO.stemHalfWidth;
            hO.moveTo([nO, dO + 1, BO], [OO, 1, OO])
          } else if (EO === Nw) {
            const OO = HO.capSpread * Math.min(1, (zO - EO.fromMs) / 3e3),
              yO = Math.sqrt(Math.random()),
              kO = 2 * Math.random() * Math.PI,
              LO = Math.cos(kO) * yO,
              QO = Math.sin(kO) * yO,
              VO = nO + LO * OO,
              tO = BO + QO * OO,
              gO = HO.capThick,
              wO = dO + HO.capHeight + gO * (1 - yO * yO) * 2;
            hO.setDirections([.7 * LO, .05, .7 * QO], [LO, .2, QO]), hO.moveTo([VO, wO, tO], [gO, gO, gO])
          } else {
            this.ringAngle += 2.39996;
            const OO = Math.cos(this.ringAngle),
              yO = Math.sin(this.ringAngle);
            hO.setDirections([OO, .05, yO], [OO, .1, yO]), hO.moveTo([nO + 2 * OO, dO + .5, BO + 2 * yO], [0, .5, 0])
          }
          hO.emit(LO)
        }
      }
      createStream(OO, yO, EO) {
        const {
          r: kO
        } = EO, LO = Math.max(yO.life[0], kO / 25), zO = yO === Iw ? [.9 * LO, LO] : yO.life, nO = iw(kO), dO = yO === Iw ? 1 : nO.puffScale, BO = {
          texture: Hw,
          capacity: yO.count + 4,
          minLifeTime: zO[0] / Tw,
          maxLifeTime: zO[1] / Tw,
          minSize: yO.size[0] * dO,
          maxSize: yO.size[1] * dO,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, yO.gravity * Tw * Tw, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: yO.from[0],
            maxColor: yO.from[1]
          }, {
            timeFraction: .6,
            minColor: aw(yO.from[0], yO.to[0]),
            maxColor: aw(yO.from[1], yO.to[1])
          }, {
            timeFraction: 1,
            minColor: yO.to[0],
            maxColor: yO.to[1]
          }],
          blendMode: yO.blend
        };
        if (yO === xw) {
          const OO = nO.capHeight / ((zO[0] + zO[1]) / 2);
          BO.minEmitPower = .9 * OO * Tw, BO.maxEmitPower = 1.05 * OO * Tw, BO.dir1 = [-.1, 1, -.1], BO.dir2 = [.1, 1, .1]
        } else yO === Nw ? (BO.minEmitPower = 1.2, BO.maxEmitPower = 2, BO.dir1 = [-1, .05, -1], BO.dir2 = [1, .2, 1]) : (BO.minEmitPower = 39.583333333333336, BO.maxEmitPower = 41.66666666666667, BO.dir1 = [1, 0, 0], BO.dir2 = [1, 0, 0]);
        return OO.createParticles(BO, {
          pos: EO.at
        })
      }
      disposeCloud(OO) {
        for (const EO of this.streams) {
          var yO;
          null === (yO = EO.particles) || void 0 === yO || yO.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(OO)
      }
    }

    function aw(OO, yO) {
      return [(OO[0] + yO[0]) / 2, (OO[1] + yO[1]) / 2, (OO[2] + yO[2]) / 2, .75 * OO[3]]
    }

    function Cw(OO, yO, EO, kO, LO) {
      try {
        OO.playSound(yO, EO, kO, LO)
      } catch (zO) {
        console.error(zO)
      }
    }
    const Pw = {
        capacity: 720,
        perS: 100
      },
      rw = {
        capacity: 320,
        perS: 44
      };
    class Ww {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(OO, yO) {
        this.zone = {
          centre: [...OO.centre],
          r: OO.r,
          band: OO.band ? [OO.band[0], OO.band[1]] : void 0
        }, this.endsAt = yO
      }
      stop() {
        this.zone = null
      }
      LV(OO, yO) {
        const {
          baf2FalloutMs: EO,
          baf2FalloutAt: kO,
          baf2FalloutR: LO,
          baf2FalloutY: zO
        } = OO;
        EO > 0 && kO && void 0 !== LO ? this.start({
          centre: kO,
          r: LO,
          band: zO
        }, yO + EO) : this.stop()
      }
      perS(OO, yO, EO) {
        const kO = this.zone;
        if (!kO) return 0;
        const LO = this.endsAt - OO;
        return LO <= 0 ? (this.zone = null, 0) : kO.band && (yO[1] < kO.band[0] || yO[1] > kO.band[1]) || Math.hypot(yO[0] - kO.centre[0], yO[2] - kO.centre[2]) > kO.r ? 0 : EO.perS * Math.min(1, LO / 5e3)
      }
    }
    const Aw = [5, 7],
      ew = [24, 8, 24],
      Sw = .5,
      Mw = 1 / .6,
      Ob = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class yb {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, gd.isMobile)();
        this.state = new Ww, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(OO) {
          return OO ? rw : Pw
        }(OO)
      }
      startFallout(OO, yO) {
        this.state.start(OO, yO)
      }
      stopFallout() {
        this.state.stop()
      }
      LV(OO) {
        this.state.LV(OO, performance.now())
      }
      onAfterRender(OO, yO) {
        var EO;
        const kO = performance.now(),
          LO = 0 === this.lastMs ? 0 : Math.min(kO - this.lastMs, 250) / 1e3;
        this.lastMs = kO;
        const zO = this.state.perS(kO, yO, this.tier);
        if (zO <= 0 || !OO.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + zO * LO, zO / 4);
        const nO = Math.floor(this.budget);
        if (nO < 1) return;
        this.budget -= nO;
        const dO = this.at;
        dO[0] = yO[0], dO[1] = yO[1] + 12, dO[2] = yO[2];
        const BO = null !== (EO = this.systems) && void 0 !== EO ? EO : this.create(OO, dO),
          HO = this.amounts;
        HO[0] = 0, HO[1] = 0;
        for (let QO = 0; QO < nO; QO++) HO[Math.random() < .3 ? 1 : 0]++;
        for (let QO = 0; QO < BO.length; QO++) HO[QO] > 0 && (BO[QO].moveTo(dO, ew), BO[QO].emit(HO[QO]))
      }
      dispose() {
        for (const yO of null !== (OO = this.systems) && void 0 !== OO ? OO : []) {
          var OO;
          yO.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(OO, yO) {
        return this.systems = Ob.map((EO => {
          let {
            rgba: [kO, LO, zO, nO],
            share: dO
          } = EO;
          const BO = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * dO),
            minLifeTime: Aw[0] / Mw,
            maxLifeTime: Aw[1] / Mw,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Sw, -1, Sw],
            colorGradients: [{
              timeFraction: 0,
              minColor: [kO, LO, zO, 0]
            }, {
              timeFraction: .15,
              minColor: [kO, LO, zO, nO]
            }, {
              timeFraction: .8,
              minColor: [kO, LO, zO, nO]
            }, {
              timeFraction: 1,
              minColor: [kO, LO, zO, 0]
            }],
            blendMode: bd.f.Standard
          };
          return OO.createParticles(BO, {
            pos: yO,
            half: ew
          })
        })), this.systems
      }
    }
    const Eb = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function kb(OO) {
      const yO = /\|rot(\d)/.exec(OO);
      return Eb[yO ? Number(yO[1]) : 1]
    }
    var Lb = EO(690),
      zb = EO(44369);
    const nb = new Set(Lb.p);

    function db(OO) {
      if (-2 !== OO.count) return null;
      const yO = eO(OO.item);
      return null !== yO && nb.has(yO) ? yO : null
    }

    function Bb(OO) {
      const {
        width: yO,
        height: EO
      } = (0, zb.b)(OO).hitBoxDimensions;
      return .55 / Math.max(yO, EO)
    }

    function Hb(OO, yO, EO) {
      if (!EO) return !1;
      const kO = OO[0] + .5 - yO[0],
        LO = OO[1] + .5 - yO[1],
        zO = OO[2] + .5 - yO[2];
      return kO * kO + LO * LO + zO * zO <= 576
    }

    function Qb(OO, yO) {
      return Math.atan2(OO[0], OO[2]) + Math.PI + yO
    }

    function hb(OO, yO) {
      const EO = 2 * Math.PI;
      return (OO + EO * yO / 1e4) % EO
    }
    class Vb {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = OO, this.now = yO, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = OO.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(OO, yO) {
        if (0 === this.farms.size) return;
        const EO = this.now(),
          kO = Number.isNaN(this.frameMs) ? 0 : Math.min(EO - this.frameMs, 100);
        this.frameMs = EO, EO - this.checkedMs >= 1e3 && (this.checkedMs = EO, this.check(OO, yO));
        for (const LO of this.farms.values()) LO.shown && LO.running && null !== LO.model && kO > 0 && (LO.spin = hb(LO.spin, kO), LO.model.setPose(LO.feet, Qb(LO.front, LO.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const OO of this.farms.values()) this.drop(OO);
        this.farms.clear()
      }
      sync() {
        const OO = new Set;
        for (const yO of this.labels.list()) {
          const EO = db(yO);
          if (null === EO) continue;
          OO.add(yO.key);
          const kO = this.farms.get(yO.key);
          if ((null === kO || void 0 === kO ? void 0 : kO.mob) === EO) continue;
          kO && this.drop(kO);
          const [LO, zO, nO] = yO.pos;
          this.farms.set(yO.key, {
            pos: yO.pos,
            feet: [LO + .5, zO + 1, nO + .5],
            mob: EO,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [yO, EO] of this.farms) OO.has(yO) || (this.drop(EO), this.farms.delete(yO));
        this.checkedMs = -1 / 0
      }
      check(OO, yO) {
        for (const EO of this.farms.values()) {
          const [kO, LO, zO] = EO.pos, nO = wg(OO, EO.pos);
          null !== nO && KE(nO) === XO && Hb(EO.pos, yO, "Air" === wg(OO, [kO, LO + 1, zO])) ? (EO.running = nO.endsWith("|Running"), EO.front = kb(nO), null === EO.model && (EO.model = OO.createMobModel(EO.mob, Bb(EO.mob)), null === EO.model) || (EO.model.setPose(EO.feet, Qb(EO.front, EO.spin)), EO.shown || (EO.model.setVisible(!0), EO.shown = !0))) : (EO.shown && null !== EO.model && EO.model.setVisible(!1), EO.shown = !1)
        }
      }
      drop(OO) {
        var yO;
        null === (yO = OO.model) || void 0 === yO || yO.dispose(), OO.model = null, OO.shown = !1
      }
    }
    class tb {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(OO) {
        var yO;
        this.island = OO.baf2ColIsland, this.islandSite = (yO = OO.baf2ColSite) && 8 === yO.length ? {
          spawnXZ: [yO[0], yO[1]],
          coreXZ: [yO[2], yO[3]],
          minXZ: [yO[4], yO[5]],
          maxXZ: [yO[6], yO[7]]
        } : null, this.views = OO.baf2ColList.map((OO => ({
          entry: Qy(OO)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(OO) {
        this.status = OO, this.emit()
      }
      onOpen(OO) {
        this.openHeld = OO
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
        return this.views.map((OO => OO.entry))
      }
      entryAtRoot(OO) {
        var yO;
        return null === (yO = this.views.find((yO => {
          let {
            entry: EO
          } = yO;
          return EO.focus[0] === OO[0] && EO.focus[1] === OO[1] + 1 && EO.focus[2] === OO[2]
        }))) || void 0 === yO ? void 0 : yO.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(OO, yO) {
        return KB(this.entries(), OO, yO)
      }
      lookSource() {
        return {
          handles: OO => Ek(OO) >= 0 || kk(OO),
          line: (OO, yO) => this.lookLine(OO, yO),
          version: () => this.beamsVersion
        }
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const OO of this.listeners) OO()
      }
    }
    const gb = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((OO => OO / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((OO => [OO, OO + 1, OO + 2, OO, OO + 2, OO + 3]))
    };

    function wb(OO, yO, EO, kO, LO, zO, nO) {
      let dO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const BO = Math.cos(dO),
        HO = Math.sin(dO),
        QO = OO.positions.length / 3,
        {
          positions: hO,
          indices: VO
        } = gb;
      for (let tO = 0; tO < hO.length; tO += 3) {
        const dO = hO[tO] * LO,
          QO = hO[tO + 2] * nO;
        OO.positions.push(yO + dO * BO + QO * HO, EO + hO[tO + 1] * zO, kO - dO * HO + QO * BO)
      }
      for (const tO of VO) OO.indices.push(QO + tO)
    }

    function bb(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return yO < 1 ? {
        rgb: OO,
        alpha: yO
      } : {
        rgb: OO,
        alpha: 1,
        opaque: !0
      }
    }
    class Db {
      constructor(OO, yO) {
        this.style = OO, this.perSource = yO, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(OO) {
        this.sources = OO, 0 === OO.length && (this.budget = 0)
      }
      xh(OO, yO, EO) {
        const kO = this.sources.length;
        if (0 !== kO) {
          var LO, zO;
          this.budget = Math.min(this.budget + (LO = kO, zO = this.perSource, Math.min(LO * zO, lB) * yO), 2);
          for (let yO = 0; yO < kO && this.budget >= 1; yO++) {
            const yO = this.sources[this.cursor % kO];
            this.cursor = (this.cursor + 1) % kO;
            if (!(Math.max(Math.abs(yO.x - EO[0]), Math.abs(yO.y - EO[1]), Math.abs(yO.z - EO[2])) > 32)) return this.puff(OO, yO), void this.budget--
          }
        }
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.dispose(), this.particles = null, this.sources = []
      }
      puff(OO, yO) {
        let {
          x: EO,
          y: kO,
          z: LO,
          h: zO,
          faces: nO
        } = yO;
        const dO = function(OO, yO, EO, kO, LO) {
            const [zO, nO, dO] = LO[Math.floor(Math.random() * LO.length)], BO = .04, HO = (OO, yO, EO) => OO > 0 ? yO + EO + BO : OO < 0 ? yO - BO : yO + .1, QO = (OO, yO, EO) => OO > 0 ? yO + EO + BO : OO < 0 ? yO - BO : yO + EO - .1, hO = [HO(zO, OO, 1), HO(nO, yO, kO), HO(dO, EO, 1)], VO = [QO(zO, OO, 1), QO(nO, yO, kO), QO(dO, EO, 1)];
            return {
              pos: [(hO[0] + VO[0]) / 2, (hO[1] + VO[1]) / 2, (hO[2] + VO[2]) / 2],
              half: [(VO[0] - hO[0]) / 2, (VO[1] - hO[1]) / 2, (VO[2] - hO[2]) / 2],
              out: [zO, nO, dO]
            }
          }(EO, kO, LO, zO, nO),
          {
            style: BO
          } = this,
          HO = this.particles ??= OO.createParticles(hw(BO, Math.ceil(BO.count * lB * BO.life[1]) + 4), dO);
        HO.moveTo(dO.pos, dO.half);
        const [QO, hO, VO] = dO.out, tO = BO.spread;
        HO.setDirections([QO - tO, .6 + hO, VO - tO], [QO + tO, 1 + hO, VO + tO]), HO.emit(BO.count)
      }
    }
    const Ub = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Rb {
      constructor() {
        this.green = new Db(uB.green, oB), this.pink = new Db(uB.pink, iB), this.colliders = [], this.lastMs = 0
      }
      setSources(OO) {
        this.colliders = OO;
        const yO = [],
          EO = [];
        for (const kO of OO) {
          const [OO, LO, zO] = kO.focus;
          yO.push({
            x: OO,
            y: LO - 1,
            z: zO,
            h: 2,
            faces: Ub
          });
          for (let yO = 0; yO < 4; yO++) {
            if (!kO.live[yO]) continue;
            const [OO, LO, zO] = nk(kO.focus, yO, AE.LASER_D), [nO, , dO] = zk[yO], BO = Ub.filter((OO => OO[0] !== nO || OO[2] !== dO || 0 !== OO[1]));
            EO.push({
              x: OO,
              y: LO,
              z: zO,
              h: 1,
              faces: BO
            })
          }
        }
        this.green.setSources(yO), this.pink.setSources(EO)
      }
      onAfterRender(OO) {
        const yO = performance.now(),
          EO = 0 === this.lastMs ? 0 : Math.min(yO - this.lastMs, 250) / 1e3;
        if (this.lastMs = yO, 0 === this.colliders.length || !OO.particlesEnabled()) return;
        const kO = OO.getCameraPosition();
        this.green.xh(OO, EO, kO), this.pink.xh(OO, EO, kO)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Kb = 1.04,
      cb = bb([1, 120 / 255, 220 / 255]),
      Fb = bb([1, .25, .25], .35);
    class fb {
      constructor(OO) {
        this.store = OO, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Rb
      }
      onAfterRender(OO) {
        this.store.version() !== this.builtVersion && this.rebuild(OO);
        const yO = performance.now();
        for (const EO of this.beams) {
          const kO = 1 + .35 * Math.sin(yO / 700 * Math.PI * 2 + EO.phase);
          OO.setGameMesh(EO.mesh, {
            scale: [EO.alongX ? 1 : kO, kO, EO.alongX ? kO : 1]
          })
        }
        this.glow.onAfterRender(OO)
      }
      dispose(OO) {
        this.clear(OO), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(OO) {
        this.clear(OO), this.builtVersion = this.store.version();
        const yO = [];
        for (const {
            entry: EO
          }
          of this.store.colliders()) EO.on && EO.live.some(Boolean) && (this.addBeams(OO, EO), yO.push(EO)), EO.blockers.length > 0 && this.addMarkers(OO, EO);
        this.glow.setSources(yO)
      }
      addBeams(OO, yO) {
        const [EO, kO, LO] = yO.focus, zO = sB - .25, nO = (.25 + sB) / 2;
        for (let dO = 0; dO < 4; dO++) {
          if (!yO.live[dO]) continue;
          const [BO, , HO] = zk[dO], QO = 0 !== BO, hO = {
            positions: [],
            indices: []
          };
          wb(hO, 0, 0, 0, QO ? zO : .2, .2, QO ? .2 : zO);
          const VO = [EO + .5 + BO * nO, kO + .5, LO + .5 + HO * nO],
            tO = OO.createGameMesh(hO, cb, VO);
          this.meshes.push(tO), this.beams.push({
            mesh: tO,
            alongX: QO,
            phase: dO * Math.PI / 2
          })
        }
      }
      addMarkers(OO, yO) {
        const EO = yO.blockers[0],
          kO = {
            positions: [],
            indices: []
          };
        for (const [LO, zO, nO] of yO.blockers) wb(kO, LO - EO[0] + .5, zO - EO[1] + .5, nO - EO[2] + .5, Kb, Kb, Kb);
        this.meshes.push(OO.createGameMesh(kO, Fb, EO))
      }
      clear(OO) {
        for (const yO of this.meshes) OO.disposeGameMesh(yO);
        this.meshes = [], this.beams = []
      }
    }
    const Gb = [.56, .83, 1],
      Zb = [1, .73, .08],
      vb = [1, .25, .25],
      Jb = [.85, .85, .85],
      pb = [.3, .45, .6];

    function mb(OO, yO, EO, kO) {
      let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        zO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const nO = LO / 2,
        dO = LO + zO;
      for (const BO of [-nO, nO])
        for (const LO of [-nO, nO]) wb(OO, yO, EO + BO, kO + LO, dO, zO, zO), wb(OO, yO + BO, EO, kO + LO, zO, dO, zO), wb(OO, yO + BO, EO + LO, kO, zO, zO, dO)
    }

    function jb(OO) {
      return yO => OO.isBlockInLoadedChunk(yO[0], yO[1], yO[2]) && 0 === OO.getBlockId(yO[0], yO[1], yO[2])
    }

    function sb(OO) {
      return OO.map((OO => {
        let {
          free: yO,
          blocked: EO,
          gaps: kO,
          supports: LO
        } = OO;
        return `${yO.join(";")}|${EO.join(";")}|${kO.join(";")}|${LO.join(";")}`
      })).join("/")
    }

    function ob(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const zO = yO[0],
        nO = {
          positions: [],
          indices: []
        };
      for (const [dO, BO, HO] of yO) mb(nO, dO - zO[0] + .5, BO - zO[1] + .5, HO - zO[2] + .5, kO, LO);
      return OO.createGameMesh(nO, EO, zO)
    }
    class ib {
      constructor(OO) {
        this.store = OO, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(OO, yO, EO) {
        var kO;
        const LO = null === (kO = OO.fY(yO)) || void 0 === kO ? void 0 : kO.name;
        if (LO !== SE && LO !== eE) return void("" !== this.shownKey && this.show(OO, "", []));
        const zO = performance.now();
        if (zO - this.lastCheckMs >= 200 && (this.lastCheckMs = zO, LO === SE ? this.check(OO, EO) : this.preview(OO, EO)), this.pulses.length > 0) {
          const yO = 1 + .12 * Math.sin(zO / 1e3 * 1.25 * Math.PI * 2),
            EO = [yO, yO, yO];
          for (const kO of this.pulses) OO.setGameMesh(kO, {
            scale: EO
          })
        }
      }
      dispose(OO) {
        this.clear(OO), this.shownKey = ""
      }
      check(OO, yO) {
        const EO = jb(OO),
          kO = [];
        for (const {
            entry: zO
          }
          of this.store.colliders()) {
          zO.focus.every(((OO, EO) => Math.abs(OO + .5 - yO[EO]) <= AE.GHOST_REACH)) && kO.push(jB(zO, EO))
        }
        const LO = sb(kO);
        LO !== this.shownKey && this.show(OO, LO, kO)
      }
      preview(OO, yO) {
        const EO = OO.getTargetedBlock(),
          kO = EO ? [EO.bt[0], EO.bt[1], EO.bt[2]] : null,
          LO = null !== kO && kO.every(((OO, EO) => Math.abs(OO + .5 - yO[EO]) <= 8)),
          zO = this.store.site(),
          nO = LO && zO ? function(OO, yO, EO) {
            const kO = Lk(OO);
            if (!kO.every(yO)) return null;
            const LO = Hk(OO, EO);
            return {
              column: kO,
              spots: jB({
                focus: kO[1],
                lasers: [!1, !1, !1, !1],
                open: LO,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, yO),
              fits: LO.filter(Boolean).length >= AE.MIN_SPOTS
            }
          }(kO, jb(OO), zO) : null,
          dO = nO ? [nO.spots] : [],
          BO = nO ? `preview ${kO.join(",")}|${nO.fits}|${sb(dO)}` : "";
        var HO, QO;
        BO !== this.shownKey && this.show(OO, BO, dO, null !== (HO = null === nO || void 0 === nO ? void 0 : nO.column) && void 0 !== HO ? HO : [], null === (QO = null === nO || void 0 === nO ? void 0 : nO.fits) || void 0 === QO || QO)
      }
      show(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          LO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(OO), this.shownKey = yO, kO.length > 0 && this.meshes.push(ob(OO, kO, bb(LO ? Jb : vb)));
        for (const {
            free: zO,
            blocked: nO,
            gaps: dO,
            supports: BO
          }
          of EO) {
          for (const [yO, EO, kO] of zO) {
            const LO = {
              positions: [],
              indices: []
            };
            mb(LO, 0, 0, 0);
            const zO = OO.createGameMesh(LO, bb(Gb), [yO + .5, EO + .5, kO + .5]);
            this.meshes.push(zO), this.pulses.push(zO)
          }
          nO.length > 0 && this.meshes.push(ob(OO, nO, bb(Zb))), dO.length > 0 && this.meshes.push(ob(OO, dO, bb(vb), 1.06, .07)), BO.length > 0 && this.meshes.push(ob(OO, BO, bb(pb)))
        }
      }
      clear(OO) {
        for (const yO of this.meshes) OO.disposeGameMesh(yO);
        this.meshes = [], this.pulses = []
      }
    }
    class lb {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(OO) {
        if (!OO.baf2TermOpen) return !1;
        OO.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [yO, EO] of OO.baf2TermItems) EO > 0 ? this.stored.set(yO, EO) : this.stored.delete(yO);
        if (OO.baf2TermHeld && (this.held = new Map(OO.baf2TermHeld)), this.pending = this.pending.filter((yO => yO.seq > OO.baf2TermAcked)), this.silos = OO.baf2TermSilos, this.readOnly = OO.baf2TermReadOnly, this.pocket = !0 === OO.baf2TermPocket, OO.baf2TermReset) this.resort();
        else {
          const OO = new Set(this.order);
          for (const yO of this.stored.keys()) OO.has(yO) || this.order.push(yO)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((OO, yO) => this.amount(yO) - this.amount(OO) || OO.localeCompare(yO))), this.changed()
      }
      take(OO, yO) {
        const EO = dy(OO, this.amount(yO));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: yO,
          amount: EO,
          put: !1
        }), this.recents = [yO, ...this.recents.filter((OO => OO !== yO))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: OO,
          baf2TerminalItem: yO
        }
      }
      put(OO, yO) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: yO,
          amount: dy(OO, this.heldAmount(yO)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: OO,
          baf2TerminalItem: yO
        }
      }
      putAll() {
        this.seq++;
        for (const OO of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: OO,
          amount: this.heldAmount(OO),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(OO) {
        var yO;
        let EO = null !== (yO = this.stored.get(OO)) && void 0 !== yO ? yO : 0;
        for (const kO of this.pending) kO.item === OO && (EO += kO.put ? kO.amount : -kO.amount);
        return Math.max(0, EO)
      }
      heldAmount(OO) {
        var yO;
        let EO = null !== (yO = this.held.get(OO)) && void 0 !== yO ? yO : 0;
        for (const kO of this.pending) kO.put && kO.item === OO && (EO -= kO.amount);
        return Math.max(0, EO)
      }
      heldItems() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((yO => yO === OO || this.heldAmount(yO) > 0))
      }
      items() {
        return this.order.filter((OO => this.amount(OO) > 0))
      }
      recent() {
        return this.recents.filter((OO => this.amount(OO) > 0))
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
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      changed() {
        this.version++;
        for (const OO of this.listeners) OO()
      }
    }
    var Tb = EO(44345);
    const ub = {
      isBlock: OO => void 0 !== JO.h[OO],
      harvestType: OO => {
        var yO;
        return null === (yO = JO.h[OO]) || void 0 === yO ? void 0 : yO.harvestType
      },
      harvestLevel: OO => {
        var yO;
        return null === (yO = JO.h[OO]) || void 0 === yO ? void 0 : yO.harvestLevel
      },
      dropsNothing: OO => {
        var yO;
        return null === (null === (yO = JO.h[OO]) || void 0 === yO ? void 0 : yO.drops)
      },
      displayName: OO => {
        var yO;
        return null === (yO = mn.n[OO]) || void 0 === yO ? void 0 : yO.displayName
      },
      description: OO => {
        var yO;
        return null === (yO = mn.n[OO]) || void 0 === yO ? void 0 : yO.description
      },
      harvests: OO => {
        var yO;
        return null === (yO = mn.n[OO]) || void 0 === yO ? void 0 : yO.harvests
      },
      level: OO => {
        var yO;
        return null === (yO = mn.n[OO]) || void 0 === yO ? void 0 : yO.level
      }
    };

    function qb(OO, yO, EO) {
      return function(OO, yO, EO, kO) {
        var LO, zO;
        const nO = yO.split("|")[0],
          dO = OO.isBlock(yO) ? yO : OO.isBlock(nO) ? nO : null;
        if (null === dO || "rock" !== OO.harvestType(dO) || OO.dropsNothing(dO) && !Zk.has(nO)) return null;
        const BO = EO && "rock" === OO.harvests(EO) ? null !== (LO = OO.level(EO)) && void 0 !== LO ? LO : 0 : null,
          HO = null !== (zO = null !== kO && void 0 !== kO ? kO : OO.harvestLevel(dO)) && void 0 !== zO ? zO : 0;
        return (null !== BO ? HO <= BO : 0 === OO.harvestLevel(dO)) ? null : bk(OO, HO)
      }(ub, OO, yO, EO)
    }

    function xb(OO, yO) {
      return function(OO, yO, EO) {
        if (yO === wk[0]) return [(0, YO.ad)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, YO.v.whiteUiText)];
        const kO = EO.split("|")[0],
          LO = OO.isBlock(kO) ? OO.displayName(kO) : void 0,
          zO = "string" === typeof LO ? LO : LO && "translationKey" in LO ? `$t(${LO.translationKey})` : kO;
        return [(0, YO.ad)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: zO
          }
        }, YO.v.whiteUiText), (0, YO.ad)({
          translationKey: `item:${(0,YO.ud)(yO)}`
        }, YO.v.yellowUiText)]
      }(ub, OO, yO)
    }
    const Nb = "buildAFactory2Game:";
    const Ib = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Yb(OO) {
      return OO.endsWith(" Ore")
    }
    const Xb = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      ab = [],
      Cb = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Xb,
        plan: null,
        atomic: ab
      },
      Pb = "buildAFactory2Game:",
      rb = new Set(["Splitter", "Sorting Gate"]),
      Wb = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Ab {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = OO, this.planAt = yO, this.tierOf = EO, this.bn = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Cb, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(OO, yO, EO) {
        var kO, LO, zO;
        let nO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const dO = null !== (kO = null === (LO = OO.fY(yO)) || void 0 === LO ? void 0 : LO.name) && void 0 !== kO ? kO : null,
          BO = OO.isPlayerCrouching(yO),
          HO = 0 === EO ? null : this.resolve(OO, EO),
          QO = null !== HO && null !== nO && rb.has(HO.rootName) && function(OO, yO) {
            return Wb.some((EO => {
              let [kO, LO] = EO;
              const zO = OO.getBlockId(yO[0] + kO, yO[1], yO[2] + LO);
              return 0 !== zO && "Express Belt" === OO.getMetaInfo(zO).rootName
            }))
          }(OO, nO),
          hO = this.updatePlan(0 === EO ? null : nO),
          VO = this.tierOf(),
          tO = null === nO ? null : (0, Tb.h)(EO),
          gO = null !== tO && null !== nO && (0, Tb.i)(function(OO) {
            return (yO, EO, kO) => OO.getBlockId(yO, EO, kO)
          }(OO), nO[0], nO[1], nO[2], tO),
          wO = this.readAfloat(OO, EO, nO);
        if (EO === this.bn && gO === this.missesMaker && wO === this.afloat && dO === this.held && BO === this.crouching && QO === this.express && VO === this.tier && !hO && (!this.targetsLive || !this.liveMoved(nO))) return;
        this.bn = EO, this.missesMaker = gO, this.afloat = wO, this.held = dO, this.crouching = BO, this.express = QO;
        const bO = QO && HO ? function(OO) {
          if (null === OO.info) return null;
          return OO.express ??= {
            ...OO.info,
            detail: `${Pb}lookKeepsUpExpress`,
            detailItem: null
          }, OO.express
        }(HO) : null !== HO && gO && null !== tO ? this.besideMaker(HO, EO, tO) : null !== HO && wO ? this.hanging(HO) : null !== (zO = null === HO || void 0 === HO ? void 0 : HO.info) && void 0 !== zO ? zO : null;
        this.tier = VO;
        const DO = HO && bO ? function(OO, yO) {
          var EO, kO;
          const LO = JO.h[OO];
          if (!OO.endsWith(" Ore") || "rock" !== (null === LO || void 0 === LO ? void 0 : LO.harvestType) || 0 === LO.harvestLevel) return null;
          const zO = null !== (EO = LO.harvestLevel) && void 0 !== EO ? EO : 0,
            nO = yO ? mn.n[yO] : void 0;
          if ("rock" === (null === nO || void 0 === nO ? void 0 : nO.harvests) && (null !== (kO = nO.level) && void 0 !== kO ? kO : 0) >= zO) return null;
          const dO = (BO = zO, bk(ub, BO));
          var BO;
          if (null === dO) return null;
          const HO = (0, XL.d)(dO),
            QO = /^[AEIOU]/.test(dO) ? "An" : "";
          if ("rock" === (null === nO || void 0 === nO ? void 0 : nO.harvests) && yO) return {
            key: `${Pb}lookToolTooWeak${QO}`,
            held: (0, XL.d)(yO),
            needed: HO
          };
          return {
            key: dO === wk[0] ? `${Pb}lookNeedAnyPickaxe` : `${Pb}lookNeedPickaxe${QO}`,
            held: null,
            needed: HO
          }
        }(HO.rootName, dO) : null;
        this.targetsLive = !0 === (null === HO || void 0 === HO ? void 0 : HO.live) && null !== nO;
        let UO = null;
        this.targetsLive && HO && nO && this.live && (this.livePos[0] = nO[0], this.livePos[1] = nO[1], this.livePos[2] = nO[2], this.liveVersion = this.live.version(), UO = this.live.line(HO.rootName, nO));
        const RO = null === bO ? Xb : function(OO, yO, EO) {
            const kO = function(OO, yO, EO) {
              const kO = FE(OO);
              if (null === kO) return null;
              const LO = `${Nb}lookPortMode_${kO}`,
                zO = pk(yO);
              if (zO && EO) return {
                mode: null,
                detail: LO,
                next: `${Nb}lookWrenchPickUp`,
                nextState: null
              };
              const nO = fE(OO),
                dO = null === nO ? null : FE(nO);
              return null === dO ? {
                mode: null,
                detail: LO,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: LO,
                next: zO ? `${Nb}lookWrenchNext` : `${Nb}lookPortWrench`,
                nextState: `${Nb}lookPortState_${dO}`
              }
            }(OO, yO, EO);
            if (null !== kO) return kO;
            const LO = ak(OO, yO, EO);
            return null === LO.mode && null === LO.next ? Xb : LO
          }(OO.blockIdToBlockName(EO), dO, BO),
          KO = this.plan,
          cO = HO && bO ? this.rowsOf(HO.rootName, VO) : ab,
          FO = this.snapshot;
        if (!(null === bO ? !FO.visible : FO.visible && bO === FO.info && (fO = DO, GO = FO.tool, fO === GO || null !== fO && null !== GO && fO.key === GO.key && fO.held === GO.held && fO.needed === GO.needed) && function(OO, yO) {
            return OO === yO || null !== OO && null !== yO && OO.key === yO.key && JSON.stringify([OO.params, OO.keys]) === JSON.stringify([yO.params, yO.keys])
          }(UO, FO.live) && function(OO, yO) {
            return OO.mode === yO.mode && OO.detail === yO.detail && OO.next === yO.next && OO.nextState === yO.nextState
          }(RO, FO.wrench) && vg(KO, FO.plan) && cO === FO.atomic)) {
          var fO, GO;
          this.snapshot = null === bO ? {
            ...FO,
            visible: !1
          } : {
            info: bO,
            visible: !0,
            tool: DO,
            live: UO,
            wrench: RO,
            plan: KO,
            atomic: cO
          };
          for (const OO of this.listeners) OO()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Cb, this.bn = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(OO, yO, EO) {
        if (null === EO || 0 === yO || !dO() || !Yb(this.resolve(OO, yO).rootName)) return !1;
        const kO = `${EO[0]},${EO[1]},${EO[2]},${yO}`,
          LO = performance.now();
        return kO === this.afloatKey && LO - this.afloatAt < eb ? this.afloat : (this.afloatKey = kO, this.afloatAt = LO, function(OO, yO) {
          for (const [EO, kO, LO] of Ib) {
            const zO = yO(OO[0] + EO, OO[1] + kO, OO[2] + LO);
            if (void 0 === zO || null !== zO && !Yb(zO)) return !1
          }
          return !0
        }(EO, ((yO, EO, kO) => function(OO, yO, EO, kO) {
          if (!OO.isBlockInLoadedChunk(yO, EO, kO)) return;
          const LO = OO.getBlockId(yO, EO, kO);
          return 0 === LO ? null : OO.getMetaInfo(LO).rootName
        }(OO, yO, EO, kO))))
      }
      liveMoved(OO) {
        var yO;
        const {
          livePos: EO
        } = this;
        return null === OO || OO[0] !== EO[0] || OO[1] !== EO[1] || OO[2] !== EO[2] || (null === (yO = this.live) || void 0 === yO ? void 0 : yO.version()) !== this.liveVersion
      }
      updatePlan(OO) {
        const yO = null === OO ? "" : OO.join(","),
          EO = performance.now();
        if (yO === this.planPos && EO - this.planMs < 250) return !1;
        this.planPos = yO, this.planMs = EO;
        const kO = null === OO ? null : this.planAt([OO[0], OO[1], OO[2]]),
          LO = !vg(kO, this.plan);
        return this.plan = kO, LO
      }
      besideMaker(OO, yO, EO) {
        let {
          info: kO
        } = OO;
        if (null === kO) return null;
        let LO = this.besideMakerById.get(yO);
        if (void 0 === LO) {
          const OO = "cryo" === EO ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          LO = {
            ...kO,
            detail: `${Pb}${OO}`,
            detailItem: null
          }, this.besideMakerById.set(yO, LO)
        }
        return LO
      }
      hanging(OO) {
        let {
          info: yO,
          rootName: EO
        } = OO;
        if (null === yO) return null;
        let kO = this.afloatByRoot.get(EO);
        return void 0 === kO && (kO = {
          ...yO,
          detail: `${Pb}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(EO, kO)), kO
      }
      rowsOf(OO, yO) {
        if (null === yO) return ab;
        const EO = `${OO}|${yO}`;
        let kO = this.rowsByKey.get(EO);
        if (void 0 === kO) {
          const LO = function(OO, yO) {
            var EO;
            if (!(OO in fy)) return [];
            const kO = null !== (EO = Gy[OO]) && void 0 !== EO ? EO : [],
              LO = new Map;
            for (const nO of Zz(OO, yO))
              if ((kO.includes(nO) || Gz(nO.output) && Fz(nO.output) > ky(OO)) && Fz(nO.output) <= yO) {
                var zO;
                const OO = null !== (zO = LO.get(nO.output)) && void 0 !== zO ? zO : [];
                OO.push(nO.input), LO.set(nO.output, OO)
              } return Jz([...LO], (OO => {
              let [yO] = OO;
              return -Fz(yO)
            })).map((OO => {
              let [yO, EO] = OO;
              return {
                output: yO,
                inputs: EO
              }
            }))
          }(OO, yO);
          kO = LO.length > 0 ? LO : ab, this.rowsByKey.set(EO, kO)
        }
        return kO
      }
      resolve(OO, yO) {
        const {
          rootId: EO,
          rootName: kO
        } = OO.getMetaInfo(yO), LO = (0, LE.m)(kO) ? yO : EO;
        let zO = this.byRootId.get(LO);
        const nO = dO();
        if (void 0 === zO || zO.nuclear !== nO) {
          var BO;
          const EO = function(OO) {
            return fk(ub, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO)
          }(kO, OO.blockIdToBlockName(yO));
          zO = {
            info: EO,
            rootName: kO,
            live: null !== EO && !0 === (null === (BO = this.live) || void 0 === BO ? void 0 : BO.handles(kO)),
            nuclear: nO
          }, this.byRootId.set(LO, zO)
        }
        return zO
      }
    }
    const eb = 500;
    var Sb = EO(38415);
    const Mb = (0, kO.memo)((function(OO) {
        var yO, EO;
        let {
          store: LO
        } = OO;
        const {
          t: zO
        } = (0, gL.B)(), [nO, dO] = (0, kO.useState)(null), {
          top: BO
        } = (0, Sb.F)(nO), [HO, QO] = (0, kO.useState)((() => LO.get()));
        (0, kO.useEffect)((() => (QO(LO.get()), LO.subscribe((() => {
          QO(LO.get())
        })))), [LO]);
        const hO = null !== HO.info;
        (0, kO.useEffect)((() => {
          if (null === BO || !hO) return;
          const OO = document.documentElement;
          return OO.style.setProperty("--baf2-look-target-top", `${BO}px`), () => {
            OO.style.removeProperty("--baf2-look-target-top")
          }
        }), [BO, hO]);
        const {
          isTouchScreen: VO
        } = (0, zL.r)(["isTouchScreen"]), tO = (0, dL.h)().length > 0, {
          info: gO,
          tool: wO,
          live: bO,
          wrench: DO,
          atomic: UO
        } = HO, RO = HO.visible && !tO;
        if (null === gO) return null;
        const KO = null !== DO.detail ? zO(DO.detail) : null !== (yO = HO.plan) && void 0 !== yO && yO.ctrl ? zO("buildAFactory2Game:lookPlanCtrl") : null !== gO.detail ? zO(gO.detail, null === gO.detailItem ? void 0 : {
          item: zO(gO.detailItem)
        }) : null;
        return (0, Hz.jsxs)("div", {
          ref: dO,
          className: QL()("Baf2LookTarget", {
            Visible: RO
          }),
          style: null === BO ? void 0 : {
            top: BO
          },
          "aria-hidden": !RO,
          children: [(0, Hz.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: zO(gO.name)
          }), null !== HO.plan && (0, Hz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zO(HO.plan.key, {
              kind: zO(HO.plan.kindKey),
              w: String(HO.plan.w),
              h: String(HO.plan.h),
              d: String(HO.plan.d),
              count: String(HO.plan.count)
            })
          }), void 0 !== (null === (EO = HO.plan) || void 0 === EO ? void 0 : EO.why) && (0, Hz.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: zO(HO.plan.why)
          }), null !== DO.mode && (0, Hz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zO(DO.mode)
          }), null !== wO ? (0, Hz.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: zO(wO.key, {
              item: zO(wO.needed),
              held: null === wO.held ? "" : zO(wO.held)
            })
          }) : null !== bO ? (0, Hz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zO(bO.key, qB(zO, bO))
          }) : null !== KO && (0, Hz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: KO
          }), UO.length > 0 && (0, Hz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zO("buildAFactory2Game:lookAtomicRecipes", {
              list: UO.map((OO => {
                let {
                  output: yO,
                  inputs: EO
                } = OO;
                const kO = EO.length > 1 ? ` ${zO("buildAFactory2Game:recipeMore",{count:String(EO.length-1)})}` : "";
                return `${zO((0,XL.d)(EO[0]))}${kO} \u2192 ${zO((0,XL.d)(yO))}`
              })).join(", ")
            })
          }), null !== DO.next && (0, Hz.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zO(DO.next, {
              state: null === DO.nextState ? "" : zO(DO.nextState),
              use: zO(VO ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      OD = [],
      yD = [
        [0, -1, 0]
      ];

    function ED(OO) {
      const yO = [OO];
      for (let EO = 1; EO <= 4; EO++) EO > 1 && yO.push(`${OO}|meta|rot${EO}`), yO.push(`${OO}|meta|rot${EO}|Running`);
      return yO
    }

    function kD(OO, yO) {
      return [Math.floor(OO[0] / yO), Math.floor(OO[1] / yO), Math.floor(OO[2] / yO)]
    }

    function LD(OO, yO, EO) {
      return `${OO},${yO},${EO}`
    }

    function zD(OO) {
      const yO = OO.split("|")[0];
      if (!My(yO)) return OD;
      const EO = fy[yO];
      if (ay(EO)) return yD;
      const kO = kb(OO);
      return Cy(EO) ? [
        [-kO[0], -kO[1], -kO[2]]
      ] : hL(EO) ? function(OO, yO) {
        const EO = OO[0] - 2 * yO[0],
          kO = OO[2] - 2 * yO[2],
          LO = [];
        for (let zO = -1; zO <= 1; zO++)
          for (let yO = -1; yO <= 1; yO++) LO.push([EO + zO, OO[1], kO + yO]);
        return LO
      }([0, 0, 0], kO) : OD
    }
    const nD = [.5, .5, .5],
      dD = [.2, .8, .3],
      BD = [.45, 1, .5];
    class HD {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(OO) {
        this.indexed = !0;
        for (const yO of Dy)
          for (const EO of ED(yO)) {
            const yO = OO.blockNameToBlockId(EO, !0),
              kO = zD(EO);
            null !== yO && kO.length > 0 && (this.offsetsList.push(kO), this.offsetsIndexById[yO] = this.offsetsList.length)
          }
      }
      onAfterRender(OO, yO) {
        this.indexed || this.index(OO);
        const EO = performance.now();
        if (EO - this.lastCheckMs < 100) return;
        this.lastCheckMs = EO, this.checks++;
        const kO = et.i.Zh,
          [LO, zO, nO] = kD(yO, kO);
        let dO = !1;
        const BO = [];
        let HO = 0;
        for (let QO = LO - 2; QO <= LO + 2; QO++)
          for (let yO = zO - 1; yO <= zO + 1; yO++)
            for (let LO = nO - 2; LO <= nO + 2; LO++) {
              const zO = HO++,
                nO = LD(QO, yO, LO),
                hO = OO.getChunkVersion(QO, yO, LO);
              let VO = this.chunks.get(nO);
              null !== hO ? (VO || (VO = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(nO, VO)), VO.seenAt = this.checks, VO.checkedVersion !== hO && (VO.checkedVersion = hO, dO = !0), VO.scannedVersion !== hO && EO - VO.scannedAt >= 500 && BO.push({
                slot: zO,
                entry: VO,
                origin: [QO * kO, yO * kO, LO * kO]
              })) : (dO ||= void 0 !== VO, this.chunks.delete(nO))
            }
        this.scanDue(OO, BO) && (dO = !0);
        for (const [QO, hO] of this.chunks) hO.seenAt !== this.checks && (dO ||= hO.machines.length > 0, this.chunks.delete(QO));
        for (const QO of this.chunks.values())
          for (const [yO, EO, kO] of QO.cellChunks)(Math.abs(yO - LO) > 2 || Math.abs(EO - zO) > 1 || Math.abs(kO - nO) > 2) && this.watchCellChunk(OO, yO, EO, kO) && (dO = !0);
        for (const [QO, hO] of this.cellChunks) hO.seenAt !== this.checks && this.cellChunks.delete(QO);
        dO && this.refresh(OO)
      }
      dispose(OO) {
        this.clearMeshes(OO), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(OO, yO) {
        const EO = Math.max(yO.findIndex((OO => {
          let {
            slot: yO
          } = OO;
          return yO >= this.scanFrom
        })), 0);
        let kO = 96;
        for (let LO = 0; LO < yO.length; LO++) {
          const {
            slot: zO,
            entry: nO,
            origin: dO
          } = yO[(EO + LO) % yO.length];
          if (kO -= this.scan(OO, nO, dO), kO <= 0) {
            this.scanFrom = zO + 1;
            break
          }
        }
        return yO.length > 0
      }
      scan(OO, yO, EO) {
        let [kO, LO, zO] = EO;
        const nO = et.i.Zh,
          dO = this.hits;
        dO.length = 0;
        const BO = OO.scanBlocks(kO, LO, zO, kO + nO, LO + nO, zO + nO, this.offsetsIndexById, dO),
          HO = [];
        for (let QO = 0; QO < dO.length; QO += 4) HO.push({
          pos: [dO[QO], dO[QO + 1], dO[QO + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[dO[QO + 3]] - 1]
        });
        return yO.machines = HO, yO.cellChunks = function(OO, yO) {
          const EO = new Set,
            kO = [];
          for (const {
              pos: LO,
              offsets: zO
            }
            of OO)
            for (const [OO, nO, dO] of zO) {
              const zO = kD([LO[0] + OO, LO[1] + nO, LO[2] + dO], yO),
                BO = LD(...zO);
              EO.has(BO) || (EO.add(BO), kO.push(zO))
            }
          return kO
        }(HO, nO), yO.scannedVersion = yO.checkedVersion, yO.scannedAt = performance.now(), Math.max(BO, 1)
      }
      watchCellChunk(OO, yO, EO, kO) {
        const LO = LD(yO, EO, kO),
          zO = OO.getChunkVersion(yO, EO, kO),
          nO = this.cellChunks.get(LO);
        return null === zO ? this.cellChunks.delete(LO) : (null === nO || void 0 === nO ? void 0 : nO.version) === zO ? (nO.seenAt = this.checks, !1) : (this.cellChunks.set(LO, {
          version: zO,
          seenAt: this.checks
        }), !0)
      }
      refresh(OO) {
        const yO = function(OO, yO) {
            const EO = new Set,
              kO = [];
            for (const {
                pos: LO,
                offsets: zO
              }
              of OO)
              for (const [OO, nO, dO] of zO) {
                const zO = LO[0] + OO,
                  BO = LO[1] + nO,
                  HO = LO[2] + dO,
                  QO = `${zO},${BO},${HO}`;
                EO.has(QO) || (EO.add(QO), yO(zO, BO, HO) && kO.push([zO, BO, HO]))
              }
            return kO
          }([...this.chunks.values()].flatMap((OO => OO.machines)), ((yO, EO, kO) => OO.isBlockInLoadedChunk(yO, EO, kO) && 0 === OO.getBlockId(yO, EO, kO))),
          EO = yO.join(";");
        EO !== this.shownKey && (this.shownKey = EO, this.clearMeshes(OO), yO.length > 0 && (this.meshes = [this.build(OO, yO, !1), this.build(OO, yO, !0)]))
      }
      build(OO, yO, EO) {
        const kO = yO[0],
          LO = [],
          zO = [];
        for (const [nO, dO, BO] of yO)(0, St.g)(LO, zO, [nO - kO[0] + .5, dO - kO[1] + .5, BO - kO[2] + .5], nD, EO);
        return OO.createGameMesh({
          positions: LO,
          indices: zO
        }, {
          rgb: EO ? BD : dD,
          alpha: .4
        }, kO)
      }
      clearMeshes(OO) {
        for (const yO of this.meshes) OO.disposeGameMesh(yO);
        this.meshes = []
      }
    }
    const QD = 1 / .6,
      hD = 200,
      VD = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      tD = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      gD = 2 * Math.PI / 3;
    class wD {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VD;
        this.style = OO, this.particles = null, this.points = new Float32Array(800), this.budget = hD, this.lastMs = 0
      }
      static blade() {
        return new wD(tD)
      }
      LV(OO, yO) {
        const EO = Math.min(yO.arcStruck, yO.arcPoints.length);
        this.draw(OO, [yO.arcFrom, ...yO.arcPoints], yO.arcPoints.slice(0, EO))
      }
      onBlade(OO, yO) {
        const [EO, kO, LO] = yO.bladeCentre, [zO, nO] = yO.bladeFacing, dO = EO - 1.5 * zO, BO = LO - 1.5 * nO, HO = Math.atan2(nO, zO), QO = [];
        for (let hO = 0; hO <= 8; hO++) {
          const OO = HO - gD / 2 + gD * hO / 8;
          QO.push([dO + 2.5 * Math.cos(OO), kO, BO + 2.5 * Math.sin(OO)])
        }
        this.draw(OO, QO, yO.bladeStruck)
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null
      }
      draw(OO, yO, EO) {
        if (!OO.particlesEnabled() || yO.length < 2) return;
        const kO = performance.now();
        this.budget = Math.min(hD, this.budget + (kO - this.lastMs) / 1e3 * hD), this.lastMs = kO;
        const LO = [];
        let zO = 0,
          nO = yO[0];
        for (const DO of yO.slice(1)) {
          const OO = Math.min(48, Math.round(Math.hypot(DO[0] - nO[0], DO[1] - nO[1], DO[2] - nO[2]) * this.style.perBlock));
          LO.push([nO, DO, OO]), zO += OO, nO = DO
        }
        const dO = EO.length;
        zO += 10 * dO;
        const BO = zO > this.budget ? this.budget / zO : 1;
        if (0 === zO || BO * zO < 1) return;
        const HO = yO[0],
          [QO, hO, VO] = HO,
          tO = this.points;
        let gO = 0;
        const wO = (OO, yO, EO, kO) => {
          const LO = 4 * gO;
          tO[LO] = OO - QO, tO[LO + 1] = yO - hO, tO[LO + 2] = EO - VO, tO[LO + 3] = kO, gO++
        };
        LO.forEach(((OO, yO) => {
          let [EO, kO, LO] = OO;
          const zO = Math.min(Math.floor(LO * BO), hD - gO),
            nO = Math.hypot(kO[0] - EO[0], kO[1] - EO[1], kO[2] - EO[2]),
            dO = 0 === yO && nO > 0 ? Math.min(.5, .1 * nO) / nO : 0;
          for (let BO = 0; BO < zO; BO++) {
            const OO = dO + (BO + .5) / zO * (1 - dO);
            wO(EO[0] + (kO[0] - EO[0]) * OO, EO[1] + (kO[1] - EO[1]) * OO, EO[2] + (kO[2] - EO[2]) * OO, .15)
          }
        }));
        const bO = Math.floor(10 * BO);
        for (let DO = 0; DO < dO; DO++) {
          const [OO, yO, kO] = EO[DO];
          for (let EO = 0; EO < bO && gO < hD; EO++) wO(OO, yO, kO, 2.5)
        }
        this.budget -= gO, this.particles ??= OO.createParticles(function(OO) {
          const [yO, EO] = OO.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: OO.life[0] / QD,
            maxLifeTime: OO.life[1] / QD,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [yO[0], yO[1], yO[2], 1],
              maxColor: [EO[0], EO[1], EO[2], 1]
            }, {
              timeFraction: 1,
              minColor: [yO[0], yO[1], yO[2], 0],
              maxColor: [EO[0], EO[1], EO[2], 0]
            }],
            blendMode: bd.f.Add
          }
        }(this.style), {
          pos: HO
        }), this.particles.emitPoints(HO, tO, gO)
      }
    }
    const bD = new Set(["Sky Spring"]);

    function DD(OO, yO, EO) {
      const kO = OO.split("|")[0];
      return "Air" !== yO || EO || ! function(OO) {
        const yO = OO.split("|")[0];
        return void 0 !== Ay[yO] || bD.has(yO)
      }(kO) ? null : OO
    }
    class UD {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(OO) {
        const yO = OO - this.lastTapAt >= 300;
        return this.lastTapAt = OO, yO
      }
    }
    class RD {
      constructor() {
        this.presses = new UD, this.predicted = null
      }
      tap(OO, yO) {
        const EO = this.presses.isNewPress(yO);
        return EO && (this.predicted = {
          station: OO,
          at: yO
        }), EO
      }
      consumeServerOpen(OO, yO) {
        const EO = this.predicted;
        return !(null === EO || EO.station !== OO || yO - EO.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class KD {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(OO, yO) {
        return OO && (this.thrustAt = yO), yO - this.thrustAt < 200
      }
    }
    const cD = [.1, .05, .1],
      FD = {
        texture: "effect_5",
        capacity: Math.ceil(48),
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
        blendMode: bd.f.OneOne
      };
    class fD {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new KD, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      LV(OO, yO) {
        for (const [EO, kO] of yO.baf2JetFlames) OO.isLocalPlayer(EO) || (kO ? this.lit.add(EO) : this.lit.delete(EO))
      }
      onAfterRender(OO, yO) {
        const EO = performance.now(),
          kO = this.hold.lit(this.selfThrusting(OO, yO), EO);
        for (const [LO, zO] of this.flames)(LO === yO ? kO : this.lit.has(LO)) || this.setEmitting(zO, !1), LO === yO || OO.getPositionView(LO) ? !zO.emitting && EO - zO.offAt >= 1300 && (zO.particles.stop(), this.flames.delete(LO)) : (zO.particles.dispose(), this.flames.delete(LO), this.lit.delete(LO));
        kO && this.draw(OO, yO, yO);
        for (const LO of this.lit) this.draw(OO, yO, LO)
      }
      dispose() {
        for (const OO of this.flames.values()) OO.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(OO, yO) {
        var EO;
        const kO = OO.getLocalPlayerMovement();
        return !!kO && (null !== (LO = {
          option: null !== (EO = OO.getClientOption(yO, "jumpHoldThrust")) && void 0 !== EO ? EO : null,
          jumping: kO.jumpHeld,
          onGround: kO.onGround,
          alive: OO.isAlive(yO)
        }).option && LO.option.maxUpSpeed >= 0 && LO.jumping && !LO.onGround && LO.alive);
        var LO
      }
      draw(OO, yO, EO) {
        var kO, LO;
        const zO = this.pos;
        if (!OO.readDrawnPosition(EO, zO)) return;
        const nO = OO.readDrawnPosition(yO, this.camera) ? this.camera : zO;
        if (!((zO[0] - nO[0]) ** 2 + (zO[1] - nO[1]) ** 2 + (zO[2] - nO[2]) ** 2 < 1600) || !OO.particlesEnabled()) {
          const OO = this.flames.get(EO);
          return void(OO && this.setEmitting(OO, !1))
        }
        const dO = null !== (kO = this.flames.get(EO)) && void 0 !== kO ? kO : this.create(OO, EO, zO),
          BO = null !== (LO = OO.getDrawnHeading(EO)) && void 0 !== LO ? LO : 0,
          HO = this.at;
        HO[0] = zO[0] - .35 * Math.sin(BO), HO[1] = zO[1] + 1.05, HO[2] = zO[2] - .35 * Math.cos(BO), dO.particles.moveTo(HO), this.setEmitting(dO, !0)
      }
      setEmitting(OO, yO) {
        OO.emitting !== yO && (OO.emitting = yO, yO || (OO.offAt = performance.now()), OO.particles.setEmitRate(yO ? 60 : 0))
      }
      create(OO, yO, EO) {
        const kO = {
          particles: OO.createParticles(FD, {
            pos: EO,
            half: cD
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(yO, kO), kO
      }
    }

    function GD(OO) {
      return "Reactor Frame" === PE("reactor", OO)
    }

    function ZD(OO) {
      return JE("reactor", OO) && !GD(OO) && (OO.startsWith("Reactor Glass") || OO.startsWith("Reactor Port"))
    }
    const vD = "baf2Goal";
    class JD {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [KL.l.subscribe("setDirectionArrow", (OO => {
          let {
            id: yO,
            position: EO
          } = OO;
          yO === vD && (this.goal = EO, this.checkedAt = -1 / 0)
        })), KL.l.subscribe("clearDirectionArrow", (OO => {
          let {
            id: yO
          } = OO;
          null !== yO && yO !== vD || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const OO of this.subs) KL.l.unsubscribe(OO)
      }
      sideOf(OO, yO, EO, kO) {
        const LO = this.goal;
        if (!LO) return 0;
        EO - this.checkedAt > 1e3 && (this.checkedAt = EO, this.open = function(OO, yO) {
          const [EO, kO, LO] = OO.map(Math.floor);
          if (!ZD(yO(EO, kO, LO))) return null;
          for (const [zO, nO] of [
              [1, 0],
              [0, 1]
            ]) {
            const OO = yO(EO + zO, kO, LO + nO),
              dO = yO(EO - zO, kO, LO - nO);
            if (GD(dO) && ZD(OO)) return [zO, 0, nO];
            if (GD(OO) && ZD(dO)) return [0 - zO, 0, 0 - nO]
          }
          return null
        }(LO, ((yO, EO, kO) => OO.blockIdToBlockName(OO.getBlockId(yO, EO, kO)))));
        const zO = this.open;
        if (!zO) return 0;
        const nO = kO(LO);
        if (Math.abs(nO.x - yO.x) > .05 || Math.abs(nO.y - yO.y) > .05) return 0;
        const dO = kO([LO[0] + zO[0], LO[1], LO[2] + zO[2]]).x - nO.x;
        return Math.abs(dO) < .3 ? 0 : dO > 0 ? 1 : -1
      }
    }
    class pD {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new JD, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.zt = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.kR = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((OO => {
          for (const yO of OO) yO.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(yO.target, yO.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.zt || this.clear()
        }, window.addEventListener("resize", this.kR)
      }
      onAfterRender(OO, yO) {
        var EO;
        this.api = OO, this.project = null !== (EO = null === yO || void 0 === yO ? void 0 : yO.projectWorldPosToScreenPos) && void 0 !== EO ? EO : null, this.queued || this.zt || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.zt = !0;
        for (const OO of this.moved.keys()) OO.style.transform = "";
        this.moved.clear();
        for (const OO of this.sideLabels.keys()) OO.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.kR)
      }
      clear() {
        for (const zO of this.moved.keys()) zO.isConnected || this.moved.delete(zO);
        for (const zO of this.sideLabels.keys()) zO.isConnected || this.sideLabels.delete(zO);
        if (0 === this.arrows.length) return;
        const OO = performance.now(),
          yO = OO - this.refreshedAt > 1e3;
        yO && (this.refreshedAt = OO, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const EO = this.trackerBox(),
          kO = this.barsBox(),
          LO = this.toastBox(yO);
        (EO || kO || LO) && yO && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let zO = 0; zO < this.arrows.length; zO++) {
          const yO = this.arrows[zO];
          this.labelOffsets.set(yO, this.runLabelAside(yO, OO));
          const nO = (EO ? this.shiftLeftOf(yO, EO) : 0) || this.shiftOnScreen(yO),
            dO = Math.min(kO ? this.liftAbove(yO, kO, nO) : 0, LO ? this.liftAbove(yO, LO, nO) : 0),
            BO = this.moved.get(yO);
          if (0 !== nO || 0 !== dO) {
            const OO = 0 === dO ? `translateX(${nO}px)` : `translate(${nO}px, ${dO}px)`;
            BO !== OO && (yO.style.transform = OO, this.moved.set(yO, OO))
          } else void 0 !== BO && (yO.style.transform = "", this.moved.delete(yO))
        }
      }
      trackerBox() {
        var OO, yO;
        const EO = null !== (OO = this.tracker) && void 0 !== OO && OO.isConnected ? this.tracker : null !== (yO = this.trackers[0]) && void 0 !== yO ? yO : null;
        if (EO !== this.tracker && this.watch(EO), this.boxStale && EO) {
          var kO, LO, zO;
          this.boxStale = !1;
          const OO = EO.closest(".NoRoom") ? null : EO.getBoundingClientRect(),
            yO = OO && OO.width > 0 ? null === (kO = this.hud) || void 0 === kO ? void 0 : kO.getBoundingClientRect() : void 0,
            nO = OO && yO ? Math.max(OO.top, yO.top) : null !== (LO = null === OO || void 0 === OO ? void 0 : OO.top) && void 0 !== LO ? LO : 0,
            dO = OO && yO ? Math.min(OO.bottom, yO.bottom) : null !== (zO = null === OO || void 0 === OO ? void 0 : OO.bottom) && void 0 !== zO ? zO : 0;
          this.box = OO && OO.width > 0 && dO > nO ? {
            left: OO.left,
            top: nO,
            right: OO.right,
            bottom: dO
          } : null
        }
        return EO ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var OO;
          this.barsStale = !1;
          const yO = null === (OO = this.statBars[0]) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
          this.bars = yO && yO.width > 0 && yO.height > 0 ? {
            left: yO.left,
            top: yO.top,
            right: yO.right,
            bottom: yO.bottom
          } : null
        }
        return this.bars
      }
      toastBox(OO) {
        var yO;
        const EO = null !== (yO = this.toasts[0]) && void 0 !== yO ? yO : null;
        if (EO !== this.toastEl || OO && EO) {
          this.toastEl = EO;
          const OO = null === EO || void 0 === EO ? void 0 : EO.getBoundingClientRect();
          this.toast = OO && OO.width > 0 && OO.height > 0 ? {
            left: OO.left,
            top: OO.top,
            right: OO.right,
            bottom: OO.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(OO, yO, EO) {
        var kO;
        const LO = this.anchorOf(OO);
        if (!LO) return 0;
        const zO = LO.x + EO + (null !== (kO = this.labelOffsets.get(OO)) && void 0 !== kO ? kO : 0),
          {
            halfWidth: nO,
            labelled: dO
          } = this.extentOf(OO),
          BO = LO.y + this.em * (dO ? 6.2 : 3);
        return BO < yO.top - 6 || zO + nO < yO.left - 6 || zO - nO > yO.right + 6 ? 0 : yO.top - 6 - BO
      }
      watch(OO) {
        var yO, EO;
        this.tracker && this.sizes.unobserve(this.tracker), null === (yO = this.hud) || void 0 === yO || yO.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = OO, this.hud = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.closest(".Baf2QuestHud")) && void 0 !== EO ? EO : null, this.box = null, this.boxStale = !0, OO && this.sizes.observe(OO), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(OO, yO) {
        var EO;
        const kO = this.anchorOf(OO);
        if (!kO) return 0;
        const {
          y: LO
        } = kO, zO = kO.x + (null !== (EO = this.labelOffsets.get(OO)) && void 0 !== EO ? EO : 0), nO = this.em, {
          halfWidth: dO,
          labelled: BO
        } = this.extentOf(OO), HO = LO - nO, QO = zO + dO;
        return LO + nO * (BO ? 6.2 : 3) < yO.top || HO > yO.bottom || QO < yO.left - 6 || zO - dO > yO.right ? 0 : Math.max(yO.left - 6 - QO, 6 - (zO - dO))
      }
      shiftOnScreen(OO) {
        var yO;
        const EO = this.anchorOf(OO);
        if (!EO) return 0;
        const {
          halfWidth: kO
        } = this.extentOf(OO), LO = EO.x + (null !== (yO = this.labelOffsets.get(OO)) && void 0 !== yO ? yO : 0), zO = LO + kO - (this.innerWidth - 6);
        return zO > 0 ? -zO : Math.max(0, 6 - (LO - kO))
      }
      runLabelAside(OO, yO) {
        var EO;
        let kO = null;
        for (let nO = 0; nO < OO.children.length; nO++) OO.children[nO].classList.contains("DirectionArrowLabel") && (kO = OO.children[nO]);
        if (!kO) return 0;
        const LO = OO.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(OO) : null,
          zO = (LO && this.api ? this.side.sideOf(this.api, {
            x: LO.x / this.innerWidth * 100,
            y: LO.y / this.innerHeight * 100
          }, yO, this.project) : 0) * this.halfWidthOf(kO);
        return zO !== (null !== (EO = this.sideLabels.get(kO)) && void 0 !== EO ? EO : 0) && (kO.style.transform = 0 === zO ? "" : `translateX(-50%) translateX(${zO}px)`, 0 === zO ? this.sideLabels.delete(kO) : this.sideLabels.set(kO, zO)), zO
      }
      extentOf(OO) {
        let yO = this.em,
          EO = !1;
        for (let kO = 0; kO < OO.children.length; kO++) {
          const LO = OO.children[kO],
            zO = LO.classList.contains("DirectionArrowLabel");
          EO ||= zO, (zO || LO.classList.contains("DirectionArrowDistance")) && (yO = Math.max(yO, this.halfWidthOf(LO)))
        }
        return {
          halfWidth: yO,
          labelled: EO
        }
      }
      halfWidthOf(OO) {
        let yO = this.halfWidths.get(OO);
        return void 0 === yO && (yO = OO.offsetWidth / 2, this.halfWidths.set(OO, yO), this.sizes.observe(OO), this.labels.add(OO)), yO
      }
      forgetGoneLabels() {
        for (const OO of this.labels) OO.isConnected || (this.sizes.unobserve(OO), this.halfWidths.delete(OO), this.labels.delete(OO))
      }
      anchorOf(OO) {
        const yO = OO.style.translate,
          EO = this.anchors.get(OO);
        if (EO && EO.translate === yO && EO.innerWidth === this.innerWidth && EO.innerHeight === this.innerHeight) return EO;
        const kO = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(yO);
        if (!kO) return null;
        const LO = {
          translate: yO,
          x: parseFloat(kO[1]) / 100 * this.innerWidth,
          y: parseFloat(kO[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(OO, LO), LO
      }
    }
    const mD = "Baf2ArrowText";

    function jD(OO, yO) {
      const EO = OO.rows.find((OO => OO.current));
      return mO(OO.tutorial) && null !== EO && void 0 !== EO && EO.item && sL(EO) && ZO(EO.item).includes(yO) ? EO.item : null
    }
    const sD = new class {
      constructor(OO) {
        this.select = OO, this.picks = new Map
      }
      open(OO, yO, EO) {
        const kO = jD(yO, OO);
        null !== kO && this.nt(OO, kO, EO)
      }
      follow(OO, yO) {
        if (dO())
          for (const [EO, {
              item: kO,
              had: LO
            }] of this.picks) {
            const zO = jD(OO, EO);
            zO !== kO && (null !== zO && yO(kO) > LO ? this.nt(EO, zO, yO) : this.picks.delete(EO))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      nt(OO, yO, EO) {
        this.picks.set(OO, {
          item: yO,
          had: EO(yO)
        }), this.select(OO, yO)
      }
    }(cL.p);

    function oD(OO) {
      return yO => {
        let EO = 0;
        for (const kO of OO.getInventoryItems())(null === kO || void 0 === kO ? void 0 : kO.name) === yO && (EO += null === kO.amount ? 1 : Math.max(kO.amount, 0));
        return EO
      }
    }

    function iD(OO, yO, EO, kO) {
      var LO;
      OO.getClientOption(yO, "canCraft") && "inventory" !== (null === (LO = dL.c.topDialog()) || void 0 === LO ? void 0 : LO.menu) && (sD.open(EO, kO.get(), oD(OO)), dL.c.toggleDialog("inventory", EO))
    }
    let lD = null,
      TD = !1;

    function uD(OO) {
      const yO = (0, Bz.b)();
      OO === lD && yO === TD || (lD = OO, TD = yO, (0, cL.r)(function(OO, yO) {
        const EO = new Map;
        for (let kO = OO + 1; kO <= LO.length; kO++) {
          const LO = pz(kO, OO, yO);
          if (LO)
            for (const yO of DO(kO).unlocks) EO.set(yO, {
              ...LO,
              stepsAway: kO - OO
            })
        }
        return EO
      }(OO, yO)))
    }

    function qD() {
      return (0, cL.t)(Jz(Object.keys(GO), Fz)), () => {
        (0, cL.t)([])
      }
    }

    function xD(OO, yO, EO) {
      var kO, LO;
      const zO = OO.getTargetedBlock();
      if (!zO || ! function(OO, yO, EO) {
          if ("Chest" !== yO) return !1;
          const kO = OO.split("|")[0];
          if (!My(kO) || 0 === fy[kO].outputSlots.length) return !1;
          const LO = kb(OO);
          return EO[0] === LO[0] && EO[1] === LO[1] && EO[2] === LO[2]
        }(EO, null === (kO = OO.fY(yO)) || void 0 === kO ? void 0 : kO.name, zO.normal)) return !1;
      const [nO, dO, BO] = zO.bt, HO = OO.getBlockId(nO, dO, BO);
      return 0 === HO || !0 === (null === (LO = JO.h[HO]) || void 0 === LO ? void 0 : LO.canBePlacedOver)
    }
    var ND = EO(12277);
    const ID = new Set(zE.b);
    class YD {
      constructor(OO) {
        this.toasts = OO, this.lastAt = -1 / 0
      }
      onAltAction(OO, yO, EO) {
        const kO = OO.getTargetedBlock();
        if (!kO || function(OO) {
            const yO = OO.split("|")[0];
            return My(yO) || null !== tk(yO) || FO(yO) || zE.b.includes(yO)
          }(EO) && !ID.has(EO.split("|")[0])) return;
        const LO = OO.fY(yO);
        if (!LO || !ID.has(LO.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const zO = LO.typeObj.id,
          [nO, dO, BO] = kO.bt,
          HO = OO.getBlockId(nO, dO, BO),
          QO = JO.h[HO];
        (0 === HO || null !== QO && void 0 !== QO && QO.kV || null !== QO && void 0 !== QO && QO.canBePlacedOver) && OO.isSolidToPlayerBlockId(zO) && OO.canModifyBlockAt(nO, dO, BO) && OO.EEO(nO, dO, BO, zO) && !OO.EEO(nO, dO, BO, zO, yO) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, YO.ad)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, YO.v.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class XD {
      constructor(OO) {
        this.show = OO, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(OO, yO, EO) {
        var kO;
        if (!yO) return this.started = null, void this.gatedThisHold.clear();
        if (!OO) return void(this.started = null);
        const LO = `${OO.x},${OO.y},${OO.z},${OO.held}`;
        if (LO === this.started) return;
        this.started = LO;
        const zO = Gk(OO.y) ? qb(OO.block, OO.held, OO.level) : null;
        if (null === zO || this.gatedThisHold.has(LO)) return;
        this.gatedThisHold.add(LO);
        const nO = OO.block.split("|")[0];
        EO - (null !== (kO = this.hintedAt.get(nO)) && void 0 !== kO ? kO : -1 / 0) < 5e3 || (this.hintedAt.set(nO, EO), this.show({
          baf2ToastText: xb(zO, OO.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var aD = EO(32);

    function CD(OO, yO) {
      const EO = [...OO.baf2CoreBankPaused];
      for (const [LO] of OO.baf2CoreBanked) EO.push(LO);
      for (const nO of LO) {
        for (const {
            item: OO
          }
          of nO.cost) EO.push(OO);
        for (const OO of nO.newDeposits) EO.push(OO.block);
        for (const OO of nO.unlocks) EO.push(OO, vO(OO));
        nO.reward && EO.push(nO.reward);
        for (const {
            item: OO
          }
          of null !== (kO = null === (zO = nO.charge) || void 0 === zO ? void 0 : zO.items) && void 0 !== kO ? kO : []) {
          var kO, zO;
          EO.push(OO)
        }
      }
      return {
        message: OO,
        itemNames: yO([...new Set(EO)])
      }
    }
    const PD = "baf2MultiblockGuide";
    const rD = new Map;
    const WD = function(OO, yO, EO, LO) {
      let {
        localPlayerId: zO
      } = LO;
      const nO = new Sn,
        dO = new uV,
        HO = new aV,
        QO = new YV(HO),
        hO = (OO, yO) => {
          yO ? QO.observe(OO) : QO.unobserve(OO)
        },
        VO = new IV,
        tO = new PV(hO),
        gO = OO => tO.covers(OO),
        wO = new Vt;
      let bO;
      const DO = new bn(((OO, yO) => {
          bO.sendMessageToServer(OO, yO)
        })),
        UO = () => {
          DO.send("baf2QuestBookRequest", null)
        },
        KO = OO => {
          DO.send(jO, OO)
        },
        cO = OO => function(OO, yO, EO) {
          const kO = {};
          for (const LO of EO) {
            let EO = rD.get(LO);
            void 0 === EO && (EO = OO.getItemStat(yO, LO, "displayName"), rD.set(LO, EO)), kO[LO] = EO
          }
          return kO
        }(bO, zO, OO),
        fO = new vL(UO),
        GO = new vt((() => zL.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        ZO = new nQ(DO, fO, GO),
        vO = new st,
        pO = new YD(GO),
        mO = new XD((OO => {
          GO.show(OO, OO.baf2ToastMs)
        })),
        oO = new It(hO),
        iO = new Vb(oO),
        lO = new Bn,
        TO = new lb,
        uO = new Tn,
        qO = new At({
          read: () => !1 !== aD.i.getItem(PD),
          write: OO => {
            aD.i.setItem(PD, OO)
          }
        }),
        xO = new Kg(qO),
        NO = new fg(qO),
        IO = new ag(qO, (OO => function(OO, yO) {
          const EO = ld(yO.w, yO.h, yO.d),
            kO = new Uint8Array(EO);
          for (let LO = 0; LO < EO; LO++) {
            const EO = wg(OO, IE(yO, CE(yO, LO)));
            kO[LO] = null === EO ? 0 : md(EO)
          }
          return kO
        }(bO, OO)), KO),
        aO = new Cg(qO, KO),
        CO = new Yg,
        PO = (OO, yO) => {
          let [EO, kO, LO] = OO;
          CO.answered(yO) || GO.show({
            baf2ToastText: [(0, YO.ad)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: EO,
                h: kO,
                d: LO
              }
            }, YO.v.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      IO.onSizeNotTaken(PO), aO.onSizeNotTaken(PO);
      const rO = new Ag,
        WO = new mw(qO),
        SO = new sw,
        MO = new Xw(SO),
        Oy = new yb,
        Ey = new tb,
        ky = new fb(Ey),
        Ly = new ib(Ey),
        dy = Ey.lookSource(),
        By = new Ab({
          handles: OO => dy.handles(OO) || OO === XO,
          line: (OO, yO) => OO === XO ? function(OO, yO, EO) {
            var kO;
            const LO = eO(null === (kO = yO.at(EO)) || void 0 === kO ? void 0 : kO.item);
            return null === LO ? {
              key: `${Pb}lookFarmEmpty`
            } : {
              key: OO.blockIdToBlockName(OO.getBlockId(EO[0], EO[1], EO[2])).endsWith("|Running") ? `${Pb}lookFarmRunning` : `${Pb}lookFarmWaiting`,
              keys: {
                mob: AO(LO)
              }
            }
          }(bO, oO, yO) : dy.line(OO, yO),
          version: () => dy.version() + oO.version()
        }, (OO => Zg(qO.all(), OO, (OO => wg(bO, OO)))), (() => fO.get().tier)),
        Hy = new tw,
        Qy = new HD,
        Vy = new wD,
        ty = wD.blade(),
        gy = new fD,
        wy = new lt,
        by = new pD,
        Uy = new RD,
        Ry = new UD;
      let Ky = -1 / 0,
        cy = -1 / 0,
        Fy = -1 / 0;
      const Gy = () => {
          DO.send(yy, {
            baf2IslandsAction: "close"
          }), Fy = Date.now()
        },
        Zy = [];

      function vy(OO) {
        var yO, EO, kO, LO, zO, nO, BO;
        "core" === (null === (yO = dO.get()) || void 0 === yO ? void 0 : yO.kind) && "core" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && DO.send(RO, {
          baf2CoreAction: "close"
        }), "power" === (null === (EO = dO.get()) || void 0 === EO ? void 0 : EO.kind) && "power" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && DO.send("baf2PowerClose", null), "water" === (null === (kO = dO.get()) || void 0 === kO ? void 0 : kO.kind) && "water" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && DO.send(zy.x, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (LO = dO.get()) || void 0 === LO ? void 0 : LO.kind) && "terminal" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && DO.send(ny, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (zO = dO.get()) || void 0 === zO ? void 0 : zO.kind) && "islands" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && Gy();
        const HO = Ey.getStatus();
        "collider" === (null === (nO = dO.get()) || void 0 === nO ? void 0 : nO.kind) && "collider" !== (null === OO || void 0 === OO ? void 0 : OO.kind) && HO && DO.send(hy, {
          baf2ColAt: HO.baf2ColAt,
          baf2ColAction: "close"
        });
        const QO = OO => "reactor" === OO || "battery" === OO;
        if (QO(null === (BO = dO.get()) || void 0 === BO ? void 0 : BO.kind) && !QO(null === OO || void 0 === OO ? void 0 : OO.kind)) {
          var hO, VO, tO;
          const OO = "reactor" === (null === (hO = dO.get()) || void 0 === hO ? void 0 : hO.kind) ? null === (VO = IO.get()) || void 0 === VO ? void 0 : VO.status.baf2RxAt : null === (tO = aO.get()) || void 0 === tO ? void 0 : tO.status.baf2BatAt;
          OO && KO(sO(OO, "close"))
        }
        "quests" === (null === OO || void 0 === OO ? void 0 : OO.kind) && UO(), dO.set(OO), null === OO && vO.release()
      }

      function Jy() {
        (0, LL.k)(), vy(null)
      }
      let py = new Set,
        my = !1;
      const jy = {
        onCreate: OO => {
          bO = OO, bO.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const yO of Dy) {
            const OO = fy[yO].inputSlots ? td(nO) : Qd(yO, nO, lO, DO);
            Zy.push((0, EL.h)(yO, OO))
          }
          Zy.push((0, LL.S)((0, kO.createElement)(kO.Fragment, null, (0, kO.createElement)(AV, {
            controller: tO
          }), (0, kO.createElement)(Ct, {
            store: oO
          }), (0, kO.createElement)(Mb, {
            store: By
          }), (0, kO.createElement)(Gt, {
            store: fO
          }), (0, kO.createElement)(mt, {
            store: GO
          }), (0, kO.createElement)(ot, {
            store: vO
          }), (0, kO.createElement)(ut, {
            store: wy
          }), (0, kO.createElement)(Wg, {
            store: rO
          }), (0, kO.createElement)(ow, {
            store: SO
          })), {
            content: (0, kO.createElement)(qV, {
              requests: DO,
              store: dO,
              power: lO,
              water: uO,
              reactor: IO,
              battery: aO,
              collider: Ey,
              terminal: TO,
              quests: fO,
              tutorial: ZO,
              close: LL.l,
              leave: () => {
                vO.dropHeld(), (0, LL.k)()
              },
              askIslands: () => {
                Fy = -1 / 0, Ky = Date.now(), DO.send(yy, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, LL.k)(), dL.c.openPage(yE.m.SOCIAL)
              },
              showCore: OO => {
                vy({
                  kind: "core",
                  core: OO
                }), DO.send(RO, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              vy(null)
            }
          })), Zy.push((0, kL.o)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              vy({
                kind: "quests"
              }), (0, LL.D)()
            }
          })), Zy.push(function(OO, yO) {
            let EO = null,
              kO = () => {};
            const LO = yO => {
              var LO;
              let {
                tutorial: zO,
                tutorialKnown: nO
              } = yO;
              (null === (LO = EO) || void 0 === LO ? void 0 : LO.tutorial) === zO && EO.tutorialKnown === nO || (EO = {
                tutorial: zO,
                tutorialKnown: nO
              }, kO = (0, kL.o)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: LQ[zO],
                icon: {
                  kind: "icon",
                  name: kQ[zO]
                },
                iconOnly: !0,
                disabled: !nO,
                className: "Baf2TutorialButton",
                onClick: () => {
                  OO.next()
                }
              }))
            };
            LO(yO.get());
            const zO = KL.l.subscribe(fL, LO);
            return () => {
              KL.l.unsubscribe(zO), kO()
            }
          }(ZO, fO)), my = !1, Zy.push((0, Bz.g)((() => {
            null !== lD && uD(lD)
          }))), Zy.push(qD()), Zy.push(IL()), Zy.push(function(OO) {
            const yO = oD(OO),
              EO = KL.l.subscribe(fL, (OO => {
                sD.follow(OO, yO)
              }));
            return () => {
              KL.l.unsubscribe(EO), sD.clear()
            }
          }(bO)), Zy.push(function() {
            const OO = document.documentElement,
              yO = (0, gt.b)(".InvenBodyRight", [], (() => {
                const yO = document.querySelector(".InvenBodyRight");
                yO && OO.style.setProperty("--baf2-backpack-width", `${yO.offsetWidth}px`)
              }));
            return () => {
              yO(), OO.style.removeProperty("--baf2-backpack-width")
            }
          }()), Zy.push(function() {
            const OO = document.documentElement;
            return OO.classList.add(mD), () => {
              OO.classList.remove(mD)
            }
          }()), Zy.push((() => {
            QO.dispose(), HO.dispose()
          })), wO.start(bO), Zy.push((() => {
            wO.dispose(), gy.dispose(), iO.dispose()
          }))
        },
        onClose: () => {
          (0, cL.s)([]), xL = null, qL = new Set, lD = null, (0, cL.r)(new Map), rD.clear();
          for (const OO of Zy) OO();
          fO.dispose(), By.dispose(), GO.dispose(), vO.dispose(), Hy.dispose(), Qy.dispose(bO), xO.dispose(bO), NO.dispose(bO), WO.dispose(bO), MO.dispose(bO), SO.dispose(), Oy.dispose(), qO.dispose(), IO.dispose(), aO.dispose(), rO.dispose(), Vy.dispose(), ty.dispose(), wy.dispose(), ky.dispose(bO), Ly.dispose(bO), Ey.dispose(), by.dispose()
        },
        onAfterRender: (OO, yO) => {
          var EO, kO, LO;
          try {
            wO.onAfterRender(yO)
          } catch (HO) {
            console.error("Error drawing BAF2 belt items", HO)
          }
          try {
            gy.onAfterRender(bO, zO)
          } catch (HO) {
            console.error("Error drawing BAF2 jet flames", HO)
          }
          my || (my = !0, DO.send("baf2ClientReady", null));
          const nO = bO.getPositionView(zO);
          tO.onAfterRender(yO, nO, VO), oO.onAfterRender(yO, nO, VO, gO), QO.run(VO), Hy.onAfterRender(bO, nO), Qy.onAfterRender(bO, nO), iO.onAfterRender(bO, nO), xO.onAfterRender(bO, nO), NO.onAfterRender(bO, zO, nO), WO.onAfterRender(bO, zO, nO), MO.onAfterRender(bO, zO), Oy.onAfterRender(bO, nO), fO.onPlayerY(nO[1]), ky.onAfterRender(bO), Ly.onAfterRender(bO, zO, nO);
          const BO = bO.getTargetedBlock();
          By.onAfterRender(bO, zO, null !== (EO = null === BO || void 0 === BO ? void 0 : BO.BX) && void 0 !== EO ? EO : 0, null !== (kO = null === BO || void 0 === BO ? void 0 : BO.position) && void 0 !== kO ? kO : null), by.onAfterRender(bO, yO), mO.onMining(function(OO, yO) {
            var EO, kO;
            const LO = OO.getMiningBlock();
            if (!LO) return null;
            const zO = (0, JO.g)(OO.getBlockId(LO[0], LO[1], LO[2])),
              nO = null !== (EO = null === (kO = OO.fY(yO)) || void 0 === kO ? void 0 : kO.name) && void 0 !== EO ? EO : null,
              dO = OO.getItemStat(yO, zO.split("|")[0], "harvestLevel");
            return {
              block: zO,
              x: LO[0],
              y: LO[1],
              z: LO[2],
              held: nO,
              level: dO
            }
          }(bO, zO), bO.isMining(), performance.now()), "dropMap" === (null === (LO = dO.get()) || void 0 === LO ? void 0 : LO.kind) && Gk(nO[1]) && Jy()
        },
        onPlayerChangeBlock: (OO, yO, EO, kO, LO, nO) => {
          OO === zO && function(OO, yO, EO, kO, LO, zO, nO) {
            const dO = DD(zO, nO, OO.isPlayerCrouching(yO));
            if (null === dO) return;
            if (OO.HV(EO, kO, LO, dO), !OO.getClientOption(yO, "canPickUpItems")) return;
            const BO = Ay[dO.split("|")[0]];
            var HO, QO, hO;
            void 0 !== BO && (HO = OO.getInventoryItems(), QO = BO, hO = et.i.maxItemStackSize, OO.getInventoryFreeSlotCount(yO) > 0 || HO.some((OO => null !== OO && OO.name === QO && null !== OO.amount && OO.amount < hO))) && OO.playSound(yO, (0, ND.g)("pickUp"), .5, 1)
          }(bO, OO, yO, EO, kO, LO, nO)
        },
        onPlayerAltAction: (OO, yO, EO, kO, LO) => {
          var nO, dO;
          if (!bO.getClientOption(zO, "canPickUpItems")) return;
          const BO = null !== (nO = null === (dO = bO.fY(zO)) || void 0 === dO ? void 0 : dO.name) && void 0 !== nO ? nO : null,
            HO = function(OO, yO) {
              const EO = OO.split("|")[0];
              return FO(EO) && yO !== Pk && "Sky Pack" !== yO ? EO : null
            }(LO, BO);
          if (null !== HO) return void(Uy.tap(HO, performance.now()) && iD(bO, zO, HO, fO));
          if (!pk(BO)) return;
          const QO = Ry.isNewPress(performance.now()),
            hO = function(OO, yO, EO) {
              return !pk(yO) || EO ? null : xk(OO)
            }(LO, BO, bO.isPlayerCrouching(zO));
          null !== hO && QO && bO.HV(yO, EO, kO, hO)
        },
        onPlayerAttemptAltAction: (OO, yO, EO, kO, LO) => {
          if (function(OO, yO, EO, kO, LO) {
              "Workbench" === kO.split("|")[0] && OO.getClientOption(EO, "canCraft") && (sD.open("Workbench", LO.get(), oD(OO)), yO.send("baf2WorkbenchOpened", null))
            }(bO, DO, zO, LO, fO), xD(bO, zO, LO)) return "preventAction";
          pO.onAltAction(bO, zO, LO)
        },
        onReceivedMessageFromServer: (OO, yO) => {
          if ("baf2MachineStatus" === OO) {
            var EO, kO, LO, HO, QO, hO, VO, gO, UO, RO, KO, FO, ZO, JO, pO, mO;
            const OO = yO,
              zO = OO.baf2MachineTaught;
            nO.set(OO.baf2MachinePos, {
              status: OO.baf2MachineStatus,
              power: null !== (EO = OO.baf2MachinePower) && void 0 !== EO ? EO : null,
              opLeftMs: null !== (kO = OO.baf2MachineOpLeftMs) && void 0 !== kO ? kO : null,
              dug: OO.baf2MachineYield ? {
                item: OO.baf2MachineYield,
                name: cO([OO.baf2MachineYield])[OO.baf2MachineYield]
              } : null,
              powerCap: null !== (LO = OO.baf2MachinePowerCap) && void 0 !== LO ? LO : null,
              powerRates: null !== (HO = OO.baf2MachinePowerRates) && void 0 !== HO ? HO : null,
              coupled: !0 === OO.baf2MachineCoupled,
              couplerLevel: null !== (QO = OO.baf2MachineCoupler) && void 0 !== QO ? QO : 1,
              taught: zO,
              taughtName: zO ? cO([zO])[zO] : null,
              tier: null !== (hO = OO.baf2MachineTier) && void 0 !== hO ? hO : null,
              input: null !== (VO = OO.baf2MachineInput) && void 0 !== VO ? VO : null,
              inertCoupler: null !== (gO = OO.baf2MachineInertCoupler) && void 0 !== gO ? gO : null,
              inputShort: null !== (UO = OO.baf2MachineInputShort) && void 0 !== UO ? UO : null,
              field: null !== (RO = OO.baf2MachineField) && void 0 !== RO ? RO : null,
              noSeeds: !0 === OO.baf2MachineNoSeeds,
              fuelFed: !0 === OO.baf2MachineFuelFed,
              fuelFeeds: !0 === OO.baf2MachineFuelFeeds,
              coreFull: !0 === OO.baf2MachineCoreFull,
              waterUnpowered: !0 === OO.baf2MachineWaterUnpowered,
              powerShort: !0 === OO.baf2MachinePowerShort,
              powerWait: !0 === OO.baf2MachinePowerWait,
              reactorPowered: !0 === OO.baf2MachineReactorPowered,
              fuelLeftMs: null !== (KO = OO.baf2MachineFuelLeftMs) && void 0 !== KO ? KO : null,
              burning: null !== (FO = OO.baf2MachineBurning) && void 0 !== FO ? FO : null,
              fuelKeep: null !== (ZO = OO.baf2MachineFuelKeep) && void 0 !== ZO ? ZO : null,
              water: null !== (JO = OO.baf2MachineWater) && void 0 !== JO ? JO : null,
              farm: null !== (pO = OO.baf2MachineFarm) && void 0 !== pO ? pO : null,
              cryo: null !== (mO = OO.baf2MachineCryo) && void 0 !== mO ? mO : null
            })
          } else if ("baf2StationOpen" === OO) {
            const OO = yO.baf2Station;
            Uy.consumeServerOpen(OO, performance.now()) || iD(bO, zO, OO, fO)
          } else if ("baf2Power" === OO) {
            const OO = yO;
            lO.set(OO), OO.baf2PowerOpen && (vy({
              kind: "power"
            }), (0, LL.D)())
          } else if (OO === zy.t) {
            const OO = yO;
            uO.set(OO), OO.baf2WaterOpen && (vy({
              kind: "water"
            }), (0, LL.D)())
          } else if ("baf2RxPlans" === OO) {
            var jO, sO, iO;
            const OO = yO;
            qO.LV(OO);
            const EO = new Set(OO.baf2RxPlanList.map((OO => {
              let [yO, EO, kO] = OO;
              return `${yO},${EO},${kO}`
            })));
            rO.retain(EO);
            const kO = null === (jO = dO.get()) || void 0 === jO ? void 0 : jO.kind,
              LO = "reactor" === kO ? null === (sO = IO.get()) || void 0 === sO ? void 0 : sO.status.baf2RxAt : "battery" === kO ? null === (iO = aO.get()) || void 0 === iO ? void 0 : iO.status.baf2BatAt : void 0;
            LO && py.has(LO.join(",")) && !EO.has(LO.join(",")) && Jy(), py = EO
          } else if ("baf2RxStatus" === OO) {
            const OO = yO;
            IO.set(OO), OO.baf2RxOpen && (vy({
              kind: "reactor"
            }), (0, LL.D)())
          } else if ("baf2BatStatus" === OO) {
            const OO = yO;
            aO.set(OO), OO.baf2BatOpen && (vy({
              kind: "battery"
            }), (0, LL.D)())
          } else if ("baf2RxAlarm" === OO) rO.LV(yO);
          else if ("baf2Bomb" === OO) SO.LV(yO, bO.getPositionView(zO));
          else if ("baf2Fallout" === OO) Oy.LV(yO);
          else if ("baf2ColBeams" === OO) Ey.onBeams(yO);
          else if ("baf2ColStatus" === OO) {
            const OO = yO;
            var xO, NO;
            if (Ey.onStatus(OO), OO.baf2ColOpen) Ey.onOpen(null !== (xO = null === (NO = bO.fY(zO)) || void 0 === NO ? void 0 : NO.name) && void 0 !== xO ? xO : null), vy({
              kind: "collider"
            }), (0, LL.D)()
          } else if ("baf2Terminal" === OO) {
            const OO = yO;
            var YO;
            if (TO.apply(OO)) OO.baf2TermReset && (vy({
              kind: "terminal"
            }), (0, LL.D)());
            else "terminal" === (null === (YO = dO.get()) || void 0 === YO ? void 0 : YO.kind) && (dO.set(null), (0, LL.k)())
          } else if ("baf2Core" === OO) {
            var XO;
            const OO = yO;
            if (BO(!0 === OO.baf2CoreNuclear), function(OO, yO) {
                return "core" === (null === OO || void 0 === OO ? void 0 : OO.kind) && yO.baf2CoreTier > OO.core.message.baf2CoreTier
              }(dO.get(), OO)) return void(0, LL.k)();
            if (OO.baf2CoreRefresh && "core" !== (null === (XO = dO.get()) || void 0 === XO ? void 0 : XO.kind)) return;
            vy({
              kind: "core",
              core: CD(OO, cO)
            }), OO.baf2CoreRefresh || (0, LL.D)()
          } else if ("baf2WrenchUndo" === OO) {
            const {
              baf2WrenchPos: OO,
              baf2WrenchBlock: EO
            } = yO;
            bO.HV(OO[0], OO[1], OO[2], EO)
          } else if ("baf2Toast" === OO) {
            const OO = yO;
            CO.heard(performance.now(), OO.baf2ToastMs), GO.show(OO)
          } else if ("baf2Area" === OO) vO.arrive(yO, null !== dO.get());
          else if ("baf2Quest" === OO) {
            const OO = yO;
            BO(!0 === OO.baf2QuestNuclear), fO.set(OO, function(OO, yO) {
              var EO, kO, LO, zO, nO;
              const dO = [];
              for (const [, , QO, , , , , , hO, VO] of OO.baf2QuestSteps) null !== QO && dO.push(QO), dO.push(...null !== hO && void 0 !== hO ? hO : [], ...null !== VO && void 0 !== VO ? VO : []);
              OO.baf2QuestReward && dO.push(OO.baf2QuestReward);
              const BO = null === (EO = OO.baf2QuestSide) || void 0 === EO ? void 0 : EO[2][2];
              BO && dO.push(BO), dO.push(...null !== (kO = null === (LO = OO.baf2QuestSide) || void 0 === LO ? void 0 : LO[2][8]) && void 0 !== kO ? kO : [], ...null !== (zO = null === (nO = OO.baf2QuestSide) || void 0 === nO ? void 0 : nO[2][9]) && void 0 !== zO ? zO : []);
              for (const [QO] of null !== (HO = OO.baf2QuestAlso) && void 0 !== HO ? HO : []) {
                var HO;
                dO.push(QO)
              }
              return yO(dO)
            }(OO, cO)), uD(OO.baf2QuestTier)
          } else if ("baf2Route" === OO) ! function(OO, yO) {
            let {
              baf2RouteCells: EO,
              baf2RouteInto: kO
            } = yO;
            0 !== EO.length && kO ? OO.setRouteChevrons({
              cells: EO.map(((OO, yO) => {
                const [LO, , zO] = function(OO, yO, EO) {
                  const kO = EO + 1 < OO.length ? OO[EO + 1] : yO;
                  return [kO[0] - OO[EO][0], 0, kO[2] - OO[EO][2]]
                }(EO, kO, yO);
                return {
                  pos: OO,
                  way: [LO, zO]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : OO.setRouteChevrons(null)
          }(bO, yO);
          else if ("baf2QuestBook" === OO) fO.setBook(yO);
          else if ("baf2Stalls" === OO) tO.set(yO.baf2StallCells);
          else if (OO === zE.k) wO.onMoves(yO);
          else if (OO === zE.g) wO.onLines(yO);
          else if ("baf2Labels" === OO) oO.LV(yO);
          else if ("baf2DropMap" === OO) vy({
            kind: "dropMap",
            dropMap: yO
          }), (0, LL.D)();
          else if ("baf2Islands" === OO) {
            var PO, WO;
            const OO = yO;
            if (DO.syncIslandEdits(OO.baf2IslandsAnswered), !OO.baf2IslandsOpen && "islands" !== (null === (PO = dO.get()) || void 0 === PO ? void 0 : PO.kind)) return;
            if (OO.baf2IslandsOpen) {
              var AO, eO;
              const yO = dL.c.stack(),
                EO = "other" !== (Qy = {
                  askedAtMs: Ky,
                  reaskedAtMs: cy,
                  nowMs: Date.now(),
                  panel: null !== (AO = null === (eO = dO.get()) || void 0 === eO ? void 0 : eO.kind) && void 0 !== AO ? AO : null,
                  inGameMenu: (0, BL.r)(yO),
                  everythingMenu: (0, BL.l)(yO, yE.m.SHOP) ? "shop" : (0, BL.h)(yO) ? "other" : null,
                  focusInvite: void 0 !== OO.baf2IslandsFocusInvite
                }).everythingMenu && (!!Qy.focusInvite || "islands" === Qy.panel && "clientGame" === Qy.inGameMenu || !(Qy.nowMs - Qy.reaskedAtMs < FL.e) && (Qy.nowMs - Qy.askedAtMs < FL.e ? "core" === Qy.panel && "clientGame" === Qy.inGameMenu && null === Qy.everythingMenu : "shop" === Qy.everythingMenu || null === Qy.inGameMenu));
              if (Ky = -1 / 0, cy = -1 / 0, !EO) return void Gy()
            }
            const EO = (ny = OO.baf2IslandsOpen, dy = "islands" === (null === (WO = dO.get()) || void 0 === WO ? void 0 : WO.kind), By = Fy, Hy = Date.now(), ny && !dy && Hy - By < FL.e);
            var MO;
            if (vy({
                kind: "islands",
                islands: OO,
                arrivedAtMs: Date.now(),
                backToCore: tH(dO.get())
              }), EO && (Fy = -1 / 0, cy = Date.now(), DO.send(yy, {
                baf2IslandsAction: "open"
              })), OO.baf2IslandsOpen) "clientGame" !== (null === (MO = dL.c.topDialog()) || void 0 === MO ? void 0 : MO.menu) && (0, nL.i)(), (0, LL.D)()
          } else if ("baf2CoopTransfer" === OO) {
            var ky;
            const OO = yO;
            OO.baf2TransferOn ? (vy({
              kind: "transfer",
              transfer: OO,
              arrivedAtMs: Date.now()
            }), (0, LL.D)()) : "transfer" === (null === (ky = dO.get()) || void 0 === ky ? void 0 : ky.kind) && (0, LL.k)()
          } else if ("baf2IslandLeft" === OO) {
            var Ly;
            vO.dropHeld(), null !== dO.get() && Jy(), "inventory" === (null === (Ly = dL.c.topDialog()) || void 0 === Ly ? void 0 : Ly.menu) && (0, nL.i)()
          } else "baf2Arc" === OO ? Vy.LV(bO, yO) : "baf2Blade" === OO ? ty.onBlade(bO, yO) : "baf2JetFlame" === OO ? gy.LV(bO, yO) : "baf2GearPower" === OO && wy.LV(yO);
          var ny, dy, By, Hy, Qy
        }
      };
      return jy
    }
  },
  65306: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      h: () => dO
    });
    var kO = EO(404),
      LO = EO(38100),
      zO = EO(5807);

    function nO(OO) {
      const yO = (0, zO.b)(OO);
      return (0, kO.Db)(OO, void 0 === yO ? void 0 : (0, LO.displayNameOf)(yO))
    }

    function dO(OO, yO) {
      return OO(nO(yO))
    }
  },
  65329: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      const kO = new Set,
        LO = new ResizeObserver(EO),
        zO = () => {
          const yO = new Set(document.querySelectorAll(OO));
          let zO = !1;
          for (const OO of kO) yO.has(OO) || (LO.unobserve(OO), kO.delete(OO), zO = !0);
          for (const OO of yO) kO.has(OO) || (LO.observe(OO), nO.observe(OO, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), kO.add(OO));
          zO && EO()
        },
        nO = new MutationObserver((yO => {
          yO.some((OO => "attributes" === OO.type)) && EO(), yO.some((yO => function(OO, yO, EO) {
            if ("childList" !== OO.type) return !1;
            for (const kO of OO.addedNodes)
              if (kO instanceof Element && (kO.matches(yO) || kO.querySelector(yO))) return !0;
            for (const kO of OO.removedNodes)
              if (kO instanceof Element)
                for (const OO of EO)
                  if (kO.contains(OO)) return !0;
            return !1
          }(yO, OO, kO))) && zO()
        }));
      nO.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const dO of yO) LO.observe(dO);
      return window.addEventListener("resize", EO), zO(), EO(), () => {
        LO.disconnect(), nO.disconnect(), window.removeEventListener("resize", EO)
      }
    }
    EO.d(yO, {
      b: () => kO
    })
  },
  65312: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      f: () => dO,
      g: () => nO
    });
    var kO = EO(1079);
    const LO = "(max-height: 420px), (max-width: 650px)";

    function zO() {
      return (0, kO.e)(LO)
    }

    function nO(OO) {
      return (0, kO.j)(LO, OO)
    }

    function dO() {
      return (0, kO.i)(LO)
    }
  },
  44369: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO
    });
    var kO = EO(809),
      LO = EO(44161);
    const zO = 1.2,
      nO = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        wB: .5,
        kLO: !1
      },
      dO = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        wB: .5,
        kLO: !1
      },
      BO = {
        physicsBodyDimensions: {
          width: kO.i.eV,
          height: kO.i.Ot
        },
        hitBoxDimensions: {
          width: kO.i.eV + .4,
          height: kO.i.Ot + .6
        },
        eyeHeight: kO.i.Ot * kO.i.playerEyeToHeightRatio,
        rideHeight: kO.i.Ot - .3,
        wB: .5,
        kLO: !1
      },
      HO = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        wB: .5,
        kLO: !1
      },
      QO = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        wB: .5,
        kLO: !1
      },
      hO = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        wB: .5,
        kLO: !1
      },
      VO = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        wB: .5,
        kLO: !1
      },
      tO = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: kO.i.eV,
            height: kO.i.Ot
          },
          hitBoxDimensions: {
            width: kO.i.eV + .4,
            height: kO.i.Ot + .6
          },
          eyeHeight: kO.i.Ot * kO.i.playerEyeToHeightRatio,
          rideHeight: kO.i.Ot - .1,
          wB: LO.d.wB,
          kLO: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          wB: .5,
          kLO: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          wB: .5,
          kLO: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          wB: .5,
          kLO: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          wB: .5,
          kLO: !1
        },
        Camel: {
          modelScale: zO,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          wB: .5,
          kLO: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          wB: .5,
          kLO: !1
        },
        "Cave Golem": nO,
        "Draugr Zombie": {
          ...BO,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": BO,
        "Frost Golem": nO,
        "Frost Zombie": {
          ...BO,
          defaultPose: "zombie"
        },
        "Frost Skeleton": BO,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: kO.i.eV,
            height: kO.i.Ot
          },
          hitBoxDimensions: {
            width: kO.i.eV + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          wB: .5,
          kLO: !1
        },
        Wolf: HO,
        Bear: QO,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          wB: .5,
          kLO: !1
        },
        Stag: hO,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          wB: .5,
          kLO: !1
        },
        Gorilla: VO,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          wB: .5,
          kLO: !1
        },
        "Draugr Huntress": BO,
        "Magma Golem": nO,
        "Spirit Golem": nO,
        "Spirit Wolf": HO,
        "Spirit Bear": QO,
        "Spirit Stag": hO,
        "Spirit Gorilla": VO,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          wB: .5,
          kLO: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          wB: .5,
          kLO: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          wB: .5,
          kLO: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: kO.i.eV,
            height: kO.i.Ot
          },
          hitBoxDimensions: {
            width: kO.i.eV + .4,
            height: kO.i.Ot + .6
          },
          eyeHeight: kO.i.Ot * kO.i.playerEyeToHeightRatio,
          rideHeight: kO.i.Ot - .1,
          wB: .5,
          kLO: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          wB: .5,
          kLO: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: kO.i.eV,
            height: kO.i.Ot
          },
          hitBoxDimensions: {
            width: kO.i.eV + .4,
            height: kO.i.Ot + .6
          },
          eyeHeight: kO.i.Ot * kO.i.playerEyeToHeightRatio,
          rideHeight: kO.i.Ot - .1,
          wB: .5,
          kLO: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          wB: .5,
          kLO: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          wB: .5,
          kLO: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          wB: .5,
          kLO: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          wB: .5,
          kLO: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          wB: .5,
          kLO: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          wB: .5,
          kLO: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          wB: .5,
          kLO: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          wB: .5,
          kLO: !1
        },
        Zombie: {
          ...BO,
          defaultPose: "zombie"
        },
        Skeleton: BO,
        Mummy: {
          ...BO,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          wB: .5,
          kLO: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          wB: .5,
          kLO: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          wB: .5,
          kLO: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          wB: .5,
          kLO: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          wB: .5,
          kLO: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          wB: .5,
          kLO: !1
        },
        "Iron Guardian": dO,
        "Gold Guardian": dO,
        "Diamond Guardian": dO,
        "Moonstone Guardian": dO,
        "Iron Goofy Golem": dO,
        "Gold Goofy Golem": dO,
        "Diamond Goofy Golem": dO,
        "Moonstone Goofy Golem": dO,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          wB: .5,
          kLO: !1
        }
      };

    function gO(OO) {
      return tO[OO]
    }
  },
  44351: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => cO,
      E: () => KO,
      G: () => VO,
      I: () => wO,
      J: () => DO,
      L: () => LO,
      c: () => QO,
      f: () => BO,
      h: () => RO,
      j: () => HO,
      l: () => dO,
      m: () => nO,
      o: () => zO,
      p: () => tO,
      t: () => FO,
      x: () => fO
    });
    var kO = EO(12391);

    function LO(OO) {
      return Math.floor(OO).toLocaleString("en-US")
    }
    const zO = 2e3,
      nO = .005,
      dO = .001,
      BO = 2,
      HO = "Fluid Tank",
      QO = "Coolant Mixer",
      hO = 144;

    function VO(OO) {
      const yO = OO.split("|")[0];
      return (0, kO.m)(yO) ? yO === kO.e ? "cryo" : "water" : null
    }
    const tO = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      gO = 63;

    function wO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const EO = yO ? function(OO, yO, EO) {
        const kO = tO.findIndex((kO => {
          let [LO, zO, nO] = kO;
          return LO === OO && zO === yO && nO === EO
        }));
        return kO < 0 ? 0 : 1 << kO
      }(yO[0], yO[1], yO[2]) : 0;
      return "maker" === OO ? {
        kind: OO,
        faces: EO
      } : "user" === OO ? {
        kind: OO,
        faces: gO & ~EO
      } : {
        kind: OO,
        faces: gO
      }
    }

    function bO(OO) {
      return "pipe" === OO || "tank" === OO || "maker" === OO
    }

    function DO(OO, yO, EO) {
      return 0 !== (OO.faces & 1 << EO) && 0 !== (yO.faces & 1 << (1 ^ EO)) && (bO(OO.kind) || bO(yO.kind))
    }
    const UO = (OO, yO, EO, kO) => ({
        input: OO,
        inputAmount: kO,
        output: yO,
        outputAmount: EO
      }),
      RO = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [UO("Uranium Grit", "Uranium Pellet", 1, 12), UO("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [UO("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: hO,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function KO(OO, yO) {
      return 1e3 * (null !== yO && void 0 !== yO ? yO : 0) / OO.opMs
    }

    function cO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const EO = KO(RO["Coolant Mixer"], hO) * yO;
      return OO <= 0 ? 0 : Math.ceil(OO / EO - 1e-9)
    }
    const FO = "baf2Water",
      fO = "baf2WaterRequest"
  },
  41987: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    const kO = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  44345: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => ZO,
      h: () => KO,
      i: () => RO
    });
    var kO = EO(12305),
      LO = EO(12319),
      zO = EO(12391),
      nO = EO(44351),
      dO = EO(12378);
    const BO = (0, nO.I)("pipe"),
      HO = (0, nO.I)("tank"),
      QO = (0, nO.I)("port"),
      hO = "Reactor Port";

    function VO(OO, yO, EO) {
      const kO = new Set([zO.i, zO.e, hO, ...yO, ...EO, ...OO ? [nO.j] : []]);
      return {
        makers: new Set(yO),
        roots: kO
      }
    }
    const tO = {
        water: VO(!0, ["Condenser"], ["Centrifuge", "Synthesizer", nO.c]),
        cryo: VO(!1, [nO.c], [])
      },
      gO = new Set([...tO.water.roots, ...tO.cryo.roots]),
      wO = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      bO = LO.h.map((OO => wO[OO])),
      DO = bO.map((OO => {
        let [yO, EO, kO] = OO;
        return nO.p.findIndex((OO => {
          let [LO, zO, nO] = OO;
          return LO === yO && zO === EO && nO === kO
        }))
      }));

    function UO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const EO = kO.h[OO],
        LO = null === EO || void 0 === EO ? void 0 : EO.meta.rootName,
        VO = tO[yO];
      if (!LO || !VO.roots.has(LO)) return null;
      if ((0, zO.m)(LO)) return (0, nO.G)(EO.name) === yO ? BO : null;
      if (LO === nO.j) return HO;
      if (LO === hO) return EO.name.endsWith("|Water") ? QO : null;
      const [gO, wO] = dO.e[(EO.meta.rot || 1) - 1];
      return (0, nO.I)(VO.makers.has(LO) ? "maker" : "user", [-gO, 0, -wO])
    }

    function RO(OO, yO, EO, LO) {
      let zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: dO
      } = tO[zO];
      return bO.some(((HO, QO) => {
        var hO, VO;
        let [tO, gO, wO] = HO;
        const bO = OO(yO + tO, EO + gO, LO + wO),
          RO = UO(bO, zO);
        return null !== RO && dO.has(null !== (hO = null === (VO = kO.h[bO]) || void 0 === VO ? void 0 : VO.meta.rootName) && void 0 !== hO ? hO : "") && !(0, nO.J)(BO, RO, DO[QO])
      }))
    }

    function KO(OO) {
      const yO = kO.h[OO];
      return yO ? (0, nO.G)(yO.name) : null
    }
    let cO = null;

    function FO(OO) {
      if (!cO) {
        cO = new Map;
        for (const OO of ["water", "cryo"])
          for (let yO = 0; yO < 64; yO++)
            for (const EO of [!1, !0]) cO.set((0, zO.o)(OO, yO, EO), {
              kV: OO,
              mask: yO,
              full: EO
            })
      }
      return cO.get(OO)
    }
    const fO = new Map(Array.from({
      length: zO.j + 1
    }, ((OO, yO) => [(0, zO.r)(yO), yO])));

    function GO(OO, yO, EO, LO, zO, nO) {
      return bO.some(((dO, BO) => {
        var HO, QO, hO;
        let [VO, tO, gO] = dO;
        if (0 === (nO >> BO & 1)) return !1;
        const wO = null !== (HO = null === (QO = kO.h[OO(yO + VO, EO + tO, LO + gO)]) || void 0 === QO ? void 0 : QO.name) && void 0 !== HO ? HO : "",
          bO = FO(wO);
        return bO ? bO.kV === zO && bO.full : (null !== (hO = function(OO) {
          var yO;
          return null !== (yO = fO.get(OO)) && void 0 !== yO ? yO : null
        }(wO)) && void 0 !== hO ? hO : 0) > 0
      }))
    }
    class ZO {
      constructor() {
        this.reshapeOffsets = bO
      }
      handles(OO) {
        return null !== KO(OO)
      }
      affects(OO) {
        var yO, EO;
        return gO.has(null !== (yO = null === (EO = kO.h[OO]) || void 0 === EO ? void 0 : EO.meta.rootName) && void 0 !== yO ? yO : "")
      }
      placedBy(OO) {
        var yO;
        return (null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.meta.rootName) === zO.e ? zO.i : null
      }
      shape(OO, yO, EO, LO, dO, HO) {
        var QO, hO, VO;
        const tO = null !== (QO = null === (hO = kO.h[dO]) || void 0 === hO ? void 0 : hO.name) && void 0 !== QO ? QO : "",
          gO = HO || tO !== zO.i ? null !== (VO = (0, nO.G)(tO)) && void 0 !== VO ? VO : "water" : function(OO, yO, EO, kO) {
            return bO.some(((LO, zO) => {
              let [dO, HO, QO] = LO;
              const hO = UO(OO(yO + dO, EO + HO, kO + QO), "cryo");
              return null !== hO && "port" !== hO.kind && (0, nO.J)(BO, hO, DO[zO])
            })) ? "cryo" : "water"
          }(OO, yO, EO, LO),
          wO = function(OO, yO, EO, kO) {
            let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              zO = 0;
            return bO.forEach(((dO, HO) => {
              let [QO, hO, VO] = dO;
              const tO = UO(OO(yO + QO, EO + hO, kO + VO), LO);
              tO && (0, nO.J)(BO, tO, DO[HO]) && (zO |= 1 << HO)
            })), zO
          }(OO, yO, EO, LO, gO),
          RO = HO ? function(OO) {
            var yO;
            return !0 === (null === (yO = FO(OO)) || void 0 === yO ? void 0 : yO.full)
          }(tO) : GO(OO, yO, EO, LO, gO, wO);
        return (0, kO.j)((0, zO.o)(gO, wO, RO))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);