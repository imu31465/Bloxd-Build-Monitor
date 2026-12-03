/*! For license information please see 0vgmun.139.6d105817.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8167: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Graph: () => BI,
      debug: () => Zs,
      default: () => Cs,
      graphlib: () => TI,
      layout: () => zs,
      util: () => Ls,
      version: () => TR
    });
    var WI = Object.defineProperty,
      QI = (II, RI, sI) => ((II, RI, sI) => RI in II ? WI(II, RI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: sI
      }) : II[RI] = sI)(II, "symbol" != typeof RI ? RI + "" : RI, sI),
      TI = {};
    ((II, RI) => {
      for (var sI in RI) WI(II, sI, {
        get: RI[sI],
        enumerable: !0
      })
    })(TI, {
      Graph: () => BI,
      alg: () => wI
    });
    var eI = Object.defineProperty,
      gI = (II, RI) => {
        for (var sI in RI) eI(II, sI, {
          get: RI[sI],
          enumerable: !0
        })
      },
      MI = class {
        constructor(II) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, II && (this._isDirected = !("directed" in II) || II.directed, this._isMultigraph = "multigraph" in II && II.multigraph, this._isCompound = "compound" in II && II.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(II) {
          return this._label = II, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(II) {
          return this._defaultNodeLabelFn = "function" != typeof II ? () => II : II, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((II => 0 === Object.keys(this._in[II]).length))
        }
        sinks() {
          return this.nodes().filter((II => 0 === Object.keys(this._out[II]).length))
        }
        setNodes(II, RI) {
          return II.forEach((II => {
            void 0 !== RI ? this.setNode(II, RI) : this.setNode(II)
          })), this
        }
        setNode(II, RI) {
          return II in this._nodes ? (arguments.length > 1 && (this._nodes[II] = RI), this) : (this._nodes[II] = arguments.length > 1 ? RI : this._defaultNodeLabelFn(II), this._isCompound && (this._parent[II] = "\0", this._children[II] = {}, this._children["\0"][II] = !0), this._in[II] = {}, this._preds[II] = {}, this._out[II] = {}, this._sucs[II] = {}, ++this._nodeCount, this)
        }
        node(II) {
          return this._nodes[II]
        }
        hasNode(II) {
          return II in this._nodes
        }
        removeNode(II) {
          if (II in this._nodes) {
            let RI = II => this.removeEdge(this._edgeObjs[II]);
            delete this._nodes[II], this._isCompound && (this._removeFromParentsChildList(II), delete this._parent[II], this.children(II).forEach((II => {
              this.setParent(II)
            })), delete this._children[II]), Object.keys(this._in[II]).forEach(RI), delete this._in[II], delete this._preds[II], Object.keys(this._out[II]).forEach(RI), delete this._out[II], delete this._sucs[II], --this._nodeCount
          }
          return this
        }
        setParent(II, RI) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === RI) RI = "\0";
          else {
            for (let sI = RI += ""; void 0 !== sI; sI = this.parent(sI))
              if (sI === II) throw new Error("Setting " + RI + " as parent of " + II + " would create a cycle");
            this.setNode(RI)
          }
          return this.setNode(II), this._removeFromParentsChildList(II), this._parent[II] = RI, this._children[RI][II] = !0, this
        }
        parent(II) {
          if (this._isCompound) {
            let RI = this._parent[II];
            if ("\0" !== RI) return RI
          }
        }
        children() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let RI = this._children[II];
            if (RI) return Object.keys(RI)
          } else {
            if ("\0" === II) return this.nodes();
            if (this.hasNode(II)) return []
          }
          return []
        }
        predecessors(II) {
          let RI = this._preds[II];
          if (RI) return Object.keys(RI)
        }
        successors(II) {
          let RI = this._sucs[II];
          if (RI) return Object.keys(RI)
        }
        neighbors(II) {
          let RI = this.predecessors(II);
          if (RI) {
            let sI = new Set(RI),
              WI = this.successors(II);
            if (WI)
              for (let II of WI) sI.add(II);
            return Array.from(sI.values())
          }
        }
        isLeaf(II) {
          var RI;
          let sI;
          return sI = this.isDirected() ? this.successors(II) : this.neighbors(II), 0 === (null != (RI = null == sI ? void 0 : sI.length) ? RI : 0)
        }
        filterNodes(II) {
          let RI = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          RI.setGraph(this.graph()), Object.entries(this._nodes).forEach((sI => {
            let [WI, QI] = sI;
            II(WI) && RI.setNode(WI, QI)
          })), Object.values(this._edgeObjs).forEach((II => {
            RI.hasNode(II.v) && RI.hasNode(II.w) && RI.setEdge(II, this.edge(II))
          }));
          let sI = {},
            WI = II => {
              let QI = this.parent(II);
              return !QI || RI.hasNode(QI) ? (sI[II] = QI, QI) : QI in sI ? sI[QI] : WI(QI)
            };
          return this._isCompound && RI.nodes().forEach((II => RI.setParent(II, WI(II)))), RI
        }
        setDefaultEdgeLabel(II) {
          return this._defaultEdgeLabelFn = "function" != typeof II ? () => II : II, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(II, RI) {
          return II.reduce(((II, sI) => (void 0 !== RI ? this.setEdge(II, sI, RI) : this.setEdge(II, sI), sI))), this
        }
        setEdge(II, RI, sI, WI) {
          let QI, TI, eI, gI, MI = !1;
          "object" == typeof II && null !== II && "v" in II ? (QI = II.v, TI = II.w, eI = II.name, 2 === arguments.length && (gI = RI, MI = !0)) : (QI = II, TI = RI, eI = WI, arguments.length > 2 && (gI = sI, MI = !0)), QI = "" + QI, TI = "" + TI, void 0 !== eI && (eI = "" + eI);
          let lI = AI(this._isDirected, QI, TI, eI);
          if (lI in this._edgeLabels) return MI && (this._edgeLabels[lI] = gI), this;
          if (void 0 !== eI && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(QI), this.setNode(TI), this._edgeLabels[lI] = MI ? gI : this._defaultEdgeLabelFn(QI, TI, eI);
          let cI = function(II, RI, sI, WI) {
            let QI = "" + RI,
              TI = "" + sI;
            if (!II && QI > TI) {
              let II = QI;
              QI = TI, TI = II
            }
            let eI = {
              v: QI,
              w: TI
            };
            return WI && (eI.name = WI), eI
          }(this._isDirected, QI, TI, eI);
          return QI = cI.v, TI = cI.w, Object.freeze(cI), this._edgeObjs[lI] = cI, OI(this._preds[TI], QI), OI(this._sucs[QI], TI), this._in[TI][lI] = cI, this._out[QI][lI] = cI, this._edgeCount++, this
        }
        edge(II, RI, sI) {
          let WI = 1 === arguments.length ? cI(this._isDirected, II) : AI(this._isDirected, II, RI, sI);
          return this._edgeLabels[WI]
        }
        edgeAsObj(II, RI, sI) {
          let WI = 1 === arguments.length ? this.edge(II) : this.edge(II, RI, sI);
          return "object" != typeof WI || null === WI ? {
            label: WI
          } : WI
        }
        hasEdge(II, RI, sI) {
          return (1 === arguments.length ? cI(this._isDirected, II) : AI(this._isDirected, II, RI, sI)) in this._edgeLabels
        }
        removeEdge(II, RI, sI) {
          let WI = 1 === arguments.length ? cI(this._isDirected, II) : AI(this._isDirected, II, RI, sI),
            QI = this._edgeObjs[WI];
          if (QI) {
            let II = QI.v,
              RI = QI.w;
            delete this._edgeLabels[WI], delete this._edgeObjs[WI], lI(this._preds[RI], II), lI(this._sucs[II], RI), delete this._in[RI][WI], delete this._out[II][WI], this._edgeCount--
          }
          return this
        }
        inEdges(II, RI) {
          return this.isDirected() ? this.filterEdges(this._in[II], II, RI) : this.nodeEdges(II, RI)
        }
        outEdges(II, RI) {
          return this.isDirected() ? this.filterEdges(this._out[II], II, RI) : this.nodeEdges(II, RI)
        }
        nodeEdges(II, RI) {
          if (II in this._nodes) return this.filterEdges({
            ...this._in[II],
            ...this._out[II]
          }, II, RI)
        }
        _removeFromParentsChildList(II) {
          delete this._children[this._parent[II]][II]
        }
        filterEdges(II, RI, sI) {
          if (!II) return;
          let WI = Object.values(II);
          return sI ? WI.filter((II => II.v === RI && II.w === sI || II.v === sI && II.w === RI)) : WI
        }
      };

    function OI(II, RI) {
      II[RI] ? II[RI]++ : II[RI] = 1
    }

    function lI(II, RI) {
      void 0 !== II[RI] && !--II[RI] && delete II[RI]
    }

    function AI(II, RI, sI, WI) {
      let QI = "" + RI,
        TI = "" + sI;
      if (!II && QI > TI) {
        let II = QI;
        QI = TI, TI = II
      }
      return QI + "\x01" + TI + "\x01" + (void 0 === WI ? "\0" : WI)
    }

    function cI(II, RI) {
      return AI(II, RI.v, RI.w, RI.name)
    }

    function zI(II) {
      let RI = {
          options: {
            directed: II.isDirected(),
            multigraph: II.isMultigraph(),
            compound: II.isCompound()
          },
          nodes: JI(II),
          edges: qI(II)
        },
        sI = II.graph();
      return void 0 !== sI && (RI.value = structuredClone(sI)), RI
    }

    function JI(II) {
      return II.nodes().map((RI => {
        let sI = II.node(RI),
          WI = II.parent(RI),
          QI = {
            v: RI
          };
        return void 0 !== sI && (QI.value = sI), void 0 !== WI && (QI.parent = WI), QI
      }))
    }

    function qI(II) {
      return II.edges().map((RI => {
        let sI = II.edge(RI),
          WI = {
            v: RI.v,
            w: RI.w
          };
        return void 0 !== RI.name && (WI.name = RI.name), void 0 !== sI && (WI.value = sI), WI
      }))
    }

    function XI(II) {
      let RI = new MI(II.options);
      return void 0 !== II.value && RI.setGraph(II.value), II.nodes.forEach((II => {
        RI.setNode(II.v, II.value), II.parent && RI.setParent(II.v, II.parent)
      })), II.edges.forEach((II => {
        RI.setEdge({
          v: II.v,
          w: II.w,
          name: II.name
        }, II.value)
      })), RI
    }
    gI({}, {
      read: () => XI,
      write: () => zI
    });
    var wI = {};
    gI(wI, {
      CycleException: () => jI,
      bellmanFord: () => kI,
      components: () => bI,
      dijkstra: () => HI,
      dijkstraAll: () => pI,
      findCycles: () => KI,
      floydWarshall: () => dI,
      isAcyclic: () => ZI,
      postorder: () => iI,
      preorder: () => mI,
      prim: () => VI,
      shortestPaths: () => DI,
      tarjan: () => vI,
      topsort: () => nI
    });
    var EI = () => 1;

    function kI(II, RI, sI, WI) {
      return function(II, RI, sI, WI) {
        let QI, TI = {},
          eI = 0,
          gI = II.nodes(),
          MI = function(II) {
            let RI = TI[II.v],
              WI = TI[II.w];
            if (!RI || !WI) return;
            let eI = sI(II);
            RI.distance + eI < WI.distance && (TI[II.w] = {
              distance: RI.distance + eI,
              predecessor: II.v
            }, QI = !0)
          },
          OI = function() {
            gI.forEach((function(II) {
              WI(II).forEach((function(RI) {
                let sI = RI.v === II ? RI.v : RI.w,
                  WI = sI === RI.v ? RI.w : RI.v;
                MI({
                  v: sI,
                  w: WI
                })
              }))
            }))
          };
        gI.forEach((function(II) {
          let sI = II === RI ? 0 : Number.POSITIVE_INFINITY;
          TI[II] = {
            distance: sI,
            predecessor: ""
          }
        }));
        let lI = gI.length;
        for (let AI = 1; AI < lI && (QI = !1, eI++, OI(), QI); AI++);
        if (eI === lI - 1 && (QI = !1, OI(), QI)) throw new Error("The graph contains a negative weight cycle");
        return TI
      }(II, String(RI), sI || EI, WI || function(RI) {
        var sI;
        return null != (sI = II.outEdges(RI)) ? sI : []
      })
    }

    function bI(II) {
      let RI, sI = {},
        WI = [];

      function QI(WI) {
        var TI, eI;
        WI in sI || (sI[WI] = !0, RI.push(WI), null == (TI = II.successors(WI)) || TI.forEach(QI), null == (eI = II.predecessors(WI)) || eI.forEach(QI))
      }
      return II.nodes().forEach((function(II) {
        RI = [], QI(II), RI.length && WI.push(RI)
      })), WI
    }
    var xI = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((II => II.key))
        }
        has(II) {
          return II in this._keyIndices
        }
        priority(II) {
          let RI = this._keyIndices[II];
          if (void 0 !== RI) return this._arr[RI].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(II, RI) {
          let sI = this._keyIndices,
            WI = String(II);
          if (!(WI in sI)) {
            let II = this._arr,
              QI = II.length;
            return sI[WI] = QI, II.push({
              key: WI,
              priority: RI
            }), this._decrease(QI), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let II = this._arr.pop();
          return delete this._keyIndices[II.key], this._heapify(0), II.key
        }
        decrease(II, RI) {
          let sI = this._keyIndices[II];
          if (void 0 === sI) throw new Error(`Key not found: ${II}`);
          let WI = this._arr[sI].priority;
          if (RI > WI) throw new Error(`New priority is greater than current priority. Key: ${II} Old: ${WI} New: ${RI}`);
          this._arr[sI].priority = RI, this._decrease(sI)
        }
        _heapify(II) {
          let RI = this._arr,
            sI = 2 * II,
            WI = sI + 1,
            QI = II;
          sI < RI.length && (QI = RI[sI].priority < RI[QI].priority ? sI : QI, WI < RI.length && (QI = RI[WI].priority < RI[QI].priority ? WI : QI), QI !== II && (this._swap(II, QI), this._heapify(QI)))
        }
        _decrease(II) {
          let RI, sI = this._arr,
            WI = sI[II].priority;
          for (; 0 !== II && (RI = II >> 1, !(sI[RI].priority < WI));) this._swap(II, RI), II = RI
        }
        _swap(II, RI) {
          let sI = this._arr,
            WI = this._keyIndices,
            QI = sI[II],
            TI = sI[RI];
          sI[II] = TI, sI[RI] = QI, WI[TI.key] = II, WI[QI.key] = RI
        }
      },
      SI = () => 1;

    function HI(II, RI, sI, WI) {
      return function(II, RI, sI, WI) {
        let QI, TI, eI = {},
          gI = new xI,
          MI = function(II) {
            let RI = II.v !== QI ? II.v : II.w,
              WI = eI[RI];
            if (!WI) return;
            let MI = sI(II),
              OI = TI.distance + MI;
            if (MI < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + II + " Weight: " + MI);
            OI < WI.distance && (WI.distance = OI, WI.predecessor = QI, gI.decrease(RI, OI))
          };
        for (II.nodes().forEach((function(II) {
            let sI = II === RI ? 0 : Number.POSITIVE_INFINITY;
            eI[II] = {
              distance: sI,
              predecessor: ""
            }, gI.add(II, sI)
          })); gI.size() > 0;) {
          QI = gI.removeMin();
          let II = eI[QI];
          if (!II || II.distance === Number.POSITIVE_INFINITY) break;
          TI = II, WI(QI).forEach(MI)
        }
        return eI
      }(II, String(RI), sI || SI, WI || function(RI) {
        var sI;
        return null != (sI = II.outEdges(RI)) ? sI : []
      })
    }

    function pI(II, RI, sI) {
      return II.nodes().reduce((function(WI, QI) {
        return WI[QI] = HI(II, QI, RI, sI), WI
      }), {})
    }

    function vI(II) {
      let RI = 0,
        sI = [],
        WI = {},
        QI = [];

      function TI(eI) {
        var gI;
        let MI = WI[eI] = {
          onStack: !0,
          lowlink: RI,
          index: RI++
        };
        if (sI.push(eI), null == (gI = II.successors(eI)) || gI.forEach((function(II) {
            if (II in WI) {
              let RI = WI[II];
              null != RI && RI.onStack && (MI.lowlink = Math.min(MI.lowlink, RI.index))
            } else {
              TI(II);
              let RI = WI[II];
              RI && (MI.lowlink = Math.min(MI.lowlink, RI.lowlink))
            }
          })), MI.lowlink === MI.index) {
          let II, RI = [];
          do {
            II = sI.pop();
            let QI = WI[II];
            QI && (QI.onStack = !1), RI.push(II)
          } while (eI !== II);
          QI.push(RI)
        }
      }
      return II.nodes().forEach((function(II) {
        II in WI || TI(II)
      })), QI
    }

    function KI(II) {
      return vI(II).filter((function(RI) {
        var sI;
        let WI = RI[0];
        return !!WI && (RI.length > 1 || 1 === RI.length && (null != (sI = II.outEdges(WI, WI)) ? sI : []).length > 0)
      }))
    }
    var rI = () => 1;

    function dI(II, RI, sI) {
      return function(II, RI, sI) {
        let WI = {},
          QI = II.nodes();
        return QI.forEach((function(II) {
          let TI = {};
          WI[II] = TI, TI[II] = {
            distance: 0,
            predecessor: ""
          }, QI.forEach((function(RI) {
            II !== RI && (TI[RI] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), sI(II).forEach((function(sI) {
            let WI = sI.v === II ? sI.w : sI.v,
              QI = RI(sI);
            TI[WI] = {
              distance: QI,
              predecessor: II
            }
          }))
        })), QI.forEach((function(II) {
          let RI = WI[II];
          RI && QI.forEach((function(sI) {
            let TI = WI[sI];
            TI && QI.forEach((function(sI) {
              let WI = TI[II],
                QI = RI[sI],
                eI = TI[sI];
              if (WI && QI && eI) {
                let II = WI.distance + QI.distance;
                II < eI.distance && (eI.distance = II, eI.predecessor = QI.predecessor)
              }
            }))
          }))
        })), WI
      }(II, RI || rI, sI || function(RI) {
        var sI;
        return null != (sI = II.outEdges(RI)) ? sI : []
      })
    }
    var jI = class extends Error {
      constructor(II) {
        super(II), this.name = "CycleException"
      }
    };

    function nI(II) {
      let RI = {},
        sI = {},
        WI = [];
      if (II.sinks().forEach((function QI(TI) {
          var eI;
          if (TI in sI) throw new jI;
          TI in RI || (sI[TI] = !0, RI[TI] = !0, null == (eI = II.predecessors(TI)) || eI.forEach(QI), delete sI[TI], WI.push(TI))
        })), Object.keys(RI).length !== II.nodeCount()) throw new jI;
      return WI
    }

    function ZI(II) {
      try {
        nI(II)
      } catch (RI) {
        if (RI instanceof jI) return !1;
        throw RI
      }
      return !0
    }

    function LI(II, RI, sI, WI, QI) {
      Array.isArray(RI) || (RI = [RI]);
      let TI = RI => {
          var sI;
          return null != (sI = II.isDirected() ? II.successors(RI) : II.neighbors(RI)) ? sI : []
        },
        eI = {};
      return RI.forEach((function(RI) {
        if (!II.hasNode(RI)) throw new Error("Graph does not have node: " + RI);
        QI = CI(II, RI, "post" === sI, eI, TI, WI, QI)
      })), QI
    }

    function CI(II, RI, sI, WI, QI, TI, eI) {
      return RI in WI || (WI[RI] = !0, sI || (eI = TI(eI, RI)), QI(RI).forEach((function(RI) {
        eI = CI(II, RI, sI, WI, QI, TI, eI)
      })), sI && (eI = TI(eI, RI))), eI
    }

    function FI(II, RI, sI) {
      return LI(II, RI, sI, (function(II, RI) {
        return II.push(RI), II
      }), [])
    }

    function iI(II, RI) {
      return FI(II, RI, "post")
    }

    function mI(II, RI) {
      return FI(II, RI, "pre")
    }

    function VI(II, RI) {
      var sI;
      let WI, QI = new MI,
        TI = {},
        eI = new xI;

      function gI(II) {
        let sI = II.v === WI ? II.w : II.v,
          QI = eI.priority(sI);
        if (void 0 !== QI) {
          let gI = RI(II);
          gI < QI && (TI[sI] = WI, eI.decrease(sI, gI))
        }
      }
      if (0 === II.nodeCount()) return QI;
      II.nodes().forEach((function(II) {
        eI.add(II, Number.POSITIVE_INFINITY), QI.setNode(II)
      }));
      let OI = II.nodes()[0];
      void 0 !== OI && eI.decrease(OI, 0);
      let lI = !1;
      for (; eI.size() > 0;) {
        if (WI = eI.removeMin(), WI in TI) QI.setEdge(WI, TI[WI]);
        else {
          if (lI) throw new Error("Input graph is not connected: " + II);
          lI = !0
        }
        null == (sI = II.nodeEdges(WI)) || sI.forEach(gI)
      }
      return QI
    }

    function DI(II, RI, sI, WI) {
      return function(II, RI, sI, WI) {
        if (void 0 === sI) return HI(II, RI, sI, WI);
        let QI = !1,
          TI = II.nodes();
        for (let eI = 0; eI < TI.length; eI++) {
          let gI = TI[eI];
          if (void 0 === gI) continue;
          let MI = WI(gI);
          for (let II = 0; II < MI.length; II++) {
            let RI = MI[II];
            if (!RI) continue;
            let WI = RI.v === gI ? RI.v : RI.w;
            sI({
              v: WI,
              w: WI === RI.v ? RI.w : RI.v
            }) < 0 && (QI = !0)
          }
          if (QI) return kI(II, RI, sI, WI)
        }
        return HI(II, RI, sI, WI)
      }(II, RI, sI, null != WI ? WI : RI => {
        var sI;
        return null != (sI = II.outEdges(RI)) ? sI : []
      })
    }
    var BI = MI;

    function tI(II, RI, sI, WI) {
      let QI = WI;
      for (; II.hasNode(QI);) QI = hI(WI);
      return sI.dummy = RI, II.setNode(QI, sI), QI
    }

    function fI(II) {
      let RI = new BI({
        multigraph: II.isMultigraph()
      }).setGraph(II.graph());
      return II.nodes().forEach((sI => {
        II.children(sI).length || RI.setNode(sI, II.node(sI))
      })), II.edges().forEach((sI => {
        RI.setEdge(sI, II.edge(sI))
      })), RI
    }

    function YI(II, RI) {
      let sI, WI, QI = II.x,
        TI = II.y,
        eI = RI.x - QI,
        gI = RI.y - TI,
        MI = II.width / 2,
        OI = II.height / 2;
      if (!eI && !gI) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(gI) * MI > Math.abs(eI) * OI ? (gI < 0 && (OI = -OI), sI = OI * eI / gI, WI = OI) : (eI < 0 && (MI = -MI), sI = MI, WI = MI * gI / eI), {
        x: QI + sI,
        y: TI + WI
      }
    }

    function UI(II) {
      let RI = IR(aI(II) + 1).map((() => []));
      return II.nodes().forEach((sI => {
        let WI = II.node(sI),
          QI = WI.rank;
        void 0 !== QI && (RI[QI] || (RI[QI] = []), RI[QI][WI.order] = sI)
      })), RI
    }

    function GI(II, RI, sI, WI) {
      let QI = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (QI.rank = sI, QI.order = WI), tI(II, "border", QI, RI)
    }
    var uI = 65535;

    function NI(II, RI) {
      if (RI.length > uI) {
        let sI = function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uI,
            sI = [];
          for (let WI = 0; WI < II.length; WI += RI) {
            let QI = II.slice(WI, WI + RI);
            sI.push(QI)
          }
          return sI
        }(RI);
        return II(...sI.map((RI => II(...RI))))
      }
      return II(...RI)
    }

    function aI(II) {
      let RI = II.nodes().map((RI => {
        let sI = II.node(RI).rank;
        return void 0 === sI ? Number.MIN_VALUE : sI
      }));
      return NI(Math.max, RI)
    }

    function oI(II, RI) {
      let sI = Date.now();
      try {
        return RI()
      } finally {
        console.log(II + " time: " + (Date.now() - sI) + "ms")
      }
    }

    function PI(II, RI) {
      return RI()
    }
    var yI = 0;

    function hI(II) {
      return II + "" + ++yI
    }

    function IR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == RI && (RI = II, II = 0);
      let WI = II => II < RI;
      sI < 0 && (WI = II => RI < II);
      let QI = [];
      for (let TI = II; WI(TI); TI += sI) QI.push(TI);
      return QI
    }

    function RR(II, RI) {
      let sI = {};
      for (let WI of RI) void 0 !== II[WI] && (sI[WI] = II[WI]);
      return sI
    }

    function sR(II, RI) {
      let sI;
      return sI = "string" == typeof RI ? II => II[RI] : RI, Object.entries(II).reduce(((II, RI) => {
        let [WI, QI] = RI;
        return II[WI] = sI(QI, WI), II
      }), {})
    }
    var WR = "\0";

    function QR(II, RI, sI) {
      var WI, QI, TI, eI, gI, MI;
      if (!(II && RI && sI && "edge" === RI.dummy && "edge" === sI.dummy && RI.edgeObj && sI.edgeObj && II[RI.edgeObj.v] && II[sI.edgeObj.v] && II[RI.edgeObj.w] && II[sI.edgeObj.w])) return 0;
      let OI = !0;
      RI.edgeObj.w === sI.edgeObj.w && (OI = !1);
      let lI = OI ? null != (QI = null == (WI = II[RI.edgeObj.v]) ? void 0 : WI.rank) ? QI : NaN : null != (eI = null == (TI = II[RI.edgeObj.w]) ? void 0 : TI.rank) ? eI : NaN,
        AI = Object.entries(II).find((II => {
          var sI, WI;
          return (null == (sI = II[1].edgeObj) ? void 0 : sI.v) === RI.edgeObj.v && (null == (WI = II[1].edgeObj) ? void 0 : WI.w) === RI.edgeObj.w && II[1].rank === lI
        })),
        cI = Object.entries(II).find((II => {
          var RI, WI;
          return (null == (RI = II[1].edgeObj) ? void 0 : RI.v) === sI.edgeObj.v && (null == (WI = II[1].edgeObj) ? void 0 : WI.w) === sI.edgeObj.w && II[1].rank === lI
        }));
      if (!AI || !cI) return 0;
      let zI = null != (gI = AI[1].order) ? gI : NaN,
        JI = null != (MI = cI[1].order) ? MI : NaN;
      return isNaN(zI - JI) ? 0 : zI - JI
    }
    var TR = "3.1.1";

    function eR(II) {
      II._prev._next = II._next, II._next._prev = II._prev, delete II._next, delete II._prev
    }

    function gR(II, RI) {
      if ("_next" !== II && "_prev" !== II) return RI
    }
    var MR = class {
        constructor() {
          QI(this, "_sentinel");
          let II = {};
          II._next = II._prev = II, this._sentinel = II
        }
        dequeue() {
          let II = this._sentinel,
            RI = II._prev;
          if (RI !== II) return eR(RI), RI
        }
        enqueue(II) {
          let RI = this._sentinel;
          II._prev && II._next && eR(II), II._next = RI._next, RI._next._prev = II, RI._next = II, II._prev = RI
        }
        toString() {
          let II = [],
            RI = this._sentinel,
            sI = RI._prev;
          for (; sI !== RI;) II.push(JSON.stringify(sI, gR)), sI = sI._prev;
          return "[" + II.join(", ") + "]"
        }
      },
      OR = () => 1;

    function lR(II, RI) {
      if (II.nodeCount() <= 1) return [];
      let sI = function(II, RI) {
        let sI = new BI,
          WI = 0,
          QI = 0;
        II.nodes().forEach((II => {
          sI.setNode(II, {
            v: II,
            in: 0,
            out: 0
          })
        })), II.edges().forEach((II => {
          let TI = sI.edge(II.v, II.w) || 0,
            eI = RI(II),
            gI = TI + eI;
          sI.setEdge(II.v, II.w, gI);
          let MI = sI.node(II.v),
            OI = sI.node(II.w);
          QI = Math.max(QI, MI.out += eI), WI = Math.max(WI, OI.in += eI)
        }));
        let TI = function(II) {
            let RI = [];
            for (let sI = 0; sI < II; sI++) RI.push(sI);
            return RI
          }(QI + WI + 3).map((() => new MR)),
          eI = WI + 1;
        return sI.nodes().forEach((II => {
          cR(TI, eI, sI.node(II))
        })), {
          graph: sI,
          buckets: TI,
          zeroIdx: eI
        }
      }(II, RI || OR);
      return function(II, RI, sI) {
        var WI;
        let QI, TI = [],
          eI = RI[RI.length - 1],
          gI = RI[0];
        for (; II.nodeCount();) {
          for (; QI = gI.dequeue();) AR(II, RI, sI, QI);
          for (; QI = eI.dequeue();) AR(II, RI, sI, QI);
          if (II.nodeCount())
            for (let eI = RI.length - 2; eI > 0; --eI)
              if (QI = null == (WI = RI[eI]) ? void 0 : WI.dequeue(), QI) {
                TI = TI.concat(AR(II, RI, sI, QI, !0) || []);
                break
              }
        }
        return TI
      }(sI.graph, sI.buckets, sI.zeroIdx).flatMap((RI => II.outEdges(RI.v, RI.w) || []))
    }

    function AR(II, RI, sI, WI, QI) {
      let TI = [],
        eI = QI ? TI : void 0;
      return (II.inEdges(WI.v) || []).forEach((WI => {
        let eI = II.edge(WI),
          gI = II.node(WI.v);
        QI && TI.push({
          v: WI.v,
          w: WI.w
        }), gI.out -= eI, cR(RI, sI, gI)
      })), (II.outEdges(WI.v) || []).forEach((WI => {
        let QI = II.edge(WI),
          TI = WI.w,
          eI = II.node(TI);
        eI.in -= QI, cR(RI, sI, eI)
      })), II.removeNode(WI.v), eI
    }

    function cR(II, RI, sI) {
      var WI, QI, TI;
      sI.out ? sI.in ? null == (TI = II[sI.out - sI.in + RI]) || TI.enqueue(sI) : null == (QI = II[II.length - 1]) || QI.enqueue(sI) : null == (WI = II[0]) || WI.enqueue(sI)
    }

    function zR(II, RI) {
      var sI;
      ("greedy" === II.graph().acyclicer ? lR(II, (sI = II, II => sI.edge(II).weight)) : function(II, RI) {
        let sI = [],
          WI = {},
          QI = {};

        function TI(RI) {
          Object.hasOwn(QI, RI) || (QI[RI] = !0, WI[RI] = !0, II.outEdges(RI).forEach((II => {
            Object.hasOwn(WI, II.w) ? sI.push(II) : TI(II.w)
          })), delete WI[RI])
        }

        function eI(TI) {
          var gI;
          Object.hasOwn(QI, TI) || (QI[TI] = !0, WI[TI] = !0, null == (gI = II.outEdges(TI)) || gI.forEach((QI => {
            var gI, MI;
            Object.hasOwn(WI, QI.w) || (null == (gI = RI.node(TI)) ? void 0 : gI.rank) > (null == (MI = RI.node(QI.w)) ? void 0 : MI.rank) && function(II, RI, sI) {
              let WI = new Set;

              function QI(RI) {
                var TI;
                if (II.sources().includes(RI)) return !0;
                WI.add(RI);
                for (let eI of null != (TI = II.inEdges(RI)) ? TI : [])
                  if ((eI.v !== sI.v || eI.w !== sI.w) && !WI.has(eI.v) && QI(eI.v)) return !0;
                return !1
              }
              return QI(RI)
            }(II, QI.w, QI) ? sI.push(QI) : eI(QI.w)
          })), delete WI[TI])
        }
        let gI = TI;
        return RI && "function" == typeof RI.node && (gI = eI), II.sources().forEach(gI), II.nodes().forEach(gI), sI
      }(II, null != RI ? RI : null)).forEach((RI => {
        let sI = II.edge(RI);
        II.removeEdge(RI), sI.forwardName = RI.name, sI.reversed = !0, II.setEdge(RI.w, RI.v, sI, hI("rev"))
      }))
    }

    function JR(II) {
      II.graph().dummyChains = [], II.edges().forEach((RI => function(II, RI) {
        let sI, WI, QI, TI = RI.v,
          eI = II.node(TI).rank,
          gI = RI.w,
          MI = II.node(gI).rank,
          OI = RI.name,
          lI = II.edge(RI),
          AI = lI.labelRank;
        if (MI === eI + 1) return;
        for (II.removeEdge(RI), QI = 0, ++eI; eI < MI; ++QI, ++eI) lI.points = [], WI = {
          width: 0,
          height: 0,
          edgeLabel: lI,
          edgeObj: RI,
          rank: eI
        }, sI = tI(II, "edge", WI, "_d"), eI === AI && (WI.width = lI.width, WI.height = lI.height, WI.dummy = "edge-label", WI.labelpos = lI.labelpos), II.setEdge(TI, sI, {
          weight: lI.weight
        }, OI), 0 === QI && II.graph().dummyChains.push(sI), TI = sI;
        II.setEdge(TI, gI, {
          weight: lI.weight
        }, OI)
      }(II, RI)))
    }

    function qR(II) {
      let RI = {};
      II.sources().forEach((function sI(WI) {
        let QI = II.node(WI);
        if (Object.hasOwn(RI, WI)) return QI.rank;
        RI[WI] = !0;
        let TI = II.outEdges(WI),
          eI = TI ? TI.map((RI => null == RI ? Number.POSITIVE_INFINITY : sI(RI.w) - II.edge(RI).minlen)) : [],
          gI = NI(Math.min, eI);
        return gI === Number.POSITIVE_INFINITY && (gI = 0), QI.rank = gI
      }))
    }

    function XR(II, RI) {
      return II.node(RI.w).rank - II.node(RI.v).rank - II.edge(RI).minlen
    }
    var wR = function(II) {
      let RI = new BI({
          directed: !1
        }),
        sI = II.nodes();
      if (0 === sI.length) throw new Error("Graph must have at least one node");
      let WI, QI, TI = sI[0],
        eI = II.nodeCount();
      for (RI.setNode(TI, {}); ER(RI, II) < eI && (WI = kR(RI, II), WI);) QI = RI.hasNode(WI.v) ? XR(II, WI) : -XR(II, WI), bR(RI, II, QI);
      return RI
    };

    function ER(II, RI) {
      return II.nodes().forEach((function sI(WI) {
        let QI = RI.nodeEdges(WI);
        QI && QI.forEach((QI => {
          let TI = QI.v,
            eI = WI === TI ? QI.w : TI;
          !II.hasNode(eI) && !XR(RI, QI) && (II.setNode(eI, {}), II.setEdge(WI, eI, {}), sI(eI))
        }))
      })), II.nodeCount()
    }

    function kR(II, RI) {
      return RI.edges().reduce(((sI, WI) => {
        let QI = Number.POSITIVE_INFINITY;
        return II.hasNode(WI.v) !== II.hasNode(WI.w) && (QI = XR(RI, WI)), QI < sI[0] ? [QI, WI] : sI
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function bR(II, RI, sI) {
      II.nodes().forEach((II => RI.node(II).rank += sI))
    }
    var {
      preorder: xR,
      postorder: SR
    } = wI, HR = pR;

    function pR(II) {
      II = function(II) {
        let RI = (new BI).setGraph(II.graph());
        return II.nodes().forEach((sI => RI.setNode(sI, II.node(sI)))), II.edges().forEach((sI => {
          let WI = RI.edge(sI.v, sI.w) || {
              weight: 0,
              minlen: 1
            },
            QI = II.edge(sI);
          RI.setEdge(sI.v, sI.w, {
            weight: WI.weight + QI.weight,
            minlen: Math.max(WI.minlen, QI.minlen)
          })
        })), RI
      }(II), qR(II);
      let RI, sI, WI = wR(II);
      for (rR(WI), vR(WI, II); RI = jR(WI);) sI = nR(WI, II, RI), ZR(WI, II, RI, sI)
    }

    function vR(II, RI) {
      let sI = SR(II, II.nodes());
      sI = sI.slice(0, sI.length - 1), sI.forEach((sI => function(II, RI, sI) {
        let WI = II.node(sI).parent,
          QI = II.edge(sI, WI);
        QI.cutvalue = KR(II, RI, sI)
      }(II, RI, sI)))
    }

    function KR(II, RI, sI) {
      let WI = II.node(sI).parent,
        QI = !0,
        TI = RI.edge(sI, WI),
        eI = 0;
      TI || (QI = !1, TI = RI.edge(WI, sI)), eI = TI.weight;
      let gI = RI.nodeEdges(sI);
      return gI && gI.forEach((TI => {
        let gI = TI.v === sI,
          MI = gI ? TI.w : TI.v;
        if (MI !== WI) {
          let WI = gI === QI,
            OI = RI.edge(TI).weight;
          if (eI += WI ? OI : -OI, function(II, RI, sI) {
              return II.hasEdge(RI, sI)
            }(II, sI, MI)) {
            let RI = II.edge(sI, MI).cutvalue;
            eI += WI ? -RI : RI
          }
        }
      })), eI
    }

    function rR(II, RI) {
      arguments.length < 2 && (RI = II.nodes()[0]), dR(II, {}, 1, RI)
    }

    function dR(II, RI, sI, WI, QI) {
      let TI = sI,
        eI = II.node(WI);
      RI[WI] = !0;
      let gI = II.neighbors(WI);
      return gI && gI.forEach((QI => {
        Object.hasOwn(RI, QI) || (sI = dR(II, RI, sI, QI, WI))
      })), eI.low = TI, eI.lim = sI++, QI ? eI.parent = QI : delete eI.parent, sI
    }

    function jR(II) {
      return II.edges().find((RI => II.edge(RI).cutvalue < 0))
    }

    function nR(II, RI, sI) {
      let WI = sI.v,
        QI = sI.w;
      RI.hasEdge(WI, QI) || (WI = sI.w, QI = sI.v);
      let TI = II.node(WI),
        eI = II.node(QI),
        gI = TI,
        MI = !1;
      return TI.lim > eI.lim && (gI = eI, MI = !0), RI.edges().filter((RI => MI === LR(II, II.node(RI.v), gI) && MI !== LR(II, II.node(RI.w), gI))).reduce(((II, sI) => XR(RI, sI) < XR(RI, II) ? sI : II))
    }

    function ZR(II, RI, sI, WI) {
      let QI = sI.v,
        TI = sI.w;
      II.removeEdge(QI, TI), II.setEdge(WI.v, WI.w, {}), rR(II), vR(II, RI),
        function(II, RI) {
          let sI = II.nodes().find((RI => !II.node(RI).parent));
          if (!sI) return;
          let WI = xR(II, [sI]);
          WI = WI.slice(1), WI.forEach((sI => {
            let WI = II.node(sI).parent,
              QI = RI.edge(sI, WI),
              TI = !1;
            QI || (QI = RI.edge(WI, sI), TI = !0), RI.node(sI).rank = RI.node(WI).rank + (TI ? QI.minlen : -QI.minlen)
          }))
        }(II, RI)
    }

    function LR(II, RI, sI) {
      return sI.low <= RI.lim && RI.lim <= sI.lim
    }
    pR.initLowLimValues = rR, pR.initCutValues = vR, pR.calcCutValue = KR, pR.leaveEdge = jR, pR.enterEdge = nR, pR.exchangeEdges = ZR;
    var CR = function(II) {
      let RI = II.graph().ranker;
      if ("function" == typeof RI) return RI(II);
      switch (RI) {
        case "network-simplex":
        default:
          iR(II);
          break;
        case "tight-tree":
          ! function(II) {
            qR(II), wR(II)
          }(II);
          break;
        case "longest-path":
          FR(II);
        case "none":
      }
    };
    var FR = qR;

    function iR(II) {
      HR(II)
    }
    var mR = function(II) {
      let RI = function(II) {
          let RI = {},
            sI = 0;

          function WI(QI) {
            let TI = sI;
            II.children(QI).forEach(WI), RI[QI] = {
              low: TI,
              lim: sI++
            }
          }
          return II.children(WR).forEach(WI), RI
        }(II),
        sI = II.graph();
      if (!Array.isArray(sI.dummyChains)) return;
      sI.dummyChains.forEach((sI => {
        let WI = II.node(sI),
          QI = WI.edgeObj,
          TI = function(II, RI, sI, WI) {
            let QI, TI = [],
              eI = [],
              gI = Math.min(RI[sI].low, RI[WI].low),
              MI = Math.max(RI[sI].lim, RI[WI].lim);
            QI = sI;
            do {
              QI = II.parent(QI), TI.push(QI)
            } while (QI && (RI[QI].low > gI || MI > RI[QI].lim));
            let OI = QI,
              lI = WI;
            for (;
              (lI = II.parent(lI)) !== OI;) eI.push(lI);
            return {
              path: TI.concat(eI.reverse()),
              lca: OI
            }
          }(II, RI, QI.v, QI.w),
          eI = TI.path,
          gI = TI.lca,
          MI = 0,
          OI = eI[MI],
          lI = !0;
        for (; sI !== QI.w;) {
          if (WI = II.node(sI), lI) {
            for (;
              (OI = eI[MI]) !== gI && II.node(OI).maxRank < WI.rank;) MI++;
            OI === gI && (lI = !1)
          }
          if (!lI) {
            for (; MI < eI.length - 1 && II.node(eI[MI + 1]).minRank <= WI.rank;) MI++;
            OI = eI[MI]
          }
          void 0 !== OI && II.setParent(sI, OI), sI = II.successors(sI)[0]
        }
      }))
    };

    function VR(II) {
      let RI = tI(II, "root", {}, "_root"),
        sI = function(II) {
          let RI = {};

          function sI(WI, QI) {
            let TI = II.children(WI);
            TI && TI.length && TI.forEach((II => sI(II, QI + 1))), RI[WI] = QI
          }
          return II.children(WR).forEach((II => sI(II, 1))), RI
        }(II),
        WI = Object.values(sI),
        QI = NI(Math.max, WI) - 1,
        TI = 2 * QI + 1;
      II.graph().nestingRoot = RI, II.edges().forEach((RI => II.edge(RI).minlen *= TI));
      let eI = function(II) {
        return II.edges().reduce(((RI, sI) => RI + II.edge(sI).weight), 0)
      }(II) + 1;
      II.children(WR).forEach((WI => {
        DR(II, RI, TI, eI, QI, sI, WI)
      })), II.graph().nodeRankFactor = TI
    }

    function DR(II, RI, sI, WI, QI, TI, eI) {
      var gI;
      let MI = II.children(eI);
      if (!MI.length) return void(eI !== RI && II.setEdge(RI, eI, {
        weight: 0,
        minlen: sI
      }));
      let OI = GI(II, "_bt"),
        lI = GI(II, "_bb"),
        AI = II.node(eI);
      II.setParent(OI, eI), AI.borderTop = OI, II.setParent(lI, eI), AI.borderBottom = lI, MI.forEach((gI => {
        var MI;
        DR(II, RI, sI, WI, QI, TI, gI);
        let AI = II.node(gI),
          cI = AI.borderTop ? AI.borderTop : gI,
          zI = AI.borderBottom ? AI.borderBottom : gI,
          JI = AI.borderTop ? WI : 2 * WI,
          qI = cI !== zI ? 1 : QI - (null != (MI = TI[eI]) ? MI : 0) + 1;
        II.setEdge(OI, cI, {
          weight: JI,
          minlen: qI,
          nestingEdge: !0
        }), II.setEdge(zI, lI, {
          weight: JI,
          minlen: qI,
          nestingEdge: !0
        })
      })), II.parent(eI) || II.setEdge(RI, OI, {
        weight: 0,
        minlen: QI + (null != (gI = TI[eI]) ? gI : 0)
      })
    }
    var BR = function(II) {
      II.children(WR).forEach((function RI(sI) {
        let WI = II.children(sI),
          QI = II.node(sI);
        if (WI.length && WI.forEach(RI), QI && Object.hasOwn(QI, "minRank")) {
          QI.borderLeft = [], QI.borderRight = [];
          for (let RI = QI.minRank, WI = QI.maxRank + 1; RI < WI; ++RI) tR(II, "borderLeft", "_bl", sI, QI, RI), tR(II, "borderRight", "_br", sI, QI, RI)
        }
      }))
    };

    function tR(II, RI, sI, WI, QI, TI) {
      let eI = {
          width: 0,
          height: 0,
          rank: TI,
          borderType: RI
        },
        gI = QI[RI][TI - 1],
        MI = tI(II, "border", eI, sI);
      QI[RI][TI] = MI, II.setParent(MI, WI), gI && II.setEdge(gI, MI, {
        weight: 1
      })
    }

    function fR(II) {
      var RI;
      let sI = null == (RI = II.graph().rankdir) ? void 0 : RI.toLowerCase();
      ("bt" === sI || "rl" === sI) && function(II) {
        II.nodes().forEach((RI => GR(II.node(RI)))), II.edges().forEach((RI => {
          var sI;
          let WI = II.edge(RI);
          null == (sI = WI.points) || sI.forEach(GR), Object.hasOwn(WI, "y") && GR(WI)
        }))
      }(II), ("lr" === sI || "rl" === sI) && (function(II) {
        II.nodes().forEach((RI => uR(II.node(RI)))), II.edges().forEach((RI => {
          var sI;
          let WI = II.edge(RI);
          null == (sI = WI.points) || sI.forEach(uR), Object.hasOwn(WI, "x") && uR(WI)
        }))
      }(II), YR(II))
    }

    function YR(II) {
      II.nodes().forEach((RI => UR(II.node(RI)))), II.edges().forEach((RI => UR(II.edge(RI))))
    }

    function UR(II) {
      let RI = II.width;
      II.width = II.height, II.height = RI
    }

    function GR(II) {
      II.y = -II.y
    }

    function uR(II) {
      let RI = II.x;
      II.x = II.y, II.y = RI
    }

    function NR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        sI = {},
        WI = II.nodes().filter((RI => !II.children(RI).length)),
        QI = WI.map((RI => II.node(RI).rank)),
        TI = IR(NI(Math.max, QI) + 1).map((() => []));
      return WI.sort(((RI, sI) => II.node(RI).rank - II.node(sI).rank)).forEach((function WI(QI) {
        if (sI[QI]) return;
        sI[QI] = !0;
        let eI = II.node(QI);
        TI[eI.rank].push(QI);
        let gI = II.successors(QI);
        gI && [...gI].sort(((sI, WI) => function(sI, WI) {
          let QI = II.node(sI),
            TI = II.node(WI);
          return QR(RI, QI, TI)
        }(sI, WI))).forEach(WI)
      })), TI
    }

    function aR(II, RI) {
      let sI = 0;
      for (let WI = 1; WI < RI.length; ++WI) sI += oR(II, RI[WI - 1], RI[WI]);
      return sI
    }

    function oR(II, RI, sI) {
      let WI = function(II, RI) {
          return II.reduce(((II, sI, WI) => (II[sI] = RI[WI], II)), {})
        }(sI, sI.map(((II, RI) => RI))),
        QI = RI.flatMap((RI => {
          let sI = II.outEdges(RI);
          return sI ? sI.map((RI => ({
            pos: WI[RI.w],
            weight: II.edge(RI).weight
          }))).sort(((II, RI) => II.pos - RI.pos)) : []
        })),
        TI = 1;
      for (; TI < sI.length;) TI <<= 1;
      let eI = 2 * TI - 1;
      TI -= 1;
      let gI = new Array(eI).fill(0),
        MI = 0;
      return QI.forEach((II => {
        let RI = II.pos + TI;
        gI[RI] += II.weight;
        let sI = 0;
        for (; RI > 0;) RI % 2 && (sI += gI[RI + 1]), RI = RI - 1 >> 1, gI[RI] += II.weight;
        MI += II.weight * sI
      })), MI
    }

    function PR(II, RI) {
      let sI = {};
      return II.forEach(((II, RI) => {
          let WI = {
            indegree: 0,
            in: [],
            out: [],
            vs: [II.v],
            i: RI
          };
          void 0 !== II.barycenter && (WI.barycenter = II.barycenter, WI.weight = II.weight), sI[II.v] = WI
        })), RI.edges().forEach((II => {
          let RI = sI[II.v],
            WI = sI[II.w];
          void 0 !== RI && void 0 !== WI && (WI.indegree++, RI.out.push(WI))
        })),
        function(II) {
          let RI = [];

          function sI(II) {
            return RI => {
              RI.merged || (void 0 === RI.barycenter || void 0 === II.barycenter || RI.barycenter >= II.barycenter) && function(II, RI) {
                let sI = 0,
                  WI = 0;
                II.weight && (sI += II.barycenter * II.weight, WI += II.weight), RI.weight && (sI += RI.barycenter * RI.weight, WI += RI.weight), II.vs = RI.vs.concat(II.vs), II.barycenter = sI / WI, II.weight = WI, II.i = Math.min(RI.i, II.i), RI.merged = !0
              }(II, RI)
            }
          }

          function WI(RI) {
            return sI => {
              sI.in.push(RI), 0 === --sI.indegree && II.push(sI)
            }
          }
          for (; II.length;) {
            let QI = II.pop();
            RI.push(QI), QI.in.reverse().forEach(sI(QI)), QI.out.forEach(WI(QI))
          }
          return RI.filter((II => !II.merged)).map((II => RR(II, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(sI).filter((II => !II.indegree)))
    }

    function yR(II, RI, sI, WI, QI) {
      let TI = {},
        eI = null,
        gI = null,
        MI = QI;
      "boolean" == typeof RI ? (MI = RI, TI = {}) : RI && (TI = RI, eI = null != sI ? sI : null, gI = null != WI ? WI : null);
      let OI = function(II, RI) {
          let sI = {
            lhs: [],
            rhs: []
          };
          return II.forEach((II => {
            RI(II) ? sI.lhs.push(II) : sI.rhs.push(II)
          })), sI
        }(II, (II => Object.hasOwn(II, "barycenter"))),
        lI = OI.lhs,
        AI = OI.rhs.sort(((II, RI) => RI.i - II.i)),
        cI = [],
        zI = 0,
        JI = 0,
        qI = 0;
      lI.sort(function(II, RI, sI) {
        return (WI, QI) => {
          if (WI.barycenter < QI.barycenter) return -1;
          if (WI.barycenter > QI.barycenter) return 1;
          if (II && ("string" == typeof WI.vs[0] || "string" == typeof QI.vs[0])) {
            let sI = II.node(WI.vs[0]),
              TI = II.node(QI.vs[0]),
              eI = QR(RI, sI, TI);
            if (0 !== eI) return eI
          }
          return sI ? QI.i - WI.i : WI.i - QI.i
        }
      }(gI, eI, !!MI));
      for (let [wI, EI] of Object.entries(TI)) {
        let II = lI.findIndex((II => II.vs[0] === wI));
        lI.splice(II + 1, 0, EI)
      }
      qI = hR(cI, AI, qI), lI.forEach((II => {
        qI += II.vs.length, cI.push(II.vs), zI += II.barycenter * II.weight, JI += II.weight, qI = hR(cI, AI, qI)
      }));
      let XI = {
        vs: cI.flat(1)
      };
      return JI && (XI.barycenter = zI / JI, XI.weight = JI), XI
    }

    function hR(II, RI, sI) {
      let WI;
      for (; RI.length && (WI = RI[RI.length - 1]).i <= sI;) RI.pop(), II.push(WI.vs), sI++;
      return sI
    }

    function Is(II, RI, sI, WI, QI) {
      var TI, eI, gI, MI, OI, lI, AI, cI, zI, JI, qI;
      let XI = null,
        wI = QI;
      "boolean" == typeof WI ? (wI = WI, XI = null) : void 0 !== WI && (XI = WI);
      let EI = II.children(RI),
        kI = II.node(RI),
        bI = kI ? kI.borderLeft : void 0,
        xI = kI ? kI.borderRight : void 0,
        SI = {};
      bI && (EI = EI.filter((II => II !== bI && II !== xI)));
      let HI = function(II) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((RI => {
          let sI = II.inEdges(RI);
          if (!sI || !sI.length) return {
            v: RI
          };
          {
            let WI = sI.reduce(((RI, sI) => {
              let WI = II.edge(sI),
                QI = II.node(sI.v);
              return {
                sum: RI.sum + WI.weight * QI.order,
                weight: RI.weight + WI.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: RI,
              barycenter: WI.sum / WI.weight,
              weight: WI.weight
            }
          }
        }))
      }(II, EI);
      HI.forEach((RI => {
        if (II.children(RI.v).length) {
          let {
            result: WI
          } = Is(II, RI.v, sI, XI, wI);
          SI[RI.v] = WI, Object.hasOwn(WI, "barycenter") && function(II, RI) {
            void 0 !== II.barycenter ? (II.barycenter = (II.barycenter * II.weight + RI.barycenter * RI.weight) / (II.weight + RI.weight), II.weight += RI.weight) : (II.barycenter = RI.barycenter, II.weight = RI.weight)
          }(RI, WI)
        }
      }));
      let pI = PR(HI, sI);
      ! function(II, RI) {
        II.forEach((II => {
          II.vs = II.vs.flatMap((II => RI[II] ? RI[II].vs : II))
        }))
      }(pI, SI);
      let vI = {},
        KI = !1;
      for (let dI = 0; dI < pI.length; dI++)
        for (let RI = dI + 1; RI < pI.length; RI++)
          if (pI[dI] && pI[RI] && null != (TI = pI[dI]) && TI.barycenter && null != (eI = pI[RI]) && eI.barycenter && (null == (gI = pI[dI]) ? void 0 : gI.barycenter) === pI[RI].barycenter) {
            let sI = null != (OI = null == (MI = pI[dI]) ? void 0 : MI.vs[0]) ? OI : "",
              WI = null != (AI = null == (lI = pI[RI]) ? void 0 : lI.vs[0]) ? AI : "",
              QI = II.node(sI),
              TI = II.node(WI);
            if ("edge" === QI.dummy && "edge" === TI.dummy && (null == (cI = QI.edgeObj) ? void 0 : cI.v) === (null == (zI = TI.edgeObj) ? void 0 : zI.v) && (null == (JI = QI.edgeObj) ? void 0 : JI.w) === (null == (qI = TI.edgeObj) ? void 0 : qI.w)) {
              if (QI.edgeLabel.reversed) {
                vI[WI] = pI[dI], pI.splice(dI, 1), dI--;
                break
              }
              vI[sI] = pI[RI], pI.splice(RI, 1), RI--
            } else KI = !0
          } let rI = yR(pI, vI, XI, II, wI);
      if (bI && xI) {
        rI.vs = [bI, rI.vs, xI].flat(1);
        let RI = II.predecessors(bI);
        if (RI && RI.length) {
          let sI = II.node(RI[0]),
            WI = II.predecessors(xI),
            QI = II.node(WI[0]);
          Object.hasOwn(rI, "barycenter") || (rI.barycenter = 0, rI.weight = 0), rI.barycenter = (rI.barycenter * rI.weight + sI.order + QI.order) / (rI.weight + 2), rI.weight += 2
        }
      }
      return Object.defineProperty(rI, "result", {
        value: rI,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(rI, "usedBias", {
        value: KI,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), rI
    }

    function Rs(II, RI, sI, WI) {
      WI || (WI = II.nodes());
      let QI = function(II) {
          let RI;
          for (; II.hasNode(RI = hI("_root")););
          return RI
        }(II),
        TI = new BI({
          compound: !0
        }).setGraph({
          root: QI
        }).setDefaultNodeLabel((RI => II.node(RI)));
      return WI.forEach((WI => {
        let eI = II.node(WI),
          gI = II.parent(WI);
        if (eI.rank === RI || eI.minRank <= RI && RI <= eI.maxRank) {
          TI.setNode(WI), TI.setParent(WI, gI || QI);
          let MI = II[sI](WI);
          MI && MI.forEach((RI => {
            let sI = RI.v === WI ? RI.w : RI.v,
              QI = TI.edge(sI, WI),
              eI = void 0 !== QI ? QI.weight : 0;
            TI.setEdge(sI, WI, {
              weight: II.edge(RI).weight + eI
            })
          })), Object.hasOwn(eI, "minRank") && TI.setNode(WI, {
            borderLeft: eI.borderLeft[RI],
            borderRight: eI.borderRight[RI]
          })
        }
      })), TI
    }

    function ss(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof RI.customOrder) return void RI.customOrder(II, ss);
      let WI = aI(II),
        QI = Ws(II, IR(1, WI + 1), "inEdges"),
        TI = Ws(II, IR(WI - 1, -1, -1), "outEdges"),
        eI = NR(II, sI);
      if (Ts(II, eI), RI.disableOptimalOrderHeuristic) return;
      let gI, MI = Number.POSITIVE_INFINITY,
        OI = RI.constraints || [];
      for (let lI = 0, AI = 0; AI < 4; ++lI, ++AI) {
        Qs(lI % 2 ? QI : TI, lI % 4 >= 2, OI, sI), eI = UI(II);
        let RI = aR(II, eI);
        RI < MI ? (AI = 0, gI = Object.assign({}, eI), MI = RI) : RI === MI && (gI = structuredClone(eI))
      }
      Ts(II, gI)
    }

    function Ws(II, RI, sI) {
      let WI = new Map,
        QI = (II, RI) => {
          WI.has(II) || WI.set(II, []), WI.get(II).push(RI)
        };
      for (let TI of II.nodes()) {
        let RI = II.node(TI);
        if ("number" == typeof RI.rank && QI(RI.rank, TI), "number" == typeof RI.minRank && "number" == typeof RI.maxRank)
          for (let II = RI.minRank; II <= RI.maxRank; II++) II !== RI.rank && QI(II, TI)
      }
      return RI.map((function(RI) {
        return Rs(II, RI, sI, WI.get(RI) || [])
      }))
    }

    function Qs(II, RI, sI, WI) {
      let QI = !0,
        TI = new BI;
      II.forEach((function(II) {
        sI.forEach((II => TI.setEdge(II.left, II.right)));
        let eI = II.graph().root,
          {
            result: gI,
            usedBias: MI
          } = Is(II, eI, TI, WI, QI);
        RI && MI && (QI = !QI), gI.vs.forEach(((RI, sI) => II.node(RI).order = sI)),
          function(II, RI, sI) {
            let WI, QI = {};
            sI.forEach((sI => {
              let TI, eI, gI = II.parent(sI);
              for (; gI;) {
                if (TI = II.parent(gI), TI ? (eI = QI[TI], QI[TI] = gI) : (eI = WI, WI = gI), eI && eI !== gI) return void RI.setEdge(eI, gI);
                gI = TI
              }
            }))
          }(II, TI, gI.vs)
      }))
    }

    function Ts(II, RI) {
      Object.values(RI).forEach((RI => RI.forEach(((RI, sI) => II.node(RI).order = sI))))
    }

    function es(II, RI, sI) {
      if (RI > sI) {
        let II = RI;
        RI = sI, sI = II
      }
      let WI = II[RI];
      WI || (II[RI] = WI = {}), WI[sI] = !0
    }

    function gs(II, RI, sI) {
      if (RI > sI) {
        let II = RI;
        RI = sI, sI = II
      }
      let WI = II[RI];
      return void 0 !== WI && Object.hasOwn(WI, sI)
    }

    function Ms(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        TI = {},
        eI = function(II, RI, sI, WI) {
          let QI = new BI,
            TI = II.graph(),
            eI = function(II, RI, sI) {
              return (WI, QI, TI) => {
                let eI, gI = WI.node(QI),
                  MI = WI.node(TI),
                  OI = 0;
                if (OI += gI.width / 2, Object.hasOwn(gI, "labelpos")) switch (gI.labelpos.toLowerCase()) {
                  case "l":
                    eI = -gI.width / 2;
                    break;
                  case "r":
                    eI = gI.width / 2
                }
                if (eI && (OI += sI ? eI : -eI), eI = void 0, OI += (gI.dummy ? RI : II) / 2, OI += (MI.dummy ? RI : II) / 2, OI += MI.width / 2, Object.hasOwn(MI, "labelpos")) switch (MI.labelpos.toLowerCase()) {
                  case "l":
                    eI = MI.width / 2;
                    break;
                  case "r":
                    eI = -MI.width / 2
                }
                return eI && (OI += sI ? eI : -eI), OI
              }
            }(TI.nodesep, TI.edgesep, WI);
          return RI.forEach((RI => {
            let WI;
            RI.forEach((RI => {
              let TI = sI[RI];
              if (void 0 !== TI) {
                if (QI.setNode(TI), void 0 !== WI) {
                  let gI = sI[WI];
                  if (void 0 !== gI) {
                    let sI = QI.edge(gI, TI);
                    QI.setEdge(gI, TI, Math.max(eI(II, RI, WI), sI || 0))
                  }
                }
                WI = RI
              }
            }))
          })), QI
        }(II, RI, sI, QI),
        gI = QI ? "borderLeft" : "borderRight";

      function MI(II, RI) {
        let sI = eI.nodes().slice(),
          WI = {},
          QI = sI.pop();
        for (; QI;) {
          if (WI[QI]) II(QI);
          else {
            WI[QI] = !0, sI.push(QI);
            for (let II of RI(QI)) sI.push(II)
          }
          QI = sI.pop()
        }
      }
      return MI((function(II) {
        let RI = eI.inEdges(II);
        TI[II] = RI ? RI.reduce(((II, RI) => {
          var sI;
          let WI = null != (sI = TI[RI.v]) ? sI : 0,
            QI = eI.edge(RI);
          return Math.max(II, WI + (void 0 !== QI ? QI : 0))
        }), 0) : 0
      }), (function(II) {
        return eI.predecessors(II) || []
      })), MI((function(RI) {
        let sI = eI.outEdges(RI),
          WI = Number.POSITIVE_INFINITY;
        sI && (WI = sI.reduce(((II, RI) => {
          let sI = TI[RI.w],
            WI = eI.edge(RI);
          return Math.min(II, (void 0 !== sI ? sI : 0) - (void 0 !== WI ? WI : 0))
        }), Number.POSITIVE_INFINITY));
        let QI = II.node(RI);
        WI !== Number.POSITIVE_INFINITY && QI.borderType !== gI && (TI[RI] = Math.max(void 0 !== TI[RI] ? TI[RI] : 0, WI))
      }), (function(II) {
        return eI.successors(II) || []
      })), Object.keys(WI).forEach((II => {
        var RI;
        let WI = sI[II];
        void 0 !== WI && (TI[II] = null != (RI = TI[WI]) ? RI : 0)
      })), TI
    }

    function Os(II, RI) {
      let sI, WI = UI(II),
        QI = Object.assign(function(II, RI) {
          let sI = {};
          return RI.length && RI.reduce((function(RI, WI) {
            let QI = 0,
              TI = 0,
              eI = RI.length,
              gI = WI[WI.length - 1];
            return WI.forEach(((RI, MI) => {
              let OI = function(II, RI) {
                  if (II.node(RI).dummy) {
                    let sI = II.predecessors(RI);
                    if (sI) return sI.find((RI => II.node(RI).dummy))
                  }
                }(II, RI),
                lI = OI ? II.node(OI).order : eI;
              (OI || RI === gI) && (WI.slice(TI, MI + 1).forEach((RI => {
                let WI = II.predecessors(RI);
                WI && WI.forEach((WI => {
                  let TI = II.node(WI),
                    eI = TI.order;
                  (eI < QI || lI < eI) && (!TI.dummy || !II.node(RI).dummy) && es(sI, WI, RI)
                }))
              })), TI = MI + 1, QI = lI)
            })), WI
          })), sI
        }(II, WI), function(II, RI) {
          let sI = {};

          function WI(RI, WI, QI, TI, eI) {
            IR(WI, QI).forEach((WI => {
              let QI = RI[WI];
              if (void 0 !== QI && II.node(QI).dummy) {
                let RI = II.predecessors(QI);
                RI && RI.forEach((RI => {
                  if (void 0 === RI) return;
                  let WI = II.node(RI);
                  WI.dummy && (WI.order < TI || WI.order > eI) && es(sI, RI, QI)
                }))
              }
            }))
          }
          return RI.length && RI.reduce((function(RI, sI) {
            let QI = -1,
              TI = -1,
              eI = 0;
            return sI.forEach(((gI, MI) => {
              if ("border" === II.node(gI).dummy) {
                let RI = II.predecessors(gI);
                if (RI && RI.length) {
                  let gI = RI[0];
                  if (void 0 === gI) return;
                  TI = II.node(gI).order, WI(sI, eI, MI, QI, TI), eI = MI, QI = TI
                }
              }
              WI(sI, eI, sI.length, TI, RI.length)
            })), sI
          })), sI
        }(II, WI)),
        TI = {};
      ["u", "d"].forEach((eI => {
        sI = "u" === eI ? WI : Object.values(WI).reverse(), ["l", "r"].forEach((WI => {
          "r" === WI && (sI = sI.map((II => Object.values(II).reverse())));
          let gI = function(II, RI, sI, WI, QI) {
              let TI = {},
                eI = {},
                gI = {};
              return RI.forEach((II => {
                II.forEach(((II, RI) => {
                  TI[II] = II, eI[II] = II, gI[II] = RI
                }))
              })), RI.forEach((RI => {
                let MI = -1,
                  OI = -1,
                  lI = !1,
                  AI = RI,
                  cI = RI.findIndex((RI => (null == QI ? void 0 : QI.includes(RI)) || ls(RI, II, QI)));
                cI > 0 && (AI = [RI[cI], ...RI.slice(0, cI), ...RI.slice(cI + 1)], lI = !0), AI.forEach((RI => {
                  var AI;
                  let cI = WI(RI);
                  if (cI && cI.length) {
                    null != QI && QI.includes(RI) && (cI = cI.filter((RI => ls(RI, II, QI))));
                    let WI = cI.sort(((II, RI) => {
                        let sI = gI[II],
                          WI = gI[RI];
                        return (void 0 !== sI ? sI : 0) - (void 0 !== WI ? WI : 0)
                      })),
                      zI = (WI.length - 1) / 2;
                    for (let II = Math.floor(zI), QI = Math.ceil(zI); II <= QI; ++II) {
                      let QI = WI[II];
                      if (void 0 === QI) continue;
                      let cI = gI[QI];
                      if (void 0 !== cI && eI[RI] === RI && MI < cI && gI[QI] !== OI && !gs(sI, RI, QI)) {
                        let II = TI[QI];
                        void 0 !== II && (eI[QI] = RI, eI[RI] = TI[RI] = II, MI = cI, lI && (MI = -1, OI = null != (AI = gI[QI]) ? AI : -1, lI = !1))
                      }
                    }
                  }
                }))
              })), {
                root: TI,
                align: eI
              }
            }(II, sI, QI, (RI => ("u" === eI ? II.predecessors(RI) : II.successors(RI)) || []), RI),
            MI = Ms(II, sI, gI.root, gI.align, "r" === WI);
          "r" === WI && (MI = sR(MI, (II => -II))), TI[eI + WI] = MI
        }))
      }));
      let eI = function(II, RI) {
        return Object.values(RI).reduce(((RI, sI) => {
          let WI = Number.NEGATIVE_INFINITY,
            QI = Number.POSITIVE_INFINITY;
          Object.entries(sI).forEach((RI => {
            let [sI, TI] = RI, eI = function(II, RI) {
              return II.node(RI).width
            }(II, sI) / 2;
            WI = Math.max(TI + eI, WI), QI = Math.min(TI - eI, QI)
          }));
          let TI = WI - QI;
          return TI < RI[0] && (RI = [TI, sI]), RI
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(II, TI);
      return function(II, RI) {
          let sI = Object.values(RI),
            WI = NI(Math.min, sI),
            QI = NI(Math.max, sI);
          ["u", "d"].forEach((sI => {
            ["l", "r"].forEach((TI => {
              let eI = sI + TI,
                gI = II[eI];
              if (!gI || gI === RI) return;
              let MI = Object.values(gI),
                OI = WI - NI(Math.min, MI);
              "l" !== TI && (OI = QI - NI(Math.max, MI)), OI && (II[eI] = sR(gI, (II => II + OI)))
            }))
          }))
        }(TI, eI),
        function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            sI = II.ul;
          return sI ? sR(sI, ((sI, WI) => {
            var QI, TI;
            if (RI) {
              let sI = RI.toLowerCase(),
                QI = II[sI];
              if (QI && void 0 !== QI[WI]) return QI[WI]
            }
            let eI = Object.values(II).map((II => {
              let RI = II[WI];
              return void 0 !== RI ? RI : 0
            })).sort(((II, RI) => II - RI));
            return ((null != (QI = eI[1]) ? QI : 0) + (null != (TI = eI[2]) ? TI : 0)) / 2
          })) : {}
        }(TI, II.graph().align)
    }

    function ls(II, RI, sI) {
      var WI;
      if (!sI) return !1;
      let QI = null == (WI = RI.node(II)) ? void 0 : WI.edgeObj;
      if (!QI || RI.node(II).edgeLabel.reversed) return !1;
      let TI = sI.indexOf(null == QI ? void 0 : QI.v),
        eI = sI.indexOf(null == QI ? void 0 : QI.w);
      return -1 !== TI && -1 !== eI && TI === (eI + 1) % sI.length || TI === (eI - 1) % sI.length
    }

    function As(II, RI) {
      (function(II) {
        let RI = UI(II),
          sI = II.graph(),
          WI = sI.ranksep,
          QI = sI.rankalign,
          TI = 0;
        RI.forEach((RI => {
          let sI = RI.reduce(((RI, sI) => {
            var WI;
            let QI = null != (WI = II.node(sI).height) ? WI : 0;
            return RI > QI ? RI : QI
          }), 0);
          RI.forEach((RI => {
            let WI = II.node(RI);
            WI.y = "top" === QI ? TI + WI.height / 2 : "bottom" === QI ? TI + sI - WI.height / 2 : TI + sI / 2
          })), TI += sI + WI
        }))
      })(II = fI(II)), Object.entries(Os(II, RI)).forEach((RI => {
        let [sI, WI] = RI;
        return II.node(sI).x = WI
      }))
    }
    var cs = new WeakMap;

    function zs(II) {
      return Xs(II, PI, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), II
    }

    function qs(II, RI, sI) {
      let WI = RI;
      for (; void 0 !== WI;) {
        let RI = II.parent(WI);
        if (RI === sI) return WI;
        WI = RI
      }
    }

    function Xs(II, RI, sI) {
      var WI;
      let QI = II.nodes().filter((RI => II.children(RI).length)),
        TI = {};
      QI.forEach((WI => {
        let QI = II.node(WI);
        if (QI && QI.rankdir) {
          let eI = new BI({
            multigraph: !0,
            compound: !0
          });
          eI.setGraph({
            rankdir: QI.rankdir
          });
          let gI = II.children(WI);
          gI.forEach((RI => {
            let sI = {
              ...II.node(RI)
            };
            eI.setNode(RI, sI);
            let QI = II.parent(RI);
            QI && QI !== WI && gI.includes(QI) && eI.setParent(RI, QI)
          }));
          let MI = new Set;
          II.edges().forEach((RI => {
            let sI = qs(II, RI.v, WI),
              QI = qs(II, RI.w, WI);
            if (sI && QI && sI !== QI) {
              let WI = `${sI}\0${QI}`;
              MI.has(WI) || (MI.add(WI), eI.setEdge(sI, QI, {
                ...II.edge(RI)
              }))
            }
          })), Xs(eI, RI, sI);
          let OI = rs(eI);
          ws(OI, RI, sI, null), Es(eI, OI);
          let lI = 1 / 0,
            AI = 1 / 0,
            cI = -1 / 0,
            zI = -1 / 0;
          eI.nodes().forEach((II => {
            if (II === WI) return;
            let RI = eI.node(II);
            RI && "number" == typeof RI.x && "number" == typeof RI.y && "number" == typeof RI.width && "number" == typeof RI.height && (lI = Math.min(lI, RI.x - RI.width / 2), cI = Math.max(cI, RI.x + RI.width / 2), AI = Math.min(AI, RI.y - RI.height / 2), zI = Math.max(zI, RI.y + RI.height / 2))
          })), (!isFinite(lI) || !isFinite(AI) || !isFinite(cI) || !isFinite(zI)) && (lI = AI = 0, cI = zI = 0);
          let JI = cI - lI,
            qI = zI - AI;
          TI[WI] = {
            minX: lI,
            Ms: AI,
            maxX: cI,
            Os: zI,
            width: JI,
            height: qI,
            offsetX: lI,
            offsetY: AI
          }, QI._dagreClusterSubgraph = eI
        }
      }));
      let eI = [],
        gI = new Map;
      QI.forEach((RI => {
        let sI = II.node(RI);
        sI && sI.rankdir && TI[RI] && gI.set(RI, (II.children(RI) || []).filter((II => II !== RI)))
      }));
      let MI = new Set([...gI.values()].flat()),
        OI = new Map;
      gI.forEach(((RI, sI) => {
        MI.has(sI) || OI.set(sI, (RI => {
          let sI = [],
            WI = (II.children(RI) || []).filter((II => II !== RI));
          for (; WI.length > 0;) {
            let RI = WI.shift();
            sI.push(RI), (II.children(RI) || []).filter((II => II !== RI)).forEach((II => WI.push(II)))
          }
          return sI
        })(sI))
      }));
      let lI = new Set([...OI.values()].flat()),
        AI = II => {
          for (let [RI, sI] of OI)
            if (sI.includes(II)) return RI;
          return II
        },
        cI = [];
      II.edges().forEach((RI => {
        (lI.has(RI.v) || lI.has(RI.w)) && cI.push({
          edge: RI,
          label: II.edge(RI)
        })
      }));
      let zI = new Map;
      lI.forEach((RI => {
        let sI = II.parent(RI);
        zI.set(RI, "string" == typeof sI ? sI : void 0)
      })), OI.forEach(((RI, sI) => {
        let WI = II.node(sI),
          QI = [];
        RI.forEach((RI => {
          let sI = II.node(RI);
          sI && (QI.push({
            id: RI,
            node: sI,
            parent: zI.get(RI)
          }), II.removeNode(RI))
        }));
        let gI = cI.filter((II => {
            let {
              edge: sI
            } = II;
            return RI.includes(sI.v) || RI.includes(sI.w)
          })),
          MI = TI[sI];
        WI && (eI.push({
          clusterId: sI,
          subgraph: WI._dagreClusterSubgraph,
          bounds: MI,
          children: RI,
          removedNodes: QI,
          removedEdges: gI
        }), WI.width = MI.width, WI.height = MI.height)
      }));
      let JI = new Set;
      cI.forEach((RI => {
        let {
          edge: sI,
          label: WI
        } = RI, QI = AI(sI.v), TI = AI(sI.w);
        if (QI !== TI && II.hasNode(QI) && II.hasNode(TI)) {
          let RI = `${QI}\0${TI}`;
          JI.has(RI) || (JI.add(RI), II.setEdge(QI, TI, {
            ...WI,
            width: 0,
            height: 0
          }))
        }
      }));
      let qI = rs(II),
        XI = ws(qI, RI, sI, null != (WI = cs.get(II)) ? WI : null);
      cs.set(II, XI), Es(II, qI), JI.forEach((RI => {
        let sI = RI.indexOf("\0"),
          WI = RI.slice(0, sI),
          QI = RI.slice(sI + 1);
        II.hasEdge(WI, QI) && II.removeEdge(WI, QI)
      })), eI.forEach((RI => {
        let {
          clusterId: sI,
          subgraph: WI,
          bounds: QI,
          removedNodes: TI,
          removedEdges: eI
        } = RI;
        var gI, MI;
        let OI = II.node(sI),
          lI = null != (gI = null == OI ? void 0 : OI.x) ? gI : 0,
          AI = null != (MI = null == OI ? void 0 : OI.y) ? MI : 0,
          cI = (QI.minX + QI.maxX) / 2,
          zI = (QI.Ms + QI.Os) / 2;
        TI.forEach((RI => {
          let {
            id: sI,
            node: WI,
            parent: QI
          } = RI;
          II.setNode(sI, WI), void 0 !== QI && II.setParent(sI, QI)
        })), eI.forEach((RI => {
          let {
            edge: sI,
            label: WI
          } = RI;
          II.setEdge(sI, WI)
        })), WI.nodes().forEach((RI => {
          if (RI === sI) return;
          let QI = WI.node(RI),
            TI = II.node(RI);
          TI && QI && "number" == typeof QI.x && "number" == typeof QI.y && (TI.x = lI + (QI.x - cI), TI.y = AI + (QI.y - zI))
        })), delete OI._dagreClusterSubgraph
      })), QI.forEach((RI => {
        var sI, WI;
        let QI = II.node(RI),
          eI = TI[RI];
        if (QI && QI.rankdir && QI._dagreClusterSubgraph && eI) {
          let TI = QI._dagreClusterSubgraph,
            gI = null != (sI = QI.x) ? sI : 0,
            MI = null != (WI = QI.y) ? WI : 0,
            OI = (eI.minX + eI.maxX) / 2,
            lI = (eI.Ms + eI.Os) / 2;
          TI.nodes().forEach((sI => {
            if (sI === RI) return;
            let WI = TI.node(sI),
              QI = II.node(sI);
            if (QI && WI && "number" == typeof WI.x && "number" == typeof WI.y) {
              let II = WI.x - OI,
                RI = WI.y - lI;
              QI.x = gI + II, QI.y = MI + RI
            }
          })), delete QI._dagreClusterSubgraph
        }
      }))
    }

    function ws(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var QI, TI;
      let eI = !1 !== (null == sI ? void 0 : sI.useDynamic),
        gI = eI && null != (QI = null == WI ? void 0 : WI.graph) ? QI : null,
        MI = eI && null != (TI = null == WI ? void 0 : WI.rawNodes) ? TI : null;
      RI("    makeSpaceForEdgeLabels", (() => function(II) {
        let RI = II.graph();
        RI.ranksep /= 2, II.edges().forEach((sI => {
          var WI;
          let QI = II.edge(sI);
          QI.minlen *= 2, "c" !== (null != (WI = QI.labelpos) ? WI : "r").toLowerCase() && ("TB" === RI.rankdir || "BT" === RI.rankdir ? QI.width += QI.labeloffset : QI.height += QI.labeloffset)
        }))
      }(II))), RI("    removeSelfEdges", (() => function(II) {
        II.edges().forEach((RI => {
          if (RI.v === RI.w) {
            let sI = II.node(RI.v);
            sI.selfEdges || (sI.selfEdges = []), sI.selfEdges.push({
              e: RI,
              label: II.edge(RI)
            }), II.removeEdge(RI)
          }
        }))
      }(II))), RI("    acyclic", (() => zR(II, gI))), RI("    nestingGraph.run", (() => VR(II))), RI("    rank", (() => CR(fI(II)))), RI("    injectEdgeLabelProxies", (() => function(II) {
        II.edges().forEach((RI => {
          let sI = II.edge(RI);
          if (sI.width && sI.height) {
            let sI = II.node(RI.v),
              WI = {
                rank: (II.node(RI.w).rank - sI.rank) / 2 + sI.rank,
                e: RI
              };
            tI(II, "edge-proxy", WI, "_ep")
          }
        }))
      }(II))), RI("    removeEmptyRanks", (() => function(II) {
        let RI = II.nodes().map((RI => II.node(RI).rank)).filter((II => void 0 !== II)),
          sI = NI(Math.min, RI),
          WI = [];
        II.nodes().forEach((RI => {
          let QI = II.node(RI).rank - sI;
          WI[QI] || (WI[QI] = []), WI[QI].push(RI)
        }));
        let QI = 0,
          TI = II.graph().nodeRankFactor;
        Array.from(WI).forEach(((RI, sI) => {
          void 0 === RI && sI % TI !== 0 ? --QI : void 0 !== RI && QI && RI.forEach((RI => II.node(RI).rank += QI))
        }))
      }(II))), RI("    nestingGraph.cleanup", (() => function(II) {
        let RI = II.graph();
        II.removeNode(RI.nestingRoot), delete RI.nestingRoot, II.edges().forEach((RI => {
          II.edge(RI).nestingEdge && II.removeEdge(RI)
        }))
      }(II))), RI("    normalizeRanks", (() => function(II) {
        let RI = II.nodes().map((RI => {
            let sI = II.node(RI).rank;
            return void 0 === sI ? Number.MAX_VALUE : sI
          })),
          sI = NI(Math.min, RI);
        II.nodes().forEach((RI => {
          let WI = II.node(RI);
          Object.hasOwn(WI, "rank") && (WI.rank -= sI)
        }))
      }(II))), RI("    assignRankMinMax", (() => function(II) {
        let RI = 0;
        II.nodes().forEach((sI => {
          let WI = II.node(sI);
          WI.borderTop && (WI.minRank = II.node(WI.borderTop).rank, WI.maxRank = II.node(WI.borderBottom).rank, RI = Math.max(RI, WI.maxRank))
        })), II.graph().maxRank = RI
      }(II))), RI("    removeEdgeLabelProxies", (() => function(II) {
        II.nodes().forEach((RI => {
          let sI = II.node(RI);
          if ("edge-proxy" === sI.dummy) {
            let WI = sI;
            II.edge(WI.e).labelRank = sI.rank, II.removeNode(RI)
          }
        }))
      }(II))), RI("    normalize.run", (() => JR(II))), RI("    parentDummyChains", (() => mR(II))), RI("    addBorderSegments", (() => BR(II))), RI("    order", (() => ss(II, sI, MI))), RI("    insertSelfEdges", (() => function(II) {
        UI(II).forEach((RI => {
          let sI = 0;
          RI.forEach(((RI, WI) => {
            let QI = II.node(RI);
            "number" != typeof QI.rank && (QI.rank = 0), QI.order = WI + sI, (QI.selfEdges || []).forEach((RI => {
              tI(II, "selfedge", {
                width: RI.label.width,
                height: RI.label.height,
                rank: QI.rank,
                order: WI + ++sI,
                e: RI.e,
                edgeLabel: RI.label
              }, "_se"), (!Array.isArray(RI.label.points) || 7 !== RI.label.points.length) && (RI.label.points = [{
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
            })), delete QI.selfEdges
          }))
        }))
      }(II))), RI("    adjustCoordinateSystem", (() => function(II) {
        var RI;
        let sI = null == (RI = II.graph().rankdir) ? void 0 : RI.toLowerCase();
        ("lr" === sI || "rl" === sI) && YR(II)
      }(II))), RI("    position", (() => As(II, sI.corePath))), RI("    positionSelfEdges", (() => function(II) {
        II.nodes().forEach((RI => {
          let sI = II.node(RI),
            WI = II => "number" == typeof II && isFinite(II);
          if ("selfedge" === sI.dummy) {
            let QI = sI,
              TI = II.node(QI.e.v),
              eI = WI(null == TI ? void 0 : TI.x) ? TI.x : 0,
              gI = WI(null == TI ? void 0 : TI.y) ? TI.y : 0,
              MI = WI(null == TI ? void 0 : TI.width) ? TI.width : 0,
              OI = WI(null == TI ? void 0 : TI.height) ? TI.height : 0,
              lI = WI(sI.x) ? sI.x : eI,
              AI = WI(sI.y) ? sI.y : gI,
              cI = MI / 2,
              zI = OI / 2;
            QI.edgeLabel.points = [{
              x: lI + cI,
              y: AI - zI
            }, {
              x: lI + cI,
              y: AI - zI
            }, {
              x: lI,
              y: AI
            }, {
              x: lI - cI,
              y: AI + zI
            }, {
              x: lI - cI,
              y: AI + zI
            }, {
              x: lI,
              y: AI
            }, {
              x: lI,
              y: AI
            }], QI.edgeLabel.x = lI, QI.edgeLabel.y = AI, II.setEdge(QI.e, QI.edgeLabel), II.removeNode(RI)
          } else sI && Array.isArray(sI.selfEdges) && sI.selfEdges.forEach((II => {
            if (!Array.isArray(II.label.points) || 7 !== II.label.points.length) {
              let RI = WI(sI.x) ? sI.x : 0,
                QI = WI(sI.y) ? sI.y : 0,
                TI = (WI(sI.width) ? sI.width : 0) / 2,
                eI = (WI(sI.height) ? sI.height : 0) / 2;
              II.label.points = [{
                x: RI + TI,
                y: QI - eI
              }, {
                x: RI + TI,
                y: QI - eI
              }, {
                x: RI,
                y: QI
              }, {
                x: RI - TI,
                y: QI + eI
              }, {
                x: RI - TI,
                y: QI + eI
              }, {
                x: RI,
                y: QI
              }, {
                x: RI,
                y: QI
              }]
            }
          }))
        }))
      }(II)));
      let OI = JSON.parse(JSON.stringify(II._nodes));
      return RI("    removeBorderNodes", (() => function(II) {
        II.nodes().forEach((RI => {
          if (II.children(RI).length) {
            let sI = II.node(RI),
              WI = II.node(sI.borderTop),
              QI = II.node(sI.borderBottom),
              TI = II.node(sI.borderLeft[sI.borderLeft.length - 1]),
              eI = II.node(sI.borderRight[sI.borderRight.length - 1]);
            sI.width = Math.abs(eI.x - TI.x), sI.height = Math.abs(QI.y - WI.y), sI.x = TI.x + sI.width / 2, sI.y = WI.y + sI.height / 2
          }
        })), II.nodes().forEach((RI => {
          "border" === II.node(RI).dummy && II.removeNode(RI)
        }))
      }(II))), RI("    normalize.undo", (() => function(II) {
        II.graph().dummyChains.forEach((RI => {
          let sI, WI = II.node(RI),
            QI = WI.edgeLabel;
          for (II.setEdge(WI.edgeObj, QI); WI.dummy;) sI = II.successors(RI)[0], II.removeNode(RI), QI.points.push({
            x: WI.x,
            y: WI.y
          }), "edge-label" === WI.dummy && (QI.x = WI.x, QI.y = WI.y, QI.width = WI.width, QI.height = WI.height), RI = sI, WI = II.node(RI)
        }))
      }(II))), RI("    fixupEdgeLabelCoords", (() => function(II) {
        II.edges().forEach((RI => {
          let sI = II.edge(RI);
          if (Object.hasOwn(sI, "x")) switch (("l" === sI.labelpos || "r" === sI.labelpos) && (sI.width -= sI.labeloffset), sI.labelpos) {
            case "l":
              sI.x -= sI.width / 2 + sI.labeloffset;
              break;
            case "r":
              sI.x += sI.width / 2 + sI.labeloffset
          }
        }))
      }(II))), RI("    undoCoordinateSystem", (() => fR(II))), RI("    translateGraph", (() => function(II) {
        let RI = Number.POSITIVE_INFINITY,
          sI = 0,
          WI = Number.POSITIVE_INFINITY,
          QI = 0,
          TI = II.graph(),
          eI = TI.marginx || 0,
          gI = TI.marginy || 0;

        function MI(II) {
          let TI = II.x,
            eI = II.y,
            gI = II.width,
            MI = II.height;
          RI = Math.min(RI, TI - gI / 2), sI = Math.max(sI, TI + gI / 2), WI = Math.min(WI, eI - MI / 2), QI = Math.max(QI, eI + MI / 2)
        }
        II.nodes().forEach((RI => MI(II.node(RI)))), II.edges().forEach((RI => {
          let sI = II.edge(RI);
          Object.hasOwn(sI, "x") && MI(sI)
        })), RI -= eI, WI -= gI, II.nodes().forEach((sI => {
          let QI = II.node(sI);
          QI.x -= RI, QI.y -= WI
        })), II.edges().forEach((sI => {
          let QI = II.edge(sI);
          QI.points.forEach((II => {
            II.x -= RI, II.y -= WI
          })), Object.hasOwn(QI, "x") && (QI.x -= RI), Object.hasOwn(QI, "y") && (QI.y -= WI)
        })), TI.width = sI - RI + eI, TI.height = QI - WI + gI
      }(II))), RI("    assignNodeIntersects", (() => function(II) {
        II.edges().forEach((RI => {
          if (RI.v === RI.w) return;
          let sI, WI, QI = II.edge(RI),
            TI = II.node(RI.v),
            eI = II.node(RI.w);
          QI.points ? (sI = QI.points[0], WI = QI.points[QI.points.length - 1]) : (QI.points = [], sI = eI, WI = TI), QI.points.unshift(YI(TI, sI)), QI.points.push(YI(eI, WI))
        }))
      }(II))), RI("    reversePoints", (() => function(II) {
        II.edges().forEach((RI => {
          let sI = II.edge(RI);
          sI.reversed && sI.points.reverse()
        }))
      }(II))), RI("    acyclic.undo", (() => function(II) {
        II.edges().forEach((RI => {
          let sI = II.edge(RI);
          if (sI.reversed) {
            II.removeEdge(RI);
            let WI = sI.forwardName;
            delete sI.reversed, delete sI.forwardName, II.setEdge(RI.w, RI.v, sI, WI)
          }
        }))
      }(II))), {
        graph: II,
        rawNodes: OI
      }
    }

    function Es(II, RI) {
      II.nodes().forEach((sI => {
        let WI = II.node(sI),
          QI = RI.node(sI);
        WI && (WI.x = QI.x, WI.y = QI.y, WI.order = QI.order, WI.rank = QI.rank, RI.children(sI).length && (WI.width = QI.width, WI.height = QI.height))
      })), II.edges().forEach((sI => {
        let WI = II.edge(sI),
          QI = RI.edge(sI);
        WI.points = QI.points, Object.hasOwn(QI, "x") && (WI.x = QI.x, WI.y = QI.y)
      })), II.graph().width = RI.graph().width, II.graph().height = RI.graph().height
    }
    var ks = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      bs = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      xs = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Ss = ["width", "height", "rank"],
      Hs = {
        width: 0,
        height: 0
      },
      ps = ["minlen", "weight", "width", "height", "labeloffset"],
      vs = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Ks = ["labelpos"];

    function rs(II) {
      let RI = new BI({
          multigraph: !0,
          compound: !0
        }),
        sI = ns(II.graph());
      return RI.setGraph(Object.assign({}, bs, ds(sI, ks), RR(sI, xs))), II.nodes().forEach((sI => {
        let WI = ds(ns(II.node(sI)), Ss);
        Object.keys(Hs).forEach((II => {
          void 0 === WI[II] && (WI[II] = Hs[II])
        })), RI.setNode(sI, WI);
        let QI = II.parent(sI);
        void 0 !== QI && RI.setParent(sI, QI)
      })), II.edges().forEach((sI => {
        let WI = ns(II.edge(sI));
        RI.setEdge(sI, Object.assign({}, vs, ds(WI, ps), RR(WI, Ks)))
      })), RI
    }

    function ds(II, RI) {
      return sR(RR(II, RI), Number)
    }

    function ns(II) {
      let RI = {};
      return II && Object.entries(II).forEach((II => {
        let [sI, WI] = II;
        "string" == typeof sI && (sI = sI.toLowerCase()), RI[sI] = WI
      })), RI
    }

    function Zs(II) {
      let RI = UI(II),
        sI = new BI({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return II.nodes().forEach((RI => {
        sI.setNode(RI, {
          label: RI
        }), sI.setParent(RI, "layer" + II.node(RI).rank)
      })), II.edges().forEach((II => sI.setEdge(II.v, II.w, {}, II.name))), RI.forEach(((II, RI) => {
        let WI = "layer" + RI;
        sI.setNode(WI, {
          rank: "same"
        }), II.reduce(((II, RI) => (sI.setEdge(II, RI, {
          style: "invis"
        }), RI)))
      })), sI
    }
    var Ls = {
        time: oI,
        notime: PI
      },
      Cs = {
        graphlib: TI,
        version: TR,
        layout: zs,
        debug: Zs,
        util: {
          time: oI,
          notime: PI
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);