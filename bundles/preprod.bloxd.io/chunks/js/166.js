/*! For license information please see kq0h7.166.03448684.chunk.js.LICENSE.txt */
export const id = 166;
export const ids = [166];
export const modules = {
  9403: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      Graph: () => rO,
      debug: () => yM,
      default: () => YM,
      graphlib: () => HO,
      layout: () => zM,
      util: () => iM,
      version: () => HD
    });
    var TO = Object.defineProperty,
      SO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? TO(OO, DO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: MO
      }) : OO[DO] = MO)(OO, "symbol" != typeof DO ? DO + "" : DO, MO),
      HO = {};
    ((OO, DO) => {
      for (var MO in DO) TO(OO, MO, {
        get: DO[MO],
        enumerable: !0
      })
    })(HO, {
      Graph: () => rO,
      alg: () => XO
    });
    var IO = Object.defineProperty,
      uO = (OO, DO) => {
        for (var MO in DO) IO(OO, MO, {
          get: DO[MO],
          enumerable: !0
        })
      },
      kO = class {
        constructor(OO) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, OO && (this._isDirected = !("directed" in OO) || OO.directed, this._isMultigraph = "multigraph" in OO && OO.multigraph, this._isCompound = "compound" in OO && OO.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
        }
        isDirected() {
          return this._isDirected
        }
        isMultigraph() {
          return this._isMultigraph
        }
        isCompound() {
          return this._isCompound
        }
        setGraph(OO) {
          return this._label = OO, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(OO) {
          return this._defaultNodeLabelFn = "function" != typeof OO ? () => OO : OO, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((OO => 0 === Object.keys(this._in[OO]).length))
        }
        sinks() {
          return this.nodes().filter((OO => 0 === Object.keys(this._out[OO]).length))
        }
        setNodes(OO, DO) {
          return OO.forEach((OO => {
            void 0 !== DO ? this.setNode(OO, DO) : this.setNode(OO)
          })), this
        }
        setNode(OO, DO) {
          return OO in this._nodes ? (arguments.length > 1 && (this._nodes[OO] = DO), this) : (this._nodes[OO] = arguments.length > 1 ? DO : this._defaultNodeLabelFn(OO), this._isCompound && (this._parent[OO] = "\0", this._children[OO] = {}, this._children["\0"][OO] = !0), this._in[OO] = {}, this._preds[OO] = {}, this._out[OO] = {}, this._sucs[OO] = {}, ++this._nodeCount, this)
        }
        node(OO) {
          return this._nodes[OO]
        }
        hasNode(OO) {
          return OO in this._nodes
        }
        removeNode(OO) {
          if (OO in this._nodes) {
            let DO = OO => this.removeEdge(this._edgeObjs[OO]);
            delete this._nodes[OO], this._isCompound && (this._removeFromParentsChildList(OO), delete this._parent[OO], this.children(OO).forEach((OO => {
              this.setParent(OO)
            })), delete this._children[OO]), Object.keys(this._in[OO]).forEach(DO), delete this._in[OO], delete this._preds[OO], Object.keys(this._out[OO]).forEach(DO), delete this._out[OO], delete this._sucs[OO], --this._nodeCount
          }
          return this
        }
        setParent(OO, DO) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === DO) DO = "\0";
          else {
            for (let MO = DO += ""; void 0 !== MO; MO = this.parent(MO))
              if (MO === OO) throw new Error("Setting " + DO + " as parent of " + OO + " would create a cycle");
            this.setNode(DO)
          }
          return this.setNode(OO), this._removeFromParentsChildList(OO), this._parent[OO] = DO, this._children[DO][OO] = !0, this
        }
        parent(OO) {
          if (this._isCompound) {
            let DO = this._parent[OO];
            if ("\0" !== DO) return DO
          }
        }
        children() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let DO = this._children[OO];
            if (DO) return Object.keys(DO)
          } else {
            if ("\0" === OO) return this.nodes();
            if (this.hasNode(OO)) return []
          }
          return []
        }
        predecessors(OO) {
          let DO = this._preds[OO];
          if (DO) return Object.keys(DO)
        }
        successors(OO) {
          let DO = this._sucs[OO];
          if (DO) return Object.keys(DO)
        }
        neighbors(OO) {
          let DO = this.predecessors(OO);
          if (DO) {
            let MO = new Set(DO),
              TO = this.successors(OO);
            if (TO)
              for (let OO of TO) MO.add(OO);
            return Array.from(MO.values())
          }
        }
        isLeaf(OO) {
          var DO;
          let MO;
          return MO = this.isDirected() ? this.successors(OO) : this.neighbors(OO), 0 === (null != (DO = null == MO ? void 0 : MO.length) ? DO : 0)
        }
        filterNodes(OO) {
          let DO = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          DO.setGraph(this.graph()), Object.entries(this._nodes).forEach((MO => {
            let [TO, SO] = MO;
            OO(TO) && DO.setNode(TO, SO)
          })), Object.values(this._edgeObjs).forEach((OO => {
            DO.hasNode(OO.v) && DO.hasNode(OO.w) && DO.setEdge(OO, this.edge(OO))
          }));
          let MO = {},
            TO = OO => {
              let SO = this.parent(OO);
              return !SO || DO.hasNode(SO) ? (MO[OO] = SO, SO) : SO in MO ? MO[SO] : TO(SO)
            };
          return this._isCompound && DO.nodes().forEach((OO => DO.setParent(OO, TO(OO)))), DO
        }
        setDefaultEdgeLabel(OO) {
          return this._defaultEdgeLabelFn = "function" != typeof OO ? () => OO : OO, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(OO, DO) {
          return OO.reduce(((OO, MO) => (void 0 !== DO ? this.setEdge(OO, MO, DO) : this.setEdge(OO, MO), MO))), this
        }
        setEdge(OO, DO, MO, TO) {
          let SO, HO, IO, uO, kO = !1;
          "object" == typeof OO && null !== OO && "v" in OO ? (SO = OO.v, HO = OO.w, IO = OO.name, 2 === arguments.length && (uO = DO, kO = !0)) : (SO = OO, HO = DO, IO = TO, arguments.length > 2 && (uO = MO, kO = !0)), SO = "" + SO, HO = "" + HO, void 0 !== IO && (IO = "" + IO);
          let QO = LO(this._isDirected, SO, HO, IO);
          if (QO in this._edgeLabels) return kO && (this._edgeLabels[QO] = uO), this;
          if (void 0 !== IO && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(SO), this.setNode(HO), this._edgeLabels[QO] = kO ? uO : this._defaultEdgeLabelFn(SO, HO, IO);
          let gO = function(OO, DO, MO, TO) {
            let SO = "" + DO,
              HO = "" + MO;
            if (!OO && SO > HO) {
              let OO = SO;
              SO = HO, HO = OO
            }
            let IO = {
              v: SO,
              w: HO
            };
            return TO && (IO.name = TO), IO
          }(this._isDirected, SO, HO, IO);
          return SO = gO.v, HO = gO.w, Object.freeze(gO), this._edgeObjs[QO] = gO, aO(this._preds[HO], SO), aO(this._sucs[SO], HO), this._in[HO][QO] = gO, this._out[SO][QO] = gO, this._edgeCount++, this
        }
        edge(OO, DO, MO) {
          let TO = 1 === arguments.length ? gO(this._isDirected, OO) : LO(this._isDirected, OO, DO, MO);
          return this._edgeLabels[TO]
        }
        edgeAsObj(OO, DO, MO) {
          let TO = 1 === arguments.length ? this.edge(OO) : this.edge(OO, DO, MO);
          return "object" != typeof TO || null === TO ? {
            label: TO
          } : TO
        }
        hasEdge(OO, DO, MO) {
          return (1 === arguments.length ? gO(this._isDirected, OO) : LO(this._isDirected, OO, DO, MO)) in this._edgeLabels
        }
        removeEdge(OO, DO, MO) {
          let TO = 1 === arguments.length ? gO(this._isDirected, OO) : LO(this._isDirected, OO, DO, MO),
            SO = this._edgeObjs[TO];
          if (SO) {
            let OO = SO.v,
              DO = SO.w;
            delete this._edgeLabels[TO], delete this._edgeObjs[TO], QO(this._preds[DO], OO), QO(this._sucs[OO], DO), delete this._in[DO][TO], delete this._out[OO][TO], this._edgeCount--
          }
          return this
        }
        inEdges(OO, DO) {
          return this.isDirected() ? this.filterEdges(this._in[OO], OO, DO) : this.nodeEdges(OO, DO)
        }
        outEdges(OO, DO) {
          return this.isDirected() ? this.filterEdges(this._out[OO], OO, DO) : this.nodeEdges(OO, DO)
        }
        nodeEdges(OO, DO) {
          if (OO in this._nodes) return this.filterEdges({
            ...this._in[OO],
            ...this._out[OO]
          }, OO, DO)
        }
        _removeFromParentsChildList(OO) {
          delete this._children[this._parent[OO]][OO]
        }
        filterEdges(OO, DO, MO) {
          if (!OO) return;
          let TO = Object.values(OO);
          return MO ? TO.filter((OO => OO.v === DO && OO.w === MO || OO.v === MO && OO.w === DO)) : TO
        }
      };

    function aO(OO, DO) {
      OO[DO] ? OO[DO]++ : OO[DO] = 1
    }

    function QO(OO, DO) {
      void 0 !== OO[DO] && !--OO[DO] && delete OO[DO]
    }

    function LO(OO, DO, MO, TO) {
      let SO = "" + DO,
        HO = "" + MO;
      if (!OO && SO > HO) {
        let OO = SO;
        SO = HO, HO = OO
      }
      return SO + "\x01" + HO + "\x01" + (void 0 === TO ? "\0" : TO)
    }

    function gO(OO, DO) {
      return LO(OO, DO.v, DO.w, DO.name)
    }

    function zO(OO) {
      let DO = {
          options: {
            directed: OO.isDirected(),
            multigraph: OO.isMultigraph(),
            compound: OO.isCompound()
          },
          nodes: EO(OO),
          edges: PO(OO)
        },
        MO = OO.graph();
      return void 0 !== MO && (DO.value = structuredClone(MO)), DO
    }

    function EO(OO) {
      return OO.nodes().map((DO => {
        let MO = OO.node(DO),
          TO = OO.parent(DO),
          SO = {
            v: DO
          };
        return void 0 !== MO && (SO.value = MO), void 0 !== TO && (SO.parent = TO), SO
      }))
    }

    function PO(OO) {
      return OO.edges().map((DO => {
        let MO = OO.edge(DO),
          TO = {
            v: DO.v,
            w: DO.w
          };
        return void 0 !== DO.name && (TO.name = DO.name), void 0 !== MO && (TO.value = MO), TO
      }))
    }

    function xO(OO) {
      let DO = new kO(OO.options);
      return void 0 !== OO.value && DO.setGraph(OO.value), OO.nodes.forEach((OO => {
        DO.setNode(OO.v, OO.value), OO.parent && DO.setParent(OO.v, OO.parent)
      })), OO.edges.forEach((OO => {
        DO.setEdge({
          v: OO.v,
          w: OO.w,
          name: OO.name
        }, OO.value)
      })), DO
    }
    uO({}, {
      read: () => xO,
      write: () => zO
    });
    var XO = {};
    uO(XO, {
      CycleException: () => yO,
      bellmanFord: () => wO,
      components: () => CO,
      dijkstra: () => UO,
      dijkstraAll: () => sO,
      findCycles: () => RO,
      floydWarshall: () => eO,
      isAcyclic: () => YO,
      postorder: () => lO,
      preorder: () => dO,
      prim: () => qO,
      shortestPaths: () => hO,
      tarjan: () => AO,
      topsort: () => iO
    });
    var pO = () => 1;

    function wO(OO, DO, MO, TO) {
      return function(OO, DO, MO, TO) {
        let SO, HO = {},
          IO = 0,
          uO = OO.nodes(),
          kO = function(OO) {
            let DO = HO[OO.v],
              TO = HO[OO.w];
            if (!DO || !TO) return;
            let IO = MO(OO);
            DO.distance + IO < TO.distance && (HO[OO.w] = {
              distance: DO.distance + IO,
              predecessor: OO.v
            }, SO = !0)
          },
          aO = function() {
            uO.forEach((function(OO) {
              TO(OO).forEach((function(DO) {
                let MO = DO.v === OO ? DO.v : DO.w,
                  TO = MO === DO.v ? DO.w : DO.v;
                kO({
                  v: MO,
                  w: TO
                })
              }))
            }))
          };
        uO.forEach((function(OO) {
          let MO = OO === DO ? 0 : Number.POSITIVE_INFINITY;
          HO[OO] = {
            distance: MO,
            predecessor: ""
          }
        }));
        let QO = uO.length;
        for (let LO = 1; LO < QO && (SO = !1, IO++, aO(), SO); LO++);
        if (IO === QO - 1 && (SO = !1, aO(), SO)) throw new Error("The graph contains a negative weight cycle");
        return HO
      }(OO, String(DO), MO || pO, TO || function(DO) {
        var MO;
        return null != (MO = OO.outEdges(DO)) ? MO : []
      })
    }

    function CO(OO) {
      let DO, MO = {},
        TO = [];

      function SO(TO) {
        var HO, IO;
        TO in MO || (MO[TO] = !0, DO.push(TO), null == (HO = OO.successors(TO)) || HO.forEach(SO), null == (IO = OO.predecessors(TO)) || IO.forEach(SO))
      }
      return OO.nodes().forEach((function(OO) {
        DO = [], SO(OO), DO.length && TO.push(DO)
      })), TO
    }
    var ZO = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((OO => OO.key))
        }
        has(OO) {
          return OO in this._keyIndices
        }
        priority(OO) {
          let DO = this._keyIndices[OO];
          if (void 0 !== DO) return this._arr[DO].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(OO, DO) {
          let MO = this._keyIndices,
            TO = String(OO);
          if (!(TO in MO)) {
            let OO = this._arr,
              SO = OO.length;
            return MO[TO] = SO, OO.push({
              key: TO,
              priority: DO
            }), this._decrease(SO), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let OO = this._arr.pop();
          return delete this._keyIndices[OO.key], this._heapify(0), OO.key
        }
        decrease(OO, DO) {
          let MO = this._keyIndices[OO];
          if (void 0 === MO) throw new Error(`Key not found: ${OO}`);
          let TO = this._arr[MO].priority;
          if (DO > TO) throw new Error(`New priority is greater than current priority. Key: ${OO} Old: ${TO} New: ${DO}`);
          this._arr[MO].priority = DO, this._decrease(MO)
        }
        _heapify(OO) {
          let DO = this._arr,
            MO = 2 * OO,
            TO = MO + 1,
            SO = OO;
          MO < DO.length && (SO = DO[MO].priority < DO[SO].priority ? MO : SO, TO < DO.length && (SO = DO[TO].priority < DO[SO].priority ? TO : SO), SO !== OO && (this._swap(OO, SO), this._heapify(SO)))
        }
        _decrease(OO) {
          let DO, MO = this._arr,
            TO = MO[OO].priority;
          for (; 0 !== OO && (DO = OO >> 1, !(MO[DO].priority < TO));) this._swap(OO, DO), OO = DO
        }
        _swap(OO, DO) {
          let MO = this._arr,
            TO = this._keyIndices,
            SO = MO[OO],
            HO = MO[DO];
          MO[OO] = HO, MO[DO] = SO, TO[HO.key] = OO, TO[SO.key] = DO
        }
      },
      KO = () => 1;

    function UO(OO, DO, MO, TO) {
      return function(OO, DO, MO, TO) {
        let SO, HO, IO = {},
          uO = new ZO,
          kO = function(OO) {
            let DO = OO.v !== SO ? OO.v : OO.w,
              TO = IO[DO];
            if (!TO) return;
            let kO = MO(OO),
              aO = HO.distance + kO;
            if (kO < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + OO + " Weight: " + kO);
            aO < TO.distance && (TO.distance = aO, TO.predecessor = SO, uO.decrease(DO, aO))
          };
        for (OO.nodes().forEach((function(OO) {
            let MO = OO === DO ? 0 : Number.POSITIVE_INFINITY;
            IO[OO] = {
              distance: MO,
              predecessor: ""
            }, uO.add(OO, MO)
          })); uO.size() > 0;) {
          SO = uO.removeMin();
          let OO = IO[SO];
          if (!OO || OO.distance === Number.POSITIVE_INFINITY) break;
          HO = OO, TO(SO).forEach(kO)
        }
        return IO
      }(OO, String(DO), MO || KO, TO || function(DO) {
        var MO;
        return null != (MO = OO.outEdges(DO)) ? MO : []
      })
    }

    function sO(OO, DO, MO) {
      return OO.nodes().reduce((function(TO, SO) {
        return TO[SO] = UO(OO, SO, DO, MO), TO
      }), {})
    }

    function AO(OO) {
      let DO = 0,
        MO = [],
        TO = {},
        SO = [];

      function HO(IO) {
        var uO;
        let kO = TO[IO] = {
          onStack: !0,
          lowlink: DO,
          index: DO++
        };
        if (MO.push(IO), null == (uO = OO.successors(IO)) || uO.forEach((function(OO) {
            if (OO in TO) {
              let DO = TO[OO];
              null != DO && DO.onStack && (kO.lowlink = Math.min(kO.lowlink, DO.index))
            } else {
              HO(OO);
              let DO = TO[OO];
              DO && (kO.lowlink = Math.min(kO.lowlink, DO.lowlink))
            }
          })), kO.lowlink === kO.index) {
          let OO, DO = [];
          do {
            OO = MO.pop();
            let SO = TO[OO];
            SO && (SO.onStack = !1), DO.push(OO)
          } while (IO !== OO);
          SO.push(DO)
        }
      }
      return OO.nodes().forEach((function(OO) {
        OO in TO || HO(OO)
      })), SO
    }

    function RO(OO) {
      return AO(OO).filter((function(DO) {
        var MO;
        let TO = DO[0];
        return !!TO && (DO.length > 1 || 1 === DO.length && (null != (MO = OO.outEdges(TO, TO)) ? MO : []).length > 0)
      }))
    }
    var jO = () => 1;

    function eO(OO, DO, MO) {
      return function(OO, DO, MO) {
        let TO = {},
          SO = OO.nodes();
        return SO.forEach((function(OO) {
          let HO = {};
          TO[OO] = HO, HO[OO] = {
            distance: 0,
            predecessor: ""
          }, SO.forEach((function(DO) {
            OO !== DO && (HO[DO] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), MO(OO).forEach((function(MO) {
            let TO = MO.v === OO ? MO.w : MO.v,
              SO = DO(MO);
            HO[TO] = {
              distance: SO,
              predecessor: OO
            }
          }))
        })), SO.forEach((function(OO) {
          let DO = TO[OO];
          DO && SO.forEach((function(MO) {
            let HO = TO[MO];
            HO && SO.forEach((function(MO) {
              let TO = HO[OO],
                SO = DO[MO],
                IO = HO[MO];
              if (TO && SO && IO) {
                let OO = TO.distance + SO.distance;
                OO < IO.distance && (IO.distance = OO, IO.predecessor = SO.predecessor)
              }
            }))
          }))
        })), TO
      }(OO, DO || jO, MO || function(DO) {
        var MO;
        return null != (MO = OO.outEdges(DO)) ? MO : []
      })
    }
    var yO = class extends Error {
      constructor(OO) {
        super(OO), this.name = "CycleException"
      }
    };

    function iO(OO) {
      let DO = {},
        MO = {},
        TO = [];
      if (OO.sinks().forEach((function SO(HO) {
          var IO;
          if (HO in MO) throw new yO;
          HO in DO || (MO[HO] = !0, DO[HO] = !0, null == (IO = OO.predecessors(HO)) || IO.forEach(SO), delete MO[HO], TO.push(HO))
        })), Object.keys(DO).length !== OO.nodeCount()) throw new yO;
      return TO
    }

    function YO(OO) {
      try {
        iO(OO)
      } catch (DO) {
        if (DO instanceof yO) return !1;
        throw DO
      }
      return !0
    }

    function WO(OO, DO, MO, TO, SO) {
      Array.isArray(DO) || (DO = [DO]);
      let HO = DO => {
          var MO;
          return null != (MO = OO.isDirected() ? OO.successors(DO) : OO.neighbors(DO)) ? MO : []
        },
        IO = {};
      return DO.forEach((function(DO) {
        if (!OO.hasNode(DO)) throw new Error("Graph does not have node: " + DO);
        SO = fO(OO, DO, "post" === MO, IO, HO, TO, SO)
      })), SO
    }

    function fO(OO, DO, MO, TO, SO, HO, IO) {
      return DO in TO || (TO[DO] = !0, MO || (IO = HO(IO, DO)), SO(DO).forEach((function(DO) {
        IO = fO(OO, DO, MO, TO, SO, HO, IO)
      })), MO && (IO = HO(IO, DO))), IO
    }

    function NO(OO, DO, MO) {
      return WO(OO, DO, MO, (function(OO, DO) {
        return OO.push(DO), OO
      }), [])
    }

    function lO(OO, DO) {
      return NO(OO, DO, "post")
    }

    function dO(OO, DO) {
      return NO(OO, DO, "pre")
    }

    function qO(OO, DO) {
      var MO;
      let TO, SO = new kO,
        HO = {},
        IO = new ZO;

      function uO(OO) {
        let MO = OO.v === TO ? OO.w : OO.v,
          SO = IO.priority(MO);
        if (void 0 !== SO) {
          let uO = DO(OO);
          uO < SO && (HO[MO] = TO, IO.decrease(MO, uO))
        }
      }
      if (0 === OO.nodeCount()) return SO;
      OO.nodes().forEach((function(OO) {
        IO.add(OO, Number.POSITIVE_INFINITY), SO.setNode(OO)
      }));
      let aO = OO.nodes()[0];
      void 0 !== aO && IO.decrease(aO, 0);
      let QO = !1;
      for (; IO.size() > 0;) {
        if (TO = IO.removeMin(), TO in HO) SO.setEdge(TO, HO[TO]);
        else {
          if (QO) throw new Error("Input graph is not connected: " + OO);
          QO = !0
        }
        null == (MO = OO.nodeEdges(TO)) || MO.forEach(uO)
      }
      return SO
    }

    function hO(OO, DO, MO, TO) {
      return function(OO, DO, MO, TO) {
        if (void 0 === MO) return UO(OO, DO, MO, TO);
        let SO = !1,
          HO = OO.nodes();
        for (let IO = 0; IO < HO.length; IO++) {
          let uO = HO[IO];
          if (void 0 === uO) continue;
          let kO = TO(uO);
          for (let OO = 0; OO < kO.length; OO++) {
            let DO = kO[OO];
            if (!DO) continue;
            let TO = DO.v === uO ? DO.v : DO.w;
            MO({
              v: TO,
              w: TO === DO.v ? DO.w : DO.v
            }) < 0 && (SO = !0)
          }
          if (SO) return wO(OO, DO, MO, TO)
        }
        return UO(OO, DO, MO, TO)
      }(OO, DO, MO, null != TO ? TO : DO => {
        var MO;
        return null != (MO = OO.outEdges(DO)) ? MO : []
      })
    }
    var rO = kO;

    function cO(OO, DO, MO, TO) {
      let SO = TO;
      for (; OO.hasNode(SO);) SO = nO(TO);
      return MO.dummy = DO, OO.setNode(SO, MO), SO
    }

    function JO(OO) {
      let DO = new rO({
        multigraph: OO.isMultigraph()
      }).setGraph(OO.graph());
      return OO.nodes().forEach((MO => {
        OO.children(MO).length || DO.setNode(MO, OO.node(MO))
      })), OO.edges().forEach((MO => {
        DO.setEdge(MO, OO.edge(MO))
      })), DO
    }

    function BO(OO, DO) {
      let MO, TO, SO = OO.x,
        HO = OO.y,
        IO = DO.x - SO,
        uO = DO.y - HO,
        kO = OO.width / 2,
        aO = OO.height / 2;
      if (!IO && !uO) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(uO) * kO > Math.abs(IO) * aO ? (uO < 0 && (aO = -aO), MO = aO * IO / uO, TO = aO) : (IO < 0 && (kO = -kO), MO = kO, TO = kO * uO / IO), {
        x: SO + MO,
        y: HO + TO
      }
    }

    function mO(OO) {
      let DO = OD(vO(OO) + 1).map((() => []));
      return OO.nodes().forEach((MO => {
        let TO = OO.node(MO),
          SO = TO.rank;
        void 0 !== SO && (DO[SO] || (DO[SO] = []), DO[SO][TO.order] = MO)
      })), DO
    }

    function FO(OO, DO, MO, TO) {
      let SO = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (SO.rank = MO, SO.order = TO), cO(OO, "border", SO, DO)
    }
    var tO = 65535;

    function oO(OO, DO) {
      if (DO.length > tO) {
        let MO = function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tO,
            MO = [];
          for (let TO = 0; TO < OO.length; TO += DO) {
            let SO = OO.slice(TO, TO + DO);
            MO.push(SO)
          }
          return MO
        }(DO);
        return OO(...MO.map((DO => OO(...DO))))
      }
      return OO(...DO)
    }

    function vO(OO) {
      let DO = OO.nodes().map((DO => {
        let MO = OO.node(DO).rank;
        return void 0 === MO ? Number.MIN_VALUE : MO
      }));
      return oO(Math.max, DO)
    }

    function VO(OO, DO) {
      let MO = Date.now();
      try {
        return DO()
      } finally {
        console.log(OO + " time: " + (Date.now() - MO) + "ms")
      }
    }

    function bO(OO, DO) {
      return DO()
    }
    var GO = 0;

    function nO(OO) {
      return OO + "" + ++GO
    }

    function OD(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == DO && (DO = OO, OO = 0);
      let TO = OO => OO < DO;
      MO < 0 && (TO = OO => DO < OO);
      let SO = [];
      for (let HO = OO; TO(HO); HO += MO) SO.push(HO);
      return SO
    }

    function DD(OO, DO) {
      let MO = {};
      for (let TO of DO) void 0 !== OO[TO] && (MO[TO] = OO[TO]);
      return MO
    }

    function MD(OO, DO) {
      let MO;
      return MO = "string" == typeof DO ? OO => OO[DO] : DO, Object.entries(OO).reduce(((OO, DO) => {
        let [TO, SO] = DO;
        return OO[TO] = MO(SO, TO), OO
      }), {})
    }
    var TD = "\0";

    function SD(OO, DO, MO) {
      var TO, SO, HO, IO, uO, kO;
      if (!(OO && DO && MO && "edge" === DO.dummy && "edge" === MO.dummy && DO.edgeObj && MO.edgeObj && OO[DO.edgeObj.v] && OO[MO.edgeObj.v] && OO[DO.edgeObj.w] && OO[MO.edgeObj.w])) return 0;
      let aO = !0;
      DO.edgeObj.w === MO.edgeObj.w && (aO = !1);
      let QO = aO ? null != (SO = null == (TO = OO[DO.edgeObj.v]) ? void 0 : TO.rank) ? SO : NaN : null != (IO = null == (HO = OO[DO.edgeObj.w]) ? void 0 : HO.rank) ? IO : NaN,
        LO = Object.entries(OO).find((OO => {
          var MO, TO;
          return (null == (MO = OO[1].edgeObj) ? void 0 : MO.v) === DO.edgeObj.v && (null == (TO = OO[1].edgeObj) ? void 0 : TO.w) === DO.edgeObj.w && OO[1].rank === QO
        })),
        gO = Object.entries(OO).find((OO => {
          var DO, TO;
          return (null == (DO = OO[1].edgeObj) ? void 0 : DO.v) === MO.edgeObj.v && (null == (TO = OO[1].edgeObj) ? void 0 : TO.w) === MO.edgeObj.w && OO[1].rank === QO
        }));
      if (!LO || !gO) return 0;
      let zO = null != (uO = LO[1].order) ? uO : NaN,
        EO = null != (kO = gO[1].order) ? kO : NaN;
      return isNaN(zO - EO) ? 0 : zO - EO
    }
    var HD = "3.1.1";

    function ID(OO) {
      OO._prev._next = OO._next, OO._next._prev = OO._prev, delete OO._next, delete OO._prev
    }

    function uD(OO, DO) {
      if ("_next" !== OO && "_prev" !== OO) return DO
    }
    var kD = class {
        constructor() {
          SO(this, "_sentinel");
          let OO = {};
          OO._next = OO._prev = OO, this._sentinel = OO
        }
        dequeue() {
          let OO = this._sentinel,
            DO = OO._prev;
          if (DO !== OO) return ID(DO), DO
        }
        enqueue(OO) {
          let DO = this._sentinel;
          OO._prev && OO._next && ID(OO), OO._next = DO._next, DO._next._prev = OO, DO._next = OO, OO._prev = DO
        }
        toString() {
          let OO = [],
            DO = this._sentinel,
            MO = DO._prev;
          for (; MO !== DO;) OO.push(JSON.stringify(MO, uD)), MO = MO._prev;
          return "[" + OO.join(", ") + "]"
        }
      },
      aD = () => 1;

    function QD(OO, DO) {
      if (OO.nodeCount() <= 1) return [];
      let MO = function(OO, DO) {
        let MO = new rO,
          TO = 0,
          SO = 0;
        OO.nodes().forEach((OO => {
          MO.setNode(OO, {
            v: OO,
            in: 0,
            out: 0
          })
        })), OO.edges().forEach((OO => {
          let HO = MO.edge(OO.v, OO.w) || 0,
            IO = DO(OO),
            uO = HO + IO;
          MO.setEdge(OO.v, OO.w, uO);
          let kO = MO.node(OO.v),
            aO = MO.node(OO.w);
          SO = Math.max(SO, kO.out += IO), TO = Math.max(TO, aO.in += IO)
        }));
        let HO = function(OO) {
            let DO = [];
            for (let MO = 0; MO < OO; MO++) DO.push(MO);
            return DO
          }(SO + TO + 3).map((() => new kD)),
          IO = TO + 1;
        return MO.nodes().forEach((OO => {
          gD(HO, IO, MO.node(OO))
        })), {
          graph: MO,
          buckets: HO,
          zeroIdx: IO
        }
      }(OO, DO || aD);
      return function(OO, DO, MO) {
        var TO;
        let SO, HO = [],
          IO = DO[DO.length - 1],
          uO = DO[0];
        for (; OO.nodeCount();) {
          for (; SO = uO.dequeue();) LD(OO, DO, MO, SO);
          for (; SO = IO.dequeue();) LD(OO, DO, MO, SO);
          if (OO.nodeCount())
            for (let IO = DO.length - 2; IO > 0; --IO)
              if (SO = null == (TO = DO[IO]) ? void 0 : TO.dequeue(), SO) {
                HO = HO.concat(LD(OO, DO, MO, SO, !0) || []);
                break
              }
        }
        return HO
      }(MO.graph, MO.buckets, MO.zeroIdx).flatMap((DO => OO.outEdges(DO.v, DO.w) || []))
    }

    function LD(OO, DO, MO, TO, SO) {
      let HO = [],
        IO = SO ? HO : void 0;
      return (OO.inEdges(TO.v) || []).forEach((TO => {
        let IO = OO.edge(TO),
          uO = OO.node(TO.v);
        SO && HO.push({
          v: TO.v,
          w: TO.w
        }), uO.out -= IO, gD(DO, MO, uO)
      })), (OO.outEdges(TO.v) || []).forEach((TO => {
        let SO = OO.edge(TO),
          HO = TO.w,
          IO = OO.node(HO);
        IO.in -= SO, gD(DO, MO, IO)
      })), OO.removeNode(TO.v), IO
    }

    function gD(OO, DO, MO) {
      var TO, SO, HO;
      MO.out ? MO.in ? null == (HO = OO[MO.out - MO.in + DO]) || HO.enqueue(MO) : null == (SO = OO[OO.length - 1]) || SO.enqueue(MO) : null == (TO = OO[0]) || TO.enqueue(MO)
    }

    function zD(OO, DO) {
      var MO;
      ("greedy" === OO.graph().acyclicer ? QD(OO, (MO = OO, OO => MO.edge(OO).weight)) : function(OO, DO) {
        let MO = [],
          TO = {},
          SO = {};

        function HO(DO) {
          Object.hasOwn(SO, DO) || (SO[DO] = !0, TO[DO] = !0, OO.outEdges(DO).forEach((OO => {
            Object.hasOwn(TO, OO.w) ? MO.push(OO) : HO(OO.w)
          })), delete TO[DO])
        }

        function IO(HO) {
          var uO;
          Object.hasOwn(SO, HO) || (SO[HO] = !0, TO[HO] = !0, null == (uO = OO.outEdges(HO)) || uO.forEach((SO => {
            var uO, kO;
            Object.hasOwn(TO, SO.w) || (null == (uO = DO.node(HO)) ? void 0 : uO.rank) > (null == (kO = DO.node(SO.w)) ? void 0 : kO.rank) && function(OO, DO, MO) {
              let TO = new Set;

              function SO(DO) {
                var HO;
                if (OO.sources().includes(DO)) return !0;
                TO.add(DO);
                for (let IO of null != (HO = OO.inEdges(DO)) ? HO : [])
                  if ((IO.v !== MO.v || IO.w !== MO.w) && !TO.has(IO.v) && SO(IO.v)) return !0;
                return !1
              }
              return SO(DO)
            }(OO, SO.w, SO) ? MO.push(SO) : IO(SO.w)
          })), delete TO[HO])
        }
        let uO = HO;
        return DO && "function" == typeof DO.node && (uO = IO), OO.sources().forEach(uO), OO.nodes().forEach(uO), MO
      }(OO, null != DO ? DO : null)).forEach((DO => {
        let MO = OO.edge(DO);
        OO.removeEdge(DO), MO.forwardName = DO.name, MO.reversed = !0, OO.setEdge(DO.w, DO.v, MO, nO("rev"))
      }))
    }

    function ED(OO) {
      OO.graph().dummyChains = [], OO.edges().forEach((DO => function(OO, DO) {
        let MO, TO, SO, HO = DO.v,
          IO = OO.node(HO).rank,
          uO = DO.w,
          kO = OO.node(uO).rank,
          aO = DO.name,
          QO = OO.edge(DO),
          LO = QO.labelRank;
        if (kO === IO + 1) return;
        for (OO.removeEdge(DO), SO = 0, ++IO; IO < kO; ++SO, ++IO) QO.points = [], TO = {
          width: 0,
          height: 0,
          edgeLabel: QO,
          edgeObj: DO,
          rank: IO
        }, MO = cO(OO, "edge", TO, "_d"), IO === LO && (TO.width = QO.width, TO.height = QO.height, TO.dummy = "edge-label", TO.labelpos = QO.labelpos), OO.setEdge(HO, MO, {
          weight: QO.weight
        }, aO), 0 === SO && OO.graph().dummyChains.push(MO), HO = MO;
        OO.setEdge(HO, uO, {
          weight: QO.weight
        }, aO)
      }(OO, DO)))
    }

    function PD(OO) {
      let DO = {};
      OO.sources().forEach((function MO(TO) {
        let SO = OO.node(TO);
        if (Object.hasOwn(DO, TO)) return SO.rank;
        DO[TO] = !0;
        let HO = OO.outEdges(TO),
          IO = HO ? HO.map((DO => null == DO ? Number.POSITIVE_INFINITY : MO(DO.w) - OO.edge(DO).minlen)) : [],
          uO = oO(Math.min, IO);
        return uO === Number.POSITIVE_INFINITY && (uO = 0), SO.rank = uO
      }))
    }

    function xD(OO, DO) {
      return OO.node(DO.w).rank - OO.node(DO.v).rank - OO.edge(DO).minlen
    }
    var XD = function(OO) {
      let DO = new rO({
          directed: !1
        }),
        MO = OO.nodes();
      if (0 === MO.length) throw new Error("Graph must have at least one node");
      let TO, SO, HO = MO[0],
        IO = OO.nodeCount();
      for (DO.setNode(HO, {}); pD(DO, OO) < IO && (TO = wD(DO, OO), TO);) SO = DO.hasNode(TO.v) ? xD(OO, TO) : -xD(OO, TO), CD(DO, OO, SO);
      return DO
    };

    function pD(OO, DO) {
      return OO.nodes().forEach((function MO(TO) {
        let SO = DO.nodeEdges(TO);
        SO && SO.forEach((SO => {
          let HO = SO.v,
            IO = TO === HO ? SO.w : HO;
          !OO.hasNode(IO) && !xD(DO, SO) && (OO.setNode(IO, {}), OO.setEdge(TO, IO, {}), MO(IO))
        }))
      })), OO.nodeCount()
    }

    function wD(OO, DO) {
      return DO.edges().reduce(((MO, TO) => {
        let SO = Number.POSITIVE_INFINITY;
        return OO.hasNode(TO.v) !== OO.hasNode(TO.w) && (SO = xD(DO, TO)), SO < MO[0] ? [SO, TO] : MO
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function CD(OO, DO, MO) {
      OO.nodes().forEach((OO => DO.node(OO).rank += MO))
    }
    var {
      preorder: ZD,
      postorder: KD
    } = XO, UD = sD;

    function sD(OO) {
      OO = function(OO) {
        let DO = (new rO).setGraph(OO.graph());
        return OO.nodes().forEach((MO => DO.setNode(MO, OO.node(MO)))), OO.edges().forEach((MO => {
          let TO = DO.edge(MO.v, MO.w) || {
              weight: 0,
              minlen: 1
            },
            SO = OO.edge(MO);
          DO.setEdge(MO.v, MO.w, {
            weight: TO.weight + SO.weight,
            minlen: Math.max(TO.minlen, SO.minlen)
          })
        })), DO
      }(OO), PD(OO);
      let DO, MO, TO = XD(OO);
      for (jD(TO), AD(TO, OO); DO = yD(TO);) MO = iD(TO, OO, DO), YD(TO, OO, DO, MO)
    }

    function AD(OO, DO) {
      let MO = KD(OO, OO.nodes());
      MO = MO.slice(0, MO.length - 1), MO.forEach((MO => function(OO, DO, MO) {
        let TO = OO.node(MO).parent,
          SO = OO.edge(MO, TO);
        SO.cutvalue = RD(OO, DO, MO)
      }(OO, DO, MO)))
    }

    function RD(OO, DO, MO) {
      let TO = OO.node(MO).parent,
        SO = !0,
        HO = DO.edge(MO, TO),
        IO = 0;
      HO || (SO = !1, HO = DO.edge(TO, MO)), IO = HO.weight;
      let uO = DO.nodeEdges(MO);
      return uO && uO.forEach((HO => {
        let uO = HO.v === MO,
          kO = uO ? HO.w : HO.v;
        if (kO !== TO) {
          let TO = uO === SO,
            aO = DO.edge(HO).weight;
          if (IO += TO ? aO : -aO, function(OO, DO, MO) {
              return OO.hasEdge(DO, MO)
            }(OO, MO, kO)) {
            let DO = OO.edge(MO, kO).cutvalue;
            IO += TO ? -DO : DO
          }
        }
      })), IO
    }

    function jD(OO, DO) {
      arguments.length < 2 && (DO = OO.nodes()[0]), eD(OO, {}, 1, DO)
    }

    function eD(OO, DO, MO, TO, SO) {
      let HO = MO,
        IO = OO.node(TO);
      DO[TO] = !0;
      let uO = OO.neighbors(TO);
      return uO && uO.forEach((SO => {
        Object.hasOwn(DO, SO) || (MO = eD(OO, DO, MO, SO, TO))
      })), IO.low = HO, IO.lim = MO++, SO ? IO.parent = SO : delete IO.parent, MO
    }

    function yD(OO) {
      return OO.edges().find((DO => OO.edge(DO).cutvalue < 0))
    }

    function iD(OO, DO, MO) {
      let TO = MO.v,
        SO = MO.w;
      DO.hasEdge(TO, SO) || (TO = MO.w, SO = MO.v);
      let HO = OO.node(TO),
        IO = OO.node(SO),
        uO = HO,
        kO = !1;
      return HO.lim > IO.lim && (uO = IO, kO = !0), DO.edges().filter((DO => kO === WD(OO, OO.node(DO.v), uO) && kO !== WD(OO, OO.node(DO.w), uO))).reduce(((OO, MO) => xD(DO, MO) < xD(DO, OO) ? MO : OO))
    }

    function YD(OO, DO, MO, TO) {
      let SO = MO.v,
        HO = MO.w;
      OO.removeEdge(SO, HO), OO.setEdge(TO.v, TO.w, {}), jD(OO), AD(OO, DO),
        function(OO, DO) {
          let MO = OO.nodes().find((DO => !OO.node(DO).parent));
          if (!MO) return;
          let TO = ZD(OO, [MO]);
          TO = TO.slice(1), TO.forEach((MO => {
            let TO = OO.node(MO).parent,
              SO = DO.edge(MO, TO),
              HO = !1;
            SO || (SO = DO.edge(TO, MO), HO = !0), DO.node(MO).rank = DO.node(TO).rank + (HO ? SO.minlen : -SO.minlen)
          }))
        }(OO, DO)
    }

    function WD(OO, DO, MO) {
      return MO.low <= DO.lim && DO.lim <= MO.lim
    }
    sD.initLowLimValues = jD, sD.initCutValues = AD, sD.calcCutValue = RD, sD.leaveEdge = yD, sD.enterEdge = iD, sD.exchangeEdges = YD;
    var fD = function(OO) {
      let DO = OO.graph().ranker;
      if ("function" == typeof DO) return DO(OO);
      switch (DO) {
        case "network-simplex":
        default:
          lD(OO);
          break;
        case "tight-tree":
          ! function(OO) {
            PD(OO), XD(OO)
          }(OO);
          break;
        case "longest-path":
          ND(OO);
        case "none":
      }
    };
    var ND = PD;

    function lD(OO) {
      UD(OO)
    }
    var dD = function(OO) {
      let DO = function(OO) {
          let DO = {},
            MO = 0;

          function TO(SO) {
            let HO = MO;
            OO.children(SO).forEach(TO), DO[SO] = {
              low: HO,
              lim: MO++
            }
          }
          return OO.children(TD).forEach(TO), DO
        }(OO),
        MO = OO.graph();
      if (!Array.isArray(MO.dummyChains)) return;
      MO.dummyChains.forEach((MO => {
        let TO = OO.node(MO),
          SO = TO.edgeObj,
          HO = function(OO, DO, MO, TO) {
            let SO, HO = [],
              IO = [],
              uO = Math.min(DO[MO].low, DO[TO].low),
              kO = Math.max(DO[MO].lim, DO[TO].lim);
            SO = MO;
            do {
              SO = OO.parent(SO), HO.push(SO)
            } while (SO && (DO[SO].low > uO || kO > DO[SO].lim));
            let aO = SO,
              QO = TO;
            for (;
              (QO = OO.parent(QO)) !== aO;) IO.push(QO);
            return {
              path: HO.concat(IO.reverse()),
              lca: aO
            }
          }(OO, DO, SO.v, SO.w),
          IO = HO.path,
          uO = HO.lca,
          kO = 0,
          aO = IO[kO],
          QO = !0;
        for (; MO !== SO.w;) {
          if (TO = OO.node(MO), QO) {
            for (;
              (aO = IO[kO]) !== uO && OO.node(aO).maxRank < TO.rank;) kO++;
            aO === uO && (QO = !1)
          }
          if (!QO) {
            for (; kO < IO.length - 1 && OO.node(IO[kO + 1]).minRank <= TO.rank;) kO++;
            aO = IO[kO]
          }
          void 0 !== aO && OO.setParent(MO, aO), MO = OO.successors(MO)[0]
        }
      }))
    };

    function qD(OO) {
      let DO = cO(OO, "root", {}, "_root"),
        MO = function(OO) {
          let DO = {};

          function MO(TO, SO) {
            let HO = OO.children(TO);
            HO && HO.length && HO.forEach((OO => MO(OO, SO + 1))), DO[TO] = SO
          }
          return OO.children(TD).forEach((OO => MO(OO, 1))), DO
        }(OO),
        TO = Object.values(MO),
        SO = oO(Math.max, TO) - 1,
        HO = 2 * SO + 1;
      OO.graph().nestingRoot = DO, OO.edges().forEach((DO => OO.edge(DO).minlen *= HO));
      let IO = function(OO) {
        return OO.edges().reduce(((DO, MO) => DO + OO.edge(MO).weight), 0)
      }(OO) + 1;
      OO.children(TD).forEach((TO => {
        hD(OO, DO, HO, IO, SO, MO, TO)
      })), OO.graph().nodeRankFactor = HO
    }

    function hD(OO, DO, MO, TO, SO, HO, IO) {
      var uO;
      let kO = OO.children(IO);
      if (!kO.length) return void(IO !== DO && OO.setEdge(DO, IO, {
        weight: 0,
        minlen: MO
      }));
      let aO = FO(OO, "_bt"),
        QO = FO(OO, "_bb"),
        LO = OO.node(IO);
      OO.setParent(aO, IO), LO.borderTop = aO, OO.setParent(QO, IO), LO.borderBottom = QO, kO.forEach((uO => {
        var kO;
        hD(OO, DO, MO, TO, SO, HO, uO);
        let LO = OO.node(uO),
          gO = LO.borderTop ? LO.borderTop : uO,
          zO = LO.borderBottom ? LO.borderBottom : uO,
          EO = LO.borderTop ? TO : 2 * TO,
          PO = gO !== zO ? 1 : SO - (null != (kO = HO[IO]) ? kO : 0) + 1;
        OO.setEdge(aO, gO, {
          weight: EO,
          minlen: PO,
          nestingEdge: !0
        }), OO.setEdge(zO, QO, {
          weight: EO,
          minlen: PO,
          nestingEdge: !0
        })
      })), OO.parent(IO) || OO.setEdge(DO, aO, {
        weight: 0,
        minlen: SO + (null != (uO = HO[IO]) ? uO : 0)
      })
    }
    var rD = function(OO) {
      OO.children(TD).forEach((function DO(MO) {
        let TO = OO.children(MO),
          SO = OO.node(MO);
        if (TO.length && TO.forEach(DO), SO && Object.hasOwn(SO, "minRank")) {
          SO.borderLeft = [], SO.borderRight = [];
          for (let DO = SO.minRank, TO = SO.maxRank + 1; DO < TO; ++DO) cD(OO, "borderLeft", "_bl", MO, SO, DO), cD(OO, "borderRight", "_br", MO, SO, DO)
        }
      }))
    };

    function cD(OO, DO, MO, TO, SO, HO) {
      let IO = {
          width: 0,
          height: 0,
          rank: HO,
          borderType: DO
        },
        uO = SO[DO][HO - 1],
        kO = cO(OO, "border", IO, MO);
      SO[DO][HO] = kO, OO.setParent(kO, TO), uO && OO.setEdge(uO, kO, {
        weight: 1
      })
    }

    function JD(OO) {
      var DO;
      let MO = null == (DO = OO.graph().rankdir) ? void 0 : DO.toLowerCase();
      ("bt" === MO || "rl" === MO) && function(OO) {
        OO.nodes().forEach((DO => FD(OO.node(DO)))), OO.edges().forEach((DO => {
          var MO;
          let TO = OO.edge(DO);
          null == (MO = TO.points) || MO.forEach(FD), Object.hasOwn(TO, "y") && FD(TO)
        }))
      }(OO), ("lr" === MO || "rl" === MO) && (function(OO) {
        OO.nodes().forEach((DO => tD(OO.node(DO)))), OO.edges().forEach((DO => {
          var MO;
          let TO = OO.edge(DO);
          null == (MO = TO.points) || MO.forEach(tD), Object.hasOwn(TO, "x") && tD(TO)
        }))
      }(OO), BD(OO))
    }

    function BD(OO) {
      OO.nodes().forEach((DO => mD(OO.node(DO)))), OO.edges().forEach((DO => mD(OO.edge(DO))))
    }

    function mD(OO) {
      let DO = OO.width;
      OO.width = OO.height, OO.height = DO
    }

    function FD(OO) {
      OO.y = -OO.y
    }

    function tD(OO) {
      let DO = OO.x;
      OO.x = OO.y, OO.y = DO
    }

    function oD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        MO = {},
        TO = OO.nodes().filter((DO => !OO.children(DO).length)),
        SO = TO.map((DO => OO.node(DO).rank)),
        HO = OD(oO(Math.max, SO) + 1).map((() => []));
      return TO.sort(((DO, MO) => OO.node(DO).rank - OO.node(MO).rank)).forEach((function TO(SO) {
        if (MO[SO]) return;
        MO[SO] = !0;
        let IO = OO.node(SO);
        HO[IO.rank].push(SO);
        let uO = OO.successors(SO);
        uO && [...uO].sort(((MO, TO) => function(MO, TO) {
          let SO = OO.node(MO),
            HO = OO.node(TO);
          return SD(DO, SO, HO)
        }(MO, TO))).forEach(TO)
      })), HO
    }

    function vD(OO, DO) {
      let MO = 0;
      for (let TO = 1; TO < DO.length; ++TO) MO += VD(OO, DO[TO - 1], DO[TO]);
      return MO
    }

    function VD(OO, DO, MO) {
      let TO = function(OO, DO) {
          return OO.reduce(((OO, MO, TO) => (OO[MO] = DO[TO], OO)), {})
        }(MO, MO.map(((OO, DO) => DO))),
        SO = DO.flatMap((DO => {
          let MO = OO.outEdges(DO);
          return MO ? MO.map((DO => ({
            pos: TO[DO.w],
            weight: OO.edge(DO).weight
          }))).sort(((OO, DO) => OO.pos - DO.pos)) : []
        })),
        HO = 1;
      for (; HO < MO.length;) HO <<= 1;
      let IO = 2 * HO - 1;
      HO -= 1;
      let uO = new Array(IO).fill(0),
        kO = 0;
      return SO.forEach((OO => {
        let DO = OO.pos + HO;
        uO[DO] += OO.weight;
        let MO = 0;
        for (; DO > 0;) DO % 2 && (MO += uO[DO + 1]), DO = DO - 1 >> 1, uO[DO] += OO.weight;
        kO += OO.weight * MO
      })), kO
    }

    function bD(OO, DO) {
      let MO = {};
      return OO.forEach(((OO, DO) => {
          let TO = {
            indegree: 0,
            in: [],
            out: [],
            vs: [OO.v],
            i: DO
          };
          void 0 !== OO.barycenter && (TO.barycenter = OO.barycenter, TO.weight = OO.weight), MO[OO.v] = TO
        })), DO.edges().forEach((OO => {
          let DO = MO[OO.v],
            TO = MO[OO.w];
          void 0 !== DO && void 0 !== TO && (TO.indegree++, DO.out.push(TO))
        })),
        function(OO) {
          let DO = [];

          function MO(OO) {
            return DO => {
              DO.merged || (void 0 === DO.barycenter || void 0 === OO.barycenter || DO.barycenter >= OO.barycenter) && function(OO, DO) {
                let MO = 0,
                  TO = 0;
                OO.weight && (MO += OO.barycenter * OO.weight, TO += OO.weight), DO.weight && (MO += DO.barycenter * DO.weight, TO += DO.weight), OO.vs = DO.vs.concat(OO.vs), OO.barycenter = MO / TO, OO.weight = TO, OO.i = Math.min(DO.i, OO.i), DO.merged = !0
              }(OO, DO)
            }
          }

          function TO(DO) {
            return MO => {
              MO.in.push(DO), 0 === --MO.indegree && OO.push(MO)
            }
          }
          for (; OO.length;) {
            let SO = OO.pop();
            DO.push(SO), SO.in.reverse().forEach(MO(SO)), SO.out.forEach(TO(SO))
          }
          return DO.filter((OO => !OO.merged)).map((OO => DD(OO, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(MO).filter((OO => !OO.indegree)))
    }

    function GD(OO, DO, MO, TO, SO) {
      let HO = {},
        IO = null,
        uO = null,
        kO = SO;
      "boolean" == typeof DO ? (kO = DO, HO = {}) : DO && (HO = DO, IO = null != MO ? MO : null, uO = null != TO ? TO : null);
      let aO = function(OO, DO) {
          let MO = {
            lhs: [],
            rhs: []
          };
          return OO.forEach((OO => {
            DO(OO) ? MO.lhs.push(OO) : MO.rhs.push(OO)
          })), MO
        }(OO, (OO => Object.hasOwn(OO, "barycenter"))),
        QO = aO.lhs,
        LO = aO.rhs.sort(((OO, DO) => DO.i - OO.i)),
        gO = [],
        zO = 0,
        EO = 0,
        PO = 0;
      QO.sort(function(OO, DO, MO) {
        return (TO, SO) => {
          if (TO.barycenter < SO.barycenter) return -1;
          if (TO.barycenter > SO.barycenter) return 1;
          if (OO && ("string" == typeof TO.vs[0] || "string" == typeof SO.vs[0])) {
            let MO = OO.node(TO.vs[0]),
              HO = OO.node(SO.vs[0]),
              IO = SD(DO, MO, HO);
            if (0 !== IO) return IO
          }
          return MO ? SO.i - TO.i : TO.i - SO.i
        }
      }(uO, IO, !!kO));
      for (let [XO, pO] of Object.entries(HO)) {
        let OO = QO.findIndex((OO => OO.vs[0] === XO));
        QO.splice(OO + 1, 0, pO)
      }
      PO = nD(gO, LO, PO), QO.forEach((OO => {
        PO += OO.vs.length, gO.push(OO.vs), zO += OO.barycenter * OO.weight, EO += OO.weight, PO = nD(gO, LO, PO)
      }));
      let xO = {
        vs: gO.flat(1)
      };
      return EO && (xO.barycenter = zO / EO, xO.weight = EO), xO
    }

    function nD(OO, DO, MO) {
      let TO;
      for (; DO.length && (TO = DO[DO.length - 1]).i <= MO;) DO.pop(), OO.push(TO.vs), MO++;
      return MO
    }

    function OM(OO, DO, MO, TO, SO) {
      var HO, IO, uO, kO, aO, QO, LO, gO, zO, EO, PO;
      let xO = null,
        XO = SO;
      "boolean" == typeof TO ? (XO = TO, xO = null) : void 0 !== TO && (xO = TO);
      let pO = OO.children(DO),
        wO = OO.node(DO),
        CO = wO ? wO.borderLeft : void 0,
        ZO = wO ? wO.borderRight : void 0,
        KO = {};
      CO && (pO = pO.filter((OO => OO !== CO && OO !== ZO)));
      let UO = function(OO) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((DO => {
          let MO = OO.inEdges(DO);
          if (!MO || !MO.length) return {
            v: DO
          };
          {
            let TO = MO.reduce(((DO, MO) => {
              let TO = OO.edge(MO),
                SO = OO.node(MO.v);
              return {
                sum: DO.sum + TO.weight * SO.order,
                weight: DO.weight + TO.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: DO,
              barycenter: TO.sum / TO.weight,
              weight: TO.weight
            }
          }
        }))
      }(OO, pO);
      UO.forEach((DO => {
        if (OO.children(DO.v).length) {
          let {
            result: TO
          } = OM(OO, DO.v, MO, xO, XO);
          KO[DO.v] = TO, Object.hasOwn(TO, "barycenter") && function(OO, DO) {
            void 0 !== OO.barycenter ? (OO.barycenter = (OO.barycenter * OO.weight + DO.barycenter * DO.weight) / (OO.weight + DO.weight), OO.weight += DO.weight) : (OO.barycenter = DO.barycenter, OO.weight = DO.weight)
          }(DO, TO)
        }
      }));
      let sO = bD(UO, MO);
      ! function(OO, DO) {
        OO.forEach((OO => {
          OO.vs = OO.vs.flatMap((OO => DO[OO] ? DO[OO].vs : OO))
        }))
      }(sO, KO);
      let AO = {},
        RO = !1;
      for (let eO = 0; eO < sO.length; eO++)
        for (let DO = eO + 1; DO < sO.length; DO++)
          if (sO[eO] && sO[DO] && null != (HO = sO[eO]) && HO.barycenter && null != (IO = sO[DO]) && IO.barycenter && (null == (uO = sO[eO]) ? void 0 : uO.barycenter) === sO[DO].barycenter) {
            let MO = null != (aO = null == (kO = sO[eO]) ? void 0 : kO.vs[0]) ? aO : "",
              TO = null != (LO = null == (QO = sO[DO]) ? void 0 : QO.vs[0]) ? LO : "",
              SO = OO.node(MO),
              HO = OO.node(TO);
            if ("edge" === SO.dummy && "edge" === HO.dummy && (null == (gO = SO.edgeObj) ? void 0 : gO.v) === (null == (zO = HO.edgeObj) ? void 0 : zO.v) && (null == (EO = SO.edgeObj) ? void 0 : EO.w) === (null == (PO = HO.edgeObj) ? void 0 : PO.w)) {
              if (SO.edgeLabel.reversed) {
                AO[TO] = sO[eO], sO.splice(eO, 1), eO--;
                break
              }
              AO[MO] = sO[DO], sO.splice(DO, 1), DO--
            } else RO = !0
          } let jO = GD(sO, AO, xO, OO, XO);
      if (CO && ZO) {
        jO.vs = [CO, jO.vs, ZO].flat(1);
        let DO = OO.predecessors(CO);
        if (DO && DO.length) {
          let MO = OO.node(DO[0]),
            TO = OO.predecessors(ZO),
            SO = OO.node(TO[0]);
          Object.hasOwn(jO, "barycenter") || (jO.barycenter = 0, jO.weight = 0), jO.barycenter = (jO.barycenter * jO.weight + MO.order + SO.order) / (jO.weight + 2), jO.weight += 2
        }
      }
      return Object.defineProperty(jO, "result", {
        value: jO,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(jO, "usedBias", {
        value: RO,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), jO
    }

    function DM(OO, DO, MO, TO) {
      TO || (TO = OO.nodes());
      let SO = function(OO) {
          let DO;
          for (; OO.hasNode(DO = nO("_root")););
          return DO
        }(OO),
        HO = new rO({
          compound: !0
        }).setGraph({
          root: SO
        }).setDefaultNodeLabel((DO => OO.node(DO)));
      return TO.forEach((TO => {
        let IO = OO.node(TO),
          uO = OO.parent(TO);
        if (IO.rank === DO || IO.minRank <= DO && DO <= IO.maxRank) {
          HO.setNode(TO), HO.setParent(TO, uO || SO);
          let kO = OO[MO](TO);
          kO && kO.forEach((DO => {
            let MO = DO.v === TO ? DO.w : DO.v,
              SO = HO.edge(MO, TO),
              IO = void 0 !== SO ? SO.weight : 0;
            HO.setEdge(MO, TO, {
              weight: OO.edge(DO).weight + IO
            })
          })), Object.hasOwn(IO, "minRank") && HO.setNode(TO, {
            borderLeft: IO.borderLeft[DO],
            borderRight: IO.borderRight[DO]
          })
        }
      })), HO
    }

    function MM(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof DO.customOrder) return void DO.customOrder(OO, MM);
      let TO = vO(OO),
        SO = TM(OO, OD(1, TO + 1), "inEdges"),
        HO = TM(OO, OD(TO - 1, -1, -1), "outEdges"),
        IO = oD(OO, MO);
      if (HM(OO, IO), DO.disableOptimalOrderHeuristic) return;
      let uO, kO = Number.POSITIVE_INFINITY,
        aO = DO.constraints || [];
      for (let QO = 0, LO = 0; LO < 4; ++QO, ++LO) {
        SM(QO % 2 ? SO : HO, QO % 4 >= 2, aO, MO), IO = mO(OO);
        let DO = vD(OO, IO);
        DO < kO ? (LO = 0, uO = Object.assign({}, IO), kO = DO) : DO === kO && (uO = structuredClone(IO))
      }
      HM(OO, uO)
    }

    function TM(OO, DO, MO) {
      let TO = new Map,
        SO = (OO, DO) => {
          TO.has(OO) || TO.set(OO, []), TO.get(OO).push(DO)
        };
      for (let HO of OO.nodes()) {
        let DO = OO.node(HO);
        if ("number" == typeof DO.rank && SO(DO.rank, HO), "number" == typeof DO.minRank && "number" == typeof DO.maxRank)
          for (let OO = DO.minRank; OO <= DO.maxRank; OO++) OO !== DO.rank && SO(OO, HO)
      }
      return DO.map((function(DO) {
        return DM(OO, DO, MO, TO.get(DO) || [])
      }))
    }

    function SM(OO, DO, MO, TO) {
      let SO = !0,
        HO = new rO;
      OO.forEach((function(OO) {
        MO.forEach((OO => HO.setEdge(OO.left, OO.right)));
        let IO = OO.graph().root,
          {
            result: uO,
            usedBias: kO
          } = OM(OO, IO, HO, TO, SO);
        DO && kO && (SO = !SO), uO.vs.forEach(((DO, MO) => OO.node(DO).order = MO)),
          function(OO, DO, MO) {
            let TO, SO = {};
            MO.forEach((MO => {
              let HO, IO, uO = OO.parent(MO);
              for (; uO;) {
                if (HO = OO.parent(uO), HO ? (IO = SO[HO], SO[HO] = uO) : (IO = TO, TO = uO), IO && IO !== uO) return void DO.setEdge(IO, uO);
                uO = HO
              }
            }))
          }(OO, HO, uO.vs)
      }))
    }

    function HM(OO, DO) {
      Object.values(DO).forEach((DO => DO.forEach(((DO, MO) => OO.node(DO).order = MO))))
    }

    function IM(OO, DO, MO) {
      if (DO > MO) {
        let OO = DO;
        DO = MO, MO = OO
      }
      let TO = OO[DO];
      TO || (OO[DO] = TO = {}), TO[MO] = !0
    }

    function uM(OO, DO, MO) {
      if (DO > MO) {
        let OO = DO;
        DO = MO, MO = OO
      }
      let TO = OO[DO];
      return void 0 !== TO && Object.hasOwn(TO, MO)
    }

    function kM(OO, DO, MO, TO) {
      let SO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        HO = {},
        IO = function(OO, DO, MO, TO) {
          let SO = new rO,
            HO = OO.graph(),
            IO = function(OO, DO, MO) {
              return (TO, SO, HO) => {
                let IO, uO = TO.node(SO),
                  kO = TO.node(HO),
                  aO = 0;
                if (aO += uO.width / 2, Object.hasOwn(uO, "labelpos")) switch (uO.labelpos.toLowerCase()) {
                  case "l":
                    IO = -uO.width / 2;
                    break;
                  case "r":
                    IO = uO.width / 2
                }
                if (IO && (aO += MO ? IO : -IO), IO = void 0, aO += (uO.dummy ? DO : OO) / 2, aO += (kO.dummy ? DO : OO) / 2, aO += kO.width / 2, Object.hasOwn(kO, "labelpos")) switch (kO.labelpos.toLowerCase()) {
                  case "l":
                    IO = kO.width / 2;
                    break;
                  case "r":
                    IO = -kO.width / 2
                }
                return IO && (aO += MO ? IO : -IO), aO
              }
            }(HO.nodesep, HO.edgesep, TO);
          return DO.forEach((DO => {
            let TO;
            DO.forEach((DO => {
              let HO = MO[DO];
              if (void 0 !== HO) {
                if (SO.setNode(HO), void 0 !== TO) {
                  let uO = MO[TO];
                  if (void 0 !== uO) {
                    let MO = SO.edge(uO, HO);
                    SO.setEdge(uO, HO, Math.max(IO(OO, DO, TO), MO || 0))
                  }
                }
                TO = DO
              }
            }))
          })), SO
        }(OO, DO, MO, SO),
        uO = SO ? "borderLeft" : "borderRight";

      function kO(OO, DO) {
        let MO = IO.nodes().slice(),
          TO = {},
          SO = MO.pop();
        for (; SO;) {
          if (TO[SO]) OO(SO);
          else {
            TO[SO] = !0, MO.push(SO);
            for (let OO of DO(SO)) MO.push(OO)
          }
          SO = MO.pop()
        }
      }
      return kO((function(OO) {
        let DO = IO.inEdges(OO);
        HO[OO] = DO ? DO.reduce(((OO, DO) => {
          var MO;
          let TO = null != (MO = HO[DO.v]) ? MO : 0,
            SO = IO.edge(DO);
          return Math.max(OO, TO + (void 0 !== SO ? SO : 0))
        }), 0) : 0
      }), (function(OO) {
        return IO.predecessors(OO) || []
      })), kO((function(DO) {
        let MO = IO.outEdges(DO),
          TO = Number.POSITIVE_INFINITY;
        MO && (TO = MO.reduce(((OO, DO) => {
          let MO = HO[DO.w],
            TO = IO.edge(DO);
          return Math.min(OO, (void 0 !== MO ? MO : 0) - (void 0 !== TO ? TO : 0))
        }), Number.POSITIVE_INFINITY));
        let SO = OO.node(DO);
        TO !== Number.POSITIVE_INFINITY && SO.borderType !== uO && (HO[DO] = Math.max(void 0 !== HO[DO] ? HO[DO] : 0, TO))
      }), (function(OO) {
        return IO.successors(OO) || []
      })), Object.keys(TO).forEach((OO => {
        var DO;
        let TO = MO[OO];
        void 0 !== TO && (HO[OO] = null != (DO = HO[TO]) ? DO : 0)
      })), HO
    }

    function aM(OO, DO) {
      let MO, TO = mO(OO),
        SO = Object.assign(function(OO, DO) {
          let MO = {};
          return DO.length && DO.reduce((function(DO, TO) {
            let SO = 0,
              HO = 0,
              IO = DO.length,
              uO = TO[TO.length - 1];
            return TO.forEach(((DO, kO) => {
              let aO = function(OO, DO) {
                  if (OO.node(DO).dummy) {
                    let MO = OO.predecessors(DO);
                    if (MO) return MO.find((DO => OO.node(DO).dummy))
                  }
                }(OO, DO),
                QO = aO ? OO.node(aO).order : IO;
              (aO || DO === uO) && (TO.slice(HO, kO + 1).forEach((DO => {
                let TO = OO.predecessors(DO);
                TO && TO.forEach((TO => {
                  let HO = OO.node(TO),
                    IO = HO.order;
                  (IO < SO || QO < IO) && (!HO.dummy || !OO.node(DO).dummy) && IM(MO, TO, DO)
                }))
              })), HO = kO + 1, SO = QO)
            })), TO
          })), MO
        }(OO, TO), function(OO, DO) {
          let MO = {};

          function TO(DO, TO, SO, HO, IO) {
            OD(TO, SO).forEach((TO => {
              let SO = DO[TO];
              if (void 0 !== SO && OO.node(SO).dummy) {
                let DO = OO.predecessors(SO);
                DO && DO.forEach((DO => {
                  if (void 0 === DO) return;
                  let TO = OO.node(DO);
                  TO.dummy && (TO.order < HO || TO.order > IO) && IM(MO, DO, SO)
                }))
              }
            }))
          }
          return DO.length && DO.reduce((function(DO, MO) {
            let SO = -1,
              HO = -1,
              IO = 0;
            return MO.forEach(((uO, kO) => {
              if ("border" === OO.node(uO).dummy) {
                let DO = OO.predecessors(uO);
                if (DO && DO.length) {
                  let uO = DO[0];
                  if (void 0 === uO) return;
                  HO = OO.node(uO).order, TO(MO, IO, kO, SO, HO), IO = kO, SO = HO
                }
              }
              TO(MO, IO, MO.length, HO, DO.length)
            })), MO
          })), MO
        }(OO, TO)),
        HO = {};
      ["u", "d"].forEach((IO => {
        MO = "u" === IO ? TO : Object.values(TO).reverse(), ["l", "r"].forEach((TO => {
          "r" === TO && (MO = MO.map((OO => Object.values(OO).reverse())));
          let uO = function(OO, DO, MO, TO, SO) {
              let HO = {},
                IO = {},
                uO = {};
              return DO.forEach((OO => {
                OO.forEach(((OO, DO) => {
                  HO[OO] = OO, IO[OO] = OO, uO[OO] = DO
                }))
              })), DO.forEach((DO => {
                let kO = -1,
                  aO = -1,
                  QO = !1,
                  LO = DO,
                  gO = DO.findIndex((DO => (null == SO ? void 0 : SO.includes(DO)) || QM(DO, OO, SO)));
                gO > 0 && (LO = [DO[gO], ...DO.slice(0, gO), ...DO.slice(gO + 1)], QO = !0), LO.forEach((DO => {
                  var LO;
                  let gO = TO(DO);
                  if (gO && gO.length) {
                    null != SO && SO.includes(DO) && (gO = gO.filter((DO => QM(DO, OO, SO))));
                    let TO = gO.sort(((OO, DO) => {
                        let MO = uO[OO],
                          TO = uO[DO];
                        return (void 0 !== MO ? MO : 0) - (void 0 !== TO ? TO : 0)
                      })),
                      zO = (TO.length - 1) / 2;
                    for (let OO = Math.floor(zO), SO = Math.ceil(zO); OO <= SO; ++OO) {
                      let SO = TO[OO];
                      if (void 0 === SO) continue;
                      let gO = uO[SO];
                      if (void 0 !== gO && IO[DO] === DO && kO < gO && uO[SO] !== aO && !uM(MO, DO, SO)) {
                        let OO = HO[SO];
                        void 0 !== OO && (IO[SO] = DO, IO[DO] = HO[DO] = OO, kO = gO, QO && (kO = -1, aO = null != (LO = uO[SO]) ? LO : -1, QO = !1))
                      }
                    }
                  }
                }))
              })), {
                root: HO,
                align: IO
              }
            }(OO, MO, SO, (DO => ("u" === IO ? OO.predecessors(DO) : OO.successors(DO)) || []), DO),
            kO = kM(OO, MO, uO.root, uO.align, "r" === TO);
          "r" === TO && (kO = MD(kO, (OO => -OO))), HO[IO + TO] = kO
        }))
      }));
      let IO = function(OO, DO) {
        return Object.values(DO).reduce(((DO, MO) => {
          let TO = Number.NEGATIVE_INFINITY,
            SO = Number.POSITIVE_INFINITY;
          Object.entries(MO).forEach((DO => {
            let [MO, HO] = DO, IO = function(OO, DO) {
              return OO.node(DO).width
            }(OO, MO) / 2;
            TO = Math.max(HO + IO, TO), SO = Math.min(HO - IO, SO)
          }));
          let HO = TO - SO;
          return HO < DO[0] && (DO = [HO, MO]), DO
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(OO, HO);
      return function(OO, DO) {
          let MO = Object.values(DO),
            TO = oO(Math.min, MO),
            SO = oO(Math.max, MO);
          ["u", "d"].forEach((MO => {
            ["l", "r"].forEach((HO => {
              let IO = MO + HO,
                uO = OO[IO];
              if (!uO || uO === DO) return;
              let kO = Object.values(uO),
                aO = TO - oO(Math.min, kO);
              "l" !== HO && (aO = SO - oO(Math.max, kO)), aO && (OO[IO] = MD(uO, (OO => OO + aO)))
            }))
          }))
        }(HO, IO),
        function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            MO = OO.ul;
          return MO ? MD(MO, ((MO, TO) => {
            var SO, HO;
            if (DO) {
              let MO = DO.toLowerCase(),
                SO = OO[MO];
              if (SO && void 0 !== SO[TO]) return SO[TO]
            }
            let IO = Object.values(OO).map((OO => {
              let DO = OO[TO];
              return void 0 !== DO ? DO : 0
            })).sort(((OO, DO) => OO - DO));
            return ((null != (SO = IO[1]) ? SO : 0) + (null != (HO = IO[2]) ? HO : 0)) / 2
          })) : {}
        }(HO, OO.graph().align)
    }

    function QM(OO, DO, MO) {
      var TO;
      if (!MO) return !1;
      let SO = null == (TO = DO.node(OO)) ? void 0 : TO.edgeObj;
      if (!SO || DO.node(OO).edgeLabel.reversed) return !1;
      let HO = MO.indexOf(null == SO ? void 0 : SO.v),
        IO = MO.indexOf(null == SO ? void 0 : SO.w);
      return -1 !== HO && -1 !== IO && HO === (IO + 1) % MO.length || HO === (IO - 1) % MO.length
    }

    function LM(OO, DO) {
      (function(OO) {
        let DO = mO(OO),
          MO = OO.graph(),
          TO = MO.ranksep,
          SO = MO.rankalign,
          HO = 0;
        DO.forEach((DO => {
          let MO = DO.reduce(((DO, MO) => {
            var TO;
            let SO = null != (TO = OO.node(MO).height) ? TO : 0;
            return DO > SO ? DO : SO
          }), 0);
          DO.forEach((DO => {
            let TO = OO.node(DO);
            TO.y = "top" === SO ? HO + TO.height / 2 : "bottom" === SO ? HO + MO - TO.height / 2 : HO + MO / 2
          })), HO += MO + TO
        }))
      })(OO = JO(OO)), Object.entries(aM(OO, DO)).forEach((DO => {
        let [MO, TO] = DO;
        return OO.node(MO).x = TO
      }))
    }
    var gM = new WeakMap;

    function zM(OO) {
      return PM(OO, bO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), OO
    }

    function EM(OO, DO, MO) {
      let TO = DO;
      for (; void 0 !== TO;) {
        let DO = OO.parent(TO);
        if (DO === MO) return TO;
        TO = DO
      }
    }

    function PM(OO, DO, MO) {
      var TO;
      let SO = OO.nodes().filter((DO => OO.children(DO).length)),
        HO = {};
      SO.forEach((TO => {
        let SO = OO.node(TO);
        if (SO && SO.rankdir) {
          let IO = new rO({
            multigraph: !0,
            compound: !0
          });
          IO.setGraph({
            rankdir: SO.rankdir
          });
          let uO = OO.children(TO);
          uO.forEach((DO => {
            let MO = {
              ...OO.node(DO)
            };
            IO.setNode(DO, MO);
            let SO = OO.parent(DO);
            SO && SO !== TO && uO.includes(SO) && IO.setParent(DO, SO)
          }));
          let kO = new Set;
          OO.edges().forEach((DO => {
            let MO = EM(OO, DO.v, TO),
              SO = EM(OO, DO.w, TO);
            if (MO && SO && MO !== SO) {
              let TO = `${MO}\0${SO}`;
              kO.has(TO) || (kO.add(TO), IO.setEdge(MO, SO, {
                ...OO.edge(DO)
              }))
            }
          })), PM(IO, DO, MO);
          let aO = RM(IO);
          xM(aO, DO, MO, null), XM(IO, aO);
          let QO = 1 / 0,
            LO = 1 / 0,
            gO = -1 / 0,
            zO = -1 / 0;
          IO.nodes().forEach((OO => {
            if (OO === TO) return;
            let DO = IO.node(OO);
            DO && "number" == typeof DO.x && "number" == typeof DO.y && "number" == typeof DO.width && "number" == typeof DO.height && (QO = Math.min(QO, DO.x - DO.width / 2), gO = Math.max(gO, DO.x + DO.width / 2), LO = Math.min(LO, DO.y - DO.height / 2), zO = Math.max(zO, DO.y + DO.height / 2))
          })), (!isFinite(QO) || !isFinite(LO) || !isFinite(gO) || !isFinite(zO)) && (QO = LO = 0, gO = zO = 0);
          let EO = gO - QO,
            PO = zO - LO;
          HO[TO] = {
            minX: QO,
            wS: LO,
            maxX: gO,
            CS: zO,
            width: EO,
            height: PO,
            offsetX: QO,
            offsetY: LO
          }, SO._dagreClusterSubgraph = IO
        }
      }));
      let IO = [],
        uO = new Map;
      SO.forEach((DO => {
        let MO = OO.node(DO);
        MO && MO.rankdir && HO[DO] && uO.set(DO, (OO.children(DO) || []).filter((OO => OO !== DO)))
      }));
      let kO = new Set([...uO.values()].flat()),
        aO = new Map;
      uO.forEach(((DO, MO) => {
        kO.has(MO) || aO.set(MO, (DO => {
          let MO = [],
            TO = (OO.children(DO) || []).filter((OO => OO !== DO));
          for (; TO.length > 0;) {
            let DO = TO.shift();
            MO.push(DO), (OO.children(DO) || []).filter((OO => OO !== DO)).forEach((OO => TO.push(OO)))
          }
          return MO
        })(MO))
      }));
      let QO = new Set([...aO.values()].flat()),
        LO = OO => {
          for (let [DO, MO] of aO)
            if (MO.includes(OO)) return DO;
          return OO
        },
        gO = [];
      OO.edges().forEach((DO => {
        (QO.has(DO.v) || QO.has(DO.w)) && gO.push({
          edge: DO,
          label: OO.edge(DO)
        })
      }));
      let zO = new Map;
      QO.forEach((DO => {
        let MO = OO.parent(DO);
        zO.set(DO, "string" == typeof MO ? MO : void 0)
      })), aO.forEach(((DO, MO) => {
        let TO = OO.node(MO),
          SO = [];
        DO.forEach((DO => {
          let MO = OO.node(DO);
          MO && (SO.push({
            id: DO,
            node: MO,
            parent: zO.get(DO)
          }), OO.removeNode(DO))
        }));
        let uO = gO.filter((OO => {
            let {
              edge: MO
            } = OO;
            return DO.includes(MO.v) || DO.includes(MO.w)
          })),
          kO = HO[MO];
        TO && (IO.push({
          clusterId: MO,
          subgraph: TO._dagreClusterSubgraph,
          bounds: kO,
          children: DO,
          removedNodes: SO,
          removedEdges: uO
        }), TO.width = kO.width, TO.height = kO.height)
      }));
      let EO = new Set;
      gO.forEach((DO => {
        let {
          edge: MO,
          label: TO
        } = DO, SO = LO(MO.v), HO = LO(MO.w);
        if (SO !== HO && OO.hasNode(SO) && OO.hasNode(HO)) {
          let DO = `${SO}\0${HO}`;
          EO.has(DO) || (EO.add(DO), OO.setEdge(SO, HO, {
            ...TO,
            width: 0,
            height: 0
          }))
        }
      }));
      let PO = RM(OO),
        xO = xM(PO, DO, MO, null != (TO = gM.get(OO)) ? TO : null);
      gM.set(OO, xO), XM(OO, PO), EO.forEach((DO => {
        let MO = DO.indexOf("\0"),
          TO = DO.slice(0, MO),
          SO = DO.slice(MO + 1);
        OO.hasEdge(TO, SO) && OO.removeEdge(TO, SO)
      })), IO.forEach((DO => {
        let {
          clusterId: MO,
          subgraph: TO,
          bounds: SO,
          removedNodes: HO,
          removedEdges: IO
        } = DO;
        var uO, kO;
        let aO = OO.node(MO),
          QO = null != (uO = null == aO ? void 0 : aO.x) ? uO : 0,
          LO = null != (kO = null == aO ? void 0 : aO.y) ? kO : 0,
          gO = (SO.minX + SO.maxX) / 2,
          zO = (SO.wS + SO.CS) / 2;
        HO.forEach((DO => {
          let {
            id: MO,
            node: TO,
            parent: SO
          } = DO;
          OO.setNode(MO, TO), void 0 !== SO && OO.setParent(MO, SO)
        })), IO.forEach((DO => {
          let {
            edge: MO,
            label: TO
          } = DO;
          OO.setEdge(MO, TO)
        })), TO.nodes().forEach((DO => {
          if (DO === MO) return;
          let SO = TO.node(DO),
            HO = OO.node(DO);
          HO && SO && "number" == typeof SO.x && "number" == typeof SO.y && (HO.x = QO + (SO.x - gO), HO.y = LO + (SO.y - zO))
        })), delete aO._dagreClusterSubgraph
      })), SO.forEach((DO => {
        var MO, TO;
        let SO = OO.node(DO),
          IO = HO[DO];
        if (SO && SO.rankdir && SO._dagreClusterSubgraph && IO) {
          let HO = SO._dagreClusterSubgraph,
            uO = null != (MO = SO.x) ? MO : 0,
            kO = null != (TO = SO.y) ? TO : 0,
            aO = (IO.minX + IO.maxX) / 2,
            QO = (IO.wS + IO.CS) / 2;
          HO.nodes().forEach((MO => {
            if (MO === DO) return;
            let TO = HO.node(MO),
              SO = OO.node(MO);
            if (SO && TO && "number" == typeof TO.x && "number" == typeof TO.y) {
              let OO = TO.x - aO,
                DO = TO.y - QO;
              SO.x = uO + OO, SO.y = kO + DO
            }
          })), delete SO._dagreClusterSubgraph
        }
      }))
    }

    function xM(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var SO, HO;
      let IO = !1 !== (null == MO ? void 0 : MO.useDynamic),
        uO = IO && null != (SO = null == TO ? void 0 : TO.graph) ? SO : null,
        kO = IO && null != (HO = null == TO ? void 0 : TO.rawNodes) ? HO : null;
      DO("    makeSpaceForEdgeLabels", (() => function(OO) {
        let DO = OO.graph();
        DO.ranksep /= 2, OO.edges().forEach((MO => {
          var TO;
          let SO = OO.edge(MO);
          SO.minlen *= 2, "c" !== (null != (TO = SO.labelpos) ? TO : "r").toLowerCase() && ("TB" === DO.rankdir || "BT" === DO.rankdir ? SO.width += SO.labeloffset : SO.height += SO.labeloffset)
        }))
      }(OO))), DO("    removeSelfEdges", (() => function(OO) {
        OO.edges().forEach((DO => {
          if (DO.v === DO.w) {
            let MO = OO.node(DO.v);
            MO.selfEdges || (MO.selfEdges = []), MO.selfEdges.push({
              e: DO,
              label: OO.edge(DO)
            }), OO.removeEdge(DO)
          }
        }))
      }(OO))), DO("    acyclic", (() => zD(OO, uO))), DO("    nestingGraph.run", (() => qD(OO))), DO("    rank", (() => fD(JO(OO)))), DO("    injectEdgeLabelProxies", (() => function(OO) {
        OO.edges().forEach((DO => {
          let MO = OO.edge(DO);
          if (MO.width && MO.height) {
            let MO = OO.node(DO.v),
              TO = {
                rank: (OO.node(DO.w).rank - MO.rank) / 2 + MO.rank,
                e: DO
              };
            cO(OO, "edge-proxy", TO, "_ep")
          }
        }))
      }(OO))), DO("    removeEmptyRanks", (() => function(OO) {
        let DO = OO.nodes().map((DO => OO.node(DO).rank)).filter((OO => void 0 !== OO)),
          MO = oO(Math.min, DO),
          TO = [];
        OO.nodes().forEach((DO => {
          let SO = OO.node(DO).rank - MO;
          TO[SO] || (TO[SO] = []), TO[SO].push(DO)
        }));
        let SO = 0,
          HO = OO.graph().nodeRankFactor;
        Array.from(TO).forEach(((DO, MO) => {
          void 0 === DO && MO % HO !== 0 ? --SO : void 0 !== DO && SO && DO.forEach((DO => OO.node(DO).rank += SO))
        }))
      }(OO))), DO("    nestingGraph.cleanup", (() => function(OO) {
        let DO = OO.graph();
        OO.removeNode(DO.nestingRoot), delete DO.nestingRoot, OO.edges().forEach((DO => {
          OO.edge(DO).nestingEdge && OO.removeEdge(DO)
        }))
      }(OO))), DO("    normalizeRanks", (() => function(OO) {
        let DO = OO.nodes().map((DO => {
            let MO = OO.node(DO).rank;
            return void 0 === MO ? Number.MAX_VALUE : MO
          })),
          MO = oO(Math.min, DO);
        OO.nodes().forEach((DO => {
          let TO = OO.node(DO);
          Object.hasOwn(TO, "rank") && (TO.rank -= MO)
        }))
      }(OO))), DO("    assignRankMinMax", (() => function(OO) {
        let DO = 0;
        OO.nodes().forEach((MO => {
          let TO = OO.node(MO);
          TO.borderTop && (TO.minRank = OO.node(TO.borderTop).rank, TO.maxRank = OO.node(TO.borderBottom).rank, DO = Math.max(DO, TO.maxRank))
        })), OO.graph().maxRank = DO
      }(OO))), DO("    removeEdgeLabelProxies", (() => function(OO) {
        OO.nodes().forEach((DO => {
          let MO = OO.node(DO);
          if ("edge-proxy" === MO.dummy) {
            let TO = MO;
            OO.edge(TO.e).labelRank = MO.rank, OO.removeNode(DO)
          }
        }))
      }(OO))), DO("    normalize.run", (() => ED(OO))), DO("    parentDummyChains", (() => dD(OO))), DO("    addBorderSegments", (() => rD(OO))), DO("    order", (() => MM(OO, MO, kO))), DO("    insertSelfEdges", (() => function(OO) {
        mO(OO).forEach((DO => {
          let MO = 0;
          DO.forEach(((DO, TO) => {
            let SO = OO.node(DO);
            "number" != typeof SO.rank && (SO.rank = 0), SO.order = TO + MO, (SO.selfEdges || []).forEach((DO => {
              cO(OO, "selfedge", {
                width: DO.label.width,
                height: DO.label.height,
                rank: SO.rank,
                order: TO + ++MO,
                e: DO.e,
                edgeLabel: DO.label
              }, "_se"), (!Array.isArray(DO.label.points) || 7 !== DO.label.points.length) && (DO.label.points = [{
                x: 0,
                y: -10
              }, {
                x: 0,
                y: -10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }])
            })), delete SO.selfEdges
          }))
        }))
      }(OO))), DO("    adjustCoordinateSystem", (() => function(OO) {
        var DO;
        let MO = null == (DO = OO.graph().rankdir) ? void 0 : DO.toLowerCase();
        ("lr" === MO || "rl" === MO) && BD(OO)
      }(OO))), DO("    position", (() => LM(OO, MO.corePath))), DO("    positionSelfEdges", (() => function(OO) {
        OO.nodes().forEach((DO => {
          let MO = OO.node(DO),
            TO = OO => "number" == typeof OO && isFinite(OO);
          if ("selfedge" === MO.dummy) {
            let SO = MO,
              HO = OO.node(SO.e.v),
              IO = TO(null == HO ? void 0 : HO.x) ? HO.x : 0,
              uO = TO(null == HO ? void 0 : HO.y) ? HO.y : 0,
              kO = TO(null == HO ? void 0 : HO.width) ? HO.width : 0,
              aO = TO(null == HO ? void 0 : HO.height) ? HO.height : 0,
              QO = TO(MO.x) ? MO.x : IO,
              LO = TO(MO.y) ? MO.y : uO,
              gO = kO / 2,
              zO = aO / 2;
            SO.edgeLabel.points = [{
              x: QO + gO,
              y: LO - zO
            }, {
              x: QO + gO,
              y: LO - zO
            }, {
              x: QO,
              y: LO
            }, {
              x: QO - gO,
              y: LO + zO
            }, {
              x: QO - gO,
              y: LO + zO
            }, {
              x: QO,
              y: LO
            }, {
              x: QO,
              y: LO
            }], SO.edgeLabel.x = QO, SO.edgeLabel.y = LO, OO.setEdge(SO.e, SO.edgeLabel), OO.removeNode(DO)
          } else MO && Array.isArray(MO.selfEdges) && MO.selfEdges.forEach((OO => {
            if (!Array.isArray(OO.label.points) || 7 !== OO.label.points.length) {
              let DO = TO(MO.x) ? MO.x : 0,
                SO = TO(MO.y) ? MO.y : 0,
                HO = (TO(MO.width) ? MO.width : 0) / 2,
                IO = (TO(MO.height) ? MO.height : 0) / 2;
              OO.label.points = [{
                x: DO + HO,
                y: SO - IO
              }, {
                x: DO + HO,
                y: SO - IO
              }, {
                x: DO,
                y: SO
              }, {
                x: DO - HO,
                y: SO + IO
              }, {
                x: DO - HO,
                y: SO + IO
              }, {
                x: DO,
                y: SO
              }, {
                x: DO,
                y: SO
              }]
            }
          }))
        }))
      }(OO)));
      let aO = JSON.parse(JSON.stringify(OO._nodes));
      return DO("    removeBorderNodes", (() => function(OO) {
        OO.nodes().forEach((DO => {
          if (OO.children(DO).length) {
            let MO = OO.node(DO),
              TO = OO.node(MO.borderTop),
              SO = OO.node(MO.borderBottom),
              HO = OO.node(MO.borderLeft[MO.borderLeft.length - 1]),
              IO = OO.node(MO.borderRight[MO.borderRight.length - 1]);
            MO.width = Math.abs(IO.x - HO.x), MO.height = Math.abs(SO.y - TO.y), MO.x = HO.x + MO.width / 2, MO.y = TO.y + MO.height / 2
          }
        })), OO.nodes().forEach((DO => {
          "border" === OO.node(DO).dummy && OO.removeNode(DO)
        }))
      }(OO))), DO("    normalize.undo", (() => function(OO) {
        OO.graph().dummyChains.forEach((DO => {
          let MO, TO = OO.node(DO),
            SO = TO.edgeLabel;
          for (OO.setEdge(TO.edgeObj, SO); TO.dummy;) MO = OO.successors(DO)[0], OO.removeNode(DO), SO.points.push({
            x: TO.x,
            y: TO.y
          }), "edge-label" === TO.dummy && (SO.x = TO.x, SO.y = TO.y, SO.width = TO.width, SO.height = TO.height), DO = MO, TO = OO.node(DO)
        }))
      }(OO))), DO("    fixupEdgeLabelCoords", (() => function(OO) {
        OO.edges().forEach((DO => {
          let MO = OO.edge(DO);
          if (Object.hasOwn(MO, "x")) switch (("l" === MO.labelpos || "r" === MO.labelpos) && (MO.width -= MO.labeloffset), MO.labelpos) {
            case "l":
              MO.x -= MO.width / 2 + MO.labeloffset;
              break;
            case "r":
              MO.x += MO.width / 2 + MO.labeloffset
          }
        }))
      }(OO))), DO("    undoCoordinateSystem", (() => JD(OO))), DO("    translateGraph", (() => function(OO) {
        let DO = Number.POSITIVE_INFINITY,
          MO = 0,
          TO = Number.POSITIVE_INFINITY,
          SO = 0,
          HO = OO.graph(),
          IO = HO.marginx || 0,
          uO = HO.marginy || 0;

        function kO(OO) {
          let HO = OO.x,
            IO = OO.y,
            uO = OO.width,
            kO = OO.height;
          DO = Math.min(DO, HO - uO / 2), MO = Math.max(MO, HO + uO / 2), TO = Math.min(TO, IO - kO / 2), SO = Math.max(SO, IO + kO / 2)
        }
        OO.nodes().forEach((DO => kO(OO.node(DO)))), OO.edges().forEach((DO => {
          let MO = OO.edge(DO);
          Object.hasOwn(MO, "x") && kO(MO)
        })), DO -= IO, TO -= uO, OO.nodes().forEach((MO => {
          let SO = OO.node(MO);
          SO.x -= DO, SO.y -= TO
        })), OO.edges().forEach((MO => {
          let SO = OO.edge(MO);
          SO.points.forEach((OO => {
            OO.x -= DO, OO.y -= TO
          })), Object.hasOwn(SO, "x") && (SO.x -= DO), Object.hasOwn(SO, "y") && (SO.y -= TO)
        })), HO.width = MO - DO + IO, HO.height = SO - TO + uO
      }(OO))), DO("    assignNodeIntersects", (() => function(OO) {
        OO.edges().forEach((DO => {
          if (DO.v === DO.w) return;
          let MO, TO, SO = OO.edge(DO),
            HO = OO.node(DO.v),
            IO = OO.node(DO.w);
          SO.points ? (MO = SO.points[0], TO = SO.points[SO.points.length - 1]) : (SO.points = [], MO = IO, TO = HO), SO.points.unshift(BO(HO, MO)), SO.points.push(BO(IO, TO))
        }))
      }(OO))), DO("    reversePoints", (() => function(OO) {
        OO.edges().forEach((DO => {
          let MO = OO.edge(DO);
          MO.reversed && MO.points.reverse()
        }))
      }(OO))), DO("    acyclic.undo", (() => function(OO) {
        OO.edges().forEach((DO => {
          let MO = OO.edge(DO);
          if (MO.reversed) {
            OO.removeEdge(DO);
            let TO = MO.forwardName;
            delete MO.reversed, delete MO.forwardName, OO.setEdge(DO.w, DO.v, MO, TO)
          }
        }))
      }(OO))), {
        graph: OO,
        rawNodes: aO
      }
    }

    function XM(OO, DO) {
      OO.nodes().forEach((MO => {
        let TO = OO.node(MO),
          SO = DO.node(MO);
        TO && (TO.x = SO.x, TO.y = SO.y, TO.order = SO.order, TO.rank = SO.rank, DO.children(MO).length && (TO.width = SO.width, TO.height = SO.height))
      })), OO.edges().forEach((MO => {
        let TO = OO.edge(MO),
          SO = DO.edge(MO);
        TO.points = SO.points, Object.hasOwn(SO, "x") && (TO.x = SO.x, TO.y = SO.y)
      })), OO.graph().width = DO.graph().width, OO.graph().height = DO.graph().height
    }
    var pM = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      wM = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      CM = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      ZM = ["width", "height", "rank"],
      KM = {
        width: 0,
        height: 0
      },
      UM = ["minlen", "weight", "width", "height", "labeloffset"],
      sM = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      AM = ["labelpos"];

    function RM(OO) {
      let DO = new rO({
          multigraph: !0,
          compound: !0
        }),
        MO = eM(OO.graph());
      return DO.setGraph(Object.assign({}, wM, jM(MO, pM), DD(MO, CM))), OO.nodes().forEach((MO => {
        let TO = jM(eM(OO.node(MO)), ZM);
        Object.keys(KM).forEach((OO => {
          void 0 === TO[OO] && (TO[OO] = KM[OO])
        })), DO.setNode(MO, TO);
        let SO = OO.parent(MO);
        void 0 !== SO && DO.setParent(MO, SO)
      })), OO.edges().forEach((MO => {
        let TO = eM(OO.edge(MO));
        DO.setEdge(MO, Object.assign({}, sM, jM(TO, UM), DD(TO, AM)))
      })), DO
    }

    function jM(OO, DO) {
      return MD(DD(OO, DO), Number)
    }

    function eM(OO) {
      let DO = {};
      return OO && Object.entries(OO).forEach((OO => {
        let [MO, TO] = OO;
        "string" == typeof MO && (MO = MO.toLowerCase()), DO[MO] = TO
      })), DO
    }

    function yM(OO) {
      let DO = mO(OO),
        MO = new rO({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return OO.nodes().forEach((DO => {
        MO.setNode(DO, {
          label: DO
        }), MO.setParent(DO, "layer" + OO.node(DO).rank)
      })), OO.edges().forEach((OO => MO.setEdge(OO.v, OO.w, {}, OO.name))), DO.forEach(((OO, DO) => {
        let TO = "layer" + DO;
        MO.setNode(TO, {
          rank: "same"
        }), OO.reduce(((OO, DO) => (MO.setEdge(OO, DO, {
          style: "invis"
        }), DO)))
      })), MO
    }
    var iM = {
        time: VO,
        notime: bO
      },
      YM = {
        graphlib: HO,
        version: HD,
        layout: zM,
        debug: yM,
        util: {
          time: VO,
          notime: bO
        }
      }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);