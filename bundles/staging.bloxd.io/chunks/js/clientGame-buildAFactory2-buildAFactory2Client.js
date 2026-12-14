export const id = 13;
export const ids = [13];
export const modules = {
  41852: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => vY
    });
    const lY = new Map;

    function HY(YY) {
      var QY;
      return null === YY ? null : null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
    }

    function vY(YY, QY) {
      return lY.set(YY, QY), () => {
        lY.get(YY) === QY && lY.delete(YY)
      }
    }
  },
  65744: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(45537);
    const HY = [0, 0, 0];
    class vY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HY;
        this.pool = YY, this.origin = QY, this.count = 0, this.free = []
      }
      take() {
        var YY;
        const QY = null !== (YY = this.free.pop()) && void 0 !== YY ? YY : this.count++;
        return QY >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, QY + 1)), this.hide(QY), QY
      }
      release(YY) {
        this.hide(YY), this.free.push(YY)
      }
      write(YY, QY, bY, HY) {
        const {
          records: vY
        } = this.pool, {
          origin: qY
        } = this, BY = YY * lY.b;
        vY[BY] = QY - qY[0], vY[BY + 1] = bY - qY[1], vY[BY + 2] = HY - qY[2], vY[BY + lY.f] = 0, this.pool.markDirty(YY)
      }
      hide(YY) {
        this.pool.records[YY * lY.b + lY.f] = 1, this.pool.markDirty(YY)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class qY {
      constructor(YY, QY, bY) {
        this.api = YY, this.model = QY, this.initialCapacity = bY, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(YY) {
        let QY = this.kinds.get(YY);
        if (void 0 === QY) {
          const bY = this.api.createInstancePool({
            ...this.model,
            item: YY
          }, this.initialCapacity);
          null === bY || void 0 === bY || bY.setOrigin(this.origin[0], this.origin[1], this.origin[2]), QY = bY && new vY(bY, this.origin), this.kinds.set(YY, QY)
        }
        return QY
      }
      follow(YY) {
        const {
          origin: QY
        } = this;
        if (Math.abs(YY[0] - QY[0]) <= 512 && Math.abs(YY[1] - QY[1]) <= 512 && Math.abs(YY[2] - QY[2]) <= 512) return !1;
        QY[0] = Math.floor(YY[0]), QY[1] = Math.floor(YY[1]), QY[2] = Math.floor(YY[2]);
        for (const bY of this.kinds.values()) null === bY || void 0 === bY || bY.pool.setOrigin(QY[0], QY[1], QY[2]);
        return !0
      }
      commit() {
        for (const YY of this.kinds.values()) null === YY || void 0 === YY || YY.commit()
      }
      dispose() {
        for (const YY of this.kinds.values()) null === YY || void 0 === YY || YY.dispose();
        this.kinds.clear()
      }
    }
  },
  65717: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => MK
    });
    var lY = bY(64);
    const HY = [{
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
      vY = 10;
    let qY = !0;

    function BY() {
      return qY
    }

    function VY(YY) {
      qY = YY
    }
    const yY = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function pY() {
      return qY ? HY.length : vY
    }

    function ZY(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = HY[YY - 1]) || void 0 === bY ? void 0 : bY.reactorTier) && void 0 !== QY ? QY : 0
    }

    function fY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZY(YY) > 0;
      return bY && !qY ? "hidden" : YY <= QY ? "open" : bY ? QY < 5 ? "hidden" : QY < vY ? "teaser" : "locked" : "locked"
    }

    function CY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: lY,
        n: HY
      } = xY(YY);
      return {
        key: QY[lY],
        params: {
          [lY]: bY ? String(HY) : HY
        }
      }
    }
    const oY = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function FY(YY, QY) {
      return ZY(YY) > 0 && QY < vY
    }

    function xY(YY) {
      const QY = ZY(YY);
      if (QY > 0) return {
        kind: "atomic",
        n: QY,
        short: `A${QY}`
      };
      const bY = function(YY) {
        return YY >= 6 && YY <= 10 ? YY - 6 + 1 : 0
      }(YY);
      return bY > 0 ? {
        kind: "stage",
        n: bY,
        short: `S${bY}`
      } : {
        kind: "tier",
        n: YY,
        short: String(YY)
      }
    }

    function KY(YY) {
      return HY[Math.max(1, Math.min(YY, HY.length)) - 1]
    }

    function eY(YY, QY) {
      return YY < QY ? function(YY) {
        var QY;
        return null !== (QY = HY[YY]) && void 0 !== QY ? QY : null
      }(YY) : null
    }
    const DY = "baf2CoreRequest";

    function GY(YY) {
      var QY;
      return null !== (QY = YY.baf2CoreOpen) && void 0 !== QY ? QY : vY
    }
    const AY = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function LY(YY) {
      return AY.includes(YY)
    }
    const mY = (YY, QY) => QY.map((QY => [QY, [YY]])),
      PY = Object.fromEntries([...mY("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...mY("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...mY("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...mY("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...mY("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...mY("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...mY("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...mY("Parts Bench", ["Focus Lens"]), ...mY("Machine Bench", ["Laser", "Collider"]), ...mY("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...mY("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...mY("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...mY("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...mY("Tool Bench", ["Mob Cage"]), ...mY("Tool Bench", ["Pocket Terminal"]), ...mY("Tool Bench", ["Comet Beacon"]), ...mY("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function rY(YY) {
      var QY;
      return null !== (QY = PY[YY]) && void 0 !== QY ? QY : ["Workbench"]
    }

    function jY(YY) {
      return rY(YY)[0]
    }
    HY.slice(1).map(((YY, QY) => `Core Tier ${QY+2}`));
    var cY = bY(12541);
    const hY = ["on", "hud", "off"];

    function wY(YY) {
      return "on" === YY
    }
    const dY = "baf2RxRequest";

    function gY(YY, QY) {
      for (var bY = arguments.length, lY = new Array(bY > 2 ? bY - 2 : 0), HY = 2; HY < bY; HY++) lY[HY - 2] = arguments[HY];
      return {
        baf2RxAt: [YY[0], YY[1], YY[2]],
        baf2RxVerb: QY,
        baf2RxArgs: lY
      }
    }
    const zY = 2,
      iY = 4,
      uY = 8,
      OY = 16,
      WY = 32,
      tY = 64,
      EY = 128,
      UY = 256,
      NY = 512;
    var IY = bY(446);
    const sY = "Mob Farm",
      nY = {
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
      MY = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      aY = {
        1: 20,
        2: 60,
        3: 120
      },
      XY = "Caged ",
      TY = " Spawner Block";

    function RY(YY) {
      return `lifeform:${(0,IY.Ud)(YY)}`
    }

    function SY(YY) {
      if (!YY) return null;
      if (YY.startsWith(XY)) {
        const QY = YY.slice(6);
        return MY.includes(QY) ? QY : null
      }
      if (YY.endsWith(TY)) {
        const QY = YY.slice(0, -14);
        return void 0 !== nY[QY] ? QY : null
      }
      return null
    }

    function JY(YY) {
      return !0 === YY.mobFarm
    }

    function kY(YY, QY) {
      return aY[nY[QY]] * YY.opMs / 1e3
    }
    const YQ = new Map;
    const QQ = "baf2IslandsRequest",
      bQ = "baf2CoopRequest";

    function lQ(YY) {
      const QY = HY.findIndex((QY => QY.unlocks.includes(YY)));
      return QY < 0 ? 1 : QY + 1
    }

    function HQ(YY) {
      return Math.floor(YY).toLocaleString("en-US")
    }
    var vQ = bY(44681);
    const qQ = "baf2TerminalRequest";

    function BQ(YY, QY) {
      const bY = "number" === typeof YY ? YY : "one" === YY ? 1 : "stack" === YY ? 99 : QY;
      return Math.min(QY, bY)
    }
    const VQ = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function yQ(YY) {
      return [0, 1, 2, 3].map((QY => 0 !== (YY & 1 << QY)))
    }

    function pQ(YY) {
      const QY = [];
      for (let bY = 8; bY + 2 < YY.length; bY += 3) QY.push([YY[bY], YY[bY + 1], YY[bY + 2]]);
      return {
        focus: [YY[0], YY[1], YY[2]],
        lasers: yQ(YY[3]),
        open: yQ(YY[4]),
        live: yQ(YY[5]),
        on: 1 === YY[6],
        state: VQ[YY[7]],
        blockers: QY
      }
    }
    const ZQ = "baf2ColRequest",
      fQ = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      CQ = [{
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
    const oQ = "Biomass",
      FQ = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function xQ(YY) {
      return {
        input: oQ,
        inputAmount: 1,
        output: YY,
        outputAmount: 1
      }
    }
    const KQ = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      eQ = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      DQ = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      GQ = function(YY, QY) {
        return {
          input: YY,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: QY,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      AQ = function(YY, QY) {
        return {
          ...GQ(YY, QY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      LQ = eQ.map((YY => AQ(YY, "Biomass", 2))),
      mQ = {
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
          recipes: [GQ("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), GQ("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), GQ("Raw Gold", "Gold Grit", 2), GQ("Messy Stone", "Sand"), GQ("Gravel", "Sand"), GQ("Raw Voltite", "Voltite Dust", 2), GQ("Moonstone", "Moonstone Dust", 4), GQ("Wheat Seeds", "Fertiliser"), GQ("Raw Uranium", "Uranium Grit", 2), AQ("Mossy Messy Stone", "Sand"), ...LQ],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [GQ("Iron Grit", "Iron Bar"), GQ("Copper Grit", "Copper Bar"), GQ("Gold Grit", "Gold Bar"), GQ("Raw Iron", "Iron Bar"), GQ("Raw Copper", "Copper Bar"), GQ("Raw Gold", "Gold Bar"), GQ("Sand", "Glass"), GQ("Messy Stone", "Stone"), ...IY.Wc.map((YY => GQ(YY, "Charcoal", 1, 4))), GQ("Wheat", "Bread", 1, 2), ...eQ.map(((YY, QY) => AQ(YY, DQ[QY])))],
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
          recipes: [GQ("Iron Bar", "Iron Plate"), GQ("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [GQ("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [GQ("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [GQ("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), GQ("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), GQ("Raw Gold", "Gold Grit", 3), GQ("Raw Voltite", "Voltite Dust", 3), GQ("Messy Stone", "Sand", 2), GQ("Gravel", "Sand", 2), GQ("Moonstone", "Moonstone Dust", 6), GQ("Raw Uranium", "Uranium Grit", 3), AQ("Mossy Messy Stone", "Sand", 2), ...LQ],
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
          table: fQ
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [GQ("Coal", "Diamond", 1, 24), GQ("Voltite Dust", "Moonstone", 1, 12)],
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
        ...vQ.j
      },
      PQ = {
        Crusher: [GQ("Spent Pellet", "Glow Dust"), GQ("Wheat Seeds", "Biomass"), GQ("Wheat", "Biomass"), GQ("Dead Bush", "Biomass"), GQ("Dusk Moss", "Biomass"), GQ("Rotten Flesh", "Biomass"), GQ("Bone", "Biomass", 2)],
        "Shatter Mill": [GQ("Spent Pellet", "Glow Dust"), GQ("Wheat Seeds", "Biomass"), GQ("Wheat", "Biomass"), GQ("Dead Bush", "Biomass"), GQ("Dusk Moss", "Biomass"), GQ("Rotten Flesh", "Biomass"), GQ("Bone", "Biomass", 2), ...IY.Wc.map((YY => GQ(YY, "Biomass")))],
        Smelter: [GQ("Biomass", "Fertiliser", 2)],
        Press: [GQ("Coal", "Graphite", 1, 4)]
      },
      rQ = "Power Coupler",
      jQ = "Advanced Coupler",
      cQ = "Nova Coupler",
      hQ = [{
        item: rQ,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: jQ,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: cQ,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const wQ = new Map;

    function dQ(YY) {
      var QY, bY;
      return null !== (QY = null !== (bY = YY.fuelSlot) && void 0 !== bY ? bY : YY.couplerSlot) && void 0 !== QY ? QY : null
    }

    function gQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!YY.couplable) throw new Error(`${YY.kind} takes no Power Coupler`);
      let bY = wQ.get(YY);
      bY || (bY = [], wQ.set(YY, bY));
      let lY = bY[QY];
      if (!lY) {
        var HY;
        const {
          divisor: vY,
          powerPerS: qY
        } = hQ[QY - 1], BY = YY.opMs / vY, VY = void 0 !== YY.fluidMade || void 0 !== YY.cryoMade ? YY.powerPerOp : qY * BY / 1e3;
        lY = {
          ...YY,
          fuelSlot: null,
          couplerSlot: null !== (HY = dQ(YY)) && void 0 !== HY ? HY : void 0,
          opMs: BY,
          powerPerOp: VY,
          coupled: !0
        }, QY > 1 && (lY = {
          ...lY,
          couplerLevel: QY
        }), bY[QY] = lY
      }
      return lY
    }
    const zQ = new Map;
    const iQ = new Map;

    function uQ(YY, QY) {
      if (null === QY || (bY = QY, !FQ.includes(bY))) return YY;
      var bY;
      let lY = iQ.get(QY);
      return lY || (lY = {
        ...YY,
        recipes: [xQ(QY)]
      }, iQ.set(QY, lY)), lY
    }

    function OQ(YY) {
      return !0 === YY.synth
    }
    const WQ = (YY, QY, bY, lY) => ({
        output: YY,
        outputAmount: QY,
        tier: bY,
        inputs: lY.map((YY => {
          let [QY, bY] = YY;
          return {
            item: QY,
            amount: bY
          }
        }))
      }),
      tQ = Object.fromEntries([WQ("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), WQ("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), WQ("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), WQ("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), WQ("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), WQ("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), WQ("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), WQ("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), WQ("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), WQ("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), WQ("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), WQ("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), WQ("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), WQ("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), WQ("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), WQ("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), WQ("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), WQ("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), WQ("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), WQ("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), WQ("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), WQ("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), WQ("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), WQ("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), WQ("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), WQ("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), WQ("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), WQ("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), WQ("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), WQ("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((YY => [YY.output, YY]))),
      EQ = new Map;

    function UQ(YY, QY) {
      let bY = mQ[YY];
      if (QY.atomic && (bY = function(YY) {
          const QY = PQ[YY.kind];
          if (!QY) return YY;
          let bY = zQ.get(YY.kind);
          if (!bY) {
            const lY = new Set(QY.map((YY => YY.input))),
              HY = YY.recipes.filter((YY => !lY.has(YY.input)));
            bY = {
              ...YY,
              recipes: [...HY, ...QY]
            }, zQ.set(YY.kind, bY)
          }
          return bY
        }(bY)), bY.synth) return uQ(bY, QY.taught);
      if (QY.coupled && bY.couplable) return gQ(bY, QY.level);
      const lY = bY.inputSlots && null !== QY.taught ? tQ[QY.taught] : void 0;
      if (!lY) return bY;
      const HY = `${YY}|${lY.output}`;
      let vY = EQ.get(HY);
      return vY || (vY = {
        ...bY,
        bench: lY
      }, EQ.set(HY, vY)), vY
    }
    const NQ = ["Diamond", "Moonstone"];

    function IQ(YY) {
      return new Set(YY.flatMap((YY => YY.bonus ? [YY.output, YY.bonus.item] : [YY.output])).filter((YY => !NQ.includes(YY))))
    }
    const sQ = Object.values(mQ).flatMap((YY => YY.recipes));
    IQ(sQ.filter((YY => !0 !== YY.nuclear))), IQ([...sQ.filter((YY => !0 === YY.nuclear)), ...Object.values(PQ).flat()]);

    function nQ(YY) {
      return null === YY.inputSlot && void 0 === YY.inputSlots && void 0 === YY.powerMade && void 0 === YY.fluidMade && !YY.treeCutter && void 0 === YY.table
    }

    function MQ(YY) {
      return !0 === YY.treeCutter
    }
    const aQ = ["Voltite Cell"];

    function XQ(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = YY.fuels) || void 0 === bY ? void 0 : bY.some((YY => aQ.includes(YY)))) && void 0 !== QY && QY
    }
    const TQ = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(IY.Wc.map((YY => [YY, 8e3]))),
        ...Object.fromEntries(IY.nd.map((YY => [YY, 2e3]))),
        "Voltite Cell": 12e4
      },
      RQ = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      SQ = {
        "Uranium Deposit": 4e3
      };

    function JQ(YY) {
      var QY;
      return null !== (QY = Object.keys(RQ).find((QY => RQ[QY] === YY))) && void 0 !== QY ? QY : null
    }

    function kQ(YY) {
      return KQ.includes(YY)
    }

    function Yb(YY) {
      return !0 !== YY.nuclear || BY()
    }
    var Qb = bY(438);
    var bb = bY(12634),
      lb = bY(12553),
      Hb = bY(12640),
      vb = bY(12629);
    const qb = "Reactor Controller",
      Bb = "Reactor Port",
      Vb = "Battery Cell",
      yb = ["fuel", "water", "waste"],
      pb = {
        fuel: Bb,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Zb = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      fb = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Cb = "Reactor Frame",
      ob = "Reactor Glass",
      Fb = {
        edge: [Cb],
        cap: [ob, Bb],
        wall: [ob, Bb],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [qb]
      },
      xb = {
        edge: [Vb],
        cap: [Vb],
        wall: [Vb],
        inside: [Vb],
        ctrl: [Vb]
      },
      Kb = ["edge", "cap", "wall", "inside"],
      eb = ["Reactor Slag"];

    function Db(YY) {
      return eb.includes(Gb(YY))
    }

    function Gb(YY) {
      const QY = YY.indexOf("|");
      return QY < 0 ? YY : YY.slice(0, QY)
    }

    function Ab(YY) {
      return Gb(YY) === qb ? "reactor" : null
    }

    function Lb(YY) {
      return Gb(YY) !== Bb ? null : YY.endsWith("|Water") ? "water" : YY.endsWith("|Waste") ? "waste" : "fuel"
    }

    function mb(YY) {
      const QY = Lb(YY);
      return null === QY ? null : jb(pb[yb[(yb.indexOf(QY) + 1) % yb.length]], function(YY) {
        return YY.includes(Pb)
      }(YY))
    }
    const Pb = "|meta|rot1|Formed",
      rb = new Set([Cb, ob, Bb]);

    function jb(YY, QY) {
      var bY;
      const lY = Gb(YY);
      if (!rb.has(lY)) return YY;
      if (lY !== Bb) return QY ? lY + Pb : lY;
      const HY = null !== (bY = Lb(YY)) && void 0 !== bY ? bY : "fuel";
      return QY ? "fuel" === HY ? lY + Pb : `${lY}${Pb}|${"water"===HY?"Water":"Waste"}` : pb[HY]
    }

    function cb(YY, QY) {
      const bY = ab(YY, QY);
      if ("Air" === bY) return !1;
      const lY = "reactor" === YY ? Fb : xb;
      return Kb.some((YY => lY[YY].includes(bY))) || "reactor" === YY && eb.includes(bY)
    }

    function hb(YY) {
      return fb[YY]
    }

    function wb(YY) {
      var QY;
      return null !== (QY = Zb[YY]) && void 0 !== QY ? QY : Zb[1]
    }

    function db(YY) {
      const [QY, , bY] = wb(YY);
      return [bY, 0, -QY]
    }

    function gb(YY, QY, bY, lY, HY, vY) {
      return {
        ctrl: [YY[0], YY[1], YY[2]],
        rot: Zb[QY] ? QY : 1,
        w: bY,
        h: lY,
        d: HY,
        cu: vY[0],
        cv: vY[1]
      }
    }

    function zb(YY, QY) {
      return "reactor" === YY ? [Math.floor((QY - 1) / 2), 0] : [0, 0]
    }

    function ib(YY, QY, bY, lY, HY) {
      let vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : YY.rot;
      if (bY === YY.w && lY === YY.h && HY === YY.d && vY === YY.rot) return YY;
      const [qY] = zb(QY, YY.w);
      if (YY.cu === qY && YY.cv <= 1) return gb(YY.ctrl, vY, bY, lY, HY, zb(QY, bY));
      const BY = (YY, QY) => Math.max(1, Math.min(QY, YY));
      return gb(YY.ctrl, vY, bY, lY, HY, [BY(YY.cu, bY - 2), 0 === YY.cv ? 0 : BY(YY.cv, lY - 2)])
    }
    const ub = 11,
      Ob = 2 * ub + 1;
    new Uint8Array(Ob * Ob * Ob);

    function Wb(YY) {
      return YY.w * YY.h * YY.d
    }

    function tb(YY) {
      const QY = db(YY.rot);
      return [YY.ctrl[0] - QY[0] * YY.cu, YY.ctrl[1] - YY.cv, YY.ctrl[2] - QY[2] * YY.cu]
    }

    function Eb(YY) {
      return YY.cv * YY.d * YY.w + YY.cu
    }

    function Ub(YY, QY) {
      const bY = QY % YY.w,
        lY = Math.floor(QY / YY.w) % YY.d;
      return [bY, Math.floor(QY / (YY.w * YY.d)), lY]
    }

    function Nb(YY, QY) {
      const [bY, lY, HY] = Ub(YY, QY), vY = tb(YY), qY = wb(YY.rot), BY = db(YY.rot);
      return [vY[0] + BY[0] * bY - qY[0] * HY, vY[1] + lY, vY[2] + BY[2] * bY - qY[2] * HY]
    }

    function Ib(YY, QY) {
      const bY = tb(YY),
        lY = wb(YY.rot),
        HY = db(YY.rot),
        vY = QY[0] - bY[0],
        qY = QY[2] - bY[2],
        BY = vY * HY[0] + qY * HY[2],
        VY = -(vY * lY[0] + qY * lY[2]),
        yY = QY[1] - bY[1];
      return BY < 0 || BY >= YY.w || yY < 0 || yY >= YY.h || VY < 0 || VY >= YY.d ? -1 : (yY * YY.d + VY) * YY.w + BY
    }

    function sb(YY, QY) {
      if (QY === Eb(YY)) return "ctrl";
      const [bY, lY, HY] = Ub(YY, QY), vY = 0 === lY || lY === YY.h - 1, qY = Number(0 === bY || bY === YY.w - 1) + Number(vY) + Number(0 === HY || HY === YY.d - 1);
      return qY >= 2 ? "edge" : 1 === qY ? vY ? "cap" : "wall" : "inside"
    }

    function nb(YY, QY) {
      const [bY, lY, HY] = Ub(YY, QY);
      return 0 === bY || bY === YY.w - 1 || 0 === lY || lY === YY.h - 1 || 0 === HY || HY === YY.d - 1 ? -1 : ((lY - 1) * (YY.d - 2) + (HY - 1)) * (YY.w - 2) + (bY - 1)
    }

    function Mb(YY, QY) {
      const bY = YY.w - 2,
        lY = YY.d - 2,
        HY = QY % bY + 1,
        vY = Math.floor(QY / bY) % lY + 1;
      return ((Math.floor(QY / (bY * lY)) + 1) * YY.d + vY) * YY.w + HY
    }

    function ab(YY, QY) {
      const bY = Gb(QY);
      return "reactor" === YY && bY === qb ? Cb : bY
    }

    function Xb(YY, QY, bY) {
      const lY = "ctrl" === QY ? Gb(bY) : ab(YY, bY);
      return ("reactor" === YY ? Fb : xb)[QY].includes(lY) ? "ok" : "Air" === lY ? "missing" : cb(YY, bY) ? "wrong" : "blocked"
    }

    function Tb(YY, QY) {
      return "battery" === YY ? Vb : "inside" === QY ? null : function(YY, QY) {
        if ("inside" === QY || "ctrl" === QY || "battery" === YY) return null;
        return "edge" === QY ? Cb : ob
      }(YY, QY)
    }
    const Rb = {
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
      Sb = "Collider",
      Jb = "Laser",
      kb = "Star Alloy",
      Yl = "Glow Dust",
      Ql = [Sb, "_Collider Focus"];

    function bl(YY) {
      return Ql.indexOf(Gb(YY))
    }

    function ll(YY) {
      return Gb(YY) === Jb
    }

    function Hl(YY) {
      return [
        [YY[0], YY[1], YY[2]],
        [YY[0], YY[1] + 1, YY[2]]
      ]
    }
    const vl = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function ql(YY, QY, bY) {
      const lY = vl[QY];
      return [YY[0] + lY[0] * bY, YY[1], YY[2] + lY[2] * bY]
    }

    function Bl(YY, QY) {
      if (QY[1] !== YY[1]) return null;
      const bY = QY[0] - YY[0],
        lY = QY[2] - YY[2];
      if (0 !== bY === (0 !== lY)) return null;
      const HY = Math.abs(bY + lY);
      if (HY > Rb.LASER_D) return null;
      return {
        dir: lY < 0 ? 0 : bY > 0 ? 1 : lY > 0 ? 2 : 3,
        GV: HY
      }
    }

    function Vl(YY, QY, bY) {
      const lY = QY => Math.abs(YY[0] - QY[0]) <= 1 && Math.abs(YY[1] - QY[1]) <= 1;
      return lY(QY) || lY(bY)
    }

    function yl(YY, QY) {
      return function(YY, QY, bY, lY) {
        return [0, 1, 2, 3].map((HY => {
          for (let vY = 1; vY <= Rb.LASER_D; vY++) {
            const qY = ql(YY, HY, vY);
            if (Vl([qY[0], qY[2]], QY, bY) || !lY(qY)) return !1
          }
          return !0
        }))
      }(Hl(YY)[1], QY.spawnXZ, QY.coreXZ, (YY => YY[1] >= bb.p && YY[1] < bb.p + bb.s && YY[0] >= QY.minXZ[0] && YY[0] <= QY.maxXZ[0] && YY[2] >= QY.minXZ[1] && YY[2] <= QY.maxXZ[1]))
    }
    const pl = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Zl(YY) {
      return Math.max(48 + 16 * YY, KY(YY).machineAllowance)
    }
    const fl = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Cl(YY) {
      const QY = YY.split("|")[0];
      return fl.includes(QY) ? "Solar Panel" : QY === Hb.e ? "Fluid Pipe" : bl(QY) >= 0 ? "Collider" : (bY = QY, pl.includes(bY) ? QY : null);
      var bY
    }
    const ol = "buildAFactory2Game:solarPanelDescription";
    const Fl = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function xl(YY, QY) {
      var bY;
      return null !== (bY = Fl.find((bY => {
        var lY;
        return (null !== (lY = YY.level(bY)) && void 0 !== lY ? lY : 0) >= QY
      }))) && void 0 !== bY ? bY : null
    }
    const Kl = "buildAFactory2Game:";
    let el = null;
    const Dl = {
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
      Gl = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Al = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Ll = {
        "Loot Chest": `${Kl}lookRuinChestName`
      };

    function ml(YY, QY) {
      var bY, lY, HY;
      let vY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QY;
      if ("Solar Panel" === Cl(QY)) return {
        name: (0, IY._d)(YY.displayName("Solar Panel")),
        detail: ol,
        detailItem: null
      };
      const qY = QY.endsWith(" Ore"),
        VY = (el ??= new Set([...Object.keys((0, lb.l)()), ...Object.keys((0, Hb.t)())].map((YY => YY.split("|")[0]))), el).has(QY),
        yY = qY || VY ? null : function(YY) {
          var QY;
          return YY.endsWith(" Log") && !YY.startsWith("Barkless ") ? "lookLog" : YY.endsWith(" Sapling") ? "lookSapling" : YY.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (QY = Dl[YY]) && void 0 !== QY ? QY : null
        }(QY);
      if (!YY.isBlock(QY) || !qY && !VY && null === yY) return null;
      const pY = null !== (bY = Ll[QY]) && void 0 !== bY ? bY : (0, IY.Yb)(QY, null !== (lY = YY.displayName(vY)) && void 0 !== lY ? lY : YY.displayName(QY));
      if (null !== yY) return {
        name: pY,
        detail: `${Kl}${yY}`,
        detailItem: null
      };
      const ZY = null !== (HY = Gl[QY]) && void 0 !== HY ? HY : BY() ? Al[QY] : void 0;
      if (VY && void 0 !== ZY) return {
        name: pY,
        detail: `${Kl}${ZY}`,
        detailItem: null
      };
      const fY = RQ[QY];
      if (void 0 !== fY) return {
        name: pY,
        detail: `${Kl}lookDeposit`,
        detailItem: (0, IY.Yb)(fY, YY.displayName(fY))
      };
      const CY = YY.harvestLevel(QY);
      if (qY && "rock" === YY.harvestType(QY) && 0 !== CY) {
        const QY = xl(YY, null !== CY && void 0 !== CY ? CY : 0);
        if (QY === Fl[0]) return {
          name: pY,
          detail: `${Kl}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== QY) return {
          name: pY,
          detail: `${Kl}lookPickaxe`,
          detailItem: (0, IY.Yb)(QY, YY.displayName(QY))
        }
      }
      return {
        name: pY,
        detail: (0, IY._d)(YY.description(QY)),
        detailItem: null
      }
    }

    function Pl(YY) {
      return YY < bb.p - 24
    }
    const rl = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const jl = "Wrench",
      cl = "Nova Wrench";

    function hl(YY) {
      return YY === jl || YY === cl
    }
    const wl = [...bb.F, "Belt Lift", "Belt Drop"];
    const dl = ["Belt Lift", "Belt Drop"],
      gl = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function zl(YY) {
      return YY.split("|")[0]
    }

    function il(YY) {
      const QY = /\|rot(\d)/.exec(YY);
      return QY ? Number(QY[1]) : 1
    }

    function ul(YY) {
      return YY % 4 + 1
    }

    function Ol(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === QY && "" === bY ? YY : `${YY}|meta|rot${QY}${bY}`
    }

    function Wl(YY) {
      return zl(YY) === bb.y ? (0, bb.N)(YY) ? "gateRight" : "gateLeft" : (0, bb.Q)(YY)
    }

    function tl(YY) {
      const QY = zl(YY),
        bY = il(YY);
      if (bb.F.includes(QY)) return (0, bb.J)(QY, ul(bY), null);
      if (QY === bb.g) return (0, bb.T)(ul(bY), (0, bb.P)(YY));
      if (QY === bb.B) {
        const lY = gl[(0, bb.Q)(YY)];
        return null === lY ? Ol(QY, ul(bY)) : Ol(QY, bY, bb.C[lY])
      }
      return QY === bb.y ? (0, bb.N)(YY) ? Ol(QY, ul(bY)) : Ol(QY, bY, bb.l) : vb.b.includes(QY) && !dl.includes(QY) || kQ(QY) ? Ol(QY, ul(bY)) : null
    }

    function El(YY) {
      return vb.b.includes(YY) || kQ(YY) || null !== Cl(YY)
    }

    function Ul(YY) {
      return "Solar Panel" === Cl(YY)
    }
    const Nl = "buildAFactory2Game:",
      Il = {
        leftFront: `${Nl}lookSplitDetail_leftFront`,
        frontRight: `${Nl}lookSplitDetail_frontRight`,
        gateRight: `${Nl}lookGateDetail_gateRight`
      };

    function sl(YY, QY) {
      var bY;
      let lY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const HY = Wl(YY),
        vY = null === HY ? null : `${Nl}${HY.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${HY}`,
        qY = null === HY ? null : null !== (bY = Il[HY]) && void 0 !== bY ? bY : null;
      if (hl(QY) && lY) {
        const bY = zl(YY);
        return QY === cl && BY() && function(YY) {
          return wl.includes(zl(YY))
        }(YY) ? {
          mode: vY,
          detail: qY,
          next: `${Nl}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: vY,
          detail: qY,
          next: El(bY) && !Ul(bY) ? `${Nl}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const VY = hl(QY) ? tl(YY) : null;
      if (null === VY) return {
        mode: vY,
        detail: qY,
        next: null,
        nextState: null
      };
      const yY = Wl(VY);
      return null === yY || il(VY) !== il(YY) ? {
        mode: vY,
        detail: qY,
        next: `${Nl}lookWrenchTurn`,
        nextState: null
      } : {
        mode: vY,
        detail: qY,
        next: `${Nl}lookWrenchNext`,
        nextState: `${Nl}lookWrenchState_${yY}`
      }
    }
    const nl = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Ml = "Arc Caster",
      al = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Xl = (Object.values(al), "Jet Chestplate"),
      Tl = "Nova Jet Chestplate",
      Rl = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Sl = Object.values(Rl);

    function Jl(YY, QY, bY) {
      return Math.min(function(YY) {
        return BY() && ZY(YY) >= 5 ? 20 : 10
      }(bY), Math.floor(function(YY, QY) {
        return Math.max(0, YY) + (BY() ? Math.max(0, QY) : 0)
      }(YY, QY) / 5))
    }

    function kl(YY, QY, bY) {
      const lY = Jl(QY, bY, YY),
        HY = ZY(YY),
        vY = (HY >= 3 ? 55 : HY >= 1 ? 50 : YY >= 8 ? 45 : 30) + lY,
        qY = Math.max(100 + lY, 2 * vY);
      return {
        arcDamage: vY,
        arcPierce: YY >= 7 ? 2 : 1,
        arcChain: YY >= 10,
        barrierMax: (HY >= 4 ? 100 : HY >= 2 ? 90 : YY >= 9 ? 80 : YY >= 6 ? 60 : 40) + 5 * lY,
        barrierRegenPerS: HY >= 5 ? 20 : YY >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * lY,
        novaShieldRegenPerS: 32,
        bladeDamage: qY,
        bladePunch: Math.round(.5 * qY),
        forgeRank: lY
      }
    }
    const YH = {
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
    var QH = bY(41852),
      bH = bY(4204),
      lH = bY(4196),
      HH = bY(16),
      vH = bY(2092),
      qH = bY(1393),
      BH = bY(1406),
      VH = bY(1391),
      yH = bY.n(VH);

    function pH(YY) {
      return !0 === YY.field
    }
    const ZH = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function fH(YY) {
      return ZH.has(YY) ? `buildAFactory2Game:itemPlural_${(0,IY.Ud)(YY)}` : null
    }
    var CH = bY(1517),
      oH = bY(1813),
      FH = bY(2676),
      xH = bY(2503),
      KH = bY(1847),
      eH = bY(41843),
      DH = bY(18),
      GH = bY(41834),
      AH = bY(45544);
    const LH = "baf2QuestView",
      mH = "baf2PlayerY",
      PH = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class rH {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = YY, this.view = {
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
      set(YY, QY) {
        var bY, lY, HY, vY, qY, BY, VY, yY;
        const pY = JSON.stringify(YY.baf2QuestName) === JSON.stringify(this.view.name),
          ZY = new Set(this.view.rows.filter((YY => YY.done)).map((YY => YY.id))),
          fY = new Set(this.view.rows.filter((YY => YY.justFinished)).map((YY => YY.id))),
          CY = YY.baf2QuestSide,
          oY = null !== CY && !0 === YY.baf2QuestSideFocus;
        let FY = !1,
          xY = 0;
        const KY = YY.baf2QuestSteps.map((YY => {
            const QY = iH(YY, PH.has(YY[0]) ? YY[0] : "" + xY++),
              bY = pY && QY.done && !ZY.has(QY.id);
            return QY.justFinished = bY || pY && QY.done && fY.has(QY.id), FY ||= bY, QY
          })),
          eY = zH(KY);
        eY >= 0 && !oY && (KY[eY].current = !0);
        const DY = !pY && null !== YY.baf2QuestName,
          GY = JSON.stringify(CY && [CY[0], CY[1]]),
          AY = GY === JSON.stringify(null !== (bY = null === (lY = this.view.side) || void 0 === lY ? void 0 : lY.name) && void 0 !== bY ? bY : null),
          LY = null !== CY && !this.sidesSeen.has(GY);
        LY && this.sidesSeen.add(GY), this.serverTutorial = null !== (HY = YY.baf2QuestTutorial) && void 0 !== HY ? HY : "on", (null !== (vY = YY.baf2QuestTutorialSeq) && void 0 !== vY ? vY : 0) >= this.pickSeq && this.endPick();
        const mY = !pY || !AY || YY.baf2QuestTier !== this.view.tier;
        this.view = {
          name: YY.baf2QuestName,
          rows: KY,
          reward: YY.baf2QuestReward,
          goal: YY.baf2QuestGoal,
          pulse: this.view.pulse + (FY || DY ? 1 : 0),
          itemNames: QY,
          side: CY && {
            name: [CY[0], CY[1]],
            row: {
              ...iH(CY[2], "side"),
              current: oY
            },
            goal: null !== (qY = CY[3]) && void 0 !== qY ? qY : null
          },
          sideCameUpAt: LY ? Date.now() : this.view.sideCameUpAt,
          tier: YY.baf2QuestTier,
          core: YY.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (BY = YY.baf2QuestAlso) && void 0 !== BY ? BY : [],
          depth: null !== (VY = YY.baf2QuestDepth) && void 0 !== VY ? VY : null,
          tutorial: null !== (yY = this.pickedTutorial) && void 0 !== yY ? yY : this.serverTutorial,
          tutorialKnown: !0
        }, this.Rp(), FY && this.scheduleClear(), mY && this.requestBook()
      }
      setTutorial(YY) {
        return this.endPick(), this.pickedTutorial = YY, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Rp()
        }), AH.c), this.view = {
          ...this.view,
          tutorial: YY
        }, this.Rp(), this.pickSeq
      }
      onPlayerY(YY) {
        const QY = Math.floor(YY);
        QY !== this.playerY && (this.playerY = QY, this.view.depth && DH.n.Rp(mH, QY))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(YY) {
        this.view = {
          ...this.view,
          chapters: YY.baf2BookChapters
        }, this.Rp()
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
            rows: this.view.rows.map((YY => YY.justFinished ? {
              ...YY,
              justFinished: !1
            } : YY))
          }, this.Rp()
        }), 2400)
      }
      Rp() {
        DH.n.Rp(LH, this.view, !0)
      }
    }

    function jH(YY, QY) {
      return YY.sideCameUpAt > 0 && QY - YY.sideCameUpAt < 2400
    }

    function cH(YY) {
      return (null === YY.name || hH(YY)) && null === YY.side && null !== YY.chapters
    }

    function hH(YY) {
      var QY;
      return "quest_forgeOngoing" === (null === (QY = YY.name) || void 0 === QY ? void 0 : QY[0])
    }

    function wH(YY) {
      return YY.filter((YY => !PH.has(YY.key)))
    }

    function dH(YY) {
      return YY.key.startsWith("stepCraft")
    }

    function gH(YY, QY) {
      const bY = new Set,
        lY = YY.side ? [...YY.rows, YY.side.row] : YY.rows;
      for (const vY of lY)
        if (!vY.done) {
          !vY.item || QY && !dH(vY) || bY.add(vY.item);
          for (const [YY, QY, lY] of null !== (HY = vY.chips) && void 0 !== HY ? HY : []) {
            var HY;
            QY < lY && bY.add(YY)
          }
        } return bY
    }

    function zH(YY) {
      const QY = YY.findIndex((YY => !YY.done && !YY.away));
      return QY >= 0 ? QY : YY.findIndex((YY => !YY.done))
    }

    function iH(YY, QY) {
      let [bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY] = YY;
      return {
        id: QY,
        key: bY,
        params: lY,
        item: HY,
        amount: vY,
        total: qY,
        done: BY,
        chips: null !== VY && void 0 !== VY ? VY : null,
        current: !1,
        away: !0 === yY,
        madeFor: null !== pY && void 0 !== pY ? pY : [],
        also: null !== ZY && void 0 !== ZY ? ZY : [],
        justFinished: !1
      }
    }
    const uH = "baf2QuestItems",
      OH = new Set;
    let WH = new Set,
      tH = null;

    function EH(YY) {
      var QY;
      const bY = wY(YY.tutorial),
        lY = bY ? gH(YY, !0) : OH;
      "inventory" === (null === (QY = qH.c.topDialog()) || void 0 === QY ? void 0 : QY.menu) ? (tH = null, (0, GH.x)(lY)) : tH = lY;
      const HY = bY ? gH(YY, !1) : OH;
      (0, eH.e)(HY, WH) || (WH = HY, DH.n.Rp(uH, WH))
    }

    function UH() {
      const YY = DH.n.subscribe(LH, EH),
        QY = DH.n.subscribe("appManagerUpdated|menuStack", (YY => {
          "inventory" === (0, BH.s)(YY) && (() => {
            if (tH) {
              const YY = tH;
              tH = null, (0, GH.x)(YY)
            }
          })()
        }));
      return () => {
        DH.n.unsubscribe(YY), DH.n.unsubscribe(QY)
      }
    }

    function NH() {
      return (0, KH.b)(uH, (() => WH))
    }
    var IH = bY(65720);
    const sH = [{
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

    function nH(YY, QY) {
      return [`Deposit Seed (${YY})`, {
        item: RQ[`${YY} Deposit`],
        amount: QY
      }]
    }
    const MH = Object.fromEntries([nH("Coal", 8), nH("Iron", 8), nH("Copper", 8), nH("Gold", 6), nH("Voltite", 4), nH("Uranium", 4)]),
      aH = "Relay Coil",
      XH = new Map;

    function TH(YY) {
      let QY = XH.get(YY);
      if (!QY) {
        const bY = Math.max(1, YY);
        QY = sH.filter((YY => {
          var QY;
          return bY >= YY.fromTier && bY <= (null !== (QY = YY.untilTier) && void 0 !== QY ? QY : 1 / 0)
        })).map((YY => YY.later && bY >= YY.later.tier ? {
          ...YY,
          weight: YY.later.weight
        } : YY)), XH.set(YY, QY)
      }
      return QY
    }

    function RH(YY) {
      return TH(YY).some((YY => {
        let {
          item: QY
        } = YY;
        return QY === aH
      }))
    }

    function SH(YY) {
      return YY.startsWith("Deposit Seed (")
    }

    function JH(YY, QY) {
      const bY = TH(YY);
      return QY ? bY.filter((YY => QY(YY.item))) : bY
    }

    function kH(YY) {
      return YY.reduce(((YY, QY) => YY + QY.weight), 0)
    }

    function Yv(YY, QY) {
      const bY = JH(YY, QY),
        lY = kH(bY);
      return bY.map((YY => ({
        find: YY,
        chance: YY.weight / lY
      })))
    }
    const Qv = 6e4,
      bv = new Intl.NumberFormat("en-US");

    function lv(YY, QY) {
      const bY = YY >= 10 ? Math.round(YY) : Math.round(10 * YY) / 10;
      return 0 === bY ? "0" : `${QY}${bv.format(bY)}`
    }

    function Hv(YY) {
      return YY < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? bv.format(YY) : YY < 1e6 ? `${YY<1e5?Math.floor(YY/100)/10:Math.floor(YY/1e3)}k` : Math.floor(YY / 1e5) / 10 + "M"
    }

    function vv(YY) {
      return YY < 0 ? "\u2212" + -YY : String(YY)
    }

    function qv(YY, QY) {
      const bY = Math.max(1, Math.round(QY));
      if (bY < 60) return YY("buildAFactory2Game:durationSeconds", {
        seconds: String(bY)
      });
      const lY = Math.round(bY / 60);
      if (lY < 60) return YY("buildAFactory2Game:durationMinutes", {
        minutes: String(lY)
      });
      const HY = String(Math.floor(lY / 60));
      return lY % 60 === 0 ? YY("buildAFactory2Game:durationWholeHours", {
        hours: HY
      }) : YY("buildAFactory2Game:durationHours", {
        hours: HY,
        minutes: String(lY % 60)
      })
    }
    var Bv = bY(65726),
      Vv = bY(1418);

    function yv(YY, QY) {
      return null !== YY && YY > QY + 1
    }

    function pv(YY) {
      const QY = 100 * YY;
      return String(QY <= 0 || QY >= 1 ? Math.round(QY) : Math.max(.1, Math.round(10 * QY) / 10))
    }

    function Zv(YY) {
      let {
        item: QY,
        amount: bY
      } = YY;
      return (0, Vv.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Vv.jsx)(FH.d, {
            itemName: QY,
            amount: 0
          })
        }), bY > 1 && (0, Vv.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", bY]
        })]
      })
    }

    function fv(YY) {
      let {
        label: QY,
        names: bY
      } = YY;
      const [HY, vY] = (0, lY.useState)(!1), qY = bY.join(" / ");
      return (0, Vv.jsxs)(Vv.Fragment, {
        children: [(0, Vv.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: qY,
          "aria-expanded": HY,
          onClick: () => {
            vY(!HY)
          },
          children: QY
        }), HY && (0, Vv.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: qY
        })]
      })
    }

    function Cv(YY) {
      let {
        tier: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)(), {
        key: lY,
        params: HY
      } = CY(QY, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), vY = bY(`buildAFactory2Game:${lY}`, HY);
      return (0, Vv.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Vv.jsx)(oH.e, {
          name: "lock"
        }), vY]
      })
    }
    const ov = (0, lY.createContext)(null);

    function Fv() {
      const {
        t: YY
      } = (0, CH.B)(), QY = (0, lY.useContext)(ov);
      return (0, lY.useEffect)((() => null === QY || void 0 === QY ? void 0 : QY()), [QY]), (0, Vv.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: YY("buildAFactory2Game:recipeForQuest"),
        "aria-label": YY("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function xv(YY) {
      let {
        title: QY,
        count: bY,
        children: HY,
        startOpen: vY = !0
      } = YY;
      const {
        t: qY
      } = (0, CH.B)(), [BY, VY] = (0, lY.useState)((() => vY && !(0, Bv.d)())), [yY, pY] = (0, lY.useState)(0), ZY = (0, lY.useCallback)((() => (pY((YY => YY + 1)), () => {
        pY((YY => YY - 1))
      })), []);
      return (0, Vv.jsxs)("div", {
        className: yH()("Baf2Recipes", {
          Open: BY
        }),
        children: [(0, Vv.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            VY(!BY)
          },
          "aria-expanded": BY,
          children: [qY("buildAFactory2Game:recipesToggle", {
            title: QY,
            count: String(bY)
          }), (0, Vv.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: BY ? "\u25be" : "\u25b8"
          })]
        }), BY && (0, Vv.jsxs)(ov.Provider, {
          value: ZY,
          children: [(0, Vv.jsx)("ul", {
            className: "Baf2RecipeList",
            children: HY
          }), yY > 0 && (0, Vv.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Vv.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), qY("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Kv = "buildAFactory2Game:",
      ev = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Dv = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Gv = {
        "Uranium Grit": vY,
        "Raw Uranium": vY
      };

    function Av(YY) {
      var QY;
      return null !== (QY = Gv[YY]) && void 0 !== QY ? QY : Math.max(lQ(YY), Dv[YY] ? lQ(Dv[YY]) : 1, function(YY) {
        const QY = HY.findIndex((QY => QY.cost.some((QY => QY.item === YY))));
        return QY > vY ? QY : 1
      }(YY))
    }

    function Lv(YY, QY) {
      return mv(QY) ? Av(QY) : function(YY) {
        if (ev.has(YY)) return 1;
        const QY = HY.findIndex((QY => QY.newDeposits.some((QY => {
          let {
            block: bY
          } = QY;
          return bY === YY
        }))));
        return QY < 0 ? 1 : QY + 1
      }(YY)
    }

    function mv(YY) {
      return YY in Gv || ZY(Av(YY)) > 0
    }

    function Pv(YY, QY) {
      return UQ(YY, {
        coupled: !1,
        taught: null,
        atomic: BY() && QY >= 11
      }).recipes
    }

    function rv(YY, QY) {
      const bY = fY(YY, QY, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZY(YY) > 0);
      return "open" === bY || "locked" === bY
    }

    function jv(YY, QY) {
      return YY.map(((YY, bY) => ({
        value: YY,
        idx: bY,
        tier: QY(YY)
      }))).sort(((YY, QY) => YY.tier - QY.tier || YY.idx - QY.idx)).map((YY => {
        let {
          value: QY
        } = YY;
        return QY
      }))
    }

    function cv(YY, QY, bY) {
      const lY = fY(YY, QY);
      if ("hidden" === lY || "open" === lY) return null;
      if ("teaser" === lY) return {
        tag: {
          translationKey: `${Kv}${bY?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Kv}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const HY = CY(YY, {
          tier: bY ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        vY = CY(YY, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Kv}${HY.key}`,
          params: HY.params
        },
        reason: {
          translationKey: `${Kv}${vY.key}`,
          params: vY.params
        }
      }
    }

    function hv(YY) {
      return !SH(YY)
    }

    function wv(YY) {
      let {
        seconds: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)();
      return (0, Vv.jsx)(xv, {
        title: bY("buildAFactory2Game:recipesCuts", {
          seconds: QY
        }),
        count: 1,
        children: (0, Vv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Vv.jsx)(Zv, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Vv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Vv.jsx)(Zv, {
            item: "Maple Log",
            amount: 1
          }), (0, Vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: bY("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function dv(YY) {
      let {
        fertilised: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)();
      return (0, Vv.jsxs)(xv, {
        title: bY("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Vv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Vv.jsx)(Zv, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Vv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Vv.jsx)(Zv, {
            item: "Wheat",
            amount: 1
          }), (0, Vv.jsx)(Zv, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: bY("buildAFactory2Game:recipeField")
          })]
        }), (0, Vv.jsxs)("li", {
          className: yH()("Baf2Recipe", {
            InUse: QY
          }),
          children: [(0, Vv.jsx)(Zv, {
            item: "Fertiliser",
            amount: 1
          }), (0, Vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: bY("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function gv(YY) {
      let {
        tier: QY,
        seconds: bY
      } = YY;
      const {
        t: lY
      } = (0, CH.B)(), HY = function(YY) {
        return YY >= 5 ? CQ : fQ
      }(QY);
      return (0, Vv.jsx)(xv, {
        title: lY("buildAFactory2Game:recipesBringsUp", {
          seconds: bY
        }),
        count: HY.length,
        children: HY.map((YY => {
          let {
            item: QY,
            chance: bY
          } = YY;
          return (0, Vv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Vv.jsx)(Zv, {
              item: QY,
              amount: 1
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IH.h)(lY, QY)
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: lY("buildAFactory2Game:recipeChance", {
                percent: pv(bY)
              })
            })]
          }, QY)
        }))
      })
    }

    function zv(YY) {
      let {
        tier: QY,
        seconds: bY,
        noSeeds: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), vY = NH(), qY = Yv(QY, lY ? hv : void 0), BY = lY && Yv(QY).length > qY.length, VY = RH(QY);
      return (0, Vv.jsxs)(xv, {
        title: HY("buildAFactory2Game:recipesRecycles", {
          seconds: bY
        }),
        count: qY.length,
        children: [qY.map((YY => {
          let {
            find: QY,
            chance: bY
          } = YY;
          return (0, Vv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [vY.has(QY.item) && (0, Vv.jsx)(Fv, {}), (0, Vv.jsx)(Zv, {
              item: QY.item,
              amount: QY.amount
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IH.h)(HY, QY.item)
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: HY("buildAFactory2Game:recipeChance", {
                percent: pv(bY)
              })
            })]
          }, QY.item)
        })), BY && (0, Vv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: HY("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), VY && (0, Vv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Vv.jsx)("span", {
            className: "Baf2RecipeName",
            children: HY("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function iv(YY) {
      let {
        tier: QY,
        seconds: bY
      } = YY;
      const {
        t: lY
      } = (0, CH.B)(), HY = Object.entries(MH).filter((YY => {
        let [, {
          item: bY
        }] = YY;
        return rv(Av(bY), QY, mv(bY))
      }));
      return (0, Vv.jsx)(xv, {
        title: lY("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: bY
        }),
        count: HY.length,
        children: HY.map((YY => {
          let [QY, {
            item: bY,
            amount: HY
          }] = YY;
          return (0, Vv.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Vv.jsx)(Zv, {
              item: QY,
              amount: 1
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Vv.jsx)(Zv, {
              item: bY,
              amount: HY
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IH.h)(lY, bY)
            })]
          }, QY)
        }))
      })
    }

    function uv(YY) {
      let {
        tier: QY,
        seconds: bY
      } = YY;
      const {
        t: lY
      } = (0, CH.B)(), HY = NH(), vY = jv(Object.entries(RQ).filter((YY => {
        let [bY, lY] = YY;
        return rv(Lv(bY, lY), QY, mv(lY))
      })), (YY => {
        let [QY, bY] = YY;
        return Lv(QY, bY)
      }));
      return (0, Vv.jsx)(xv, {
        title: lY("buildAFactory2Game:recipesDigs", {
          seconds: bY
        }),
        count: vY.length,
        children: vY.map((YY => {
          let [bY, vY] = YY;
          const qY = Lv(bY, vY),
            BY = qY > QY ? qY : null,
            VY = SQ[bY],
            yY = null === BY && HY.has(vY);
          return (0, Vv.jsxs)("li", {
            className: yH()("Baf2Recipe", {
              Locked: null !== BY,
              Far: yv(BY, QY)
            }),
            children: [yY && (0, Vv.jsx)(Fv, {}), (0, Vv.jsx)(Zv, {
              item: bY,
              amount: 1
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Vv.jsx)(Zv, {
              item: vY,
              amount: 1
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IH.h)(lY, vY)
            }), void 0 !== VY && (0, Vv.jsx)("span", {
              className: "Baf2RecipeMore",
              children: lY("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / VY)
              })
            }), null !== BY && (0, Vv.jsx)(Cv, {
              tier: BY
            })]
          }, bY)
        }))
      })
    }

    function Ov(YY) {
      var QY;
      let {
        def: bY,
        seconds: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)();
      return (0, Vv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Vv.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (QY = bY.fuels) && void 0 !== QY ? QY : []).map((YY => (0, Vv.jsx)(Zv, {
            item: YY,
            amount: 1
          }, YY))), (0, Vv.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Vv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Vv.jsx)(oH.e, {
              name: "bolt"
            }), HY("buildAFactory2Game:recipePower", {
              power: HQ(bY.powerMade),
              seconds: lY
            })]
          })]
        })
      })
    }

    function Wv(YY) {
      let {
        def: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)();
      return (0, Vv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Vv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Vv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Vv.jsx)(oH.e, {
              name: "bolt"
            }), bY("buildAFactory2Game:recipeMixer", {
              cryo: lv((0, vQ.F)(QY, QY.cryoMade), "")
            })]
          })
        })
      })
    }

    function tv(YY) {
      let {
        def: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)();
      return (0, Vv.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Vv.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Vv.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Vv.jsx)(oH.e, {
              name: "bolt"
            }), bY("buildAFactory2Game:recipeCondenser", {
              power: lv((0, vQ.F)(QY, QY.powerPerOp), ""),
              water: lv((0, vQ.F)(QY, QY.fluidMade), "")
            })]
          })
        })
      })
    }

    function Ev(YY) {
      let {
        kind: QY,
        def: bY,
        input: lY,
        tier: HY,
        noSeeds: vY = !1
      } = YY;
      const qY = String(bY.opMs / 1e3);
      return MQ(bY) ? (0, Vv.jsx)(wv, {
        seconds: qY
      }) : bY.field ? (0, Vv.jsx)(dv, {
        fertilised: null !== lY
      }) : bY.table ? (0, Vv.jsx)(gv, {
        tier: HY,
        seconds: qY
      }) : bY.recycles ? (0, Vv.jsxs)(Vv.Fragment, {
        children: [(0, Vv.jsx)(zv, {
          tier: HY,
          seconds: qY,
          noSeeds: vY
        }), (0, Vv.jsx)(iv, {
          tier: HY,
          seconds: qY
        })]
      }) : nQ(bY) ? (0, Vv.jsx)(uv, {
        tier: HY,
        seconds: qY
      }) : void 0 !== bY.fluidMade ? (0, Vv.jsx)(tv, {
        def: bY
      }) : void 0 !== bY.cryoMade ? (0, Vv.jsx)(Wv, {
        def: bY
      }) : void 0 !== bY.powerMade ? (0, Vv.jsx)(Ov, {
        def: bY,
        seconds: qY
      }) : (0, Vv.jsx)(Uv, {
        kind: QY,
        input: lY,
        tier: HY,
        seconds: qY
      })
    }

    function Uv(YY) {
      let {
        kind: QY,
        input: bY,
        tier: lY,
        seconds: HY
      } = YY;
      const {
        t: vY
      } = (0, CH.B)(), qY = NH(), BY = jv(function(YY) {
        const QY = new Map;
        for (const HY of YY) {
          var bY, lY;
          const YY = [HY.output, HY.outputAmount, HY.inputAmount, null === (bY = HY.bonus) || void 0 === bY ? void 0 : bY.item, null === (lY = HY.bonus) || void 0 === lY ? void 0 : lY.chance].join("|"),
            vY = QY.get(YY);
          vY ? vY.inputs.push(HY.input) : QY.set(YY, {
            inputs: [HY.input],
            inputAmount: HY.inputAmount,
            output: HY.output,
            outputAmount: HY.outputAmount,
            bonus: HY.bonus
          })
        }
        return [...QY.values()]
      }(Pv(QY, lY).filter(Yb)), (YY => Av(YY.output))).filter((YY => rv(Av(YY.output), lY, mv(YY.output))));
      return (0, Vv.jsx)(xv, {
        title: vY("buildAFactory2Game:recipesEach", {
          seconds: HY
        }),
        count: BY.length,
        children: BY.map((YY => {
          const QY = null !== bY && YY.inputs.includes(bY),
            HY = YY.inputs.length > 3 ? [QY ? bY : YY.inputs[0]] : YY.inputs,
            BY = Av(YY.output) > lY ? Av(YY.output) : null,
            VY = null === BY && qY.has(YY.output);
          return (0, Vv.jsxs)("li", {
            className: yH()("Baf2Recipe", {
              InUse: QY,
              Locked: null !== BY,
              Far: yv(BY, lY)
            }),
            children: [VY && (0, Vv.jsx)(Fv, {}), HY.map(((QY, bY) => (0, Vv.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [bY > 0 && (0, Vv.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Vv.jsx)(Zv, {
                item: QY,
                amount: YY.inputAmount
              })]
            }, QY))), HY.length < YY.inputs.length && (0, Vv.jsx)(fv, {
              label: vY("buildAFactory2Game:recipeMore", {
                count: String(YY.inputs.length - HY.length)
              }),
              names: YY.inputs.filter((YY => !HY.includes(YY))).map((YY => (0, IH.h)(vY, YY)))
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Vv.jsx)(Zv, {
              item: YY.output,
              amount: YY.outputAmount
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IH.h)(vY, YY.output)
            }), YY.bonus && (0, Vv.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [vY("buildAFactory2Game:recipeBonus", {
                percent: pv(YY.bonus.chance)
              }), (0, Vv.jsx)(Zv, {
                item: YY.bonus.item,
                amount: 1
              })]
            }), null !== BY && (0, Vv.jsx)(Cv, {
              tier: BY
            })]
          }, `${YY.output}|${YY.inputs[0]}`)
        }))
      })
    }

    function Nv(YY) {
      let {
        taught: QY,
        tier: bY
      } = YY;
      const {
        t: lY
      } = (0, CH.B)(), HY = NH(), vY = jv(Object.values(tQ), (YY => YY.tier)).filter((YY => rv(YY.tier, bY)));
      return (0, Vv.jsx)(xv, {
        title: lY("buildAFactory2Game:benchCanMake"),
        count: vY.length,
        startOpen: !1,
        children: vY.map((YY => {
          const vY = YY.tier > bY,
            qY = !vY && HY.has(YY.output);
          return (0, Vv.jsxs)("li", {
            className: yH()("Baf2Recipe", {
              InUse: YY.output === QY,
              Locked: vY,
              Far: yv(vY ? YY.tier : null, bY)
            }),
            children: [qY && (0, Vv.jsx)(Fv, {}), (0, Vv.jsx)(Zv, {
              item: YY.output,
              amount: YY.outputAmount
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IH.h)(lY, YY.output)
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), YY.inputs.map((YY => (0, Vv.jsx)(Zv, {
              item: YY.item,
              amount: YY.amount
            }, YY.item))), vY && (0, Vv.jsx)(Cv, {
              tier: YY.tier
            })]
          }, YY.output)
        }))
      })
    }
    var Iv, sv, nv, Mv, av;
    const Xv = mQ.Generator,
      Tv = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Rv = 1e3 * (null !== (Iv = Xv.powerMade) && void 0 !== Iv ? Iv : 0) / Xv.opMs,
      Sv = Math.min(...(null !== (sv = Xv.fuels) && void 0 !== sv ? sv : []).map((YY => TQ[YY]))) / 1e3,
      Jv = mQ["Volt Engine"],
      kv = 1e3 * (null !== (nv = Jv.powerMade) && void 0 !== nv ? nv : 0) / Jv.opMs,
      Yq = TQ[null !== (Mv = null === (av = Jv.fuels) || void 0 === av ? void 0 : av[0]) && void 0 !== Mv ? Mv : ""] / 1e3;

    function Qq(YY) {
      let {
        item: QY,
        label: bY,
        value: lY,
        note: HY,
        dim: vY
      } = YY;
      return (0, Vv.jsxs)("li", {
        className: yH()("Baf2PowerRow", {
          Dim: vY
        }),
        children: [(0, Vv.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Vv.jsx)(FH.d, {
            itemName: QY,
            amount: 0
          })
        }), (0, Vv.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Vv.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: bY
          }), HY && (0, Vv.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: HY
          })]
        }), (0, Vv.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: lY
        })]
      })
    }

    function bq(YY, QY, bY, lY) {
      var HY;
      const vY = void 0 === lY ? mQ[YY] : function(YY, QY) {
          if (null === QY) return YY;
          let bY = YQ.get(QY);
          return bY || (bY = {
            ...YY,
            powerPerOp: kY(YY, QY),
            farmMob: QY
          }, YQ.set(QY, bY)), bY
        }(mQ[YY], lY),
        qY = QY && vY.couplable ? gQ(vY, bY) : vY;
      return 1e3 * (null !== (HY = qY.powerPerOp) && void 0 !== HY ? HY : 0) / qY.opMs
    }

    function lq(YY) {
      var QY, bY, lY, HY, vY, qY, BY, VY;
      let {
        message: yY
      } = YY;
      const {
        t: pY
      } = (0, CH.B)(), ZY = (YY, QY) => pY("buildAFactory2Game:powerPerSecond", {
        rate: lv(YY, QY)
      }), [fY, CY] = yY.baf2PowerGenerators, oY = yY.baf2PowerGeneratorFuel, FY = yY.baf2PowerSunPanels, xY = null !== (QY = yY.baf2PowerSunShare) && void 0 !== QY ? QY : 1, KY = yY.baf2PowerVaults, eY = yY.baf2PowerUsers, [DY, GY] = null !== (bY = yY.baf2PowerEngines) && void 0 !== bY ? bY : [0, 0], AY = null !== (lY = yY.baf2PowerEngineCells) && void 0 !== lY ? lY : 0, LY = null !== (HY = yY.baf2PowerPads) && void 0 !== HY ? HY : 0, mY = null !== (vY = yY.baf2PowerCharge) && void 0 !== vY ? vY : 0, [PY, rY] = null !== (qY = yY.baf2PowerReactors) && void 0 !== qY ? qY : [0, 0], [jY, cY] = null !== (BY = yY.baf2PowerBatteries) && void 0 !== BY ? BY : [0, 0];
      let hY = pY("buildAFactory2Game:powerEngineCells", {
        amount: String(AY)
      });
      AY > 0 && GY > 0 && (hY = pY("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(AY),
        time: qv(pY, AY * Yq / GY)
      }));
      let wY = pY("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(oY)
      });
      oY > 0 && CY > 0 && (wY = pY("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(oY),
        time: qv(pY, oY * Sv / CY)
      }));
      const dY = fY + DY + FY + PY;
      return (0, Vv.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Vv.jsxs)("section", {
          children: [(0, Vv.jsxs)("h3", {
            children: [pY("buildAFactory2Game:powerMaking"), (0, Vv.jsx)("span", {
              children: ZY(yY.baf2PowerMadePerS, "+")
            })]
          }), (0, Vv.jsxs)("ul", {
            children: [0 === dY && (0, Vv.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: pY("buildAFactory2Game:powerNoMakers")
            }), fY > 0 && (0, Vv.jsx)(Qq, {
              item: "Generator",
              label: `${(0,IH.h)(pY,"Generator")} \xd7${fY}`,
              note: `${pY("buildAFactory2Game:powerRunning",{amount:String(CY)})} \xb7 ${wY}`,
              value: ZY(CY * Rv, "+"),
              dim: 0 === CY
            }), DY > 0 && (0, Vv.jsx)(Qq, {
              item: "Volt Engine",
              label: `${(0,IH.h)(pY,"Volt Engine")} \xd7${DY}`,
              note: `${pY("buildAFactory2Game:powerRunning",{amount:String(GY)})} \xb7 ${hY}`,
              value: ZY(GY * kv, "+"),
              dim: 0 === GY
            }), FY > 0 && (0, Vv.jsx)(Qq, {
              item: "Solar Panel",
              label: `${(0,IH.h)(pY,"Solar Panel")} \xd7${FY}`,
              note: pY(xY < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: ZY(4 * FY * xY, "+")
            }), PY > 0 && (0, Vv.jsx)(Qq, {
              item: "Reactor Frame",
              label: `${pY("buildAFactory2Game:powerReactors")} \xd7${PY}`,
              note: pY("buildAFactory2Game:powerRunning", {
                amount: String(rY)
              }),
              value: ZY(null !== (VY = yY.baf2PowerReactorPerS) && void 0 !== VY ? VY : 0, "+"),
              dim: 0 === rY
            })]
          })]
        }), (0, Vv.jsxs)("section", {
          children: [(0, Vv.jsxs)("h3", {
            children: [pY("buildAFactory2Game:powerStorage"), (0, Vv.jsx)("span", {
              children: HQ(yY.baf2PowerCap)
            })]
          }), (KY > 0 || jY > 0) && (0, Vv.jsxs)("ul", {
            children: [KY > 0 && (0, Vv.jsx)(Qq, {
              item: "Charge Vault",
              label: `${(0,IH.h)(pY,"Charge Vault")} \xd7${KY}`,
              value: `+${HQ(8e3*KY)}`
            }), jY > 0 && (0, Vv.jsx)(Qq, {
              item: "Battery Cell",
              label: `${pY("buildAFactory2Game:powerBatteries")} \xd7${jY}`,
              value: `+${HQ(cY)}`
            })]
          })]
        }), (0, Vv.jsxs)("section", {
          children: [(0, Vv.jsxs)("h3", {
            children: [pY("buildAFactory2Game:powerUsing"), (0, Vv.jsx)("span", {
              children: ZY(yY.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Vv.jsxs)("ul", {
            children: [0 === eY.length && 0 === LY && 0 === mY && (0, Vv.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: pY("buildAFactory2Game:powerNoUsers")
            }), eY.map((YY => {
              let [QY, bY, lY, HY, vY = 1, qY] = YY, BY = bY ? pY(Tv[vY - 1], {
                name: (0, IH.h)(pY, QY)
              }) : (0, IH.h)(pY, QY);
              return void 0 !== qY && (BY = pY("buildAFactory2Game:powerFarmName", {
                name: BY,
                mob: pY(RY(qY))
              })), (0, Vv.jsx)(Qq, {
                item: QY,
                label: `${BY} \xd7${lY}`,
                note: pY("buildAFactory2Game:powerRunning", {
                  amount: String(HY)
                }),
                value: HY > 0 ? ZY(HY * bq(QY, bY, vY, qY), "\u2212") : pY("buildAFactory2Game:powerIdle"),
                dim: 0 === HY
              }, `${QY}|${bY}|${vY}|${qY}`)
            })), LY > 0 && (0, Vv.jsx)(Qq, {
              item: "Charging Pad",
              label: `${(0,IH.h)(pY,"Charging Pad")} \xd7${LY}`,
              value: pY("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), mY > 0 && (0, Vv.jsx)(Qq, {
              item: "Homestead Core",
              label: pY("buildAFactory2Game:powerCharge"),
              value: ZY(mY, "\u2212")
            }), yY.baf2PowerStarved > 0 && (0, Vv.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Vv.jsx)(oH.e, {
                name: "triangle-exclamation"
              }), pY("buildAFactory2Game:powerStarved", {
                amount: String(yY.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Hq = bY(6682),
      vq = bY(1900),
      qq = bY(41315);
    class Bq extends qq.e {}

    function Vq(YY, QY) {
      const bY = () => {
          const bY = YY.get();
          if (!bY || !QY) return bY;
          const [lY, HY, vY] = bY.baf2PowerAt;
          return lY === QY[0] && HY === QY[1] && vY === QY[2] ? bY : null
        },
        [HY, vY] = (0, lY.useState)(bY);
      return (0, lY.useEffect)((() => (vY(bY()), YY.subscribe((() => {
        vY(bY())
      })))), [YY, ...null !== QY && void 0 !== QY ? QY : []]), HY
    }

    function yq(YY) {
      return {
        stored: YY.baf2PowerStored,
        cap: YY.baf2PowerCap,
        madePerS: YY.baf2PowerMadePerS,
        usedPerS: YY.baf2PowerUsedPerS
      }
    }

    function pq(YY) {
      let {
        stored: QY,
        cap: bY
      } = YY;
      return (0, Vv.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Vv.jsx)("div", {
          style: {
            width: `${Math.min(100,100*QY/Math.max(1,bY))}%`
          }
        })
      })
    }

    function Zq(YY) {
      let {
        figures: QY,
        labelled: bY = !1
      } = YY;
      const {
        t: lY
      } = (0, CH.B)(), HY = QY.madePerS - QY.usedPerS, {
        text: vY,
        draining: qY
      } = function(YY, QY) {
        let {
          stored: bY,
          cap: lY,
          madePerS: HY,
          usedPerS: vY
        } = QY;
        const qY = HY - vY;
        return bY >= lY ? {
          text: YY("buildAFactory2Game:powerFull"),
          draining: !1
        } : qY > .05 ? {
          text: YY("buildAFactory2Game:powerFullIn", {
            time: qv(YY, (lY - bY) / qY)
          }),
          draining: !1
        } : qY < -.05 ? {
          text: YY("buildAFactory2Game:powerEmptyIn", {
            time: qv(YY, bY / -qY)
          }),
          draining: !0
        } : {
          text: YY("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(lY, QY);
      return (0, Vv.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Vv.jsx)(pq, {
          stored: QY.stored,
          cap: QY.cap
        }), (0, Vv.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Vv.jsx)("span", {
            children: lY(bY ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: HQ(QY.stored),
              cap: HQ(QY.cap)
            })
          }), (0, Vv.jsxs)("span", {
            className: yH()("Baf2PowerNet", {
              Draining: qY
            }),
            children: [lY("buildAFactory2Game:powerPerSecond", {
              rate: lv(Math.abs(HY), HY < 0 ? "\u2212" : "+")
            }), " \xb7 ", vY]
          })]
        })]
      })
    }

    function fq(YY) {
      let {
        stored: QY,
        cap: bY,
        rates: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)();
      return lY ? (0, Vv.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Vv.jsx)(Zq, {
          figures: {
            stored: QY,
            cap: bY,
            madePerS: lY[0],
            usedPerS: lY[1]
          },
          labelled: !0
        })
      }) : (0, Vv.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Vv.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Vv.jsx)(pq, {
            stored: QY,
            cap: bY
          }), (0, Vv.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Vv.jsx)("span", {
              children: HY("buildAFactory2Game:powerStoredLabelled", {
                stored: HQ(QY),
                cap: HQ(bY)
              })
            })
          })]
        })
      })
    }

    function Cq(YY) {
      let {
        store: QY,
        close: bY
      } = YY;
      const {
        t: lY
      } = (0, CH.B)(), HY = Vq(QY);
      return (0, Vv.jsx)(Hq.c, {
        close: bY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Vv.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              children: [(0, Vv.jsx)("h2", {
                id: "baf2PowerTitle",
                children: lY("buildAFactory2Game:powerTitle")
              }), (0, Vv.jsx)("p", {
                children: lY("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Vv.jsx)(vq.j, {
              onClick: bY
            })]
          }), HY && (0, Vv.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Vv.jsx)(Zq, {
              figures: yq(HY)
            }), (0, Vv.jsx)(lq, {
              message: HY
            })]
          })]
        })
      })
    }

    function oq(YY) {
      var QY;
      let {
        kind: bY,
        def: HY,
        Cb: vY,
        power: qY,
        stored: BY,
        cap: VY
      } = YY;
      const {
        t: yY
      } = (0, CH.B)(), pY = Vq(qY, vY), [ZY, fY] = (0, lY.useState)(!1);
      return (0, Vv.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Vv.jsx)(Ev, {
          kind: bY,
          def: HY,
          input: null,
          tier: null !== (QY = null === pY || void 0 === pY ? void 0 : pY.baf2PowerTier) && void 0 !== QY ? QY : 1
        }), (0, Vv.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: yY("buildAFactory2Game:powerTitle")
        }), pY && (0, Vv.jsx)(Zq, {
          figures: yq(pY)
        }), !pY && (0, Vv.jsx)(fq, {
          stored: BY,
          cap: VY,
          rates: null
        }), pY && (0, Vv.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            fY(!ZY)
          },
          "aria-expanded": ZY,
          children: yY(ZY ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), pY && ZY && (0, Vv.jsx)(lq, {
          message: pY
        })]
      })
    }
    class Fq {
      constructor(YY) {
        this.sendMessageToServer = YY, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(YY, QY) {
        this.sendMessageToServer(YY, QY)
      }
      sendIslandEdit(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = bY, this.send(YY, QY), this.islandEdits.count
      }
      syncIslandEdits(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: bY
        } = this, lY = QY - bY.lastAtMs < AH.c;
        bY.count = lY ? Math.max(bY.count, YY) : YY
      }
    }
    const xq = (0, lY.createContext)(null);

    function Kq() {
      const YY = (0, lY.useContext)(xq);
      if (!YY) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return YY
    }

    function eq(YY, QY) {
      return null !== QY && void 0 !== QY ? QY : 1 === YY
    }

    function Dq(YY, QY) {
      return YY.every((YY => {
        var bY;
        let [lY, , HY] = YY;
        return !eq(HY, null === (bY = QY.get(lY)) || void 0 === bY ? void 0 : bY.kp)
      }))
    }

    function Gq(YY, QY, bY) {
      if (0 === YY.size) return YY;
      const lY = new Map(YY);
      for (const [HY, vY] of YY) {
        const YY = QY.find((YY => {
          let [QY] = YY;
          return QY === HY
        }));
        (!YY || vY.kp === (1 === YY[2]) || vY.atMs < bY) && lY.delete(HY)
      }
      return lY
    }

    function Aq(YY) {
      var QY;
      let {
        Cb: bY,
        input: HY,
        drops: vY,
        seconds: qY
      } = YY;
      const {
        t: BY
      } = (0, CH.B)(), VY = Kq(), [yY, pY] = (0, lY.useState)(new Map);
      (0, lY.useEffect)((() => {
        vY && pY((YY => Gq(YY, vY, Date.now() - AH.c)))
      }), [vY]), (0, lY.useEffect)((() => {
        const YY = function(YY, QY) {
          let bY = null;
          for (const {
              atMs: lY
            }
            of YY.values()) bY = null === bY ? lY : Math.min(bY, lY);
          return null === bY ? null : bY + QY
        }(yY, AH.c);
        if (null === YY || !vY) return;
        const QY = setTimeout((() => {
          pY((YY => Gq(YY, vY, Date.now() - AH.c)))
        }), Math.max(0, YY - Date.now()) + 1);
        return () => {
          clearTimeout(QY)
        }
      }), [yY, vY]);
      const ZY = SY(HY),
        fY = null !== ZY && null !== vY && Dq(vY, yY),
        CY = function(YY, QY, bY) {
          return null === YY || null === QY || Dq(QY, bY) ? 0 : aY[nY[YY]]
        }(ZY, vY, yY);
      return (0, Vv.jsxs)(xv, {
        title: BY("buildAFactory2Game:farmDropsTitle", {
          seconds: qY
        }),
        count: null !== (QY = null === vY || void 0 === vY ? void 0 : vY.length) && void 0 !== QY ? QY : 0,
        children: [CY > 0 && (0, Vv.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: BY("buildAFactory2Game:farmDropsPower", {
            power: String(CY)
          })
        }), (null === ZY || !vY) && (0, Vv.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: BY("buildAFactory2Game:farmDropsEmpty")
        }), fY && (0, Vv.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: BY("buildAFactory2Game:farmDropsAllVoided")
        }), null !== ZY && (null === vY || void 0 === vY ? void 0 : vY.map((YY => {
          var QY;
          let [lY, HY, vY] = YY;
          const qY = HY < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            ZY = eq(vY, null === (QY = yY.get(lY)) || void 0 === QY ? void 0 : QY.kp);
          return (0, Vv.jsxs)("li", {
            className: yH()("Baf2Recipe Baf2FarmDrop", {
              Voided: !ZY
            }),
            children: [(0, Vv.jsx)(Zv, {
              item: lY,
              amount: 1
            }), (0, Vv.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IH.h)(BY, lY)
            }), (0, Vv.jsx)("span", {
              className: "Baf2FarmRate",
              children: BY(qY, {
                amount: String(HY)
              })
            }), (0, Vv.jsx)("button", {
              type: "button",
              className: yH()("Baf2FarmToggle SmallTextBold", {
                Kept: ZY
              }),
              "aria-pressed": ZY,
              onClick: () => {
                pY(new Map(yY).set(lY, {
                  kp: !ZY,
                  atMs: Date.now()
                })), VY.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [bY[0], bY[1], bY[2]],
                  baf2FarmVoidItem: lY
                })
              },
              children: BY(ZY ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, lY)
        })))]
      })
    }
    var Lq;
    const mq = String(null !== (Lq = mQ.Synthesizer.waterPerOp) && void 0 !== Lq ? Lq : 0);

    function Pq(YY) {
      let {
        Cb: QY,
        taught: bY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), vY = Kq(), [qY, BY] = (0, lY.useState)(null);
      (0, lY.useEffect)((() => {
        null !== qY && bY === qY && BY(null)
      }), [qY, bY]);
      const VY = null !== qY && void 0 !== qY ? qY : bY;
      let yY = HY("buildAFactory2Game:synthPick");
      return null !== VY && (yY = HY("buildAFactory2Game:synthGrows", {
        name: (0, IH.h)(HY, VY),
        input: (0, IH.h)(HY, oQ),
        water: mq
      })), (0, Vv.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Vv.jsx)("div", {
          className: yH()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === VY
          }),
          children: yY
        }), (0, Vv.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: FQ.map(((YY, bY) => {
            const lY = (0, IH.h)(HY, YY),
              qY = YY === VY;
            return (0, Vv.jsx)("li", {
              children: (0, Vv.jsx)("button", {
                type: "button",
                className: yH()("Baf2SynthTile", {
                  Selected: qY
                }),
                title: lY,
                "aria-label": lY,
                "aria-pressed": qY,
                onClick: () => {
                  qY || (BY(YY), vY.send("baf2Synth", {
                    baf2SynthAt: [QY[0], QY[1], QY[2]],
                    baf2SynthChoice: bY
                  }))
                },
                children: (0, Vv.jsx)(FH.d, {
                  itemName: YY,
                  amount: 0
                })
              })
            }, YY)
          }))
        })]
      })
    }
    const rq = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function jq(YY) {
      let {
        kind: QY,
        tier: bY,
        coupled: lY,
        level: HY,
        slot: vY
      } = YY;
      const {
        t: qY
      } = (0, CH.B)(), VY = lQ(rQ);
      if (!lY && null !== bY && bY < VY) return (0, Vv.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Vv.jsx)(oH.e, {
            name: "lock"
          })
        }), (0, Vv.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: qY("buildAFactory2Game:upgradeLocked")
        }), (0, Vv.jsx)("span", {
          className: "Baf2TierTag",
          children: qY("buildAFactory2Game:tierTag", {
            tier: String(VY)
          })
        })]
      });
      const yY = function(YY, QY) {
          if (BY() && "Crusher" !== YY && null !== QY) {
            if (cq(cQ, QY)) return {
              item: cQ,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (cq(jQ, QY)) return {
              item: jQ,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: rQ,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(QY, bY),
        pY = qY(lY ? rq[HY - 1] : yY.emptyKey),
        ZY = null !== bY ? function(YY, QY, bY, lY) {
          if (!BY() || !bY || "Crusher" === YY || QY < 10) return null;
          const HY = lQ(cQ);
          if (lY < 3 && HY > 1 && (2 === lY || QY >= HY)) return {
            tier: HY,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const vY = lQ(jQ);
          if (1 === lY && vY > 1) return {
            tier: vY,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(QY, bY, lY, HY) : null;
      return (0, Vv.jsxs)("div", {
        className: yH()("Baf2UpgradeSocket", {
          Fitted: lY
        }),
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [lY && vY, !lY && (0, Vv.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Vv.jsx)(FH.d, {
              itemName: yY.item,
              amount: 0
            })
          })]
        }), (0, Vv.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Vv.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: qY("buildAFactory2Game:upgradeTitle")
          }), (0, Vv.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: pY
          }), lY && HY >= 2 && "Crusher" === QY && (0, Vv.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: qY("buildAFactory2Game:couplerCrusherHint")
          }), ZY && null !== bY && bY < ZY.tier && (0, Vv.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Vv.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Vv.jsx)(oH.e, {
                name: "lock"
              })
            }), qY(ZY.lockedKey), (0, Vv.jsx)("span", {
              className: "Baf2TierTag",
              children: qY("buildAFactory2Game:tierTag", {
                tier: String(ZY.tier)
              })
            })]
          }), ZY && null !== bY && bY >= ZY.tier && (0, Vv.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: qY(ZY.nextKey)
          })]
        })]
      })
    }

    function cq(YY, QY) {
      const bY = lQ(YY);
      return bY > 1 && QY >= bY
    }
    var hq = bY(42321);
    const wq = (0, vQ.F)(mQ.Condenser, mQ.Condenser.fluidMade),
      dq = .05;
    class gq extends qq.e {}

    function zq(YY) {
      return lv(YY, "")
    }

    function iq(YY, QY, bY) {
      return YY(QY ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: bY
      })
    }

    function uq(YY, QY, bY, lY) {
      return bY <= dq && lY <= dq ? null : lY <= dq || bY <= dq ? iq(YY, QY, lY <= dq ? lv(bY, "+") : lv(lY, "\u2212")) : YY(QY ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: zq(bY),
        used: zq(lY)
      })
    }

    function Oq(YY, QY) {
      return Math.min(100, 100 * YY / Math.max(1, QY))
    }

    function Wq(YY) {
      let {
        stored: QY,
        cap: bY,
        netPerS: lY,
        rates: HY,
        cryo: vY
      } = YY;
      const {
        t: qY
      } = (0, CH.B)(), BY = function(YY, QY, bY, lY) {
        return bY <= 0 ? YY("buildAFactory2Game:waterNoStorage") : QY >= bY ? YY("buildAFactory2Game:powerFull") : lY > dq ? YY("buildAFactory2Game:powerFullIn", {
          time: qv(YY, (bY - QY) / lY)
        }) : lY < -.05 ? QY <= 0 ? YY("buildAFactory2Game:waterEmpty") : YY("buildAFactory2Game:powerEmptyIn", {
          time: qv(YY, QY / -lY)
        }) : YY("buildAFactory2Game:powerSteady")
      }(qY, QY, bY, lY), VY = bY > 0 && QY < bY && Math.abs(lY) <= dq, yY = qY(vY ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), pY = null !== HY ? `${HY} \xb7 ${BY}` : VY ? yY : `${yY} \xb7 ${BY}`;
      return (0, Vv.jsxs)(Vv.Fragment, {
        children: [(0, Vv.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Vv.jsx)("div", {
            style: {
              width: `${Oq(QY,bY)}%`
            }
          })
        }), (0, Vv.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Vv.jsx)("span", {
            children: bY > 0 && qY("buildAFactory2Game:powerStored", {
              stored: (0, vQ.P)(QY),
              cap: (0, vQ.P)(bY)
            })
          }), (0, Vv.jsx)("span", {
            className: yH()("Baf2WaterNet", {
              Draining: lY < -.05
            }),
            children: pY
          })]
        })]
      })
    }

    function tq(YY) {
      let {
        water: QY,
        at: bY,
        side: lY = null
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), vY = Kq(), [qY, BY, VY] = QY;
      return (0, Vv.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Vv.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: HY(null === lY ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${lY}`)
          }), (0, Vv.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              vY.send(vQ.D, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [bY[0], bY[1], bY[2]],
                baf2WaterOpenCryo: "cryoOut" === lY
              })
            },
            children: HY("buildAFactory2Game:waterDetails")
          })]
        }), (0, Vv.jsx)(Wq, {
          stored: qY,
          cap: BY,
          netPerS: VY,
          rates: iq(HY, "cryoOut" === lY, lv(Math.abs(VY), VY < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === lY
        })]
      })
    }

    function Eq(YY, QY) {
      var bY, lY, HY;
      const vY = !0 === QY.baf2WaterCryo,
        qY = null !== (bY = null === (lY = QY.baf2WaterMakers.find((YY => YY[0] === (vY ? vQ.b : "Condenser")))) || void 0 === lY ? void 0 : lY[1]) && void 0 !== bY ? bY : 0,
        BY = [],
        VY = (QY, bY, lY) => {
          QY > 0 && BY.push(YY(1 === QY ? bY : lY, {
            count: String(QY)
          }))
        };
      return vY ? VY(qY, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : VY(qY, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), VY(null !== (HY = QY.baf2WaterPipes) && void 0 !== HY ? HY : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), VY(QY.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), BY.join(" \xb7 ")
    }

    function Uq(YY, QY) {
      if (!0 === QY.baf2WaterCryo) return function(YY, QY) {
        const bY = mQ[vQ.b];
        switch (QY.baf2WaterThis) {
          case "pipe":
            return {
              text: YY("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: YY("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: YY("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: YY("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: YY("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: YY("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: YY("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var lY;
            const [HY, vY] = null !== (lY = QY.baf2WaterThisRates) && void 0 !== lY ? lY : [(0, vQ.F)(bY, bY.cryoMade), (0, vQ.F)(bY, bY.powerPerOp)];
            return !0 === QY.baf2WaterDriven ? {
              text: YY("buildAFactory2Game:cryoThisMixerDriven", {
                rate: zq(HY)
              }),
              bad: !1
            } : {
              text: YY("buildAFactory2Game:cryoThisMixer", {
                rate: zq(HY),
                power: zq(vY)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: YY("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(YY, QY);
      const bY = !0 === QY.baf2WaterDriven,
        lY = mQ.Condenser;
      switch (QY.baf2WaterThis) {
        case "pipe":
          return {
            text: YY("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: YY("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: YY("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: YY("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: YY("buildAFactory2Game:waterThisTank", {
              tank: (0, vQ.P)(vQ.u),
              cap: (0, vQ.P)(QY.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var HY;
          const [vY, qY] = null !== (HY = QY.baf2WaterThisRates) && void 0 !== HY ? HY : [wq, (0, vQ.F)(lY, lY.powerPerOp)];
          return bY ? {
            text: YY("buildAFactory2Game:waterThisCondenserDriven", {
              rate: zq(vY)
            }),
            bad: !1
          } : {
            text: YY("buildAFactory2Game:waterThisCondenser", {
              rate: zq(vY),
              power: zq(qY)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: YY("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Nq(YY, QY) {
      const bY = QY.baf2WaterMakers.some((YY => !0 === YY[5]));
      if (!0 === QY.baf2WaterCryo) {
        const lY = QY.baf2WaterUsedPerS - QY.baf2WaterMadePerS,
          HY = bY || lY <= dq ? 0 : (0, vQ.E)(lY);
        return 0 === HY ? null : HY > 1 ? YY("buildAFactory2Game:cryoNextMixers", {
          mixers: String(HY)
        }) : YY("buildAFactory2Game:cryoNextOne")
      }
      const lY = bY ? null : function(YY, QY) {
        const bY = QY - YY;
        return bY <= dq ? null : Math.ceil(bY / wq)
      }(QY.baf2WaterMadePerS, QY.baf2WaterUsedPerS);
      return null === lY ? null : lY > 1 ? YY("buildAFactory2Game:waterNextCondensers", {
        condensers: String(lY)
      }) : YY("buildAFactory2Game:waterNextOne")
    }

    function Iq(YY) {
      let {
        item: QY,
        label: bY,
        note: lY,
        value: HY,
        dim: vY,
        bad: qY
      } = YY;
      return (0, Vv.jsxs)("li", {
        className: yH()("Baf2WaterRow", {
          Dim: vY,
          Bad: qY
        }),
        children: [(0, Vv.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Vv.jsx)(FH.d, {
            itemName: QY,
            amount: 0
          })
        }), (0, Vv.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Vv.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: bY
          }), lY && (0, Vv.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: lY
          })]
        }), (0, Vv.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: HY
        })]
      })
    }

    function sq(YY) {
      return hq.n[YY] ? YY : "Reactor Port"
    }

    function nq(YY) {
      let {
        message: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)(), lY = !0 === QY.baf2WaterCryo, HY = (YY, QY) => iq(bY, lY, lv(YY, QY));
      return (0, Vv.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Vv.jsxs)("section", {
          children: [(0, Vv.jsxs)("h3", {
            children: [bY("buildAFactory2Game:waterMakes"), (0, Vv.jsx)("span", {
              children: HY(QY.baf2WaterMadePerS, "+")
            })]
          }), (0, Vv.jsxs)("ul", {
            children: [0 === QY.baf2WaterMakers.length && (0, Vv.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: bY(lY ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), QY.baf2WaterMakers.map((YY => {
              let [QY, lY, vY, qY, BY, VY] = YY;
              const yY = bY("buildAFactory2Game:powerRunning", {
                amount: String(vY)
              });
              let pY = BY > 0 ? bY("buildAFactory2Game:waterMakerPower", {
                running: yY,
                power: zq(BY)
              }) : yY;
              return VY && (pY = bY(0 === vY && qY <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Vv.jsx)(Iq, {
                item: QY,
                label: `${(0,IH.h)(bY,QY)} \xd7${lY}`,
                note: pY,
                value: vY > 0 || VY && qY > 0 ? HY(qY, "+") : bY("buildAFactory2Game:powerIdle"),
                dim: 0 === vY && !VY,
                bad: VY
              }, QY)
            }))]
          })]
        }), (0, Vv.jsxs)("section", {
          children: [(0, Vv.jsxs)("h3", {
            children: [bY("buildAFactory2Game:waterUses"), (0, Vv.jsx)("span", {
              children: HY(QY.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Vv.jsxs)("ul", {
            children: [0 === QY.baf2WaterUsers.length && (0, Vv.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: bY(lY ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), QY.baf2WaterUsers.map((YY => {
              let [QY, lY, vY, qY] = YY;
              const BY = hq.n[QY] ? (0, IH.h)(bY, QY) : QY;
              return (0, Vv.jsx)(Iq, {
                item: sq(QY),
                label: lY > 1 ? `${BY} \xd7${lY}` : BY,
                note: qY ? bY("buildAFactory2Game:waterPortFirst") : void 0,
                value: vY > 0 ? HY(vY, "\u2212") : bY("buildAFactory2Game:powerIdle"),
                dim: 0 === vY
              }, QY)
            }))]
          })]
        })]
      })
    }

    function Mq(YY) {
      var QY, bY, lY, HY, vY;
      let {
        store: qY,
        close: BY
      } = YY;
      const {
        t: VY
      } = (0, CH.B)(), yY = (0, qq.h)(qY), pY = null !== (QY = null === yY || void 0 === yY ? void 0 : yY.baf2WaterStored) && void 0 !== QY ? QY : 0, ZY = null !== (bY = null === yY || void 0 === yY ? void 0 : yY.baf2WaterCap) && void 0 !== bY ? bY : 0, fY = null !== (lY = null === yY || void 0 === yY ? void 0 : yY.baf2WaterMadePerS) && void 0 !== lY ? lY : 0, CY = null !== (HY = null === yY || void 0 === yY ? void 0 : yY.baf2WaterUsedPerS) && void 0 !== HY ? HY : 0, oY = null !== (vY = null === yY || void 0 === yY ? void 0 : yY.baf2WaterNetPerS) && void 0 !== vY ? vY : fY - CY, FY = yY && Uq(VY, yY), xY = yY && Nq(VY, yY), KY = !0 === (null === yY || void 0 === yY ? void 0 : yY.baf2WaterCryo);
      return (0, Vv.jsx)(Hq.c, {
        close: BY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Vv.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== yY && ZY <= 0 ? (0, Vv.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Vv.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Vv.jsx)(FH.d, {
                  itemName: KY ? Hb.h : vQ.m,
                  amount: 0
                })
              }), (0, Vv.jsxs)("div", {
                children: [(0, Vv.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: VY(KY ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), yY && (0, Vv.jsx)("p", {
                  children: Eq(VY, yY)
                })]
              })]
            }), (0, Vv.jsx)(vq.j, {
              onClick: BY
            })]
          }), yY && FY && (0, Vv.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Vv.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Vv.jsx)(Wq, {
                stored: pY,
                cap: ZY,
                netPerS: oY,
                cryo: KY,
                rates: uq(VY, KY, fY, CY)
              })
            }), (0, Vv.jsx)("div", {
              className: yH()("Baf2WaterThis", {
                Bad: FY.bad
              }),
              children: FY.text
            }), yY.baf2WaterDriven && (0, Vv.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Vv.jsx)(oH.e, {
                name: "bolt"
              }), VY(KY ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), xY && (0, Vv.jsx)("p", {
              className: "Baf2WaterNext",
              children: xY
            }), (0, Vv.jsx)(nq, {
              message: yY
            })]
          })]
        })
      })
    }

    function aq(YY) {
      let {
        requests: QY,
        children: bY
      } = YY;
      return (0, Vv.jsx)(xq.Provider, {
        value: QY,
        children: (0, Vv.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: YY => {
            YY.repeat && "Enter" === YY.key && (YY.preventDefault(), YY.stopPropagation())
          },
          children: bY
        })
      })
    }
    class Xq {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(YY, QY) {
        const bY = this.get(YY);
        bY && null === QY.opLeftMs && null === QY.fuelLeftMs && QY.status === bY.status ? QY = {
          ...QY,
          opLeftMs: bY.opLeftMs,
          fuelLeftMs: bY.fuelLeftMs,
          burning: bY.burning
        } : this.updates++, this.pos = YY, this.view = QY;
        for (const lY of this.listeners) lY()
      }
      get(YY) {
        return null !== this.pos && this.pos[0] === YY[0] && this.pos[1] === YY[1] && this.pos[2] === YY[2] ? this.view : null
      }
      forget(YY) {
        null !== this.get(YY) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function Tq(YY, QY, bY, lY) {
      return "noFuel" === QY && lY && !XQ(mQ[YY]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === QY && !0 === (null === bY || void 0 === bY ? void 0 : bY.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === QY && !0 === (null === bY || void 0 === bY ? void 0 : bY.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === QY && !0 === (null === bY || void 0 === bY ? void 0 : bY.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === QY && !0 === (null === bY || void 0 === bY ? void 0 : bY.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Rq(QY, bY) ? "buildAFactory2Game:machineStatus_noInputShort" : function(YY, QY) {
        const bY = mQ[YY];
        if ("noFuel" === QY && void 0 !== bY.fuels) return XQ(bY) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (bY.mobFarm && ("noInput" === QY || "badInput" === QY)) return `buildAFactory2Game:machineStatus_${QY}MobFarm`;
        if ("outputFull" === QY && (void 0 !== bY.table || bY.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === QY && OQ(bY)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== bY.cryoMade && ("noInput" === QY || "noOutlet" === QY || "fluidFull" === QY)) return `buildAFactory2Game:machineStatus_${QY}Mixer`;
        return `buildAFactory2Game:machineStatus_${QY}`
      }(YY, QY)
    }

    function Rq(YY, QY) {
      return "noInput" === YY && null !== QY && void 0 !== QY && QY.input && QY.inputShort ? {
        input: QY.input,
        short: QY.inputShort
      } : null
    }

    function Sq(YY) {
      return pH(YY) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== YY.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Jq(YY) {
      const QY = (0, IY.Ud)(YY);
      return `Baf2Pane Baf2Pane${QY.charAt(0).toUpperCase()}${QY.slice(1)}`
    }

    function kq(YY, QY) {
      const [bY, HY] = (0, lY.useState)((() => YY.get(QY)));
      return (0, lY.useEffect)((() => {
        HY(YY.get(QY));
        const bY = YY.subscribe((() => {
          HY(YY.get(QY))
        }));
        return () => {
          bY(), YY.forget(QY)
        }
      }), [YY, ...QY]), bY
    }

    function YB(YY, QY, bY, lY) {
      const HY = mQ[YY],
        vY = QY && HY.couplable ? gQ(HY, bY) : HY,
        qY = null !== lY && nQ(vY) ? function(YY, QY) {
          var bY;
          return null !== (bY = null !== QY && nQ(YY) ? SQ[QY] : void 0) && void 0 !== bY ? bY : YY.opMs
        }(vY, JQ(lY)) : vY.opMs;
      return qY === vY.opMs ? vY : {
        ...vY,
        opMs: qY
      }
    }

    function QB(YY) {
      let {
        running: QY,
        opMs: bY,
        opLeftMs: lY,
        updateCount: HY
      } = YY;
      return (0, Vv.jsx)("div", {
        className: yH()("Baf2MachineProgress", {
          Running: QY
        }),
        children: (0, Vv.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: bY / 1e3 + "s",
            animationDelay: null === lY ? void 0 : (lY - bY) / 1e3 + "s"
          }
        }, HY)
      })
    }

    function bB(YY) {
      let {
        running: QY,
        leftMs: bY,
        periodMs: lY,
        updateCount: HY
      } = YY;
      const {
        t: vY
      } = (0, CH.B)(), qY = Math.min(Math.max(null !== bY && void 0 !== bY ? bY : 0, 0), lY), BY = QY && qY > 0, VY = vY("buildAFactory2Game:machineBarFuel");
      return (0, Vv.jsx)("div", {
        className: yH()("Baf2FuelBurn", {
          Draining: BY
        }),
        role: "img",
        title: VY,
        "aria-label": VY,
        children: (0, Vv.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: BY ? {
            animationDuration: lY / 1e3 + "s",
            animationDelay: (qY - lY) / 1e3 + "s"
          } : {
            transform: `scaleY(${qY/lY})`
          }
        }, HY)
      })
    }

    function lB(YY, QY, bY) {
      let [lY, HY] = bY;
      const vY = 1 !== lY ? fH(QY) : null;
      return {
        amount: lY,
        have: HY,
        item: YY(vY || (0, IH.e)(QY))
      }
    }

    function HB(YY) {
      return nQ(YY) ? "buildAFactory2Game:machineBarMining" : MQ(YY) ? "buildAFactory2Game:machineBarCutting" : void 0 !== YY.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function vB(YY) {
      var QY, bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY, KY, eY, DY;
      let {
        kind: GY,
        Cb: AY,
        store: LY,
        power: mY,
        renderSlot: PY
      } = YY;
      const {
        t: rY
      } = (0, CH.B)(), jY = kq(LY, AY), cY = mQ[GY], hY = null !== (QY = null === jY || void 0 === jY ? void 0 : jY.coupled) && void 0 !== QY && QY, wY = null !== (bY = null === jY || void 0 === jY ? void 0 : jY.couplerLevel) && void 0 !== bY ? bY : 1, dY = YB(GY, hY, wY, null !== (lY = null === jY || void 0 === jY || null === (HY = jY.dug) || void 0 === HY ? void 0 : HY.item) && void 0 !== lY ? lY : null), gY = null !== (vY = null === jY || void 0 === jY ? void 0 : jY.status) && void 0 !== vY ? vY : null, zY = null !== (qY = null === jY || void 0 === jY ? void 0 : jY.power) && void 0 !== qY ? qY : null, iY = null !== (BY = null === jY || void 0 === jY ? void 0 : jY.opLeftMs) && void 0 !== BY ? BY : null, uY = null !== (VY = null === jY || void 0 === jY ? void 0 : jY.dug) && void 0 !== VY ? VY : null, OY = null !== uY && nQ(cY) ? SQ[null !== (yY = JQ(uY.item)) && void 0 !== yY ? yY : ""] : void 0, WY = void 0 === OY ? null : 6e4 / OY, tY = null !== (pY = null === jY || void 0 === jY ? void 0 : jY.powerCap) && void 0 !== pY ? pY : 4e3, EY = null !== (ZY = null === jY || void 0 === jY ? void 0 : jY.tier) && void 0 !== ZY ? ZY : null, UY = void 0 !== dY.powerMade, NY = null !== cY.fuelSlot ? PY(cY.fuelSlot) : null, IY = dQ(cY), sY = !hY && !0 === (null === jY || void 0 === jY ? void 0 : jY.fuelFed), nY = !hY && !0 === (null === jY || void 0 === jY ? void 0 : jY.fuelFeeds), MY = null !== cY.fuelSlot && !hY, aY = null !== (fY = null === jY || void 0 === jY ? void 0 : jY.fuelLeftMs) && void 0 !== fY ? fY : null, XY = function(YY, QY, bY) {
        var lY;
        const HY = null === QY ? void 0 : TQ[QY];
        return Math.max(null !== (lY = null !== HY && void 0 !== HY ? HY : bY) && void 0 !== lY ? lY : 0, YY.opMs)
      }(dY, null !== (CY = null === jY || void 0 === jY ? void 0 : jY.burning) && void 0 !== CY ? CY : null, aY), TY = null !== (oY = null === jY || void 0 === jY ? void 0 : jY.fuelKeep) && void 0 !== oY ? oY : null, RY = null === gY ? null : Tq(GY, gY, jY, sY), SY = null === gY ? null : Rq(gY, jY);
      return (0, Vv.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Vv.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: rY((0, IH.e)(GY))
          }), uY && (0, Vv.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [rY("Tree Cutter" === GY ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Vv.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Vv.jsx)(FH.d, {
                itemName: uY.item,
                amount: 0
              })
            }), (0, Vv.jsx)(xH.b, {
              text: uY.name
            })]
          }), null !== WY && (0, Vv.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: rY("buildAFactory2Game:machineDigsFixed", {
              perMin: String(WY)
            })
          }), (null === jY || void 0 === jY ? void 0 : jY.field) && (0, Vv.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Vv.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Vv.jsx)(FH.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), rY("buildAFactory2Game:machineField", {
              planted: String(jY.field[0]),
              ripe: String(jY.field[1])
            })]
          }), (0, Vv.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Vv.jsxs)("div", {
              className: yH()("Baf2MachineColumn", {
                Baf2Burns: MY
              }),
              children: [null !== dY.inputSlot && (0, Vv.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Vv.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: rY(Sq(dY))
                }), PY(dY.inputSlot)]
              }), null !== cY.fuelSlot && !hY && (0, Vv.jsxs)("div", {
                className: yH()("Baf2MachineSlot", {
                  Baf2FuelFed: sY
                }),
                children: [(0, Vv.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [sY && (0, Vv.jsx)(oH.e, {
                    name: "fire"
                  }), rY("buildAFactory2Game:machineFuel")]
                }), (0, Vv.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Vv.jsx)(bB, {
                    running: "running" === gY,
                    leftMs: aY,
                    periodMs: XY,
                    updateCount: LY.updateCount
                  }), NY]
                })]
              }), null !== cY.fuelSlot && hY && (0, Vv.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Vv.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: rY("buildAFactory2Game:machineFuel")
                }), (0, Vv.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: rY("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": rY("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Vv.jsx)(oH.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Vv.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Vv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: rY(HB(dY))
              }), (0, Vv.jsx)(QB, {
                running: "running" === gY,
                opMs: dY.opMs,
                opLeftMs: iY,
                updateCount: LY.updateCount
              })]
            }), dY.outputSlots.length > 0 && (0, Vv.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Vv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: rY("buildAFactory2Game:machineOutput")
              }), (0, Vv.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: dY.outputSlots.map((YY => (0, Vv.jsx)("div", {
                  children: PY(YY)
                }, YY)))
              })]
            }), null !== zY && UY && (0, Vv.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Vv.jsx)("div", {
                style: {
                  height: 100 * zY / tY + "%"
                }
              })
            })]
          }), MY && null !== TY && (0, Vv.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Vv.jsx)(oH.e, {
              name: "arrows-rotate"
            }), rY(MQ(dY) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(TY)
            })]
          }), (sY || nY) && (0, Vv.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Vv.jsx)(oH.e, {
              name: "fire"
            }), rY(sY ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), cY.couplable && (0, Vv.jsx)(jq, {
            kind: GY,
            tier: EY,
            coupled: hY,
            level: wY,
            slot: IY === cY.fuelSlot ? NY : null !== IY ? PY(IY) : null
          }), null !== zY && !UY && !0 === (null === jY || void 0 === jY ? void 0 : jY.reactorPowered) && (0, Vv.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: rY("buildAFactory2Game:machineReactorPowered")
          }), null !== zY && !UY && !0 !== (null === jY || void 0 === jY ? void 0 : jY.reactorPowered) && (0, Vv.jsx)(fq, {
            stored: zY,
            cap: tY,
            rates: null !== (FY = null === jY || void 0 === jY ? void 0 : jY.powerRates) && void 0 !== FY ? FY : null
          }), (null === jY || void 0 === jY ? void 0 : jY.water) && (0, Vv.jsx)(tq, {
            water: jY.water,
            at: AY,
            side: jY.cryo ? "waterIn" : null
          }), (null === jY || void 0 === jY ? void 0 : jY.cryo) && (0, Vv.jsx)(tq, {
            water: jY.cryo,
            at: AY,
            side: "cryoOut"
          }), null !== jY && void 0 !== jY && jY.inertCoupler ? (0, Vv.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: rY("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, IH.h)(rY, jY.inertCoupler)
            })
          }) : null !== RY && (0, Vv.jsx)("div", {
            className: yH()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== gY
            }),
            children: rY(RY, SY ? lB(rY, SY.input, SY.short) : void 0)
          })]
        }), (0, Vv.jsxs)("div", {
          className: yH()("Baf2MachineSide", {
            Baf2SynthSide: OQ(cY)
          }),
          children: [OQ(cY) && (0, Vv.jsx)(Pq, {
            Cb: AY,
            taught: null !== (xY = null === jY || void 0 === jY ? void 0 : jY.taught) && void 0 !== xY ? xY : null
          }, AY.join(",")), UY && (0, Vv.jsx)(oq, {
            kind: GY,
            def: dY,
            Cb: AY,
            power: mY,
            stored: null !== zY && void 0 !== zY ? zY : 0,
            cap: tY
          }), JY(cY) && (0, Vv.jsx)(Aq, {
            Cb: AY,
            input: null !== (KY = null === jY || void 0 === jY ? void 0 : jY.input) && void 0 !== KY ? KY : null,
            drops: null !== (eY = null === jY || void 0 === jY ? void 0 : jY.farm) && void 0 !== eY ? eY : null,
            seconds: String(dY.opMs / 1e3)
          }), !UY && !JY(cY) && !OQ(cY) && (0, Vv.jsx)(Ev, {
            kind: GY,
            def: dY,
            input: null !== (DY = null === jY || void 0 === jY ? void 0 : jY.input) && void 0 !== DY ? DY : null,
            tier: null !== EY && void 0 !== EY ? EY : 1,
            noSeeds: !0 === (null === jY || void 0 === jY ? void 0 : jY.noSeeds)
          })]
        })]
      })
    }

    function qB(YY, QY, bY, lY) {
      var HY;
      const vY = mQ[YY],
        qY = [vY.inputSlot, vY.fuelSlot, ...null !== (HY = vY.inputSlots) && void 0 !== HY ? HY : []].filter((YY => null !== YY));
      return {
        render: HY => {
          let {
            Cb: vY,
            renderSlot: qY
          } = HY;
          return (0, Vv.jsx)(aq, {
            requests: lY,
            children: (0, Vv.jsx)(vB, {
              kind: YY,
              Cb: vY,
              store: QY,
              power: bY,
              renderSlot: qY
            })
          })
        },
        quickMoveRange: qY.length > 0 ? [Math.min(...qY), Math.max(...qY) + 1] : [0, 0],
        className: Jq(YY)
      }
    }
    const BB = "Assembler";

    function VB(YY) {
      var QY, bY, lY, HY, vY, qY, BY, VY, yY;
      let {
        Cb: pY,
        store: ZY,
        renderSlot: fY
      } = YY;
      const {
        t: CY
      } = (0, CH.B)(), oY = kq(ZY, pY), FY = null !== (QY = null === oY || void 0 === oY ? void 0 : oY.tier) && void 0 !== QY ? QY : 1, xY = null !== (bY = null === oY || void 0 === oY ? void 0 : oY.taught) && void 0 !== bY ? bY : null, KY = UQ(BB, {
        coupled: !1,
        taught: xY
      }), eY = null !== (lY = KY.bench) && void 0 !== lY ? lY : null, DY = null !== (HY = null === oY || void 0 === oY ? void 0 : oY.status) && void 0 !== HY ? HY : null, GY = null !== (vY = null === oY || void 0 === oY ? void 0 : oY.power) && void 0 !== vY ? vY : null, AY = null !== (qY = null === oY || void 0 === oY ? void 0 : oY.powerCap) && void 0 !== qY ? qY : 4e3;
      return (0, Vv.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Vv.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: CY((0, IH.e)(BB))
          }), eY && (0, Vv.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [CY("buildAFactory2Game:benchMakes"), (0, Vv.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Vv.jsx)(FH.d, {
                itemName: eY.output,
                amount: 0
              })
            }), (null === oY || void 0 === oY ? void 0 : oY.taughtName) && (0, Vv.jsx)(xH.b, {
              text: oY.taughtName
            }), eY.outputAmount > 1 && (0, Vv.jsxs)("span", {
              children: ["\xd7", eY.outputAmount]
            })]
          }), !eY && (0, Vv.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: CY("buildAFactory2Game:benchTeachHint")
          }), (0, Vv.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Vv.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (BY = KY.inputSlots) && void 0 !== BY ? BY : []).map(((YY, QY) => {
                const bY = null === eY || void 0 === eY ? void 0 : eY.inputs[QY];
                return (0, Vv.jsxs)("div", {
                  className: yH()("Baf2BenchInput", {
                    Spare: !bY
                  }),
                  children: [(0, Vv.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [fY(YY), bY && (0, Vv.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Vv.jsx)(FH.d, {
                        itemName: bY.item,
                        amount: 0
                      })
                    })]
                  }), (0, Vv.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: bY ? `\xd7${bY.amount}` : "\xa0"
                  })]
                }, YY)
              }))
            }), (0, Vv.jsx)(QB, {
              running: "running" === DY,
              opMs: KY.opMs,
              opLeftMs: null !== (VY = null === oY || void 0 === oY ? void 0 : oY.opLeftMs) && void 0 !== VY ? VY : null,
              updateCount: ZY.updateCount
            }), (0, Vv.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Vv.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: CY("buildAFactory2Game:machineOutput")
              }), (0, Vv.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: KY.outputSlots.map((YY => (0, Vv.jsx)("div", {
                  children: fY(YY)
                }, YY)))
              })]
            })]
          }), null !== GY && (0, Vv.jsx)(fq, {
            stored: GY,
            cap: AY,
            rates: null !== (yY = null === oY || void 0 === oY ? void 0 : oY.powerRates) && void 0 !== yY ? yY : null
          }), null !== DY && (0, Vv.jsx)("div", {
            className: yH()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== DY
            }),
            children: CY(Tq(BB, DY, oY, !1))
          }), eY && eY.inputs.length > 1 && (0, Vv.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: CY("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Vv.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Vv.jsx)(Nv, {
            taught: xY,
            tier: FY
          }), eY && (0, Vv.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: CY("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function yB(YY) {
      var QY;
      const bY = null !== (QY = mQ[BB].inputSlots) && void 0 !== QY ? QY : [];
      return {
        render: QY => {
          let {
            Cb: bY,
            renderSlot: lY
          } = QY;
          return (0, Vv.jsx)(VB, {
            Cb: bY,
            store: YY,
            renderSlot: lY
          })
        },
        quickMoveRange: [Math.min(...bY), Math.max(...bY) + 1],
        className: Jq(BB)
      }
    }
    var pB = bY(105),
      ZB = bY(1440),
      fB = bY(3848);
    const CB = 600,
      oB = .5,
      FB = 4,
      xB = 1200,
      KB = 140,
      eB = 100,
      DB = 32,
      GB = 16,
      AB = 100.5,
      LB = 90,
      mB = 1.5,
      PB = 50;

    function rB(YY) {
      switch (Gb(YY)) {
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
    const jB = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cB(YY) {
      const QY = Math.ceil(60 * YY / eB);
      return {
        fuel: Math.max(DB, QY),
        waste: Math.max(GB, QY)
      }
    }

    function hB(YY, QY, bY) {
      const [lY, HY, vY] = [YY - 2, QY - 2, bY - 2];
      return 2 * (lY * HY + HY * vY + vY * lY) * KB
    }

    function wB(YY, QY, bY) {
      return Math.max(0, YY - 2) * Math.max(0, QY - 2) * Math.max(0, bY - 2)
    }

    function dB(YY, QY) {
      const [bY, lY, HY] = YY, vY = bY * lY * HY, qY = new Float32Array(vY);
      let BY = 0,
        VY = 0,
        yY = 0,
        pY = 0,
        ZY = 0;
      const fY = (YY, vY, qY) => YY < 0 || YY >= bY || vY < 0 || vY >= lY || qY < 0 || qY >= HY ? 0 : QY[(vY * HY + qY) * bY + YY];
      for (let xY = 0; xY < lY; xY++)
        for (let YY = 0; YY < HY; YY++)
          for (let lY = 0; lY < bY; lY++) {
            const vY = (xY * HY + YY) * bY + lY,
              CY = QY[vY];
            if (1 === CY) {
              BY++;
              let QY = 0;
              for (const [bY, HY, vY] of jB) {
                const qY = fY(lY + bY, xY + HY, YY + vY);
                1 !== qY && 2 !== qY || QY++
              }
              qY[vY] = CB * (1 + oB * Math.min(QY, FB)), pY += qY[vY]
            } else if (2 === CY) VY++;
            else if (3 === CY) {
              yY++;
              jB.some((QY => {
                let [bY, HY, vY] = QY;
                return 1 === fY(lY + bY, xY + HY, YY + vY)
              })) && (ZY += xB)
            }
          }
      const CY = hB(bY + 2, lY + 2, HY + 2),
        oY = Math.min(pY, ZY, CY),
        FY = BY > 0 ? pY * eB / BY : 0;
      return {
        rods: BY,
        graphite: VY,
        channels: yY,
        fuelHeat: pY,
        cooling: ZY,
        size: CY,
        max: oY,
        vol: vY,
        powerPerUnit: FY,
        pelletsPerMin: FY > 0 ? oY / FY * 60 : 0,
        waterPerS: oY * vQ.q,
        rodHeat: qY
      }
    }
    const gB = 0,
      zB = 1,
      iB = 6,
      uB = 7,
      OB = 8;

    function WB(YY, QY) {
      const [bY, lY, HY] = YY, vY = new Uint8Array(bY * lY * HY), qY = (YY, vY, qY) => YY < 0 || YY >= bY || vY < 0 || vY >= lY || qY < 0 || qY >= HY ? 0 : QY[(vY * HY + qY) * bY + YY];
      for (let BY = 0; BY < lY; BY++)
        for (let YY = 0; YY < HY; YY++)
          for (let lY = 0; lY < bY; lY++) {
            const VY = (BY * HY + YY) * bY + lY,
              yY = QY[VY];
            if (1 === yY) {
              let QY = 0;
              for (const [bY, HY, vY] of jB) {
                const VY = qY(lY + bY, BY + HY, YY + vY);
                QY += 1 === VY || 2 === VY ? 1 : 0
              }
              vY[VY] = zB + Math.min(QY, FB)
            } else if (3 === yY) {
              const QY = jB.some((QY => {
                let [bY, HY, vY] = QY;
                return 1 === qY(lY + bY, BY + HY, YY + vY)
              }));
              vY[VY] = QY ? iB : uB
            } else 2 === yY && (vY[VY] = OB)
          }
      return vY
    }

    function tB(YY) {
      return YY.fuelHeat <= YY.cooling && YY.fuelHeat <= YY.size ? "fuel" : YY.cooling <= YY.size ? "cooling" : "size"
    }
    const EB = LB;

    function UB(YY, QY, bY) {
      return Math.round(YY * QY * bY * 25e3 * (1 + .25 * (Math.min(YY, QY, bY) - 2)))
    }

    function NB(YY) {
      return Math.max(0, Math.min(vQ.f, YY))
    }

    function IB(YY, QY, bY) {
      const lY = QY * NB(bY);
      return YY <= 0 ? 0 : lY > 0 ? Math.min(200, 100 * YY / lY) : 200
    }

    function sB(YY, QY) {
      const bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? mB : 1;
      return Math.min(YY.fuelHeat * bY, YY.cooling * NB(QY), YY.size * bY)
    }

    function nB(YY) {
      return 2 + YY / 10
    }
    const MB = "buildAFactory2Game:";

    function aB(YY) {
      var QY;
      return null !== (QY = YY.baf2RxMood) && void 0 !== QY ? QY : function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const bY = [
          ["calm", 50],
          ["warm", EB],
          ["hot", AB]
        ];
        for (const [lY, HY] of bY)
          if (YY < HY + (lY === QY ? 3 : 0)) return lY;
        return "alarm"
      }(YY.baf2RxHeat)
    }
    const XB = 120;

    function TB(YY) {
      const QY = YY.baf2RxState;
      if ("running" === QY && YY.baf2RxHeat > AB) return {
        label: `${MB}rxState_tooHot`,
        tone: "bad",
        fix: `${MB}rxFix_tooHot`
      };
      switch (QY) {
        case "running":
          return {
            label: `${MB}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${MB}rxState_idle`, tone: "off", fix: `${MB}rxFix_idle`
          };
        case "scram":
          return {
            label: `${MB}rxState_scram`, tone: "off", fix: YY.baf2RxHeat < PB ? `${MB}rxFix_scramCool` : `${MB}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${MB}rxState_${QY}`, tone: "off", fix: `${MB}rxFix_${QY}`
          };
        case "melted":
          return {
            label: `${MB}rxState_melted`, tone: "bad", fix: `${MB}rxFix_melted`
          };
        default:
          return {
            label: `${MB}rxState_${QY}`, tone: "warn", fix: `${MB}rxFix_${QY}`
          }
      }
    }

    function RB(YY) {
      const [QY, bY, lY] = YY.baf2RxStats;
      return {
        fuelHeat: QY,
        cooling: bY * (YY.baf2RxCryo ? Math.max(1, NB(YY.baf2RxWater / 100)) : 1),
        size: lY
      }
    }

    function SB(YY) {
      var QY;
      const bY = "idle" === YY.baf2RxState || "running" === YY.baf2RxState && YY.baf2RxHeat <= AB || "scram" === YY.baf2RxState && YY.baf2RxHeat < PB;
      if (0 === (YY.baf2RxFlags & NY) || !YY.baf2RxFormed || !bY) return null;
      const {
        fuelHeat: lY,
        cooling: HY,
        size: vY
      } = RB(YY), qY = Math.min(lY, HY, vY), BY = tB({
        fuelHeat: lY,
        cooling: HY,
        size: vY
      }), VY = "cooling" === BY && !0 === YY.baf2RxCryoOpen && !YY.baf2RxCryo, yY = null !== (QY = YY.baf2RxCells) && void 0 !== QY ? QY : "", pY = ("fuel" === BY || "cooling" === BY && !0 === YY.baf2RxCryo) && yY.length > 0 && !yY.includes(String(0)), ZY = VY ? "Cryo" : "scram" === YY.baf2RxState ? "Off" : "";
      return qY < 12e3 ? {
        key: `${MB}rxGrow_${pY?"full":BY}${ZY}`,
        amount: qY
      } : null
    }

    function JB(YY, QY) {
      return YY[0] === QY[0] && YY[1] === QY[1] && YY[2] === QY[2]
    }

    function kB(YY) {
      return [...YY].sort(((YY, QY) => Number(QY[2] < QY[1]) - Number(YY[2] < YY[1])))
    }

    function YV(YY, QY) {
      return QY.some((QY => {
        let [bY, lY] = QY;
        return !(lY <= 0) && ["edge", "cap", "wall", "inside"].some((QY => bY === Tb(YY, QY)))
      }))
    }

    function QV(YY, QY, bY) {
      const lY = YY.baf2RxFuel - YY.baf2RxPu > 0 ? bY : 0;
      return {
        full: YY.baf2RxWaste > QY - 3,
        fullInS: lY > 0 ? Math.max(0, QY - YY.baf2RxWaste) / lY : null
      }
    }
    const bV = {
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

    function lV(YY) {
      return HV[YY]
    }
    const HV = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function vV(YY) {
      let [QY, bY, lY] = YY;
      return Math.ceil(hB(QY, bY, lY) * vQ.q)
    }

    function qV(YY, QY) {
      return "battery" === YY ? QY[0] * QY[1] * QY[2] : function(YY) {
        let [QY, bY, lY] = YY;
        return QY * bY * lY - Math.max(0, QY - 2) * Math.max(0, bY - 2) * Math.max(0, lY - 2)
      }(QY) - 1
    }

    function BV(YY) {
      const QY = Math.max(0, YY);
      if (QY < 10) return String(Math.round(10 * QY) / 10);
      if (QY < 1e4) return Math.round(QY).toLocaleString("en-US");
      if (QY < 1e6) return `${QY<1e5?(Math.floor(QY/100)/10).toFixed(1):Math.floor(QY/1e3)}k`;
      const bY = QY / 1e6;
      return `${bY<10?(Math.floor(100*bY)/100).toFixed(2):bY<100?(Math.floor(10*bY)/10).toFixed(1):Math.floor(bY)}M`
    }

    function VV(YY) {
      return YY <= 0 ? "0" : YY >= 10 ? String(Math.round(YY)) : YY.toFixed(YY >= 1 ? 1 : 2)
    }

    function yV(YY) {
      const QY = Nb(YY, 0),
        bY = Nb(YY, Wb(YY) - 1);
      return {
        lo: [Math.min(QY[0], bY[0]), Math.min(QY[1], bY[1]), Math.min(QY[2], bY[2])],
        hi: [Math.max(QY[0], bY[0]) + 1, Math.max(QY[1], bY[1]) + 1, Math.max(QY[2], bY[2]) + 1]
      }
    }
    const pV = "buildAFactory2Game:",
      ZV = [`${pV}colNorth`, `${pV}colEast`, `${pV}colSouth`, `${pV}colWest`];

    function fV(YY) {
      return function(YY) {
        if (!Number.isFinite(YY)) return "";
        const QY = Math.max(1, Math.round(YY));
        if (QY < 60) return `${QY}s`;
        const bY = QY % 60;
        return 0 === bY ? QY / 60 + "m" : `${Math.floor(QY/60)}m ${bY}s`
      }(function(YY) {
        const QY = Rb.FOCUS_BY_LASERS[Math.max(0, Math.min(4, YY))];
        return QY > 0 ? Rb.NOVA_FOCUS / QY : 1 / 0
      }(YY))
    }

    function CV(YY) {
      const QY = Math.abs(Math.round(YY));
      return QY < 1e3 ? Math.round(YY).toLocaleString("en-US") : QY < 1e6 ? `${QY<1e5?(YY/1e3).toFixed(1).replace(/\.0$/,""):Math.round(YY/1e3)}k` : `${(YY/1e6).toFixed(QY<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function oV(YY, QY, bY) {
      if (bl(QY) >= 0) {
        const QY = function(YY, QY) {
          return YY.find((YY => {
            let {
              focus: bY
            } = YY;
            return bY[0] === QY[0] && bY[2] === QY[2] && (QY[1] === bY[1] || QY[1] === bY[1] - 1)
          }))
        }(YY, bY);
        if (!QY) return null;
        const HY = function(YY) {
          let QY = 0,
            bY = 0;
          for (let lY = 0; lY < 4; lY++) QY += YY.laser[lY] ? 1 : 0, bY += YY.live[lY] ? 1 : 0;
          return {
            lasers: QY,
            live: bY,
            focusPerS: Rb.FOCUS_BY_LASERS[bY],
            drawPerS: Rb.LASER_DRAW * bY
          }
        }({
          laser: QY.lasers,
          live: QY.live
        });
        if (0 === HY.lasers || "noLasers" === QY.state) return {
          key: `${pV}lookColNoLasers`
        };
        if (0 === HY.live) return {
          key: `${pV}lookColOff_blocked`
        };
        if (!(QY.on && HY.live > 0) && ("running" !== (lY = QY.state) && "slowed" !== lY)) return {
          key: `${pV}lookColOff_${QY.state}`
        };
        if (HY.live < HY.lasers) return {
          key: `${pV}lookColLasersSome`,
          params: {
            lasers: String(HY.lasers),
            live: String(HY.live)
          }
        };
        const vY = QY.open.filter(Boolean).length;
        return vY < 4 ? {
          key: `${pV}lookColLasersSpots`,
          params: {
            live: String(HY.live),
            spots: String(vY),
            time: fV(HY.live)
          }
        } : {
          key: `${pV}lookColLasers`,
          params: {
            live: String(HY.live),
            time: fV(HY.live)
          }
        }
      }
      var lY;
      if (!ll(QY)) return null;
      const HY = function(YY, QY) {
        for (const bY of YY) {
          const YY = Bl(bY.focus, [QY[0], QY[1], QY[2]]);
          if (YY && YY.GV === Rb.LASER_D && bY.lasers[YY.dir]) return {
            entry: bY,
            dir: YY.dir
          }
        }
        return null
      }(YY, bY);
      if (!HY) return {
        key: `${pV}lookLaserNoCollider`
      };
      const {
        entry: vY,
        dir: qY
      } = HY;
      return vY.open[qY] ? vY.live[qY] ? {
        key: vY.on ? `${pV}lookLaserFiring` : `${pV}lookLaserReady`
      } : {
        key: `${pV}lookLaserBlocked`
      } : {
        key: `${pV}lookLaserClosed`
      }
    }

    function FV(YY, QY) {
      const bY = [];
      for (let lY = 1; lY < Rb.LASER_D; lY++) YY & 1 << QY * (Rb.LASER_D - 1) + lY - 1 && bY.push(lY);
      return bY
    }
    const xV = {
      firing: `${pV}colSlotFiring`,
      ready: `${pV}colSlotReady`,
      blocked: `${pV}colSlotBlocked`,
      empty: `${pV}colSlotEmpty`,
      closed: `${pV}colSlotClosed`
    };

    function KV(YY, QY, bY, lY) {
      let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const vY = yQ(YY),
        qY = yQ(QY),
        BY = yQ(bY),
        VY = BY.filter(Boolean).length,
        yY = vY.filter(Boolean).length,
        pY = [0, 1, 2, 3].map((YY => qY[YY] ? vY[YY] ? BY[YY] ? lY ? "firing" : "ready" : "blocked" : (YY => FV(HY, YY).length > 0)(YY) ? "blocked" : "empty" : "closed")),
        ZY = pY.indexOf("blocked"),
        fY = ZY < 0 && yY > 0 ? pY.indexOf("empty") : -1;
      return pY.map(((YY, QY) => {
        const bY = QY === ZY ? {
          key: `${pV}colSlotClear`
        } : QY === fY ? {
          key: `${pV}colSlotAdd`,
          params: {
            time: fV(Math.min(4, VY + 1))
          }
        } : null;
        return {
          dir: QY,
          tone: YY,
          title: {
            key: "blocked" !== YY || vY[QY] ? xV[YY] : `${pV}colSlotGap`,
            keys: {
              dir: ZV[QY]
            }
          },
          hint: bY
        }
      }))
    }

    function eV(YY) {
      var QY;
      return "noPower" === YY.baf2ColState && YY.baf2ColRxState ? TB({
        baf2RxState: YY.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (QY = YY.baf2ColRxHeat) && void 0 !== QY ? QY : 0
      }) : null
    }

    function DV(YY) {
      const QY = yQ(YY.baf2ColSpots).filter(Boolean).length,
        bY = yQ(YY.baf2ColLive);
      let lY = 0,
        HY = 0;
      return yQ(YY.baf2ColLasers).forEach(((YY, QY) => {
        YY && (lY++, HY += bY[QY] ? 0 : 1)
      })), HY > 0 ? {
        key: `${pV}colSubSome`,
        params: {
          blocked: String(HY),
          lasers: String(lY)
        }
      } : QY < 4 ? {
        key: `${pV}colSubSpots`,
        params: {
          lasers: String(lY),
          spots: String(QY)
        }
      } : {
        key: `${pV}colSub`,
        params: {
          lasers: String(lY)
        }
      }
    }

    function GV(YY) {
      const QY = eV(YY);
      if ("idle" === YY.baf2ColRxState && QY) return {
        key: `${pV}colState_noPowerIdle`
      };
      if (QY) return {
        key: `${pV}colState_noPowerReactor`,
        keys: {
          state: QY.label
        }
      };
      if ("noInput" !== YY.baf2ColState) return {
        key: `${pV}colState_${YY.baf2ColState}`
      };
      const bY = String(Math.max(0, Rb.NOVA_SA - YY.baf2ColSa)),
        lY = String(Math.max(0, Rb.NOVA_GD - YY.baf2ColGd));
      return "0" !== bY && "0" !== lY ? {
        key: `${pV}colState_noInput`,
        params: {
          sa: bY,
          gd: lY
        }
      } : "0" !== bY ? {
        key: `${pV}colState_noStarAlloy`,
        params: {
          sa: bY
        }
      } : "0" !== lY ? {
        key: `${pV}colState_noGlowDust`,
        params: {
          gd: lY
        }
      } : {
        key: `${pV}colState_running`
      }
    }

    function AV(YY) {
      return YY.baf2ColP < 0 ? `${pV}colNext` : function(YY) {
        const QY = YY.baf2ColState;
        return YY.baf2ColP >= 0 && ("blocked" === QY || "noLasers" === QY || "noPower" === QY)
      }(YY) ? `${pV}colStalled` : null === LV(YY) ? `${pV}colMaking` : `${pV}colNovaIn`
    }

    function LV(YY) {
      if (YY.baf2ColP < 0 || YY.baf2ColWant <= 0) return null;
      const QY = YY.baf2ColFocusPerS * Math.min(1, YY.baf2ColDraw / YY.baf2ColWant);
      return QY > 0 ? Math.max(0, Rb.NOVA_FOCUS - YY.baf2ColP) / QY : null
    }

    function mV(YY, QY) {
      const bY = [];
      for (let lY = 1; lY <= 3; lY++) {
        const HY = [YY[0], YY[1] - lY, YY[2]];
        if (!QY(HY)) return bY;
        bY.push(HY)
      }
      return []
    }

    function PV(YY, QY) {
      const bY = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let lY = 0; lY < 4; lY++) {
        const HY = lY,
          vY = ql(YY.focus, HY, Rb.LASER_D);
        if (YY.lasers[lY] || !YY.open[lY] || !QY(vY)) continue;
        const qY = [];
        for (let bY = 1; bY < Rb.LASER_D; bY++) {
          const lY = ql(YY.focus, HY, bY);
          QY(lY) || qY.push(lY)
        }
        bY.supports.push(...mV(vY, QY)), 0 === qY.length ? bY.free.push(vY) : (bY.blocked.push(vY), bY.gaps.push(...qY))
      }
      return bY
    }
    const rV = Rb.LASER_D - .25,
      jV = 4,
      cV = 2,
      hV = 16;
    const wV = {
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
        blendMode: fB.g.Standard,
        soft: !0
      },
      dV = {
        green: wV,
        pink: {
          ...wV,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function gV(YY, QY) {
      const bY = {
        ...QY.params
      };
      for (const [HY, vY] of Object.entries(null !== (lY = QY.keys) && void 0 !== lY ? lY : {})) {
        var lY;
        bY[HY] = YY(vY)
      }
      return bY
    }
    const zV = "buildAFactory2Game:",
      iV = 2 * Rb.LASER_D + 1,
      uV = Rb.LASER_D;

    function OV(YY) {
      return YY(`${zV}colFocusTip`, {
        need: CV(Rb.NOVA_FOCUS)
      })
    }

    function WV(YY, QY) {
      return YY(QY.key, gV(YY, QY))
    }

    function tV(YY) {
      const QY = YY.getStatus();
      return {
        status: QY,
        entry: QY ? YY.entryAtRoot(QY.baf2ColAt) : void 0
      }
    }

    function EV(YY, QY) {
      return {
        left: 100 * (uV + YY) / iV + "%",
        top: 100 * (uV + QY) / iV + "%"
      }
    }

    function UV(YY) {
      let {
        status: QY,
        entry: bY
      } = YY;
      const lY = yQ(QY.baf2ColLasers),
        HY = yQ(QY.baf2ColSpots),
        vY = yQ(QY.baf2ColLive),
        qY = !0 === (null === bY || void 0 === bY ? void 0 : bY.on),
        BY = Rb.LASER_D,
        VY = [];
      for (let CY = 0; CY < 4; CY++) {
        const [YY, , QY] = vl[CY];
        if (vY[CY]) {
          const bY = 100 * (BY - 1) / iV,
            lY = YY + QY > 0 ? 100 * (uV + 1) / iV : 100 * (uV - (BY - 1)) / iV,
            HY = 100 * (uV + .35) / iV,
            vY = 30 / iV,
            yY = 0 !== YY ? {
              left: `${lY}%`,
              width: `${bY}%`,
              top: `${HY}%`,
              height: `${vY}%`
            } : {
              top: `${lY}%`,
              height: `${bY}%`,
              left: `${HY}%`,
              width: `${vY}%`
            };
          VY.push((0, Vv.jsx)("i", {
            className: yH()("Baf2ColDiagramBeam", {
              Off: !qY
            }),
            style: yY
          }, `beam${CY}`))
        }
        const bY = lY[CY] ? "Baf2ColDiagramLaser" : HY[CY] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        VY.push((0, Vv.jsx)("i", {
          className: bY,
          style: EV(YY * BY, QY * BY)
        }, `spot${CY}`))
      }
      for (let CY = 0; CY < 4; CY++) {
        if (lY[CY] || !HY[CY]) continue;
        const [YY, , bY] = vl[CY];
        for (const lY of FV(null !== (yY = QY.baf2ColGaps) && void 0 !== yY ? yY : 0, CY)) {
          var yY;
          VY.push((0, Vv.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: EV(YY * lY, bY * lY)
          }, `gap${CY},${lY}`))
        }
      }
      for (const [CY, , oY] of null !== (pY = null === bY || void 0 === bY ? void 0 : bY.blockers) && void 0 !== pY ? pY : []) {
        var pY, ZY, fY;
        const YY = CY - (null !== (ZY = null === bY || void 0 === bY ? void 0 : bY.focus[0]) && void 0 !== ZY ? ZY : 0),
          QY = oY - (null !== (fY = null === bY || void 0 === bY ? void 0 : bY.focus[2]) && void 0 !== fY ? fY : 0);
        VY.push((0, Vv.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: EV(YY, QY)
        }, `block${YY},${QY}`))
      }
      return (0, Vv.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [VY, (0, Vv.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function NV(YY) {
      let {
        status: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)(), lY = yQ(QY.baf2ColLive).filter(Boolean).length;
      return (0, Vv.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: OV(bY),
          children: bY(`${zV}colLadder`)
        }), (0, Vv.jsx)("ul", {
          children: [1, 2, 3, 4].map((YY => (0, Vv.jsx)("li", {
            className: yH()({
              On: YY === lY
            }),
            children: bY(`${zV}colLadderChip`, {
              lasers: String(YY),
              time: fV(YY)
            })
          }, YY)))
        })]
      })
    }

    function IV(YY) {
      let {
        item: QY,
        held: bY,
        need: lY,
        cap: HY
      } = YY;
      const {
        t: vY
      } = (0, CH.B)(), qY = Math.min(bY, lY);
      return (0, Vv.jsxs)("li", {
        className: yH()("Baf2ColTile", {
          Short: bY < lY
        }),
        children: [(0, Vv.jsx)(sV, {
          item: QY
        }), (0, Vv.jsx)("b", {
          className: "Baf2ColTileValue",
          children: vY(`${zV}colOutOf`, {
            amount: String(qY),
            cap: String(lY)
          })
        }), (0, Vv.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Vv.jsx)("i", {
            style: {
              width: 100 * qY / lY + "%"
            }
          })
        }), bY > lY && (0, Vv.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: vY(`${zV}colIntakeHeld`, {
            amount: String(bY),
            cap: String(HY)
          })
        })]
      })
    }

    function sV(YY) {
      let {
        item: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)();
      return (0, Vv.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Vv.jsx)(FH.d, {
            itemName: QY,
            amount: 0
          })
        }), (0, Vv.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, IH.h)(bY, QY)
        })]
      })
    }

    function nV(YY) {
      switch (YY.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function MV(YY) {
      var QY, bY, HY;
      let {
        store: vY,
        close: qY
      } = YY;
      const {
        t: BY
      } = (0, CH.B)(), VY = Kq(), {
        status: yY,
        entry: pY
      } = function(YY) {
        const [QY, bY] = (0, lY.useState)((() => tV(YY)));
        return (0, lY.useEffect)((() => (bY(tV(YY)), YY.subscribe((() => {
          bY(tV(YY))
        })))), [YY]), QY
      }(vY), [ZY, fY] = (0, lY.useState)(null), CY = null === yY || void 0 === yY ? void 0 : yY.baf2ColHold;
      (0, lY.useEffect)((() => {
        fY(null)
      }), [CY]);
      const oY = (0, lY.useRef)({
          p: -1,
          n: 0
        }),
        FY = null !== (QY = null === yY || void 0 === yY ? void 0 : yY.baf2ColP) && void 0 !== QY ? QY : -1;
      FY < oY.current.p && oY.current.n++, oY.current.p = FY;
      const xY = (0, lY.useRef)(null),
        [KY] = (0, lY.useState)((() => {
          return (YY = vY.heldAtOpen()) === kb || YY === Yl ? {
            key: `${pV}colBeltItIn`,
            item: YY
          } : null;
          var YY
        }));
      if (!yY) return null;
      const eY = yY.baf2ColMember,
        DY = yY.baf2ColP >= 0,
        GY = function(YY, QY) {
          if (YY.baf2ColP >= 0 && YY.baf2ColDraw > 0) {
            const QY = YY.baf2ColWant > 0 ? Math.min(1, YY.baf2ColDraw / YY.baf2ColWant) : 0;
            return {
              focus: YY.baf2ColFocusPerS * QY,
              draw: YY.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === YY.baf2ColState && QY && QY.draw > 0 ? {
            ...QY,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(yY, xY.current);
      xY.current = GY.draw > 0 ? GY : null;
      const AY = "slowed" === yY.baf2ColState || "noPower" === yY.baf2ColState,
        LY = LV(yY),
        mY = null !== ZY && void 0 !== ZY ? ZY : yY.baf2ColHold,
        PY = function(YY) {
          var QY, bY;
          return "idle" === YY.baf2ColRxState ? null : null !== (QY = null === (bY = eV(YY)) || void 0 === bY ? void 0 : bY.fix) && void 0 !== QY ? QY : null
        }(yY),
        rY = null === PY && null === KY ? function(YY) {
          var QY;
          const bY = YY.baf2ColSentTo;
          if (!bY) return null;
          const lY = null !== (QY = YY.baf2ColSentHeld) && void 0 !== QY ? QY : null;
          return {
            key: null === lY ? `${pV}colNovaSentToMachine` : `${pV}colNovaSentTo`,
            target: bY,
            held: lY
          }
        }(yY) : null,
        jY = DY ? BY(`${zV}colFocusOf`, {
          focus: CV(yY.baf2ColP),
          need: CV(Rb.NOVA_FOCUS)
        }) : null;
      return (0, Vv.jsx)(Hq.c, {
        close: qY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Vv.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Vv.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Vv.jsx)(FH.d, {
                  itemName: Sb,
                  amount: 0
                })
              }), (0, Vv.jsxs)("div", {
                children: [(0, Vv.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, IH.h)(BY, Sb)
                }), (0, Vv.jsx)("p", {
                  children: WV(BY, DV(yY))
                })]
              })]
            }), (0, Vv.jsx)(vq.j, {
              onClick: qY
            })]
          }), (0, Vv.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Vv.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Vv.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Vv.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: BY(AV(yY), {
                    time: null === LY ? "" : qv(BY, LY)
                  })
                }), (0, Vv.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Vv.jsx)("i", {
                    style: {
                      width: (DY ? 100 * yY.baf2ColP / Rb.NOVA_FOCUS : 0) + "%"
                    }
                  }, oY.current.n)
                }), (0, Vv.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Vv.jsxs)("span", {
                    title: OV(BY),
                    children: [(0, Vv.jsx)("b", {
                      children: CV(GY.focus)
                    }), " ", BY(`${zV}colFocusPerS`)]
                  }), (0, Vv.jsxs)("span", {
                    className: yH()("Baf2ColDraw", {
                      Short: AY
                    }),
                    children: [(0, Vv.jsx)(oH.e, {
                      name: "bolt"
                    }), AY ? BY(`${zV}colDrawOf`, {
                      draw: CV(yY.baf2ColDraw),
                      want: CV(yY.baf2ColWant)
                    }) : BY(`${zV}colPowerPerS`, {
                      rate: CV(GY.draw)
                    })]
                  }), null !== jY && (0, Vv.jsx)("span", {
                    className: "Soft",
                    children: jY
                  })]
                })]
              }), (0, Vv.jsx)("p", {
                className: yH()("Baf2ColState", nV(yY)),
                children: WV(BY, GV(yY))
              }), null !== PY && (0, Vv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: BY(PY)
              }), null === PY && null !== KY && (0, Vv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: BY(KY.key, {
                  item: (0, IH.h)(BY, KY.item)
                })
              }), rY && (0, Vv.jsx)("p", {
                className: "Baf2ColStateFix",
                children: BY(rY.key, {
                  target: (0, IH.h)(BY, rY.target),
                  amount: String(null !== (bY = rY.held) && void 0 !== bY ? bY : 0)
                })
              }), (0, Vv.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Vv.jsx)(IV, {
                  item: kb,
                  held: yY.baf2ColSa,
                  need: Rb.NOVA_SA,
                  cap: Rb.SA_CAP
                }), (0, Vv.jsx)(IV, {
                  item: Yl,
                  held: yY.baf2ColGd,
                  need: Rb.NOVA_GD,
                  cap: Rb.GD_CAP
                }), (0, Vv.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Vv.jsx)(sV, {
                    item: "Nova Matter"
                  }), (0, Vv.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: BY(`${zV}colNovaHeld`, {
                      amount: String(yY.baf2ColOut),
                      cap: String(Rb.OUT_CAP)
                    })
                  }), eY && (0, Vv.jsx)(vq.n, {
                    className: "Baf2ColTake",
                    disabled: 0 === yY.baf2ColOut,
                    onClick: () => {
                      VY.send(ZQ, {
                        baf2ColAt: yY.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: BY(`${zV}colTake`)
                  })]
                })]
              }), eY && (0, Vv.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": mY,
                className: yH()("Baf2ColHold", {
                  On: mY
                }),
                onClick: YY => {
                  YY.detail > 0 && YY.currentTarget.blur(), fY(!mY), VY.send(ZQ, {
                    baf2ColAt: yY.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !mY
                  })
                },
                children: [(0, Vv.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Vv.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Vv.jsx)("b", {
                    children: BY(`${zV}colHold`)
                  }), (0, Vv.jsx)("span", {
                    children: BY(`${zV}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Vv.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Vv.jsx)(UV, {
                status: yY,
                entry: pY
              }), (0, Vv.jsx)("ul", {
                className: "Baf2ColSlots",
                children: KV(yY.baf2ColLasers, yY.baf2ColSpots, yY.baf2ColLive, GY.beamsOn, null !== (HY = yY.baf2ColGaps) && void 0 !== HY ? HY : 0).map((YY => (0, Vv.jsxs)("li", {
                  className: YY.tone,
                  children: [(0, Vv.jsx)("b", {
                    children: WV(BY, YY.title)
                  }), null !== YY.hint && (0, Vv.jsx)("span", {
                    children: WV(BY, YY.hint)
                  })]
                }, YY.dir)))
              }), (0, Vv.jsx)(NV, {
                status: yY
              })]
            })]
          })]
        })
      })
    }
    const aV = "buildAFactory2Game:",
      XV = 36e5,
      TV = 864e5;

    function RV(YY, QY, bY) {
      return Math.max(0, Math.ceil((YY + QY - Math.max(bY, YY)) / 1e3))
    }

    function SV(YY) {
      return YY.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function JV(YY) {
      return "Homestead" === YY
    }

    function kV(YY) {
      return function(YY) {
        let QY = 0;
        for (const bY of YY) {
          const YY = /^Island ([1-9]\d{0,5})$/.exec(bY);
          YY && (QY = Math.max(QY, Number(YY[1])))
        }
        return `Island ${QY+1}`
      }(YY.map((YY => YY.baf2IslandName)))
    }

    function Yy(YY, QY) {
      return function(YY) {
        return `${aV}islandsBlocked${YY[0].toUpperCase()}${YY.slice(1)}`
      }("degraded" === YY && 0 === QY ? "stuck" : YY)
    }

    function Qy(YY) {
      return YY.filter((YY => {
        var QY;
        return !YY.baf2IslandActive && void 0 === YY.baf2IslandUnreadable && void 0 === (null === (QY = YY.baf2IslandCoop) || void 0 === QY ? void 0 : QY.baf2CoopState)
      })).length
    }

    function by(YY) {
      return "coopMoving" === YY || "coopUnreachable" === YY
    }

    function ly(YY, QY) {
      const bY = QY > 0;
      return {
        change: null === YY && !bY,
        switch: (null === YY || "degraded" === YY || by(YY)) && !bY,
        rename: "loading" !== YY && "degraded" !== YY && "stuck" !== YY
      }
    }

    function Hy(YY, QY) {
      return void 0 === YY || "corrupt" === YY && QY
    }
    const vy = AH.c + 15e3;

    function qy(YY, QY, bY) {
      if (null !== YY && void 0 !== YY && YY.untilGone) {
        var lY;
        return !("dismiss" === YY.untilGone && void 0 === (null === (lY = QY.baf2IslandCoop) || void 0 === lY ? void 0 : lY.baf2CoopState)) && bY - YY.atMs < vy
      }
      return void 0 !== YY && bY - YY.atMs < AH.c && QY.baf2IslandName === YY.from
    }

    function By(YY) {
      return "core" === (null === YY || void 0 === YY ? void 0 : YY.kind) ? YY.core : "islands" === (null === YY || void 0 === YY ? void 0 : YY.kind) ? YY.backToCore : void 0
    }

    function Vy(YY) {
      return `\0${YY}\0`
    }

    function yy(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const lY = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const vY of Object.keys(bY)) lY[vY] = Vy(vY);
      let HY = Object.keys(lY).length > 0 ? YY(QY, lY) : YY(QY);
      for (const [vY, qY] of Object.entries(bY)) HY = HY.split(Vy(vY)).join(qY);
      return HY
    }

    function py(YY, QY) {
      return YY ? QY ? "enabled" : "disabled" : "hidden"
    }
    const Zy = {
      removed: `${aV}islandsCoopRemoved`,
      deleted: `${aV}islandsCoopDeleted`,
      notReady: `${aV}islandsCoopNotReady`,
      gone: `${aV}islandsCoopGone`
    };

    function fy(YY) {
      var QY;
      return "member" !== (null === (QY = YY.baf2IslandCoop) || void 0 === QY ? void 0 : QY.baf2CoopRole) && "newer" !== YY.baf2IslandUnreadable
    }

    function Cy(YY, QY, bY, lY, HY, vY) {
      const qY = YY.baf2IslandActive,
        BY = YY.baf2IslandUnreadable,
        VY = YY.baf2IslandCoop,
        yY = function(YY, QY, bY) {
          return {
            switch: YY.switch && void 0 === QY,
            delete: YY.change && Hy(QY, bY)
          }
        }(QY, BY, lY),
        pY = qY && void 0 !== VY && void 0 === VY.baf2CoopState && "coopUnreachable" === vY,
        ZY = {
          switch: py((!qY || pY) && void 0 === BY, pY || yY.switch),
          switchLabel: pY ? "tryAgain" : "switch",
          rename: py(!0, QY.rename),
          delete: py(!qY, yY.delete),
          deleteWaits: !qY && Hy(BY, lY),
          people: py(void 0 !== YY.baf2IslandInvitable || HY && qY && void 0 === BY && void 0 === VY, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        fY = !qY && yY.delete;
      if (void 0 === VY) return bY ? {
        ...ZY,
        delete: py(!qY, !1),
        deleteWaits: !1,
        note: fY ? {
          key: `${aV}islandsCoopKeepOwn`
        } : null
      } : ZY;
      const CY = VY.baf2CoopState,
        oY = VY.baf2CoopMembers.length > 1,
        FY = {
          ...ZY,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== CY && "member" === VY.baf2CoopRole) return {
        ...FY,
        dismiss: py(!0, QY.rename),
        note: {
          key: Zy[CY],
          names: {
            owner: VY.baf2CoopOwner
          }
        }
      };
      if (void 0 !== CY) {
        let YY = {
          key: `${aV}islandsCoopOwnLost`
        };
        return fY && oY ? YY = {
          key: `${aV}islandsCoopDeleteMembers`
        } : fY && bY && (YY = {
          key: `${aV}islandsCoopKeepOwn`
        }), {
          ...FY,
          delete: py(!qY, yY.delete && !oY && !bY),
          deleteWaits: ZY.deleteWaits && !oY && !bY,
          note: YY
        }
      }
      if ("member" === VY.baf2CoopRole) return {
        ...ZY,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: py(!0, qY ? QY.switch : QY.rename)
      };
      const xY = VY.baf2CoopManageHere;
      let KY = null;
      var eY;
      xY || qY ? fY && oY ? KY = {
        key: `${aV}islandsCoopDeleteMembers`
      } : fY && bY && (KY = {
        key: `${aV}islandsCoopKeepOwn`
      }) : KY = {
        key: null !== (eY = VY.baf2CoopLeft) && void 0 !== eY && eY.length ? `${aV}islandsCoopManageThereClaim` : `${aV}islandsCoopManageThere`
      };
      return {
        ...ZY,
        rename: py(!0, QY.rename && xY),
        delete: py(!qY, yY.delete && !oY && !bY),
        deleteWaits: ZY.deleteWaits && !oY && !bY,
        people: "enabled",
        peopleLabel: "players",
        unshare: py(xY && qY && !oY, QY.change),
        remove: xY,
        note: KY
      }
    }

    function oy(YY) {
      var QY;
      const bY = YY.baf2IslandCoop;
      if ("owner" !== (null === bY || void 0 === bY ? void 0 : bY.baf2CoopRole) || void 0 !== bY.baf2CoopState || null === (QY = bY.baf2CoopLeft) || void 0 === QY || !QY.length) return null;
      const lY = YY.baf2IslandActive && bY.baf2CoopManageHere;
      return {
        left: bY.baf2CoopLeft,
        claim: lY,
        goThere: !lY && bY.baf2CoopManageHere
      }
    }

    function Fy(YY) {
      return YY.baf2CoopMembers.length >= YY.baf2CoopMax
    }

    function xy(YY, QY, bY) {
      return void 0 !== YY && QY < YY.answer && bY - YY.atMs < AH.c
    }
    const Ky = "buildAFactory2Game:";

    function ey(YY, QY) {
      return {
        onKeyDown: bY => {
          bY.stopPropagation(), bY.nativeEvent.isComposing || 229 === bY.nativeEvent.keyCode || ("Enter" === bY.key ? (bY.preventDefault(), YY()) : "Escape" === bY.key && (bY.preventDefault(), QY()))
        }
      }
    }

    function Dy(YY) {
      return {
        onKeyDown: QY => {
          "Escape" !== QY.key || QY.nativeEvent.isComposing || (QY.preventDefault(), QY.stopPropagation(), YY())
        }
      }
    }

    function Gy(YY) {
      YY.currentTarget.select()
    }

    function Ay(YY, QY) {
      (0, lY.useEffect)((() => {
        var bY;
        YY && (null === (bY = QY.current) || void 0 === bY || bY.scrollIntoView({
          block: "nearest"
        }))
      }), [YY, QY])
    }

    function Ly(YY) {
      const [QY, bY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        const QY = document.querySelector(".UiRequests"),
          lY = YY.current;
        if (!QY || !lY || "undefined" === typeof ResizeObserver) return;
        const HY = () => {
          const YY = QY.getBoundingClientRect(),
            HY = lY.getBoundingClientRect(),
            vY = lY.parentElement,
            qY = vY && parseFloat(getComputedStyle(vY).paddingTop) || 0,
            BY = function(YY, QY, bY, lY) {
              if (!YY || YY.height <= 0 || YY.right <= QY.left || YY.left >= QY.right) return null;
              const HY = Math.max(lY, YY.bottom + 8);
              return {
                marginTop: Math.round(HY - lY),
                maxHeight: Math.max(0, Math.floor(bY - HY - lY))
              }
            }(YY, HY, window.innerHeight, qY);
          bY((YY => (null === YY || void 0 === YY ? void 0 : YY.marginTop) === (null === BY || void 0 === BY ? void 0 : BY.marginTop) && (null === YY || void 0 === YY ? void 0 : YY.maxHeight) === (null === BY || void 0 === BY ? void 0 : BY.maxHeight) ? YY : BY))
        };
        HY();
        const vY = new ResizeObserver(HY);
        return vY.observe(QY), window.addEventListener("resize", HY), () => {
          vY.disconnect(), window.removeEventListener("resize", HY)
        }
      }), [YY]), QY
    }

    function my() {
      (0, lY.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Py(YY) {
      (0, lY.useEffect)((() => {
        var QY;
        null === (QY = YY.current) || void 0 === QY || QY.focus()
      }), [YY])
    }

    function ry(YY) {
      const [QY, bY] = (0, lY.useState)(Date.now);
      return (0, lY.useEffect)((() => {
        const QY = window.setInterval((() => {
          bY(Date.now())
        }), YY);
        return () => {
          window.clearInterval(QY)
        }
      }), [YY]), QY
    }

    function jy(YY) {
      let {
        tier: QY,
        t: bY
      } = YY;
      const {
        kind: lY,
        short: HY
      } = xY(QY), vY = CY(QY, oY), qY = bY(`${Ky}${vY.key}`, {
        ...vY.params,
        name: bY(`${Ky}${KY(QY).nameKey}`)
      });
      return (0, Vv.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Vv.jsx)("span", {
          className: yH()("Baf2IslandTierPip", {
            Stage: "tier" !== lY
          }),
          "aria-hidden": "true",
          children: HY
        }), qY]
      })
    }

    function cy(YY) {
      let {
        note: QY,
        className: bY,
        t: lY
      } = YY;
      return (0, Vv.jsx)("p", {
        className: yH()("Baf2IslandNote", bY),
        children: yy(lY, QY.key, QY.names, QY.params)
      })
    }
    const hy = "buildAFactory2Game:";

    function wy(YY) {
      let {
        message: QY,
        arrivedAtMs: bY,
        close: HY,
        leave: vY
      } = YY;
      const qY = Kq(),
        {
          t: BY
        } = (0, CH.B)(),
        VY = ry(1e3),
        yY = (0, lY.useRef)(null);
      my(), (0, lY.useEffect)((() => {
        var YY;
        null === (YY = yY.current) || void 0 === YY || YY.focus()
      }), []);
      const pY = RV(bY, QY.baf2TransferInMs, VY),
        ZY = bY + QY.baf2TransferInMs - 1e3,
        [fY, CY] = (0, lY.useState)(null);
      (0, lY.useEffect)((() => {
        const YY = window.setTimeout((() => {
          CY(ZY)
        }), Math.max(0, ZY - Date.now()));
        return () => {
          window.clearTimeout(YY)
        }
      }), [ZY]);
      const oY = fY === ZY || VY >= ZY,
        FY = QY.baf2TransferIsland,
        xY = QY.baf2TransferOwner;
      return (0, Vv.jsx)(Hq.c, {
        close: HY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Vv.jsxs)("section", {
          ref: yY,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              children: [(0, Vv.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === xY ? yy(BY, `${hy}islandsTransferOwn`, {
                  island: FY
                }) : yy(BY, `${hy}islandsTransfer`, {
                  island: FY,
                  owner: xY
                })
              }), (0, Vv.jsx)("p", {
                children: oY ? BY(`${hy}islandsTransferNow`) : BY(`${hy}islandsTransferIn`, {
                  time: qv(BY, pY)
                })
              })]
            }), (0, Vv.jsx)(vq.j, {
              ariaLabel: BY(`${hy}islandsClose`),
              onClick: HY
            })]
          }), !oY && (0, Vv.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Vv.jsx)("p", {
              className: "Baf2TransferNote",
              children: BY(`${hy}islandsTransferNote`)
            }), (0, Vv.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Vv.jsx)(vq.e, {
                onClick: () => {
                  qY.send(bQ, {
                    baf2CoopAction: "stay"
                  }), vY()
                },
                children: BY(`${hy}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var dy = bY(1897),
      gy = bY(1449),
      zy = bY.n(gy);
    const iy = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const uy = "buildAFactory2Game:",
      Oy = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Wy(YY, QY, bY) {
      return void 0 === QY ? bY : "string" === typeof QY ? QY : Array.isArray(QY) ? QY.map((QY => "string" === typeof QY ? QY : "translationKey" in QY ? YY(QY.translationKey) : "")).join("") : YY(QY.translationKey)
    }

    function ty(YY) {
      const QY = {};
      for (const [bY, lY] of Object.entries(null !== YY && void 0 !== YY ? YY : {})) QY[bY] = lY < 0 ? vv(lY) : lY.toLocaleString("en-US");
      return QY
    }

    function Ey(YY, QY) {
      const bY = QY ? "touch" : "mouse";
      return {
        use: YY(`${uy}lookUse_${bY}`),
        Use: YY(`${uy}lookUseStart_${bY}`)
      }
    }
    const Uy = (0, lY.memo)((function(YY) {
      let {
        item: QY
      } = YY;
      return (0, Vv.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Vv.jsx)(FH.d, {
          itemName: QY,
          amount: 0
        })
      })
    }));

    function Ny(YY) {
      let {
        label: QY,
        percent: bY,
        progress: lY
      } = YY;
      return (0, Vv.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${QY}: ${lY}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": bY,
          children: (0, Vv.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${bY}%`
            }
          })
        }), (0, Vv.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: lY
        })]
      })
    }

    function Iy(YY) {
      let {
        chips: QY
      } = YY;
      return (0, Vv.jsx)("span", {
        className: "Baf2QuestChips",
        children: QY.map((YY => {
          let [QY, bY, lY] = YY;
          const HY = bY >= lY;
          return (0, Vv.jsxs)("span", {
            className: yH()("Baf2QuestChip", {
              Met: HY
            }),
            children: [(0, Vv.jsx)(Uy, {
              item: QY
            }), (0, Vv.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: HY ? `\u2713${lY}` : `${bY}/${lY}`
            })]
          }, QY)
        }))
      })
    }

    function sy(YY, QY) {
      const {
        key: bY,
        params: lY
      } = CY(QY, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return YY(`${uy}${bY}`, {
        ...lY,
        name: YY(`${uy}${KY(QY).nameKey}`)
      })
    }

    function ny(YY) {
      let {
        core: QY,
        t: bY
      } = YY;
      const [lY, HY] = QY, vY = HY > 0 ? Math.floor(100 * lY / HY) : 100;
      return (0, Vv.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": bY(`${uy}questCoreLabel`, {
          have: String(lY),
          need: String(HY)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": vY,
        children: [(0, Vv.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: bY(`${uy}questCore`, {
            percent: String(vY)
          })
        }), (0, Vv.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Vv.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${vY}%`
            }
          })
        })]
      })
    }

    function My(YY) {
      let {
        rows: QY,
        t: bY
      } = YY;
      const lY = QY.filter((YY => YY.done)).length;
      return (0, Vv.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": bY(`${uy}questStepsProgress`, {
          done: String(lY),
          total: String(QY.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": QY.length,
        "aria-valuenow": lY,
        children: QY.map((YY => (0, Vv.jsx)("span", {
          className: yH()("Baf2QuestSegment", {
            Done: YY.done,
            Current: YY.current
          })
        }, YY.id)))
      })
    }
    const ay = (0, lY.memo)(Ty, Xy);

    function Xy(YY, QY) {
      const bY = bY => YY.view.itemNames[bY] === QY.view.itemNames[bY];
      return YY.t === QY.t && YY.extra === QY.extra && (null === YY.row.item || bY(YY.row.item)) && YY.row.madeFor.every(bY) && YY.row.also.every(bY) && zy()(YY.row, QY.row)
    }

    function Ty(YY) {
      let {
        row: QY,
        view: bY,
        t: lY,
        extra: HY
      } = YY;
      const {
        isTouchScreen: vY
      } = (0, HH.o)(["isTouchScreen"]), qY = QY.item ? function(YY, QY, bY) {
        return 1 !== bY && iy.has(YY) ? fH(QY) : null
      }(QY.key, QY.item, QY.total) : null, BY = qY ? lY(qY) : QY.item ? Wy(lY, bY.itemNames[QY.item], QY.item) : "", VY = QY.also.map((YY => Wy(lY, bY.itemNames[YY], YY))), yY = VY.join(", "), pY = function(YY, QY) {
        var bY;
        return QY.length < 2 ? null !== (bY = QY[0]) && void 0 !== bY ? bY : "" : YY(`${uy}listAnd`, {
          rest: QY.slice(0, -1).join(YY(`${uy}listComma`)),
          last: QY[QY.length - 1]
        })
      }(lY, [BY, ...VY]), ZY = lY(`${uy}${QY.key}`, {
        ...Ey(lY, vY),
        ...ty(QY.params),
        item: BY,
        also: yY,
        itemList: pY,
        total: String(QY.total)
      }), [fY, ...CY] = ZY.split("\n"), oY = QY.total > 1 && !QY.done && !QY.away;
      return (0, Vv.jsxs)("li", {
        className: yH()("Baf2QuestStep", {
          Done: QY.done,
          Current: QY.current,
          JustFinished: QY.justFinished,
          Away: QY.away
        }),
        children: [!QY.done && null !== QY.item && (0, Vv.jsx)(Uy, {
          item: QY.item
        }), (QY.done || null === QY.item) && (0, Vv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: QY.done ? "\u2713" : "\u25cb"
        }), (0, Vv.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Vv.jsx)("strong", {
            children: fY
          }), CY.length > 0 && (0, Vv.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: CY.join(" ")
          }), !QY.done && QY.madeFor.length > 0 && (0, Vv.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: lY("buildAFactory2Game:questRowFor", {
              items: QY.madeFor.map((YY => Wy(lY, bY.itemNames[YY], YY))).join(" \u2192 ")
            })
          }), oY && (0, Vv.jsx)(Ny, {
            label: fY,
            percent: Math.round(100 * QY.amount / QY.total),
            progress: `${QY.amount.toLocaleString("en-US")}/${QY.total.toLocaleString("en-US")}`
          }), !QY.done && !QY.away && QY.chips && QY.chips.length > 0 && (0, Vv.jsx)(Iy, {
            chips: QY.chips
          }), HY]
        })]
      })
    }
    const Ry = "buildAFactory2Game:",
      Sy = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Jy = {
        on: `${Ry}tutorialButtonOn`,
        hud: `${Ry}tutorialButtonHud`,
        off: `${Ry}tutorialButtonOff`
      },
      ky = {
        on: `${Ry}tutorialPickedOn`,
        hud: `${Ry}tutorialPickedHud`,
        off: `${Ry}tutorialPickedOff`
      };
    class Yp {
      constructor(YY, QY, bY) {
        this.requests = YY, this.quests = QY, this.toasts = bY
      }
      next() {
        const YY = function(YY) {
            return hY[(hY.indexOf(YY) + 1) % hY.length]
          }(this.quests.get().tutorial),
          QY = this.quests.setTutorial(YY);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: YY,
          baf2TutorialSeq: QY
        }), this.toasts.show({
          baf2ToastText: [(0, IY.yd)({
            translationKey: ky[YY]
          }, IY.C.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Qp(YY, QY) {
      let [bY, lY] = QY;
      return YY(`${uy}${bY}`, ty(lY))
    }

    function bp(YY) {
      let [QY, bY] = YY;
      return QY + JSON.stringify(bY)
    }

    function lp(YY) {
      let {
        goal: QY,
        t: bY
      } = YY;
      return QY ? (0, Vv.jsx)("span", {
        className: "Baf2BookGoal",
        children: bY(`${uy}${QY}`)
      }) : null
    }

    function Hp(YY) {
      let {
        view: QY,
        t: bY
      } = YY;
      if (!QY.name) return null;
      const lY = wH(QY.rows);
      return (0, Vv.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: bY(`${uy}currentQuest`)
        }), (0, Vv.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Qp(bY, QY.name)
        }), (0, Vv.jsx)(lp, {
          goal: QY.goal,
          t: bY
        }), lY.length > 1 && (0, Vv.jsx)(My, {
          rows: lY,
          t: bY
        }), (0, Vv.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: QY.rows.map((YY => (0, Vv.jsx)(ay, {
            row: YY,
            view: QY,
            t: bY
          }, YY.id)))
        }), QY.reward && (0, Vv.jsxs)("span", {
          className: "Baf2BookReward",
          children: [bY(`${uy}questReward`), (0, Vv.jsx)(Uy, {
            item: QY.reward
          }), Wy(bY, QY.itemNames[QY.reward], QY.reward)]
        })]
      })
    }

    function vp(YY) {
      let {
        quest: QY,
        upcoming: bY,
        t: lY
      } = YY;
      return (0, Vv.jsxs)("li", {
        className: yH()("Baf2BookQuest", {
          Done: QY[3],
          Upcoming: bY
        }),
        children: [(0, Vv.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: QY[3] ? "\u2713" : "\u25cb"
        }), (0, Vv.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Vv.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Qp(lY, QY)
          }), (0, Vv.jsx)(lp, {
            goal: QY[2],
            t: lY
          })]
        })]
      })
    }

    function qp(YY) {
      let {
        done: QY,
        total: bY,
        t: lY
      } = YY;
      const HY = bY > 0 ? Math.round(100 * QY / bY) : 0,
        vY = lY(`${uy}questBookChapterProgress`, {
          done: String(QY),
          total: String(bY)
        });
      return (0, Vv.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": vY,
          "aria-valuemin": 0,
          "aria-valuemax": bY,
          "aria-valuenow": QY,
          children: (0, Vv.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${HY}%`
            }
          })
        }), (0, Vv.jsx)("span", {
          className: "Baf2BookProgressText",
          children: vY
        })]
      })
    }

    function Bp(YY) {
      let {
        view: QY,
        tier: bY,
        quests: lY,
        t: HY
      } = YY;
      const vY = bY === QY.tier,
        qY = (null !== lY && void 0 !== lY ? lY : []).filter((YY => !YY[4])),
        BY = (null !== lY && void 0 !== lY ? lY : []).filter((YY => YY[4])),
        VY = qY.filter((YY => YY[3])).length,
        yY = vY && QY.name ? bp(QY.name) : null,
        pY = qY.findIndex((YY => !YY[3] && bp(YY) === yY));
      return (0, Vv.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Vv.jsx)("h3", {
            children: sy(HY, bY)
          }), qY.length > 0 && (0, Vv.jsx)(qp, {
            done: VY,
            total: qY.length,
            t: HY
          }), vY && QY.core && (0, Vv.jsx)(ny, {
            core: QY.core,
            t: HY
          })]
        }), (0, Vv.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === lY && vY && (0, Vv.jsx)(Hp, {
            view: QY,
            t: HY
          }), qY.map(((YY, bY) => bY === pY ? (0, Vv.jsx)(Hp, {
            view: QY,
            t: HY
          }, bp(YY)) : (0, Vv.jsx)(vp, {
            quest: YY,
            upcoming: !YY[3],
            t: HY
          }, bp(YY))))]
        }), vY && QY.side && (0, Vv.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Vv.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: HY(`${uy}questSide`)
          }), (0, Vv.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Qp(HY, QY.side.name)
          }), (0, Vv.jsx)(lp, {
            goal: QY.side.goal,
            t: HY
          }), (0, Vv.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Vv.jsx)(ay, {
              row: QY.side.row,
              view: QY,
              t: HY
            })
          })]
        }), BY.length > 0 && (0, Vv.jsxs)(Vv.Fragment, {
          children: [(0, Vv.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: HY(`${uy}questBookSidesDone`)
          }), (0, Vv.jsx)("ol", {
            className: "Baf2BookQuests",
            children: BY.map((YY => (0, Vv.jsx)(vp, {
              quest: YY,
              upcoming: !1,
              t: HY
            }, bp(YY))))
          })]
        })]
      })
    }

    function Vp(YY) {
      var QY, bY, vY;
      let {
        store: qY,
        tutorial: BY,
        close: VY
      } = YY;
      const {
        t: yY
      } = (0, CH.B)(), ZY = (0, dy.f)(LH, qY.get()), fY = null !== (QY = ZY.tier) && void 0 !== QY ? QY : 1, [CY, oY] = (0, lY.useState)(null), KY = (null === CY || void 0 === CY ? void 0 : CY.at) === fY ? CY.tier : fY, eY = (0, lY.useRef)(null), DY = null !== ZY.chapters;
      (0, lY.useEffect)((() => {
        var YY;
        eY.current && (eY.current.scrollTop = 0);
        const QY = null === (YY = eY.current) || void 0 === YY ? void 0 : YY.querySelector(".Baf2BookQuest.Current");
        if (eY.current && QY) {
          const YY = QY.getBoundingClientRect().bottom - eY.current.getBoundingClientRect().bottom;
          YY > 0 && (eY.current.scrollTop += Math.min(YY, QY.getBoundingClientRect().top - eY.current.getBoundingClientRect().top))
        }
      }), [KY, DY]);
      const GY = null === (bY = ZY.chapters) || void 0 === bY ? void 0 : bY.find((YY => {
        let [QY] = YY;
        return QY === KY
      }));
      return (0, Vv.jsx)(Hq.c, {
        close: VY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Vv.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Oy,
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: yY(`${uy}questBookTitle`)
            }), (0, Vv.jsx)(vq.n, {
              className: "Baf2BookTutorialButton",
              disabled: !ZY.tutorialKnown,
              ariaLabel: yY(Jy[ZY.tutorial]),
              title: yY(Jy[ZY.tutorial]),
              onClick: () => {
                BY.next()
              },
              children: (0, Vv.jsx)(oH.e, {
                name: Sy[ZY.tutorial]
              })
            }), (0, Vv.jsx)(vq.j, {
              onClick: VY
            })]
          }), (0, Vv.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": yY(`${uy}questBookChapters`),
            "data-pad-initial-area": !0,
            children: HY.slice(0, pY()).map(((YY, QY) => {
              const bY = QY + 1,
                {
                  kind: lY,
                  short: HY
                } = xY(bY),
                vY = FY(bY, fY),
                qY = vY ? yY(`${uy}coreAtomicHidden`) : sy(yY, bY);
              return (0, Vv.jsx)("li", {
                children: (0, Vv.jsx)("button", {
                  type: "button",
                  className: yH()({
                    Stage: "tier" !== lY,
                    Atomic: "atomic" === lY,
                    Current: bY === fY,
                    Selected: bY === KY
                  }),
                  disabled: bY > fY,
                  "aria-pressed": bY === KY,
                  "aria-label": qY,
                  title: vY ? void 0 : qY,
                  onClick: () => {
                    oY({
                      tier: bY,
                      at: fY
                    })
                  },
                  children: vY ? "?" : HY
                })
              }, YY.nameKey)
            }))
          }), (0, Vv.jsxs)("div", {
            ref: eY,
            className: "Baf2BookBody",
            children: [cH(ZY) && KY === fY && (0, Vv.jsx)("p", {
              className: "Baf2BookEmpty",
              children: yY(`${uy}questBookAllDone`)
            }), (0, Vv.jsx)(Bp, {
              view: ZY,
              tier: KY,
              quests: null !== (vY = null === GY || void 0 === GY ? void 0 : GY[1]) && void 0 !== vY ? vY : null,
              t: yY
            })]
          })]
        })
      })
    }
    const yp = "buildAFactory2Game:";

    function pp(YY) {
      let {
        tiers: QY,
        from: bY,
        tier: lY,
        shown: HY,
        Jf: vY
      } = YY;
      const {
        t: qY
      } = (0, CH.B)(), BY = QY.map(((YY, QY) => {
        const BY = bY + QY,
          {
            kind: VY,
            short: yY
          } = xY(BY),
          pY = FY(BY, lY);
        return (0, Vv.jsx)("li", {
          children: (0, Vv.jsx)("button", {
            type: "button",
            className: yH()({
              Stage: "tier" !== VY,
              Silhouette: pY,
              Reached: BY <= lY,
              Current: BY === lY,
              Next: BY === lY + 1,
              Selected: BY === HY
            }),
            disabled: pY,
            "aria-pressed": BY === HY,
            "aria-label": pY ? qY(`${yp}coreAtomicHidden`) : void 0,
            title: pY ? void 0 : qY(`${yp}${YY.nameKey}`),
            onClick: () => {
              vY(BY)
            },
            children: pY ? "?" : yY
          })
        }, YY.nameKey)
      }));
      return (0, Vv.jsx)(Vv.Fragment, {
        children: BY
      })
    }

    function Zp(YY) {
      let {
        id: QY,
        label: bY,
        tiers: lY,
        from: HY,
        ...vY
      } = YY;
      return (0, Vv.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Vv.jsx)("span", {
          id: QY,
          className: "Baf2CoreLadderLabel",
          children: bY
        }), (0, Vv.jsx)("ol", {
          "aria-labelledby": QY,
          children: (0, Vv.jsx)(pp, {
            ...vY,
            tiers: lY,
            from: HY
          })
        })]
      })
    }

    function fp(YY) {
      const {
        t: QY
      } = (0, CH.B)(), bY = HY.findIndex((YY => void 0 !== YY.stage)), lY = HY.findIndex((YY => void 0 !== YY.reactorTier)), vY = bY < 0 ? HY : HY.slice(0, bY), qY = bY < 0 ? [] : HY.slice(bY, lY < 0 ? void 0 : lY), VY = lY < 0 || !BY() ? [] : HY.slice(lY);
      return (0, Vv.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Vv.jsx)(Zp, {
          ...YY,
          id: "baf2CoreTiersLabel",
          label: QY(`${yp}coreTiersLabel`),
          tiers: vY,
          from: 1
        }), qY.length > 0 && (0, Vv.jsx)(Zp, {
          ...YY,
          id: "baf2CoreStagesLabel",
          label: QY(`${yp}coreStagesLabel`),
          tiers: qY,
          from: bY + 1
        }), VY.length > 0 && (0, Vv.jsx)(Zp, {
          ...YY,
          id: "baf2CoreAtomicLabel",
          label: QY(`${yp}coreAtomicLabel`),
          tiers: VY,
          from: lY + 1
        })]
      })
    }
    const Cp = "buildAFactory2Game:";

    function op(YY) {
      let {
        item: QY,
        itemNames: bY,
        children: lY
      } = YY;
      return (0, Vv.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Vv.jsx)(FH.d, {
            itemName: QY,
            amount: 0
          })
        }), (0, Vv.jsx)(xH.b, {
          text: bY[QY]
        }), lY]
      })
    }

    function Fp(YY) {
      const QY = new Map;
      for (const {
          block: lY
        }
        of YY.newDeposits) {
        var bY;
        QY.set(lY, (null !== (bY = QY.get(lY)) && void 0 !== bY ? bY : 0) + 1)
      }
      return [...QY]
    }

    function xp(YY) {
      let {
        value: QY,
        label: bY,
        more: lY
      } = YY;
      return (0, Vv.jsxs)("li", {
        children: [(0, Vv.jsx)("strong", {
          children: QY
        }), (0, Vv.jsx)("span", {
          children: bY
        }), lY > 0 && (0, Vv.jsxs)("em", {
          children: ["+", lY]
        })]
      })
    }

    function Kp(YY) {
      let {
        items: QY,
        itemNames: bY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), [vY, qY] = (0, lY.useState)(null), BY = null !== vY && QY.includes(vY) ? vY : null;
      return (0, Vv.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Vv.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: HY(`${Cp}coreRewardUnlocks`)
        }), (0, Vv.jsx)("ul", {
          children: QY.map((YY => (0, Vv.jsx)("li", {
            children: (0, Vv.jsx)("button", {
              type: "button",
              className: yH()("Baf2PanelIcon", {
                Picked: YY === BY
              }),
              title: (0, IH.h)(HY, YY),
              "aria-label": (0, IH.h)(HY, YY),
              "aria-pressed": YY === BY,
              onClick: () => {
                qY(YY === BY ? null : YY)
              },
              children: (0, Vv.jsx)(FH.d, {
                itemName: YY,
                amount: 0
              })
            })
          }, YY)))
        }), (0, Vv.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== BY && (0, Vv.jsxs)(Vv.Fragment, {
            children: [(0, Vv.jsx)(xH.b, {
              text: bY[BY]
            }), " \xb7 ", (0, Vv.jsx)(xH.b, {
              text: bY[jY(BY)]
            })]
          }), null === BY && HY(`${Cp}coreRecipeTap`)]
        })]
      })
    }

    function ep(YY) {
      var QY, bY;
      let {
        def: lY,
        tier: HY,
        itemNames: vY
      } = YY;
      const {
        t: qY
      } = (0, CH.B)(), BY = HY > 1 ? KY(HY - 1) : void 0, VY = Math.round(2 * lY.islandRadius), yY = BY ? Math.round(2 * BY.islandRadius) : VY, pY = HY >= 3 ? Zl(HY) : null;
      return (0, Vv.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Vv.jsxs)("ul", {
          className: yH()("Baf2CoreStats", {
            Four: null !== pY
          }),
          children: [(0, Vv.jsx)(xp, {
            value: `${VY}\xd7${VY}`,
            label: qY(`${Cp}coreStatIsland`),
            more: VY - yY
          }), (0, Vv.jsx)(xp, {
            value: String(lY.machineAllowance),
            label: qY(`${Cp}coreStatMachines`),
            more: lY.machineAllowance - (null !== (QY = null === BY || void 0 === BY ? void 0 : BY.machineAllowance) && void 0 !== QY ? QY : lY.machineAllowance)
          }), (0, Vv.jsx)(xp, {
            value: String(lY.beltAllowance),
            label: qY(`${Cp}coreStatBelts`),
            more: lY.beltAllowance - (null !== (bY = null === BY || void 0 === BY ? void 0 : BY.beltAllowance) && void 0 !== bY ? bY : lY.beltAllowance)
          }), null !== pY && (0, Vv.jsx)(xp, {
            value: String(pY),
            label: qY(`${Cp}coreStatStorage`),
            more: pY - (BY ? Zl(HY - 1) : pY)
          })]
        }), lY.reward && (0, Vv.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Vv.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: qY(`${Cp}coreRewardItem`)
          }), (0, Vv.jsx)(op, {
            item: lY.reward,
            itemNames: vY
          })]
        }), lY.newDeposits.length > 0 && (0, Vv.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Vv.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: qY(lY.newDeposits.length > 1 ? `${Cp}coreRewardDeposits` : `${Cp}coreRewardDeposit`)
          }), Fp(lY).map((YY => {
            let [QY, bY] = YY;
            return (0, Vv.jsx)(op, {
              item: QY,
              itemNames: vY,
              children: bY > 1 && ` \xd7${bY}`
            }, QY)
          }))]
        }), lY.unlocks.length > 0 && (0, Vv.jsx)(Kp, {
          items: lY.unlocks,
          itemNames: vY
        }), (0, Vv.jsx)(Dp, {
          tier: HY
        })]
      })
    }

    function Dp(YY) {
      let {
        tier: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)(), lY = YH[QY];
      if (!lY) return null;
      const HY = kl(QY, 0, 0).barrierMax !== kl(QY - 1, 0, 0).barrierMax;
      return (0, Vv.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Vv.jsx)(FH.d, {
            itemName: HY ? al.Chestplate : Ml,
            amount: 0
          })
        }), bY(`${Cp}gearPerkLine`, {
          perk: bY(`${Cp}${lY}`)
        })]
      })
    }

    function Gp(YY, QY) {
      return null === YY ? QY : YY.value
    }

    function Ap(YY, QY, bY, lY) {
      return null === YY || bY - YY.atMs >= lY ? null : Object.is(YY.value, QY) ? YY.armed ? null : YY : YY.armed ? YY : {
        ...YY,
        armed: !0
      }
    }

    function Lp(YY, QY) {
      const bY = QY.filter((QY => {
        var bY;
        return !1 !== (null === (bY = YY.get(QY)) || void 0 === bY ? void 0 : bY.value)
      }));
      for (const [lY, HY] of YY) HY.value && !QY.includes(lY) && bY.push(lY);
      return bY
    }

    function mp(YY, QY) {
      const [bY, HY] = (0, lY.useState)((() => new Map)), vY = () => {
        HY((QY => function(YY, QY, bY, lY) {
          var HY;
          let vY = null;
          for (const [qY, BY] of YY) {
            const HY = Ap(BY, QY(qY), bY, lY);
            HY !== BY && (vY ??= new Map(YY), null === HY ? vY.delete(qY) : vY.set(qY, HY))
          }
          return null !== (HY = vY) && void 0 !== HY ? HY : YY
        }(QY, YY, Date.now(), AH.c)))
      };
      (0, lY.useEffect)((() => {
        vY()
      }), [QY]), (0, lY.useEffect)((() => {
        if (0 === bY.size) return;
        const YY = Math.min(...[...bY.values()].map((YY => YY.atMs))),
          QY = setTimeout(vY, Math.max(0, YY + AH.c - Date.now()) + 1);
        return () => {
          clearTimeout(QY)
        }
      }), [bY, QY]);
      return [bY, (QY, bY) => {
        HY((lY => {
          const HY = new Map(lY);
          return HY.set(QY, function(YY, QY, bY) {
            return {
              value: YY,
              atMs: bY,
              armed: !Object.is(YY, QY)
            }
          }(bY, YY(QY), Date.now())), HY
        }))
      }]
    }
    const Pp = "buildAFactory2Game:";

    function rp(YY) {
      let {
        message: QY,
        itemNames: bY
      } = YY;
      const HY = Kq(),
        {
          t: vY
        } = (0, CH.B)(),
        [qY, BY] = (0, lY.useState)(!1),
        [VY, yY] = function(YY) {
          const [QY, bY] = mp((QY => YY.includes(QY)), YY);
          return [Lp(QY, YY), bY]
        }(QY.baf2CoreBankPaused),
        pY = new Set(VY),
        ZY = [...QY.baf2CoreBanked];
      for (const lY of pY) ZY.some((YY => {
        let [QY] = YY;
        return QY === lY
      })) || ZY.push([lY, 0]);
      return 0 === ZY.length ? null : (0, Vv.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Vv.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": qY,
          onClick: () => {
            BY(!qY)
          },
          children: [(0, Vv.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: vY(`${Pp}coreBankedLater`)
          }), (0, Vv.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: ZY.map((YY => {
              let [QY, bY] = YY;
              const lY = pY.has(QY);
              return (0, Vv.jsxs)("span", {
                className: yH()({
                  Paused: lY
                }),
                title: lY ? vY(`${Pp}coreBankPausedTag`) : void 0,
                children: [(0, Vv.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Vv.jsx)(FH.d, {
                    itemName: QY,
                    amount: 0
                  })
                }), bY, lY && (0, Vv.jsx)(oH.e, {
                  name: "pause"
                })]
              }, QY)
            }))
          }), (0, Vv.jsx)(oH.e, {
            name: qY ? "angle-up" : "angle-down"
          })]
        }), qY && (0, Vv.jsxs)(Vv.Fragment, {
          children: [(0, Vv.jsx)("ul", {
            children: ZY.map((YY => {
              let [QY, lY] = YY;
              const qY = pY.has(QY);
              return (0, Vv.jsxs)("li", {
                children: [(0, Vv.jsxs)(op, {
                  item: QY,
                  itemNames: bY,
                  children: [(0, Vv.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: lY
                  }), qY && (0, Vv.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: vY(`${Pp}coreBankPausedTag`)
                  })]
                }), (0, Vv.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Vv.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === lY,
                    onClick: () => {
                      HY.send(DY, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: QY,
                        baf2CoreAmount: lY
                      })
                    },
                    children: vY(`${Pp}coreTake`)
                  }), (0, Vv.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      HY.send(DY, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: QY
                      }), yY(QY, !qY)
                    },
                    children: vY(qY ? `${Pp}coreBankResume` : `${Pp}coreBankStop`)
                  })]
                })]
              }, QY)
            }))
          }), (0, Vv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vY(`${Pp}coreBankNote`)
          })]
        })]
      })
    }
    const jp = "buildAFactory2Game:";

    function cp(YY) {
      const QY = Math.max(0, Math.floor(YY));
      return `${Math.floor(QY/60)}:${String(QY%60).padStart(2,"0")}`
    }

    function hp(YY) {
      let {
        item: QY
      } = YY;
      return (0, Vv.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Vv.jsx)(FH.d, {
          itemName: QY,
          amount: 0
        })
      })
    }

    function wp() {
      return (0, Vv.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Vv.jsx)(oH.e, {
          name: "bolt"
        })
      })
    }

    function dp(YY) {
      let {
        charge: QY,
        hint: bY,
        itemNames: lY
      } = YY;
      const HY = Kq(),
        {
          t: vY
        } = (0, CH.B)(),
        [qY, BY, VY, yY, pY, ZY, fY] = QY,
        [CY, oY] = function(YY) {
          var QY;
          const [bY, lY] = mp((() => YY), YY);
          return [Gp(null !== (QY = bY.get("")) && void 0 !== QY ? QY : null, YY), YY => {
            lY("", YY)
          }]
        }(fY),
        FY = CY === fY ? ZY : !CY,
        xY = yY >= pY,
        KY = qY.find((YY => {
          let [, QY, bY] = YY;
          return bY < .9 * QY
        }));
      let eY = `${jp}coreChargeWaiting`,
        GY = {};
      return xY ? eY = `${jp}coreChargeDone` : CY ? eY = `${jp}coreChargeStopped` : FY && bY ? (eY = `${jp}${bY[0]}`, GY = {
        item: (0, IH.h)(vY, bY[1])
      }) : FY && KY ? (eY = `${jp}coreChargeShort`, GY = {
        item: (0, IH.h)(vY, KY[0])
      }) : FY && BY > 0 && !VY ? eY = `${jp}coreChargePower` : FY && (eY = `${jp}coreChargeRunning`), (0, Vv.jsxs)("div", {
        className: yH()("Baf2CoreCharge", {
          Waiting: !FY && !xY,
          Done: xY
        }),
        children: [(0, Vv.jsxs)("h4", {
          children: [vY(`${jp}coreChargeTitle`), (0, Vv.jsx)("span", {
            children: vY(`${jp}coreChargeProgress`, {
              done: cp(yY),
              need: cp(pY)
            })
          })]
        }), (0, Vv.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Vv.jsx)("div", {
            style: {
              width: 100 * Math.min(yY, pY) / pY + "%"
            }
          })
        }), (0, Vv.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [qY.map((YY => {
            var QY;
            let [bY, HY, qY] = YY;
            const BY = qY >= .9 * HY;
            return (0, Vv.jsxs)("li", {
              className: yH()({
                Done: BY,
                Short: FY && !BY
              }),
              children: [(0, Vv.jsx)(hp, {
                item: bY
              }), (0, Vv.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Vv.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Vv.jsx)(xH.b, {
                    text: null !== (QY = lY[bY]) && void 0 !== QY ? QY : bY
                  }), (0, Vv.jsx)("span", {
                    children: vY(`${jp}coreChargeItem`, {
                      now: String(qY),
                      need: String(HY)
                    })
                  })]
                }), (0, Vv.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Vv.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*qY/HY)}%`
                    }
                  })
                })]
              })]
            }, bY)
          })), BY > 0 && (0, Vv.jsxs)("li", {
            className: yH()("Baf2CoreChargePower", {
              Short: FY && !VY
            }),
            children: [(0, Vv.jsx)(wp, {}), (0, Vv.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Vv.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Vv.jsx)("span", {
                  children: vY(`${jp}coreChargePowerRow`, {
                    power: HQ(BY)
                  })
                })
              })
            })]
          })]
        }), (0, Vv.jsx)("p", {
          className: "Baf2CoreHint",
          children: vY(eY, GY)
        }), !xY && (FY || CY) && (0, Vv.jsx)("button", {
          type: "button",
          className: yH()("Baf2CoreChargeToggle", {
            Stopped: CY
          }),
          onClick: () => {
            HY.send(DY, {
              baf2CoreAction: "chargePause"
            }), oY(!CY)
          },
          children: vY(CY ? `${jp}coreChargeRestart` : `${jp}coreChargeStop`)
        })]
      })
    }

    function gp(YY) {
      let {
        charge: QY,
        reached: bY,
        itemNames: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)();
      return (0, Vv.jsxs)("div", {
        className: yH()("Baf2CoreCharge", {
          Done: bY
        }),
        children: [(0, Vv.jsxs)("h4", {
          children: [HY(`${jp}coreChargeTitle`), (0, Vv.jsx)("span", {
            children: HY(`${jp}coreChargeSpecTime`, {
              time: cp(QY.seconds)
            })
          })]
        }), (0, Vv.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [QY.items.map((YY => {
            var QY;
            let {
              item: vY,
              amount: qY
            } = YY;
            return (0, Vv.jsxs)("li", {
              className: yH()({
                Done: bY
              }),
              children: [(0, Vv.jsx)(hp, {
                item: vY
              }), (0, Vv.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Vv.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Vv.jsx)(xH.b, {
                    text: null !== (QY = lY[vY]) && void 0 !== QY ? QY : vY
                  }), (0, Vv.jsx)("span", {
                    children: HY(`${jp}coreChargeSpecItem`, {
                      need: String(qY)
                    })
                  })]
                })
              })]
            }, vY)
          })), QY.powerPerS > 0 && (0, Vv.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Vv.jsx)(wp, {}), (0, Vv.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Vv.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Vv.jsx)("span", {
                  children: HY(`${jp}coreChargePowerRow`, {
                    power: HQ(QY.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const zp = "buildAFactory2Game:";

    function ip(YY) {
      let {
        def: QY,
        reached: bY,
        banked: lY,
        itemNames: HY
      } = YY;
      const {
        t: vY
      } = (0, CH.B)();
      return (0, Vv.jsx)("ul", {
        className: "Baf2CoreCost",
        children: QY.cost.map((YY => {
          let {
            item: QY,
            amount: qY
          } = YY;
          const BY = bY ? 0 : lY(QY);
          return (0, Vv.jsx)("li", {
            children: (0, Vv.jsx)(op, {
              item: QY,
              itemNames: HY,
              children: (0, Vv.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: BY > 0 ? vY(`${zp}coreBankedFor`, {
                  amount: String(BY),
                  total: String(qY)
                }) : `\xd7${qY}`
              })
            })
          }, QY)
        }))
      })
    }

    function Op(YY, QY) {
      if (QY >= pY()) return YY(`${zp}coreMaxTier`);
      const bY = yY[QY + 1];
      return bY && !bY.startsWith("upgradeCore") ? YY(`${zp}coreGateQuest`, {
        quest: YY(`${zp}quest_${bY}`)
      }) : YY(`${zp}coreGateClosed`)
    }

    function Wp() {
      const {
        t: YY
      } = (0, CH.B)(), QY = Kq(), bY = (0, lY.useRef)(null), HY = (0, lY.useRef)(Date.now());
      return Ay(!0, bY), (0, Vv.jsx)("div", {
        ref: bY,
        className: "Baf2CoreGrow",
        children: (0, Vv.jsx)(vq.n, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - HY.current >= 600 && QY.send(DY, {
              baf2CoreAction: "submit"
            })
          },
          children: YY(`${zp}coreGrow`)
        })
      })
    }

    function tp(YY) {
      let {
        message: QY,
        itemNames: bY,
        next: lY
      } = YY;
      const HY = Kq(),
        {
          t: vY
        } = (0, CH.B)(),
        qY = QY.baf2CoreTier,
        BY = QY.baf2CoreReady,
        VY = QY.baf2CoreNeeds.filter((YY => {
          let [, QY, bY, lY] = YY;
          return lY > 0 && QY < bY
        })),
        yY = QY.baf2CoreNeeds.every((YY => {
          let [, QY, bY] = YY;
          return QY >= bY
        })),
        pY = QY.baf2CoreKeep;
      return (0, Vv.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [BY && (0, Vv.jsx)(Wp, {}), (0, Vv.jsx)("h3", {
            children: vY(`${zp}coreBring`)
          }), (0, Vv.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: QY.baf2CoreNeeds.map((YY => {
              let [QY, lY, qY, BY] = YY;
              return (0, Vv.jsxs)("li", {
                className: yH()({
                  Done: lY >= qY
                }),
                children: [(0, Vv.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Vv.jsx)(FH.d, {
                    itemName: QY,
                    amount: 0
                  })
                }), (0, Vv.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Vv.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Vv.jsx)(xH.b, {
                      text: bY[QY]
                    }), (0, Vv.jsxs)("span", {
                      children: [lY, "/", qY]
                    })]
                  }), (0, Vv.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Vv.jsx)("div", {
                      style: {
                        width: 100 * lY / qY + "%"
                      }
                    }), BY > 0 && (0, Vv.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * BY / qY + "%"
                      }
                    })]
                  })]
                }), BY > 0 && lY < qY && (0, Vv.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    HY.send(DY, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: QY
                    })
                  },
                  children: vY(`${zp}coreDeposit`, {
                    amount: String(BY)
                  })
                })]
              }, QY)
            }))
          }), QY.baf2CoreCharge && (0, Vv.jsx)(dp, {
            charge: QY.baf2CoreCharge,
            hint: QY.baf2CoreChargeHint,
            itemNames: bY
          }), !BY && VY.length > 1 && (0, Vv.jsx)(vq.n, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              HY.send(DY, {
                baf2CoreAction: "submit"
              })
            },
            children: vY(`${zp}coreHandOver`)
          }), !BY && void 0 !== pY && (0, Vv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vY(`${zp}coreKeepRest`, {
              item: (0, IH.h)(vY, pY)
            })
          }), !BY && !yY && 0 === VY.length && void 0 === pY && (0, Vv.jsx)("p", {
            className: "Baf2CoreHint",
            children: vY(`${zp}coreNothingHeld`)
          }), (0, Vv.jsx)(rp, {
            message: QY,
            itemNames: bY
          })]
        }), (0, Vv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Vv.jsx)("h3", {
            children: vY(`${zp}coreRewards`)
          }), (0, Vv.jsx)(ep, {
            def: lY,
            tier: qY + 1,
            itemNames: bY
          })]
        })]
      })
    }

    function Ep(YY) {
      let {
        message: QY,
        itemNames: bY,
        shown: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), vY = QY.baf2CoreTier, qY = KY(lY), BY = lY <= vY, VY = new Map(QY.baf2CoreBanked), yY = !eY(vY, GY(QY)) && lY === vY;
      return (0, Vv.jsxs)("div", {
        className: yH()("Baf2CoreBody", {
          Locked: !BY
        }),
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Vv.jsx)("h3", {
            children: HY(BY ? `${zp}coreItTook` : `${zp}coreItNeeds`)
          }), 0 === qY.cost.length && (0, Vv.jsx)("p", {
            className: "Baf2CoreHint",
            children: HY(`${zp}coreTierStart`)
          }), qY.cost.length > 0 && (0, Vv.jsx)(ip, {
            def: qY,
            reached: BY,
            banked: YY => {
              var QY;
              return function(YY, QY, bY, lY) {
                let HY = YY;
                for (let qY = QY + 2; qY <= bY; qY++) {
                  var vY;
                  const YY = KY(qY).cost.find((YY => YY.item === lY)),
                    QY = Math.min(HY, null !== (vY = null === YY || void 0 === YY ? void 0 : YY.amount) && void 0 !== vY ? vY : 0);
                  if (qY === bY) return QY;
                  HY -= QY
                }
                return 0
              }(null !== (QY = VY.get(YY)) && void 0 !== QY ? QY : 0, vY, lY, YY)
            },
            itemNames: bY
          }), qY.charge && (0, Vv.jsx)(gp, {
            charge: qY.charge,
            reached: BY,
            itemNames: bY
          }), yY && (0, Vv.jsxs)(Vv.Fragment, {
            children: [(0, Vv.jsx)("p", {
              className: "Baf2CoreHint",
              children: Op(HY, vY)
            }), (0, Vv.jsx)(rp, {
              message: QY,
              itemNames: bY
            })]
          })]
        }), (0, Vv.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Vv.jsx)("h3", {
            children: HY(BY ? `${zp}coreGave` : `${zp}coreLockedRewards`)
          }), (0, Vv.jsx)(ep, {
            def: qY,
            tier: lY,
            itemNames: bY
          })]
        })]
      })
    }

    function Up(YY, QY) {
      const {
        key: bY,
        params: lY
      } = CY(QY - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return YY(`${zp}${bY}`, lY)
    }
    const Np = "buildAFactory2Game:",
      Ip = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      sp = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function np(YY) {
      let {
        view: QY,
        close: bY,
        askIslands: HY
      } = YY;
      const {
        t: vY
      } = (0, CH.B)(), [qY, BY] = (0, lY.useState)(!1);
      (0, lY.useEffect)((() => {
        if (!qY) return;
        const YY = window.setTimeout((() => {
          BY(!1)
        }), AH.c);
        return () => {
          window.clearTimeout(YY)
        }
      }), [qY]);
      const {
        message: VY,
        itemNames: yY
      } = QY, pY = VY.baf2CoreTier, ZY = KY(pY), fY = eY(pY, GY(VY)), [FY, xY] = VY.baf2CoreMachines, [DY, AY] = VY.baf2CoreBelts, LY = VY.baf2CoreStorage, mY = VY.baf2CoreReady, [PY, rY] = (0, lY.useState)(null), jY = (null === PY || void 0 === PY ? void 0 : PY.at) === pY && PY.ready === mY ? PY.tier : fY ? pY + 1 : pY;
      let cY = "coreTierLocked";
      jY <= pY ? cY = "coreTierReached" : jY === pY + 1 && (cY = "coreTierNext");
      const hY = vY(`${Np}${KY(jY).nameKey}`),
        wY = jY === pY + 1 ? fY : null,
        dY = CY(jY, {
          tier: cY,
          stage: Ip[cY],
          atomic: sp[cY]
        }),
        gY = vY(`${Np}${dY.key}`, {
          ...dY.params,
          name: hY
        }),
        zY = CY(pY, oY),
        iY = vY(`${Np}${zY.key}`, {
          ...zY.params,
          name: vY(`${Np}${ZY.nameKey}`)
        });
      return (0, Vv.jsx)(Hq.c, {
        close: bY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Vv.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              children: [(0, Vv.jsx)("h2", {
                id: "baf2CoreTitle",
                children: vY(`${Np}coreTitle`)
              }), void 0 !== VY.baf2CoreIslandName && (0, Vv.jsx)("p", {
                className: "Baf2CoreIsland",
                children: VY.baf2CoreIslandName
              }), (0, Vv.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Vv.jsx)("span", {
                  children: iY
                }), (0, Vv.jsx)("span", {
                  className: yH()({
                    Full: FY >= xY
                  }),
                  children: vY(`${Np}coreMachineCount`, {
                    amount: String(FY),
                    total: String(xY)
                  })
                }), (0, Vv.jsx)("span", {
                  className: yH()({
                    Full: DY >= AY
                  }),
                  children: vY(`${Np}coreBeltCount`, {
                    amount: String(DY),
                    total: String(AY)
                  })
                }), void 0 !== LY && (0, Vv.jsx)("span", {
                  className: yH()({
                    Full: LY[0] >= LY[1]
                  }),
                  children: vY(`${Np}coreStorageCount`, {
                    amount: String(LY[0]),
                    total: String(LY[1])
                  })
                })]
              })]
            }), (0, Vv.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [VY.baf2CoreIslands && (0, Vv.jsx)(vq.e, {
                className: "Baf2CoreIslandsButton",
                disabled: qY,
                onClick: () => {
                  BY(!0), HY()
                },
                children: vY(`${Np}islandsOpenButton`)
              }), (0, Vv.jsx)(vq.j, {
                onClick: bY
              })]
            })]
          }), (0, Vv.jsx)(fp, {
            tier: pY,
            shown: jY,
            Jf: YY => {
              rY({
                tier: YY,
                at: pY,
                ready: mY
              })
            }
          }), (0, Vv.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [gY, jY > pY + 1 && (0, Vv.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Up(vY, jY)
            })]
          }), 6 === jY && jY > pY && (0, Vv.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: vY(`${Np}coreStagesNote`)
          }), 11 === jY && jY > pY && (0, Vv.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: vY(`${Np}coreAtomicNote`)
          }), wY && (0, Vv.jsx)(tp, {
            message: VY,
            itemNames: yY,
            next: wY
          }), !wY && (0, Vv.jsx)(Ep, {
            message: VY,
            itemNames: yY,
            shown: jY
          })]
        })
      })
    }
    const Mp = {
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
    const ap = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: aH,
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

    function Xp(YY) {
      return YY.baf2DropCometOreOnly ? "dropCometOre" : YY.baf2DropCometIsotope ? "seed" === YY.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Tp(YY) {
      let {
        message: QY,
        quests: bY,
        close: HY,
        leave: vY
      } = YY;
      const qY = Kq(),
        {
          t: BY
        } = (0, CH.B)(),
        VY = (0, dy.f)(LH, bY.get()),
        yY = function(YY) {
          var QY;
          if (!wY(YY.tutorial)) return null;
          const bY = YY.rows.find((YY => YY.current)),
            lY = bY ? Mp[bY.key] : void 0;
          return null !== (QY = null !== lY && void 0 !== lY ? lY : YY.side ? Mp[YY.side.row.key] : void 0) && void 0 !== QY ? QY : null
        }(VY),
        pY = null === VY.tier || RH(VY.tier),
        ZY = pY ? ap : ap.filter((YY => {
          let {
            item: QY
          } = YY;
          return QY !== aH
        })),
        [fY, CY] = (0, lY.useState)(null),
        oY = null !== fY && void 0 !== fY ? fY : !QY.baf2DropFoundSalvage && pY,
        FY = QY.baf2DropRuinDistance,
        xY = QY.baf2DropComet,
        KY = QY.baf2DropOldWorks,
        eY = QY.baf2DropGrove,
        DY = function(YY) {
          return 2 + Number(void 0 !== YY.baf2DropComet) + Number(!!YY.baf2DropOwedComet || void 0 !== YY.baf2DropOwedWaitMinutes) + Number(void 0 !== YY.baf2DropDigDistance) + Number(void 0 !== YY.baf2DropOldWorks) + Number(void 0 !== YY.baf2DropGrove)
        }(QY),
        GY = YY => {
          qY.send("baf2Drop", {
            baf2DropTo: YY
          }), vY()
        };
      let AY = BY("buildAFactory2Game:dropRuinNone");
      if (null !== FY) {
        let YY = QY.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        QY.baf2DropRuinOldWorks && (YY = "dropRuinOldWorks");
        const bY = void 0 === QY.baf2DropRuinCluster ? BY("buildAFactory2Game:dropRuinOpen") : BY("buildAFactory2Game:dropRuinCluster", {
          count: String(QY.baf2DropRuinCluster)
        });
        AY = `${BY(`buildAFactory2Game:${YY}`,{distance:String(FY)})} ${bY}`
      }
      let LY = BY("buildAFactory2Game:dropBelowDescription");
      void 0 !== QY.baf2DropBelowLook && (LY = BY("buildAFactory2Game:dropBelowLook", {
        look: BY(QY.baf2DropBelowLook)
      }));
      const mY = "buildAFactory2Game:wildsRegion_survivorGrove" === QY.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        PY = qv(BY, 60 * function(YY) {
          const [QY, bY] = (0, lY.useState)((() => Date.now())), [HY, vY] = (0, lY.useState)(QY);
          return (0, lY.useEffect)((() => {
            const YY = Date.now();
            bY(YY), vY(YY)
          }), [YY]), (0, lY.useEffect)((() => {
            const YY = window.setInterval((() => {
              vY(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(YY)
            }
          }), []), Math.max(1, YY.baf2DropRenewMinutes - Math.floor((HY - QY) / 6e4))
        }(QY)),
        rY = function(YY, QY, bY) {
          return "ruin" === YY && !bY || "owed" === YY && !QY.baf2DropOwedComet ? null : YY
        }(yY, QY, null !== FY),
        jY = function(YY) {
          for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
          return yH()("Baf2DropTile", ...bY, {
            Wanted: rY === YY
          })
        };
      return (0, Vv.jsx)(Hq.c, {
        close: HY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Vv.jsxs)("section", {
          className: yH()("Baf2Panel Baf2DropMap", {
            Many: DY >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              children: [(0, Vv.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: BY("buildAFactory2Game:dropMapTitle")
              }), (0, Vv.jsx)("p", {
                children: BY("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Vv.jsx)(vq.j, {
              onClick: HY
            })]
          }), (0, Vv.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== xY && (0, Vv.jsxs)(vq.G, {
              className: jY("comet", "Baf2DropComet"),
              onClick: () => {
                GY("comet")
              },
              children: [(0, Vv.jsx)("strong", {
                children: BY("buildAFactory2Game:dropComet")
              }), (0, Vv.jsx)("span", {
                children: BY(`buildAFactory2Game:${Xp(QY)}`, {
                  distance: String(xY)
                })
              })]
            }), QY.baf2DropOwedComet && (0, Vv.jsxs)(vq.G, {
              className: jY("owed", "Baf2DropComet"),
              onClick: () => {
                GY("owed")
              },
              children: [(0, Vv.jsx)("strong", {
                children: BY("buildAFactory2Game:dropOwedComet")
              }), (0, Vv.jsx)("span", {
                children: QY.baf2DropOwedIsotope ? BY("buildAFactory2Game:dropOwedIsotopeDescription") : BY("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== QY.baf2DropOwedWaitMinutes && (0, Vv.jsxs)(vq.G, {
              className: jY("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Vv.jsx)("strong", {
                children: BY("buildAFactory2Game:dropOwedComet")
              }), (0, Vv.jsx)("span", {
                children: BY("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(QY.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Vv.jsxs)(vq.e, {
              className: jY("below"),
              onClick: () => {
                GY("below")
              },
              children: [(0, Vv.jsx)("strong", {
                children: BY("buildAFactory2Game:dropBelow")
              }), (0, Vv.jsx)("span", {
                children: LY
              })]
            }), void 0 !== QY.baf2DropDigDistance && (0, Vv.jsxs)(vq.s, {
              className: jY("dig"),
              onClick: () => {
                GY("dig")
              },
              children: [(0, Vv.jsx)("strong", {
                children: BY("buildAFactory2Game:dropDig")
              }), (0, Vv.jsx)("span", {
                children: BY("buildAFactory2Game:dropDigDescription", {
                  distance: String(QY.baf2DropDigDistance),
                  y: vv(QY.baf2DropDigY)
                })
              })]
            }), void 0 !== eY && (0, Vv.jsxs)(vq.s, {
              className: jY("grove", "Baf2DropGrove"),
              onClick: () => {
                GY("grove")
              },
              children: [(0, Vv.jsx)("strong", {
                children: BY("buildAFactory2Game:dropGrove")
              }), (0, Vv.jsx)("span", {
                children: BY(`buildAFactory2Game:${mY}`, {
                  distance: String(eY)
                })
              })]
            }), (0, Vv.jsxs)(vq.n, {
              className: jY("ruin"),
              disabled: null === FY,
              onClick: () => {
                GY("ruin")
              },
              children: [(0, Vv.jsx)("strong", {
                children: BY("buildAFactory2Game:dropRuin")
              }), (0, Vv.jsx)("span", {
                children: AY
              })]
            }), void 0 !== KY && (0, Vv.jsxs)(vq.R, {
              className: jY("works"),
              onClick: () => {
                GY("works")
              },
              children: [(0, Vv.jsx)("strong", {
                children: BY("buildAFactory2Game:dropOldWorks")
              }), (0, Vv.jsx)("span", {
                children: BY("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(KY)
                })
              })]
            })]
          }), (0, Vv.jsx)("p", {
            className: "Baf2DropRenew",
            children: BY("buildAFactory2Game:dropRenew", {
              time: PY
            })
          }), (0, Vv.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: oY,
            onToggle: YY => {
              YY.currentTarget.open !== oY && CY(YY.currentTarget.open)
            },
            children: [(0, Vv.jsx)("summary", {
              children: BY("buildAFactory2Game:dropSalvageWhat")
            }), (0, Vv.jsx)("p", {
              children: BY("buildAFactory2Game:dropSalvageIntro")
            }), (0, Vv.jsx)("ul", {
              children: ZY.map((YY => {
                let {
                  item: QY,
                  nameKey: bY,
                  useKey: lY,
                  params: HY
                } = YY;
                return (0, Vv.jsxs)("li", {
                  children: [(0, Vv.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Vv.jsx)(FH.d, {
                      itemName: QY,
                      amount: 0
                    })
                  }), (0, Vv.jsxs)("span", {
                    children: [(0, Vv.jsx)("strong", {
                      children: BY(bY)
                    }), ": ", BY(lY, HY)]
                  })]
                }, QY)
              }))
            })]
          })]
        })
      })
    }
    const Rp = "buildAFactory2Game:";

    function Sp(YY, QY) {
      return YY.sendIslandEdit(bQ, {
        baf2CoopAction: "leave",
        baf2IslandId: QY.baf2IslandId
      })
    }

    function Jp(YY) {
      let {
        card: QY,
        canRename: bY,
        done: HY,
        t: vY
      } = YY;
      const qY = Kq(),
        [BY, VY] = (0, lY.useState)(QY.baf2IslandName),
        yY = SV(BY),
        pY = "" === yY || JV(yY),
        ZY = () => {
          !pY && bY && (yY !== QY.baf2IslandName ? HY(qY.sendIslandEdit(QQ, {
            baf2IslandsAction: "rename",
            baf2IslandId: QY.baf2IslandId,
            baf2IslandName: yY
          })) : HY(null))
        },
        fY = () => {
          HY(null)
        };
      return (0, Vv.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Dy(fY),
        children: [(0, Vv.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [vY(`${Rp}islandsRenameLabel`), (0, Vv.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: BY,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Gy,
            onChange: YY => {
              VY(YY.target.value)
            },
            ...ey(ZY, fY)
          })]
        }), "" === yY && (0, Vv.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: vY(`${Rp}islandsRenameEmpty`)
        }), JV(yY) && (0, Vv.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: vY(`${Rp}islandsNameReserved`)
        }), (0, Vv.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Vv.jsx)(vq.s, {
            disabled: pY || !bY,
            onClick: ZY,
            children: vY(`${Rp}islandsRenameSave`)
          }), (0, Vv.jsx)(vq.e, {
            onClick: fY,
            children: vY(`${Rp}islandsCancel`)
          })]
        })]
      })
    }

    function kp(YY) {
      let {
        card: QY,
        canDelete: bY,
        done: HY,
        t: vY
      } = YY;
      const qY = Kq(),
        [BY, VY] = (0, lY.useState)(""),
        yY = function(YY, QY) {
          return SV(YY).toLowerCase() === SV(QY).toLowerCase()
        }(BY, QY.baf2IslandName),
        pY = () => {
          yY && bY && HY(qY.sendIslandEdit(QQ, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: QY.baf2IslandId
          }))
        },
        ZY = () => {
          HY(null)
        },
        fY = Vy("name"),
        [CY, oY = ""] = vY(`${Rp}islandsDeleteConfirm`, {
          name: fY
        }).split(fY);
      return (0, Vv.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Dy(ZY),
        children: [(0, Vv.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Vv.jsxs)("span", {
            children: [CY, (0, Vv.jsx)("strong", {
              children: QY.baf2IslandName
            }), oY]
          }), (0, Vv.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: BY,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Gy,
            onChange: YY => {
              VY(YY.target.value)
            },
            ...ey(pY, ZY)
          })]
        }), oy(QY) && (0, Vv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: vY(`${Rp}islandsDeleteLeftBack`)
        }), (0, Vv.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Vv.jsx)(vq.R, {
            disabled: !yY || !bY,
            onClick: pY,
            children: vY(`${Rp}islandsDeleteForGood`)
          }), (0, Vv.jsx)(vq.e, {
            onClick: ZY,
            children: vY(`${Rp}islandsCancel`)
          })]
        })]
      })
    }

    function YZ(YY) {
      let {
        members: QY,
        t: bY
      } = YY;
      const lY = QY.length;
      return (0, Vv.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Vv.jsxs)("span", {
          children: [1 === lY ? bY(`${Rp}islandsPlayersOne`) : bY(`${Rp}islandsPlayers`, {
            count: String(lY)
          }), " "]
        }), QY.map(((YY, QY) => (0, Vv.jsxs)("span", {
          className: yH()("Baf2IslandMember", {
            Here: YY.baf2MemberHere
          }),
          title: YY.baf2MemberHere ? bY(`${Rp}islandsPlayerHere`) : void 0,
          children: [YY.baf2MemberName, QY < lY - 1 ? ", " : ""]
        }, YY.baf2MemberKey)))]
      })
    }

    function QZ(YY) {
      let {
        card: QY,
        answered: bY,
        nowMs: HY,
        t: vY
      } = YY;
      const qY = Kq(),
        [BY, VY] = (0, lY.useState)(new Map),
        yY = oy(QY);
      if (!yY) return null;
      return (0, Vv.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Vv.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: vY(`${Rp}islandsLeftTitle`)
        }), (0, Vv.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: yY.left.map((YY => {
            const lY = YY.baf2LeftKey,
              pY = xy(BY.get(lY), bY, HY),
              ZY = function(YY) {
                return 1 === YY ? [`${aV}islandsLeftItemsOne`] : [`${aV}islandsLeftItems`, {
                  count: String(YY)
                }]
              }(YY.baf2LeftItems);
            return (0, Vv.jsx)("li", {
              className: yH()("Baf2IslandPerson", {
                Pending: pY
              }),
              children: (0, Vv.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Vv.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: YY.baf2LeftName
                }), (0, Vv.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: vY(ZY[0], ZY[1])
                }), yY.claim && (0, Vv.jsx)(vq.s, {
                  className: "Baf2IslandPersonButton",
                  disabled: pY,
                  onClick: () => {
                    (YY => {
                      const bY = qY.sendIslandEdit(bQ, {
                        baf2CoopAction: "claim",
                        baf2IslandId: QY.baf2IslandId,
                        baf2LeftKey: YY
                      });
                      VY((QY => new Map(QY).set(YY, {
                        atMs: Date.now(),
                        answer: bY
                      })))
                    })(lY)
                  },
                  children: vY(`${Rp}islandsClaim`)
                })]
              })
            }, lY)
          }))
        }), yY.goThere && (0, Vv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: vY(`${Rp}islandsClaimGoThere`)
        })]
      })
    }

    function bZ(YY) {
      let {
        card: QY,
        view: bY,
        blocked: HY,
        maxIslands: vY,
        answered: qY,
        nowMs: BY,
        done: VY,
        openSocial: yY,
        t: pY
      } = YY;
      const ZY = Kq(),
        [fY, CY] = (0, lY.useState)(new Map),
        [oY, FY] = (0, lY.useState)(new Map),
        [xY, KY] = (0, lY.useState)(null),
        eY = (0, lY.useRef)(null);
      Py(eY);
      const DY = QY.baf2IslandId,
        GY = QY.baf2IslandCoop,
        AY = null !== GY && void 0 !== GY && GY.baf2CoopMembers.some((YY => YY.baf2MemberKey === xY)) ? xY : null,
        LY = function(YY, QY) {
          const bY = YY.baf2IslandCoop;
          return bY && Fy(bY) || null !== QY ? void 0 : YY.baf2IslandInvitable
        }(QY, HY),
        mY = function(YY, QY) {
          const bY = YY.baf2IslandCoop;
          return bY && Fy(bY) ? {
            key: `${aV}islandsCoopFull`,
            params: {
              max: String(bY.baf2CoopMax)
            }
          } : void 0 !== YY.baf2IslandInvitable && null === QY || bY && !bY.baf2CoopManageHere ? null : "degraded" === QY || "stuck" === QY ? {
            key: `${aV}islandsInviteNotLoaded`
          } : null === QY || function(YY) {
            return "notHome" === YY || "wilds" === YY || "visiting" === YY
          }(QY) || by(QY) ? {
            key: `${aV}islandsInviteGoThere`
          } : {
            key: `${aV}islandsInviteBusy`
          }
        }(QY, HY),
        PY = () => {
          var YY;
          KY(null), null === (YY = eY.current) || void 0 === YY || YY.focus()
        };
      return (0, Vv.jsxs)("div", {
        ref: eY,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Dy(null === AY ? VY : PY),
        children: [GY && (0, Vv.jsxs)(Vv.Fragment, {
          children: [(0, Vv.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: pY(`${Rp}islandsPlayersTitle`, {
              count: String(GY.baf2CoopMembers.length),
              max: String(GY.baf2CoopMax)
            })
          }), (0, Vv.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: GY.baf2CoopMembers.map(((YY, QY) => {
              const lY = YY.baf2MemberKey,
                HY = xy(fY.get(lY), qY, BY);
              return (0, Vv.jsxs)("li", {
                className: yH()("Baf2IslandPerson", {
                  Pending: HY
                }),
                children: [(0, Vv.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Vv.jsx)("span", {
                    className: yH()("Baf2IslandPersonName", {
                      Here: YY.baf2MemberHere
                    }),
                    children: YY.baf2MemberName
                  }), YY.baf2MemberHere && (0, Vv.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: pY(`${Rp}islandsPlayerHere`)
                  }), 0 === QY && (0, Vv.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: pY(`${Rp}islandsPlayerOwner`)
                  }), bY.remove && QY > 0 && !HY && AY !== lY && (0, Vv.jsx)(vq.U, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var YY;
                      KY(lY), null === (YY = eY.current) || void 0 === YY || YY.focus()
                    },
                    children: pY(`${Rp}islandsRemove`)
                  })]
                }), AY === lY && (0, Vv.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Vv.jsx)("p", {
                    children: yy(pY, `${Rp}islandsRemoveConfirm`, {
                      player: YY.baf2MemberName
                    })
                  }), (0, Vv.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Vv.jsx)(vq.R, {
                      onClick: () => {
                        (YY => {
                          const QY = ZY.sendIslandEdit(bQ, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: DY,
                            baf2MemberKey: YY.baf2MemberKey
                          });
                          CY((bY => new Map(bY).set(YY.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: QY
                          }))), PY()
                        })(YY)
                      },
                      children: pY(`${Rp}islandsRemoveYes`)
                    }), (0, Vv.jsx)(vq.e, {
                      onClick: PY,
                      children: pY(`${Rp}islandsCancel`)
                    })]
                  })]
                })]
              }, lY)
            }))
          })]
        }), (void 0 !== LY || null !== mY) && (0, Vv.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: pY(`${Rp}islandsInviteTitle`)
        }), !GY && (void 0 !== LY || null !== mY) && (0, Vv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: pY(`${Rp}islandsInviteShareNote`)
        }), 0 === (null === LY || void 0 === LY ? void 0 : LY.length) && (0, Vv.jsx)(lZ, {
          openSocial: yY,
          t: pY
        }), void 0 !== LY && LY.length > 0 && (0, Vv.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: LY.map((YY => {
            const QY = !0 === YY.baf2InvitableSent || xy(oY.get(YY.baf2InvitableId), qY, BY);
            return (0, Vv.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Vv.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Vv.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: YY.baf2InvitableName
                }), YY.baf2InvitableFull && !QY && (0, Vv.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: pY(`${Rp}islandsInviteTheirFull`, {
                    max: String(vY)
                  })
                }), (QY || !YY.baf2InvitableFull) && (0, Vv.jsx)(vq.s, {
                  className: "Baf2IslandPersonButton",
                  disabled: QY,
                  onClick: () => {
                    (YY => {
                      const QY = ZY.sendIslandEdit(bQ, {
                        baf2CoopAction: "invite",
                        baf2IslandId: DY,
                        baf2InvitableId: YY
                      });
                      FY((bY => new Map(bY).set(YY, {
                        atMs: Date.now(),
                        answer: QY
                      })))
                    })(YY.baf2InvitableId)
                  },
                  children: pY(QY ? `${Rp}islandsInvited` : `${Rp}islandsInvite`)
                })]
              })
            }, YY.baf2InvitableId)
          }))
        }), mY && (0, Vv.jsx)(cy, {
          note: mY,
          t: pY
        }), (0, Vv.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Vv.jsx)(vq.e, {
            onClick: VY,
            children: pY(`${Rp}islandsDone`)
          })
        })]
      })
    }

    function lZ(YY) {
      let {
        openSocial: QY,
        t: bY
      } = YY;
      return (0, Vv.jsxs)(Vv.Fragment, {
        children: [(0, Vv.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: bY(QY ? `${Rp}islandsInviteNobody` : `${Rp}islandsInviteNobodyGuest`)
        }), QY && (0, Vv.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Vv.jsx)(vq.e, {
            onClick: QY,
            children: bY("socialBar:social")
          })
        })]
      })
    }

    function HZ(YY) {
      let {
        className: QY,
        text: bY,
        ConfirmButton: HY,
        confirmLabel: vY,
        canConfirm: qY,
        send: BY,
        done: VY,
        t: yY
      } = YY;
      const pY = (0, lY.useRef)(null);
      Py(pY);
      const ZY = () => {
        VY(null)
      };
      return (0, Vv.jsxs)("div", {
        ref: pY,
        tabIndex: -1,
        className: yH()("Baf2IslandForm", QY),
        ...Dy(ZY),
        children: [(0, Vv.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: bY
        }), (0, Vv.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Vv.jsx)(HY, {
            disabled: !qY,
            onClick: () => {
              qY && VY(BY())
            },
            children: vY
          }), (0, Vv.jsx)(vq.e, {
            onClick: ZY,
            children: yY(`${Rp}islandsCancel`)
          })]
        })]
      })
    }

    function vZ(YY) {
      return "hidden" !== YY
    }

    function qZ(YY) {
      var QY, bY;
      let {
        card: HY,
        keepOwn: vY,
        blocked: qY,
        maxIslands: BY,
        serverNowMs: VY,
        nowMs: yY,
        actions: pY,
        full: ZY,
        waits: fY,
        answered: CY,
        mode: oY,
        setMode: FY,
        pending: xY,
        onSent: KY,
        switchTo: eY,
        leave: DY,
        coopOn: GY,
        openSocial: AY,
        t: LY
      } = YY;
      const mY = Kq(),
        PY = HY.baf2IslandActive,
        rY = PY ? null : function(YY, QY) {
          if (YY <= 0) return null;
          const bY = QY - YY;
          if (bY < Qv) return [`${aV}islandsPlayedJustNow`];
          if (bY < XV) return [`${aV}islandsPlayedMinutes`, {
            minutes: String(Math.floor(bY / Qv))
          }];
          if (bY < TV) return [`${aV}islandsPlayedHours`, {
            hours: String(Math.floor(bY / XV))
          }];
          const lY = Math.floor(bY / TV);
          return 1 === lY ? [`${aV}islandsPlayedDay`] : [`${aV}islandsPlayedDays`, {
            days: String(lY)
          }]
        }(HY.baf2IslandLastPlayedMs, VY),
        jY = void 0 === (cY = HY.baf2IslandItems) ? null : 0 === cY ? [`${aV}islandsItemsNone`] : 1 === cY ? [`${aV}islandsItemsOne`] : [`${aV}islandsItems`, {
          count: String(cY)
        }];
      var cY;
      const hY = function(YY) {
          return YY ? 1 === YY ? [`${aV}islandsWaitingOne`] : [`${aV}islandsWaiting`, {
            count: String(YY)
          }] : null
        }(HY.baf2IslandWaiting),
        wY = HY.baf2IslandUnreadable,
        dY = HY.baf2IslandCoop,
        gY = Cy(HY, pY, vY, ZY, GY, qY),
        zY = (0, lY.useRef)(null);
      Ay(null !== oY, zY);
      const iY = () => {
          var YY;
          FY(null), null === (YY = zY.current) || void 0 === YY || YY.focus()
        },
        uY = (YY, QY) => {
          iY(), null !== YY && KY(YY, QY)
        },
        OY = (YY, QY) => LY(`${Rp}${YY}`, {
          time: qv(LY, QY)
        });
      return (0, Vv.jsxs)("li", {
        ref: zY,
        tabIndex: -1,
        className: yH()("Baf2IslandCard", {
          Active: PY,
          Pending: xY,
          Shared: void 0 !== dY
        }),
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Vv.jsx)("strong", {
            className: "Baf2IslandName",
            children: HY.baf2IslandName
          }), PY && (0, Vv.jsx)("span", {
            className: "Baf2IslandBadge",
            children: LY(`${Rp}islandsOnThis`)
          }), dY && (0, Vv.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: LY(`${Rp}islandsShared`)
          })]
        }), "member" === (null === dY || void 0 === dY ? void 0 : dY.baf2CoopRole) && (0, Vv.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: yy(LY, `${Rp}islandsSharedBy`, {
            owner: dY.baf2CoopOwner
          })
        }), void 0 !== wY && (0, Vv.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: LY("newer" === wY ? `${Rp}islandsUnreadable` : `${Rp}islandsDamaged`)
        }), "corrupt" === wY && ZY && (0, Vv.jsx)("p", {
          className: "Baf2IslandStats",
          children: LY(`${Rp}islandsDamagedFull`)
        }), void 0 === wY && (0, Vv.jsxs)(Vv.Fragment, {
          children: [(0, Vv.jsx)(jy, {
            tier: HY.baf2IslandTier,
            t: LY
          }), (0, Vv.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Vv.jsx)("span", {
              children: 1 === HY.baf2IslandQuestsDone ? LY(`${Rp}islandsQuestsDoneOne`) : LY(`${Rp}islandsQuestsDone`, {
                count: String(HY.baf2IslandQuestsDone)
              })
            }), (0, Vv.jsx)("span", {
              children: 1 === HY.baf2IslandMachines ? LY(`${Rp}islandsMachinesOne`) : LY(`${Rp}islandsMachines`, {
                count: String(HY.baf2IslandMachines)
              })
            }), jY && (0, Vv.jsx)("span", {
              children: LY(jY[0], jY[1])
            }), hY && (0, Vv.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: LY(hY[0], hY[1])
            }), rY && (0, Vv.jsx)("span", {
              children: LY(rY[0], rY[1])
            })]
          })]
        }), dY && void 0 === dY.baf2CoopState && "people" !== oY && (0, Vv.jsx)(YZ, {
          members: dY.baf2CoopMembers,
          t: LY
        }), null === oY && (0, Vv.jsx)(QZ, {
          card: HY,
          answered: CY,
          nowMs: yY,
          t: LY
        }), gY.note && (0, Vv.jsx)(cy, {
          note: gY.note,
          className: yH()({
            Unreachable: void 0 !== (null === dY || void 0 === dY ? void 0 : dY.baf2CoopState)
          }),
          t: LY
        }), "rename" === oY && (0, Vv.jsx)(Jp, {
          card: HY,
          canRename: "enabled" === gY.rename,
          done: uY,
          t: LY
        }), "delete" === oY && (0, Vv.jsx)(kp, {
          card: HY,
          canDelete: "enabled" === gY.delete,
          done: YY => {
            uY(YY, dY ? "delete" : void 0)
          },
          t: LY
        }), "people" === oY && (0, Vv.jsx)(bZ, {
          card: HY,
          view: gY,
          blocked: qY,
          maxIslands: BY,
          answered: CY,
          nowMs: yY,
          done: iY,
          openSocial: AY,
          t: LY
        }), "leave" === oY && (0, Vv.jsx)(HZ, {
          className: "Leave",
          text: yy(LY, `${Rp}islandsLeaveConfirm`, {
            island: HY.baf2IslandName,
            owner: null !== (QY = null === (bY = HY.baf2IslandCoop) || void 0 === bY ? void 0 : bY.baf2CoopOwner) && void 0 !== QY ? QY : ""
          }),
          ConfirmButton: vq.R,
          confirmLabel: LY(`${Rp}islandsLeaveYes`),
          canConfirm: "enabled" === gY.leave,
          send: () => Sp(mY, HY),
          done: YY => {
            uY(YY, "leave"), null !== YY && PY && DY()
          },
          t: LY
        }), "unshare" === oY && (0, Vv.jsx)(HZ, {
          className: "Unshare",
          text: yy(LY, `${Rp}islandsStopSharingConfirm`, {
            island: HY.baf2IslandName
          }),
          ConfirmButton: vq.s,
          confirmLabel: LY(`${Rp}islandsStopSharing`),
          canConfirm: "enabled" === gY.unshare,
          send: () => mY.sendIslandEdit(bQ, {
            baf2CoopAction: "unshare",
            baf2IslandId: HY.baf2IslandId
          }),
          done: YY => {
            uY(YY), null !== YY && DY()
          },
          t: LY
        }), null === oY && !xY && (0, Vv.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": HY.baf2IslandName,
          children: [vZ(gY.switch) && (0, Vv.jsx)(vq.s, {
            disabled: "enabled" !== gY.switch,
            onClick: eY,
            children: "tryAgain" === gY.switchLabel ? LY(`${Rp}islandsTryAgain`) : fY.switch > 0 ? OY("islandsSwitchIn", fY.switch) : LY(`${Rp}islandsSwitch`)
          }), vZ(gY.rename) && (0, Vv.jsx)(vq.e, {
            disabled: "enabled" !== gY.rename,
            onClick: () => {
              FY("rename")
            },
            children: LY(`${Rp}islandsRename`)
          }), vZ(gY.people) && (0, Vv.jsx)(vq.e, {
            disabled: "enabled" !== gY.people,
            onClick: () => {
              FY("people")
            },
            children: LY("players" === gY.peopleLabel ? `${Rp}islandsPlayersButton` : `${Rp}islandsInviteButton`)
          }), vZ(gY.unshare) && (0, Vv.jsx)(vq.e, {
            disabled: "enabled" !== gY.unshare,
            onClick: () => {
              FY("unshare")
            },
            children: LY(`${Rp}islandsStopSharing`)
          }), vZ(gY.dismiss) && (0, Vv.jsx)(vq.e, {
            disabled: "enabled" !== gY.dismiss,
            onClick: () => {
              KY(Sp(mY, HY), "dismiss"), PY && DY()
            },
            children: LY(`${Rp}islandsDismiss`)
          }), vZ(gY.leave) && (0, Vv.jsx)(vq.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== gY.leave,
            onClick: () => {
              FY("leave")
            },
            children: PY && fY.switch > 0 ? OY("islandsLeaveIn", fY.switch) : LY(`${Rp}islandsLeave`)
          }), vZ(gY.delete) && (0, Vv.jsx)(vq.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== gY.delete,
            onClick: () => {
              FY("delete")
            },
            children: fY.change > 0 && gY.deleteWaits ? OY("islandsDeleteIn", fY.change) : LY(`${Rp}islandsDelete`)
          })]
        })]
      })
    }
    const BZ = "buildAFactory2Game:";

    function VZ(YY) {
      let {
        invite: QY,
        actions: bY,
        full: HY,
        maxIslands: vY,
        waitSeconds: qY,
        focus: BY,
        focused: VY,
        join: yY,
        decline: pY,
        t: ZY
      } = YY;
      const [fY, CY] = (0, lY.useState)(!1), oY = (0, lY.useRef)(null);
      Ay(fY, oY), (0, lY.useEffect)((() => {
        var YY;
        BY && (CY(!0), null === (YY = oY.current) || void 0 === YY || YY.focus(), VY())
      }), [BY, VY]);
      const FY = function(YY, QY, bY, lY, HY) {
          return bY ? {
            join: !1,
            note: {
              key: `${aV}islandsJoinTooMany`,
              params: {
                max: String(lY)
              }
            }
          } : YY.baf2InvitePlayers >= HY ? {
            join: !1,
            note: {
              key: `${aV}islandsJoinFull`
            }
          } : {
            join: QY.switch,
            note: null
          }
        }(QY, bY, HY, vY, 10),
        xY = QY.baf2InviteIsland,
        KY = QY.baf2InvitePlayers,
        eY = () => {
          var YY;
          CY(!1), null === (YY = oY.current) || void 0 === YY || YY.focus()
        },
        DY = qY > 0 && null === FY.note ? ZY(`${BZ}islandsJoinIn`, {
          time: qv(ZY, qY)
        }) : ZY(`${BZ}islandsJoin`);
      return (0, Vv.jsxs)("li", {
        ref: oY,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...fY ? Dy(eY) : {},
        children: [(0, Vv.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Vv.jsx)("strong", {
            className: "Baf2IslandName",
            children: xY
          })
        }), (0, Vv.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: yy(ZY, `${BZ}islandsInvitedBy`, {
            owner: QY.baf2InviteOwner
          })
        }), (0, Vv.jsx)(jy, {
          tier: QY.baf2InviteTier,
          t: ZY
        }), (0, Vv.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Vv.jsx)("span", {
            children: 1 === KY ? ZY(`${BZ}islandsPlayersCountOne`) : ZY(`${BZ}islandsPlayersCount`, {
              count: String(KY)
            })
          })
        }), FY.note && (0, Vv.jsx)(cy, {
          note: FY.note,
          t: ZY
        }), fY && (0, Vv.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: yy(ZY, `${BZ}islandsJoinConfirm`, {
            island: xY
          })
        }), !fY && (0, Vv.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": xY,
          children: [(0, Vv.jsx)(vq.s, {
            disabled: !FY.join,
            onClick: () => {
              var YY;
              CY(!0), null === (YY = oY.current) || void 0 === YY || YY.focus()
            },
            children: DY
          }), (0, Vv.jsx)(vq.e, {
            onClick: pY,
            children: ZY(`${BZ}islandsDecline`)
          })]
        }), fY && (0, Vv.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Vv.jsx)(vq.s, {
            disabled: !FY.join,
            onClick: yY,
            children: ZY(`${BZ}islandsJoinYes`)
          }), (0, Vv.jsx)(vq.e, {
            onClick: eY,
            children: ZY(`${BZ}islandsCancel`)
          })]
        })]
      })
    }

    function yZ(YY) {
      let {
        invites: QY,
        actions: bY,
        full: lY,
        maxIslands: HY,
        waitSeconds: vY,
        focus: qY,
        focused: BY,
        leave: VY,
        declined: yY,
        t: pY
      } = YY;
      const ZY = Kq();
      return (0, Vv.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Vv.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: pY(`${BZ}islandsInvitesTitle`)
        }), (0, Vv.jsx)("ul", {
          className: "Baf2IslandCards",
          children: QY.map((YY => {
            const QY = YY.baf2InviteId;
            return (0, Vv.jsx)(VZ, {
              invite: YY,
              actions: bY,
              full: lY,
              maxIslands: HY,
              waitSeconds: vY,
              focus: qY === QY,
              focused: BY,
              join: () => {
                ZY.send(bQ, {
                  baf2CoopAction: "accept",
                  baf2InviteId: QY
                }), VY()
              },
              decline: () => {
                ZY.send(bQ, {
                  baf2CoopAction: "decline",
                  baf2InviteId: QY
                }), yY(QY)
              },
              t: pY
            }, QY)
          }))
        })]
      })
    }
    const pZ = "buildAFactory2Game:";

    function ZZ(YY) {
      let {
        cards: QY,
        activeName: bY,
        canStart: HY,
        waitSeconds: vY,
        leave: qY,
        t: BY
      } = YY;
      const VY = Kq(),
        [yY, pY] = (0, lY.useState)(!1),
        [ZY, fY] = (0, lY.useState)(""),
        CY = (0, lY.useRef)(null);
      Ay(yY, CY), (0, lY.useEffect)((() => {
        var YY;
        yY && (null === (YY = CY.current) || void 0 === YY || YY.focus())
      }), [yY]);
      const oY = kV(QY),
        FY = SV(ZY),
        xY = JV(FY),
        KY = () => {
          HY && !xY && (VY.send(QQ, {
            baf2IslandsAction: "new",
            baf2IslandName: FY === oY ? "" : FY
          }), qY())
        },
        eY = () => {
          var YY;
          pY(!1), null === (YY = CY.current) || void 0 === YY || YY.focus()
        };
      return (0, Vv.jsxs)("li", {
        ref: CY,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...yY ? Dy(eY) : {},
        children: [(0, Vv.jsx)("strong", {
          className: "Baf2IslandName",
          children: BY(`${pZ}islandsNewTitle`)
        }), !yY && (0, Vv.jsx)("p", {
          className: "Baf2IslandStats",
          children: BY(`${pZ}islandsNewNote`)
        }), yY && (0, Vv.jsxs)(Vv.Fragment, {
          children: [(0, Vv.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: yy(BY, `${pZ}islandsNewConfirm`, {
              name: bY
            })
          }), (0, Vv.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [BY(`${pZ}islandsNewNameLabel`), (0, Vv.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: ZY,
              placeholder: oY,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Gy,
              onChange: YY => {
                fY(YY.target.value)
              },
              ...ey(KY, eY)
            })]
          }), xY && (0, Vv.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: BY(`${pZ}islandsNameReserved`)
          })]
        }), (0, Vv.jsxs)("div", {
          className: yH()("Baf2IslandButtons", {
            Stacked: yY
          }),
          children: [(0, Vv.jsx)(vq.s, {
            disabled: !HY || yY && xY,
            onClick: () => {
              if (!yY) return fY(oY), void pY(!0);
              KY()
            },
            children: vY > 0 ? BY(`${pZ}islandsNewIn`, {
              time: qv(BY, vY)
            }) : BY(yY ? `${pZ}islandsNewConfirmButton` : `${pZ}islandsNew`)
          }), yY && (0, Vv.jsx)(vq.e, {
            onClick: eY,
            children: BY(`${pZ}islandsCancel`)
          })]
        })]
      })
    }

    function fZ(YY) {
      var QY, bY;
      let {
        message: HY,
        arrivedAtMs: vY,
        close: qY,
        leave: BY,
        openSocial: VY
      } = YY;
      const yY = Kq(),
        {
          t: pY
        } = (0, CH.B)(),
        ZY = ry(1e3),
        [fY, CY] = (0, lY.useState)(null),
        [oY, FY] = (0, lY.useState)(new Map),
        [xY, KY] = (0, lY.useState)(new Set),
        eY = HY.baf2IslandCards,
        DY = function(YY, QY, bY, lY) {
          return (null !== YY && void 0 !== YY ? YY : []).filter((YY => QY + YY.baf2InviteLeftMs > bY && !lY.has(YY.baf2InviteId)))
        }(HY.baf2IslandsInvites, vY, ZY, xY),
        GY = DY.map((YY => YY.baf2InviteId)).join(" "),
        AY = (0, lY.useRef)(null),
        LY = Ly(AY);
      my(), (0, lY.useEffect)((() => {
        var YY, QY;
        null !== (YY = AY.current) && void 0 !== YY && YY.contains(document.activeElement) || (null === (QY = AY.current) || void 0 === QY || QY.focus())
      }), [HY, GY]), (0, lY.useEffect)((() => {
        FY((YY => function(YY, QY, bY, lY) {
          const HY = new Map;
          for (const vY of QY) {
            const QY = YY.get(vY.baf2IslandId);
            QY && (void 0 !== QY.untilGone || lY < QY.answer) && qy(QY, vY, bY) && HY.set(vY.baf2IslandId, QY)
          }
          return HY.size === YY.size ? YY : HY
        }(YY, HY.baf2IslandCards, Date.now(), HY.baf2IslandsAnswered)))
      }), [HY]);
      const mY = RV(vY, HY.baf2IslandsWaitMs, ZY),
        PY = HY.baf2IslandsBlocked,
        rY = ly(PY, mY),
        jY = function(YY, QY) {
          const bY = ly(YY, 0);
          return {
            switch: bY.switch ? QY : 0,
            change: bY.change ? QY : 0
          }
        }(PY, mY),
        cY = eY.length >= HY.baf2IslandsMax,
        hY = eY.length > 0,
        wY = function(YY, QY, bY) {
          return YY + Math.max(0, bY - QY)
        }(HY.baf2IslandsNowMs, vY, ZY),
        dY = null !== (QY = null === (bY = eY.find((YY => YY.baf2IslandActive))) || void 0 === bY ? void 0 : bY.baf2IslandName) && void 0 !== QY ? QY : "",
        gY = function(YY) {
          const QY = YY.filter(fy).length;
          return QY <= 1 && QY < YY.length
        }(eY),
        zY = !0 === HY.baf2IslandsCoop,
        iY = function(YY, QY) {
          const bY = YY.find((YY => YY.baf2IslandActive)),
            lY = null === bY || void 0 === bY ? void 0 : bY.baf2IslandCoop;
          return bY && "member" === (null === lY || void 0 === lY ? void 0 : lY.baf2CoopRole) ? {
            key: `${aV}islandsKeepOwnMember`,
            names: {
              owner: lY.baf2CoopOwner,
              island: bY.baf2IslandName
            }
          } : {
            key: QY ? `${aV}islandsKeepOwn` : `${aV}islandsKeepOwnSolo`
          }
        }(eY, zY),
        [uY, OY] = (0, lY.useState)(null);
      (0, lY.useEffect)((() => {
        void 0 !== HY.baf2IslandsFocusInvite && OY(HY.baf2IslandsFocusInvite)
      }), [HY]);
      const WY = (0, lY.useCallback)((() => {
          OY(null)
        }), []),
        tY = fY ? eY.find((YY => YY.baf2IslandId === fY.id)) : void 0,
        EY = fY && tY && "hidden" !== Cy(tY, rY, gY, cY, zY, PY)[fY.mode] ? fY : null;
      return (0, Vv.jsx)(Hq.c, {
        close: qY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Vv.jsxs)("section", {
          ref: AY,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: LY ? {
            marginTop: `${LY.marginTop}px`,
            maxHeight: `${LY.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              children: [(0, Vv.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: pY(`${pZ}islandsTitle`)
              }), hY && (0, Vv.jsx)("p", {
                children: pY(`${pZ}islandsSubtitle`, {
                  count: String(eY.length),
                  max: String(HY.baf2IslandsMax)
                })
              })]
            }), (0, Vv.jsx)(vq.j, {
              ariaLabel: pY(`${pZ}islandsClose`),
              onClick: qY
            })]
          }), (0, Vv.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== PY && (0, Vv.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: yy(pY, Yy(PY, Qy(eY)), {
                island: dY
              })
            }), hY && DY.length > 0 && (0, Vv.jsx)(yZ, {
              invites: DY,
              actions: rY,
              full: cY,
              maxIslands: HY.baf2IslandsMax,
              waitSeconds: jY.switch,
              focus: uY,
              focused: WY,
              leave: BY,
              declined: YY => {
                KY((QY => new Set(QY).add(YY)))
              },
              t: pY
            }), hY && (0, Vv.jsxs)(Vv.Fragment, {
              children: [cY && (0, Vv.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: pY(`${pZ}islandsFull`, {
                  max: String(HY.baf2IslandsMax)
                })
              }), (0, Vv.jsx)("p", {
                className: "Baf2IslandsNote",
                children: yy(pY, iY.key, iY.names)
              }), (0, Vv.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [eY.map((YY => {
                  const QY = YY.baf2IslandId;
                  return (0, Vv.jsx)(qZ, {
                    card: YY,
                    keepOwn: gY,
                    coopOn: zY,
                    openSocial: VY,
                    blocked: PY,
                    maxIslands: HY.baf2IslandsMax,
                    serverNowMs: wY,
                    nowMs: ZY,
                    actions: rY,
                    full: cY,
                    waits: jY,
                    answered: HY.baf2IslandsAnswered,
                    mode: (null === EY || void 0 === EY ? void 0 : EY.id) === QY ? EY.mode : null,
                    setMode: YY => {
                      CY(null === YY ? null : {
                        id: QY,
                        mode: YY
                      })
                    },
                    pending: qy(oY.get(QY), YY, ZY),
                    onSent: (bY, lY) => {
                      FY((HY => {
                        const vY = {
                          atMs: Date.now(),
                          from: YY.baf2IslandName,
                          answer: bY
                        };
                        return new Map(HY).set(QY, lY ? {
                          ...vY,
                          untilGone: lY
                        } : vY)
                      }))
                    },
                    leave: BY,
                    switchTo: () => {
                      yY.send(QQ, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: QY
                      }), BY()
                    },
                    t: pY
                  }, QY)
                })), !cY && (0, Vv.jsx)(ZZ, {
                  cards: eY,
                  activeName: dY,
                  canStart: rY.change,
                  waitSeconds: jY.change,
                  leave: BY,
                  t: pY
                })]
              })]
            })]
          })]
        })
      })
    }
    var CZ = bY(4846);
    const oZ = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Xl: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      FZ = Object.keys(oZ),
      xZ = new Set([...Object.keys(tQ), ...[...mQ.Press.recipes, ...mQ["Wire Mill"].recipes].map((YY => YY.output))]),
      KZ = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      eZ = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      DZ = / Bar$|Alloy$/,
      GZ = /Porkchop|Beef|Mutton|Venison|Steak/,
      AZ = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const LZ = (0, lY.memo)((function(YY) {
      let {
        item: QY,
        name: bY,
        amount: lY,
        selected: HY,
        small: vY,
        onPick: qY
      } = YY;
      return (0, Vv.jsxs)("button", {
        type: "button",
        className: yH()("Baf2TermTile", {
          On: HY,
          Small: vY
        }),
        "aria-label": `${bY}: ${lY}`,
        "aria-pressed": HY,
        onClick: () => {
          qY(QY)
        },
        children: [(0, Vv.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Vv.jsx)(FH.d, {
            itemName: QY,
            amount: 0
          })
        }), (0, Vv.jsx)("span", {
          className: "Baf2TermCount",
          children: Hv(lY, 1e4)
        }), !vY && (0, Vv.jsx)("span", {
          className: "Baf2TermName",
          children: bY
        })]
      })
    }));

    function mZ(YY) {
      let {
        store: QY,
        close: bY,
        send: HY
      } = YY;
      const {
        t: vY
      } = (0, CH.B)(), {
        isTouchScreen: qY
      } = (0, HH.o)(["isTouchScreen"]);
      ! function(YY) {
        const [QY, bY] = (0, lY.useState)(YY.version);
        (0, lY.useEffect)((() => (bY(YY.version), YY.subscribe((() => {
          bY(YY.version)
        })))), [YY])
      }(QY);
      const [BY, VY] = (0, lY.useState)("all"), [yY, pY] = (0, lY.useState)(!1), [ZY, fY] = (0, lY.useState)(""), [CY, oY] = (0, lY.useState)(""), [FY, xY] = (0, lY.useState)(null), [KY, eY] = (0, lY.useState)(!1), [DY, GY, AY] = function() {
        const YY = (0, lY.useRef)(null),
          [QY, bY] = (0, lY.useState)(!1),
          HY = () => {
            const QY = YY.current;
            bY(null !== QY && QY.scrollLeft + QY.clientWidth < QY.scrollWidth - 1)
          };
        return (0, lY.useEffect)(HY), (0, lY.useEffect)((() => {
          const QY = YY.current;
          if (!QY) return;
          const bY = new ResizeObserver(HY);
          return bY.observe(QY), () => {
            bY.disconnect()
          }
        }), []), [YY, QY, HY]
      }(), LY = (0, lY.useMemo)((() => new Map), [vY]), mY = YY => {
        let QY = LY.get(YY);
        return void 0 === QY && (QY = function(YY, QY) {
          const bY = /^(.+) \((.+)\)$/.exec(YY);
          return bY ? QY(bY[2], bY[1]) : YY
        }((0, IH.h)(vY, YY), ((YY, QY) => vY("buildAFactory2Game:terminalTileKind", {
          kind: YY,
          base: QY
        }))), LY.set(YY, QY)), QY
      }, PY = QY.isReadOnly(), rY = KY && !PY, jY = QY.recent(), cY = QY.items(), hY = CY.trim().toLowerCase(), wY = rY ? QY.heldItems(FY) : ("recent" === BY ? jY : cY).filter((YY => {
        const QY = mY(YY);
        return ("all" === BY || "recent" === BY || function(YY) {
          return SH(YY) ? "farm" : KZ.test(YY) ? "nuclear" : DZ.test(YY) ? "bars" : GZ.test(YY) ? "farm" : eZ.test(YY) ? "Xl" : xZ.has(YY) ? "parts" : AZ.test(YY) ? "farm" : "other"
        }(YY) === BY) && ("" === hY || QY.toLowerCase().includes(hY)) && ("" === ZY || QY.toUpperCase().startsWith(ZY))
      })), dY = new Set(cY.map((YY => mY(YY).charAt(0).toUpperCase()))), gY = YY => rY ? QY.heldAmount(YY) : QY.amount(YY), zY = !rY && "recent" !== BY && jY.length > 0, iY = function(YY, QY) {
        return null !== YY && QY.includes(YY) ? YY : null
      }(FY, zY ? [...wY, ...jY] : wY), uY = null === iY ? 0 : QY.amount(iY), OY = null === iY ? 0 : gY(iY), WY = (0, lY.useCallback)((YY => {
        xY((QY => QY === YY ? null : YY))
      }), []), tY = YY => OY > 0 || rY && null === iY && "fill" === YY && wY.length > 0, EY = rY ? [
        ["one", vY("buildAFactory2Game:terminalStoreOne")],
        ["stack", vY("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", vY(null === iY ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", vY("buildAFactory2Game:terminalTakeOne")],
        ["stack", vY("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", vY("buildAFactory2Game:terminalFill")]
      ], UY = rY ? vY("buildAFactory2Game:terminalStoreEmpty") : "" !== ZY ? vY("buildAFactory2Game:terminalEmptyLetter", {
        letter: ZY
      }) : "" !== hY ? vY("buildAFactory2Game:terminalEmptySearch", {
        query: CY
      }) : vY("buildAFactory2Game:terminalEmpty");
      return (0, Vv.jsx)(Hq.c, {
        close: bY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Vv.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              children: [(0, Vv.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: vY(QY.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Vv.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Vv.jsx)("span", {
                  className: yH()({
                    Off: rY
                  }),
                  children: vY("buildAFactory2Game:terminalSubtitle", {
                    count: String(QY.siloCount())
                  })
                }), !PY && (0, Vv.jsx)("span", {
                  className: yH()({
                    Off: !rY
                  }),
                  children: vY("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !PY && (0, Vv.jsx)(CZ.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: vY("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: vY("buildAFactory2Game:terminalModeStore")
              }],
              value: rY ? "store" : "take",
              onChange: YY => {
                eY("store" === YY), xY(null)
              },
              ariaLabel: vY("buildAFactory2Game:terminalModes")
            }), (0, Vv.jsx)(vq.j, {
              onClick: bY
            })]
          }), (0, Vv.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Vv.jsxs)("div", {
              className: yH()("Baf2TermTools", {
                Hidden: rY
              }),
              children: [(0, Vv.jsx)("div", {
                ref: DY,
                className: yH()("Baf2TermChips", {
                  MoreRight: GY
                }),
                onScroll: AY,
                children: yY ? (0, Vv.jsxs)(Vv.Fragment, {
                  children: [(0, Vv.jsx)("button", {
                    type: "button",
                    "aria-label": vY("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      pY(!1), fY("")
                    },
                    children: "\u2190"
                  }), [...dY].sort().map((YY => (0, Vv.jsx)("button", {
                    type: "button",
                    className: yH()({
                      On: ZY === YY
                    }),
                    onClick: () => {
                      fY(ZY === YY ? "" : YY)
                    },
                    children: YY
                  }, YY)))]
                }) : (0, Vv.jsxs)(Vv.Fragment, {
                  children: [(0, Vv.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      pY(!0)
                    },
                    children: vY("buildAFactory2Game:terminalLetters")
                  }), FZ.map((YY => (0, Vv.jsx)("button", {
                    type: "button",
                    className: yH()({
                      On: BY === YY
                    }),
                    onClick: () => {
                      VY(YY)
                    },
                    children: vY(oZ[YY])
                  }, YY)))]
                })
              }), !qY && (0, Vv.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: CY,
                placeholder: vY("buildAFactory2Game:terminalSearch"),
                "aria-label": vY("buildAFactory2Game:terminalSearch"),
                onChange: YY => {
                  oY(YY.target.value)
                },
                onKeyDown: YY => {
                  YY.stopPropagation()
                }
              }), (0, Vv.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": vY("buildAFactory2Game:terminalResort"),
                title: vY("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  QY.resort()
                },
                children: "\u21c5"
              })]
            }), zY && (0, Vv.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Vv.jsx)("span", {
                children: vY(oZ.recent)
              }), jY.map((YY => (0, Vv.jsx)(LZ, {
                item: YY,
                name: mY(YY),
                amount: QY.amount(YY),
                selected: iY === YY,
                small: !0,
                onPick: WY
              }, YY)))]
            }), (0, Vv.jsx)("div", {
              className: "Baf2TermTiles",
              children: wY.length > 0 ? wY.map((YY => (0, Vv.jsx)(LZ, {
                item: YY,
                name: mY(YY),
                amount: gY(YY),
                selected: iY === YY,
                onPick: WY
              }, YY))) : (0, Vv.jsx)("p", {
                className: "Baf2TermEmpty",
                children: UY
              })
            }), (0, Vv.jsxs)("div", {
              className: yH()("Baf2TermActions", {
                Hidden: rY && 0 === wY.length
              }),
              children: [(0, Vv.jsx)("span", {
                className: "Baf2TermPicked",
                children: PY ? (0, Vv.jsxs)(Vv.Fragment, {
                  children: [null !== iY && uY > 0 ? mY(iY) : vY("buildAFactory2Game:terminalVisiting"), (0, Vv.jsx)("small", {
                    children: vY("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== iY ? (0, Vv.jsxs)(Vv.Fragment, {
                  children: [mY(iY), (0, Vv.jsx)("small", {
                    children: vY("buildAFactory2Game:terminalStored", {
                      amount: uY.toLocaleString()
                    })
                  })]
                }) : vY(rY ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !PY && EY.map((YY => {
                let [bY, lY] = YY;
                const vY = "fill" === bY ? vq.n : vq.e;
                return (0, Vv.jsx)(vY, {
                  className: "Baf2TermTake",
                  disabled: !tY(bY),
                  onClick: () => {
                    (YY => {
                      tY(YY) && HY(null === iY ? QY.putAll() : rY ? QY.put(YY, iY) : QY.take(YY, iY))
                    })(bY)
                  },
                  children: lY
                }, bY)
              }))]
            })]
          })]
        })
      })
    }

    function PZ(YY) {
      let {
        kind: QY,
        icon: bY,
        label: lY,
        number: HY,
        preview: vY,
        note: qY,
        tone: BY = null,
        share: VY,
        onExplain: yY
      } = YY;
      return (0, Vv.jsxs)("button", {
        type: "button",
        className: yH()("NxLane", QY, {
          Warn: "warn" === BY,
          Danger: "danger" === BY
        }),
        onClick: yY,
        children: [(0, Vv.jsxs)("span", {
          className: "NxLaneHead",
          children: [bY, (0, Vv.jsx)("span", {
            className: "NxLaneLabel",
            children: lY
          })]
        }), (0, Vv.jsxs)("span", {
          className: "NxLaneNum",
          children: [HY, vY && (0, Vv.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", vY]
          })]
        }), (0, Vv.jsx)("span", {
          className: "NxLaneNote",
          children: qY
        }), void 0 !== VY && (0, Vv.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, VY)) + "%"
          }
        })]
      })
    }

    function rZ(YY) {
      let {
        kind: QY,
        step: bY,
        short: lY,
        planned: HY
      } = YY;
      return (0, Vv.jsx)("i", {
        className: yH()("NxPipe", QY, `Step${bY}`, {
          Short: lY,
          Planned: HY
        }),
        "aria-hidden": "true"
      })
    }

    function jZ(YY) {
      let {
        max: QY,
        bands: bY,
        ticks: lY,
        now: HY,
        settle: vY,
        settleTone: qY,
        onExplain: BY
      } = YY;
      const VY = YY => Math.max(0, Math.min(QY, YY)) / QY * 100 + "%";
      let yY = 0;
      return (0, Vv.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: BY,
        children: [(0, Vv.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [bY.map((YY => {
            const QY = {
              bottom: VY(yY),
              height: `calc(${VY(YY.upTo)} - ${VY(yY)})`
            };
            return yY = YY.upTo, (0, Vv.jsx)("i", {
              className: yH()("NxGaugeBand", YY.kind),
              style: QY
            }, YY.kind)
          })), null !== HY && (0, Vv.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: VY(HY)
            }
          }), void 0 !== vY && null !== vY && (0, Vv.jsx)("i", {
            className: yH()("NxGaugeSettle", {
              Bad: "bad" === qY
            }),
            style: {
              bottom: VY(vY)
            }
          })]
        }), (0, Vv.jsx)("span", {
          className: "NxGaugeTicks",
          children: lY.map((YY => (0, Vv.jsx)("small", {
            style: {
              bottom: VY(YY)
            },
            children: YY
          }, YY)))
        })]
      })
    }

    function cZ(YY) {
      const [QY, bY] = (0, lY.useState)(null), [HY, vY] = (0, lY.useState)((() => {
        try {
          return null === window.localStorage.getItem(YY)
        } catch {
          return !1
        }
      })), qY = (0, lY.useRef)(null);
      (0, lY.useEffect)((() => () => {
        null !== qY.current && clearTimeout(qY.current)
      }), []);
      const BY = (0, lY.useCallback)((QY => {
          bY(QY), vY(!1);
          try {
            window.localStorage.setItem(YY, "1")
          } catch {}
          null !== qY.current && clearTimeout(qY.current), qY.current = setTimeout((() => {
            qY.current = null, bY(null)
          }), 5e3)
        }), [YY]),
        VY = (0, lY.useCallback)(((QY, bY) => {
          const lY = `${YY}:${QY}`;
          try {
            if (null !== window.localStorage.getItem(lY)) return;
            window.localStorage.setItem(lY, "1")
          } catch {
            return
          }
          BY(bY)
        }), [BY, YY]);
      return {
        explained: QY,
        hinting: HY,
        explain: BY,
        explainOnce: VY
      }
    }

    function hZ(YY) {
      let {
        text: QY,
        tone: bY,
        explained: lY
      } = YY;
      return (0, Vv.jsxs)("p", {
        className: yH()("NxStatus", null === lY ? bY : "Explain"),
        "aria-live": "polite",
        children: [null !== lY && (0, Vv.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== lY && void 0 !== lY ? lY : QY]
      })
    }
    const wZ = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function dZ(YY, QY) {
      const bY = Number(YY[QY]);
      return 1 === bY || 2 === bY || 3 === bY ? bY : 0
    }

    function gZ(YY) {
      return !!YV("reactor", YY.baf2RxNeed) || void 0 !== YY.baf2RxLayout && YY.baf2RxNeed.some((YY => {
        let [QY, bY] = YY;
        return bY > 0 && wZ.includes(QY)
      }))
    }
    const zZ = "buildAFactory2Game:";

    function iZ(YY) {
      let {
        status: QY,
        store: bY,
        busy: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)();
      return function(YY) {
        return 0 !== (YY.baf2RxFlags & OY) && (!YY.baf2RxFormed || void 0 !== YY.baf2RxLayout)
      }(QY) ? (0, Vv.jsx)(vq.n, {
        disabled: !gZ(QY) || lY,
        onClick: () => {
          bY.tap("fill", (() => {
            bY.send("fill")
          }))
        },
        children: HY(void 0 !== QY.baf2RxLayout ? `${zZ}rxFillLayout` : `${zZ}rxFill`)
      }) : null
    }

    function uZ(YY) {
      let {
        status: QY,
        store: bY,
        readOnly: HY,
        bare: vY = !1
      } = YY;
      const {
        t: qY
      } = (0, CH.B)(), BY = QY.baf2RxLayout, [VY, yY, pY] = QY.baf2RxDims, ZY = (0, lY.useMemo)((() => {
        if (void 0 === BY) return 0;
        const YY = Uint8Array.from(BY, ((YY, QY) => dZ(BY, QY)));
        return dB([VY - 2, yY - 2, pY - 2], YY).max
      }), [BY, VY, yY, pY]);
      return void 0 === BY ? null : (0, Vv.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!vY && (0, Vv.jsx)("span", {
          className: "Baf2RxHint",
          children: qY(`${zZ}rxLayoutLine`, {
            amount: BV(ZY)
          })
        }), !HY && (0, Vv.jsx)(vq.e, {
          onClick: () => {
            bY.send("layout", 0)
          },
          children: qY(`${zZ}rxLayoutHide`)
        })]
      })
    }
    const OZ = "buildAFactory2Game:",
      WZ = {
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

    function tZ(YY) {
      let {
        id: QY,
        title: bY,
        body: lY,
        bodyParams: HY,
        yes: vY,
        cancel: qY,
        confirm: BY
      } = YY;
      const {
        t: VY
      } = (0, CH.B)();
      return (0, Vv.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": QY,
        children: [(0, Vv.jsx)("h3", {
          id: QY,
          children: VY(bY)
        }), (0, Vv.jsx)("p", {
          children: VY(lY, HY)
        }), (0, Vv.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Vv.jsx)(vq.g, {
            onClick: qY,
            children: VY(`${OZ}rxCancel`)
          }), (0, Vv.jsx)(vq.R, {
            onClick: BY,
            children: VY(vY)
          })]
        })]
      })
    }

    function EZ(YY) {
      const [QY, bY] = (0, lY.useState)((() => YY.get()));
      return (0, lY.useEffect)((() => (bY(YY.get()), YY.subscribe((() => {
        bY(YY.get())
      })))), [YY]), QY
    }

    function UZ(YY) {
      let {
        kind: QY,
        cap: bY,
        busy: HY = !1,
        whyNot: vY = null,
        apart: qY
      } = YY;
      const {
        t: BY
      } = (0, CH.B)(), [VY, yY] = (0, lY.useState)(!1), pY = null !== vY, ZY = (0, lY.useRef)(null);
      if ((0, lY.useEffect)((() => {
          pY && yY(!1)
        }), [pY]), (0, lY.useLayoutEffect)((() => {
          var YY;
          const QY = null === (YY = ZY.current) || void 0 === YY ? void 0 : YY.firstElementChild;
          pY ? null === QY || void 0 === QY || QY.setAttribute("aria-disabled", "true") : HY || null === QY || void 0 === QY || QY.removeAttribute("aria-disabled")
        })), !VY || pY) return (0, Vv.jsx)("span", {
        ref: ZY,
        className: "Baf2RxApartWrap",
        children: (0, Vv.jsx)(vq.g, {
          disabled: HY,
          className: yH()({
            Baf2RxNotYet: pY
          }),
          onClick: () => {
            vY ? vY() : yY(!0)
          },
          children: BY(`${OZ}rxApart`)
        })
      });
      const fY = "battery" === QY,
        CY = void 0 === bY ? `${OZ}batApartConfirmBodyPlan` : `${OZ}batApartConfirmBody`;
      return (0, Vv.jsx)(tZ, {
        id: `baf2ApartTitle_${QY}`,
        title: fY ? `${OZ}batApartConfirmTitle` : `${OZ}rxApartConfirmTitle`,
        body: fY ? CY : `${OZ}rxApartConfirmBody`,
        bodyParams: void 0 === bY ? void 0 : {
          cap: bY
        },
        yes: `${OZ}rxApart`,
        cancel: () => {
          yY(!1)
        },
        confirm: () => {
          yY(!1), qY()
        }
      })
    }

    function NZ(YY) {
      let {
        mood: QY,
        big: bY
      } = YY;
      const lY = WZ[QY],
        HY = [];
      return lY.rows.forEach(((YY, QY) => {
        for (let bY = 0; bY < YY.length; bY++) "." !== YY[bY] && HY.push((0, Vv.jsx)("rect", {
          x: bY + 1,
          y: QY + 1,
          width: 1,
          height: 1,
          fill: "w" === YY[bY] ? "#8fd3ff" : lY.colour
        }, `${bY},${QY}`))
      })), (0, Vv.jsxs)("svg", {
        className: yH()("Baf2RxFace", {
          Big: bY,
          Alarm: "alarm" === QY
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Vv.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Vv.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), HY]
      })
    }

    function IZ(YY) {
      return lv(YY, "+").replace("+", "")
    }

    function sZ(YY) {
      let {
        kind: QY,
        dims: bY,
        cap: lY,
        disabled: HY,
        compact: vY,
        resize: qY
      } = YY;
      const {
        t: BY
      } = (0, CH.B)(), {
        min: VY,
        max: yY
      } = hb(QY), pY = Math.min(lY, yY), ZY = [`${OZ}rxWide`, `${OZ}rxTall`, `${OZ}rxDeep`], fY = {
        w: String(bY[0]),
        h: String(bY[1]),
        d: String(bY[2]),
        blocks: String(qV(QY, bY))
      };
      return (0, Vv.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Vv.jsx)("div", {
          className: "Baf2RxSteppers",
          children: bY.map(((YY, QY) => {
            const vY = lY => {
                const HY = [bY[0], bY[1], bY[2]];
                HY[QY] = YY + lY, qY(HY)
              },
              fY = YY >= pY;
            return (0, Vv.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Vv.jsx)("button", {
                type: "button",
                "aria-label": BY(`${OZ}rxSmaller`),
                disabled: HY || YY <= VY,
                onClick: () => {
                  vY(-1)
                },
                children: "\u2212"
              }), (0, Vv.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [YY, (0, Vv.jsx)("small", {
                  children: BY(ZY[QY])
                })]
              }), (0, Vv.jsx)("button", {
                type: "button",
                "aria-label": BY(`${OZ}rxBigger`),
                disabled: HY || fY,
                onClick: () => {
                  vY(1)
                },
                children: fY && lY < yY ? "\ud83d\udd12" : "+"
              })]
            }, ZY[QY])
          }))
        }), !vY && (0, Vv.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === QY ? BY(`${OZ}rxSizeLine`, {
            ...fY,
            water: String(vV(bY))
          }) : BY(`${OZ}batSizeLine`, fY)
        })]
      })
    }

    function nZ(YY) {
      let {
        on: QY,
        label: bY,
        disabled: lY,
        locked: HY,
        pending: vY,
        toggle: qY
      } = YY;
      return (0, Vv.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": QY,
        disabled: lY,
        "aria-disabled": HY || void 0,
        className: yH()("Baf2RxSwitch", {
          On: QY,
          Locked: HY,
          Pending: vY
        }),
        onClick: qY,
        children: [(0, Vv.jsx)("span", {
          className: "Baf2RxKnob"
        }), bY]
      })
    }
    const MZ = "buildAFactory2Game:",
      aZ = .95;

    function XZ(YY, QY) {
      return 0 !== (YY.baf2RxFlags & QY)
    }

    function TZ(YY) {
      return "cryo" === YY ? vQ.p : vQ.q
    }

    function RZ(YY) {
      var QY, bY, lY, HY, vY, qY, BY, VY, yY;
      return YY.baf2RxCryo ? {
        aZ: "cryo",
        usePerS: null !== (HY = YY.baf2RxCryoUse) && void 0 !== HY ? HY : 0,
        needPerS: null !== (vY = YY.baf2RxCryoNeed) && void 0 !== vY ? vY : 0,
        inPerS: null !== (qY = YY.baf2RxCryoIn) && void 0 !== qY ? qY : 0,
        stored: null !== (BY = YY.baf2RxCryoStored) && void 0 !== BY ? BY : 0,
        makersShort: null !== (VY = YY.baf2RxMixersShort) && void 0 !== VY ? VY : 0,
        waterBeside: null !== (yY = YY.baf2RxWaterUse) && void 0 !== yY ? yY : 0,
        pct: YY.baf2RxWater
      } : {
        aZ: "water",
        usePerS: null !== (QY = YY.baf2RxWaterUse) && void 0 !== QY ? QY : 0,
        needPerS: null !== (bY = YY.baf2RxWaterNeed) && void 0 !== bY ? bY : 0,
        inPerS: YY.baf2RxWaterIn,
        stored: YY.baf2RxWaterStored,
        makersShort: null !== (lY = YY.baf2RxCondensersShort) && void 0 !== lY ? lY : 0,
        waterBeside: 0,
        pct: YY.baf2RxWater
      }
    }

    function SZ(YY) {
      const QY = "running" === YY.baf2RxState || "idle" === YY.baf2RxState;
      return YY.baf2RxFormed && YY.baf2RxTarget !== YY.baf2RxThrottle && QY ? JZ(YY, YY.baf2RxTarget) : null
    }

    function JZ(YY, QY) {
      const [bY, lY, HY, , , , vY, , qY] = YY.baf2RxStats, BY = XZ(YY, iY), VY = RZ(YY), yY = VY.pct / 100, {
        gen: pY,
        out: ZY,
        load: fY
      } = function(YY, QY, bY, lY) {
        const HY = bY ? mB : 1,
          vY = Math.min(YY.fuelHeat * HY * Math.max(0, Math.min(1, QY)), YY.size * HY);
        return {
          gen: vY,
          out: vY,
          load: IB(vY, YY.cooling, lY)
        }
      }({
        fuelHeat: bY,
        cooling: lY,
        size: HY
      }, QY / 100, BY, yY), CY = nB(vY || wB(...YY.baf2RxDims)), oY = YY.baf2RxHeat, FY = Math.abs(fY - oY), xY = function(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : vQ.q;
        const vY = bY ? mB : 1,
          qY = Math.min(YY.fuelHeat * vY * QY / 100, YY.size * vY),
          BY = qY,
          VY = YY.fuelHeat * vY,
          yY = YY.cooling * NB(lY.pct / 100),
          pY = VY > 0 && yY < YY.size * vY ? Math.floor(100 * yY / VY) : 100,
          ZY = qY * HY - lY.inPerS;
        return {
          out: BY,
          hotAbove: pY >= 100 ? null : Math.max(0, pY),
          waterSecs: lY.pct >= 100 && ZY > 1e-6 ? Math.max(0, lY.stored) / ZY : null
        }
      }({
        fuelHeat: bY,
        cooling: lY,
        size: HY
      }, QY, BY, {
        pct: VY.pct,
        inPerS: VY.inPerS,
        stored: VY.stored
      }, TZ(VY.aZ));
      return {
        pct: QY,
        out: ZY,
        coolPerS: pY * TZ(VY.aZ),
        pelletsPerMin: qY > 0 ? ZY / qY * 60 : 0,
        settle: fY,
        settleS: FY > 2 ? CY * Math.log(FY / 2) : 0,
        overheatS: fY > 100 && oY < 100 ? CY * Math.log((fY - oY) / (fY - 100)) : null,
        hotAbove: xY.hotAbove,
        coolantSecs: xY.waterSecs
      }
    }

    function kZ(YY) {
      return YY.baf2RxThrottle <= 0 && "running" !== YY.baf2RxState ? 0 : JZ(YY, YY.baf2RxTarget).pelletsPerMin / 60
    }

    function Yf(YY, QY) {
      if (YY <= 0 || QY <= 0) return 0;
      const bY = YY / QY;
      return bY < .25 ? 1 : bY < .5 ? 2 : bY < .8 ? 3 : 4
    }

    function Qf(YY, QY) {
      const bY = {};
      for (const [lY, HY] of Object.entries(QY.params)) bY[lY] = "time" === lY ? qv(YY, HY) : "amount" === lY ? BV(HY) : String(Math.round(HY));
      return YY(QY.key, bY)
    }

    function bf(YY, QY) {
      return {
        key: `${MZ}${YY}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: QY
      }
    }

    function lf(YY) {
      var QY;
      const bY = XZ(YY, iY),
        lY = "running" === YY.baf2RxState,
        HY = TB(YY),
        vY = YY.baf2RxHeat;
      var qY;
      if (lY && vY > AB) return {
        key: null !== (qY = HY.fix) && void 0 !== qY ? qY : `${MZ}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const BY = lY ? JZ(YY, YY.baf2RxTarget).coolantSecs : null,
        VY = "cryo" === RZ(YY).aZ;
      if (null !== BY && BY >= 1 && BY <= 30) return bf(VY ? "rxWarnCryo" : "rxWarnWater", "bad");
      const yY = cB(wB(...YY.baf2RxDims)).waste,
        pY = lY ? QV(YY, yY, kZ(YY)).fullInS : null;
      if (null !== pY && pY <= 120 && YY.baf2RxWaste >= .5 * yY) return bf("rxWarnWaste", "warn");
      if (null !== BY && BY >= 1) return bf(VY ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: BY
      });
      const ZY = "noWater" === YY.baf2RxState && vY > AB;
      if (YY.baf2RxDamage >= 1 && !ZY) return bf("rxDamagedHeals", "warn", {
        pct: YY.baf2RxDamage
      });
      if (YY.baf2RxCryoCut) return bf("rxFix_cryoCut", "warn");
      const fY = RZ(YY);
      if ("noWater" === YY.baf2RxState && "cryo" === fY.aZ) return bf("noWater" === YY.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const CY = HY.fix === `${MZ}rxFix_scramCool` || "idle" === YY.baf2RxState && YY.baf2RxTarget <= 0;
      if (CY && YY.baf2RxFuel <= 0) return bf("rxFix_noFuel", "warn");
      if (CY && YY.baf2RxWaterIn <= 0 && (null !== (QY = YY.baf2RxCryoIn) && void 0 !== QY ? QY : 0) <= 0) return bf("rxFix_noWater", "warn");
      const oY = HY.fix === `${MZ}rxFix_scramCool` ? SB(YY) : null;
      if (null !== oY) return {
        key: oY.key,
        params: {
          amount: oY.amount
        },
        tone: "info"
      };
      if ("running" !== YY.baf2RxState && "idle" !== YY.baf2RxState && null !== HY.fix) return {
        key: HY.fix,
        params: {},
        tone: "scram" === YY.baf2RxState ? "info" : ZY ? "bad" : "warn"
      };
      var FY;
      if ("idle" === YY.baf2RxState && YY.baf2RxTarget <= 0) return {
        key: null !== (FY = HY.fix) && void 0 !== FY ? FY : `${MZ}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const xY = YY.baf2RxCryoStarved;
      if ("cryo" === fY.aZ && xY && fY.needPerS > 0 && fY.usePerS < aZ * fY.needPerS) return bf("noWater" === xY ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const KY = "cryo" === fY.aZ,
        eY = fY.needPerS > 0 && fY.usePerS < aZ * fY.needPerS;
      if (KY ? eY || fY.makersShort > 0 && fY.pct < 100 : fY.pct < 100) {
        const QY = KY && eY ? Math.floor(100 * fY.usePerS / fY.needPerS) : Math.min(100, fY.pct);
        if (fY.makersShort > 0) {
          return bf(`${KY?"rxCryoShortLine":"rxWaterShortLine"}${1===fY.makersShort?"One":""}${!KY&&YY.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: QY,
            count: fY.makersShort
          })
        }
        return bf(KY ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: QY
        })
      }
      const DY = function(YY) {
        const [QY, bY, lY] = YY.baf2RxStats, HY = RZ(YY), vY = sB({
          fuelHeat: QY,
          cooling: bY,
          size: lY
        }, "cryo" === HY.aZ ? vQ.f : 1, !0);
        return Math.max(0, vY * TZ(HY.aZ) - HY.inPerS)
      }(YY);
      if (bY && DY > 0) return bf("cryo" === fY.aZ ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(DY)
      });
      if (vY >= EB) return bf("rxHotLine", "warn");
      const GY = JZ(YY, YY.baf2RxTarget);
      var AY;
      if (null !== GY.overheatS) return bf("rxWillOverheat", "bad", {
        pct: YY.baf2RxTarget,
        time: GY.overheatS,
        safe: null !== (AY = GY.hotAbove) && void 0 !== AY ? AY : 100
      });
      if (Math.abs(GY.settle - vY) >= 3) return bf("rxSettling", "info", {
        pct: YY.baf2RxTarget,
        heat: Math.round(GY.settle),
        time: GY.settleS
      });
      const LY = SB(YY);
      if (null !== LY) return {
        key: LY.key,
        params: {
          amount: LY.amount
        },
        tone: "info"
      };
      const mY = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== QY && ("running" !== QY || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === YY.rods ? `${MB}rxLimitNoRods` : `${MB}rxLimit_${tB(YY)}`
      }({
        rods: YY.baf2RxStats[3],
        ...RB(YY)
      }, YY.baf2RxState, YY.baf2RxOut >= aZ * YY.baf2RxMaxNow, !1);
      if (mY === `${MZ}rxLimit_size`) {
        const [QY, , bY, lY] = YY.baf2RxStats, HY = lY > 0 && QY > 0 ? Math.ceil(bY / (QY / lY) - 1e-9) : lY, vY = YY.baf2RxDims.every((YY => YY >= hb("reactor").max));
        if (HY < lY) return bf(vY ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: HY,
          have: lY
        });
        if (vY) return bf("rxLimit_sizeMax", "info")
      }
      return null !== mY ? {
        key: mY,
        params: {},
        tone: "info"
      } : bf("rxSteady", "ok", {
        pct: YY.baf2RxTarget
      })
    }

    function Hf(YY) {
      var QY;
      if (YY.melted) return bf("rxMeltedBody", "bad");
      if (-1 === YY.bad) return bf("rxFix_noRoom", "warn");
      if (YY.bad > 0) return bf(1 === YY.bad ? "rxBadOne" : "rxBad", "warn", {
        count: YY.bad
      });
      if (YY.left > 0) {
        const QY = 1 === YY.left ? "One" : "";
        return bf(YY.canFill ? `rxPlanLeft${QY}` : `rxPlanLeftNoFill${QY}`, "info", {
          count: YY.left
        })
      }
      if (0 === YY.rods) return bf("rxLimitNoRods", "warn");
      const bY = null !== (QY = YY.idle) && void 0 !== QY ? QY : 0;
      return bY > 0 ? bf(1 === bY ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: bY
      }) : bf("rxPlanReady", "ok")
    }

    function vf(YY) {
      return Math.floor(Math.max(0, YY[1] - 1) / 2)
    }

    function qf(YY) {
      if (YY >= zB && YY < iB) {
        const QY = YY - zB;
        return {
          key: 0 === QY ? `${MZ}rxWhy_rodAlone` : 1 === QY ? `${MZ}rxWhy_rodOne` : `${MZ}rxWhy_rod`,
          params: {
            count: String(QY),
            heat: String(CB * (1 + oB * QY))
          }
        }
      }
      return YY === iB ? {
        key: `${MZ}rxWhy_channel`,
        params: {
          amount: String(xB)
        }
      } : YY === uB ? {
        key: `${MZ}rxWhy_deadChannel`,
        params: {}
      } : YY === OB ? {
        key: `${MZ}rxWhy_graphite`,
        params: {}
      } : {
        key: `${MZ}rxWhy_core`,
        params: {}
      }
    }
    const Bf = "buildAFactory2Game:";

    function Vf(YY, QY) {
      return 0 !== (YY.baf2RxFlags & QY)
    }

    function yf(YY) {
      let {
        status: QY,
        pending: bY,
        store: lY,
        explain: HY
      } = YY;
      const {
        t: vY
      } = (0, CH.B)(), qY = Vf(QY, zY), BY = QY.baf2RxTarget, VY = QY.baf2RxThrottle, yY = function(YY) {
        return {
          press: () => {
            YY.throttlePress()
          },
          drag: QY => {
            YY.throttleDrag(QY)
          },
          release: () => {
            YY.throttleRelease()
          }
        }
      }(lY), pY = null === (ZY = JZ(QY, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, ZY - 10),
        red: ZY
      };
      var ZY;
      return (0, Vv.jsxs)("div", {
        className: yH()("Baf2RxThrottle", {
          Off: qY
        }),
        onClick: () => {
          qY && HY(`${Bf}rxWhy_startFirst`)
        },
        children: [(0, Vv.jsx)("span", {
          className: "HideNarrow",
          children: vY(`${Bf}rxThrottle`)
        }), (0, Vv.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Vv.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: BY,
            disabled: qY,
            style: qY ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": vY(`${Bf}rxThrottle`),
            onPointerDown: () => {
              yY.press();
              const YY = () => {
                window.removeEventListener("pointerup", YY), window.removeEventListener("pointercancel", YY), yY.release()
              };
              window.addEventListener("pointerup", YY), window.addEventListener("pointercancel", YY)
            },
            onKeyUp: yY.release,
            onChange: YY => {
              yY.drag(Number(YY.target.value))
            }
          }), (0, Vv.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${pY.amber}%, #ffb020 ${pY.amber}% ${pY.red}%, #ff3b30 ${pY.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Vv.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${VY}% + ${8*(1-VY/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Vv.jsxs)("b", {
          children: [`${BY}%`, (0, Vv.jsx)("i", {
            className: yH()("Baf2RxPendingDot", {
              On: bY
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function pf(YY) {
      let {
        status: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)(), lY = JZ(QY, QY.baf2RxTarget), HY = RZ(QY).aZ, vY = bY("cryo" === HY ? `${Bf}rxRateCryo` : `${Bf}rxRateWater`, {
        rate: IZ(lY.coolPerS)
      }), qY = bY(`${Bf}rxChain`, {
        pct: String(QY.baf2RxTarget),
        out: BV(lY.out),
        heat: String(Math.round(lY.settle)),
        coolant: vY
      }), BY = null !== lY.coolantSecs ? lY.coolantSecs >= 1 ? bY("cryo" === HY ? `${Bf}rxThrottleCryoOut` : `${Bf}rxThrottleWaterOut`, {
        time: qv(bY, lY.coolantSecs)
      }) : bY("cryo" === HY ? `${Bf}rxThrottleCryoDry` : `${Bf}rxThrottleWaterDry`) : null;
      return (0, Vv.jsxs)("p", {
        className: "Baf2RxChain",
        children: [qY, null !== BY ? (0, Vv.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", BY]
        }) : (0, Vv.jsxs)("span", {
          children: [" \xb7 ", bY(`${Bf}rxChainPellets`, {
            amount: VV(lY.pelletsPerMin)
          })]
        })]
      })
    }

    function Zf(YY) {
      let {
        view: QY,
        store: bY,
        explain: HY,
        explainOnce: vY
      } = YY;
      const {
        t: qY
      } = (0, CH.B)(), {
        status: BY
      } = QY, [VY, yY] = (0, lY.useState)(!1), pY = Vf(BY, zY), fY = Vf(BY, iY), CY = !Vf(BY, WY), oY = BY.baf2RxHeat > 100;
      return (0, Vv.jsxs)(Vv.Fragment, {
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Vv.jsx)(yf, {
            status: BY,
            pending: QY.throttlePending,
            store: bY,
            explain: HY
          }), (0, Vv.jsx)(nZ, {
            on: fY,
            label: fY ? qY(`${Bf}rxOdLeft`, {
              time: qv(qY, BY.baf2RxOdLeft)
            }) : qY(`${Bf}rxOverdrive`),
            locked: CY,
            pending: 0 !== (QY.pendingFlags & iY),
            toggle: () => {
              CY ? HY(`${Bf}rxOverdriveTier`, {
                amount: String(ZY(13))
              }) : fY ? bY.setFlag(iY, !1) : QY.odConfirmed ? bY.setFlag(iY, !0) : yY(!0)
            }
          }), pY || QY.startGuard ? (0, Vv.jsx)(vq.s, {
            disabled: QY.busy.has("start") || QY.startGuard,
            onClick: () => {
              bY.tap("start", (() => {
                bY.setFlag(zY, !1)
              }))
            },
            children: qY(QY.startGuard ? `${Bf}rxStarting` : `${Bf}rxStart`)
          }) : (0, Vv.jsx)("span", {
            className: yH()("Baf2RxScram", {
              Pulse: oY
            }),
            children: (0, Vv.jsx)(vq.R, {
              onClick: () => {
                bY.shutDown()
              },
              children: qY(`${Bf}rxScram`)
            })
          })]
        }), (0, Vv.jsx)(pf, {
          status: BY
        }), VY && (0, Vv.jsx)(tZ, {
          id: "baf2RxOdTitle",
          title: `${Bf}rxOdConfirmTitle`,
          body: `${Bf}rxOdConfirmBody`,
          yes: `${Bf}rxOdConfirm`,
          cancel: () => {
            yY(!1)
          },
          confirm: () => {
            yY(!1), bY.tap("odConfirm", (() => {
              bY.confirmOverdrive(), bY.setFlag(iY, !0)
            })), vY(`${Bf}rxWhy_overdrive`)
          }
        })]
      })
    }

    function ff(YY) {
      let {
        view: QY,
        store: bY,
        keepSize: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), {
        status: vY
      } = QY;
      return (0, Vv.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Vv.jsx)(sZ, {
          kind: "reactor",
          dims: QY.dims,
          cap: vY.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: YY => {
            bY.resize(YY)
          }
        }), lY ? (0, Vv.jsx)(vq.g, {
          onClick: lY,
          children: HY(`${Bf}rxKeepSize`)
        }) : (0, Vv.jsxs)(Vv.Fragment, {
          children: [(0, Vv.jsx)(nZ, {
            on: QY.guide,
            label: HY(`${Bf}rxGuide`),
            toggle: () => {
              bY.toggleGuide()
            }
          }), Vf(vY, EY) && (0, Vv.jsx)(nZ, {
            on: QY.starter,
            label: HY(`${Bf}rxStarter`),
            toggle: () => {
              bY.toggleStarter()
            }
          }), (0, Vv.jsx)(iZ, {
            status: vY,
            store: bY,
            busy: QY.busy.has("fill")
          })]
        })]
      })
    }

    function Cf(YY) {
      let {
        need: QY,
        kind: bY = "reactor",
        explain: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), vY = QY.length <= 3, qY = QY.reduce(((YY, QY) => {
        let [, bY] = QY;
        return YY + bY
      }), 0);
      return (0, Vv.jsxs)("div", {
        className: yH()("Baf2RxParts", {
          Compact: !vY
        }),
        onClick: () => {
          lY("battery" === bY ? `${Bf}batWhy_store` : `${Bf}rxShellHint`)
        },
        children: [qY > 0 && (0, Vv.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === qY ? HY(`${Bf}rxBlocksOne`) : HY(`${Bf}rxBlocks`, {
            blocks: String(qY)
          })
        }), 0 === QY.length ? (0, Vv.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: HY("battery" === bY ? `${Bf}batPartsDone` : `${Bf}rxShellDone`)
        }) : kB(QY).map((YY => {
          let [QY, bY, lY] = YY;
          const qY = function(YY) {
            const QY = HV[YY];
            if (void 0 === QY) return null;
            const [bY, lY, HY] = bV[QY].colour.map((YY => Math.round(255 * YY)));
            return `rgb(${bY}, ${lY}, ${HY})`
          }(QY);
          return (0, Vv.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, IH.h)(HY, QY),
            children: [(0, Vv.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === qY ? {
                visibility: "hidden"
              } : {
                background: qY
              },
              title: HY(`${Bf}rxShopGhost`)
            }), (0, Vv.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Vv.jsx)(FH.d, {
                itemName: QY,
                amount: 0
              })
            }), (0, Vv.jsx)("span", {
              className: "Baf2RxChipName",
              children: vY ? `${bY} ${BY=(0,IH.h)(HY,QY),BY.replace(/^(Reactor|Battery) (?=\S)/,"")}` : bY
            }), lY >= bY ? (0, Vv.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Vv.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: vY ? HY(`${Bf}rxShopShort`, {
                count: String(bY - lY)
              }) : "\u2212" + (bY - lY)
            })]
          }, QY);
          var BY
        }))]
      })
    }
    const of = "buildAFactory2Game:";

    function Ff(YY) {
      var QY, bY, HY, vY, qY, BY, VY;
      let {
        store: yY,
        close: pY
      } = YY;
      const {
        t: ZY
      } = (0, CH.B)(), fY = Kq(), CY = EZ(yY), {
        explained: oY,
        explain: FY
      } = cZ("baf2RxExplained"), xY = (0, lY.useCallback)(((YY, QY) => {
        FY(ZY(YY, QY))
      }), [FY, ZY]), KY = null === CY || void 0 === CY ? void 0 : CY.status, eY = !0 === (null === KY || void 0 === KY ? void 0 : KY.baf2BatReadOnly), DY = YY => {
        KY && fY.send(dY, gY(KY.baf2BatAt, YY))
      }, [GY, AY, LY] = null !== (QY = null === CY || void 0 === CY ? void 0 : CY.dims) && void 0 !== QY ? QY : [0, 0, 0], mY = BV(null !== (bY = null === CY || void 0 === CY ? void 0 : CY.capacity) && void 0 !== bY ? bY : 0), PY = !0 === (null === KY || void 0 === KY ? void 0 : KY.baf2BatFormed), rY = null !== (HY = null === KY || void 0 === KY ? void 0 : KY.baf2BatStored) && void 0 !== HY ? HY : 0, jY = Math.max(1, null !== (vY = null === KY || void 0 === KY ? void 0 : KY.baf2BatIslandCap) && void 0 !== vY ? vY : 1), cY = Math.min(100, 100 * rY / jY), hY = null === KY || void 0 === KY ? void 0 : KY.baf2BatNetPerS, wY = function(YY, QY, bY) {
        return bY > 0 && QY >= bY ? "full" : void 0 !== YY && YY >= .05 ? "charging" : void 0 !== YY && YY <= -.05 && QY > 0 ? "draining" : "steady"
      }(hY, rY, null !== (qY = null === KY || void 0 === KY ? void 0 : KY.baf2BatIslandCap) && void 0 !== qY ? qY : 0), zY = null !== (BY = null === KY || void 0 === KY ? void 0 : KY.baf2BatMadePerS) && void 0 !== BY ? BY : 0, iY = null !== (VY = null === KY || void 0 === KY ? void 0 : KY.baf2BatUsedPerS) && void 0 !== VY ? VY : 0;
      let uY, OY = {},
        WY = "info";
      if (KY)
        if (PY) "charging" === wY ? (uY = `${of}batLine_charging`, OY = {
          time: qv(ZY, (jY - rY) / Math.max(.05, null !== hY && void 0 !== hY ? hY : 0))
        }, WY = "ok") : "draining" === wY ? (uY = `${of}batLine_draining`, OY = {
          time: qv(ZY, rY / Math.max(.05, -(null !== hY && void 0 !== hY ? hY : 0)))
        }, WY = "warn") : uY = "full" === wY ? `${of}batLine_full` : rY <= 0 && iY > 0 ? `${of}batLine_empty` : `${of}batLine_steady`;
        else {
          var tY;
          const YY = Hf({
            left: KY.baf2BatNeed.reduce(((YY, QY) => {
              let [, bY] = QY;
              return YY + bY
            }), 0),
            bad: KY.baf2BatBad,
            rods: 1,
            canFill: !0 === KY.baf2BatCanFill,
            melted: !1
          });
          uY = YY.key, OY = {
            count: String(null !== (tY = YY.params.count) && void 0 !== tY ? tY : 0)
          }, WY = YY.tone
        }
      else uY = `${of}batLine_steady`;
      const EY = Math.max(zY, iY, 1);
      return (0, Vv.jsx)(Hq.c, {
        close: pY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Vv.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Vv.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Vv.jsx)(FH.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Vv.jsxs)("div", {
                children: [(0, Vv.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: ZY(`${of}batTitle`)
                }), KY && (0, Vv.jsxs)("p", {
                  className: yH()("Baf2RxSubtitle", {
                    good: PY && "charging" === wY,
                    warn: PY && "draining" === wY
                  }),
                  children: [GY, "\xd7", AY, "\xd7", LY, " \xb7 ", ZY(PY ? `${of}batState_${wY}` : `${of}rxSubPlanShort`)]
                })]
              })]
            }), (0, Vv.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [KY && !eY && (0, Vv.jsx)(UZ, {
                kind: "battery",
                cap: PY ? mY : void 0,
                busy: null === CY || void 0 === CY ? void 0 : CY.busy.has("apart"),
                apart: () => {
                  yY.tap("apart", (() => {
                    DY("apart")
                  }))
                }
              }), (0, Vv.jsx)(vq.j, {
                onClick: pY
              })]
            })]
          }), CY && KY && (0, Vv.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Vv.jsxs)("div", {
              className: yH()("Baf2RxFlow Baf2BatFlow", {
                Plan: !PY
              }),
              children: [(0, Vv.jsx)(PZ, {
                kind: "Power",
                label: ZY(`${of}batMade`),
                number: PY ? `\u26a1 ${BV(zY)}/s` : "\u2014",
                note: ZY(`${of}batMadeNote`),
                share: PY ? zY / EY : void 0,
                onExplain: () => {
                  xY(`${of}batWhy_made`)
                }
              }), (0, Vv.jsx)(rZ, {
                kind: "Power",
                step: PY ? Yf(zY, EY) : 0,
                planned: !PY
              }), (0, Vv.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  xY(`${of}batWhy_store`)
                },
                children: [(0, Vv.jsx)(jZ, {
                  max: 100,
                  bands: [{
                    upTo: PY ? cY : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Vv.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Vv.jsx)("b", {
                    className: "Baf2BatStored",
                    children: PY ? ZY(`${of}batStoredOf`, {
                      amount: BV(rY),
                      cap: BV(KY.baf2BatIslandCap)
                    }) : ZY(`${of}batWillHold`, {
                      cap: mY
                    })
                  }), (0, Vv.jsx)("span", {
                    children: ZY(`${of}batAdds`, {
                      cap: mY
                    })
                  }), PY && (0, Vv.jsx)("small", {
                    children: ZY(`${of}batBreakNote`, {
                      cap: mY
                    })
                  })]
                })]
              }), (0, Vv.jsx)(rZ, {
                kind: "Power",
                step: PY ? Yf(iY, EY) : 0,
                planned: !PY
              }), (0, Vv.jsx)(PZ, {
                kind: "Power",
                label: ZY(`${of}batUsed`),
                number: PY ? `\u26a1 ${BV(iY)}/s` : "\u2014",
                note: ZY(`${of}batUsedNote`),
                share: PY ? iY / EY : void 0,
                onExplain: () => {
                  xY(`${of}batWhy_used`)
                }
              })]
            }), (0, Vv.jsx)(hZ, {
              text: ZY(uY, OY),
              tone: WY,
              explained: oY
            }), eY ? (0, Vv.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: ZY(`${of}rxNotYours`)
            }) : !PY && (0, Vv.jsxs)(Vv.Fragment, {
              children: [(0, Vv.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Vv.jsx)(sZ, {
                  kind: "battery",
                  dims: CY.dims,
                  cap: KY.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: YY => {
                    yY.resize(YY)
                  }
                }), (0, Vv.jsx)(nZ, {
                  on: CY.guide,
                  label: ZY(`${of}rxGuide`),
                  toggle: () => {
                    yY.toggleGuide()
                  }
                }), KY.baf2BatCanFill && (0, Vv.jsx)(vq.n, {
                  disabled: !YV("battery", KY.baf2BatNeed) || CY.busy.has("fill"),
                  onClick: () => {
                    yY.tap("fill", (() => {
                      DY("fill")
                    }))
                  },
                  children: ZY(`${of}rxFill`)
                })]
              }), (0, Vv.jsx)(Cf, {
                need: KY.baf2BatNeed,
                kind: "battery",
                explain: xY
              })]
            })]
          })]
        })
      })
    }
    const xf = "buildAFactory2Game:",
      Kf = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function ef(YY, QY) {
      return YY === gB ? null : QY ? "#4a4440" : YY < iB ? Kf[YY - zB] : YY === iB ? "#3fd0f0" : YY === uB ? "#2c3e4c" : "#55585e"
    }

    function Df(YY) {
      let {
        inner: QY,
        looks: bY,
        layer: lY,
        setLayer: HY,
        glow: vY,
        melted: qY,
        explain: BY
      } = YY;
      const {
        t: VY
      } = (0, CH.B)(), [yY, pY, ZY] = QY, fY = Math.max(0, Math.min(pY - 1, lY)), CY = [];
      for (let FY = 0; FY < ZY; FY++)
        for (let YY = 0; YY < yY; YY++) {
          var oY;
          const QY = null !== (oY = bY[(fY * ZY + FY) * yY + YY]) && void 0 !== oY ? oY : gB,
            lY = ef(QY, qY),
            HY = QY >= zB && QY < iB;
          CY.push(null === lY ? (0, Vv.jsx)("circle", {
            cx: YY + .5,
            cy: FY + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${YY},${FY}`) : (0, Vv.jsx)("rect", {
            x: YY + .06,
            y: FY + .06,
            width: .88,
            height: .88,
            fill: lY,
            opacity: HY && !qY ? .5 + .5 * vY : 1,
            onClick: YY => {
              YY.stopPropagation();
              const bY = qf(QY);
              BY(bY.key, bY.params)
            }
          }, `${YY},${FY}`))
        }
      return (0, Vv.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Vv.jsx)("svg", {
          className: yH()("Baf2RxMapGrid", {
            Melted: qY
          }),
          viewBox: `0 0 ${Math.max(1,yY)} ${Math.max(1,ZY)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": VY(`${xf}rxWhy_core`),
          onClick: () => {
            BY(`${xf}rxWhy_core`, {})
          },
          children: CY
        }), pY > 1 && (0, Vv.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Vv.jsx)("button", {
            type: "button",
            "aria-label": VY(`${xf}rxLayerDown`),
            disabled: fY <= 0,
            onClick: () => {
              HY(fY - 1)
            },
            children: "\u25bc"
          }), (0, Vv.jsxs)("span", {
            children: [(0, Vv.jsx)("span", {
              className: "HideNarrow",
              children: VY(`${xf}rxLayer`, {
                n: String(fY + 1),
                of: String(pY)
              })
            }), (0, Vv.jsx)("span", {
              className: "ShowNarrow",
              children: VY(`${xf}rxLayerShort`, {
                n: String(fY + 1),
                of: String(pY)
              })
            })]
          }), (0, Vv.jsx)("button", {
            type: "button",
            "aria-label": VY(`${xf}rxLayerUp`),
            disabled: fY >= pY - 1,
            onClick: () => {
              HY(fY + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Gf = "buildAFactory2Game:",
      Af = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: LB,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: XB,
        kind: "red"
      }],
      Lf = [50, LB, 100];

    function mf(YY) {
      let {
        stats: QY,
        t: bY,
        explain: lY
      } = YY;
      const HY = tB(QY),
        vY = Math.max(1, QY.fuelHeat, QY.cooling, QY.size),
        qY = [
          ["fuel", `${Gf}rxBarRods`, QY.fuelHeat],
          ["cooling", `${Gf}rxBarCooling`, QY.cooling],
          ["size", `${Gf}rxBarSize`, QY.size]
        ];
      return (0, Vv.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          lY(`${Gf}rxWhy_bars`)
        },
        children: [(0, Vv.jsx)("span", {
          className: "Baf2RxMostLine",
          children: bY(`${Gf}rxMost`, {
            amount: BV(Math.min(QY.fuelHeat, QY.cooling, QY.size))
          })
        }), (0, Vv.jsx)("span", {
          className: "Baf2RxMostBars",
          children: qY.map((YY => {
            let [QY, lY, qY] = YY;
            return (0, Vv.jsxs)("span", {
              className: yH()("Baf2RxMostBar", QY, {
                Low: QY === HY
              }),
              children: [(0, Vv.jsx)("small", {
                children: bY(lY)
              }), (0, Vv.jsx)("i", {
                children: (0, Vv.jsx)("b", {
                  style: {
                    width: 100 * qY / vY + "%"
                  }
                })
              })]
            }, QY)
          }))
        })]
      })
    }

    function Pf(YY) {
      var QY;
      let {
        view: bY,
        heat: HY,
        settle: vY,
        settleLine: qY,
        settleBad: BY,
        explain: VY
      } = YY;
      const {
        t: yY
      } = (0, CH.B)(), {
        status: pY
      } = bY, ZY = pY.baf2RxAt.join(","), [fY, CY] = (0, lY.useState)((() => vf(bY.inner)));
      (0, lY.useEffect)((() => {
        CY(vf(bY.inner))
      }), [ZY, bY.inner[1]]);
      const oY = null !== (QY = bY.plan) && void 0 !== QY ? QY : RB(pY),
        FY = bY.plan ? bY.plan.powerPerUnit : pY.baf2RxStats[8],
        xY = null === HY ? null : "alarm" === (KY = aB(pY)) ? "red" : "hot" === KY ? "hot" : "warm" === KY ? "warm" : "cold";
      var KY;
      const eY = !pY.baf2RxFormed && function(YY, QY) {
          return 0 !== (YY.baf2RxFlags & QY)
        }(pY, uY),
        DY = pY.baf2RxDamage,
        GY = pY.baf2RxDamageTrend;
      return (0, Vv.jsxs)("div", {
        className: yH()("Baf2RxCore", null !== xY && void 0 !== xY ? xY : "plan"),
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Vv.jsx)(Df, {
            inner: bY.inner,
            looks: bY.looks,
            layer: fY,
            setLayer: CY,
            glow: pY.baf2RxFormed ? pY.baf2RxThrottle / 100 : 1,
            melted: eY,
            explain: VY
          }), (0, Vv.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              VY(`${Gf}rxWhy_heat`)
            },
            children: [null !== HY ? (0, Vv.jsxs)(Vv.Fragment, {
              children: [(0, Vv.jsx)("b", {
                children: yY(`${Gf}rxHeatPct`, {
                  pct: String(HY)
                })
              }), (0, Vv.jsx)("span", {
                className: yH()("Baf2RxBand", xY),
                children: yY(`${Gf}rxBand_${xY}`)
              })]
            }) : (0, Vv.jsx)("b", {
              children: yY(`${Gf}rxHeat`)
            }), null !== qY && (0, Vv.jsx)("span", {
              className: yH()("Baf2RxSettle", {
                Bad: BY
              }),
              children: qY
            }), DY >= 1 && (0, Vv.jsxs)("span", {
              className: yH()("Baf2RxDamage", GY),
              children: [yY(`${Gf}rxDamageLine`, {
                pct: String(DY)
              }), " \xb7 ", yY(`${Gf}rxDamage_${GY}`), (0, Vv.jsx)("i", {
                children: (0, Vv.jsx)("b", {
                  style: {
                    width: `${Math.min(100,DY)}%`
                  }
                })
              })]
            })]
          }), (0, Vv.jsx)(jZ, {
            max: XB,
            bands: Af,
            ticks: Lf,
            now: HY,
            settle: vY,
            settleTone: BY ? "bad" : null,
            onExplain: () => {
              VY(`${Gf}rxWhy_heat`)
            }
          })]
        }), (0, Vv.jsx)(mf, {
          stats: oY,
          t: yY,
          explain: VY
        }), FY > 0 && (0, Vv.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            VY(`${Gf}rxWhy_perPellet`)
          },
          children: yY(`${Gf}rxPerPellet`, {
            amount: BV(FY)
          })
        })]
      })
    }

    function rf(YY, QY) {
      var bY;
      if (!YY.baf2RxStore) return {
        note: QY(`${Gf}rxUpTo`, {
          amount: BV(YY.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [lY, HY] = YY.baf2RxStore, vY = HY > 0 ? lY / HY : 0, qY = String(Math.floor(100 * vY)), BY = null !== (bY = YY.baf2RxStoreNetPerS) && void 0 !== bY ? bY : 0, VY = function(YY) {
        var QY, bY;
        const [lY, HY] = null !== (QY = YY.baf2RxStore) && void 0 !== QY ? QY : [0, 0], vY = null !== (bY = YY.baf2RxStoreNetPerS) && void 0 !== bY ? bY : 0;
        return HY > 0 && lY >= HY - 1 ? "running" === YY.baf2RxState ? `${MZ}rxStoreFull` : `${MZ}rxStoreFullOnly` : vY > .05 ? `${MZ}rxStoreLine` : vY < -.05 ? "running" === YY.baf2RxState ? `${MZ}rxStoreUsesMore` : `${MZ}rxStoreDraining` : `${MZ}rxStorePct`
      }(YY);
      return {
        note: QY(VY, VY === `${Gf}rxStoreLine` ? {
          pct: qY,
          time: qv(QY, (HY - lY) / BY)
        } : {
          pct: qY
        }),
        share: vY
      }
    }

    function jf(YY) {
      let {
        view: QY,
        explain: bY,
        preview: lY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), {
        status: vY
      } = QY, qY = cB(wB(...QY.dims)), BY = kZ(vY), VY = Math.min(Math.round(vY.baf2RxFuel), qY.fuel), yY = "running" === vY.baf2RxState, pY = yY ? Yf(vY.baf2RxOut, vY.baf2RxMaxNow) : 0, ZY = function(YY, QY, bY) {
        const lY = RZ(YY),
          HY = "cryo" === lY.aZ,
          vY = bY ? bY.coolantSecs : lY.pct >= 100 && YY.baf2RxOut >= 1 ? JZ(YY, YY.baf2RxThrottle).coolantSecs : null;
        let qY, BY = !1;
        if (lY.pct < 100) {
          const bY = 1 === lY.makersShort,
            vY = !HY && YY.baf2RxCryoOpen ? "OrCryo" : "";
          qY = lY.makersShort > 0 ? QY(HY ? `${Gf}rxCryoAddMixer${bY?"":"s"}` : `${Gf}rxWaterAddCondenser${bY?"":"s"}${vY}`, {
            count: String(lY.makersShort)
          }) : QY(`${Gf}rxWaterNeeds`, {
            rate: IZ(lY.needPerS)
          })
        } else if (null !== vY) qY = QY(`${Gf}rxWaterRunsOut`, {
          time: qv(QY, vY)
        });
        else if (lY.waterBeside > 0) qY = QY(`${Gf}rxCryoPlusWater`, {
          rate: IZ(lY.waterBeside)
        });
        else {
          const YY = function(YY) {
            return YY.inPerS <= 0 ? "rxWaterNoSupply" : YY.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(lY);
          BY = "rxWaterNoSupply" === YY, qY = QY(`${Gf}${YY}`, {
            amount: BV(lY.stored)
          })
        }
        return {
          kind: HY ? "Cryo" : "Water",
          label: QY(HY ? `${Gf}rxCryo` : `${Gf}rxWater`),
          number: `${IZ(lY.usePerS)}/s`,
          preview: bY ? `${IZ(bY.coolPerS)}/s` : null,
          note: qY,
          tone: "noWater" === YY.baf2RxState ? "danger" : BY ? "warn" : (VY = lY.pct, yY = vY, VY < 100 ? "danger" : null === yY ? null : yY < 300 ? "danger" : "warn"),
          share: lY.pct / 100,
          why: HY ? `${Gf}rxWhy_cryo` : `${Gf}rxWhy_water`,
          short: lY.pct < 100
        };
        var VY, yY
      }(vY, HY, lY), fY = QV(vY, qY.waste, BY), CY = rf(vY, HY), oY = JZ(vY, vY.baf2RxTarget), FY = yY && Math.abs(oY.settle - vY.baf2RxHeat) >= 3, xY = lY ? lY.pelletsPerMin / 60 : null;
      return (0, Vv.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Vv.jsx)(PZ, {
            kind: "Fuel",
            label: HY(`${Gf}rxFuel`),
            number: String(VY),
            preview: null !== xY && xY > 0 && vY.baf2RxFuel > 0 ? qv(HY, vY.baf2RxFuel / xY) : null,
            note: vY.baf2RxFuel <= 0 ? HY(`${Gf}rxFuelEmpty`) : BY > 0 ? HY(`${Gf}rxFuelLeft`, {
              time: qv(HY, vY.baf2RxFuel / BY)
            }) : HY(1 === VY ? `${Gf}rxFuelPellet` : `${Gf}rxFuelPellets`),
            tone: "noFuel" === vY.baf2RxState ? "danger" : vY.baf2RxFuel < 2 ? "warn" : null,
            share: vY.baf2RxFuel / qY.fuel,
            onExplain: () => {
              bY(`${Gf}rxWhy_fuel`)
            }
          }), (0, Vv.jsx)(PZ, {
            kind: ZY.kind,
            label: ZY.label,
            number: ZY.number,
            preview: ZY.preview,
            note: ZY.note,
            tone: ZY.tone,
            share: ZY.share,
            onExplain: () => {
              bY(ZY.why)
            }
          })]
        }), (0, Vv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Vv.jsx)(rZ, {
            kind: "Fuel",
            step: pY,
            short: "noFuel" === vY.baf2RxState
          }), (0, Vv.jsx)(rZ, {
            kind: ZY.kind,
            step: pY,
            short: ZY.short || "noWater" === vY.baf2RxState
          })]
        }), (0, Vv.jsx)(Pf, {
          view: QY,
          heat: vY.baf2RxHeat,
          settle: Math.min(XB, oY.settle),
          settleLine: FY ? HY(`${Gf}rxHeatSettles`, {
            pct: String(Math.round(oY.settle)),
            time: qv(HY, oY.settleS)
          }) : null,
          settleBad: oY.settle > 100,
          explain: bY
        }), (0, Vv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Vv.jsx)(rZ, {
            kind: "Power",
            step: pY
          }), (0, Vv.jsx)(rZ, {
            kind: "Waste",
            step: yY && vY.baf2RxFuel - vY.baf2RxPu > 0 ? pY : 0,
            short: fY.full
          })]
        }), (0, Vv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Vv.jsx)(PZ, {
            kind: "Power",
            label: HY(`${Gf}rxPowerOut`),
            number: `\u26a1 ${BV(vY.baf2RxOut)}/s`,
            preview: lY ? BV(lY.out) : null,
            note: CY.note,
            share: CY.share,
            onExplain: () => {
              bY(`${Gf}rxWhy_power`)
            }
          }), (0, Vv.jsx)(PZ, {
            kind: "Waste",
            label: HY(`${Gf}rxWaste`),
            number: `${Math.floor(vY.baf2RxWaste)}/${qY.waste}`,
            note: fY.full ? HY(`${Gf}rxWasteFull`) : null !== fY.fullInS ? HY(`${Gf}rxWasteFullIn`, {
              time: qv(HY, fY.fullInS)
            }) : HY(`${Gf}rxWasteSpent`),
            tone: "wasteFull" === vY.baf2RxState ? "danger" : fY.full ? "warn" : null,
            share: vY.baf2RxWaste / qY.waste,
            onExplain: () => {
              bY(`${Gf}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function hf(YY) {
      let {
        view: QY,
        explain: bY
      } = YY;
      const {
        t: lY
      } = (0, CH.B)(), HY = QY.plan;
      if (!HY) return null;
      const vY = HY.fuelHeat <= 0 ? null : HY.cooling > 0 ? Math.min(XB, 100 * HY.fuelHeat / HY.cooling) : XB,
        qY = lY(`${Gf}rxPlanAtFull`);
      return (0, Vv.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Vv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Vv.jsx)(PZ, {
            kind: "Fuel",
            label: lY(`${Gf}rxFuel`),
            number: lY(`${Gf}rxPlanPerMin`, {
              amount: VV(HY.pelletsPerMin)
            }),
            note: lY(`${Gf}rxPlanPellets`),
            onExplain: () => {
              bY(`${Gf}rxWhy_fuel`)
            }
          }), (0, Vv.jsx)(PZ, {
            kind: "Water",
            label: lY(`${Gf}rxWater`),
            number: `${IZ(HY.waterPerS)}/s`,
            note: QY.status.baf2RxCryoOpen && HY.waterPerS > 0 ? lY(`${Gf}rxPlanOrCryo`, {
              rate: IZ(sB(HY, vQ.f) * vQ.p)
            }) : qY,
            onExplain: () => {
              bY(`${Gf}rxWhy_water`)
            }
          })]
        }), (0, Vv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Vv.jsx)(rZ, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Vv.jsx)(rZ, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Vv.jsx)(Pf, {
          view: QY,
          heat: null,
          settle: vY,
          settleLine: null === vY ? null : lY(`${Gf}rxPlanHeat`, {
            pct: String(Math.round(vY))
          }),
          settleBad: null !== vY && vY > 100,
          explain: bY
        }), (0, Vv.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Vv.jsx)(rZ, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Vv.jsx)(rZ, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Vv.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Vv.jsx)(PZ, {
            kind: "Power",
            label: lY(`${Gf}rxPowerOut`),
            number: `\u26a1 ${BV(HY.max)}/s`,
            note: qY,
            onExplain: () => {
              bY(`${Gf}rxWhy_power`)
            }
          }), (0, Vv.jsx)(PZ, {
            kind: "Waste",
            label: lY(`${Gf}rxWaste`),
            number: lY(`${Gf}rxPlanPerMin`, {
              amount: VV(HY.pelletsPerMin)
            }),
            note: lY(`${Gf}rxWasteSpent`),
            onExplain: () => {
              bY(`${Gf}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const wf = "buildAFactory2Game:";

    function df(YY, QY) {
      return 0 !== (YY.baf2RxFlags & QY)
    }

    function gf(YY) {
      var QY, bY;
      let {
        store: HY,
        close: vY
      } = YY;
      const {
        t: qY
      } = (0, CH.B)(), BY = EZ(HY), {
        explained: VY,
        hinting: yY,
        explain: pY,
        explainOnce: ZY
      } = cZ("baf2RxExplained"), fY = (0, lY.useCallback)(((YY, QY) => {
        pY(qY(YY, QY))
      }), [pY, qY]), CY = (0, lY.useCallback)(((YY, QY) => {
        ZY(YY, qY(YY, QY))
      }), [ZY, qY]), [oY, FY] = (0, lY.useState)(!1), [xY, KY] = (0, lY.useState)(!1), eY = null === BY || void 0 === BY ? void 0 : BY.status, DY = null === eY || void 0 === eY ? void 0 : eY.baf2RxAt.join(","), GY = !0 === (null === eY || void 0 === eY ? void 0 : eY.baf2RxFormed);
      (0, lY.useEffect)((() => {
        KY(!1), FY(!1)
      }), [DY, GY]), (0, lY.useEffect)((() => () => {
        HY.closed()
      }), [HY]);
      const AY = void 0 !== eY && df(eY, tY),
        LY = eY ? GY ? aB(eY) : null !== BY && void 0 !== BY && BY.plan ? function(YY, QY) {
          if (YY <= 0) return "off";
          if (QY <= 0) return "alarm";
          const bY = 100 * YY / QY;
          return bY < 50 ? "calm" : bY < EB ? "warm" : bY <= 100 ? "hot" : "alarm"
        }(BY.plan.fuelHeat, BY.plan.cooling) : "off" : "off",
        mY = eY ? TB(eY) : null,
        PY = BY ? GY ? lf(BY.status) : function(YY) {
          var QY, bY;
          const {
            status: lY
          } = YY;
          return Hf({
            left: lY.baf2RxNeed.reduce(((YY, QY) => {
              let [, bY] = QY;
              return YY + bY
            }), 0),
            bad: lY.baf2RxBad,
            rods: null !== (QY = null === (bY = YY.plan) || void 0 === bY ? void 0 : bY.rods) && void 0 !== QY ? QY : 0,
            canFill: df(lY, OY),
            melted: df(lY, uY),
            idle: YY.looks.reduce(((YY, QY) => YY + (QY === uB ? 1 : 0)), 0)
          })
        }(BY) : null,
        rY = yY && null !== PY && ("ok" === PY.tone || "info" === PY.tone),
        jY = eY ? function(YY) {
          const QY = 0 !== (YY.baf2RxFlags & zY),
            bY = YY.baf2RxHeat < PB;
          return 0 !== (YY.baf2RxFlags & uY) || bY && (QY || !YY.baf2RxFormed) ? null : YY.baf2RxFormed && !QY ? {
            key: `${MB}rxApartScram`,
            params: {}
          } : {
            key: `${MB}rxApartCooling`,
            params: {
              pct: String(PB)
            }
          }
        }(eY) : null,
        [cY, hY, wY] = null !== (QY = null === BY || void 0 === BY ? void 0 : BY.dims) && void 0 !== QY ? QY : [0, 0, 0],
        dY = `${cY}\xd7${hY}\xd7${wY}`;
      return (0, Vv.jsx)(Hq.c, {
        close: vY,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Vv.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Vv.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Vv.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Vv.jsx)(NZ, {
                mood: LY
              }), (0, Vv.jsxs)("div", {
                children: [(0, Vv.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: qY(`${wf}rxTitle`)
                }), BY && (0, Vv.jsxs)("p", {
                  className: yH()("Baf2RxSubtitle", GY && (null === mY || void 0 === mY ? void 0 : mY.tone)),
                  children: [GY && !AY ? (0, Vv.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": qY(`${wf}rxChangeSize`),
                    onClick: () => {
                      if (!eY) return;
                      const YY = df(eY, zY);
                      var QY;
                      (QY = {
                        scram: YY,
                        heat: eY.baf2RxHeat
                      }).scram && QY.heat < PB ? FY(!0) : fY(YY ? `${wf}rxResizeCooling` : `${wf}rxResizeHot`, {
                        pct: String(PB)
                      })
                    },
                    children: [dY, " \u270e"]
                  }) : dY, " \xb7 ", qY(GY ? null !== (bY = null === mY || void 0 === mY ? void 0 : mY.label) && void 0 !== bY ? bY : `${wf}rxState_running` : `${wf}rxSubPlanShort`)]
                })]
              })]
            }), (0, Vv.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [BY && !AY && (0, Vv.jsx)(UZ, {
                kind: "reactor",
                busy: BY.busy.has("apart"),
                whyNot: jY ? () => {
                  fY(jY.key, jY.params)
                } : null,
                apart: () => {
                  HY.tap("apart", (() => {
                    HY.send("apart")
                  }))
                }
              }), (0, Vv.jsx)(vq.j, {
                onClick: vY
              })]
            })]
          }), BY && PY && (0, Vv.jsxs)("div", {
            className: "Baf2RxBody",
            children: [GY ? (0, Vv.jsx)(jf, {
              view: BY,
              explain: fY,
              preview: SZ(BY.status)
            }) : (0, Vv.jsx)(hf, {
              view: BY,
              explain: fY
            }), (0, Vv.jsx)(hZ, {
              text: rY ? `${Qf(qY,PY)} ${qY(`${wf}rxTapHint`)}` : Qf(qY, PY),
              tone: PY.tone,
              explained: VY
            }), AY ? (0, Vv.jsxs)(Vv.Fragment, {
              children: [(0, Vv.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: qY(`${wf}rxNotYours`)
              }), (0, Vv.jsx)(uZ, {
                status: BY.status,
                store: HY,
                readOnly: !0
              })]
            }) : GY && !xY ? (0, Vv.jsxs)(Vv.Fragment, {
              children: [(0, Vv.jsx)(Zf, {
                view: BY,
                store: HY,
                explain: fY,
                explainOnce: CY
              }), void 0 !== BY.status.baf2RxLayout && gZ(BY.status) && (0, Vv.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Vv.jsx)(uZ, {
                  status: BY.status,
                  store: HY,
                  readOnly: !1,
                  bare: !0
                }), (0, Vv.jsx)(iZ, {
                  status: BY.status,
                  store: HY,
                  busy: BY.busy.has("fill")
                })]
              })]
            }) : (0, Vv.jsxs)(Vv.Fragment, {
              children: [(0, Vv.jsx)(ff, {
                view: BY,
                store: HY,
                keepSize: GY ? () => {
                  KY(!1)
                } : void 0
              }), JB(BY.dims, BY.status.baf2RxDims) && (0, Vv.jsx)(Cf, {
                need: BY.status.baf2RxNeed,
                explain: fY
              }), (0, Vv.jsx)(uZ, {
                status: BY.status,
                store: HY,
                readOnly: !1
              })]
            }), oY && (0, Vv.jsx)(tZ, {
              id: "baf2ResizeTitle",
              title: `${wf}rxResizeConfirmTitle`,
              body: `${wf}rxResizeConfirmBody`,
              yes: `${wf}rxChangeSize`,
              cancel: () => {
                FY(!1)
              },
              confirm: () => {
                FY(!1), KY(!0)
              }
            })]
          })]
        })
      })
    }
    class zf {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(YY) {
        this.view = YY;
        for (const QY of this.listeners) QY()
      }
      get() {
        return this.view
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function uf(YY) {
      let {
        requests: QY,
        store: bY,
        power: HY,
        water: vY,
        reactor: qY,
        battery: BY,
        collider: VY,
        terminal: yY,
        quests: pY,
        tutorial: ZY,
        close: fY,
        leave: CY,
        askIslands: oY,
        showCore: FY,
        openSocial: xY
      } = YY;
      const {
        userContext: KY
      } = (0, ZB.c)(), eY = pB.featureFlags.useSocialFeatures && KY.isLoggedIn(), [DY, GY] = (0, lY.useState)((() => bY.get()));
      (0, lY.useEffect)((() => bY.subscribe((() => {
        GY(bY.get())
      }))), [bY]);
      const AY = "islands" === (null === DY || void 0 === DY ? void 0 : DY.kind) ? DY.backToCore : void 0;
      return (0, Vv.jsxs)(aq, {
        requests: QY,
        children: ["core" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(np, {
          view: DY.core,
          close: fY,
          askIslands: oY
        }), "dropMap" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(Tp, {
          message: DY.dropMap,
          quests: pY,
          close: fY,
          leave: CY
        }), "islands" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(fZ, {
          message: DY.islands,
          arrivedAtMs: DY.arrivedAtMs,
          close: AY ? () => {
            FY(AY)
          } : fY,
          leave: CY,
          openSocial: eY ? xY : null
        }), "quests" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(Vp, {
          store: pY,
          tutorial: ZY,
          close: fY
        }), "transfer" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(wy, {
          message: DY.transfer,
          arrivedAtMs: DY.arrivedAtMs,
          close: fY,
          leave: CY
        }), "power" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(Cq, {
          store: HY,
          close: fY
        }), "water" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(Mq, {
          store: vY,
          close: fY
        }), "reactor" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(gf, {
          store: qY,
          close: fY
        }), "battery" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(Ff, {
          store: BY,
          close: fY
        }), "collider" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(MV, {
          store: VY,
          close: fY
        }), "terminal" === (null === DY || void 0 === DY ? void 0 : DY.kind) && (0, Vv.jsx)(mZ, {
          store: yY,
          close: fY,
          send: YY => {
            QY.send(qQ, YY)
          }
        })]
      })
    }
    var Of = bY(65734);

    function Wf(YY, QY) {
      return YY.distSq - QY.distSq
    }
    class tf {
      constructor() {
        this.list = [], this.pool = []
      }
      add(YY, QY, bY, lY) {
        let HY = this.pool[this.list.length];
        HY || (HY = {
          x: 0,
          y: 0,
          distSq: 0,
          element: QY,
          liftRem: bY,
          dot: lY
        }, this.pool.push(HY)), HY.x = YY.x, HY.y = YY.y, HY.distSq = YY.distSq, HY.element = QY, HY.liftRem = bY, HY.dot = lY, this.list.push(HY)
      }
    }
    class Ef {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = YY, this.sizes = new WeakMap, this.observer = new ResizeObserver((YY => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const QY of YY) {
            const YY = QY.borderBoxSize[0];
            "dot" !== QY.target.dataset.crowded && 0 !== YY.inlineSize && 0 !== YY.blockSize && this.sizes.set(QY.target, {
              width: YY.inlineSize,
              height: YY.blockSize
            })
          }
        })), this.remPx = 16, this.kp = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.WK = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.WK)
      }
      observe(YY) {
        this.observer.observe(YY)
      }
      unobserve(YY) {
        this.observer.unobserve(YY)
      }
      run(YY) {
        const QY = YY.list;
        QY.sort(Wf);
        const bY = this.pxPerVw,
          lY = this.pxPerVh;
        this.kp.length = 0, this.hud && this.kp.push(...this.hud.boxes(performance.now()));
        for (const vY of QY) {
          var HY;
          const YY = this.sizes.get(vY.element);
          let QY = "no";
          if (YY && YY.width > 0) {
            const HY = vY.x * bY,
              qY = vY.y * lY - vY.liftRem * this.remPx;
            this.fit(HY, qY, YY.width, YY.height) || (QY = vY.dot && this.fit(HY, qY, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (HY = vY.element.dataset.crowded) && void 0 !== HY ? HY : "no") !== QY && ("no" === QY ? delete vY.element.dataset.crowded : vY.element.dataset.crowded = QY), "hidden" !== QY && (0, Of.e)(vY.element, vY.x, vY.y)
        }
        QY.length = 0
      }
      fit(YY, QY, bY, lY) {
        const HY = YY - bY / 2,
          vY = YY + bY / 2,
          qY = QY - lY,
          BY = this.kp;
        for (let VY = 0; VY < BY.length; VY += 4)
          if (HY < BY[VY + 1] - 2 && vY > BY[VY] + 2 && qY < BY[VY + 3] - 2 && QY > BY[VY + 2] + 2) return !1;
        return BY.push(HY, vY, qY, QY), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.WK)
      }
    }
    const Uf = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Nf {
      constructor() {
        this.cards = Uf.map((YY => document.getElementsByClassName(YY))), this.watched = Uf.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(YY) {
        YY - this.refreshedAt > 1e3 && (this.refreshedAt = YY, this.stale = !0);
        for (let bY = 0; bY < this.cards.length; bY++) {
          var QY;
          const YY = null !== (QY = this.cards[bY][0]) && void 0 !== QY ? QY : null;
          YY !== this.watched[bY] && this.watch(bY, YY)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let YY = 0; YY < this.watched.length; YY++) this.watch(YY, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const YY = this.list;
        YY.length = 0;
        for (const QY of this.watched) {
          if (!QY || QY.closest(".NoRoom")) continue;
          const bY = QY.getBoundingClientRect();
          let lY = bY.top,
            HY = bY.bottom;
          if (QY === this.watched[0] && this.hud) {
            const YY = this.hud.getBoundingClientRect();
            lY = Math.max(lY, YY.top), HY = Math.min(HY, YY.bottom)
          }
          bY.width > 0 && HY > lY && YY.push(bY.left, bY.right, lY, HY)
        }
      }
      watch(YY, QY) {
        const bY = this.watched[YY];
        var lY, HY;
        (bY && this.sizes.unobserve(bY), this.watched[YY] = QY, this.stale = !0, QY && this.sizes.observe(QY), 0 === YY) && (null === (lY = this.hud) || void 0 === lY || lY.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (HY = null === QY || void 0 === QY ? void 0 : QY.closest(".Baf2QuestHud")) && void 0 !== HY ? HY : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var If = bY(65736);
    class sf {
      constructor(YY) {
        this.onElement = YY, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(YY) {
        const QY = [];
        for (let bY = 0; bY + 4 < YY.length; bY += 5) {
          const lY = [YY[bY], YY[bY + 1], YY[bY + 2]];
          QY.push({
            key: lY.join(","),
            pos: lY,
            status: nl[YY[bY + 3]],
            kind: KQ[YY[bY + 4]]
          })
        }
        this.markers = QY, this.keys = new Set(QY.map((YY => {
          let {
            key: QY
          } = YY;
          return QY
        }))), this.notify()
      }
      covers(YY) {
        return this.keys.has(YY)
      }
      get() {
        return this.markers
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      bind(YY) {
        let QY = this.refs.get(YY);
        return QY || (QY = QY => {
          const bY = this.elements.get(YY);
          var lY, HY;
          bY && (null === (lY = this.onElement) || void 0 === lY || lY.call(this, bY, !1));
          QY ? (this.elements.set(YY, QY), null === (HY = this.onElement) || void 0 === HY || HY.call(this, QY, !0)) : (this.elements.delete(YY), this.refs.delete(YY))
        }, this.refs.set(YY, QY)), QY
      }
      onAfterRender(YY, QY, bY) {
        for (const lY of this.markers) {
          const HY = this.elements.get(lY.key);
          if (!HY) continue;
          const vY = (0, If.d)(HY, YY, QY, lY.pos, 1.05, 24);
          vY && bY.add(vY, HY, .45, !0)
        }
      }
      notify() {
        for (const YY of this.listeners) YY()
      }
    }
    const nf = {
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
    const Mf = (0, lY.memo)((function(YY) {
        let {
          status: QY,
          kind: bY,
          bindRef: lY
        } = YY;
        const {
          t: HY
        } = (0, CH.B)(), vY = function(YY, QY) {
          var bY;
          if ("noFuel" === YY) {
            var lY, HY;
            const YY = null === (lY = mQ[QY]) || void 0 === lY || null === (HY = lY.fuels) || void 0 === HY ? void 0 : HY.find((YY => aQ.includes(YY)));
            return null !== YY && void 0 !== YY ? YY : nf.noFuel
          }
          return void 0 !== (null === (bY = mQ[QY]) || void 0 === bY ? void 0 : bY.cryoMade) ? "noOutlet" === YY ? "Fluid Pipe" : "noInput" === YY ? "Biomass" : nf[YY] : nf[YY]
        }(QY, bY);
        return (0, Vv.jsxs)("div", {
          className: yH()("Baf2StallMarker", QY),
          ref: lY,
          hidden: !0,
          children: [vY && (0, Vv.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Vv.jsx)(FH.d, {
              itemName: vY,
              amount: 0
            })
          }), (0, Vv.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === QY ? "?" : "!"
          }), (0, Vv.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: HY(`buildAFactory2Game:stallTag_${QY}`)
          })]
        })
      })),
      af = (0, lY.memo)((function(YY) {
        let {
          controller: QY
        } = YY;
        const [bY, HY] = (0, lY.useState)((() => QY.get()));
        return (0, lY.useEffect)((() => (HY(QY.get()), QY.subscribe((() => {
          HY(QY.get())
        })))), [QY]), (0, Vv.jsx)("div", {
          className: "Baf2StallMarkers",
          children: bY.map((YY => (0, Vv.jsx)(Mf, {
            status: YY.status,
            kind: YY.kind,
            bindRef: QY.bind(YY.key)
          }, YY.key)))
        })
      })),
      Xf = vb.g + 150;
    class Tf {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(YY, QY) {
        const bY = QY - YY;
        null === this.offset || bY < this.offset ? this.offset = bY : this.offset = Math.min(bY, this.offset + .02 * (QY - this.sampledAt)), this.sampledAt = QY
      }
      toLocal(YY) {
        var QY;
        return YY + (null !== (QY = this.offset) && void 0 !== QY ? QY : 0) + Xf
      }
    }
    var Rf = bY(65744);
    const Sf = 15 * Math.PI / 180,
      Jf = Math.SQRT2,
      kf = [4, 2];

    function YC(YY, QY) {
      const bY = [1 / 0, 1 / 0, 1 / 0],
        lY = [-1 / 0, -1 / 0, -1 / 0];
      for (const VY of YY)
        for (let YY = 0; YY < 3; YY++) bY[YY] = Math.min(bY[YY], VY[YY]), lY[YY] = Math.max(lY[YY], VY[YY]);
      const HY = (bY[0] + lY[0]) / 2,
        vY = (bY[1] + lY[1]) / 2,
        qY = (bY[2] + lY[2]) / 2;
      let BY = 0;
      for (const VY of YY) BY = Math.max(BY, Math.hypot(VY[0] - HY, VY[1] - vY, VY[2] - qY));
      return {
        x: HY,
        y: vY,
        z: qY,
        r: BY + QY
      }
    }

    function QC(YY, QY, bY) {
      const lY = QY.x - YY.x,
        HY = QY.y - YY.y,
        vY = QY.z - YY.z,
        qY = Math.sqrt(lY * lY + HY * HY + vY * vY);
      if (qY <= QY.r + 8) return 1;
      const BY = QY.r / qY,
        VY = Math.sqrt(1 - BY * BY),
        yY = VY < -YY.cosHalf,
        pY = (lY * YY.dx + HY * YY.dy + vY * YY.dz) / qY;
      if (!yY && pY < YY.cosHalf * VY - YY.sinHalf * BY) return 0;
      const ZY = bY * Jf * YY.frameMs * YY.pxPerBlock / (qY - QY.r);
      for (let fY = 0; fY < kf.length; fY++)
        if (ZY * kf[fY] <= 1) return kf[fY];
      return 1
    }

    function bC(YY, QY) {
      return {
        name: YY,
        at: QY,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const lC = [0, 0, 0];

    function HC(YY, QY, bY) {
      let [, lY, HY, vY, qY, BY] = QY;
      const VY = vb.c * (null !== qY && void 0 !== qY ? qY : 1),
        yY = [];
      for (let CY = 0; CY < lY.length; CY += 3) yY.push([lY[CY] + .5, lY[CY + 1] + .65, lY[CY + 2] + .5]);
      const pY = [];
      for (let CY = 0; CY < yY.length - 1; CY++) {
        const [YY, QY] = [yY[CY], yY[CY + 1]];
        pY.push([(YY[0] + QY[0]) / 2, (YY[1] + QY[1]) / 2, (YY[2] + QY[2]) / 2])
      }
      const ZY = yY.slice(1, -1),
        fY = new Uint8Array(ZY.length);
      for (const CY of null !== BY && void 0 !== BY ? BY : []) fY[CY >> 1] |= 1 & CY ? 2 : 1;
      return {
        island: YY,
        length: ZY.length,
        loop: vY,
        cellsPerMs: VY,
        edges: pY,
        qC: ZY,
        bounds: YC([...pY, ...ZY], .3),
        changed: !0,
        culled: !1,
        hide: fY,
        items: HY.map((YY => {
          let [QY, lY] = YY;
          return bC(QY, (0, vb.q)(QY, lY, bY, VY).at)
        }))
      }
    }

    function vC(YY, QY) {
      const {
        items: bY
      } = YY;
      if (0 === bY.length) return;
      const lY = YY.length / YY.cellsPerMs,
        HY = Math.floor((QY - bY[0].at) / lY) - 1;
      if (HY > 0)
        for (const vY of bY) vY.at += HY * lY
    }

    function qC(YY, QY) {
      const bY = Math.min(Math.floor(QY), YY.length - 1),
        lY = YY.hide[bY];
      return 0 !== lY && 0 !== (lY & (QY - bY < .5 ? 1 : 2))
    }

    function BC(YY, QY) {
      const bY = Math.min(Math.floor(QY), YY.length - 1),
        lY = QY - bY,
        HY = lY < .5,
        vY = HY ? YY.edges[bY] : YY.qC[bY],
        qY = HY ? YY.qC[bY] : YY.edges[bY + 1],
        BY = HY ? 2 * lY : 2 * lY - 1;
      lC[0] = vY[0] + (qY[0] - vY[0]) * BY, lC[1] = vY[1] + (qY[1] - vY[1]) * BY, lC[2] = vY[2] + (qY[2] - vY[2]) * BY
    }
    const VC = Math.PI / 4;
    class yC {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Tf, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.WK = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(YY) {
        const QY = performance.now();
        this.clock.sample(YY.baf2BeltLinesAt, QY), this.queue(YY.baf2BeltLinesAt, YY, 0, null, null, 0), this.applyDue(QY)
      }
      onMoves(YY) {
        const QY = performance.now(),
          bY = YY.baf2BeltMovesAt;
        this.clock.sample(bY, QY);
        for (const [lY, HY, vY, qY] of YY.baf2BeltMoveList) null === HY ? this.queue(bY - vY, null, lY, null, null, null !== qY && void 0 !== qY ? qY : 0) : this.queue(bY - vY, null, lY, HY, null !== qY && void 0 !== qY ? qY : null, 0);
        this.applyDue(QY)
      }
      start(YY) {
        this.pool = new Rf.c(YY, {
          scale: .3,
          yaw: VC
        }, 64), this.WK(), window.addEventListener("resize", this.WK)
      }
      onAfterRender(YY) {
        const {
          pool: QY
        } = this;
        if (!QY) return;
        const bY = performance.now(),
          lY = bY - this.lastRenderAt;
        this.lastRenderAt = bY, lY < 100 && (this.frameMs += .1 * (lY - this.frameMs));
        const HY = bY + this.frameMs;
        this.applyDue(HY);
        const vY = YY.cameraPosition,
          qY = QY.follow(vY);
        this.setView(YY, vY);
        const BY = this.frame++;
        for (let VY = 0; VY < this.shown.length; VY++) {
          const YY = this.shown[VY],
            bY = QC(this.view, YY.bounds, YY.cellsPerMs),
            lY = YY.culled && 0 !== bY;
          if (YY.culled = 0 === bY, !qY && !YY.changed && !lY && (0 === bY || (BY + VY) % bY !== 0)) continue;
          YY.changed = !1, YY.loop && (vC(YY, HY), (0, vb.m)(YY.items, YY.length, HY, YY.cellsPerMs));
          let vY = YY.length;
          for (let BY = 0; BY < YY.items.length; BY++) {
            const bY = YY.items[BY],
              lY = (0, vb.s)(bY.at, vY, HY, YY.cellsPerMs);
            if (vY = lY - vb.i, qC(YY, lY)) {
              null === bY.kind || bY.hidden || (bY.kind.hide(bY.slot), bY.hidden = !0);
              continue
            }
            let VY = bY.kind;
            if (null === VY) {
              if (VY = QY.kindOf(bY.name), null === VY) continue;
              bY.kind = VY, bY.slot = VY.take(), bY.hidden = !0, bY.drawn = NaN
            } else if (lY === bY.drawn && !bY.hidden && !qY) continue;
            BC(YY, lY), VY.write(bY.slot, lC[0], lC[1], lC[2]), bY.hidden = !1, bY.drawn = lY
          }
        }
        QY.commit()
      }
      dispose() {
        var YY;
        window.removeEventListener("resize", this.WK), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (YY = this.pool) || void 0 === YY || YY.dispose(), this.pool = null
      }
      setView(YY, QY) {
        const {
          cameraDir: bY,
          lastDir: lY
        } = this, HY = YY.cameraDirection;
        for (let pY = 0; pY < 3; pY++) lY[pY] = bY[pY], bY[pY] = HY[pY];
        const vY = bY[0] * lY[0] + bY[1] * lY[1] + bY[2] * lY[2],
          qY = Number.isNaN(vY) ? 0 : Math.acos(Math.min(1, Math.max(-1, vY))),
          {
            width: BY,
            height: VY
          } = this,
          yY = YY.tanHalfFovX;
        ! function(YY, QY, bY, lY, HY, vY, qY) {
          let BY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          YY.x = QY[0], YY.y = QY[1], YY.z = QY[2], YY.dx = bY[0], YY.dy = bY[1], YY.dz = bY[2];
          const VY = Math.min(Math.PI, Math.atan(Math.sqrt(lY * lY + HY * HY)) + Sf + BY);
          YY.cosHalf = Math.cos(VY), YY.sinHalf = Math.sin(VY), YY.pxPerBlock = vY / (2 * HY), YY.frameMs = qY
        }(this.view, QY, bY, yY, yY * VY / BY, VY * window.devicePixelRatio, this.frameMs, qY)
      }
      queue(YY, QY, bY, lY, HY, vY) {
        const qY = Math.max(this.clock.toLocal(YY), this.lastPendingAt);
        this.lastPendingAt = qY, this.pending.push({
          at: qY,
          lines: QY,
          line: bY,
          name: lY,
          pos: HY,
          idx: vY
        })
      }
      applyDue(YY) {
        const {
          pending: QY
        } = this;
        for (; this.pendingHead < QY.length && QY[this.pendingHead].at <= YY;) {
          const YY = QY[this.pendingHead++];
          if (YY.lines) this.applyLines(YY.lines, YY.at), YY.lines = null;
          else {
            const QY = this.lines.get(YY.line);
            QY && this.applyMove(QY, YY, YY.at)
          }
        }
        this.pendingHead === QY.length ? (QY.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > QY.length && (QY.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(YY, QY) {
        this.clearIsland(YY.baf2BeltIsland);
        for (const bY of YY.baf2BeltLineList) this.lines.set(bY[0], HC(YY.baf2BeltIsland, bY, QY));
        this.shown = [...this.lines.values()]
      }
      applyMove(YY, QY, bY) {
        let {
          name: lY,
          pos: HY,
          idx: vY
        } = QY;
        YY.changed = !0, YY.loop && (vC(YY, bY), (0, vb.m)(YY.items, YY.length, bY, YY.cellsPerMs)), null !== lY && null !== HY ? (0, vb.o)(YY.items, YY.length, bC(lY, bY), HY, bY, YY.cellsPerMs) : null !== lY ? YY.items.push(bC(lY, bY)) : YY.items.length > vY && this.release((0, vb.t)(YY.items, YY.length, bY, YY.cellsPerMs, vY))
      }
      clearIsland(YY) {
        for (const [QY, bY] of this.lines)
          if (bY.island === YY) {
            for (const YY of bY.items) this.release(YY);
            this.lines.delete(QY)
          }
      }
      release(YY) {
        null !== YY.kind && (YY.kind.release(YY.slot), YY.kind = null, YY.slot = -1, YY.hidden = !0, YY.drawn = NaN)
      }
    }
    var pC = bY(41701),
      ZC = bY(65752);

    function fC(YY) {
      let {
        depth: QY,
        store: bY,
        t: HY
      } = YY;
      const vY = function(YY) {
        const [QY, bY] = (0, lY.useState)(YY.lastPlayerY());
        return (0, dy.e)(mH, bY), (0, lY.useEffect)((() => {
          bY(YY.lastPlayerY())
        }), [YY]), QY
      }(bY);
      if (null === vY) return null;
      const [qY, BY] = QY, VY = vY > qY ? qY : null !== BY && vY < BY ? BY : null, yY = {
        y: vv(vY),
        target: null === VY ? "" : vv(VY)
      };
      return (0, Vv.jsx)("span", {
        className: yH()("Baf2QuestDepth", {
          Reached: null === VY
        }),
        children: HY(`${uy}${null===VY?"questDepthReached":"questDepth"}`, yY)
      })
    }

    function CC(YY) {
      let {
        also: QY,
        view: bY,
        t: lY
      } = YY;
      return (0, Vv.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Vv.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Vv.jsx)("strong", {
            children: lY(`${uy}questAlsoDownHere`)
          }), (0, Vv.jsx)("span", {
            className: "Baf2QuestChips",
            children: QY.map((YY => {
              let [QY, HY, vY, qY] = YY;
              return (0, Vv.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": lY(`${uy}questAlsoItem`, {
                  item: Wy(lY, bY.itemNames[QY], QY),
                  have: String(HY),
                  need: String(vY)
                }),
                children: [(0, Vv.jsx)(Uy, {
                  item: QY
                }), (0, Vv.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${HY}/${vY}`
                }), null !== qY && (0, Vv.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: lY(`${uy}questAlsoDepth`, {
                    y: vv(qY)
                  })
                })]
              }, QY)
            }))
          })]
        })]
      })
    }

    function oC(YY) {
      const QY = YY.firstElementChild,
        bY = QY ? QY.scrollHeight - QY.clientHeight : 0;
      return YY.getBoundingClientRect().height + Math.max(0, bY)
    }

    function FC(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (QY.every((QY => QY.bottom <= YY))) return YY;
      let lY = 0;
      for (const {
          bottom: HY
        }
        of QY) {
        if (HY > YY + bY || HY <= lY) continue;
        QY.some((YY => YY.top < HY - .5 && YY.bottom > HY + .5)) || (lY = HY)
      }
      return lY > 0 ? lY : YY
    }

    function xC(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
      const bY = YY.getBoundingClientRect().top,
        lY = [],
        HY = document.createTreeWalker(QY, NodeFilter.SHOW_TEXT),
        vY = document.createRange(),
        qY = YY => {
          YY.height > 0 && lY.push({
            top: YY.top - bY,
            bottom: YY.bottom - bY
          })
        };
      for (let yY = HY.nextNode(); yY; yY = HY.nextNode()) {
        var BY, VY;
        if (null !== (BY = yY.textContent) && void 0 !== BY && BY.trim() && (null === (VY = yY.parentElement) || void 0 === VY || !VY.closest(".Baf2QuestStepMark"))) {
          vY.selectNodeContents(yY);
          for (const YY of vY.getClientRects()) qY(YY)
        }
      }
      for (const yY of QY.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) qY(yY.getBoundingClientRect());
      return lY
    }
    var KC = bY(6046);

    function eC(YY) {
      let {
        expanded: QY,
        inventoryOpen: bY,
        children: HY
      } = YY;
      const vY = (0, lY.useRef)(null);
      return (0, lY.useEffect)((() => {
        const YY = vY.current,
          lY = null === YY || void 0 === YY ? void 0 : YY.closest(".RightElements"),
          HY = null === YY || void 0 === YY ? void 0 : YY.firstElementChild;
        if (!YY || !lY || !HY) return;
        return (0, ZC.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [lY, HY], (() => {
          const vY = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === vY.length) return;
          const qY = Math.max(...vY.map((YY => YY.getBoundingClientRect().bottom))),
            BY = lY.getBoundingClientRect(),
            VY = bY ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (VY) {
            const QY = parseFloat(getComputedStyle(HY).marginLeft) + parseFloat(getComputedStyle(HY).marginRight),
              bY = BY.right - VY.getBoundingClientRect().right - 8 - QY;
            YY.style.setProperty("--baf2-quest-room", `${bY}px`), YY.classList.toggle("NoRoom", bY < 150)
          } else YY.style.removeProperty("--baf2-quest-room"), YY.classList.remove("NoRoom");
          const yY = qY - BY.top + 8,
            pY = function(YY, QY, bY) {
              const lY = QY.getBoundingClientRect(),
                HY = YY.getBoundingClientRect(),
                vY = (0, KC.l)(HY.left, HY.right, lY.top + bY);
              if (null !== vY && vY < lY.bottom) return vY - lY.top;
              return lY.height - (parseFloat(getComputedStyle(QY).paddingBottom) || 0)
            }(YY, lY, yY) - 8,
            ZY = window.innerHeight / 2 - BY.top;
          YY.classList.remove("Tight");
          const fY = oC(HY),
            {
              top: CY,
              maxHeight: oY
            } = function(YY, QY, bY, lY, HY) {
              const vY = Math.min(bY, Math.max(0, QY - YY)),
                qY = HY ? YY : Math.max(YY, Math.min(lY - vY / 2, QY - vY));
              return {
                top: qY,
                maxHeight: Math.max(0, QY - qY)
              }
            }(yY, pY, fY, ZY, (0, Bv.d)());
          let FY = oY;
          if (!QY && fY > oY) {
            FY = fY <= oY + 8 ? fY : FC(oY, xC(HY), 8);
            const QY = HY.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (QY && xC(HY, QY).some((YY => YY.bottom > FY))) {
              YY.classList.add("Tight");
              const QY = oC(HY);
              FY = QY <= oY + 8 ? QY : FC(oY, xC(HY), 8)
            }
          }
          YY.style.top = `${CY}px`, YY.style.maxHeight = `${FY}px`
        }))
      }), [bY, QY]), (0, Vv.jsx)("div", {
        ref: vY,
        className: yH()("Baf2QuestHud", {
          Expanded: QY
        }),
        children: HY
      })
    }

    function DC(YY) {
      let {
        amount: QY,
        t: bY
      } = YY;
      return (0, Vv.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Vv.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Vv.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: bY(`${uy}questStepsDone`, {
            amount: String(QY)
          })
        })]
      })
    }

    function GC(YY) {
      let {
        pulse: QY
      } = YY;
      return 0 === QY ? null : (0, Vv.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, QY)
    }

    function AC(YY) {
      var QY;
      let {
        store: bY
      } = YY;
      const HY = (0, dy.f)(LH, bY.get()),
        [vY, qY] = (0, lY.useState)(!1),
        {
          t: BY
        } = (0, CH.B)(),
        VY = (0, Bv.e)(),
        yY = (0, qH.h)(),
        pY = "inventory" === (0, BH.s)(yY),
        ZY = yY.length > 0 && !pY;
      if (! function(YY) {
          return null !== YY.name || null !== YY.side
        }(HY) || ZY || "off" === HY.tutorial) return null;
      const fY = wH(HY.rows),
        CY = fY.filter((YY => YY.done)).length,
        oY = function(YY, QY) {
          const bY = zH(YY);
          let lY = 0;
          return YY.filter(((YY, HY) => !!YY.justFinished || !(YY.done || HY < bY || lY > QY) && (lY++, !0)))
        }(HY.rows, VY ? 0 : 2),
        FY = VY ? oY : function(YY, QY) {
          const bY = QY.filter((YY => !YY.justFinished));
          if (bY.length < 2) return [...QY];
          const lY = YY.indexOf(bY[0]),
            HY = YY.indexOf(bY[bY.length - 1]),
            vY = new Set(wH(YY));
          return YY.filter(((YY, bY) => QY.includes(YY) || YY.done && vY.has(YY) && bY > lY && bY < HY))
        }(HY.rows, oY),
        xY = vY ? HY.rows : FY,
        KY = vY || VY ? [] : function(YY, QY) {
          const bY = new Array(QY.length + 1).fill(0),
            lY = new Set(wH(YY));
          let HY = 0;
          for (const vY of YY) HY < QY.length && vY === QY[HY] ? HY++ : vY.done && lY.has(vY) && bY[HY]++;
          return bY
        }(HY.rows, FY),
        eY = vY || FY.length < HY.rows.length || null !== HY.reward,
        DY = hH(HY),
        GY = DY ? BY(`${uy}questLineComplete`) : HY.tier ? sy(BY, HY.tier) : BY(`${uy}currentQuest`),
        AY = function(YY) {
          var QY, bY;
          if (hH(YY)) return null;
          const lY = null === (QY = YY.chapters) || void 0 === QY ? void 0 : QY.find((QY => {
            let [bY] = QY;
            return bY === YY.tier
          }));
          if (!lY) return null;
          const HY = lY[1].filter((YY => !YY[4]));
          if (0 === HY.length) return null;
          const vY = null === (bY = YY.name) || void 0 === bY ? void 0 : bY[0],
            qY = YY => HY.findIndex((QY => QY[0] === vY && (!YY || !QY[3]))),
            BY = qY(!0),
            VY = BY >= 0 ? BY : qY(!1);
          if (VY >= 0) return [VY + 1, HY.length];
          const yY = HY.filter((YY => YY[3])).length;
          return [Math.min(yY + 1, HY.length), HY.length]
        }(HY);
      return (0, Vv.jsx)(pC.g, {
        placement: "topRight",
        children: (0, Vv.jsx)(eC, {
          expanded: vY,
          inventoryOpen: pY,
          children: (0, Vv.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Oy,
            children: [null !== HY.name && (0, Vv.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Vv.jsx)(GC, {
                pulse: HY.pulse
              }), (0, Vv.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Vv.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [GY, AY && (0, Vv.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": BY(`${uy}questPlaceLabel`, {
                      n: String(AY[0]),
                      total: String(AY[1])
                    }),
                    children: BY(`${uy}questPlace`, {
                      n: String(AY[0]),
                      total: String(AY[1])
                    })
                  }), HY.tier && HY.core && !DY && (0, Vv.jsx)(ny, {
                    core: HY.core,
                    t: BY
                  })]
                })
              }), (0, Vv.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: BY(`${uy}${HY.name[0]}`, ty(HY.name[1]))
              }), (fY.length > 1 || eY) && (0, Vv.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [fY.length > 1 && (0, Vv.jsx)(My, {
                  rows: fY,
                  t: BY
                }), eY && (0, Vv.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": vY,
                  onClick: () => {
                    qY(!vY)
                  },
                  children: [(0, Vv.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: BY(`${uy}questStepsToggle`, {
                      done: String(CY),
                      total: String(fY.length)
                    })
                  }), (0, Vv.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: vY ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Vv.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [xY.map(((YY, QY) => {
                  var vY;
                  const qY = YY.current && HY.depth;
                  return (0, Vv.jsxs)(lY.Fragment, {
                    children: [(null !== (vY = KY[QY]) && void 0 !== vY ? vY : 0) > 0 && (0, Vv.jsx)(DC, {
                      amount: KY[QY],
                      t: BY
                    }), (0, Vv.jsx)(ay, {
                      row: YY,
                      view: HY,
                      t: BY,
                      extra: qY && (0, Vv.jsx)(fC, {
                        depth: qY,
                        store: bY,
                        t: BY
                      })
                    })]
                  }, YY.id)
                })), (null !== (QY = KY[xY.length]) && void 0 !== QY ? QY : 0) > 0 && (0, Vv.jsx)(DC, {
                  amount: KY[xY.length],
                  t: BY
                }), HY.also.length > 0 && (0, Vv.jsx)(CC, {
                  also: HY.also,
                  view: HY,
                  t: BY
                })]
              }), vY && HY.reward && (0, Vv.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [BY(`${uy}questReward`), (0, Vv.jsx)(Uy, {
                  item: HY.reward
                }), Wy(BY, HY.itemNames[HY.reward], HY.reward)]
              })]
            }), HY.side && (0, Vv.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [jH(HY, Date.now()) && (0, Vv.jsx)(GC, {
                pulse: HY.sideCameUpAt
              }), (0, Vv.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: BY(`${uy}questSide`)
              }), (0, Vv.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: BY(`${uy}${HY.side.name[0]}`, ty(HY.side.name[1]))
              }), (0, Vv.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Vv.jsx)(ay, {
                  row: HY.side.row,
                  view: HY,
                  t: BY
                })
              })]
            })]
          })
        })
      })
    }
    const LC = "baf2ToastView";
    class mC {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = YY, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: YY,
          holdMs: QY
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const YY = this.dropCovered();
          YY && this.show(YY.message, YY.holdMs)
        }), 250));
        const bY = this.dropCovered();
        null !== bY && (bY.holdMs > 0 || "baf2ToastCelebrate" === bY.message.baf2ToastStyle) && "baf2ToastCelebrate" !== YY.baf2ToastStyle && this.show(bY.message, bY.holdMs);
        const lY = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== YY.baf2ToastStyle && lY > 0) return this.pending = {
          message: YY,
          holdMs: QY
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const YY = this.pending;
          this.pending = null, YY && this.present(YY.message, YY.holdMs)
        }), lY));
        this.present(YY, QY)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(YY, QY) {
        this.clearTimers(), this.pending = null;
        const bY = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: YY.baf2ToastText,
          style: YY.baf2ToastStyle,
          swapped: bY,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === YY.baf2ToastStyle ? 1500 : QY), this.Rp();
        const lY = Math.min(8e3, Math.max(1e3, YY.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), lY)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Rp(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Rp()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const YY = this.covering;
        return this.covering = null, YY
      }
      Rp() {
        DH.n.Rp(LC, this.view, !0)
      }
    }
    var PC = bY(84);
    const rC = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function jC(YY) {
      let {
        store: QY
      } = YY;
      const bY = (0, dy.f)(LC, QY.get()),
        lY = null !== (0, qH.m)(),
        HY = bY && (0, Vv.jsxs)("div", {
          className: yH()("Baf2Toast", rC[bY.style], {
            Swapped: bY.swapped,
            Leaving: bY.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === bY.style && (0, Vv.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Vv.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Vv.jsx)(xH.b, {
              text: bY.text
            })
          })]
        }, bY.id);
      return lY ? (0, PC.createPortal)((0, Vv.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: HY
      }), document.body) : (0, Vv.jsx)(pC.g, {
        children: HY
      })
    }
    const cC = "baf2AreaView";
    class hC {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(YY, QY) {
        QY && function(YY) {
          return "home" === YY.baf2AreaPlace && void 0 !== YY.baf2AreaNameText
        }(YY) ? this.held = YY : this.show(YY)
      }
      release() {
        const YY = this.held;
        null !== YY && this.show(YY)
      }
      show(YY) {
        this.clearTimer(), this.held = null;
        const QY = void 0 === YY.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: YY,
          ms: QY
        }, this.Rp(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Rp()
        }), QY)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Rp() {
        DH.n.Rp(cC, this.view, !0)
      }
    }

    function wC(YY) {
      var QY;
      let {
        store: bY
      } = YY;
      const {
        t: lY
      } = (0, CH.B)(), HY = (0, dy.f)(cC, bY.get());
      if (!HY) return null;
      const {
        area: vY
      } = HY, qY = vY.baf2AreaResetMinutes;
      return (0, Vv.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": vY.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${HY.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Vv.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), vY.baf2AreaHeading && (0, Vv.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: lY(vY.baf2AreaHeading)
        }), (0, Vv.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (QY = vY.baf2AreaNameText) && void 0 !== QY ? QY : lY(vY.baf2AreaName)
        }), vY.baf2AreaNote && (0, Vv.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: lY(vY.baf2AreaNote)
        }), void 0 !== qY && (0, Vv.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: lY("buildAFactory2Game:areaWildsReset", {
            time: qv(lY, 60 * qY)
          })
        })]
      }, HY.id)
    }
    const dC = "baf2GearGauge";
    class gC {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      XZ(YY) {
        var QY;
        if (this.clearLinger(), null === YY.gearPowerKind) return void this.set(null);
        const bY = "jetpack" === YY.gearPowerKind && (lY = YY.gearChargeState, HY = YY.gearCharge, "flying" === lY || "charging" === lY || "outOfCharge" === lY || "ceiling" === lY || "offPlot" === lY || "noPower" === lY && HY <= 0);
        var lY, HY;
        const vY = !0 === (null === (QY = this.view) || void 0 === QY ? void 0 : QY.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          qY = bY || "jetpack" === YY.gearPowerKind && vY;
        this.set({
          gauge: YY,
          jetShown: qY
        }), qY && !bY && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(YY) {
        this.view = YY, DH.n.Rp(dC, YY, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const zC = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function iC(YY) {
      let {
        store: QY
      } = YY;
      const bY = (0, dy.f)(dC, QY.get());
      return bY ? "jetpack" === bY.gauge.gearPowerKind ? (0, Vv.jsx)(uC, {
        view: bY
      }) : (0, Vv.jsx)(OC, {
        gauge: bY.gauge
      }) : null
    }

    function uC(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)(), {
        gauge: lY
      } = QY, HY = lY.gearChargeMax > 0 ? Math.max(0, Math.min(1, lY.gearCharge / lY.gearChargeMax)) : 0, vY = zC[lY.gearChargeState], qY = vY ? bY(vY) : null;
      return (0, Vv.jsxs)("div", {
        className: yH()("Baf2JetArc", {
          Shown: QY.jetShown,
          Low: HY < .2,
          Warm: HY >= .2 && HY < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - HY)
        },
        "aria-hidden": !QY.jetShown,
        children: [(0, Vv.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Vv.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: WC,
            pathLength: 100
          }), (0, Vv.jsx)("path", {
            className: "Baf2JetArcFill",
            d: WC,
            pathLength: 100
          })]
        }), (0, Vv.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * HY), "%"]
        }), qY && (0, Vv.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: qY
        })]
      })
    }

    function OC(YY) {
      let {
        gauge: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)(), lY = function(YY, QY) {
        switch (QY.gearPowerKind) {
          case "skyPack":
            return YY("buildAFactory2Game:gearSkyPack", {
              charge: QY.gearCharge,
              max: QY.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return YY("buildAFactory2Game:gearIslandDraw", {
              power: HQ(QY.gearIslandPower),
              cost: HQ(QY.gearCostPerUse)
            });
          case "barrier":
            return YY("buildAFactory2Game:gearBarrier", {
              shield: Math.round(QY.gearCharge),
              max: QY.gearChargeMax,
              power: HQ(QY.gearIslandPower)
            });
          default:
            return null
        }
      }(bY, QY);
      return null === lY ? null : (0, Vv.jsx)(pC.g, {
        children: (0, Vv.jsx)("div", {
          className: yH()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === QY.gearChargeState || "outOfCharge" === QY.gearChargeState
          }),
          role: "status",
          children: lY
        })
      })
    }
    const WC = (() => {
      const YY = YY => {
        const QY = YY * Math.PI / 180;
        return `${(40*Math.cos(QY)).toFixed(2)} ${(40*Math.sin(QY)).toFixed(2)}`
      };
      return `M ${YY(160)} A 40 40 0 1 1 ${YY(380)}`
    })();
    class tC {
      constructor(YY) {
        this.onElement = YY, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      XZ(YY) {
        let QY = YY.baf2LabelsReset || YY.baf2LabelsIsland !== this.island;
        QY && (this.labels.clear(), this.island = YY.baf2LabelsIsland);
        for (const [bY, lY, HY, vY, qY] of YY.baf2LabelsList) {
          const YY = `${bY},${lY},${HY}`,
            BY = this.labels.get(YY);
          null === vY ? QY = this.labels.delete(YY) || QY : BY && BY.item === vY && (BY.count === qY || BY.count >= 0 && qY >= 0) ? BY.count !== qY && (BY.count = qY, this.writeCount(YY, qY)) : (this.labels.set(YY, {
            key: YY,
            pos: [bY, lY, HY],
            item: vY,
            count: qY
          }), this.writeCount(YY, qY), QY = !0)
        }
        if (this.changes++, QY) {
          this.snapshot = [...this.labels.values()];
          for (const YY of this.listeners) YY()
        }
      }
      bindCount(YY) {
        const QY = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${YY}`;
        let bY = this.countRefs.get(QY);
        return bY || (bY = bY => {
          var lY, HY;
          bY ? (this.countElements.set(QY, bY), this.writeCount(YY, null !== (lY = null === (HY = this.labels.get(YY)) || void 0 === HY ? void 0 : HY.count) && void 0 !== lY ? lY : -1)) : (this.countElements.delete(QY), this.countRefs.delete(QY))
        }, this.countRefs.set(QY, bY)), bY
      }
      setCountWords(YY) {
        this.countWords = YY;
        for (const [QY, bY] of this.labels) this.writePart(`words|${QY}`, YY(bY.count), bY.count)
      }
      writeCount(YY, QY) {
        this.writePart(`bare|${YY}`, Hv(QY), QY), this.countElements.has(`words|${YY}`) && this.writePart(`words|${YY}`, this.countWords(QY), QY)
      }
      writePart(YY, QY, bY) {
        const lY = this.countElements.get(YY);
        if (!lY || bY < 0) return;
        const HY = lY.firstChild;
        HY && 3 === HY.nodeType && !HY.nextSibling ? HY.nodeValue !== QY && (HY.nodeValue = QY) : lY.textContent !== QY && (lY.textContent = QY)
      }
      list() {
        return this.snapshot
      }
      at(YY) {
        return this.labels.get(`${YY[0]},${YY[1]},${YY[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      bind(YY) {
        let QY = this.refs.get(YY);
        return QY || (QY = QY => {
          const bY = this.elements.get(YY);
          var lY, HY;
          bY && (null === (lY = this.onElement) || void 0 === lY || lY.call(this, bY, !1));
          QY ? (this.elements.set(YY, QY), null === (HY = this.onElement) || void 0 === HY || HY.call(this, QY, !0)) : (this.elements.delete(YY), this.refs.delete(YY))
        }, this.refs.set(YY, QY)), QY
      }
      onAfterRender(YY, QY, bY, lY) {
        for (const HY of this.snapshot) {
          const vY = this.elements.get(HY.key);
          if (!vY) continue;
          if (lY(HY.key)) {
            (0, Of.h)(vY, !0);
            continue
          }
          const qY = (0, If.d)(vY, YY, QY, HY.pos, 1.1, 24);
          qY && bY.add(qY, vY, 0, !1)
        }
      }
    }
    const EC = (0, lY.memo)((function(YY) {
        let {
          item: QY
        } = YY;
        return (0, Vv.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Vv.jsx)(FH.d, {
            itemName: QY,
            amount: 0
          })
        })
      })),
      UC = (0, lY.memo)((function(YY) {
        let {
          label: QY,
          bindRef: bY,
          countRef: lY,
          wordsRef: HY
        } = YY;
        return (0, Vv.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: bY,
          hidden: !0,
          children: [(0, Vv.jsx)(EC, {
            item: QY.item
          }), QY.count >= 0 && (0, Vv.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Vv.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: HY
            }), (0, Vv.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: lY
            })]
          })]
        })
      })),
      NC = (0, lY.memo)((function(YY) {
        let {
          store: QY
        } = YY;
        const {
          t: bY
        } = (0, CH.B)(), [HY, vY] = (0, lY.useState)((() => QY.list()));
        return (0, lY.useEffect)((() => (vY(QY.list()), QY.subscribe((() => {
          vY(QY.list())
        })))), [QY]), (0, lY.useEffect)((() => {
          QY.setCountWords((YY => bY("buildAFactory2Game:labelSiloCount", {
            count: Hv(YY)
          })))
        }), [QY, bY]), (0, Vv.jsx)("div", {
          className: "Baf2IslandLabels",
          children: HY.map((YY => -2 === YY.count ? null : (0, Vv.jsx)(UC, {
            label: YY,
            bindRef: QY.bind(YY.key),
            countRef: QY.bindCount(YY.key),
            wordsRef: QY.bindCount(YY.key, "words")
          }, YY.key)))
        })
      })),
      IC = {
        read: () => !0,
        write: () => {}
      };

    function sC(YY) {
      return `${YY[0]},${YY[1]},${YY[2]}`
    }

    function nC(YY) {
      let [QY, bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY, fY] = YY;
      const CY = void 0 === ZY || void 0 === fY ? function(YY) {
        return [Math.floor((YY - 1) / 2), 0]
      }(vY) : [ZY, fY];
      return {
        kind: 0 === VY ? "reactor" : "battery",
        box: gb([QY, bY, lY], HY, vY, qY, BY, CY),
        formed: 1 === yY,
        level: pY
      }
    }
    class MC {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IC;
        this.guideSetting = YY, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = YY.read()
      }
      XZ(YY) {
        var QY;
        const bY = new Map;
        for (const lY of YY.baf2RxPlanList) {
          const YY = nC(lY);
          bY.set(sC(YY.box.ctrl), YY)
        }
        this.plans = bY, this.layouts = new Map((null !== (QY = YY.baf2RxLayouts) && void 0 !== QY ? QY : []).map((YY => {
          let [QY, bY, lY, HY] = YY;
          return [sC([QY, bY, lY]), HY]
        }))), this.predicted.clear(), YY.baf2RxFormedAt && (this.formed = {
          ctrl: YY.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const lY of [...this.startersOff]) {
          const YY = bY.get(lY);
          YY && !YY.formed || this.startersOff.delete(lY)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((YY => this.planByKey(YY)))
      }
      planAt(YY) {
        return this.planByKey(sC(YY))
      }
      predictSize(YY, QY) {
        this.predicted.set(sC(YY), QY), this.changed()
      }
      unpredict(YY) {
        this.predicted.delete(sC(YY)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(YY) {
        var QY;
        const bY = sC(YY);
        return this.predicted.has(bY) ? null : null !== (QY = this.layouts.get(bY)) && void 0 !== QY ? QY : null
      }
      showsStarter(YY) {
        return !this.startersOff.has(sC(YY))
      }
      setStarter(YY, QY) {
        const bY = sC(YY);
        QY ? this.startersOff.delete(bY) : this.startersOff.add(bY), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(YY) {
        this.guide = YY, this.guideSetting.write(YY), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(YY) {
        const QY = this.plans.get(YY);
        if (!QY) return null;
        const bY = this.predicted.get(YY);
        return bY ? {
          ...QY,
          box: ib(QY.box, QY.kind, bY[0], bY[1], bY[2])
        } : QY
      }
      changed() {
        this.version++;
        for (const YY of this.listeners) YY()
      }
    }
    var aC = bY(912),
      XC = bY(65589);

    function TC(YY, QY) {
      const bY = YY.w - 2,
        lY = YY.d - 2;
      return 1 === function(YY, QY, bY, lY) {
        const [HY, vY, qY] = YY;
        if (Number(HY <= 2) + Number(vY <= 2) + Number(qY <= 2) >= 2) return function(YY, QY, bY) {
          return (YY + QY + bY) % 2 === 0 ? 1 : 3
        }(QY, bY, lY);
        const [BY, VY] = HY >= vY && HY >= qY ? [bY, lY] : vY >= qY ? [QY, lY] : [QY, bY];
        return BY % 2 === 0 && VY % 2 === 0 ? 1 : 3
      }([bY, YY.h - 2, lY], QY % bY, Math.floor(QY / (bY * lY)), Math.floor(QY / bY) % lY) ? "rod" : "channel"
    }

    function RC(YY, QY, bY) {
      if ("reactor" !== YY.kind || YY.formed || !QY) return !1;
      const lY = Wb(YY.box);
      for (let HY = 0; HY < lY; HY++) {
        const YY = bY(HY);
        if (null !== YY && Db(YY)) return !1
      }
      return !0
    }

    function SC(YY, QY, bY, lY, HY) {
      var vY;
      let qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const BY = sb(YY.box, QY),
        VY = Xb(YY.kind, BY, bY);
      if ("wrong" === VY || "blocked" === VY) return "wrong";
      if (!HY) return null;
      if ("inside" === BY && "reactor" === YY.kind && "Air" === Gb(bY)) {
        if (null !== qY) {
          var yY;
          const bY = wZ[dZ(qY, nb(YY.box, QY))];
          return bY && null !== (yY = lV(bY)) && void 0 !== yY ? yY : null
        }
        if (lY) return TC(YY.box, nb(YY.box, QY))
      }
      if ("missing" !== VY) return null;
      const pY = Tb(YY.kind, BY);
      return null === pY ? null : null !== (vY = lV(pY)) && void 0 !== vY ? vY : null
    }
    const JC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function kC(YY, QY, bY) {
      const lY = bY => {
        const lY = QY(Nb(YY.box, bY));
        return null !== lY && function(YY, QY) {
          return "reactor" !== YY.kind || QY !== Eb(YY.box) && "inside" !== sb(YY.box, QY)
        }(YY, bY) && "ok" !== Xb(YY.kind, sb(YY.box, bY), lY)
      };
      if (bY) {
        const vY = Ib(YY.box, [Math.floor(bY[0]), Math.floor(bY[1]), Math.floor(bY[2])]);
        if (vY >= 0 && (lY(vY) || (HY = vY, "reactor" === YY.kind && "inside" === sb(YY.box, HY) && "Air" === QY(Nb(YY.box, HY))))) return vY
      }
      var HY;
      const vY = Wb(YY.box);
      for (let qY = 0; qY < vY; qY++)
        if (lY(qY)) return qY;
      return -1
    }

    function Yo(YY, QY) {
      return Math.floor(QY / (YY.w * YY.d))
    }

    function Qo(YY, QY, bY) {
      return bY >= 0 && Yo(YY, QY) > Yo(YY, bY)
    }

    function bo(YY, QY) {
      return QY >= 0 && YY.h >= 3 && Yo(YY, QY) === YY.h - 1
    }

    function Ho(YY) {
      const QY = Gb(YY);
      return QY === Vb || "Collider" === QY || "Laser" === QY || QY.startsWith("_Collider ")
    }

    function vo(YY, QY, bY, lY) {
      if (lY(YY)) return null;
      if (!JC.every((QY => {
          let [lY, HY, vY] = QY;
          const qY = bY([YY[0] + lY, YY[1] + HY, YY[2] + vY]);
          return null !== qY && !cb("reactor", qY) && "reactor" !== Ab(qY)
        }))) return null;
      const HY = hb("reactor").min,
        vY = gb([YY[0], YY[1], YY[2]], function(YY, QY) {
          const bY = QY[0] - (YY[0] + .5),
            lY = QY[2] - (YY[2] + .5);
          return Math.abs(bY) >= Math.abs(lY) ? bY >= 0 ? 2 : 4 : lY >= 0 ? 1 : 3
        }(YY, QY), HY, HY, HY, zb("reactor", HY)),
        qY = Eb(vY);
      let BY = !0;
      for (let VY = 0; VY < Wb(vY) && BY; VY++) {
        if (VY === qY) continue;
        const YY = Nb(vY, VY),
          QY = bY(YY);
        BY = !lY(YY) && (null === QY || !Ho(QY))
      }
      return {
        box: vY,
        fits: BY
      }
    }
    const qo = bV,
      Bo = "baf2Goal",
      Vo = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      yo = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      po = .4;

    function Zo(YY, QY) {
      let [bY, lY, HY] = YY;
      const vY = (0, XC.n)([bY - .02, lY - .02, HY - .02], [bY + 1.02, lY + 1.02, HY + 1.02], .07);
      return QY && (vY.push([
        [bY + .5, lY + 1 + .7, HY + .5],
        [.08, 1.4, .08]
      ]), vY.push([
        [bY + .5, lY + 1 + 1.4 + .2, HY + .5],
        [po, po, po]
      ])), vY
    }

    function fo(YY, QY) {
      let [bY, lY, HY] = QY;
      return YY.isBlockInLoadedChunk(bY, lY, HY) ? YY.blockIdToBlockName(YY.getBlockId(bY, lY, HY)) : null
    }
    let Co = null;
    const oo = new Set;
    let Fo = null;

    function xo(YY) {
      Co = YY;
      for (const QY of oo) QY(YY)
    }
    class Ko {
      constructor(YY) {
        var QY;
        this.plans = YY, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (QY = YY => {
          var QY, bY;
          this.setGoal(null !== (QY = null === YY || void 0 === YY ? void 0 : YY.goal) && void 0 !== QY ? QY : null, null !== (bY = null === YY || void 0 === YY ? void 0 : YY.startsBattery) && void 0 !== bY && bY)
        }, Fo ??= [DH.n.subscribe("setDirectionArrow", (YY => {
          let {
            id: QY,
            position: bY,
            text: lY
          } = YY;
          QY === Bo && xo({
            goal: [Math.floor(bY[0]), Math.floor(bY[1]), Math.floor(bY[2])],
            startsBattery: JSON.stringify(null !== lY && void 0 !== lY ? lY : null).includes("arrowStartBattery")
          })
        })), DH.n.subscribe("clearDirectionArrow", (YY => {
          let {
            id: QY
          } = YY;
          null !== QY && QY !== Bo || xo(null)
        }))], oo.add(QY), QY(Co), () => {
          oo.delete(QY)
        })
      }
      onAfterRender(YY, QY) {
        const bY = performance.now();
        if (this.cues.length > 0) {
          const QY = .55 + .45 * Math.sin(bY / 1100 * Math.PI * 2);
          for (const bY of this.cues) YY.setGameMesh(bY, {
            visibility: QY
          })
        }
        if (bY - this.lastCheckMs < 150) return;
        this.lastCheckMs = bY;
        const lY = this.plans.all().filter((YY => {
            const [bY, lY, HY] = YY.box.ctrl;
            return (!YY.formed || null !== this.plans.layoutOf(YY.box.ctrl)) && (bY - QY[0]) ** 2 + (lY - QY[1]) ** 2 + (HY - QY[2]) ** 2 <= 2304
          })),
          HY = function(YY, QY) {
            const bY = aC.f.ZZ,
              lY = new Map;
            for (const vY of QY) {
              const QY = Nb(vY.box, 0),
                qY = Nb(vY.box, Wb(vY.box) - 1),
                BY = [Math.min(QY[0], qY[0]), Math.min(QY[1], qY[1]), Math.min(QY[2], qY[2])].map((YY => Math.floor(YY / bY))),
                VY = [Math.max(QY[0], qY[0]), Math.max(QY[1], qY[1]), Math.max(QY[2], qY[2])].map((YY => Math.floor(YY / bY)));
              for (let bY = BY[0]; bY <= VY[0]; bY++)
                for (let QY = BY[1]; QY <= VY[1]; QY++)
                  for (let vY = BY[2]; vY <= VY[2]; vY++) {
                    var HY;
                    lY.set(`${bY},${QY},${vY}`, null !== (HY = YY.getChunkVersion(bY, QY, vY)) && void 0 !== HY ? HY : -1)
                  }
            }
            return lY
          }(YY, lY);
        this.plans.getVersion() === this.storeVersion && (function(YY, QY) {
          if (YY.size !== QY.size) return !1;
          for (const [bY, lY] of YY)
            if (QY.get(bY) !== lY) return !1;
          return !0
        }(HY, this.chunkVersions) || bY - this.lastRescanMs < 600) || (this.lastRescanMs = bY, this.storeVersion = this.plans.getVersion(), this.chunkVersions = HY, this.redraw(YY, lY))
      }
      dispose(YY) {
        this.unwatch(), Co = null, this.clearMeshes(YY), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(YY, QY) {
        var bY;
        (null === YY || void 0 === YY ? void 0 : YY.join()) === (null === (bY = this.goal) || void 0 === bY ? void 0 : bY.join()) && QY === this.startsBattery || (this.goal = YY, this.startsBattery = QY, this.storeVersion = -1)
      }
      redraw(YY, QY) {
        const bY = QY => fo(YY, QY),
          lY = new Map,
          HY = [],
          vY = this.plans.guideOn();
        for (const yY of QY) {
          const YY = vY && RC(yY, this.plans.showsStarter(yY.box.ctrl), (YY => bY(Nb(yY.box, YY)))),
            QY = "reactor" === yY.kind ? this.plans.layoutOf(yY.box.ctrl) : null,
            qY = vY && !yY.formed ? kC(yY, bY, this.goal) : -1;
          qY >= 0 && HY.push([Nb(yY.box, qY), bo(yY.box, qY)]);
          const BY = Wb(yY.box);
          for (let HY = 0; HY < BY; HY++) {
            const BY = Nb(yY.box, HY),
              VY = bY(BY),
              pY = null === VY ? null : SC(yY, HY, VY, YY, vY, QY);
            if (null !== pY) {
              const YY = "wrong" !== pY && Qo(yY.box, HY, qY),
                QY = YY ? `${pY}Dim` : pY;
              let bY = lY.get(QY);
              bY || (bY = {
                draw: {
                  ghost: pY,
                  dim: YY
                },
                list: []
              }, lY.set(QY, bY)), bY.list.push(BY)
            }
          }
        }
        if (vY && this.startsBattery && this.goal) {
          const [YY, QY, HY] = this.goal, vY = [];
          for (const [lY, qY, BY] of Vo) {
            const VY = [YY + lY, QY + qY, HY + BY];
            "Air" === bY(VY) && vY.push(VY)
          }
          if (vY.length > 0) {
            var qY;
            const YY = null !== (qY = lY.get("cell")) && void 0 !== qY ? qY : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            YY.list.push(...vY), lY.set("cell", YY)
          }
        }
        const BY = [...lY.keys()].sort(),
          VY = [...BY.map((YY => `${YY}:${lY.get(YY).list.join(";")}`)), `cue:${HY.join(";")}`].join("|");
        if (VY !== this.shownKey) {
          this.shownKey = VY, this.clearMeshes(YY);
          for (const QY of BY) {
            const {
              draw: bY,
              list: HY
            } = lY.get(QY);
            this.meshes.push(this.build(YY, bY, HY))
          }
          for (const [QY, bY] of HY) this.cues.push((0, XC.j)(YY, Zo(QY, bY), yo))
        }
      }
      build(YY, QY, bY) {
        let {
          ghost: lY,
          dim: HY
        } = QY;
        const {
          size: vY,
          colour: qY,
          alpha: BY
        } = qo[lY], VY = bY[0], yY = [], pY = [];
        for (const [ZY, fY, CY] of bY)(0, XC.e)(yY, pY, [ZY - VY[0] + .5, fY - VY[1] + .5, CY - VY[2] + .5], [vY, vY, vY]);
        return YY.createGameMesh({
          positions: yY,
          indices: pY
        }, {
          rgb: qY,
          alpha: BY * (HY ? .3 : 1)
        }, VY)
      }
      clearMeshes(YY) {
        for (const QY of [...this.meshes, ...this.cues]) YY.disposeGameMesh(QY);
        this.meshes = [], this.cues = []
      }
    }
    const eo = [.56, .83, 1],
      Do = [1, .3, .25];
    class Go {
      constructor(YY) {
        this.plans = YY, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(YY, QY, bY) {
        var lY;
        const HY = performance.now();
        if (HY - this.lastCheckMs < 150) return;
        this.lastCheckMs = HY;
        const vY = QY => fo(YY, QY),
          qY = null === (lY = YY.wR(QY)) || void 0 === lY ? void 0 : lY.name,
          BY = qY && "Reactor Frame" === Gb(qY) ? YY.getTargetedBlock() : null,
          VY = BY ? [BY.pC[0], BY.pC[1], BY.pC[2]] : null,
          yY = null !== VY && "Air" === vY(VY) && VY.every(((YY, QY) => Math.abs(YY + .5 - bY[QY]) <= 8)) ? vo(VY, bY, vY, (YY => this.inPlan(YY))) : null,
          pY = yY ? `${yY.box.ctrl.join()}|${yY.box.rot}|${yY.fits}` : "";
        pY !== this.shownKey && this.show(YY, pY, yY)
      }
      dispose(YY) {
        this.clear(YY), this.shownKey = ""
      }
      inPlan(YY) {
        return this.plans.all().some((QY => Ib(QY.box, YY) >= 0))
      }
      show(YY, QY, bY) {
        if (this.clear(YY), this.shownKey = QY, !bY) return;
        const {
          box: lY,
          fits: HY
        } = bY, vY = HY ? eo : Do, {
          lo: qY,
          hi: BY
        } = yV(lY);
        this.meshes.push((0, XC.j)(YY, (0, XC.n)(qY, BY, .05), {
          rgb: vY,
          alpha: 1
        }));
        const VY = [],
          yY = Nb(lY, 0)[1];
        for (let pY = 0; pY < lY.w * lY.d; pY++) {
          const [YY, , QY] = Nb(lY, pY);
          VY.push([
            [YY + .5, yY + .02 + .01, QY + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, XC.j)(YY, VY, {
          rgb: vY,
          alpha: .25
        }))
      }
      clear(YY) {
        for (const QY of this.meshes) YY.disposeGameMesh(QY);
        this.meshes = []
      }
    }
    const Ao = "buildAFactory2Game:";

    function Lo(YY, QY, bY) {
      const lY = YY => {
          const [bY, lY, HY] = YY.box.ctrl;
          return bY === QY[0] && lY === QY[1] && HY === QY[2]
        },
        HY = YY.find((YY => lY(YY) || Ib(YY.box, QY) >= 0));
      if (!HY) return null;
      const vY = function(YY, QY, bY) {
        const {
          w: lY,
          h: HY,
          d: vY
        } = YY.box, qY = "reactor" === YY.kind ? `${Ao}rxTitle` : `${Ao}batTitle`;
        if (YY.formed) return {
          key: `${Ao}lookPlanFormed`,
          kindKey: qY,
          w: lY,
          h: HY,
          d: vY,
          count: 0
        };
        let BY = 0,
          VY = 0;
        for (let pY = 0; pY < Wb(YY.box); pY++) {
          const QY = bY(Nb(YY.box, pY)),
            lY = null === QY ? "ok" : Xb(YY.kind, sb(YY.box, pY), QY);
          BY += "missing" === lY ? 1 : 0, VY += "wrong" === lY || "blocked" === lY ? 1 : 0
        }
        const yY = function(YY, QY, bY) {
          if (QY < 0 || null === bY) return;
          const lY = sb(YY.box, QY),
            HY = Xb(YY.kind, lY, bY);
          return "blocked" === HY ? `${Ao}lookWhy_blocked` : "wrong" === HY ? "ctrl" === lY ? `${Ao}lookWhy_ctrl` : `${Ao}lookWhy_reactor_${lY}` : void 0
        }(YY, Ib(YY.box, QY), bY([QY[0], QY[1], QY[2]]));
        if (BY > 0) return {
          key: `${Ao}lookPlanToBuild`,
          kindKey: qY,
          w: lY,
          h: HY,
          d: vY,
          count: BY,
          why: yY
        };
        if (VY > 0) return {
          key: `${Ao}lookPlanTakeOut`,
          kindKey: qY,
          w: lY,
          h: HY,
          d: vY,
          count: VY,
          why: yY
        };
        return {
          key: "reactor" === YY.kind ? `${Ao}lookPlanNoRods` : `${Ao}lookPlanDone`,
          kindKey: qY,
          w: lY,
          h: HY,
          d: vY,
          count: 0
        }
      }(HY, QY, bY);
      return "reactor" === HY.kind && lY(HY) ? {
        ...vY,
        ctrl: !0
      } : vY
    }

    function mo(YY, QY) {
      return YY === QY || null !== YY && null !== QY && YY.key === QY.key && YY.kindKey === QY.kindKey && YY.w === QY.w && YY.h === QY.h && YY.d === QY.d && YY.count === QY.count && YY.why === QY.why && YY.ctrl === QY.ctrl
    }

    function Po() {
      return performance.now()
    }
    class ro {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Po;
        this.now = YY, this.sentAt = void 0, this.sentAt = YY()
      }
      answered() {
        return this.age() > AH.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class jo {
      constructor() {
        this.echoes = []
      }
      add(YY) {
        this.echoes = this.echoes.filter((YY => !YY.answered())), this.echoes.push(YY)
      }
      answered() {
        var YY, QY;
        return null === (YY = null === (QY = this.echoes.at(-1)) || void 0 === QY ? void 0 : QY.answered()) || void 0 === YY || YY
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((YY => YY.answered()))
      }
      age() {
        var YY, QY;
        return null !== (YY = null === (QY = this.echoes.at(-1)) || void 0 === QY ? void 0 : QY.age()) && void 0 !== YY ? YY : null
      }
      clear() {
        this.echoes = []
      }
    }
    class co {
      constructor(YY) {
        this.send = YY, this.value = null, this.sent = null, this.echoes = new jo, this.down = !1, this.timer = null
      }
      shown(YY) {
        return null === this.value ? YY : this.down || this.value !== this.sent ? this.value : YY === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), YY) : this.value
      }
      pendingFor(YY) {
        return null !== this.value && this.value === this.sent && YY !== this.value ? this.echoes.age() : null
      }
      assume(YY, QY) {
        this.disarm(), this.down = !1, this.value = YY, this.sent = YY, this.echoes.clear(), this.echoes.add(QY)
      }
      press() {
        this.down = !0
      }
      drag(YY) {
        this.value = YY, this.arm(this.down ? 1e3 : 400)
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
      arm(YY) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), YY)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class ho {
      constructor() {
        this.pending = new Map
      }
      set(YY, QY, bY) {
        var lY;
        const HY = null !== (lY = this.pending.get(YY)) && void 0 !== lY ? lY : {
          on: QY,
          echoes: new jo
        };
        HY.on = QY, HY.echoes.add(bY), this.pending.set(YY, HY)
      }
      shown(YY) {
        let QY = YY;
        for (const [bY, {
            on: lY,
            echoes: HY
          }] of this.pending) 0 !== (YY & bY) === lY && HY.agreeCounts() || HY.answered() ? this.pending.delete(bY) : QY = lY ? QY | bY : QY & ~bY;
        return QY
      }
      pendingMask() {
        let YY = 0;
        for (const QY of this.pending.keys()) YY |= QY;
        return YY
      }
      pendingFor(YY) {
        let QY = null;
        for (const [lY, {
            on: HY,
            echoes: vY
          }] of this.pending) {
          if (void 0 !== YY && 0 !== (YY & lY) === HY) continue;
          const qY = vY.age();
          var bY;
          if (null !== qY) QY = Math.max(null !== (bY = QY) && void 0 !== bY ? bY : 0, qY)
        }
        return QY
      }
      clear() {
        this.pending.clear()
      }
    }
    class wo {
      constructor() {
        this.dims = null, this.echoes = new jo, this.unmet = null
      }
      shown(YY) {
        var QY;
        return this.dims && (go(this.dims, YY) && this.echoes.agreeCounts() || this.echoes.answered()) && (go(this.dims, YY) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (QY = this.dims) && void 0 !== QY ? QY : YY
      }
      takeUnmet() {
        const YY = this.unmet;
        return this.unmet = null, YY
      }
      set(YY, QY) {
        this.dims = YY, this.echoes.add(QY)
      }
      pendingFor(YY) {
        return null === this.dims || YY && go(this.dims, YY) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function go(YY, QY) {
      return YY[0] === QY[0] && YY[1] === QY[1] && YY[2] === QY[2]
    }
    class zo {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Po;
        this.now = YY, this.taps = new Map
      }
      tap(YY, QY, bY) {
        return !this.busy(YY) && (this.taps.set(YY, {
          at: this.now(),
          done: QY
        }), bY(), !0)
      }
      settle(YY) {
        for (const [QY, bY] of [...this.taps]) bY.done(YY) && this.taps.delete(QY)
      }
      busy(YY) {
        const QY = this.taps.get(YY);
        return !!QY && (!(this.now() - QY.at >= AH.c) || (this.taps.delete(YY), !1))
      }
      busyIds() {
        const YY = new Set;
        for (const QY of [...this.taps.keys()]) this.busy(QY) && YY.add(QY);
        return YY
      }
      clear() {
        this.taps.clear()
      }
    }

    function io() {
      return performance.now()
    }

    function uo(YY) {
      const QY = YY.baf2RxNeed.map((YY => {
        let [QY, bY] = YY;
        return [QY, bY]
      }));
      return JSON.stringify([YY.baf2RxFormed, QY, YY.baf2RxBad, YY.baf2RxCells])
    }

    function Oo(YY, QY) {
      const bY = 0 !== (QY & zY),
        lY = 0 !== (YY.baf2RxFlags & zY);
      return !bY || lY || "running" !== YY.baf2RxState && "idle" !== YY.baf2RxState ? !bY && lY && "scram" === YY.baf2RxState && YY.baf2RxFuel > 0 ? "idle" : YY.baf2RxState : "scram"
    }

    function Wo(YY) {
      return JSON.stringify([YY.baf2BatFormed, YY.baf2BatNeed, YY.baf2BatBad])
    }

    function to(YY) {
      return YY.join(",")
    }
    class Eo {
      constructor() {
        this.listeners = new Set
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      notify() {
        for (const YY of this.listeners) YY()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Uo {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(YY, QY) {
        this.lastAt = YY, this.lastUntil = YY + QY
      }
      answered(YY) {
        return this.lastAt >= YY || YY < this.lastUntil
      }
    }
    class No {
      constructor(YY, QY) {
        this.send = YY, this.now = QY, this.hold = new wo, this.picked = null, this.notTaken = null
      }
      shown(YY) {
        const QY = this.hold.shown(YY);
        if (this.hold.takeUnmet() && this.picked) {
          var bY;
          const {
            plans: QY,
            ctrl: lY,
            at: HY
          } = this.picked;
          this.picked = null, QY.unpredict(lY), null === (bY = this.notTaken) || void 0 === bY || bY.call(this, YY, HY)
        }
        return QY
      }
      pendingFor(YY) {
        return this.hold.pendingFor(YY)
      }
      Jf(YY, QY, bY) {
        YY.predictSize(QY, bY), this.picked = {
          plans: YY,
          ctrl: QY,
          at: this.now()
        }, this.send(gY(QY, "plan", ...bY)), this.hold.set(bY, new ro(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Io {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : io;
        this.plans = YY, this.readInterior = QY, this.sendRequest = bY, this.now = lY, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new ho, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Eo, this.redraw = null, this.size = new No(bY, lY), this.oneShots = new zo(lY), this.throttle = new co((YY => this.sendEchoed("throttle", YY)))
      }
      set(YY) {
        !YY.baf2RxOpen && this.raw && to(this.raw.baf2RxAt) === to(YY.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(YY), this.Rp(YY)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(YY) {
        this.size.notTaken = YY
      }
      resize(YY) {
        this.raw && (this.size.Jf(this.plans, this.raw.baf2RxAt, YY), this.Rp(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const YY = this.raw.baf2RxAt;
        this.plans.setStarter(YY, !this.plans.showsStarter(YY)), this.Rp(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Rp(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Rp(this.raw)
      }
      send(YY) {
        if (this.raw) {
          for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
          this.sendRequest(gY(this.raw.baf2RxAt, YY, ...bY))
        }
      }
      tap(YY, QY) {
        this.raw && this.oneShots.tap(YY, function(YY, QY) {
          if ("start" === YY) return YY => 0 === (YY.baf2RxFlags & zY);
          if ("odConfirm" === YY) return YY => 0 !== (YY.baf2RxFlags & iY);
          const bY = uo(QY);
          return YY => uo(YY) !== bY
        }(YY, this.raw), QY) && ("start" === YY && (this.startedAt = this.now()), this.Rp(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(zY, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(YY, QY) {
        if (!this.raw) return;
        const bY = YY === zY ? this.sendEchoed(QY ? "scram" : "start") : this.sendEchoed("od", QY ? 1 : 0);
        this.flags.set(YY, QY, bY), QY && YY === zY && this.throttle.assume(0, bY), this.Rp(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(YY) {
        this.throttle.drag(YY), this.raw && this.Rp(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Rp(this.raw)
      }
      subscribe(YY) {
        return this.listeners.subscribe(YY)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(YY) {
        for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
        return this.sendRequest(gY(this.raw.baf2RxAt, YY, ...bY)), new ro(this.now)
      }
      Rp(YY) {
        var QY;
        this.raw = YY;
        const bY = this.flags.shown(YY.baf2RxFlags),
          lY = {
            ...YY,
            baf2RxFlags: bY,
            baf2RxTarget: this.throttle.shown(YY.baf2RxTarget),
            baf2RxState: Oo(YY, bY)
          },
          HY = this.size.shown(lY.baf2RxDims),
          vY = this.throttle.pendingFor(),
          qY = [this.throttle.pendingFor(YY.baf2RxTarget), this.flags.pendingFor(YY.baf2RxFlags), this.size.pendingFor(YY.baf2RxDims)].some((YY => null !== YY)),
          BY = this.oneShots.busyIds(),
          VY = lY.baf2RxAt;
        let yY, pY, ZY = null,
          fY = [Math.max(0, HY[0] - 2), Math.max(0, HY[1] - 2), Math.max(0, HY[2] - 2)];
        if (lY.baf2RxFormed) {
          const [YY, QY, bY] = lY.baf2RxDims;
          fY = [Math.max(0, YY - 2), Math.max(0, QY - 2), Math.max(0, bY - 2)], yY = Array.from(lY.baf2RxCells, Number), pY = `${fY.join(",")}:${lY.baf2RxCells}`
        } else {
          var CY;
          const YY = null === (CY = this.plans.planAt(VY)) || void 0 === CY ? void 0 : CY.box,
            QY = YY ? ib(YY, "reactor", ...HY) : gb(VY, 1, ...HY, zb("reactor", HY[0])),
            bY = this.readInterior(QY);
          ZY = dB(fY, bY), yY = bY, pY = `${fY.join(",")}:${bY.join("")}`
        }(null === (QY = this.looksOf) || void 0 === QY ? void 0 : QY.key) !== pY && (this.looksOf = {
          key: pY,
          looks: WB(fY, yY)
        }), this.view = {
          status: lY,
          dims: HY,
          plan: ZY,
          inner: fY,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(VY),
          odConfirmed: this.odConfirmed || 0 !== (lY.baf2RxFlags & UY),
          guide: this.plans.guideOn(),
          throttlePending: null !== vY,
          pendingFlags: this.flags.pendingMask(),
          busy: BY,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (qY || BY.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Rp(this.raw)
        }), 250))
      }
    }
    class so {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : io;
        this.plans = YY, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Eo, this.redraw = null, this.size = new No(QY, bY), this.oneShots = new zo(bY)
      }
      set(YY) {
        !YY.baf2BatOpen && this.view && to(this.view.status.baf2BatAt) === to(YY.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(YY), this.Rp(YY)
      }
      tap(YY, QY) {
        if (!this.view) return;
        const bY = Wo(this.view.status);
        this.oneShots.tap(YY, (YY => Wo(YY) !== bY), QY) && this.Rp(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(YY) {
        this.size.notTaken = YY
      }
      resize(YY) {
        this.view && (this.size.Jf(this.plans, this.view.status.baf2BatAt, YY), this.Rp(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Rp(this.view.status)
      }
      subscribe(YY) {
        return this.listeners.subscribe(YY)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Rp(YY) {
        const QY = this.size.shown(YY.baf2BatDims),
          bY = this.oneShots.busyIds();
        this.view = {
          status: YY,
          dims: QY,
          capacity: JB(QY, YY.baf2BatDims) ? YY.baf2BatCapacity : UB(...QY),
          guide: this.plans.guideOn(),
          busy: bY
        }, this.listeners.notify(), bY.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Rp(this.view.status)
        }), 250))
      }
    }
    const no = "buildAFactory2Game:";

    function Mo() {
      var YY;
      const QY = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!QY) return null;
      const bY = QY.querySelector(".ExitButton");
      return function(YY, QY) {
        const bY = QY ? QY.left - 8 : YY.right;
        return {
          left: YY.left,
          top: YY.top,
          width: Math.max(0, bY - YY.left),
          height: YY.height
        }
      }(QY.getBoundingClientRect(), null !== (YY = null === bY || void 0 === bY ? void 0 : bY.getBoundingClientRect()) && void 0 !== YY ? YY : null)
    }
    const ao = (0, lY.memo)((function(YY) {
      let {
        store: QY
      } = YY;
      const {
        t: bY
      } = (0, CH.B)(), [HY, vY] = (0, lY.useState)((() => QY.get())), [qY, BY] = (0, lY.useState)((() => performance.now()));
      (0, lY.useEffect)((() => (vY(QY.get()), QY.subscribe((() => {
        vY(QY.get()), BY(performance.now())
      })))), [QY]);
      const {
        alarm: VY,
        boomAt: yY
      } = HY, pY = null !== VY && null !== VY.secs, [ZY, fY] = (0, lY.useState)(null);
      (0, lY.useEffect)((() => {
        if (!pY) return;
        fY(Mo());
        const YY = setInterval((() => {
          BY(performance.now()), fY(Mo())
        }), 250);
        return () => {
          clearInterval(YY)
        }
      }), [pY]);
      const [CY, oY] = (0, lY.useState)(!1);
      return (0, lY.useEffect)((() => {
        if (yY === -1 / 0) return;
        oY(!0);
        const YY = setTimeout((() => {
          oY(!1)
        }), 1300);
        return () => {
          clearTimeout(YY)
        }
      }), [yY]), (0, Vv.jsxs)(Vv.Fragment, {
        children: [null !== VY && (0, Vv.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: bY(VY.hot ? `${no}rxAlarmSiren` : `${no}rxAlarmDamaged`, {
            amount: String(VY.damage)
          })
        }), null !== VY && null !== VY.secs && (0, Vv.jsx)("div", {
          className: ZY ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== ZY && void 0 !== ZY ? ZY : void 0,
          "aria-live": "assertive",
          children: bY(`${no}rxAlarmCountdown`, {
            amount: String((FY = VY.secs, xY = qY - VY.receivedAt, Math.max(1, Math.ceil(FY - xY / 1e3))))
          })
        }), CY && (0, Vv.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var FY, xY
    }));
    class Xo {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      XZ(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const bY = YY.baf2RxAlarmAt.join(",");
        let lY = this.snapshot.boomAt;
        if (YY.baf2RxAlarmBoom) this.byReactor.delete(bY), lY = QY;
        else if (YY.baf2RxAlarmDamage <= 0) this.byReactor.delete(bY);
        else {
          var HY;
          this.byReactor.set(bY, {
            damage: YY.baf2RxAlarmDamage,
            secs: null !== (HY = YY.baf2RxAlarmSecs) && void 0 !== HY ? HY : null,
            hot: !0 === YY.baf2RxAlarmHot,
            receivedAt: QY
          })
        }
        this.Rp(lY)
      }
      retain(YY) {
        let QY = !1;
        for (const bY of [...this.byReactor.keys()]) YY.has(bY) || (this.byReactor.delete(bY), QY = !0);
        QY && this.Rp(this.snapshot.boomAt)
      }
      has(YY) {
        return this.byReactor.has(YY)
      }
      get() {
        return this.snapshot
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Rp(YY) {
        let QY = null;
        for (const bY of this.byReactor.values())(!QY || bY.damage > QY.damage) && (QY = bY);
        this.snapshot = {
          alarm: QY,
          boomAt: YY
        };
        for (const bY of this.listeners) bY()
      }
    }
    const To = {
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

    function Ro(YY) {
      return [YY[0], YY[1], YY[2]]
    }

    function So(YY) {
      return `${YY[0]},${YY[1]},${YY[2]}`
    }
    class Jo {
      constructor(YY) {
        if (this.plans = YY, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var YY;
            return {
              active: this.glows.flatMap((YY => {
                let {
                  record: QY
                } = YY;
                return QY ? [QY] : []
              })),
              log: [...null !== (YY = this.devLog) && void 0 !== YY ? YY : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var YY;
        return null !== (YY = this.devLog) && void 0 !== YY ? YY : []
      }
      check(YY, QY, bY) {
        const lY = new Set(QY.map((YY => So(YY.box.ctrl))));
        for (const qY of function(YY, QY) {
            const bY = [],
              lY = new Map(YY);
            YY.clear();
            for (const HY of QY) {
              const QY = sC(HY.box.ctrl),
                vY = HY.formed ? HY.level : 0;
              YY.set(QY, vY), vY > 0 && 0 === lY.get(QY) && bY.push(HY)
            }
            return bY
          }(this.levels, this.plans.all())) lY.has(So(qY.box.ctrl)) && this.show(YY, qY, "on", bY);
        const HY = this.plans.lastFormed();
        if (null === HY || HY.receivedAt <= this.flashedAt) return null;
        this.flashedAt = HY.receivedAt;
        const vY = function(YY, QY) {
          var bY;
          const lY = sC(YY);
          return null !== (bY = QY.find((YY => sC(YY.box.ctrl) === lY))) && void 0 !== bY ? bY : null
        }(HY.ctrl, QY);
        return vY && this.show(YY, vY, "formed", bY), vY
      }
      fade(YY, QY) {
        0 !== this.glows.length && (this.glows = this.glows.filter((bY => {
          let {
            mesh: lY,
            glow: HY,
            startMs: vY,
            record: qY
          } = bY;
          const BY = (QY - vY) / To[HY].ms;
          return BY >= 1 ? (YY.disposeGameMesh(lY), qY && (qY.endMs = QY), !1) : (YY.setGameMesh(lY, {
            visibility: "formed" === HY ? 1 - BY : Math.sin(Math.PI * BY)
          }), !0)
        })))
      }
      dispose(YY) {
        for (const {
            mesh: bY
          }
          of this.glows) YY.disposeGameMesh(bY);
        this.glows = [], this.levels.clear();
        const QY = "undefined" !== typeof window ? window : null;
        (null === QY || void 0 === QY ? void 0 : QY.baf2Glows) === this.devAccessor && delete QY.baf2Glows
      }
      show(YY, QY, bY, lY) {
        const {
          lo: HY,
          hi: vY
        } = yV(QY.box);
        let qY = null;
        this.devLog && (qY = {
          glow: bY,
          ctrl: Ro(QY.box.ctrl),
          lo: Ro(HY),
          hi: Ro(vY),
          startMs: lY,
          endMs: null
        }, this.devLog.push(qY), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(YY, bY, (0, XC.n)(HY, vY, To[bY].thick)),
          glow: bY,
          startMs: lY,
          record: qY
        })
      }
      build(YY, QY, bY) {
        const lY = (0, XC.j)(YY, bY, {
          rgb: To[QY].colour,
          alpha: 1
        });
        return YY.setGameMesh(lY, {
          visibility: 0
        }), lY
      }
    }
    const ko = 1 / .6,
      YF = {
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
        blendMode: fB.g.Standard,
        soft: !0
      },
      QF = {
        ...YF,
        size: [.25, .4],
        count: 2
      };

    function bF(YY) {
      return {
        colours: [YY, YY],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: fB.g.Add,
        soft: !1
      }
    }
    const lF = bF([150, 225, 255]),
      HF = bF([185, 145, 255]),
      vF = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function qF(YY) {
      const QY = mQ[YY];
      return null === QY.fuelSlot || XQ(QY) ? vF.includes(YY) ? HF : lF : YF
    }
    const BF = {
        kind: "smokePuff"
      },
      VF = [.2, .025, .2];

    function yF(YY, QY) {
      const [
        [bY, lY, HY],
        [vY, qY, BY]
      ] = YY.colours;
      return {
        texture: YY.soft ? BF : "square_particle",
        capacity: QY,
        minLifeTime: YY.life[0] / ko,
        maxLifeTime: YY.life[1] / ko,
        minEmitPower: YY.power[0] * ko,
        maxEmitPower: YY.power[1] * ko,
        minSize: YY.size[0],
        maxSize: YY.size[1],
        emitRate: 0,
        gravity: [0, YY.lift * ko * ko, 0],
        dir1: [-YY.spread, 1, -YY.spread],
        dir2: [YY.spread, 1, YY.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [bY, lY, HY, YY.alpha],
          maxColor: [vY, qY, BY, YY.alpha]
        }, {
          timeFraction: 1,
          minColor: [bY, lY, HY, 0],
          maxColor: [vY, qY, BY, 0]
        }],
        blendMode: YY.blendMode
      }
    }
    class pF {
      constructor(YY) {
        this.fixed = YY, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(YY, QY, bY) {
        var lY;
        if (bY === this.lastFrame) return !1;
        this.lastFrame = bY;
        const HY = this.at;
        HY[0] = QY[0] + .5, HY[1] = QY[1] + 1.025, HY[2] = QY[2] + .5;
        const vY = null !== (lY = this.fixed) && void 0 !== lY ? lY : BY() ? QF : YF;
        let qY = this.particles.get(vY);
        return qY || (qY = YY.createParticles(function(YY) {
          return yF(YY, Math.ceil(12 * YY.count * YY.life[1]) + YY.count)
        }(vY), {
          pos: HY,
          half: VF
        }), this.particles.set(vY, qY)), qY.moveTo(HY), qY.emit(vY.count), !0
      }
      dispose() {
        for (const YY of this.particles.values()) YY.stop();
        this.particles.clear()
      }
    }
    class ZF {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(YY) {
        this.indexed = !0;
        for (const QY of KQ) {
          const bY = qF(QY);
          for (let lY = 1; lY <= 4; lY++) {
            const HY = YY.blockNameToBlockId(`${QY}|meta|rot${lY}|Running`, !0);
            if (null === HY) continue;
            let vY = this.pufferIndexByStyle.get(bY);
            void 0 === vY && (vY = this.pufferList.push(new pF(bY === YF ? null : bY)) - 1, this.pufferIndexByStyle.set(bY, vY)), this.pufferIndexById[HY] = vY + 1
          }
        }
      }
      onAfterRender(YY, QY) {
        this.indexed || this.index(YY);
        const bY = performance.now(),
          lY = 0 === this.lastMs ? 0 : Math.min(bY - this.lastMs, 250) / 1e3;
        this.lastMs = bY, this.frame++, YY.particlesEnabled() ? (this.scan(YY, QY), this.puff(YY, lY)) : this.sources = []
      }
      dispose() {
        for (const YY of this.pufferList) YY.dispose();
        this.sources = [], this.found = []
      }
      scan(YY, QY) {
        0 === this.scanRow && (this.origin = [Math.floor(QY[0]) - 12, Math.floor(QY[1]) - 6, Math.floor(QY[2]) - 12]);
        const bY = Math.min(this.scanRow + 16, 325),
          [lY, HY, vY] = this.origin,
          qY = this.hits;
        qY.length = 0;
        for (let BY = this.scanRow; BY < bY; BY++) {
          const QY = lY + BY % 25,
            bY = HY + Math.floor(BY / 25);
          YY.scanBlocks(QY, bY, vY, QY + 1, bY + 1, vY + 25, this.pufferIndexById, qY)
        }
        for (let BY = 0; BY < qY.length; BY += 4) {
          const YY = qY[BY + 3];
          this.found.push({
            pos: [qY[BY], qY[BY + 1], qY[BY + 2]],
            yq: YY,
            puffer: this.pufferList[this.pufferIndexById[YY] - 1]
          })
        }
        this.scanRow = bY, 325 === bY && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(YY, QY) {
        const bY = this.sources.length;
        if (0 !== bY) {
          this.budget = Math.min(this.budget + Math.min(bY / 1.2, 12) * QY, 2);
          for (let QY = 0; QY < bY && this.budget >= 1; QY++) {
            const QY = this.sources[this.cursor % bY];
            this.cursor = (this.cursor + 1) % bY, YY.getBlockId(QY.pos[0], QY.pos[1], QY.pos[2]) === QY.yq && (QY.puffer.puff(YY, QY.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const fF = {
        ...bF([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      CF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function oF(YY) {
      return 0 === YY.spots.length ? 0 : Math.min(1 * YY.level, 4)
    }

    function FF(YY) {
      return 0 === YY.glass.length ? 0 : Math.min(.75 * YY.level, 3)
    }

    function xF(YY) {
      return `${YY.ctrl.join(",")}:${YY.rot}:${YY.cu},${YY.cv}:${YY.w},${YY.h},${YY.d}`
    }

    function KF(YY, QY) {
      const bY = QY.w - 2,
        lY = QY.h - 2,
        HY = QY.d - 2,
        vY = [];
      for (let qY = 0; qY < bY * lY * HY; qY++) {
        const BY = qY % bY,
          VY = Math.floor(qY / bY) % HY,
          yY = Math.floor(qY / (bY * HY));
        if (BY > 0 && BY < bY - 1 && VY > 0 && VY < HY - 1 && yY > 0 && yY < lY - 1) continue;
        const pY = Nb(QY, Mb(QY, qY)),
          ZY = fo(YY, pY);
        if (null !== ZY && "Fuel Rod" === Gb(ZY))
          for (const QY of CF) {
            const bY = [pY[0] + QY[0], pY[1] + QY[1], pY[2] + QY[2]];
            DF(YY, bY) && vY.push(GF(bY, QY))
          }
      }
      return vY
    }

    function eF(YY, QY) {
      const {
        lo: bY,
        hi: lY
      } = yV(QY), HY = [];
      for (let vY = bY[0]; vY < lY[0]; vY++)
        for (let QY = bY[1]; QY < lY[1]; QY++) {
          const qY = vY === bY[0] || vY === lY[0] - 1 || QY === bY[1] || QY === lY[1] - 1 ? 1 : Math.max(1, lY[2] - 1 - bY[2]);
          for (let BY = bY[2]; BY < lY[2]; BY += qY) {
            const qY = [vY, QY, BY];
            if (!DF(YY, qY)) continue;
            const VY = vY === bY[0] ? CF[1] : vY === lY[0] - 1 ? CF[0] : BY === bY[2] ? CF[5] : BY === lY[2] - 1 ? CF[4] : QY === bY[1] ? CF[3] : CF[2];
            HY.push(GF(qY, VY))
          }
        }
      return HY
    }

    function DF(YY, QY) {
      const bY = fo(YY, QY);
      return null !== bY && "Reactor Glass" === Gb(bY)
    }

    function GF(YY, QY) {
      return [
        [YY[0] + .5 + .55 * QY[0], YY[1] + .5 + .55 * QY[1], YY[2] + .5 + .55 * QY[2]],
        [0 === QY[0] ? .4 : .02, 0 === QY[1] ? .4 : .02, 0 === QY[2] ? .4 : .02]
      ]
    }
    class AF {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(YY, QY, bY, lY) {
        const HY = [],
          vY = new Set;
        for (const yY of QY) {
          var qY, BY, VY;
          const {
            box: QY
          } = yY;
          if ("reactor" !== yY.kind || yY.level <= 0 || (QY.ctrl[0] - bY[0]) ** 2 + (QY.ctrl[1] - bY[1]) ** 2 + (QY.ctrl[2] - bY[2]) ** 2 > 576) continue;
          const pY = xF(QY);
          vY.add(pY);
          let ZY = this.spots.get(pY);
          if ((!ZY || lY - ZY.at > 3e3) && (ZY = {
              at: lY,
              spots: KF(YY, QY),
              glass: eF(YY, QY)
            }, this.spots.set(pY, ZY)), 0 === ZY.spots.length && 0 === ZY.glass.length) continue;
          const fY = this.sparking.find((YY => YY.key === pY));
          HY.push({
            key: pY,
            level: yY.level,
            spots: ZY.spots,
            glass: ZY.glass,
            budget: null !== (qY = null === fY || void 0 === fY ? void 0 : fY.budget) && void 0 !== qY ? qY : 0,
            cursor: null !== (BY = null === fY || void 0 === fY ? void 0 : fY.cursor) && void 0 !== BY ? BY : 0,
            glassBudget: null !== (VY = null === fY || void 0 === fY ? void 0 : fY.glassBudget) && void 0 !== VY ? VY : 0
          })
        }
        for (const yY of this.spots.keys()) vY.has(yY) || this.spots.delete(yY);
        this.sparking = HY
      }
      emit(YY, QY, bY) {
        var lY;
        if (0 === this.sparking.length || !YY.particlesEnabled() || bY === this.lastFrame) return;
        this.lastFrame = bY;
        let HY = 0,
          vY = 0;
        for (const oY of this.sparking) HY += oF(oY), vY += FF(oY);
        const qY = HY > 8 ? 8 / HY : 1,
          BY = vY > 6 ? 6 / vY : 1;
        let VY, yY = null,
          pY = null;
        for (const oY of this.sparking) oY.budget = Math.min(oY.budget + oF(oY) * qY * QY, 2), oY.budget >= 1 && (!yY || oY.budget > yY.budget) && (yY = oY), oY.glassBudget = Math.min(oY.glassBudget + FF(oY) * BY * QY, 2), oY.glassBudget >= 1 && (!pY || oY.glassBudget > pY.glassBudget) && (pY = oY);
        if (yY) yY.budget--, VY = yY.spots[yY.cursor++ % yY.spots.length];
        else {
          if (!pY) return;
          pY.glassBudget--, VY = pY.glass[Math.floor(Math.random() * pY.glass.length)]
        }
        const [ZY, fY] = VY, CY = null !== (lY = this.emitter) && void 0 !== lY ? lY : this.create(YY, ZY, fY);
        CY.moveTo(ZY, fY), CY.emit(fF.count)
      }
      dispose() {
        var YY;
        null === (YY = this.emitter) || void 0 === YY || YY.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(YY, QY, bY) {
        const lY = Math.ceil(14 * fF.count * fF.life[1]) + fF.count;
        return this.emitter = YY.createParticles(yF(fF, lY), {
          pos: QY,
          half: bY
        }), this.emitter
      }
    }
    const LF = [2, 3.2],
      mF = 1 / 3,
      PF = 1 / .6,
      rF = {
        texture: BF,
        capacity: Math.ceil(18 * LF[1]) + 4,
        minLifeTime: LF[0] / PF,
        maxLifeTime: LF[1] / PF,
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
        blendMode: fB.g.Standard
      };
    class jF {
      constructor(YY) {
        this.plans = YY, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new AF, this.frame = 0, this.outline = new Jo(YY)
      }
      onAfterRender(YY, QY, bY) {
        const lY = performance.now(),
          HY = 0 === this.lastMs ? 0 : Math.min(lY - this.lastMs, 250) / 1e3;
        if (this.lastMs = lY, this.outline.fade(YY, lY), this.puff(YY, HY, bY), this.sparks.emit(YY, HY, this.frame++), lY - this.lastCheckMs < 150) return;
        this.lastCheckMs = lY;
        const vY = this.plans.all().filter((YY => YY.formed && cF(YY.box.ctrl, bY) <= 4096));
        this.plumes = vY.filter((YY => "reactor" === YY.kind && YY.level > 0)).map((YY => ({
          box: YY.box,
          level: YY.level
        }))), this.updateHums(YY, QY, vY, bY), this.sparks.update(YY, vY, bY, lY), this.chimeFormed(YY, QY, vY, lY)
      }
      dispose(YY) {
        var QY;
        this.outline.dispose(YY), null === (QY = this.steam) || void 0 === QY || QY.dispose(), this.steam = null, this.sparks.dispose();
        for (const bY of this.hums.values()) bY.stop();
        this.hums.clear()
      }
      chimeFormed(YY, QY, bY, lY) {
        const HY = this.outline.check(YY, bY, lY);
        HY && YY.playSound(QY, "exp_levelup", .6, 1, {
          WY: [HY.box.ctrl[0] + .5, HY.box.ctrl[1], HY.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(YY, QY, bY) {
        const lY = this.plumes;
        if (0 === lY.length || !YY.particlesEnabled()) return void(this.plumeBudget = 0);
        const HY = lY.reduce(((YY, QY) => YY + 3 * QY.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + HY * QY, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let vY = this.plumeCursor % (HY / 3);
        this.plumeCursor++;
        let qY = lY[0];
        for (const ZY of lY) {
          if (vY < ZY.level) {
            qY = ZY;
            break
          }
          vY -= ZY.level
        }
        const {
          lo: BY,
          hi: VY
        } = yV(qY.box);
        if (function(YY, QY, bY) {
            const lY = Math.max(YY[0] - bY[0], 0, bY[0] - QY[0]),
              HY = Math.max(YY[2] - bY[2], 0, bY[2] - QY[2]);
            return Math.hypot(lY, bY[1] - QY[1], HY)
          }(BY, VY, bY) < 6 && Math.random() > mF) return;
        const yY = [(BY[0] + VY[0]) / 2, VY[1] + .05, (BY[2] + VY[2]) / 2],
          pY = [(VY[0] - BY[0]) / 2 - .5, .05, (VY[2] - BY[2]) / 2 - .5];
        this.steam ??= YY.createParticles(rF, {
          pos: yY,
          half: pY
        }), this.steam.moveTo(yY, pY), this.steam.emit(1)
      }
      updateHums(YY, QY, bY, lY) {
        const HY = new Map;
        for (const qY of bY) "reactor" === qY.kind && qY.level > 0 && cF(qY.box.ctrl, lY) <= 576 && HY.set(`${vY=qY.box.ctrl,`${vY[0]},${vY[1]},${vY[2]}`}:${qY.level}`, qY);
        var vY;
        for (const [qY, BY] of this.hums) HY.has(qY) || (BY.stop(), this.hums.delete(qY));
        for (const [qY, BY] of HY) {
          if (this.hums.has(qY)) continue;
          const {
            lo: bY,
            hi: lY
          } = yV(BY.box), HY = [(bY[0] + lY[0]) / 2, bY[1], (bY[2] + lY[2]) / 2], vY = YY.playSound(QY, "rocketEngineLoop", .08 + .06 * BY.level, .55, {
            WY: HY,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          vY && this.hums.set(qY, vY)
        }
      }
    }

    function cF(YY, QY) {
      return (YY[0] - QY[0]) ** 2 + (YY[1] - QY[1]) ** 2 + (YY[2] - QY[2]) ** 2
    }
    class hF {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      XZ(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const lY = [YY.baf2BombAt[0], YY.baf2BombAt[1], YY.baf2BombAt[2]],
          HY = YY.baf2BombR;
        if (YY.baf2BombBoom) {
          const YY = Math.hypot(QY[0] - lY[0], QY[1] - lY[1], QY[2] - lY[2]);
          this.Rp({
            fuse: null,
            blast: {
              at: lY,
              r: HY,
              receivedAt: bY,
              distance: YY,
              flash: YY <= 3 * HY
            }
          })
        } else this.Rp({
          ...this.snapshot,
          fuse: YY.baf2BombMs > 0 ? {
            at: lY,
            r: HY,
            endsAt: bY + YY.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Rp(YY) {
        this.snapshot = YY;
        for (const QY of this.listeners) QY()
      }
    }
    const wF = (0, lY.memo)((function(YY) {
      var QY;
      let {
        store: bY
      } = YY;
      const {
        t: HY
      } = (0, CH.B)(), [vY, qY] = (0, lY.useState)((() => bY.get())), [BY, VY] = (0, lY.useState)((() => performance.now()));
      (0, lY.useEffect)((() => (qY(bY.get()), bY.subscribe((() => {
        qY(bY.get()), VY(performance.now())
      })))), [bY]);
      const {
        fuse: yY,
        blast: pY
      } = vY;
      (0, lY.useEffect)((() => {
        if (!yY) return;
        const YY = setInterval((() => {
          VY(performance.now())
        }), 250);
        return () => {
          clearInterval(YY)
        }
      }), [yY]);
      const [ZY, fY] = (0, lY.useState)(!1);
      (0, lY.useEffect)((() => {
        if (null === pY || void 0 === pY || !pY.flash) return;
        fY(!0);
        const YY = setTimeout((() => {
          fY(!1)
        }), 2500);
        return () => {
          clearTimeout(YY)
        }
      }), [pY]);
      const CY = yY ? function(YY, QY) {
        return YY.endsAt <= QY ? 0 : Math.ceil((YY.endsAt - QY) / 1e3)
      }(yY, BY) : 0;
      return (0, Vv.jsxs)(Vv.Fragment, {
        children: [CY > 0 && (0, Vv.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: HY("buildAFactory2Game:bombCountdown", {
            amount: String(CY),
            radius: String(null !== (QY = null === yY || void 0 === yY ? void 0 : yY.r) && void 0 !== QY ? QY : 0)
          })
        }), ZY && (0, Vv.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function dF(YY) {
      const QY = Math.min(4, Math.max(1, YY / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * YY / 4)),
        capSpread: Math.min(5 * YY / 8, 24 * QY),
        capThick: 6 * QY,
        stemHalfWidth: 3 * QY,
        puffScale: QY
      }
    }
    class gF {
      constructor() {
        this.held = !1
      }
      hold(YY) {
        YY.getCameraFar() < 1e3 && (YY.setCameraFar(1e3), this.held = !0)
      }
      release(YY) {
        this.held && (this.held = !1, YY.setCameraFar(null))
      }
    }
    const zF = 1 / .6,
      iF = [.2, .1, .2],
      uF = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      OF = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: fB.g.Standard,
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
      WF = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: fB.g.Standard,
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
      tF = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: fB.g.Standard,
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
      EF = {
        texture: BF,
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
        blendMode: fB.g.Add
      };
    class UF {
      constructor(YY) {
        this.store = YY, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new gF, this.timers = []
      }
      onAfterRender(YY, QY) {
        const bY = performance.now(),
          lY = 0 === this.lastMs ? 0 : Math.min(bY - this.lastMs, 250) / 1e3;
        this.lastMs = bY;
        const {
          fuse: HY,
          blast: vY
        } = this.store.get();
        null !== vY && vY !== this.shownBlast && (this.shownBlast = vY, this.startBlast(YY, QY, vY, bY));
        const qY = YY.particlesEnabled();
        null !== HY && HY.endsAt > bY && qY ? this.emitBeacon(YY, HY, lY, bY) : this.beaconBudget = 0, null !== this.cloud && (bY - this.cloud.startMs > 33e3 ? this.disposeCloud(YY) : (this.far.hold(YY), qY && this.emitCloud(YY, lY, bY)))
      }
      dispose(YY) {
        var QY;
        null === (QY = this.beacon) || void 0 === QY || QY.dispose(), this.beacon = null, this.disposeCloud(YY);
        for (const bY of this.timers) clearTimeout(bY);
        this.timers.length = 0
      }
      emitBeacon(YY, QY, bY, lY) {
        const HY = QY.endsAt - lY < 5e3 ? 350 : 1e3,
          vY = .5 + .5 * Math.sin(2 * Math.PI * lY / HY);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * vY * bY, 4), this.beaconBudget < 1) return;
        const qY = Math.floor(this.beaconBudget);
        this.beaconBudget -= qY;
        const [BY, VY, yY] = QY.at, pY = [BY + .5, VY + 1.1, yY + .5];
        this.beacon ??= YY.createParticles(EF, {
          pos: pY,
          half: iF
        }), this.beacon.moveTo(pY), this.beacon.emit(qY)
      }
      startBlast(YY, QY, bY, lY) {
        var HY;
        null === (HY = this.beacon) || void 0 === HY || HY.dispose(), this.beacon = null, this.disposeCloud(YY);
        const vY = (0, pB.isMobile)() ? .5 : 1;
        this.streams = [OF, WF, tF].map((YY => {
          const QY = Math.round(YY.count * vY);
          return {
            spec: YY,
            particles: null,
            rate: QY / ((YY.toMs - YY.fromMs) / 1e3),
            budget: 0,
            left: QY
          }
        })), this.cloud = {
          blast: bY,
          startMs: lY
        };
        const qY = Math.max(.25, 1 - bY.distance / (6 * bY.r)),
          BY = bY.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [bY, lY, HY] of uF) IF(YY, QY, bY, qY * lY, HY)
        }), BY))
      }
      emitCloud(YY, QY, bY) {
        const {
          blast: lY,
          startMs: HY
        } = this.cloud, vY = bY - HY, [qY, BY, VY] = lY.at, yY = dF(lY.r);
        for (const pY of this.streams) {
          const {
            spec: bY
          } = pY;
          if (pY.left <= 0 || vY < bY.fromMs) continue;
          pY.budget += pY.rate * QY;
          const HY = Math.min(Math.floor(pY.budget), pY.left);
          if (HY < 1) continue;
          pY.budget -= HY, pY.left -= HY;
          const ZY = pY.particles ??= this.createStream(YY, bY, lY);
          if (bY === OF) {
            const YY = yY.stemHalfWidth;
            ZY.moveTo([qY, BY + 1, VY], [YY, 1, YY])
          } else if (bY === WF) {
            const YY = yY.capSpread * Math.min(1, (vY - bY.fromMs) / 3e3),
              QY = Math.sqrt(Math.random()),
              lY = 2 * Math.random() * Math.PI,
              HY = Math.cos(lY) * QY,
              pY = Math.sin(lY) * QY,
              fY = qY + HY * YY,
              CY = VY + pY * YY,
              oY = yY.capThick,
              FY = BY + yY.capHeight + oY * (1 - QY * QY) * 2;
            ZY.setDirections([.7 * HY, .05, .7 * pY], [HY, .2, pY]), ZY.moveTo([fY, FY, CY], [oY, oY, oY])
          } else {
            this.ringAngle += 2.39996;
            const YY = Math.cos(this.ringAngle),
              QY = Math.sin(this.ringAngle);
            ZY.setDirections([YY, .05, QY], [YY, .1, QY]), ZY.moveTo([qY + 2 * YY, BY + .5, VY + 2 * QY], [0, .5, 0])
          }
          ZY.emit(HY)
        }
      }
      createStream(YY, QY, bY) {
        const {
          r: lY
        } = bY, HY = Math.max(QY.life[0], lY / 25), vY = QY === tF ? [.9 * HY, HY] : QY.life, qY = dF(lY), BY = QY === tF ? 1 : qY.puffScale, VY = {
          texture: BF,
          capacity: QY.count + 4,
          minLifeTime: vY[0] / zF,
          maxLifeTime: vY[1] / zF,
          minSize: QY.size[0] * BY,
          maxSize: QY.size[1] * BY,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, QY.gravity * zF * zF, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: QY.from[0],
            maxColor: QY.from[1]
          }, {
            timeFraction: .6,
            minColor: NF(QY.from[0], QY.to[0]),
            maxColor: NF(QY.from[1], QY.to[1])
          }, {
            timeFraction: 1,
            minColor: QY.to[0],
            maxColor: QY.to[1]
          }],
          blendMode: QY.blend
        };
        if (QY === OF) {
          const YY = qY.capHeight / ((vY[0] + vY[1]) / 2);
          VY.minEmitPower = .9 * YY * zF, VY.maxEmitPower = 1.05 * YY * zF, VY.dir1 = [-.1, 1, -.1], VY.dir2 = [.1, 1, .1]
        } else QY === WF ? (VY.minEmitPower = 1.2, VY.maxEmitPower = 2, VY.dir1 = [-1, .05, -1], VY.dir2 = [1, .2, 1]) : (VY.minEmitPower = 39.583333333333336, VY.maxEmitPower = 41.66666666666667, VY.dir1 = [1, 0, 0], VY.dir2 = [1, 0, 0]);
        return YY.createParticles(VY, {
          pos: bY.at
        })
      }
      disposeCloud(YY) {
        for (const bY of this.streams) {
          var QY;
          null === (QY = bY.particles) || void 0 === QY || QY.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(YY)
      }
    }

    function NF(YY, QY) {
      return [(YY[0] + QY[0]) / 2, (YY[1] + QY[1]) / 2, (YY[2] + QY[2]) / 2, .75 * YY[3]]
    }

    function IF(YY, QY, bY, lY, HY) {
      try {
        YY.playSound(QY, bY, lY, HY)
      } catch (vY) {
        console.error(vY)
      }
    }
    const sF = {
        capacity: 720,
        perS: 100
      },
      nF = {
        capacity: 320,
        perS: 44
      };
    class MF {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(YY, QY) {
        this.zone = {
          centre: [...YY.centre],
          r: YY.r,
          band: YY.band ? [YY.band[0], YY.band[1]] : void 0
        }, this.endsAt = QY
      }
      stop() {
        this.zone = null
      }
      XZ(YY, QY) {
        const {
          baf2FalloutMs: bY,
          baf2FalloutAt: lY,
          baf2FalloutR: HY,
          baf2FalloutY: vY
        } = YY;
        bY > 0 && lY && void 0 !== HY ? this.start({
          centre: lY,
          r: HY,
          band: vY
        }, QY + bY) : this.stop()
      }
      perS(YY, QY, bY) {
        const lY = this.zone;
        if (!lY) return 0;
        const HY = this.endsAt - YY;
        return HY <= 0 ? (this.zone = null, 0) : lY.band && (QY[1] < lY.band[0] || QY[1] > lY.band[1]) || Math.hypot(QY[0] - lY.centre[0], QY[2] - lY.centre[2]) > lY.r ? 0 : bY.perS * Math.min(1, HY / 5e3)
      }
    }
    const aF = [5, 7],
      XF = [24, 8, 24],
      TF = .5,
      RF = 1 / .6,
      SF = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class JF {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pB.isMobile)();
        this.state = new MF, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(YY) {
          return YY ? nF : sF
        }(YY)
      }
      startFallout(YY, QY) {
        this.state.start(YY, QY)
      }
      stopFallout() {
        this.state.stop()
      }
      XZ(YY) {
        this.state.XZ(YY, performance.now())
      }
      onAfterRender(YY, QY) {
        var bY;
        const lY = performance.now(),
          HY = 0 === this.lastMs ? 0 : Math.min(lY - this.lastMs, 250) / 1e3;
        this.lastMs = lY;
        const vY = this.state.perS(lY, QY, this.tier);
        if (vY <= 0 || !YY.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + vY * HY, vY / 4);
        const qY = Math.floor(this.budget);
        if (qY < 1) return;
        this.budget -= qY;
        const BY = this.at;
        BY[0] = QY[0], BY[1] = QY[1] + 12, BY[2] = QY[2];
        const VY = null !== (bY = this.systems) && void 0 !== bY ? bY : this.create(YY, BY),
          yY = this.amounts;
        yY[0] = 0, yY[1] = 0;
        for (let pY = 0; pY < qY; pY++) yY[Math.random() < .3 ? 1 : 0]++;
        for (let pY = 0; pY < VY.length; pY++) yY[pY] > 0 && (VY[pY].moveTo(BY, XF), VY[pY].emit(yY[pY]))
      }
      dispose() {
        for (const QY of null !== (YY = this.systems) && void 0 !== YY ? YY : []) {
          var YY;
          QY.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(YY, QY) {
        return this.systems = SF.map((bY => {
          let {
            rgba: [lY, HY, vY, qY],
            share: BY
          } = bY;
          const VY = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * BY),
            minLifeTime: aF[0] / RF,
            maxLifeTime: aF[1] / RF,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [TF, -1, TF],
            colorGradients: [{
              timeFraction: 0,
              minColor: [lY, HY, vY, 0]
            }, {
              timeFraction: .15,
              minColor: [lY, HY, vY, qY]
            }, {
              timeFraction: .8,
              minColor: [lY, HY, vY, qY]
            }, {
              timeFraction: 1,
              minColor: [lY, HY, vY, 0]
            }],
            blendMode: fB.g.Standard
          };
          return YY.createParticles(VY, {
            pos: QY,
            half: XF
          })
        })), this.systems
      }
    }
    const kF = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Yx(YY) {
      const QY = /\|rot(\d)/.exec(YY);
      return kF[QY ? Number(QY[1]) : 1]
    }
    var Qx = bY(731),
      bx = bY(44706);
    const lx = new Set(Qx.r);

    function Hx(YY) {
      if (-2 !== YY.count) return null;
      const QY = SY(YY.item);
      return null !== QY && lx.has(QY) ? QY : null
    }

    function vx(YY) {
      const {
        width: QY,
        height: bY
      } = (0, bx.c)(YY).hitBoxDimensions;
      return .55 / Math.max(QY, bY)
    }

    function qx(YY, QY, bY) {
      if (!bY) return !1;
      const lY = YY[0] + .5 - QY[0],
        HY = YY[1] + .5 - QY[1],
        vY = YY[2] + .5 - QY[2];
      return lY * lY + HY * HY + vY * vY <= 576
    }

    function Bx(YY, QY) {
      return Math.atan2(YY[0], YY[2]) + Math.PI + QY
    }

    function Vx(YY, QY) {
      const bY = 2 * Math.PI;
      return (YY + bY * QY / 1e4) % bY
    }
    class yx {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = YY, this.now = QY, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = YY.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(YY, QY) {
        if (0 === this.farms.size) return;
        const bY = this.now(),
          lY = Number.isNaN(this.frameMs) ? 0 : Math.min(bY - this.frameMs, 100);
        this.frameMs = bY, bY - this.checkedMs >= 1e3 && (this.checkedMs = bY, this.check(YY, QY));
        for (const HY of this.farms.values()) HY.shown && HY.running && null !== HY.model && lY > 0 && (HY.spin = Vx(HY.spin, lY), HY.model.setPose(HY.feet, Bx(HY.front, HY.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const YY of this.farms.values()) this.drop(YY);
        this.farms.clear()
      }
      sync() {
        const YY = new Set;
        for (const QY of this.labels.list()) {
          const bY = Hx(QY);
          if (null === bY) continue;
          YY.add(QY.key);
          const lY = this.farms.get(QY.key);
          if ((null === lY || void 0 === lY ? void 0 : lY.mob) === bY) continue;
          lY && this.drop(lY);
          const [HY, vY, qY] = QY.pos;
          this.farms.set(QY.key, {
            pos: QY.pos,
            feet: [HY + .5, vY + 1, qY + .5],
            mob: bY,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [QY, bY] of this.farms) YY.has(QY) || (this.drop(bY), this.farms.delete(QY));
        this.checkedMs = -1 / 0
      }
      check(YY, QY) {
        for (const bY of this.farms.values()) {
          const [lY, HY, vY] = bY.pos, qY = fo(YY, bY.pos);
          null !== qY && Gb(qY) === sY && qx(bY.pos, QY, "Air" === fo(YY, [lY, HY + 1, vY])) ? (bY.running = qY.endsWith("|Running"), bY.front = Yx(qY), null === bY.model && (bY.model = YY.createMobModel(bY.mob, vx(bY.mob)), null === bY.model) || (bY.model.setPose(bY.feet, Bx(bY.front, bY.spin)), bY.shown || (bY.model.setVisible(!0), bY.shown = !0))) : (bY.shown && null !== bY.model && bY.model.setVisible(!1), bY.shown = !1)
        }
      }
      drop(YY) {
        var QY;
        null === (QY = YY.model) || void 0 === QY || QY.dispose(), YY.model = null, YY.shown = !1
      }
    }
    class px {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(YY) {
        var QY;
        this.island = YY.baf2ColIsland, this.islandSite = (QY = YY.baf2ColSite) && 8 === QY.length ? {
          spawnXZ: [QY[0], QY[1]],
          coreXZ: [QY[2], QY[3]],
          minXZ: [QY[4], QY[5]],
          maxXZ: [QY[6], QY[7]]
        } : null, this.views = YY.baf2ColList.map((YY => ({
          entry: pQ(YY)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(YY) {
        this.status = YY, this.emit()
      }
      onOpen(YY) {
        this.openHeld = YY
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
        return this.views.map((YY => YY.entry))
      }
      entryAtRoot(YY) {
        var QY;
        return null === (QY = this.views.find((QY => {
          let {
            entry: bY
          } = QY;
          return bY.focus[0] === YY[0] && bY.focus[1] === YY[1] + 1 && bY.focus[2] === YY[2]
        }))) || void 0 === QY ? void 0 : QY.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(YY, QY) {
        return oV(this.entries(), YY, QY)
      }
      lookSource() {
        return {
          handles: YY => bl(YY) >= 0 || ll(YY),
          line: (YY, QY) => this.lookLine(YY, QY),
          version: () => this.beamsVersion
        }
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const YY of this.listeners) YY()
      }
    }
    const Zx = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((YY => YY / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((YY => [YY, YY + 1, YY + 2, YY, YY + 2, YY + 3]))
    };

    function fx(YY, QY, bY, lY, HY, vY, qY) {
      let BY = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const VY = Math.cos(BY),
        yY = Math.sin(BY),
        pY = YY.positions.length / 3,
        {
          positions: ZY,
          indices: fY
        } = Zx;
      for (let CY = 0; CY < ZY.length; CY += 3) {
        const BY = ZY[CY] * HY,
          pY = ZY[CY + 2] * qY;
        YY.positions.push(QY + BY * VY + pY * yY, bY + ZY[CY + 1] * vY, lY - BY * yY + pY * VY)
      }
      for (const CY of fY) YY.indices.push(pY + CY)
    }

    function Cx(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return QY < 1 ? {
        rgb: YY,
        alpha: QY
      } : {
        rgb: YY,
        alpha: 1,
        opaque: !0
      }
    }
    class ox {
      constructor(YY, QY) {
        this.style = YY, this.perSource = QY, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(YY) {
        this.sources = YY, 0 === YY.length && (this.budget = 0)
      }
      AZ(YY, QY, bY) {
        const lY = this.sources.length;
        if (0 !== lY) {
          var HY, vY;
          this.budget = Math.min(this.budget + (HY = lY, vY = this.perSource, Math.min(HY * vY, hV) * QY), 2);
          for (let QY = 0; QY < lY && this.budget >= 1; QY++) {
            const QY = this.sources[this.cursor % lY];
            this.cursor = (this.cursor + 1) % lY;
            if (!(Math.max(Math.abs(QY.x - bY[0]), Math.abs(QY.y - bY[1]), Math.abs(QY.z - bY[2])) > 32)) return this.puff(YY, QY), void this.budget--
          }
        }
      }
      dispose() {
        var YY;
        null === (YY = this.particles) || void 0 === YY || YY.dispose(), this.particles = null, this.sources = []
      }
      puff(YY, QY) {
        let {
          x: bY,
          y: lY,
          z: HY,
          h: vY,
          faces: qY
        } = QY;
        const BY = function(YY, QY, bY, lY, HY) {
            const [vY, qY, BY] = HY[Math.floor(Math.random() * HY.length)], VY = .04, yY = (YY, QY, bY) => YY > 0 ? QY + bY + VY : YY < 0 ? QY - VY : QY + .1, pY = (YY, QY, bY) => YY > 0 ? QY + bY + VY : YY < 0 ? QY - VY : QY + bY - .1, ZY = [yY(vY, YY, 1), yY(qY, QY, lY), yY(BY, bY, 1)], fY = [pY(vY, YY, 1), pY(qY, QY, lY), pY(BY, bY, 1)];
            return {
              pos: [(ZY[0] + fY[0]) / 2, (ZY[1] + fY[1]) / 2, (ZY[2] + fY[2]) / 2],
              half: [(fY[0] - ZY[0]) / 2, (fY[1] - ZY[1]) / 2, (fY[2] - ZY[2]) / 2],
              out: [vY, qY, BY]
            }
          }(bY, lY, HY, vY, qY),
          {
            style: VY
          } = this,
          yY = this.particles ??= YY.createParticles(yF(VY, Math.ceil(VY.count * hV * VY.life[1]) + 4), BY);
        yY.moveTo(BY.pos, BY.half);
        const [pY, ZY, fY] = BY.out, CY = VY.spread;
        yY.setDirections([pY - CY, .6 + ZY, fY - CY], [pY + CY, 1 + ZY, fY + CY]), yY.emit(VY.count)
      }
    }
    const Fx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class xx {
      constructor() {
        this.green = new ox(dV.green, jV), this.pink = new ox(dV.pink, cV), this.colliders = [], this.lastMs = 0
      }
      setSources(YY) {
        this.colliders = YY;
        const QY = [],
          bY = [];
        for (const lY of YY) {
          const [YY, HY, vY] = lY.focus;
          QY.push({
            x: YY,
            y: HY - 1,
            z: vY,
            h: 2,
            faces: Fx
          });
          for (let QY = 0; QY < 4; QY++) {
            if (!lY.live[QY]) continue;
            const [YY, HY, vY] = ql(lY.focus, QY, Rb.LASER_D), [qY, , BY] = vl[QY], VY = Fx.filter((YY => YY[0] !== qY || YY[2] !== BY || 0 !== YY[1]));
            bY.push({
              x: YY,
              y: HY,
              z: vY,
              h: 1,
              faces: VY
            })
          }
        }
        this.green.setSources(QY), this.pink.setSources(bY)
      }
      onAfterRender(YY) {
        const QY = performance.now(),
          bY = 0 === this.lastMs ? 0 : Math.min(QY - this.lastMs, 250) / 1e3;
        if (this.lastMs = QY, 0 === this.colliders.length || !YY.particlesEnabled()) return;
        const lY = YY.getCameraPosition();
        this.green.AZ(YY, bY, lY), this.pink.AZ(YY, bY, lY)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Kx = 1.04,
      ex = Cx([1, 120 / 255, 220 / 255]),
      Dx = Cx([1, .25, .25], .35);
    class Gx {
      constructor(YY) {
        this.store = YY, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new xx
      }
      onAfterRender(YY) {
        this.store.version() !== this.builtVersion && this.rebuild(YY);
        const QY = performance.now();
        for (const bY of this.beams) {
          const lY = 1 + .35 * Math.sin(QY / 700 * Math.PI * 2 + bY.phase);
          YY.setGameMesh(bY.mesh, {
            scale: [bY.alongX ? 1 : lY, lY, bY.alongX ? lY : 1]
          })
        }
        this.glow.onAfterRender(YY)
      }
      dispose(YY) {
        this.clear(YY), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(YY) {
        this.clear(YY), this.builtVersion = this.store.version();
        const QY = [];
        for (const {
            entry: bY
          }
          of this.store.colliders()) bY.on && bY.live.some(Boolean) && (this.addBeams(YY, bY), QY.push(bY)), bY.blockers.length > 0 && this.addMarkers(YY, bY);
        this.glow.setSources(QY)
      }
      addBeams(YY, QY) {
        const [bY, lY, HY] = QY.focus, vY = rV - .25, qY = (.25 + rV) / 2;
        for (let BY = 0; BY < 4; BY++) {
          if (!QY.live[BY]) continue;
          const [VY, , yY] = vl[BY], pY = 0 !== VY, ZY = {
            positions: [],
            indices: []
          };
          fx(ZY, 0, 0, 0, pY ? vY : .2, .2, pY ? .2 : vY);
          const fY = [bY + .5 + VY * qY, lY + .5, HY + .5 + yY * qY],
            CY = YY.createGameMesh(ZY, ex, fY);
          this.meshes.push(CY), this.beams.push({
            mesh: CY,
            alongX: pY,
            phase: BY * Math.PI / 2
          })
        }
      }
      addMarkers(YY, QY) {
        const bY = QY.blockers[0],
          lY = {
            positions: [],
            indices: []
          };
        for (const [HY, vY, qY] of QY.blockers) fx(lY, HY - bY[0] + .5, vY - bY[1] + .5, qY - bY[2] + .5, Kx, Kx, Kx);
        this.meshes.push(YY.createGameMesh(lY, Dx, bY))
      }
      clear(YY) {
        for (const QY of this.meshes) YY.disposeGameMesh(QY);
        this.meshes = [], this.beams = []
      }
    }
    const Ax = [.56, .83, 1],
      Lx = [1, .73, .08],
      mx = [1, .25, .25],
      Px = [.85, .85, .85],
      rx = [.3, .45, .6];

    function jx(YY, QY, bY, lY) {
      let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const qY = HY / 2,
        BY = HY + vY;
      for (const VY of [-qY, qY])
        for (const HY of [-qY, qY]) fx(YY, QY, bY + VY, lY + HY, BY, vY, vY), fx(YY, QY + VY, bY, lY + HY, vY, BY, vY), fx(YY, QY + VY, bY + HY, lY, vY, vY, BY)
    }

    function cx(YY) {
      return QY => YY.isBlockInLoadedChunk(QY[0], QY[1], QY[2]) && 0 === YY.getBlockId(QY[0], QY[1], QY[2])
    }

    function hx(YY) {
      return YY.map((YY => {
        let {
          free: QY,
          blocked: bY,
          gaps: lY,
          supports: HY
        } = YY;
        return `${QY.join(";")}|${bY.join(";")}|${lY.join(";")}|${HY.join(";")}`
      })).join("/")
    }

    function wx(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const vY = QY[0],
        qY = {
          positions: [],
          indices: []
        };
      for (const [BY, VY, yY] of QY) jx(qY, BY - vY[0] + .5, VY - vY[1] + .5, yY - vY[2] + .5, lY, HY);
      return YY.createGameMesh(qY, bY, vY)
    }
    class dx {
      constructor(YY) {
        this.store = YY, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(YY, QY, bY) {
        var lY;
        const HY = null === (lY = YY.wR(QY)) || void 0 === lY ? void 0 : lY.name;
        if (HY !== Jb && HY !== Sb) return void("" !== this.shownKey && this.show(YY, "", []));
        const vY = performance.now();
        if (vY - this.lastCheckMs >= 200 && (this.lastCheckMs = vY, HY === Jb ? this.check(YY, bY) : this.preview(YY, bY)), this.pulses.length > 0) {
          const QY = 1 + .12 * Math.sin(vY / 1e3 * 1.25 * Math.PI * 2),
            bY = [QY, QY, QY];
          for (const lY of this.pulses) YY.setGameMesh(lY, {
            scale: bY
          })
        }
      }
      dispose(YY) {
        this.clear(YY), this.shownKey = ""
      }
      check(YY, QY) {
        const bY = cx(YY),
          lY = [];
        for (const {
            entry: vY
          }
          of this.store.colliders()) {
          vY.focus.every(((YY, bY) => Math.abs(YY + .5 - QY[bY]) <= Rb.GHOST_REACH)) && lY.push(PV(vY, bY))
        }
        const HY = hx(lY);
        HY !== this.shownKey && this.show(YY, HY, lY)
      }
      preview(YY, QY) {
        const bY = YY.getTargetedBlock(),
          lY = bY ? [bY.pC[0], bY.pC[1], bY.pC[2]] : null,
          HY = null !== lY && lY.every(((YY, bY) => Math.abs(YY + .5 - QY[bY]) <= 8)),
          vY = this.store.site(),
          qY = HY && vY ? function(YY, QY, bY) {
            const lY = Hl(YY);
            if (!lY.every(QY)) return null;
            const HY = yl(YY, bY);
            return {
              column: lY,
              spots: PV({
                focus: lY[1],
                lasers: [!1, !1, !1, !1],
                open: HY,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, QY),
              fits: HY.filter(Boolean).length >= Rb.MIN_SPOTS
            }
          }(lY, cx(YY), vY) : null,
          BY = qY ? [qY.spots] : [],
          VY = qY ? `preview ${lY.join(",")}|${qY.fits}|${hx(BY)}` : "";
        var yY, pY;
        VY !== this.shownKey && this.show(YY, VY, BY, null !== (yY = null === qY || void 0 === qY ? void 0 : qY.column) && void 0 !== yY ? yY : [], null === (pY = null === qY || void 0 === qY ? void 0 : qY.fits) || void 0 === pY || pY)
      }
      show(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          HY = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(YY), this.shownKey = QY, lY.length > 0 && this.meshes.push(wx(YY, lY, Cx(HY ? Px : mx)));
        for (const {
            free: vY,
            blocked: qY,
            gaps: BY,
            supports: VY
          }
          of bY) {
          for (const [QY, bY, lY] of vY) {
            const HY = {
              positions: [],
              indices: []
            };
            jx(HY, 0, 0, 0);
            const vY = YY.createGameMesh(HY, Cx(Ax), [QY + .5, bY + .5, lY + .5]);
            this.meshes.push(vY), this.pulses.push(vY)
          }
          qY.length > 0 && this.meshes.push(wx(YY, qY, Cx(Lx))), BY.length > 0 && this.meshes.push(wx(YY, BY, Cx(mx), 1.06, .07)), VY.length > 0 && this.meshes.push(wx(YY, VY, Cx(rx)))
        }
      }
      clear(YY) {
        for (const QY of this.meshes) YY.disposeGameMesh(QY);
        this.meshes = [], this.pulses = []
      }
    }
    class gx {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(YY) {
        if (!YY.baf2TermOpen) return !1;
        YY.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [QY, bY] of YY.baf2TermItems) bY > 0 ? this.stored.set(QY, bY) : this.stored.delete(QY);
        if (YY.baf2TermHeld && (this.held = new Map(YY.baf2TermHeld)), this.pending = this.pending.filter((QY => QY.seq > YY.baf2TermAcked)), this.silos = YY.baf2TermSilos, this.readOnly = YY.baf2TermReadOnly, this.pocket = !0 === YY.baf2TermPocket, YY.baf2TermReset) this.resort();
        else {
          const YY = new Set(this.order);
          for (const QY of this.stored.keys()) YY.has(QY) || this.order.push(QY)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((YY, QY) => this.amount(QY) - this.amount(YY) || YY.localeCompare(QY))), this.changed()
      }
      take(YY, QY) {
        const bY = BQ(YY, this.amount(QY));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: QY,
          amount: bY,
          put: !1
        }), this.recents = [QY, ...this.recents.filter((YY => YY !== QY))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: YY,
          baf2TerminalItem: QY
        }
      }
      put(YY, QY) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: QY,
          amount: BQ(YY, this.heldAmount(QY)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: YY,
          baf2TerminalItem: QY
        }
      }
      putAll() {
        this.seq++;
        for (const YY of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: YY,
          amount: this.heldAmount(YY),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(YY) {
        var QY;
        let bY = null !== (QY = this.stored.get(YY)) && void 0 !== QY ? QY : 0;
        for (const lY of this.pending) lY.item === YY && (bY += lY.put ? lY.amount : -lY.amount);
        return Math.max(0, bY)
      }
      heldAmount(YY) {
        var QY;
        let bY = null !== (QY = this.held.get(YY)) && void 0 !== QY ? QY : 0;
        for (const lY of this.pending) lY.put && lY.item === YY && (bY -= lY.amount);
        return Math.max(0, bY)
      }
      heldItems() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((QY => QY === YY || this.heldAmount(QY) > 0))
      }
      items() {
        return this.order.filter((YY => this.amount(YY) > 0))
      }
      recent() {
        return this.recents.filter((YY => this.amount(YY) > 0))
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
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      changed() {
        this.version++;
        for (const YY of this.listeners) YY()
      }
    }
    var zx = bY(44676);
    const ix = {
      isBlock: YY => void 0 !== cY.f[YY],
      harvestType: YY => {
        var QY;
        return null === (QY = cY.f[YY]) || void 0 === QY ? void 0 : QY.harvestType
      },
      harvestLevel: YY => {
        var QY;
        return null === (QY = cY.f[YY]) || void 0 === QY ? void 0 : QY.harvestLevel
      },
      dropsNothing: YY => {
        var QY;
        return null === (null === (QY = cY.f[YY]) || void 0 === QY ? void 0 : QY.drops)
      },
      displayName: YY => {
        var QY;
        return null === (QY = hq.n[YY]) || void 0 === QY ? void 0 : QY.displayName
      },
      description: YY => {
        var QY;
        return null === (QY = hq.n[YY]) || void 0 === QY ? void 0 : QY.description
      },
      harvests: YY => {
        var QY;
        return null === (QY = hq.n[YY]) || void 0 === QY ? void 0 : QY.harvests
      },
      level: YY => {
        var QY;
        return null === (QY = hq.n[YY]) || void 0 === QY ? void 0 : QY.level
      }
    };

    function ux(YY, QY, bY) {
      return function(YY, QY, bY, lY) {
        var HY, vY;
        const qY = QY.split("|")[0],
          BY = YY.isBlock(QY) ? QY : YY.isBlock(qY) ? qY : null;
        if (null === BY || "rock" !== YY.harvestType(BY) || YY.dropsNothing(BY) && !rl.has(qY)) return null;
        const VY = bY && "rock" === YY.harvests(bY) ? null !== (HY = YY.level(bY)) && void 0 !== HY ? HY : 0 : null,
          yY = null !== (vY = null !== lY && void 0 !== lY ? lY : YY.harvestLevel(BY)) && void 0 !== vY ? vY : 0;
        return (null !== VY ? yY <= VY : 0 === YY.harvestLevel(BY)) ? null : xl(YY, yY)
      }(ix, YY, QY, bY)
    }

    function Ox(YY, QY) {
      return function(YY, QY, bY) {
        if (QY === Fl[0]) return [(0, IY.yd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, IY.C.whiteUiText)];
        const lY = bY.split("|")[0],
          HY = YY.isBlock(lY) ? YY.displayName(lY) : void 0,
          vY = "string" === typeof HY ? HY : HY && "translationKey" in HY ? `$t(${HY.translationKey})` : lY;
        return [(0, IY.yd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: vY
          }
        }, IY.C.whiteUiText), (0, IY.yd)({
          translationKey: `item:${(0,IY.Ud)(QY)}`
        }, IY.C.yellowUiText)]
      }(ix, YY, QY)
    }
    const Wx = "buildAFactory2Game:";
    const tx = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ex(YY) {
      return YY.endsWith(" Ore")
    }
    const Ux = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Nx = [],
      Ix = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Ux,
        plan: null,
        atomic: Nx
      },
      sx = "buildAFactory2Game:",
      nx = new Set(["Splitter", "Sorting Gate"]),
      Mx = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class ax {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = YY, this.planAt = QY, this.tierOf = bY, this.yq = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Ix, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(YY, QY, bY) {
        var lY, HY, vY;
        let qY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const BY = null !== (lY = null === (HY = YY.wR(QY)) || void 0 === HY ? void 0 : HY.name) && void 0 !== lY ? lY : null,
          VY = YY.isPlayerCrouching(QY),
          yY = 0 === bY ? null : this.resolve(YY, bY),
          pY = null !== yY && null !== qY && nx.has(yY.rootName) && function(YY, QY) {
            return Mx.some((bY => {
              let [lY, HY] = bY;
              const vY = YY.getBlockId(QY[0] + lY, QY[1], QY[2] + HY);
              return 0 !== vY && "Express Belt" === YY.getMetaInfo(vY).rootName
            }))
          }(YY, qY),
          ZY = this.updatePlan(0 === bY ? null : qY),
          fY = this.tierOf(),
          CY = null === qY ? null : (0, zx.h)(bY),
          oY = null !== CY && null !== qY && (0, zx.l)(function(YY) {
            return (QY, bY, lY) => YY.getBlockId(QY, bY, lY)
          }(YY), qY[0], qY[1], qY[2], CY),
          FY = this.readAfloat(YY, bY, qY);
        if (bY === this.yq && oY === this.missesMaker && FY === this.afloat && BY === this.held && VY === this.crouching && pY === this.express && fY === this.tier && !ZY && (!this.targetsLive || !this.liveMoved(qY))) return;
        this.yq = bY, this.missesMaker = oY, this.afloat = FY, this.held = BY, this.crouching = VY, this.express = pY;
        const xY = pY && yY ? function(YY) {
          if (null === YY.info) return null;
          return YY.express ??= {
            ...YY.info,
            detail: `${sx}lookKeepsUpExpress`,
            detailItem: null
          }, YY.express
        }(yY) : null !== yY && oY && null !== CY ? this.besideMaker(yY, bY, CY) : null !== yY && FY ? this.hanging(yY) : null !== (vY = null === yY || void 0 === yY ? void 0 : yY.info) && void 0 !== vY ? vY : null;
        this.tier = fY;
        const KY = yY && xY ? function(YY, QY) {
          var bY, lY;
          const HY = cY.f[YY];
          if (!YY.endsWith(" Ore") || "rock" !== (null === HY || void 0 === HY ? void 0 : HY.harvestType) || 0 === HY.harvestLevel) return null;
          const vY = null !== (bY = HY.harvestLevel) && void 0 !== bY ? bY : 0,
            qY = QY ? hq.n[QY] : void 0;
          if ("rock" === (null === qY || void 0 === qY ? void 0 : qY.harvests) && (null !== (lY = qY.level) && void 0 !== lY ? lY : 0) >= vY) return null;
          const BY = (VY = vY, xl(ix, VY));
          var VY;
          if (null === BY) return null;
          const yY = (0, IH.e)(BY),
            pY = /^[AEIOU]/.test(BY) ? "An" : "";
          if ("rock" === (null === qY || void 0 === qY ? void 0 : qY.harvests) && QY) return {
            key: `${sx}lookToolTooWeak${pY}`,
            held: (0, IH.e)(QY),
            needed: yY
          };
          return {
            key: BY === Fl[0] ? `${sx}lookNeedAnyPickaxe` : `${sx}lookNeedPickaxe${pY}`,
            held: null,
            needed: yY
          }
        }(yY.rootName, BY) : null;
        this.targetsLive = !0 === (null === yY || void 0 === yY ? void 0 : yY.live) && null !== qY;
        let eY = null;
        this.targetsLive && yY && qY && this.live && (this.livePos[0] = qY[0], this.livePos[1] = qY[1], this.livePos[2] = qY[2], this.liveVersion = this.live.version(), eY = this.live.line(yY.rootName, qY));
        const DY = null === xY ? Ux : function(YY, QY, bY) {
            const lY = function(YY, QY, bY) {
              const lY = Lb(YY);
              if (null === lY) return null;
              const HY = `${Wx}lookPortMode_${lY}`,
                vY = hl(QY);
              if (vY && bY) return {
                mode: null,
                detail: HY,
                next: `${Wx}lookWrenchPickUp`,
                nextState: null
              };
              const qY = mb(YY),
                BY = null === qY ? null : Lb(qY);
              return null === BY ? {
                mode: null,
                detail: HY,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: HY,
                next: vY ? `${Wx}lookWrenchNext` : `${Wx}lookPortWrench`,
                nextState: `${Wx}lookPortState_${BY}`
              }
            }(YY, QY, bY);
            if (null !== lY) return lY;
            const HY = sl(YY, QY, bY);
            return null === HY.mode && null === HY.next ? Ux : HY
          }(YY.blockIdToBlockName(bY), BY, VY),
          GY = this.plan,
          AY = yY && xY ? this.rowsOf(yY.rootName, fY) : Nx,
          LY = this.snapshot;
        if (!(null === xY ? !LY.visible : LY.visible && xY === LY.info && (mY = KY, PY = LY.tool, mY === PY || null !== mY && null !== PY && mY.key === PY.key && mY.held === PY.held && mY.needed === PY.needed) && function(YY, QY) {
            return YY === QY || null !== YY && null !== QY && YY.key === QY.key && JSON.stringify([YY.params, YY.keys]) === JSON.stringify([QY.params, QY.keys])
          }(eY, LY.live) && function(YY, QY) {
            return YY.mode === QY.mode && YY.detail === QY.detail && YY.next === QY.next && YY.nextState === QY.nextState
          }(DY, LY.wrench) && mo(GY, LY.plan) && AY === LY.atomic)) {
          var mY, PY;
          this.snapshot = null === xY ? {
            ...LY,
            visible: !1
          } : {
            info: xY,
            visible: !0,
            tool: KY,
            live: eY,
            wrench: DY,
            plan: GY,
            atomic: AY
          };
          for (const YY of this.listeners) YY()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Ix, this.yq = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(YY, QY, bY) {
        if (null === bY || 0 === QY || !BY() || !Ex(this.resolve(YY, QY).rootName)) return !1;
        const lY = `${bY[0]},${bY[1]},${bY[2]},${QY}`,
          HY = performance.now();
        return lY === this.afloatKey && HY - this.afloatAt < Xx ? this.afloat : (this.afloatKey = lY, this.afloatAt = HY, function(YY, QY) {
          for (const [bY, lY, HY] of tx) {
            const vY = QY(YY[0] + bY, YY[1] + lY, YY[2] + HY);
            if (void 0 === vY || null !== vY && !Ex(vY)) return !1
          }
          return !0
        }(bY, ((QY, bY, lY) => function(YY, QY, bY, lY) {
          if (!YY.isBlockInLoadedChunk(QY, bY, lY)) return;
          const HY = YY.getBlockId(QY, bY, lY);
          return 0 === HY ? null : YY.getMetaInfo(HY).rootName
        }(YY, QY, bY, lY))))
      }
      liveMoved(YY) {
        var QY;
        const {
          livePos: bY
        } = this;
        return null === YY || YY[0] !== bY[0] || YY[1] !== bY[1] || YY[2] !== bY[2] || (null === (QY = this.live) || void 0 === QY ? void 0 : QY.version()) !== this.liveVersion
      }
      updatePlan(YY) {
        const QY = null === YY ? "" : YY.join(","),
          bY = performance.now();
        if (QY === this.planPos && bY - this.planMs < 250) return !1;
        this.planPos = QY, this.planMs = bY;
        const lY = null === YY ? null : this.planAt([YY[0], YY[1], YY[2]]),
          HY = !mo(lY, this.plan);
        return this.plan = lY, HY
      }
      besideMaker(YY, QY, bY) {
        let {
          info: lY
        } = YY;
        if (null === lY) return null;
        let HY = this.besideMakerById.get(QY);
        if (void 0 === HY) {
          const YY = "cryo" === bY ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          HY = {
            ...lY,
            detail: `${sx}${YY}`,
            detailItem: null
          }, this.besideMakerById.set(QY, HY)
        }
        return HY
      }
      hanging(YY) {
        let {
          info: QY,
          rootName: bY
        } = YY;
        if (null === QY) return null;
        let lY = this.afloatByRoot.get(bY);
        return void 0 === lY && (lY = {
          ...QY,
          detail: `${sx}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(bY, lY)), lY
      }
      rowsOf(YY, QY) {
        if (null === QY) return Nx;
        const bY = `${YY}|${QY}`;
        let lY = this.rowsByKey.get(bY);
        if (void 0 === lY) {
          const HY = function(YY, QY) {
            var bY;
            if (!(YY in mQ)) return [];
            const lY = null !== (bY = PQ[YY]) && void 0 !== bY ? bY : [],
              HY = new Map;
            for (const qY of Pv(YY, QY))
              if ((lY.includes(qY) || mv(qY.output) && Av(qY.output) > lQ(YY)) && Av(qY.output) <= QY) {
                var vY;
                const YY = null !== (vY = HY.get(qY.output)) && void 0 !== vY ? vY : [];
                YY.push(qY.input), HY.set(qY.output, YY)
              } return jv([...HY], (YY => {
              let [QY] = YY;
              return -Av(QY)
            })).map((YY => {
              let [QY, bY] = YY;
              return {
                output: QY,
                inputs: bY
              }
            }))
          }(YY, QY);
          lY = HY.length > 0 ? HY : Nx, this.rowsByKey.set(bY, lY)
        }
        return lY
      }
      resolve(YY, QY) {
        const {
          rootId: bY,
          rootName: lY
        } = YY.getMetaInfo(QY), HY = (0, Hb.l)(lY) ? QY : bY;
        let vY = this.byRootId.get(HY);
        const qY = BY();
        if (void 0 === vY || vY.nuclear !== qY) {
          var VY;
          const bY = function(YY) {
            return ml(ix, YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY)
          }(lY, YY.blockIdToBlockName(QY));
          vY = {
            info: bY,
            rootName: lY,
            live: null !== bY && !0 === (null === (VY = this.live) || void 0 === VY ? void 0 : VY.handles(lY)),
            nuclear: qY
          }, this.byRootId.set(HY, vY)
        }
        return vY
      }
    }
    const Xx = 500;
    var Tx = bY(38720);
    const Rx = (0, lY.memo)((function(YY) {
        var QY, bY;
        let {
          store: HY
        } = YY;
        const {
          t: vY
        } = (0, CH.B)(), [qY, BY] = (0, lY.useState)(null), {
          top: VY
        } = (0, Tx.N)(qY), [yY, pY] = (0, lY.useState)((() => HY.get()));
        (0, lY.useEffect)((() => (pY(HY.get()), HY.subscribe((() => {
          pY(HY.get())
        })))), [HY]);
        const ZY = null !== yY.info;
        (0, lY.useEffect)((() => {
          if (null === VY || !ZY) return;
          const YY = document.documentElement;
          return YY.style.setProperty("--baf2-look-target-top", `${VY}px`), () => {
            YY.style.removeProperty("--baf2-look-target-top")
          }
        }), [VY, ZY]);
        const {
          isTouchScreen: fY
        } = (0, HH.o)(["isTouchScreen"]), CY = (0, qH.h)().length > 0, {
          info: oY,
          tool: FY,
          live: xY,
          wrench: KY,
          atomic: eY
        } = yY, DY = yY.visible && !CY;
        if (null === oY) return null;
        const GY = null !== KY.detail ? vY(KY.detail) : null !== (QY = yY.plan) && void 0 !== QY && QY.ctrl ? vY("buildAFactory2Game:lookPlanCtrl") : null !== oY.detail ? vY(oY.detail, null === oY.detailItem ? void 0 : {
          item: vY(oY.detailItem)
        }) : null;
        return (0, Vv.jsxs)("div", {
          ref: BY,
          className: yH()("Baf2LookTarget", {
            Visible: DY
          }),
          style: null === VY ? void 0 : {
            top: VY
          },
          "aria-hidden": !DY,
          children: [(0, Vv.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: vY(oY.name)
          }), null !== yY.plan && (0, Vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vY(yY.plan.key, {
              kind: vY(yY.plan.kindKey),
              w: String(yY.plan.w),
              h: String(yY.plan.h),
              d: String(yY.plan.d),
              count: String(yY.plan.count)
            })
          }), void 0 !== (null === (bY = yY.plan) || void 0 === bY ? void 0 : bY.why) && (0, Vv.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: vY(yY.plan.why)
          }), null !== KY.mode && (0, Vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vY(KY.mode)
          }), null !== FY ? (0, Vv.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: vY(FY.key, {
              item: vY(FY.needed),
              held: null === FY.held ? "" : vY(FY.held)
            })
          }) : null !== xY ? (0, Vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vY(xY.key, gV(vY, xY))
          }) : null !== GY && (0, Vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: GY
          }), eY.length > 0 && (0, Vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vY("buildAFactory2Game:lookAtomicRecipes", {
              list: eY.map((YY => {
                let {
                  output: QY,
                  inputs: bY
                } = YY;
                const lY = bY.length > 1 ? ` ${vY("buildAFactory2Game:recipeMore",{count:String(bY.length-1)})}` : "";
                return `${vY((0,IH.e)(bY[0]))}${lY} \u2192 ${vY((0,IH.e)(QY))}`
              })).join(", ")
            })
          }), null !== KY.next && (0, Vv.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: vY(KY.next, {
              state: null === KY.nextState ? "" : vY(KY.nextState),
              use: vY(fY ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Sx = [],
      Jx = [
        [0, -1, 0]
      ];

    function kx(YY) {
      const QY = [YY];
      for (let bY = 1; bY <= 4; bY++) bY > 1 && QY.push(`${YY}|meta|rot${bY}`), QY.push(`${YY}|meta|rot${bY}|Running`);
      return QY
    }

    function YK(YY, QY) {
      return [Math.floor(YY[0] / QY), Math.floor(YY[1] / QY), Math.floor(YY[2] / QY)]
    }

    function QK(YY, QY, bY) {
      return `${YY},${QY},${bY}`
    }

    function bK(YY) {
      const QY = YY.split("|")[0];
      if (!kQ(QY)) return Sx;
      const bY = mQ[QY];
      if (nQ(bY)) return Jx;
      const lY = Yx(YY);
      return MQ(bY) ? [
        [-lY[0], -lY[1], -lY[2]]
      ] : pH(bY) ? function(YY, QY) {
        const bY = YY[0] - 2 * QY[0],
          lY = YY[2] - 2 * QY[2],
          HY = [];
        for (let vY = -1; vY <= 1; vY++)
          for (let QY = -1; QY <= 1; QY++) HY.push([bY + vY, YY[1], lY + QY]);
        return HY
      }([0, 0, 0], lY) : Sx
    }
    const lK = [.5, .5, .5],
      HK = [.2, .8, .3],
      vK = [.45, 1, .5];
    class qK {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(YY) {
        this.indexed = !0;
        for (const QY of KQ)
          for (const bY of kx(QY)) {
            const QY = YY.blockNameToBlockId(bY, !0),
              lY = bK(bY);
            null !== QY && lY.length > 0 && (this.offsetsList.push(lY), this.offsetsIndexById[QY] = this.offsetsList.length)
          }
      }
      onAfterRender(YY, QY) {
        this.indexed || this.index(YY);
        const bY = performance.now();
        if (bY - this.lastCheckMs < 100) return;
        this.lastCheckMs = bY, this.checks++;
        const lY = aC.f.ZZ,
          [HY, vY, qY] = YK(QY, lY);
        let BY = !1;
        const VY = [];
        let yY = 0;
        for (let pY = HY - 2; pY <= HY + 2; pY++)
          for (let QY = vY - 1; QY <= vY + 1; QY++)
            for (let HY = qY - 2; HY <= qY + 2; HY++) {
              const vY = yY++,
                qY = QK(pY, QY, HY),
                ZY = YY.getChunkVersion(pY, QY, HY);
              let fY = this.chunks.get(qY);
              null !== ZY ? (fY || (fY = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(qY, fY)), fY.seenAt = this.checks, fY.checkedVersion !== ZY && (fY.checkedVersion = ZY, BY = !0), fY.scannedVersion !== ZY && bY - fY.scannedAt >= 500 && VY.push({
                slot: vY,
                entry: fY,
                origin: [pY * lY, QY * lY, HY * lY]
              })) : (BY ||= void 0 !== fY, this.chunks.delete(qY))
            }
        this.scanDue(YY, VY) && (BY = !0);
        for (const [pY, ZY] of this.chunks) ZY.seenAt !== this.checks && (BY ||= ZY.machines.length > 0, this.chunks.delete(pY));
        for (const pY of this.chunks.values())
          for (const [QY, bY, lY] of pY.cellChunks)(Math.abs(QY - HY) > 2 || Math.abs(bY - vY) > 1 || Math.abs(lY - qY) > 2) && this.watchCellChunk(YY, QY, bY, lY) && (BY = !0);
        for (const [pY, ZY] of this.cellChunks) ZY.seenAt !== this.checks && this.cellChunks.delete(pY);
        BY && this.refresh(YY)
      }
      dispose(YY) {
        this.clearMeshes(YY), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(YY, QY) {
        const bY = Math.max(QY.findIndex((YY => {
          let {
            slot: QY
          } = YY;
          return QY >= this.scanFrom
        })), 0);
        let lY = 96;
        for (let HY = 0; HY < QY.length; HY++) {
          const {
            slot: vY,
            entry: qY,
            origin: BY
          } = QY[(bY + HY) % QY.length];
          if (lY -= this.scan(YY, qY, BY), lY <= 0) {
            this.scanFrom = vY + 1;
            break
          }
        }
        return QY.length > 0
      }
      scan(YY, QY, bY) {
        let [lY, HY, vY] = bY;
        const qY = aC.f.ZZ,
          BY = this.hits;
        BY.length = 0;
        const VY = YY.scanBlocks(lY, HY, vY, lY + qY, HY + qY, vY + qY, this.offsetsIndexById, BY),
          yY = [];
        for (let pY = 0; pY < BY.length; pY += 4) yY.push({
          pos: [BY[pY], BY[pY + 1], BY[pY + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[BY[pY + 3]] - 1]
        });
        return QY.machines = yY, QY.cellChunks = function(YY, QY) {
          const bY = new Set,
            lY = [];
          for (const {
              pos: HY,
              offsets: vY
            }
            of YY)
            for (const [YY, qY, BY] of vY) {
              const vY = YK([HY[0] + YY, HY[1] + qY, HY[2] + BY], QY),
                VY = QK(...vY);
              bY.has(VY) || (bY.add(VY), lY.push(vY))
            }
          return lY
        }(yY, qY), QY.scannedVersion = QY.checkedVersion, QY.scannedAt = performance.now(), Math.max(VY, 1)
      }
      watchCellChunk(YY, QY, bY, lY) {
        const HY = QK(QY, bY, lY),
          vY = YY.getChunkVersion(QY, bY, lY),
          qY = this.cellChunks.get(HY);
        return null === vY ? this.cellChunks.delete(HY) : (null === qY || void 0 === qY ? void 0 : qY.version) === vY ? (qY.seenAt = this.checks, !1) : (this.cellChunks.set(HY, {
          version: vY,
          seenAt: this.checks
        }), !0)
      }
      refresh(YY) {
        const QY = function(YY, QY) {
            const bY = new Set,
              lY = [];
            for (const {
                pos: HY,
                offsets: vY
              }
              of YY)
              for (const [YY, qY, BY] of vY) {
                const vY = HY[0] + YY,
                  VY = HY[1] + qY,
                  yY = HY[2] + BY,
                  pY = `${vY},${VY},${yY}`;
                bY.has(pY) || (bY.add(pY), QY(vY, VY, yY) && lY.push([vY, VY, yY]))
              }
            return lY
          }([...this.chunks.values()].flatMap((YY => YY.machines)), ((QY, bY, lY) => YY.isBlockInLoadedChunk(QY, bY, lY) && 0 === YY.getBlockId(QY, bY, lY))),
          bY = QY.join(";");
        bY !== this.shownKey && (this.shownKey = bY, this.clearMeshes(YY), QY.length > 0 && (this.meshes = [this.build(YY, QY, !1), this.build(YY, QY, !0)]))
      }
      build(YY, QY, bY) {
        const lY = QY[0],
          HY = [],
          vY = [];
        for (const [qY, BY, VY] of QY)(0, XC.d)(HY, vY, [qY - lY[0] + .5, BY - lY[1] + .5, VY - lY[2] + .5], lK, bY);
        return YY.createGameMesh({
          positions: HY,
          indices: vY
        }, {
          rgb: bY ? vK : HK,
          alpha: .4
        }, lY)
      }
      clearMeshes(YY) {
        for (const QY of this.meshes) YY.disposeGameMesh(QY);
        this.meshes = []
      }
    }
    const BK = 1 / .6,
      VK = 200,
      yK = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      pK = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      ZK = 2 * Math.PI / 3;
    class fK {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yK;
        this.style = YY, this.particles = null, this.points = new Float32Array(800), this.budget = VK, this.lastMs = 0
      }
      static blade() {
        return new fK(pK)
      }
      XZ(YY, QY) {
        const bY = Math.min(QY.arcStruck, QY.arcPoints.length);
        this.draw(YY, [QY.arcFrom, ...QY.arcPoints], QY.arcPoints.slice(0, bY))
      }
      onBlade(YY, QY) {
        const [bY, lY, HY] = QY.bladeCentre, [vY, qY] = QY.bladeFacing, BY = bY - 1.5 * vY, VY = HY - 1.5 * qY, yY = Math.atan2(qY, vY), pY = [];
        for (let ZY = 0; ZY <= 8; ZY++) {
          const YY = yY - ZK / 2 + ZK * ZY / 8;
          pY.push([BY + 2.5 * Math.cos(YY), lY, VY + 2.5 * Math.sin(YY)])
        }
        this.draw(YY, pY, QY.bladeStruck)
      }
      dispose() {
        var YY;
        null === (YY = this.particles) || void 0 === YY || YY.stop(), this.particles = null
      }
      draw(YY, QY, bY) {
        if (!YY.particlesEnabled() || QY.length < 2) return;
        const lY = performance.now();
        this.budget = Math.min(VK, this.budget + (lY - this.lastMs) / 1e3 * VK), this.lastMs = lY;
        const HY = [];
        let vY = 0,
          qY = QY[0];
        for (const KY of QY.slice(1)) {
          const YY = Math.min(48, Math.round(Math.hypot(KY[0] - qY[0], KY[1] - qY[1], KY[2] - qY[2]) * this.style.perBlock));
          HY.push([qY, KY, YY]), vY += YY, qY = KY
        }
        const BY = bY.length;
        vY += 10 * BY;
        const VY = vY > this.budget ? this.budget / vY : 1;
        if (0 === vY || VY * vY < 1) return;
        const yY = QY[0],
          [pY, ZY, fY] = yY,
          CY = this.points;
        let oY = 0;
        const FY = (YY, QY, bY, lY) => {
          const HY = 4 * oY;
          CY[HY] = YY - pY, CY[HY + 1] = QY - ZY, CY[HY + 2] = bY - fY, CY[HY + 3] = lY, oY++
        };
        HY.forEach(((YY, QY) => {
          let [bY, lY, HY] = YY;
          const vY = Math.min(Math.floor(HY * VY), VK - oY),
            qY = Math.hypot(lY[0] - bY[0], lY[1] - bY[1], lY[2] - bY[2]),
            BY = 0 === QY && qY > 0 ? Math.min(.5, .1 * qY) / qY : 0;
          for (let VY = 0; VY < vY; VY++) {
            const YY = BY + (VY + .5) / vY * (1 - BY);
            FY(bY[0] + (lY[0] - bY[0]) * YY, bY[1] + (lY[1] - bY[1]) * YY, bY[2] + (lY[2] - bY[2]) * YY, .15)
          }
        }));
        const xY = Math.floor(10 * VY);
        for (let KY = 0; KY < BY; KY++) {
          const [YY, QY, lY] = bY[KY];
          for (let bY = 0; bY < xY && oY < VK; bY++) FY(YY, QY, lY, 2.5)
        }
        this.budget -= oY, this.particles ??= YY.createParticles(function(YY) {
          const [QY, bY] = YY.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: YY.life[0] / BK,
            maxLifeTime: YY.life[1] / BK,
            minSize: YY.size[0],
            maxSize: YY.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [QY[0], QY[1], QY[2], 1],
              maxColor: [bY[0], bY[1], bY[2], 1]
            }, {
              timeFraction: 1,
              minColor: [QY[0], QY[1], QY[2], 0],
              maxColor: [bY[0], bY[1], bY[2], 0]
            }],
            blendMode: fB.g.Add
          }
        }(this.style), {
          pos: yY
        }), this.particles.emitPoints(yY, CY, oY)
      }
    }
    const CK = new Set(["Sky Spring"]);

    function oK(YY, QY, bY) {
      const lY = YY.split("|")[0];
      return "Air" !== QY || bY || ! function(YY) {
        const QY = YY.split("|")[0];
        return void 0 !== RQ[QY] || CK.has(QY)
      }(lY) ? null : YY
    }
    class FK {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(YY) {
        const QY = YY - this.lastTapAt >= 300;
        return this.lastTapAt = YY, QY
      }
    }
    class xK {
      constructor() {
        this.presses = new FK, this.predicted = null
      }
      tap(YY, QY) {
        const bY = this.presses.isNewPress(QY);
        return bY && (this.predicted = {
          station: YY,
          at: QY
        }), bY
      }
      consumeServerOpen(YY, QY) {
        const bY = this.predicted;
        return !(null === bY || bY.station !== YY || QY - bY.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class KK {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(YY, QY) {
        return YY && (this.thrustAt = QY), QY - this.thrustAt < 200
      }
    }
    const eK = [.1, .05, .1],
      DK = {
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
        blendMode: fB.g.OneOne
      };
    class GK {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new KK, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      XZ(YY, QY) {
        for (const [bY, lY] of QY.baf2JetFlames) YY.isLocalPlayer(bY) || (lY ? this.lit.add(bY) : this.lit.delete(bY))
      }
      onAfterRender(YY, QY) {
        const bY = performance.now(),
          lY = this.hold.lit(this.selfThrusting(YY, QY), bY);
        for (const [HY, vY] of this.flames)(HY === QY ? lY : this.lit.has(HY)) || this.setEmitting(vY, !1), HY === QY || YY.getPositionView(HY) ? !vY.emitting && bY - vY.offAt >= 1300 && (vY.particles.stop(), this.flames.delete(HY)) : (vY.particles.dispose(), this.flames.delete(HY), this.lit.delete(HY));
        lY && this.draw(YY, QY, QY);
        for (const HY of this.lit) this.draw(YY, QY, HY)
      }
      dispose() {
        for (const YY of this.flames.values()) YY.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(YY, QY) {
        var bY;
        const lY = YY.getLocalPlayerMovement();
        return !!lY && (null !== (HY = {
          option: null !== (bY = YY.getClientOption(QY, "jumpHoldThrust")) && void 0 !== bY ? bY : null,
          jumping: lY.jumpHeld,
          onGround: lY.onGround,
          alive: YY.isAlive(QY)
        }).option && HY.option.maxUpSpeed >= 0 && HY.jumping && !HY.onGround && HY.alive);
        var HY
      }
      draw(YY, QY, bY) {
        var lY, HY;
        const vY = this.pos;
        if (!YY.readDrawnPosition(bY, vY)) return;
        const qY = YY.readDrawnPosition(QY, this.camera) ? this.camera : vY;
        if (!((vY[0] - qY[0]) ** 2 + (vY[1] - qY[1]) ** 2 + (vY[2] - qY[2]) ** 2 < 1600) || !YY.particlesEnabled()) {
          const YY = this.flames.get(bY);
          return void(YY && this.setEmitting(YY, !1))
        }
        const BY = null !== (lY = this.flames.get(bY)) && void 0 !== lY ? lY : this.create(YY, bY, vY),
          VY = null !== (HY = YY.getDrawnHeading(bY)) && void 0 !== HY ? HY : 0,
          yY = this.at;
        yY[0] = vY[0] - .35 * Math.sin(VY), yY[1] = vY[1] + 1.05, yY[2] = vY[2] - .35 * Math.cos(VY), BY.particles.moveTo(yY), this.setEmitting(BY, !0)
      }
      setEmitting(YY, QY) {
        YY.emitting !== QY && (YY.emitting = QY, QY || (YY.offAt = performance.now()), YY.particles.setEmitRate(QY ? 60 : 0))
      }
      create(YY, QY, bY) {
        const lY = {
          particles: YY.createParticles(DK, {
            pos: bY,
            half: eK
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(QY, lY), lY
      }
    }

    function AK(YY) {
      return "Reactor Frame" === ab("reactor", YY)
    }

    function LK(YY) {
      return cb("reactor", YY) && !AK(YY) && (YY.startsWith("Reactor Glass") || YY.startsWith("Reactor Port"))
    }
    const mK = "baf2Goal";
    class PK {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [DH.n.subscribe("setDirectionArrow", (YY => {
          let {
            id: QY,
            position: bY
          } = YY;
          QY === mK && (this.goal = bY, this.checkedAt = -1 / 0)
        })), DH.n.subscribe("clearDirectionArrow", (YY => {
          let {
            id: QY
          } = YY;
          null !== QY && QY !== mK || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const YY of this.subs) DH.n.unsubscribe(YY)
      }
      sideOf(YY, QY, bY, lY) {
        const HY = this.goal;
        if (!HY) return 0;
        bY - this.checkedAt > 1e3 && (this.checkedAt = bY, this.open = function(YY, QY) {
          const [bY, lY, HY] = YY.map(Math.floor);
          if (!LK(QY(bY, lY, HY))) return null;
          for (const [vY, qY] of [
              [1, 0],
              [0, 1]
            ]) {
            const YY = QY(bY + vY, lY, HY + qY),
              BY = QY(bY - vY, lY, HY - qY);
            if (AK(BY) && LK(YY)) return [vY, 0, qY];
            if (AK(YY) && LK(BY)) return [0 - vY, 0, 0 - qY]
          }
          return null
        }(HY, ((QY, bY, lY) => YY.blockIdToBlockName(YY.getBlockId(QY, bY, lY)))));
        const vY = this.open;
        if (!vY) return 0;
        const qY = lY(HY);
        if (Math.abs(qY.x - QY.x) > .05 || Math.abs(qY.y - QY.y) > .05) return 0;
        const BY = lY([HY[0] + vY[0], HY[1], HY[2] + vY[2]]).x - qY.x;
        return Math.abs(BY) < .3 ? 0 : BY > 0 ? 1 : -1
      }
    }
    class rK {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new PK, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Sf = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.WK = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((YY => {
          for (const QY of YY) QY.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(QY.target, QY.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Sf || this.clear()
        }, window.addEventListener("resize", this.WK)
      }
      onAfterRender(YY, QY) {
        var bY;
        this.api = YY, this.project = null !== (bY = null === QY || void 0 === QY ? void 0 : QY.projectWorldPosToScreenPos) && void 0 !== bY ? bY : null, this.queued || this.Sf || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Sf = !0;
        for (const YY of this.moved.keys()) YY.style.transform = "";
        this.moved.clear();
        for (const YY of this.sideLabels.keys()) YY.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.WK)
      }
      clear() {
        for (const vY of this.moved.keys()) vY.isConnected || this.moved.delete(vY);
        for (const vY of this.sideLabels.keys()) vY.isConnected || this.sideLabels.delete(vY);
        if (0 === this.arrows.length) return;
        const YY = performance.now(),
          QY = YY - this.refreshedAt > 1e3;
        QY && (this.refreshedAt = YY, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const bY = this.trackerBox(),
          lY = this.barsBox(),
          HY = this.toastBox(QY);
        (bY || lY || HY) && QY && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let vY = 0; vY < this.arrows.length; vY++) {
          const QY = this.arrows[vY];
          this.labelOffsets.set(QY, this.runLabelAside(QY, YY));
          const qY = (bY ? this.shiftLeftOf(QY, bY) : 0) || this.shiftOnScreen(QY),
            BY = Math.min(lY ? this.liftAbove(QY, lY, qY) : 0, HY ? this.liftAbove(QY, HY, qY) : 0),
            VY = this.moved.get(QY);
          if (0 !== qY || 0 !== BY) {
            const YY = 0 === BY ? `translateX(${qY}px)` : `translate(${qY}px, ${BY}px)`;
            VY !== YY && (QY.style.transform = YY, this.moved.set(QY, YY))
          } else void 0 !== VY && (QY.style.transform = "", this.moved.delete(QY))
        }
      }
      trackerBox() {
        var YY, QY;
        const bY = null !== (YY = this.tracker) && void 0 !== YY && YY.isConnected ? this.tracker : null !== (QY = this.trackers[0]) && void 0 !== QY ? QY : null;
        if (bY !== this.tracker && this.watch(bY), this.boxStale && bY) {
          var lY, HY, vY;
          this.boxStale = !1;
          const YY = bY.closest(".NoRoom") ? null : bY.getBoundingClientRect(),
            QY = YY && YY.width > 0 ? null === (lY = this.hud) || void 0 === lY ? void 0 : lY.getBoundingClientRect() : void 0,
            qY = YY && QY ? Math.max(YY.top, QY.top) : null !== (HY = null === YY || void 0 === YY ? void 0 : YY.top) && void 0 !== HY ? HY : 0,
            BY = YY && QY ? Math.min(YY.bottom, QY.bottom) : null !== (vY = null === YY || void 0 === YY ? void 0 : YY.bottom) && void 0 !== vY ? vY : 0;
          this.box = YY && YY.width > 0 && BY > qY ? {
            left: YY.left,
            top: qY,
            right: YY.right,
            bottom: BY
          } : null
        }
        return bY ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var YY;
          this.barsStale = !1;
          const QY = null === (YY = this.statBars[0]) || void 0 === YY ? void 0 : YY.getBoundingClientRect();
          this.bars = QY && QY.width > 0 && QY.height > 0 ? {
            left: QY.left,
            top: QY.top,
            right: QY.right,
            bottom: QY.bottom
          } : null
        }
        return this.bars
      }
      toastBox(YY) {
        var QY;
        const bY = null !== (QY = this.toasts[0]) && void 0 !== QY ? QY : null;
        if (bY !== this.toastEl || YY && bY) {
          this.toastEl = bY;
          const YY = null === bY || void 0 === bY ? void 0 : bY.getBoundingClientRect();
          this.toast = YY && YY.width > 0 && YY.height > 0 ? {
            left: YY.left,
            top: YY.top,
            right: YY.right,
            bottom: YY.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(YY, QY, bY) {
        var lY;
        const HY = this.anchorOf(YY);
        if (!HY) return 0;
        const vY = HY.x + bY + (null !== (lY = this.labelOffsets.get(YY)) && void 0 !== lY ? lY : 0),
          {
            halfWidth: qY,
            labelled: BY
          } = this.extentOf(YY),
          VY = HY.y + this.em * (BY ? 6.2 : 3);
        return VY < QY.top - 6 || vY + qY < QY.left - 6 || vY - qY > QY.right + 6 ? 0 : QY.top - 6 - VY
      }
      watch(YY) {
        var QY, bY;
        this.tracker && this.sizes.unobserve(this.tracker), null === (QY = this.hud) || void 0 === QY || QY.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = YY, this.hud = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.closest(".Baf2QuestHud")) && void 0 !== bY ? bY : null, this.box = null, this.boxStale = !0, YY && this.sizes.observe(YY), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(YY, QY) {
        var bY;
        const lY = this.anchorOf(YY);
        if (!lY) return 0;
        const {
          y: HY
        } = lY, vY = lY.x + (null !== (bY = this.labelOffsets.get(YY)) && void 0 !== bY ? bY : 0), qY = this.em, {
          halfWidth: BY,
          labelled: VY
        } = this.extentOf(YY), yY = HY - qY, pY = vY + BY;
        return HY + qY * (VY ? 6.2 : 3) < QY.top || yY > QY.bottom || pY < QY.left - 6 || vY - BY > QY.right ? 0 : Math.max(QY.left - 6 - pY, 6 - (vY - BY))
      }
      shiftOnScreen(YY) {
        var QY;
        const bY = this.anchorOf(YY);
        if (!bY) return 0;
        const {
          halfWidth: lY
        } = this.extentOf(YY), HY = bY.x + (null !== (QY = this.labelOffsets.get(YY)) && void 0 !== QY ? QY : 0), vY = HY + lY - (this.innerWidth - 6);
        return vY > 0 ? -vY : Math.max(0, 6 - (HY - lY))
      }
      runLabelAside(YY, QY) {
        var bY;
        let lY = null;
        for (let qY = 0; qY < YY.children.length; qY++) YY.children[qY].classList.contains("DirectionArrowLabel") && (lY = YY.children[qY]);
        if (!lY) return 0;
        const HY = YY.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(YY) : null,
          vY = (HY && this.api ? this.side.sideOf(this.api, {
            x: HY.x / this.innerWidth * 100,
            y: HY.y / this.innerHeight * 100
          }, QY, this.project) : 0) * this.halfWidthOf(lY);
        return vY !== (null !== (bY = this.sideLabels.get(lY)) && void 0 !== bY ? bY : 0) && (lY.style.transform = 0 === vY ? "" : `translateX(-50%) translateX(${vY}px)`, 0 === vY ? this.sideLabels.delete(lY) : this.sideLabels.set(lY, vY)), vY
      }
      extentOf(YY) {
        let QY = this.em,
          bY = !1;
        for (let lY = 0; lY < YY.children.length; lY++) {
          const HY = YY.children[lY],
            vY = HY.classList.contains("DirectionArrowLabel");
          bY ||= vY, (vY || HY.classList.contains("DirectionArrowDistance")) && (QY = Math.max(QY, this.halfWidthOf(HY)))
        }
        return {
          halfWidth: QY,
          labelled: bY
        }
      }
      halfWidthOf(YY) {
        let QY = this.halfWidths.get(YY);
        return void 0 === QY && (QY = YY.offsetWidth / 2, this.halfWidths.set(YY, QY), this.sizes.observe(YY), this.labels.add(YY)), QY
      }
      forgetGoneLabels() {
        for (const YY of this.labels) YY.isConnected || (this.sizes.unobserve(YY), this.halfWidths.delete(YY), this.labels.delete(YY))
      }
      anchorOf(YY) {
        const QY = YY.style.translate,
          bY = this.anchors.get(YY);
        if (bY && bY.translate === QY && bY.innerWidth === this.innerWidth && bY.innerHeight === this.innerHeight) return bY;
        const lY = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(QY);
        if (!lY) return null;
        const HY = {
          translate: QY,
          x: parseFloat(lY[1]) / 100 * this.innerWidth,
          y: parseFloat(lY[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(YY, HY), HY
      }
    }
    const jK = "Baf2ArrowText";

    function cK(YY, QY) {
      const bY = YY.rows.find((YY => YY.current));
      return wY(YY.tutorial) && null !== bY && void 0 !== bY && bY.item && dH(bY) && rY(bY.item).includes(QY) ? bY.item : null
    }
    const hK = new class {
      constructor(YY) {
        this.select = YY, this.picks = new Map
      }
      open(YY, QY, bY) {
        const lY = cK(QY, YY);
        null !== lY && this.Jf(YY, lY, bY)
      }
      follow(YY, QY) {
        if (BY())
          for (const [bY, {
              item: lY,
              had: HY
            }] of this.picks) {
            const vY = cK(YY, bY);
            vY !== lY && (null !== vY && QY(lY) > HY ? this.Jf(bY, vY, QY) : this.picks.delete(bY))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Jf(YY, QY, bY) {
        this.picks.set(YY, {
          item: QY,
          had: bY(QY)
        }), this.select(YY, QY)
      }
    }(GH.r);

    function wK(YY) {
      return QY => {
        let bY = 0;
        for (const lY of YY.getInventoryItems())(null === lY || void 0 === lY ? void 0 : lY.name) === QY && (bY += null === lY.amount ? 1 : Math.max(lY.amount, 0));
        return bY
      }
    }

    function dK(YY, QY, bY, lY) {
      var HY;
      YY.getClientOption(QY, "canCraft") && "inventory" !== (null === (HY = qH.c.topDialog()) || void 0 === HY ? void 0 : HY.menu) && (hK.open(bY, lY.get(), wK(YY)), qH.c.toggleDialog("inventory", bY))
    }
    let gK = null,
      zK = !1;

    function iK(YY) {
      const QY = (0, Bv.d)();
      YY === gK && QY === zK || (gK = YY, zK = QY, (0, GH.u)(function(YY, QY) {
        const bY = new Map;
        for (let lY = YY + 1; lY <= HY.length; lY++) {
          const HY = cv(lY, YY, QY);
          if (HY)
            for (const QY of KY(lY).unlocks) bY.set(QY, {
              ...HY,
              stepsAway: lY - YY
            })
        }
        return bY
      }(YY, QY)))
    }

    function uK() {
      return (0, GH.z)(jv(Object.keys(PY), Av)), () => {
        (0, GH.z)([])
      }
    }

    function OK(YY, QY, bY) {
      var lY, HY;
      const vY = YY.getTargetedBlock();
      if (!vY || ! function(YY, QY, bY) {
          if ("Chest" !== QY) return !1;
          const lY = YY.split("|")[0];
          if (!kQ(lY) || 0 === mQ[lY].outputSlots.length) return !1;
          const HY = Yx(YY);
          return bY[0] === HY[0] && bY[1] === HY[1] && bY[2] === HY[2]
        }(bY, null === (lY = YY.wR(QY)) || void 0 === lY ? void 0 : lY.name, vY.normal)) return !1;
      const [qY, BY, VY] = vY.pC, yY = YY.getBlockId(qY, BY, VY);
      return 0 === yY || !0 === (null === (HY = cY.f[yY]) || void 0 === HY ? void 0 : HY.canBePlacedOver)
    }
    var WK = bY(12515);
    const tK = new Set(vb.b);
    class EK {
      constructor(YY) {
        this.toasts = YY, this.lastAt = -1 / 0
      }
      onAltAction(YY, QY, bY) {
        const lY = YY.getTargetedBlock();
        if (!lY || function(YY) {
            const QY = YY.split("|")[0];
            return kQ(QY) || null !== Cl(QY) || LY(QY) || vb.b.includes(QY)
          }(bY) && !tK.has(bY.split("|")[0])) return;
        const HY = YY.wR(QY);
        if (!HY || !tK.has(HY.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const vY = HY.typeObj.id,
          [qY, BY, VY] = lY.pC,
          yY = YY.getBlockId(qY, BY, VY),
          pY = cY.f[yY];
        (0 === yY || null !== pY && void 0 !== pY && pY.aZ || null !== pY && void 0 !== pY && pY.canBePlacedOver) && YY.isSolidToPlayerBlockId(vY) && YY.canModifyBlockAt(qY, BY, VY) && YY.fbY(qY, BY, VY, vY) && !YY.fbY(qY, BY, VY, vY, QY) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, IY.yd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, IY.C.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class UK {
      constructor(YY) {
        this.show = YY, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(YY, QY, bY) {
        var lY;
        if (!QY) return this.started = null, void this.gatedThisHold.clear();
        if (!YY) return void(this.started = null);
        const HY = `${YY.x},${YY.y},${YY.z},${YY.held}`;
        if (HY === this.started) return;
        this.started = HY;
        const vY = Pl(YY.y) ? ux(YY.block, YY.held, YY.level) : null;
        if (null === vY || this.gatedThisHold.has(HY)) return;
        this.gatedThisHold.add(HY);
        const qY = YY.block.split("|")[0];
        bY - (null !== (lY = this.hintedAt.get(qY)) && void 0 !== lY ? lY : -1 / 0) < 5e3 || (this.hintedAt.set(qY, bY), this.show({
          baf2ToastText: Ox(vY, YY.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var NK = bY(29);

    function IK(YY, QY) {
      const bY = [...YY.baf2CoreBankPaused];
      for (const [HY] of YY.baf2CoreBanked) bY.push(HY);
      for (const qY of HY) {
        for (const {
            item: YY
          }
          of qY.cost) bY.push(YY);
        for (const YY of qY.newDeposits) bY.push(YY.block);
        for (const YY of qY.unlocks) bY.push(YY, jY(YY));
        qY.reward && bY.push(qY.reward);
        for (const {
            item: YY
          }
          of null !== (lY = null === (vY = qY.charge) || void 0 === vY ? void 0 : vY.items) && void 0 !== lY ? lY : []) {
          var lY, vY;
          bY.push(YY)
        }
      }
      return {
        message: YY,
        itemNames: QY([...new Set(bY)])
      }
    }
    const sK = "baf2MultiblockGuide";
    const nK = new Map;
    const MK = function(YY, QY, bY, HY) {
      let {
        localPlayerId: vY
      } = HY;
      const qY = new Xq,
        BY = new zf,
        yY = new Nf,
        pY = new Ef(yY),
        ZY = (YY, QY) => {
          QY ? pY.observe(YY) : pY.unobserve(YY)
        },
        fY = new tf,
        CY = new sf(ZY),
        oY = YY => CY.covers(YY),
        FY = new yC;
      let xY;
      const KY = new Fq(((YY, QY) => {
          xY.sendMessageToServer(YY, QY)
        })),
        eY = () => {
          KY.send("baf2QuestBookRequest", null)
        },
        GY = YY => {
          KY.send(dY, YY)
        },
        AY = YY => function(YY, QY, bY) {
          const lY = {};
          for (const HY of bY) {
            let bY = nK.get(HY);
            void 0 === bY && (bY = YY.getItemStat(QY, HY, "displayName"), nK.set(HY, bY)), lY[HY] = bY
          }
          return lY
        }(xY, vY, YY),
        mY = new rH(eY),
        PY = new mC((() => HH.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        rY = new Yp(KY, mY, PY),
        jY = new hC,
        hY = new EK(PY),
        wY = new UK((YY => {
          PY.show(YY, YY.baf2ToastMs)
        })),
        zY = new tC(ZY),
        iY = new yx(zY),
        uY = new Bq,
        OY = new gx,
        WY = new gq,
        tY = new MC({
          read: () => !1 !== NK.k.getItem(sK),
          write: YY => {
            NK.k.setItem(sK, YY)
          }
        }),
        EY = new Ko(tY),
        UY = new Go(tY),
        NY = new Io(tY, (YY => function(YY, QY) {
          const bY = wB(QY.w, QY.h, QY.d),
            lY = new Uint8Array(bY);
          for (let HY = 0; HY < bY; HY++) {
            const bY = fo(YY, Nb(QY, Mb(QY, HY)));
            lY[HY] = null === bY ? 0 : rB(bY)
          }
          return lY
        }(xY, YY)), GY),
        nY = new so(tY, GY),
        MY = new Uo,
        aY = (YY, QY) => {
          let [bY, lY, HY] = YY;
          MY.answered(QY) || PY.show({
            baf2ToastText: [(0, IY.yd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: bY,
                h: lY,
                d: HY
              }
            }, IY.C.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      NY.onSizeNotTaken(aY), nY.onSizeNotTaken(aY);
      const XY = new Xo,
        TY = new jF(tY),
        JY = new hF,
        kY = new UF(JY),
        YQ = new JF,
        bQ = new px,
        lQ = new Gx(bQ),
        HQ = new dx(bQ),
        BQ = bQ.lookSource(),
        VQ = new ax({
          handles: YY => BQ.handles(YY) || YY === sY,
          line: (YY, QY) => YY === sY ? function(YY, QY, bY) {
            var lY;
            const HY = SY(null === (lY = QY.at(bY)) || void 0 === lY ? void 0 : lY.item);
            return null === HY ? {
              key: `${sx}lookFarmEmpty`
            } : {
              key: YY.blockIdToBlockName(YY.getBlockId(bY[0], bY[1], bY[2])).endsWith("|Running") ? `${sx}lookFarmRunning` : `${sx}lookFarmWaiting`,
              keys: {
                mob: RY(HY)
              }
            }
          }(xY, zY, QY) : BQ.line(YY, QY),
          version: () => BQ.version() + zY.version()
        }, (YY => Lo(tY.all(), YY, (YY => fo(xY, YY)))), (() => mY.get().tier)),
        yQ = new ZF,
        pQ = new qK,
        fQ = new fK,
        CQ = fK.blade(),
        oQ = new GK,
        FQ = new gC,
        xQ = new rK,
        eQ = new xK,
        DQ = new FK;
      let GQ = -1 / 0,
        AQ = -1 / 0,
        LQ = -1 / 0;
      const PQ = () => {
          KY.send(QQ, {
            baf2IslandsAction: "close"
          }), LQ = Date.now()
        },
        rQ = [];

      function jQ(YY) {
        var QY, bY, lY, HY, vY, qY, VY;
        "core" === (null === (QY = BY.get()) || void 0 === QY ? void 0 : QY.kind) && "core" !== (null === YY || void 0 === YY ? void 0 : YY.kind) && KY.send(DY, {
          baf2CoreAction: "close"
        }), "power" === (null === (bY = BY.get()) || void 0 === bY ? void 0 : bY.kind) && "power" !== (null === YY || void 0 === YY ? void 0 : YY.kind) && KY.send("baf2PowerClose", null), "water" === (null === (lY = BY.get()) || void 0 === lY ? void 0 : lY.kind) && "water" !== (null === YY || void 0 === YY ? void 0 : YY.kind) && KY.send(vQ.D, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (HY = BY.get()) || void 0 === HY ? void 0 : HY.kind) && "terminal" !== (null === YY || void 0 === YY ? void 0 : YY.kind) && KY.send(qQ, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (vY = BY.get()) || void 0 === vY ? void 0 : vY.kind) && "islands" !== (null === YY || void 0 === YY ? void 0 : YY.kind) && PQ();
        const yY = bQ.getStatus();
        "collider" === (null === (qY = BY.get()) || void 0 === qY ? void 0 : qY.kind) && "collider" !== (null === YY || void 0 === YY ? void 0 : YY.kind) && yY && KY.send(ZQ, {
          baf2ColAt: yY.baf2ColAt,
          baf2ColAction: "close"
        });
        const pY = YY => "reactor" === YY || "battery" === YY;
        if (pY(null === (VY = BY.get()) || void 0 === VY ? void 0 : VY.kind) && !pY(null === YY || void 0 === YY ? void 0 : YY.kind)) {
          var ZY, fY, CY;
          const YY = "reactor" === (null === (ZY = BY.get()) || void 0 === ZY ? void 0 : ZY.kind) ? null === (fY = NY.get()) || void 0 === fY ? void 0 : fY.status.baf2RxAt : null === (CY = nY.get()) || void 0 === CY ? void 0 : CY.status.baf2BatAt;
          YY && GY(gY(YY, "close"))
        }
        "quests" === (null === YY || void 0 === YY ? void 0 : YY.kind) && eY(), BY.set(YY), null === YY && jY.release()
      }

      function cQ() {
        (0, lH.r)(), jQ(null)
      }
      let hQ = new Set,
        wQ = !1;
      const dQ = {
        onCreate: YY => {
          xY = YY, xY.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const QY of KQ) {
            const YY = mQ[QY].inputSlots ? yB(qY) : qB(QY, qY, uY, KY);
            rQ.push((0, QH.e)(QY, YY))
          }
          rQ.push((0, lH.X)((0, lY.createElement)(lY.Fragment, null, (0, lY.createElement)(af, {
            controller: CY
          }), (0, lY.createElement)(NC, {
            store: zY
          }), (0, lY.createElement)(Rx, {
            store: VQ
          }), (0, lY.createElement)(AC, {
            store: mY
          }), (0, lY.createElement)(jC, {
            store: PY
          }), (0, lY.createElement)(wC, {
            store: jY
          }), (0, lY.createElement)(iC, {
            store: FQ
          }), (0, lY.createElement)(ao, {
            store: XY
          }), (0, lY.createElement)(wF, {
            store: JY
          })), {
            content: (0, lY.createElement)(uf, {
              requests: KY,
              store: BY,
              power: uY,
              water: WY,
              reactor: NY,
              battery: nY,
              collider: bQ,
              terminal: OY,
              quests: mY,
              tutorial: rY,
              close: lH.t,
              leave: () => {
                jY.dropHeld(), (0, lH.r)()
              },
              askIslands: () => {
                LQ = -1 / 0, GQ = Date.now(), KY.send(QQ, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, lH.r)(), qH.c.openPage(Qb.n.SOCIAL)
              },
              showCore: YY => {
                jQ({
                  kind: "core",
                  core: YY
                }), KY.send(DY, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              jQ(null)
            }
          })), rQ.push((0, bH.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              jQ({
                kind: "quests"
              }), (0, lH.J)()
            }
          })), rQ.push(function(YY, QY) {
            let bY = null,
              lY = () => {};
            const HY = QY => {
              var HY;
              let {
                tutorial: vY,
                tutorialKnown: qY
              } = QY;
              (null === (HY = bY) || void 0 === HY ? void 0 : HY.tutorial) === vY && bY.tutorialKnown === qY || (bY = {
                tutorial: vY,
                tutorialKnown: qY
              }, lY = (0, bH.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Jy[vY],
                icon: {
                  kind: "icon",
                  name: Sy[vY]
                },
                iconOnly: !0,
                disabled: !qY,
                className: "Baf2TutorialButton",
                onClick: () => {
                  YY.next()
                }
              }))
            };
            HY(QY.get());
            const vY = DH.n.subscribe(LH, HY);
            return () => {
              DH.n.unsubscribe(vY), lY()
            }
          }(rY, mY)), wQ = !1, rQ.push((0, Bv.f)((() => {
            null !== gK && iK(gK)
          }))), rQ.push(uK()), rQ.push(UH()), rQ.push(function(YY) {
            const QY = wK(YY),
              bY = DH.n.subscribe(LH, (YY => {
                hK.follow(YY, QY)
              }));
            return () => {
              DH.n.unsubscribe(bY), hK.clear()
            }
          }(xY)), rQ.push(function() {
            const YY = document.documentElement,
              QY = (0, ZC.b)(".InvenBodyRight", [], (() => {
                const QY = document.querySelector(".InvenBodyRight");
                QY && YY.style.setProperty("--baf2-backpack-width", `${QY.offsetWidth}px`)
              }));
            return () => {
              QY(), YY.style.removeProperty("--baf2-backpack-width")
            }
          }()), rQ.push(function() {
            const YY = document.documentElement;
            return YY.classList.add(jK), () => {
              YY.classList.remove(jK)
            }
          }()), rQ.push((() => {
            pY.dispose(), yY.dispose()
          })), FY.start(xY), rQ.push((() => {
            FY.dispose(), oQ.dispose(), iY.dispose()
          }))
        },
        onClose: () => {
          (0, GH.x)([]), tH = null, WH = new Set, gK = null, (0, GH.u)(new Map), nK.clear();
          for (const YY of rQ) YY();
          mY.dispose(), VQ.dispose(), PY.dispose(), jY.dispose(), yQ.dispose(), pQ.dispose(xY), EY.dispose(xY), UY.dispose(xY), TY.dispose(xY), kY.dispose(xY), JY.dispose(), YQ.dispose(), tY.dispose(), NY.dispose(), nY.dispose(), XY.dispose(), fQ.dispose(), CQ.dispose(), FQ.dispose(), lQ.dispose(xY), HQ.dispose(xY), bQ.dispose(), xQ.dispose()
        },
        onAfterRender: (YY, QY) => {
          var bY, lY, HY;
          try {
            FY.onAfterRender(QY)
          } catch (yY) {
            console.error("Error drawing BAF2 belt items", yY)
          }
          try {
            oQ.onAfterRender(xY, vY)
          } catch (yY) {
            console.error("Error drawing BAF2 jet flames", yY)
          }
          wQ || (wQ = !0, KY.send("baf2ClientReady", null));
          const qY = xY.getPositionView(vY);
          CY.onAfterRender(QY, qY, fY), zY.onAfterRender(QY, qY, fY, oY), pY.run(fY), yQ.onAfterRender(xY, qY), pQ.onAfterRender(xY, qY), iY.onAfterRender(xY, qY), EY.onAfterRender(xY, qY), UY.onAfterRender(xY, vY, qY), TY.onAfterRender(xY, vY, qY), kY.onAfterRender(xY, vY), YQ.onAfterRender(xY, qY), mY.onPlayerY(qY[1]), lQ.onAfterRender(xY), HQ.onAfterRender(xY, vY, qY);
          const VY = xY.getTargetedBlock();
          VQ.onAfterRender(xY, vY, null !== (bY = null === VY || void 0 === VY ? void 0 : VY.bJ) && void 0 !== bY ? bY : 0, null !== (lY = null === VY || void 0 === VY ? void 0 : VY.position) && void 0 !== lY ? lY : null), xQ.onAfterRender(xY, QY), wY.onMining(function(YY, QY) {
            var bY, lY;
            const HY = YY.getMiningBlock();
            if (!HY) return null;
            const vY = (0, cY.e)(YY.getBlockId(HY[0], HY[1], HY[2])),
              qY = null !== (bY = null === (lY = YY.wR(QY)) || void 0 === lY ? void 0 : lY.name) && void 0 !== bY ? bY : null,
              BY = YY.getItemStat(QY, vY.split("|")[0], "harvestLevel");
            return {
              block: vY,
              x: HY[0],
              y: HY[1],
              z: HY[2],
              held: qY,
              level: BY
            }
          }(xY, vY), xY.isMining(), performance.now()), "dropMap" === (null === (HY = BY.get()) || void 0 === HY ? void 0 : HY.kind) && Pl(qY[1]) && cQ()
        },
        onPlayerChangeBlock: (YY, QY, bY, lY, HY, qY) => {
          YY === vY && function(YY, QY, bY, lY, HY, vY, qY) {
            const BY = oK(vY, qY, YY.isPlayerCrouching(QY));
            if (null === BY) return;
            if (YY.kZ(bY, lY, HY, BY), !YY.getClientOption(QY, "canPickUpItems")) return;
            const VY = RQ[BY.split("|")[0]];
            var yY, pY, ZY;
            void 0 !== VY && (yY = YY.getInventoryItems(), pY = VY, ZY = aC.f.maxItemStackSize, YY.getInventoryFreeSlotCount(QY) > 0 || yY.some((YY => null !== YY && YY.name === pY && null !== YY.amount && YY.amount < ZY))) && YY.playSound(QY, (0, WK.f)("pickUp"), .5, 1)
          }(xY, YY, QY, bY, lY, HY, qY)
        },
        onPlayerAltAction: (YY, QY, bY, lY, HY) => {
          var qY, BY;
          if (!xY.getClientOption(vY, "canPickUpItems")) return;
          const VY = null !== (qY = null === (BY = xY.wR(vY)) || void 0 === BY ? void 0 : BY.name) && void 0 !== qY ? qY : null,
            yY = function(YY, QY) {
              const bY = YY.split("|")[0];
              return LY(bY) && QY !== Ml && "Sky Pack" !== QY ? bY : null
            }(HY, VY);
          if (null !== yY) return void(eQ.tap(yY, performance.now()) && dK(xY, vY, yY, mY));
          if (!hl(VY)) return;
          const pY = DQ.isNewPress(performance.now()),
            ZY = function(YY, QY, bY) {
              return !hl(QY) || bY ? null : tl(YY)
            }(HY, VY, xY.isPlayerCrouching(vY));
          null !== ZY && pY && xY.kZ(QY, bY, lY, ZY)
        },
        onPlayerAttemptAltAction: (YY, QY, bY, lY, HY) => {
          if (function(YY, QY, bY, lY, HY) {
              "Workbench" === lY.split("|")[0] && YY.getClientOption(bY, "canCraft") && (hK.open("Workbench", HY.get(), wK(YY)), QY.send("baf2WorkbenchOpened", null))
            }(xY, KY, vY, HY, mY), OK(xY, vY, HY)) return "preventAction";
          hY.onAltAction(xY, vY, HY)
        },
        onReceivedMessageFromServer: (YY, QY) => {
          if ("baf2MachineStatus" === YY) {
            var bY, lY, HY, yY, pY, ZY, fY, oY, eY, DY, GY, LY, rY, cY, hY, wY;
            const YY = QY,
              vY = YY.baf2MachineTaught;
            qY.set(YY.baf2MachinePos, {
              status: YY.baf2MachineStatus,
              power: null !== (bY = YY.baf2MachinePower) && void 0 !== bY ? bY : null,
              opLeftMs: null !== (lY = YY.baf2MachineOpLeftMs) && void 0 !== lY ? lY : null,
              dug: YY.baf2MachineYield ? {
                item: YY.baf2MachineYield,
                name: AY([YY.baf2MachineYield])[YY.baf2MachineYield]
              } : null,
              powerCap: null !== (HY = YY.baf2MachinePowerCap) && void 0 !== HY ? HY : null,
              powerRates: null !== (yY = YY.baf2MachinePowerRates) && void 0 !== yY ? yY : null,
              coupled: !0 === YY.baf2MachineCoupled,
              couplerLevel: null !== (pY = YY.baf2MachineCoupler) && void 0 !== pY ? pY : 1,
              taught: vY,
              taughtName: vY ? AY([vY])[vY] : null,
              tier: null !== (ZY = YY.baf2MachineTier) && void 0 !== ZY ? ZY : null,
              input: null !== (fY = YY.baf2MachineInput) && void 0 !== fY ? fY : null,
              inertCoupler: null !== (oY = YY.baf2MachineInertCoupler) && void 0 !== oY ? oY : null,
              inputShort: null !== (eY = YY.baf2MachineInputShort) && void 0 !== eY ? eY : null,
              field: null !== (DY = YY.baf2MachineField) && void 0 !== DY ? DY : null,
              noSeeds: !0 === YY.baf2MachineNoSeeds,
              fuelFed: !0 === YY.baf2MachineFuelFed,
              fuelFeeds: !0 === YY.baf2MachineFuelFeeds,
              coreFull: !0 === YY.baf2MachineCoreFull,
              waterUnpowered: !0 === YY.baf2MachineWaterUnpowered,
              powerShort: !0 === YY.baf2MachinePowerShort,
              powerWait: !0 === YY.baf2MachinePowerWait,
              reactorPowered: !0 === YY.baf2MachineReactorPowered,
              fuelLeftMs: null !== (GY = YY.baf2MachineFuelLeftMs) && void 0 !== GY ? GY : null,
              burning: null !== (LY = YY.baf2MachineBurning) && void 0 !== LY ? LY : null,
              fuelKeep: null !== (rY = YY.baf2MachineFuelKeep) && void 0 !== rY ? rY : null,
              water: null !== (cY = YY.baf2MachineWater) && void 0 !== cY ? cY : null,
              farm: null !== (hY = YY.baf2MachineFarm) && void 0 !== hY ? hY : null,
              cryo: null !== (wY = YY.baf2MachineCryo) && void 0 !== wY ? wY : null
            })
          } else if ("baf2StationOpen" === YY) {
            const YY = QY.baf2Station;
            eQ.consumeServerOpen(YY, performance.now()) || dK(xY, vY, YY, mY)
          } else if ("baf2Power" === YY) {
            const YY = QY;
            uY.set(YY), YY.baf2PowerOpen && (jQ({
              kind: "power"
            }), (0, lH.J)())
          } else if (YY === vQ.z) {
            const YY = QY;
            WY.set(YY), YY.baf2WaterOpen && (jQ({
              kind: "water"
            }), (0, lH.J)())
          } else if ("baf2RxPlans" === YY) {
            var dY, gY, iY;
            const YY = QY;
            tY.XZ(YY);
            const bY = new Set(YY.baf2RxPlanList.map((YY => {
              let [QY, bY, lY] = YY;
              return `${QY},${bY},${lY}`
            })));
            XY.retain(bY);
            const lY = null === (dY = BY.get()) || void 0 === dY ? void 0 : dY.kind,
              HY = "reactor" === lY ? null === (gY = NY.get()) || void 0 === gY ? void 0 : gY.status.baf2RxAt : "battery" === lY ? null === (iY = nY.get()) || void 0 === iY ? void 0 : iY.status.baf2BatAt : void 0;
            HY && hQ.has(HY.join(",")) && !bY.has(HY.join(",")) && cQ(), hQ = bY
          } else if ("baf2RxStatus" === YY) {
            const YY = QY;
            NY.set(YY), YY.baf2RxOpen && (jQ({
              kind: "reactor"
            }), (0, lH.J)())
          } else if ("baf2BatStatus" === YY) {
            const YY = QY;
            nY.set(YY), YY.baf2BatOpen && (jQ({
              kind: "battery"
            }), (0, lH.J)())
          } else if ("baf2RxAlarm" === YY) XY.XZ(QY);
          else if ("baf2Bomb" === YY) JY.XZ(QY, xY.getPositionView(vY));
          else if ("baf2Fallout" === YY) YQ.XZ(QY);
          else if ("baf2ColBeams" === YY) bQ.onBeams(QY);
          else if ("baf2ColStatus" === YY) {
            const YY = QY;
            var EY, UY;
            if (bQ.onStatus(YY), YY.baf2ColOpen) bQ.onOpen(null !== (EY = null === (UY = xY.wR(vY)) || void 0 === UY ? void 0 : UY.name) && void 0 !== EY ? EY : null), jQ({
              kind: "collider"
            }), (0, lH.J)()
          } else if ("baf2Terminal" === YY) {
            const YY = QY;
            var IY;
            if (OY.apply(YY)) YY.baf2TermReset && (jQ({
              kind: "terminal"
            }), (0, lH.J)());
            else "terminal" === (null === (IY = BY.get()) || void 0 === IY ? void 0 : IY.kind) && (BY.set(null), (0, lH.r)())
          } else if ("baf2Core" === YY) {
            var sY;
            const YY = QY;
            if (VY(!0 === YY.baf2CoreNuclear), function(YY, QY) {
                return "core" === (null === YY || void 0 === YY ? void 0 : YY.kind) && QY.baf2CoreTier > YY.core.message.baf2CoreTier
              }(BY.get(), YY)) return void(0, lH.r)();
            if (YY.baf2CoreRefresh && "core" !== (null === (sY = BY.get()) || void 0 === sY ? void 0 : sY.kind)) return;
            jQ({
              kind: "core",
              core: IK(YY, AY)
            }), YY.baf2CoreRefresh || (0, lH.J)()
          } else if ("baf2WrenchUndo" === YY) {
            const {
              baf2WrenchPos: YY,
              baf2WrenchBlock: bY
            } = QY;
            xY.kZ(YY[0], YY[1], YY[2], bY)
          } else if ("baf2Toast" === YY) {
            const YY = QY;
            MY.heard(performance.now(), YY.baf2ToastMs), PY.show(YY)
          } else if ("baf2Area" === YY) jY.arrive(QY, null !== BY.get());
          else if ("baf2Quest" === YY) {
            const YY = QY;
            VY(!0 === YY.baf2QuestNuclear), mY.set(YY, function(YY, QY) {
              var bY, lY, HY, vY, qY;
              const BY = [];
              for (const [, , pY, , , , , , ZY, fY] of YY.baf2QuestSteps) null !== pY && BY.push(pY), BY.push(...null !== ZY && void 0 !== ZY ? ZY : [], ...null !== fY && void 0 !== fY ? fY : []);
              YY.baf2QuestReward && BY.push(YY.baf2QuestReward);
              const VY = null === (bY = YY.baf2QuestSide) || void 0 === bY ? void 0 : bY[2][2];
              VY && BY.push(VY), BY.push(...null !== (lY = null === (HY = YY.baf2QuestSide) || void 0 === HY ? void 0 : HY[2][8]) && void 0 !== lY ? lY : [], ...null !== (vY = null === (qY = YY.baf2QuestSide) || void 0 === qY ? void 0 : qY[2][9]) && void 0 !== vY ? vY : []);
              for (const [pY] of null !== (yY = YY.baf2QuestAlso) && void 0 !== yY ? yY : []) {
                var yY;
                BY.push(pY)
              }
              return QY(BY)
            }(YY, AY)), iK(YY.baf2QuestTier)
          } else if ("baf2Route" === YY) ! function(YY, QY) {
            let {
              baf2RouteCells: bY,
              baf2RouteInto: lY
            } = QY;
            0 !== bY.length && lY ? YY.setRouteChevrons({
              cells: bY.map(((YY, QY) => {
                const [HY, , vY] = function(YY, QY, bY) {
                  const lY = bY + 1 < YY.length ? YY[bY + 1] : QY;
                  return [lY[0] - YY[bY][0], 0, lY[2] - YY[bY][2]]
                }(bY, lY, QY);
                return {
                  pos: YY,
                  way: [HY, vY]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : YY.setRouteChevrons(null)
          }(xY, QY);
          else if ("baf2QuestBook" === YY) mY.setBook(QY);
          else if ("baf2Stalls" === YY) CY.set(QY.baf2StallCells);
          else if (YY === vb.h) FY.onMoves(QY);
          else if (YY === vb.e) FY.onLines(QY);
          else if ("baf2Labels" === YY) zY.XZ(QY);
          else if ("baf2DropMap" === YY) jQ({
            kind: "dropMap",
            dropMap: QY
          }), (0, lH.J)();
          else if ("baf2Islands" === YY) {
            var aY, TY;
            const YY = QY;
            if (KY.syncIslandEdits(YY.baf2IslandsAnswered), !YY.baf2IslandsOpen && "islands" !== (null === (aY = BY.get()) || void 0 === aY ? void 0 : aY.kind)) return;
            if (YY.baf2IslandsOpen) {
              var RY, SY;
              const QY = qH.c.stack(),
                bY = "other" !== (pQ = {
                  askedAtMs: GQ,
                  reaskedAtMs: AQ,
                  nowMs: Date.now(),
                  panel: null !== (RY = null === (SY = BY.get()) || void 0 === SY ? void 0 : SY.kind) && void 0 !== RY ? RY : null,
                  inGameMenu: (0, BH.s)(QY),
                  everythingMenu: (0, BH.k)(QY, Qb.n.SHOP) ? "shop" : (0, BH.j)(QY) ? "other" : null,
                  focusInvite: void 0 !== YY.baf2IslandsFocusInvite
                }).everythingMenu && (!!pQ.focusInvite || "islands" === pQ.panel && "clientGame" === pQ.inGameMenu || !(pQ.nowMs - pQ.reaskedAtMs < AH.c) && (pQ.nowMs - pQ.askedAtMs < AH.c ? "core" === pQ.panel && "clientGame" === pQ.inGameMenu && null === pQ.everythingMenu : "shop" === pQ.everythingMenu || null === pQ.inGameMenu));
              if (GQ = -1 / 0, AQ = -1 / 0, !bY) return void PQ()
            }
            const bY = (qQ = YY.baf2IslandsOpen, BQ = "islands" === (null === (TY = BY.get()) || void 0 === TY ? void 0 : TY.kind), VQ = LQ, yQ = Date.now(), qQ && !BQ && yQ - VQ < AH.c);
            var kY;
            if (jQ({
                kind: "islands",
                islands: YY,
                arrivedAtMs: Date.now(),
                backToCore: By(BY.get())
              }), bY && (LQ = -1 / 0, AQ = Date.now(), KY.send(QQ, {
                baf2IslandsAction: "open"
              })), YY.baf2IslandsOpen) "clientGame" !== (null === (kY = qH.c.topDialog()) || void 0 === kY ? void 0 : kY.menu) && (0, vH.l)(), (0, lH.J)()
          } else if ("baf2CoopTransfer" === YY) {
            var lQ;
            const YY = QY;
            YY.baf2TransferOn ? (jQ({
              kind: "transfer",
              transfer: YY,
              arrivedAtMs: Date.now()
            }), (0, lH.J)()) : "transfer" === (null === (lQ = BY.get()) || void 0 === lQ ? void 0 : lQ.kind) && (0, lH.r)()
          } else if ("baf2IslandLeft" === YY) {
            var HQ;
            jY.dropHeld(), null !== BY.get() && cQ(), "inventory" === (null === (HQ = qH.c.topDialog()) || void 0 === HQ ? void 0 : HQ.menu) && (0, vH.l)()
          } else "baf2Arc" === YY ? fQ.XZ(xY, QY) : "baf2Blade" === YY ? CQ.onBlade(xY, QY) : "baf2JetFlame" === YY ? oQ.XZ(xY, QY) : "baf2GearPower" === YY && FQ.XZ(QY);
          var qQ, BQ, VQ, yQ, pQ
        }
      };
      return dQ
    }
  },
  65720: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => BY
    });
    var lY = bY(446),
      HY = bY(38412),
      vY = bY(5916);

    function qY(YY) {
      const QY = (0, vY.c)(YY);
      return (0, lY.Yb)(YY, void 0 === QY ? void 0 : (0, HY.displayNameOf)(QY))
    }

    function BY(YY, QY) {
      return YY(qY(QY))
    }
  },
  65752: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      const lY = new Set,
        HY = new ResizeObserver(bY),
        vY = () => {
          const QY = new Set(document.querySelectorAll(YY));
          let vY = !1;
          for (const YY of lY) QY.has(YY) || (HY.unobserve(YY), lY.delete(YY), vY = !0);
          for (const YY of QY) lY.has(YY) || (HY.observe(YY), qY.observe(YY, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), lY.add(YY));
          vY && bY()
        },
        qY = new MutationObserver((QY => {
          QY.some((YY => "attributes" === YY.type)) && bY(), QY.some((QY => function(YY, QY, bY) {
            if ("childList" !== YY.type) return !1;
            for (const lY of YY.addedNodes)
              if (lY instanceof Element && (lY.matches(QY) || lY.querySelector(QY))) return !0;
            for (const lY of YY.removedNodes)
              if (lY instanceof Element)
                for (const YY of bY)
                  if (lY.contains(YY)) return !0;
            return !1
          }(QY, YY, lY))) && vY()
        }));
      qY.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const BY of QY) HY.observe(BY);
      return window.addEventListener("resize", bY), vY(), bY(), () => {
        HY.disconnect(), qY.disconnect(), window.removeEventListener("resize", bY)
      }
    }
    bY.d(QY, {
      b: () => lY
    })
  },
  65726: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      e: () => BY,
      f: () => qY
    });
    var lY = bY(1200);
    const HY = "(max-height: 420px), (max-width: 650px)";

    function vY() {
      return (0, lY.b)(HY)
    }

    function qY(YY) {
      return (0, lY.i)(HY, YY)
    }

    function BY() {
      return (0, lY.e)(HY)
    }
  },
  44706: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => oY
    });
    var lY = bY(912),
      HY = bY(44506);
    const vY = 1.2,
      qY = {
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
        kB: .5,
        BHY: !1
      },
      BY = {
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
        kB: .5,
        BHY: !1
      },
      VY = {
        physicsBodyDimensions: {
          width: lY.f.nf,
          height: lY.f.Mf
        },
        hitBoxDimensions: {
          width: lY.f.nf + .4,
          height: lY.f.Mf + .6
        },
        eyeHeight: lY.f.Mf * lY.f.playerEyeToHeightRatio,
        rideHeight: lY.f.Mf - .3,
        kB: .5,
        BHY: !1
      },
      yY = {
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
        kB: .5,
        BHY: !1
      },
      pY = {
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
        kB: .5,
        BHY: !1
      },
      ZY = {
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
        kB: .5,
        BHY: !1
      },
      fY = {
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
        kB: .5,
        BHY: !1
      },
      CY = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: lY.f.nf,
            height: lY.f.Mf
          },
          hitBoxDimensions: {
            width: lY.f.nf + .4,
            height: lY.f.Mf + .6
          },
          eyeHeight: lY.f.Mf * lY.f.playerEyeToHeightRatio,
          rideHeight: lY.f.Mf - .1,
          kB: HY.d.kB,
          BHY: !0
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        Camel: {
          modelScale: vY,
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        "Cave Golem": qY,
        "Draugr Zombie": {
          ...VY,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": VY,
        "Frost Golem": qY,
        "Frost Zombie": {
          ...VY,
          defaultPose: "zombie"
        },
        "Frost Skeleton": VY,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: lY.f.nf,
            height: lY.f.Mf
          },
          hitBoxDimensions: {
            width: lY.f.nf + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          kB: .5,
          BHY: !1
        },
        Wolf: yY,
        Bear: pY,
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
          kB: .5,
          BHY: !1
        },
        Stag: ZY,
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
          kB: .5,
          BHY: !1
        },
        Gorilla: fY,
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
          kB: .5,
          BHY: !1
        },
        "Draugr Huntress": VY,
        "Magma Golem": qY,
        "Spirit Golem": qY,
        "Spirit Wolf": yY,
        "Spirit Bear": pY,
        "Spirit Stag": ZY,
        "Spirit Gorilla": fY,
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: lY.f.nf,
            height: lY.f.Mf
          },
          hitBoxDimensions: {
            width: lY.f.nf + .4,
            height: lY.f.Mf + .6
          },
          eyeHeight: lY.f.Mf * lY.f.playerEyeToHeightRatio,
          rideHeight: lY.f.Mf - .1,
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: lY.f.nf,
            height: lY.f.Mf
          },
          hitBoxDimensions: {
            width: lY.f.nf + .4,
            height: lY.f.Mf + .6
          },
          eyeHeight: lY.f.Mf * lY.f.playerEyeToHeightRatio,
          rideHeight: lY.f.Mf - .1,
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        Zombie: {
          ...VY,
          defaultPose: "zombie"
        },
        Skeleton: VY,
        Mummy: {
          ...VY,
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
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
          kB: .5,
          BHY: !1
        },
        "Iron Guardian": BY,
        "Gold Guardian": BY,
        "Diamond Guardian": BY,
        "Moonstone Guardian": BY,
        "Iron Goofy Golem": BY,
        "Gold Goofy Golem": BY,
        "Diamond Goofy Golem": BY,
        "Moonstone Goofy Golem": BY,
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
          kB: .5,
          BHY: !1
        }
      };

    function oY(YY) {
      return CY[YY]
    }
  },
  44681: (YY, QY, bY) => {
    bY.d(QY, {
      D: () => mY,
      E: () => AY,
      F: () => GY,
      H: () => fY,
      K: () => FY,
      N: () => KY,
      P: () => HY,
      b: () => pY,
      f: () => VY,
      j: () => DY,
      m: () => yY,
      p: () => BY,
      q: () => qY,
      u: () => vY,
      y: () => CY,
      z: () => LY
    });
    var lY = bY(12640);

    function HY(YY) {
      return Math.floor(YY).toLocaleString("en-US")
    }
    const vY = 2e3,
      qY = .005,
      BY = .001,
      VY = 2,
      yY = "Fluid Tank",
      pY = "Coolant Mixer",
      ZY = 144;

    function fY(YY) {
      const QY = YY.split("|")[0];
      return (0, lY.l)(QY) ? QY === lY.e ? "cryo" : "water" : null
    }
    const CY = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      oY = 63;

    function FY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const bY = QY ? function(YY, QY, bY) {
        const lY = CY.findIndex((lY => {
          let [HY, vY, qY] = lY;
          return HY === YY && vY === QY && qY === bY
        }));
        return lY < 0 ? 0 : 1 << lY
      }(QY[0], QY[1], QY[2]) : 0;
      return "maker" === YY ? {
        kind: YY,
        faces: bY
      } : "user" === YY ? {
        kind: YY,
        faces: oY & ~bY
      } : {
        kind: YY,
        faces: oY
      }
    }

    function xY(YY) {
      return "pipe" === YY || "tank" === YY || "maker" === YY
    }

    function KY(YY, QY, bY) {
      return 0 !== (YY.faces & 1 << bY) && 0 !== (QY.faces & 1 << (1 ^ bY)) && (xY(YY.kind) || xY(QY.kind))
    }
    const eY = (YY, QY, bY, lY) => ({
        input: YY,
        inputAmount: lY,
        output: QY,
        outputAmount: bY
      }),
      DY = {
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
          recipes: [eY("Uranium Grit", "Uranium Pellet", 1, 12), eY("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [eY("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: ZY,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function GY(YY, QY) {
      return 1e3 * (null !== QY && void 0 !== QY ? QY : 0) / YY.opMs
    }

    function AY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const bY = GY(DY["Coolant Mixer"], ZY) * QY;
      return YY <= 0 ? 0 : Math.ceil(YY / bY - 1e-9)
    }
    const LY = "baf2Water",
      mY = "baf2WaterRequest"
  },
  42349: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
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
  44676: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => rY,
      h: () => GY,
      l: () => DY
    });
    var lY = bY(12541),
      HY = bY(12570),
      vY = bY(12640),
      qY = bY(44681),
      BY = bY(12634);
    const VY = (0, qY.K)("pipe"),
      yY = (0, qY.K)("tank"),
      pY = (0, qY.K)("port"),
      ZY = "Reactor Port";

    function fY(YY, QY, bY) {
      const lY = new Set([vY.h, vY.e, ZY, ...QY, ...bY, ...YY ? [qY.m] : []]);
      return {
        makers: new Set(QY),
        roots: lY
      }
    }
    const CY = {
        water: fY(!0, ["Condenser"], ["Centrifuge", "Synthesizer", qY.b]),
        cryo: fY(!1, [qY.b], [])
      },
      oY = new Set([...CY.water.roots, ...CY.cryo.roots]),
      FY = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      xY = HY.e.map((YY => FY[YY])),
      KY = xY.map((YY => {
        let [QY, bY, lY] = YY;
        return qY.y.findIndex((YY => {
          let [HY, vY, qY] = YY;
          return HY === QY && vY === bY && qY === lY
        }))
      }));

    function eY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const bY = lY.f[YY],
        HY = null === bY || void 0 === bY ? void 0 : bY.meta.rootName,
        fY = CY[QY];
      if (!HY || !fY.roots.has(HY)) return null;
      if ((0, vY.l)(HY)) return (0, qY.H)(bY.name) === QY ? VY : null;
      if (HY === qY.m) return yY;
      if (HY === ZY) return bY.name.endsWith("|Water") ? pY : null;
      const [oY, FY] = BY.f[(bY.meta.rot || 1) - 1];
      return (0, qY.K)(fY.makers.has(HY) ? "maker" : "user", [-oY, 0, -FY])
    }

    function DY(YY, QY, bY, HY) {
      let vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: BY
      } = CY[vY];
      return xY.some(((yY, pY) => {
        var ZY, fY;
        let [CY, oY, FY] = yY;
        const xY = YY(QY + CY, bY + oY, HY + FY),
          DY = eY(xY, vY);
        return null !== DY && BY.has(null !== (ZY = null === (fY = lY.f[xY]) || void 0 === fY ? void 0 : fY.meta.rootName) && void 0 !== ZY ? ZY : "") && !(0, qY.N)(VY, DY, KY[pY])
      }))
    }

    function GY(YY) {
      const QY = lY.f[YY];
      return QY ? (0, qY.H)(QY.name) : null
    }
    let AY = null;

    function LY(YY) {
      if (!AY) {
        AY = new Map;
        for (const YY of ["water", "cryo"])
          for (let QY = 0; QY < 64; QY++)
            for (const bY of [!1, !0]) AY.set((0, vY.o)(YY, QY, bY), {
              aZ: YY,
              mask: QY,
              full: bY
            })
      }
      return AY.get(YY)
    }
    const mY = new Map(Array.from({
      length: vY.k + 1
    }, ((YY, QY) => [(0, vY.r)(QY), QY])));

    function PY(YY, QY, bY, HY, vY, qY) {
      return xY.some(((BY, VY) => {
        var yY, pY, ZY;
        let [fY, CY, oY] = BY;
        if (0 === (qY >> VY & 1)) return !1;
        const FY = null !== (yY = null === (pY = lY.f[YY(QY + fY, bY + CY, HY + oY)]) || void 0 === pY ? void 0 : pY.name) && void 0 !== yY ? yY : "",
          xY = LY(FY);
        return xY ? xY.aZ === vY && xY.full : (null !== (ZY = function(YY) {
          var QY;
          return null !== (QY = mY.get(YY)) && void 0 !== QY ? QY : null
        }(FY)) && void 0 !== ZY ? ZY : 0) > 0
      }))
    }
    class rY {
      constructor() {
        this.reshapeOffsets = xY
      }
      handles(YY) {
        return null !== GY(YY)
      }
      affects(YY) {
        var QY, bY;
        return oY.has(null !== (QY = null === (bY = lY.f[YY]) || void 0 === bY ? void 0 : bY.meta.rootName) && void 0 !== QY ? QY : "")
      }
      placedBy(YY) {
        var QY;
        return (null === (QY = lY.f[YY]) || void 0 === QY ? void 0 : QY.meta.rootName) === vY.e ? vY.h : null
      }
      shape(YY, QY, bY, HY, BY, yY) {
        var pY, ZY, fY;
        const CY = null !== (pY = null === (ZY = lY.f[BY]) || void 0 === ZY ? void 0 : ZY.name) && void 0 !== pY ? pY : "",
          oY = yY || CY !== vY.h ? null !== (fY = (0, qY.H)(CY)) && void 0 !== fY ? fY : "water" : function(YY, QY, bY, lY) {
            return xY.some(((HY, vY) => {
              let [BY, yY, pY] = HY;
              const ZY = eY(YY(QY + BY, bY + yY, lY + pY), "cryo");
              return null !== ZY && "port" !== ZY.kind && (0, qY.N)(VY, ZY, KY[vY])
            })) ? "cryo" : "water"
          }(YY, QY, bY, HY),
          FY = function(YY, QY, bY, lY) {
            let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              vY = 0;
            return xY.forEach(((BY, yY) => {
              let [pY, ZY, fY] = BY;
              const CY = eY(YY(QY + pY, bY + ZY, lY + fY), HY);
              CY && (0, qY.N)(VY, CY, KY[yY]) && (vY |= 1 << yY)
            })), vY
          }(YY, QY, bY, HY, oY),
          DY = yY ? function(YY) {
            var QY;
            return !0 === (null === (QY = LY(YY)) || void 0 === QY ? void 0 : QY.full)
          }(CY) : PY(YY, QY, bY, HY, oY, FY);
        return (0, lY.h)((0, vY.o)(oY, FY, DY))
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);