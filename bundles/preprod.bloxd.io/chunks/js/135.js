/*! For license information please see e4gpbt.135.eaca2099.chunk.js.LICENSE.txt */
export const id = 135;
export const ids = [135];
export const modules = {
  7885: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Graph: () => oV,
      debug: () => WP,
      default: () => aP,
      graphlib: () => fV,
      layout: () => kP,
      util: () => dP,
      version: () => fX
    });
    var tV = Object.defineProperty,
      pV = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? tV(VV, XV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: PV
      }) : VV[XV] = PV)(VV, "symbol" != typeof XV ? XV + "" : XV, PV),
      fV = {};
    ((VV, XV) => {
      for (var PV in XV) tV(VV, PV, {
        get: XV[PV],
        enumerable: !0
      })
    })(fV, {
      Graph: () => oV,
      alg: () => nV
    });
    var IV = Object.defineProperty,
      SV = (VV, XV) => {
        for (var PV in XV) IV(VV, PV, {
          get: XV[PV],
          enumerable: !0
        })
      },
      gV = class {
        constructor(VV) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, VV && (this._isDirected = !("directed" in VV) || VV.directed, this._isMultigraph = "multigraph" in VV && VV.multigraph, this._isCompound = "compound" in VV && VV.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(VV) {
          return this._label = VV, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(VV) {
          return this._defaultNodeLabelFn = "function" != typeof VV ? () => VV : VV, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((VV => 0 === Object.keys(this._in[VV]).length))
        }
        sinks() {
          return this.nodes().filter((VV => 0 === Object.keys(this._out[VV]).length))
        }
        setNodes(VV, XV) {
          return VV.forEach((VV => {
            void 0 !== XV ? this.setNode(VV, XV) : this.setNode(VV)
          })), this
        }
        setNode(VV, XV) {
          return VV in this._nodes ? (arguments.length > 1 && (this._nodes[VV] = XV), this) : (this._nodes[VV] = arguments.length > 1 ? XV : this._defaultNodeLabelFn(VV), this._isCompound && (this._parent[VV] = "\0", this._children[VV] = {}, this._children["\0"][VV] = !0), this._in[VV] = {}, this._preds[VV] = {}, this._out[VV] = {}, this._sucs[VV] = {}, ++this._nodeCount, this)
        }
        node(VV) {
          return this._nodes[VV]
        }
        hasNode(VV) {
          return VV in this._nodes
        }
        removeNode(VV) {
          if (VV in this._nodes) {
            let XV = VV => this.removeEdge(this._edgeObjs[VV]);
            delete this._nodes[VV], this._isCompound && (this._removeFromParentsChildList(VV), delete this._parent[VV], this.children(VV).forEach((VV => {
              this.setParent(VV)
            })), delete this._children[VV]), Object.keys(this._in[VV]).forEach(XV), delete this._in[VV], delete this._preds[VV], Object.keys(this._out[VV]).forEach(XV), delete this._out[VV], delete this._sucs[VV], --this._nodeCount
          }
          return this
        }
        setParent(VV, XV) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === XV) XV = "\0";
          else {
            for (let PV = XV += ""; void 0 !== PV; PV = this.parent(PV))
              if (PV === VV) throw new Error("Setting " + XV + " as parent of " + VV + " would create a cycle");
            this.setNode(XV)
          }
          return this.setNode(VV), this._removeFromParentsChildList(VV), this._parent[VV] = XV, this._children[XV][VV] = !0, this
        }
        parent(VV) {
          if (this._isCompound) {
            let XV = this._parent[VV];
            if ("\0" !== XV) return XV
          }
        }
        children() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let XV = this._children[VV];
            if (XV) return Object.keys(XV)
          } else {
            if ("\0" === VV) return this.nodes();
            if (this.hasNode(VV)) return []
          }
          return []
        }
        predecessors(VV) {
          let XV = this._preds[VV];
          if (XV) return Object.keys(XV)
        }
        successors(VV) {
          let XV = this._sucs[VV];
          if (XV) return Object.keys(XV)
        }
        neighbors(VV) {
          let XV = this.predecessors(VV);
          if (XV) {
            let PV = new Set(XV),
              tV = this.successors(VV);
            if (tV)
              for (let VV of tV) PV.add(VV);
            return Array.from(PV.values())
          }
        }
        isLeaf(VV) {
          var XV;
          let PV;
          return PV = this.isDirected() ? this.successors(VV) : this.neighbors(VV), 0 === (null != (XV = null == PV ? void 0 : PV.length) ? XV : 0)
        }
        filterNodes(VV) {
          let XV = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          XV.setGraph(this.graph()), Object.entries(this._nodes).forEach((PV => {
            let [tV, pV] = PV;
            VV(tV) && XV.setNode(tV, pV)
          })), Object.values(this._edgeObjs).forEach((VV => {
            XV.hasNode(VV.v) && XV.hasNode(VV.w) && XV.setEdge(VV, this.edge(VV))
          }));
          let PV = {},
            tV = VV => {
              let pV = this.parent(VV);
              return !pV || XV.hasNode(pV) ? (PV[VV] = pV, pV) : pV in PV ? PV[pV] : tV(pV)
            };
          return this._isCompound && XV.nodes().forEach((VV => XV.setParent(VV, tV(VV)))), XV
        }
        setDefaultEdgeLabel(VV) {
          return this._defaultEdgeLabelFn = "function" != typeof VV ? () => VV : VV, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(VV, XV) {
          return VV.reduce(((VV, PV) => (void 0 !== XV ? this.setEdge(VV, PV, XV) : this.setEdge(VV, PV), PV))), this
        }
        setEdge(VV, XV, PV, tV) {
          let pV, fV, IV, SV, gV = !1;
          "object" == typeof VV && null !== VV && "v" in VV ? (pV = VV.v, fV = VV.w, IV = VV.name, 2 === arguments.length && (SV = XV, gV = !0)) : (pV = VV, fV = XV, IV = tV, arguments.length > 2 && (SV = PV, gV = !0)), pV = "" + pV, fV = "" + fV, void 0 !== IV && (IV = "" + IV);
          let ZV = cV(this._isDirected, pV, fV, IV);
          if (ZV in this._edgeLabels) return gV && (this._edgeLabels[ZV] = SV), this;
          if (void 0 !== IV && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(pV), this.setNode(fV), this._edgeLabels[ZV] = gV ? SV : this._defaultEdgeLabelFn(pV, fV, IV);
          let bV = function(VV, XV, PV, tV) {
            let pV = "" + XV,
              fV = "" + PV;
            if (!VV && pV > fV) {
              let VV = pV;
              pV = fV, fV = VV
            }
            let IV = {
              v: pV,
              w: fV
            };
            return tV && (IV.name = tV), IV
          }(this._isDirected, pV, fV, IV);
          return pV = bV.v, fV = bV.w, Object.freeze(bV), this._edgeObjs[ZV] = bV, jV(this._preds[fV], pV), jV(this._sucs[pV], fV), this._in[fV][ZV] = bV, this._out[pV][ZV] = bV, this._edgeCount++, this
        }
        edge(VV, XV, PV) {
          let tV = 1 === arguments.length ? bV(this._isDirected, VV) : cV(this._isDirected, VV, XV, PV);
          return this._edgeLabels[tV]
        }
        edgeAsObj(VV, XV, PV) {
          let tV = 1 === arguments.length ? this.edge(VV) : this.edge(VV, XV, PV);
          return "object" != typeof tV || null === tV ? {
            label: tV
          } : tV
        }
        hasEdge(VV, XV, PV) {
          return (1 === arguments.length ? bV(this._isDirected, VV) : cV(this._isDirected, VV, XV, PV)) in this._edgeLabels
        }
        removeEdge(VV, XV, PV) {
          let tV = 1 === arguments.length ? bV(this._isDirected, VV) : cV(this._isDirected, VV, XV, PV),
            pV = this._edgeObjs[tV];
          if (pV) {
            let VV = pV.v,
              XV = pV.w;
            delete this._edgeLabels[tV], delete this._edgeObjs[tV], ZV(this._preds[XV], VV), ZV(this._sucs[VV], XV), delete this._in[XV][tV], delete this._out[VV][tV], this._edgeCount--
          }
          return this
        }
        inEdges(VV, XV) {
          return this.isDirected() ? this.filterEdges(this._in[VV], VV, XV) : this.nodeEdges(VV, XV)
        }
        outEdges(VV, XV) {
          return this.isDirected() ? this.filterEdges(this._out[VV], VV, XV) : this.nodeEdges(VV, XV)
        }
        nodeEdges(VV, XV) {
          if (VV in this._nodes) return this.filterEdges({
            ...this._in[VV],
            ...this._out[VV]
          }, VV, XV)
        }
        _removeFromParentsChildList(VV) {
          delete this._children[this._parent[VV]][VV]
        }
        filterEdges(VV, XV, PV) {
          if (!VV) return;
          let tV = Object.values(VV);
          return PV ? tV.filter((VV => VV.v === XV && VV.w === PV || VV.v === PV && VV.w === XV)) : tV
        }
      };

    function jV(VV, XV) {
      VV[XV] ? VV[XV]++ : VV[XV] = 1
    }

    function ZV(VV, XV) {
      void 0 !== VV[XV] && !--VV[XV] && delete VV[XV]
    }

    function cV(VV, XV, PV, tV) {
      let pV = "" + XV,
        fV = "" + PV;
      if (!VV && pV > fV) {
        let VV = pV;
        pV = fV, fV = VV
      }
      return pV + "\x01" + fV + "\x01" + (void 0 === tV ? "\0" : tV)
    }

    function bV(VV, XV) {
      return cV(VV, XV.v, XV.w, XV.name)
    }

    function kV(VV) {
      let XV = {
          options: {
            directed: VV.isDirected(),
            multigraph: VV.isMultigraph(),
            compound: VV.isCompound()
          },
          nodes: LV(VV),
          edges: TV(VV)
        },
        PV = VV.graph();
      return void 0 !== PV && (XV.value = structuredClone(PV)), XV
    }

    function LV(VV) {
      return VV.nodes().map((XV => {
        let PV = VV.node(XV),
          tV = VV.parent(XV),
          pV = {
            v: XV
          };
        return void 0 !== PV && (pV.value = PV), void 0 !== tV && (pV.parent = tV), pV
      }))
    }

    function TV(VV) {
      return VV.edges().map((XV => {
        let PV = VV.edge(XV),
          tV = {
            v: XV.v,
            w: XV.w
          };
        return void 0 !== XV.name && (tV.name = XV.name), void 0 !== PV && (tV.value = PV), tV
      }))
    }

    function wV(VV) {
      let XV = new gV(VV.options);
      return void 0 !== VV.value && XV.setGraph(VV.value), VV.nodes.forEach((VV => {
        XV.setNode(VV.v, VV.value), VV.parent && XV.setParent(VV.v, VV.parent)
      })), VV.edges.forEach((VV => {
        XV.setEdge({
          v: VV.v,
          w: VV.w,
          name: VV.name
        }, VV.value)
      })), XV
    }
    SV({}, {
      read: () => wV,
      write: () => kV
    });
    var nV = {};
    SV(nV, {
      CycleException: () => WV,
      bellmanFord: () => sV,
      components: () => YV,
      dijkstra: () => lV,
      dijkstraAll: () => EV,
      findCycles: () => FV,
      floydWarshall: () => rV,
      isAcyclic: () => aV,
      postorder: () => vV,
      preorder: () => DV,
      prim: () => BV,
      shortestPaths: () => QV,
      tarjan: () => OV,
      topsort: () => dV
    });
    var eV = () => 1;

    function sV(VV, XV, PV, tV) {
      return function(VV, XV, PV, tV) {
        let pV, fV = {},
          IV = 0,
          SV = VV.nodes(),
          gV = function(VV) {
            let XV = fV[VV.v],
              tV = fV[VV.w];
            if (!XV || !tV) return;
            let IV = PV(VV);
            XV.distance + IV < tV.distance && (fV[VV.w] = {
              distance: XV.distance + IV,
              predecessor: VV.v
            }, pV = !0)
          },
          jV = function() {
            SV.forEach((function(VV) {
              tV(VV).forEach((function(XV) {
                let PV = XV.v === VV ? XV.v : XV.w,
                  tV = PV === XV.v ? XV.w : XV.v;
                gV({
                  v: PV,
                  w: tV
                })
              }))
            }))
          };
        SV.forEach((function(VV) {
          let PV = VV === XV ? 0 : Number.POSITIVE_INFINITY;
          fV[VV] = {
            distance: PV,
            predecessor: ""
          }
        }));
        let ZV = SV.length;
        for (let cV = 1; cV < ZV && (pV = !1, IV++, jV(), pV); cV++);
        if (IV === ZV - 1 && (pV = !1, jV(), pV)) throw new Error("The graph contains a negative weight cycle");
        return fV
      }(VV, String(XV), PV || eV, tV || function(XV) {
        var PV;
        return null != (PV = VV.outEdges(XV)) ? PV : []
      })
    }

    function YV(VV) {
      let XV, PV = {},
        tV = [];

      function pV(tV) {
        var fV, IV;
        tV in PV || (PV[tV] = !0, XV.push(tV), null == (fV = VV.successors(tV)) || fV.forEach(pV), null == (IV = VV.predecessors(tV)) || IV.forEach(pV))
      }
      return VV.nodes().forEach((function(VV) {
        XV = [], pV(VV), XV.length && tV.push(XV)
      })), tV
    }
    var UV = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((VV => VV.key))
        }
        has(VV) {
          return VV in this._keyIndices
        }
        priority(VV) {
          let XV = this._keyIndices[VV];
          if (void 0 !== XV) return this._arr[XV].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(VV, XV) {
          let PV = this._keyIndices,
            tV = String(VV);
          if (!(tV in PV)) {
            let VV = this._arr,
              pV = VV.length;
            return PV[tV] = pV, VV.push({
              key: tV,
              priority: XV
            }), this._decrease(pV), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let VV = this._arr.pop();
          return delete this._keyIndices[VV.key], this._heapify(0), VV.key
        }
        decrease(VV, XV) {
          let PV = this._keyIndices[VV];
          if (void 0 === PV) throw new Error(`Key not found: ${VV}`);
          let tV = this._arr[PV].priority;
          if (XV > tV) throw new Error(`New priority is greater than current priority. Key: ${VV} Old: ${tV} New: ${XV}`);
          this._arr[PV].priority = XV, this._decrease(PV)
        }
        _heapify(VV) {
          let XV = this._arr,
            PV = 2 * VV,
            tV = PV + 1,
            pV = VV;
          PV < XV.length && (pV = XV[PV].priority < XV[pV].priority ? PV : pV, tV < XV.length && (pV = XV[tV].priority < XV[pV].priority ? tV : pV), pV !== VV && (this._swap(VV, pV), this._heapify(pV)))
        }
        _decrease(VV) {
          let XV, PV = this._arr,
            tV = PV[VV].priority;
          for (; 0 !== VV && (XV = VV >> 1, !(PV[XV].priority < tV));) this._swap(VV, XV), VV = XV
        }
        _swap(VV, XV) {
          let PV = this._arr,
            tV = this._keyIndices,
            pV = PV[VV],
            fV = PV[XV];
          PV[VV] = fV, PV[XV] = pV, tV[fV.key] = VV, tV[pV.key] = XV
        }
      },
      CV = () => 1;

    function lV(VV, XV, PV, tV) {
      return function(VV, XV, PV, tV) {
        let pV, fV, IV = {},
          SV = new UV,
          gV = function(VV) {
            let XV = VV.v !== pV ? VV.v : VV.w,
              tV = IV[XV];
            if (!tV) return;
            let gV = PV(VV),
              jV = fV.distance + gV;
            if (gV < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + VV + " Weight: " + gV);
            jV < tV.distance && (tV.distance = jV, tV.predecessor = pV, SV.decrease(XV, jV))
          };
        for (VV.nodes().forEach((function(VV) {
            let PV = VV === XV ? 0 : Number.POSITIVE_INFINITY;
            IV[VV] = {
              distance: PV,
              predecessor: ""
            }, SV.add(VV, PV)
          })); SV.size() > 0;) {
          pV = SV.removeMin();
          let VV = IV[pV];
          if (!VV || VV.distance === Number.POSITIVE_INFINITY) break;
          fV = VV, tV(pV).forEach(gV)
        }
        return IV
      }(VV, String(XV), PV || CV, tV || function(XV) {
        var PV;
        return null != (PV = VV.outEdges(XV)) ? PV : []
      })
    }

    function EV(VV, XV, PV) {
      return VV.nodes().reduce((function(tV, pV) {
        return tV[pV] = lV(VV, pV, XV, PV), tV
      }), {})
    }

    function OV(VV) {
      let XV = 0,
        PV = [],
        tV = {},
        pV = [];

      function fV(IV) {
        var SV;
        let gV = tV[IV] = {
          onStack: !0,
          lowlink: XV,
          index: XV++
        };
        if (PV.push(IV), null == (SV = VV.successors(IV)) || SV.forEach((function(VV) {
            if (VV in tV) {
              let XV = tV[VV];
              null != XV && XV.onStack && (gV.lowlink = Math.min(gV.lowlink, XV.index))
            } else {
              fV(VV);
              let XV = tV[VV];
              XV && (gV.lowlink = Math.min(gV.lowlink, XV.lowlink))
            }
          })), gV.lowlink === gV.index) {
          let VV, XV = [];
          do {
            VV = PV.pop();
            let pV = tV[VV];
            pV && (pV.onStack = !1), XV.push(VV)
          } while (IV !== VV);
          pV.push(XV)
        }
      }
      return VV.nodes().forEach((function(VV) {
        VV in tV || fV(VV)
      })), pV
    }

    function FV(VV) {
      return OV(VV).filter((function(XV) {
        var PV;
        let tV = XV[0];
        return !!tV && (XV.length > 1 || 1 === XV.length && (null != (PV = VV.outEdges(tV, tV)) ? PV : []).length > 0)
      }))
    }
    var KV = () => 1;

    function rV(VV, XV, PV) {
      return function(VV, XV, PV) {
        let tV = {},
          pV = VV.nodes();
        return pV.forEach((function(VV) {
          let fV = {};
          tV[VV] = fV, fV[VV] = {
            distance: 0,
            predecessor: ""
          }, pV.forEach((function(XV) {
            VV !== XV && (fV[XV] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), PV(VV).forEach((function(PV) {
            let tV = PV.v === VV ? PV.w : PV.v,
              pV = XV(PV);
            fV[tV] = {
              distance: pV,
              predecessor: VV
            }
          }))
        })), pV.forEach((function(VV) {
          let XV = tV[VV];
          XV && pV.forEach((function(PV) {
            let fV = tV[PV];
            fV && pV.forEach((function(PV) {
              let tV = fV[VV],
                pV = XV[PV],
                IV = fV[PV];
              if (tV && pV && IV) {
                let VV = tV.distance + pV.distance;
                VV < IV.distance && (IV.distance = VV, IV.predecessor = pV.predecessor)
              }
            }))
          }))
        })), tV
      }(VV, XV || KV, PV || function(XV) {
        var PV;
        return null != (PV = VV.outEdges(XV)) ? PV : []
      })
    }
    var WV = class extends Error {
      constructor(VV) {
        super(VV), this.name = "CycleException"
      }
    };

    function dV(VV) {
      let XV = {},
        PV = {},
        tV = [];
      if (VV.sinks().forEach((function pV(fV) {
          var IV;
          if (fV in PV) throw new WV;
          fV in XV || (PV[fV] = !0, XV[fV] = !0, null == (IV = VV.predecessors(fV)) || IV.forEach(pV), delete PV[fV], tV.push(fV))
        })), Object.keys(XV).length !== VV.nodeCount()) throw new WV;
      return tV
    }

    function aV(VV) {
      try {
        dV(VV)
      } catch (XV) {
        if (XV instanceof WV) return !1;
        throw XV
      }
      return !0
    }

    function iV(VV, XV, PV, tV, pV) {
      Array.isArray(XV) || (XV = [XV]);
      let fV = XV => {
          var PV;
          return null != (PV = VV.isDirected() ? VV.successors(XV) : VV.neighbors(XV)) ? PV : []
        },
        IV = {};
      return XV.forEach((function(XV) {
        if (!VV.hasNode(XV)) throw new Error("Graph does not have node: " + XV);
        pV = zV(VV, XV, "post" === PV, IV, fV, tV, pV)
      })), pV
    }

    function zV(VV, XV, PV, tV, pV, fV, IV) {
      return XV in tV || (tV[XV] = !0, PV || (IV = fV(IV, XV)), pV(XV).forEach((function(XV) {
        IV = zV(VV, XV, PV, tV, pV, fV, IV)
      })), PV && (IV = fV(IV, XV))), IV
    }

    function uV(VV, XV, PV) {
      return iV(VV, XV, PV, (function(VV, XV) {
        return VV.push(XV), VV
      }), [])
    }

    function vV(VV, XV) {
      return uV(VV, XV, "post")
    }

    function DV(VV, XV) {
      return uV(VV, XV, "pre")
    }

    function BV(VV, XV) {
      var PV;
      let tV, pV = new gV,
        fV = {},
        IV = new UV;

      function SV(VV) {
        let PV = VV.v === tV ? VV.w : VV.v,
          pV = IV.priority(PV);
        if (void 0 !== pV) {
          let SV = XV(VV);
          SV < pV && (fV[PV] = tV, IV.decrease(PV, SV))
        }
      }
      if (0 === VV.nodeCount()) return pV;
      VV.nodes().forEach((function(VV) {
        IV.add(VV, Number.POSITIVE_INFINITY), pV.setNode(VV)
      }));
      let jV = VV.nodes()[0];
      void 0 !== jV && IV.decrease(jV, 0);
      let ZV = !1;
      for (; IV.size() > 0;) {
        if (tV = IV.removeMin(), tV in fV) pV.setEdge(tV, fV[tV]);
        else {
          if (ZV) throw new Error("Input graph is not connected: " + VV);
          ZV = !0
        }
        null == (PV = VV.nodeEdges(tV)) || PV.forEach(SV)
      }
      return pV
    }

    function QV(VV, XV, PV, tV) {
      return function(VV, XV, PV, tV) {
        if (void 0 === PV) return lV(VV, XV, PV, tV);
        let pV = !1,
          fV = VV.nodes();
        for (let IV = 0; IV < fV.length; IV++) {
          let SV = fV[IV];
          if (void 0 === SV) continue;
          let gV = tV(SV);
          for (let VV = 0; VV < gV.length; VV++) {
            let XV = gV[VV];
            if (!XV) continue;
            let tV = XV.v === SV ? XV.v : XV.w;
            PV({
              v: tV,
              w: tV === XV.v ? XV.w : XV.v
            }) < 0 && (pV = !0)
          }
          if (pV) return sV(VV, XV, PV, tV)
        }
        return lV(VV, XV, PV, tV)
      }(VV, XV, PV, null != tV ? tV : XV => {
        var PV;
        return null != (PV = VV.outEdges(XV)) ? PV : []
      })
    }
    var oV = gV;

    function hV(VV, XV, PV, tV) {
      let pV = tV;
      for (; VV.hasNode(pV);) pV = mV(tV);
      return PV.dummy = XV, VV.setNode(pV, PV), pV
    }

    function qV(VV) {
      let XV = new oV({
        multigraph: VV.isMultigraph()
      }).setGraph(VV.graph());
      return VV.nodes().forEach((PV => {
        VV.children(PV).length || XV.setNode(PV, VV.node(PV))
      })), VV.edges().forEach((PV => {
        XV.setEdge(PV, VV.edge(PV))
      })), XV
    }

    function GV(VV, XV) {
      let PV, tV, pV = VV.x,
        fV = VV.y,
        IV = XV.x - pV,
        SV = XV.y - fV,
        gV = VV.width / 2,
        jV = VV.height / 2;
      if (!IV && !SV) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(SV) * gV > Math.abs(IV) * jV ? (SV < 0 && (jV = -jV), PV = jV * IV / SV, tV = jV) : (IV < 0 && (gV = -gV), PV = gV, tV = gV * SV / IV), {
        x: pV + PV,
        y: fV + tV
      }
    }

    function JV(VV) {
      let XV = VX(AV(VV) + 1).map((() => []));
      return VV.nodes().forEach((PV => {
        let tV = VV.node(PV),
          pV = tV.rank;
        void 0 !== pV && (XV[pV] || (XV[pV] = []), XV[pV][tV.order] = PV)
      })), XV
    }

    function NV(VV, XV, PV, tV) {
      let pV = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (pV.rank = PV, pV.order = tV), hV(VV, "border", pV, XV)
    }
    var RV = 65535;

    function MV(VV, XV) {
      if (XV.length > RV) {
        let PV = function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RV,
            PV = [];
          for (let tV = 0; tV < VV.length; tV += XV) {
            let pV = VV.slice(tV, tV + XV);
            PV.push(pV)
          }
          return PV
        }(XV);
        return VV(...PV.map((XV => VV(...XV))))
      }
      return VV(...XV)
    }

    function AV(VV) {
      let XV = VV.nodes().map((XV => {
        let PV = VV.node(XV).rank;
        return void 0 === PV ? Number.MIN_VALUE : PV
      }));
      return MV(Math.max, XV)
    }

    function yV(VV, XV) {
      let PV = Date.now();
      try {
        return XV()
      } finally {
        console.log(VV + " time: " + (Date.now() - PV) + "ms")
      }
    }

    function xV(VV, XV) {
      return XV()
    }
    var HV = 0;

    function mV(VV) {
      return VV + "" + ++HV
    }

    function VX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == XV && (XV = VV, VV = 0);
      let tV = VV => VV < XV;
      PV < 0 && (tV = VV => XV < VV);
      let pV = [];
      for (let fV = VV; tV(fV); fV += PV) pV.push(fV);
      return pV
    }

    function XX(VV, XV) {
      let PV = {};
      for (let tV of XV) void 0 !== VV[tV] && (PV[tV] = VV[tV]);
      return PV
    }

    function PX(VV, XV) {
      let PV;
      return PV = "string" == typeof XV ? VV => VV[XV] : XV, Object.entries(VV).reduce(((VV, XV) => {
        let [tV, pV] = XV;
        return VV[tV] = PV(pV, tV), VV
      }), {})
    }
    var tX = "\0";

    function pX(VV, XV, PV) {
      var tV, pV, fV, IV, SV, gV;
      if (!(VV && XV && PV && "edge" === XV.dummy && "edge" === PV.dummy && XV.edgeObj && PV.edgeObj && VV[XV.edgeObj.v] && VV[PV.edgeObj.v] && VV[XV.edgeObj.w] && VV[PV.edgeObj.w])) return 0;
      let jV = !0;
      XV.edgeObj.w === PV.edgeObj.w && (jV = !1);
      let ZV = jV ? null != (pV = null == (tV = VV[XV.edgeObj.v]) ? void 0 : tV.rank) ? pV : NaN : null != (IV = null == (fV = VV[XV.edgeObj.w]) ? void 0 : fV.rank) ? IV : NaN,
        cV = Object.entries(VV).find((VV => {
          var PV, tV;
          return (null == (PV = VV[1].edgeObj) ? void 0 : PV.v) === XV.edgeObj.v && (null == (tV = VV[1].edgeObj) ? void 0 : tV.w) === XV.edgeObj.w && VV[1].rank === ZV
        })),
        bV = Object.entries(VV).find((VV => {
          var XV, tV;
          return (null == (XV = VV[1].edgeObj) ? void 0 : XV.v) === PV.edgeObj.v && (null == (tV = VV[1].edgeObj) ? void 0 : tV.w) === PV.edgeObj.w && VV[1].rank === ZV
        }));
      if (!cV || !bV) return 0;
      let kV = null != (SV = cV[1].order) ? SV : NaN,
        LV = null != (gV = bV[1].order) ? gV : NaN;
      return isNaN(kV - LV) ? 0 : kV - LV
    }
    var fX = "3.1.1";

    function IX(VV) {
      VV._prev._next = VV._next, VV._next._prev = VV._prev, delete VV._next, delete VV._prev
    }

    function SX(VV, XV) {
      if ("_next" !== VV && "_prev" !== VV) return XV
    }
    var gX = class {
        constructor() {
          pV(this, "_sentinel");
          let VV = {};
          VV._next = VV._prev = VV, this._sentinel = VV
        }
        dequeue() {
          let VV = this._sentinel,
            XV = VV._prev;
          if (XV !== VV) return IX(XV), XV
        }
        enqueue(VV) {
          let XV = this._sentinel;
          VV._prev && VV._next && IX(VV), VV._next = XV._next, XV._next._prev = VV, XV._next = VV, VV._prev = XV
        }
        toString() {
          let VV = [],
            XV = this._sentinel,
            PV = XV._prev;
          for (; PV !== XV;) VV.push(JSON.stringify(PV, SX)), PV = PV._prev;
          return "[" + VV.join(", ") + "]"
        }
      },
      jX = () => 1;

    function ZX(VV, XV) {
      if (VV.nodeCount() <= 1) return [];
      let PV = function(VV, XV) {
        let PV = new oV,
          tV = 0,
          pV = 0;
        VV.nodes().forEach((VV => {
          PV.setNode(VV, {
            v: VV,
            in: 0,
            out: 0
          })
        })), VV.edges().forEach((VV => {
          let fV = PV.edge(VV.v, VV.w) || 0,
            IV = XV(VV),
            SV = fV + IV;
          PV.setEdge(VV.v, VV.w, SV);
          let gV = PV.node(VV.v),
            jV = PV.node(VV.w);
          pV = Math.max(pV, gV.out += IV), tV = Math.max(tV, jV.in += IV)
        }));
        let fV = function(VV) {
            let XV = [];
            for (let PV = 0; PV < VV; PV++) XV.push(PV);
            return XV
          }(pV + tV + 3).map((() => new gX)),
          IV = tV + 1;
        return PV.nodes().forEach((VV => {
          bX(fV, IV, PV.node(VV))
        })), {
          graph: PV,
          buckets: fV,
          zeroIdx: IV
        }
      }(VV, XV || jX);
      return function(VV, XV, PV) {
        var tV;
        let pV, fV = [],
          IV = XV[XV.length - 1],
          SV = XV[0];
        for (; VV.nodeCount();) {
          for (; pV = SV.dequeue();) cX(VV, XV, PV, pV);
          for (; pV = IV.dequeue();) cX(VV, XV, PV, pV);
          if (VV.nodeCount())
            for (let IV = XV.length - 2; IV > 0; --IV)
              if (pV = null == (tV = XV[IV]) ? void 0 : tV.dequeue(), pV) {
                fV = fV.concat(cX(VV, XV, PV, pV, !0) || []);
                break
              }
        }
        return fV
      }(PV.graph, PV.buckets, PV.zeroIdx).flatMap((XV => VV.outEdges(XV.v, XV.w) || []))
    }

    function cX(VV, XV, PV, tV, pV) {
      let fV = [],
        IV = pV ? fV : void 0;
      return (VV.inEdges(tV.v) || []).forEach((tV => {
        let IV = VV.edge(tV),
          SV = VV.node(tV.v);
        pV && fV.push({
          v: tV.v,
          w: tV.w
        }), SV.out -= IV, bX(XV, PV, SV)
      })), (VV.outEdges(tV.v) || []).forEach((tV => {
        let pV = VV.edge(tV),
          fV = tV.w,
          IV = VV.node(fV);
        IV.in -= pV, bX(XV, PV, IV)
      })), VV.removeNode(tV.v), IV
    }

    function bX(VV, XV, PV) {
      var tV, pV, fV;
      PV.out ? PV.in ? null == (fV = VV[PV.out - PV.in + XV]) || fV.enqueue(PV) : null == (pV = VV[VV.length - 1]) || pV.enqueue(PV) : null == (tV = VV[0]) || tV.enqueue(PV)
    }

    function kX(VV, XV) {
      var PV;
      ("greedy" === VV.graph().acyclicer ? ZX(VV, (PV = VV, VV => PV.edge(VV).weight)) : function(VV, XV) {
        let PV = [],
          tV = {},
          pV = {};

        function fV(XV) {
          Object.hasOwn(pV, XV) || (pV[XV] = !0, tV[XV] = !0, VV.outEdges(XV).forEach((VV => {
            Object.hasOwn(tV, VV.w) ? PV.push(VV) : fV(VV.w)
          })), delete tV[XV])
        }

        function IV(fV) {
          var SV;
          Object.hasOwn(pV, fV) || (pV[fV] = !0, tV[fV] = !0, null == (SV = VV.outEdges(fV)) || SV.forEach((pV => {
            var SV, gV;
            Object.hasOwn(tV, pV.w) || (null == (SV = XV.node(fV)) ? void 0 : SV.rank) > (null == (gV = XV.node(pV.w)) ? void 0 : gV.rank) && function(VV, XV, PV) {
              let tV = new Set;

              function pV(XV) {
                var fV;
                if (VV.sources().includes(XV)) return !0;
                tV.add(XV);
                for (let IV of null != (fV = VV.inEdges(XV)) ? fV : [])
                  if ((IV.v !== PV.v || IV.w !== PV.w) && !tV.has(IV.v) && pV(IV.v)) return !0;
                return !1
              }
              return pV(XV)
            }(VV, pV.w, pV) ? PV.push(pV) : IV(pV.w)
          })), delete tV[fV])
        }
        let SV = fV;
        return XV && "function" == typeof XV.node && (SV = IV), VV.sources().forEach(SV), VV.nodes().forEach(SV), PV
      }(VV, null != XV ? XV : null)).forEach((XV => {
        let PV = VV.edge(XV);
        VV.removeEdge(XV), PV.forwardName = XV.name, PV.reversed = !0, VV.setEdge(XV.w, XV.v, PV, mV("rev"))
      }))
    }

    function LX(VV) {
      VV.graph().dummyChains = [], VV.edges().forEach((XV => function(VV, XV) {
        let PV, tV, pV, fV = XV.v,
          IV = VV.node(fV).rank,
          SV = XV.w,
          gV = VV.node(SV).rank,
          jV = XV.name,
          ZV = VV.edge(XV),
          cV = ZV.labelRank;
        if (gV === IV + 1) return;
        for (VV.removeEdge(XV), pV = 0, ++IV; IV < gV; ++pV, ++IV) ZV.points = [], tV = {
          width: 0,
          height: 0,
          edgeLabel: ZV,
          edgeObj: XV,
          rank: IV
        }, PV = hV(VV, "edge", tV, "_d"), IV === cV && (tV.width = ZV.width, tV.height = ZV.height, tV.dummy = "edge-label", tV.labelpos = ZV.labelpos), VV.setEdge(fV, PV, {
          weight: ZV.weight
        }, jV), 0 === pV && VV.graph().dummyChains.push(PV), fV = PV;
        VV.setEdge(fV, SV, {
          weight: ZV.weight
        }, jV)
      }(VV, XV)))
    }

    function TX(VV) {
      let XV = {};
      VV.sources().forEach((function PV(tV) {
        let pV = VV.node(tV);
        if (Object.hasOwn(XV, tV)) return pV.rank;
        XV[tV] = !0;
        let fV = VV.outEdges(tV),
          IV = fV ? fV.map((XV => null == XV ? Number.POSITIVE_INFINITY : PV(XV.w) - VV.edge(XV).minlen)) : [],
          SV = MV(Math.min, IV);
        return SV === Number.POSITIVE_INFINITY && (SV = 0), pV.rank = SV
      }))
    }

    function wX(VV, XV) {
      return VV.node(XV.w).rank - VV.node(XV.v).rank - VV.edge(XV).minlen
    }
    var nX = function(VV) {
      let XV = new oV({
          directed: !1
        }),
        PV = VV.nodes();
      if (0 === PV.length) throw new Error("Graph must have at least one node");
      let tV, pV, fV = PV[0],
        IV = VV.nodeCount();
      for (XV.setNode(fV, {}); eX(XV, VV) < IV && (tV = sX(XV, VV), tV);) pV = XV.hasNode(tV.v) ? wX(VV, tV) : -wX(VV, tV), YX(XV, VV, pV);
      return XV
    };

    function eX(VV, XV) {
      return VV.nodes().forEach((function PV(tV) {
        let pV = XV.nodeEdges(tV);
        pV && pV.forEach((pV => {
          let fV = pV.v,
            IV = tV === fV ? pV.w : fV;
          !VV.hasNode(IV) && !wX(XV, pV) && (VV.setNode(IV, {}), VV.setEdge(tV, IV, {}), PV(IV))
        }))
      })), VV.nodeCount()
    }

    function sX(VV, XV) {
      return XV.edges().reduce(((PV, tV) => {
        let pV = Number.POSITIVE_INFINITY;
        return VV.hasNode(tV.v) !== VV.hasNode(tV.w) && (pV = wX(XV, tV)), pV < PV[0] ? [pV, tV] : PV
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function YX(VV, XV, PV) {
      VV.nodes().forEach((VV => XV.node(VV).rank += PV))
    }
    var {
      preorder: UX,
      postorder: CX
    } = nV, lX = EX;

    function EX(VV) {
      VV = function(VV) {
        let XV = (new oV).setGraph(VV.graph());
        return VV.nodes().forEach((PV => XV.setNode(PV, VV.node(PV)))), VV.edges().forEach((PV => {
          let tV = XV.edge(PV.v, PV.w) || {
              weight: 0,
              minlen: 1
            },
            pV = VV.edge(PV);
          XV.setEdge(PV.v, PV.w, {
            weight: tV.weight + pV.weight,
            minlen: Math.max(tV.minlen, pV.minlen)
          })
        })), XV
      }(VV), TX(VV);
      let XV, PV, tV = nX(VV);
      for (KX(tV), OX(tV, VV); XV = WX(tV);) PV = dX(tV, VV, XV), aX(tV, VV, XV, PV)
    }

    function OX(VV, XV) {
      let PV = CX(VV, VV.nodes());
      PV = PV.slice(0, PV.length - 1), PV.forEach((PV => function(VV, XV, PV) {
        let tV = VV.node(PV).parent,
          pV = VV.edge(PV, tV);
        pV.cutvalue = FX(VV, XV, PV)
      }(VV, XV, PV)))
    }

    function FX(VV, XV, PV) {
      let tV = VV.node(PV).parent,
        pV = !0,
        fV = XV.edge(PV, tV),
        IV = 0;
      fV || (pV = !1, fV = XV.edge(tV, PV)), IV = fV.weight;
      let SV = XV.nodeEdges(PV);
      return SV && SV.forEach((fV => {
        let SV = fV.v === PV,
          gV = SV ? fV.w : fV.v;
        if (gV !== tV) {
          let tV = SV === pV,
            jV = XV.edge(fV).weight;
          if (IV += tV ? jV : -jV, function(VV, XV, PV) {
              return VV.hasEdge(XV, PV)
            }(VV, PV, gV)) {
            let XV = VV.edge(PV, gV).cutvalue;
            IV += tV ? -XV : XV
          }
        }
      })), IV
    }

    function KX(VV, XV) {
      arguments.length < 2 && (XV = VV.nodes()[0]), rX(VV, {}, 1, XV)
    }

    function rX(VV, XV, PV, tV, pV) {
      let fV = PV,
        IV = VV.node(tV);
      XV[tV] = !0;
      let SV = VV.neighbors(tV);
      return SV && SV.forEach((pV => {
        Object.hasOwn(XV, pV) || (PV = rX(VV, XV, PV, pV, tV))
      })), IV.low = fV, IV.lim = PV++, pV ? IV.parent = pV : delete IV.parent, PV
    }

    function WX(VV) {
      return VV.edges().find((XV => VV.edge(XV).cutvalue < 0))
    }

    function dX(VV, XV, PV) {
      let tV = PV.v,
        pV = PV.w;
      XV.hasEdge(tV, pV) || (tV = PV.w, pV = PV.v);
      let fV = VV.node(tV),
        IV = VV.node(pV),
        SV = fV,
        gV = !1;
      return fV.lim > IV.lim && (SV = IV, gV = !0), XV.edges().filter((XV => gV === iX(VV, VV.node(XV.v), SV) && gV !== iX(VV, VV.node(XV.w), SV))).reduce(((VV, PV) => wX(XV, PV) < wX(XV, VV) ? PV : VV))
    }

    function aX(VV, XV, PV, tV) {
      let pV = PV.v,
        fV = PV.w;
      VV.removeEdge(pV, fV), VV.setEdge(tV.v, tV.w, {}), KX(VV), OX(VV, XV),
        function(VV, XV) {
          let PV = VV.nodes().find((XV => !VV.node(XV).parent));
          if (!PV) return;
          let tV = UX(VV, [PV]);
          tV = tV.slice(1), tV.forEach((PV => {
            let tV = VV.node(PV).parent,
              pV = XV.edge(PV, tV),
              fV = !1;
            pV || (pV = XV.edge(tV, PV), fV = !0), XV.node(PV).rank = XV.node(tV).rank + (fV ? pV.minlen : -pV.minlen)
          }))
        }(VV, XV)
    }

    function iX(VV, XV, PV) {
      return PV.low <= XV.lim && XV.lim <= PV.lim
    }
    EX.initLowLimValues = KX, EX.initCutValues = OX, EX.calcCutValue = FX, EX.leaveEdge = WX, EX.enterEdge = dX, EX.exchangeEdges = aX;
    var zX = function(VV) {
      let XV = VV.graph().ranker;
      if ("function" == typeof XV) return XV(VV);
      switch (XV) {
        case "network-simplex":
        default:
          vX(VV);
          break;
        case "tight-tree":
          ! function(VV) {
            TX(VV), nX(VV)
          }(VV);
          break;
        case "longest-path":
          uX(VV);
        case "none":
      }
    };
    var uX = TX;

    function vX(VV) {
      lX(VV)
    }
    var DX = function(VV) {
      let XV = function(VV) {
          let XV = {},
            PV = 0;

          function tV(pV) {
            let fV = PV;
            VV.children(pV).forEach(tV), XV[pV] = {
              low: fV,
              lim: PV++
            }
          }
          return VV.children(tX).forEach(tV), XV
        }(VV),
        PV = VV.graph();
      if (!Array.isArray(PV.dummyChains)) return;
      PV.dummyChains.forEach((PV => {
        let tV = VV.node(PV),
          pV = tV.edgeObj,
          fV = function(VV, XV, PV, tV) {
            let pV, fV = [],
              IV = [],
              SV = Math.min(XV[PV].low, XV[tV].low),
              gV = Math.max(XV[PV].lim, XV[tV].lim);
            pV = PV;
            do {
              pV = VV.parent(pV), fV.push(pV)
            } while (pV && (XV[pV].low > SV || gV > XV[pV].lim));
            let jV = pV,
              ZV = tV;
            for (;
              (ZV = VV.parent(ZV)) !== jV;) IV.push(ZV);
            return {
              path: fV.concat(IV.reverse()),
              lca: jV
            }
          }(VV, XV, pV.v, pV.w),
          IV = fV.path,
          SV = fV.lca,
          gV = 0,
          jV = IV[gV],
          ZV = !0;
        for (; PV !== pV.w;) {
          if (tV = VV.node(PV), ZV) {
            for (;
              (jV = IV[gV]) !== SV && VV.node(jV).maxRank < tV.rank;) gV++;
            jV === SV && (ZV = !1)
          }
          if (!ZV) {
            for (; gV < IV.length - 1 && VV.node(IV[gV + 1]).minRank <= tV.rank;) gV++;
            jV = IV[gV]
          }
          void 0 !== jV && VV.setParent(PV, jV), PV = VV.successors(PV)[0]
        }
      }))
    };

    function BX(VV) {
      let XV = hV(VV, "root", {}, "_root"),
        PV = function(VV) {
          let XV = {};

          function PV(tV, pV) {
            let fV = VV.children(tV);
            fV && fV.length && fV.forEach((VV => PV(VV, pV + 1))), XV[tV] = pV
          }
          return VV.children(tX).forEach((VV => PV(VV, 1))), XV
        }(VV),
        tV = Object.values(PV),
        pV = MV(Math.max, tV) - 1,
        fV = 2 * pV + 1;
      VV.graph().nestingRoot = XV, VV.edges().forEach((XV => VV.edge(XV).minlen *= fV));
      let IV = function(VV) {
        return VV.edges().reduce(((XV, PV) => XV + VV.edge(PV).weight), 0)
      }(VV) + 1;
      VV.children(tX).forEach((tV => {
        QX(VV, XV, fV, IV, pV, PV, tV)
      })), VV.graph().nodeRankFactor = fV
    }

    function QX(VV, XV, PV, tV, pV, fV, IV) {
      var SV;
      let gV = VV.children(IV);
      if (!gV.length) return void(IV !== XV && VV.setEdge(XV, IV, {
        weight: 0,
        minlen: PV
      }));
      let jV = NV(VV, "_bt"),
        ZV = NV(VV, "_bb"),
        cV = VV.node(IV);
      VV.setParent(jV, IV), cV.borderTop = jV, VV.setParent(ZV, IV), cV.borderBottom = ZV, gV.forEach((SV => {
        var gV;
        QX(VV, XV, PV, tV, pV, fV, SV);
        let cV = VV.node(SV),
          bV = cV.borderTop ? cV.borderTop : SV,
          kV = cV.borderBottom ? cV.borderBottom : SV,
          LV = cV.borderTop ? tV : 2 * tV,
          TV = bV !== kV ? 1 : pV - (null != (gV = fV[IV]) ? gV : 0) + 1;
        VV.setEdge(jV, bV, {
          weight: LV,
          minlen: TV,
          nestingEdge: !0
        }), VV.setEdge(kV, ZV, {
          weight: LV,
          minlen: TV,
          nestingEdge: !0
        })
      })), VV.parent(IV) || VV.setEdge(XV, jV, {
        weight: 0,
        minlen: pV + (null != (SV = fV[IV]) ? SV : 0)
      })
    }
    var oX = function(VV) {
      VV.children(tX).forEach((function XV(PV) {
        let tV = VV.children(PV),
          pV = VV.node(PV);
        if (tV.length && tV.forEach(XV), pV && Object.hasOwn(pV, "minRank")) {
          pV.borderLeft = [], pV.borderRight = [];
          for (let XV = pV.minRank, tV = pV.maxRank + 1; XV < tV; ++XV) hX(VV, "borderLeft", "_bl", PV, pV, XV), hX(VV, "borderRight", "_br", PV, pV, XV)
        }
      }))
    };

    function hX(VV, XV, PV, tV, pV, fV) {
      let IV = {
          width: 0,
          height: 0,
          rank: fV,
          borderType: XV
        },
        SV = pV[XV][fV - 1],
        gV = hV(VV, "border", IV, PV);
      pV[XV][fV] = gV, VV.setParent(gV, tV), SV && VV.setEdge(SV, gV, {
        weight: 1
      })
    }

    function qX(VV) {
      var XV;
      let PV = null == (XV = VV.graph().rankdir) ? void 0 : XV.toLowerCase();
      ("bt" === PV || "rl" === PV) && function(VV) {
        VV.nodes().forEach((XV => NX(VV.node(XV)))), VV.edges().forEach((XV => {
          var PV;
          let tV = VV.edge(XV);
          null == (PV = tV.points) || PV.forEach(NX), Object.hasOwn(tV, "y") && NX(tV)
        }))
      }(VV), ("lr" === PV || "rl" === PV) && (function(VV) {
        VV.nodes().forEach((XV => RX(VV.node(XV)))), VV.edges().forEach((XV => {
          var PV;
          let tV = VV.edge(XV);
          null == (PV = tV.points) || PV.forEach(RX), Object.hasOwn(tV, "x") && RX(tV)
        }))
      }(VV), GX(VV))
    }

    function GX(VV) {
      VV.nodes().forEach((XV => JX(VV.node(XV)))), VV.edges().forEach((XV => JX(VV.edge(XV))))
    }

    function JX(VV) {
      let XV = VV.width;
      VV.width = VV.height, VV.height = XV
    }

    function NX(VV) {
      VV.y = -VV.y
    }

    function RX(VV) {
      let XV = VV.x;
      VV.x = VV.y, VV.y = XV
    }

    function MX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        PV = {},
        tV = VV.nodes().filter((XV => !VV.children(XV).length)),
        pV = tV.map((XV => VV.node(XV).rank)),
        fV = VX(MV(Math.max, pV) + 1).map((() => []));
      return tV.sort(((XV, PV) => VV.node(XV).rank - VV.node(PV).rank)).forEach((function tV(pV) {
        if (PV[pV]) return;
        PV[pV] = !0;
        let IV = VV.node(pV);
        fV[IV.rank].push(pV);
        let SV = VV.successors(pV);
        SV && [...SV].sort(((PV, tV) => function(PV, tV) {
          let pV = VV.node(PV),
            fV = VV.node(tV);
          return pX(XV, pV, fV)
        }(PV, tV))).forEach(tV)
      })), fV
    }

    function AX(VV, XV) {
      let PV = 0;
      for (let tV = 1; tV < XV.length; ++tV) PV += yX(VV, XV[tV - 1], XV[tV]);
      return PV
    }

    function yX(VV, XV, PV) {
      let tV = function(VV, XV) {
          return VV.reduce(((VV, PV, tV) => (VV[PV] = XV[tV], VV)), {})
        }(PV, PV.map(((VV, XV) => XV))),
        pV = XV.flatMap((XV => {
          let PV = VV.outEdges(XV);
          return PV ? PV.map((XV => ({
            pos: tV[XV.w],
            weight: VV.edge(XV).weight
          }))).sort(((VV, XV) => VV.pos - XV.pos)) : []
        })),
        fV = 1;
      for (; fV < PV.length;) fV <<= 1;
      let IV = 2 * fV - 1;
      fV -= 1;
      let SV = new Array(IV).fill(0),
        gV = 0;
      return pV.forEach((VV => {
        let XV = VV.pos + fV;
        SV[XV] += VV.weight;
        let PV = 0;
        for (; XV > 0;) XV % 2 && (PV += SV[XV + 1]), XV = XV - 1 >> 1, SV[XV] += VV.weight;
        gV += VV.weight * PV
      })), gV
    }

    function xX(VV, XV) {
      let PV = {};
      return VV.forEach(((VV, XV) => {
          let tV = {
            indegree: 0,
            in: [],
            out: [],
            vs: [VV.v],
            i: XV
          };
          void 0 !== VV.barycenter && (tV.barycenter = VV.barycenter, tV.weight = VV.weight), PV[VV.v] = tV
        })), XV.edges().forEach((VV => {
          let XV = PV[VV.v],
            tV = PV[VV.w];
          void 0 !== XV && void 0 !== tV && (tV.indegree++, XV.out.push(tV))
        })),
        function(VV) {
          let XV = [];

          function PV(VV) {
            return XV => {
              XV.merged || (void 0 === XV.barycenter || void 0 === VV.barycenter || XV.barycenter >= VV.barycenter) && function(VV, XV) {
                let PV = 0,
                  tV = 0;
                VV.weight && (PV += VV.barycenter * VV.weight, tV += VV.weight), XV.weight && (PV += XV.barycenter * XV.weight, tV += XV.weight), VV.vs = XV.vs.concat(VV.vs), VV.barycenter = PV / tV, VV.weight = tV, VV.i = Math.min(XV.i, VV.i), XV.merged = !0
              }(VV, XV)
            }
          }

          function tV(XV) {
            return PV => {
              PV.in.push(XV), 0 === --PV.indegree && VV.push(PV)
            }
          }
          for (; VV.length;) {
            let pV = VV.pop();
            XV.push(pV), pV.in.reverse().forEach(PV(pV)), pV.out.forEach(tV(pV))
          }
          return XV.filter((VV => !VV.merged)).map((VV => XX(VV, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(PV).filter((VV => !VV.indegree)))
    }

    function HX(VV, XV, PV, tV, pV) {
      let fV = {},
        IV = null,
        SV = null,
        gV = pV;
      "boolean" == typeof XV ? (gV = XV, fV = {}) : XV && (fV = XV, IV = null != PV ? PV : null, SV = null != tV ? tV : null);
      let jV = function(VV, XV) {
          let PV = {
            lhs: [],
            rhs: []
          };
          return VV.forEach((VV => {
            XV(VV) ? PV.lhs.push(VV) : PV.rhs.push(VV)
          })), PV
        }(VV, (VV => Object.hasOwn(VV, "barycenter"))),
        ZV = jV.lhs,
        cV = jV.rhs.sort(((VV, XV) => XV.i - VV.i)),
        bV = [],
        kV = 0,
        LV = 0,
        TV = 0;
      ZV.sort(function(VV, XV, PV) {
        return (tV, pV) => {
          if (tV.barycenter < pV.barycenter) return -1;
          if (tV.barycenter > pV.barycenter) return 1;
          if (VV && ("string" == typeof tV.vs[0] || "string" == typeof pV.vs[0])) {
            let PV = VV.node(tV.vs[0]),
              fV = VV.node(pV.vs[0]),
              IV = pX(XV, PV, fV);
            if (0 !== IV) return IV
          }
          return PV ? pV.i - tV.i : tV.i - pV.i
        }
      }(SV, IV, !!gV));
      for (let [nV, eV] of Object.entries(fV)) {
        let VV = ZV.findIndex((VV => VV.vs[0] === nV));
        ZV.splice(VV + 1, 0, eV)
      }
      TV = mX(bV, cV, TV), ZV.forEach((VV => {
        TV += VV.vs.length, bV.push(VV.vs), kV += VV.barycenter * VV.weight, LV += VV.weight, TV = mX(bV, cV, TV)
      }));
      let wV = {
        vs: bV.flat(1)
      };
      return LV && (wV.barycenter = kV / LV, wV.weight = LV), wV
    }

    function mX(VV, XV, PV) {
      let tV;
      for (; XV.length && (tV = XV[XV.length - 1]).i <= PV;) XV.pop(), VV.push(tV.vs), PV++;
      return PV
    }

    function VP(VV, XV, PV, tV, pV) {
      var fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV;
      let wV = null,
        nV = pV;
      "boolean" == typeof tV ? (nV = tV, wV = null) : void 0 !== tV && (wV = tV);
      let eV = VV.children(XV),
        sV = VV.node(XV),
        YV = sV ? sV.borderLeft : void 0,
        UV = sV ? sV.borderRight : void 0,
        CV = {};
      YV && (eV = eV.filter((VV => VV !== YV && VV !== UV)));
      let lV = function(VV) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((XV => {
          let PV = VV.inEdges(XV);
          if (!PV || !PV.length) return {
            v: XV
          };
          {
            let tV = PV.reduce(((XV, PV) => {
              let tV = VV.edge(PV),
                pV = VV.node(PV.v);
              return {
                sum: XV.sum + tV.weight * pV.order,
                weight: XV.weight + tV.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: XV,
              barycenter: tV.sum / tV.weight,
              weight: tV.weight
            }
          }
        }))
      }(VV, eV);
      lV.forEach((XV => {
        if (VV.children(XV.v).length) {
          let {
            result: tV
          } = VP(VV, XV.v, PV, wV, nV);
          CV[XV.v] = tV, Object.hasOwn(tV, "barycenter") && function(VV, XV) {
            void 0 !== VV.barycenter ? (VV.barycenter = (VV.barycenter * VV.weight + XV.barycenter * XV.weight) / (VV.weight + XV.weight), VV.weight += XV.weight) : (VV.barycenter = XV.barycenter, VV.weight = XV.weight)
          }(XV, tV)
        }
      }));
      let EV = xX(lV, PV);
      ! function(VV, XV) {
        VV.forEach((VV => {
          VV.vs = VV.vs.flatMap((VV => XV[VV] ? XV[VV].vs : VV))
        }))
      }(EV, CV);
      let OV = {},
        FV = !1;
      for (let rV = 0; rV < EV.length; rV++)
        for (let XV = rV + 1; XV < EV.length; XV++)
          if (EV[rV] && EV[XV] && null != (fV = EV[rV]) && fV.barycenter && null != (IV = EV[XV]) && IV.barycenter && (null == (SV = EV[rV]) ? void 0 : SV.barycenter) === EV[XV].barycenter) {
            let PV = null != (jV = null == (gV = EV[rV]) ? void 0 : gV.vs[0]) ? jV : "",
              tV = null != (cV = null == (ZV = EV[XV]) ? void 0 : ZV.vs[0]) ? cV : "",
              pV = VV.node(PV),
              fV = VV.node(tV);
            if ("edge" === pV.dummy && "edge" === fV.dummy && (null == (bV = pV.edgeObj) ? void 0 : bV.v) === (null == (kV = fV.edgeObj) ? void 0 : kV.v) && (null == (LV = pV.edgeObj) ? void 0 : LV.w) === (null == (TV = fV.edgeObj) ? void 0 : TV.w)) {
              if (pV.edgeLabel.reversed) {
                OV[tV] = EV[rV], EV.splice(rV, 1), rV--;
                break
              }
              OV[PV] = EV[XV], EV.splice(XV, 1), XV--
            } else FV = !0
          } let KV = HX(EV, OV, wV, VV, nV);
      if (YV && UV) {
        KV.vs = [YV, KV.vs, UV].flat(1);
        let XV = VV.predecessors(YV);
        if (XV && XV.length) {
          let PV = VV.node(XV[0]),
            tV = VV.predecessors(UV),
            pV = VV.node(tV[0]);
          Object.hasOwn(KV, "barycenter") || (KV.barycenter = 0, KV.weight = 0), KV.barycenter = (KV.barycenter * KV.weight + PV.order + pV.order) / (KV.weight + 2), KV.weight += 2
        }
      }
      return Object.defineProperty(KV, "result", {
        value: KV,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(KV, "usedBias", {
        value: FV,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), KV
    }

    function XP(VV, XV, PV, tV) {
      tV || (tV = VV.nodes());
      let pV = function(VV) {
          let XV;
          for (; VV.hasNode(XV = mV("_root")););
          return XV
        }(VV),
        fV = new oV({
          compound: !0
        }).setGraph({
          root: pV
        }).setDefaultNodeLabel((XV => VV.node(XV)));
      return tV.forEach((tV => {
        let IV = VV.node(tV),
          SV = VV.parent(tV);
        if (IV.rank === XV || IV.minRank <= XV && XV <= IV.maxRank) {
          fV.setNode(tV), fV.setParent(tV, SV || pV);
          let gV = VV[PV](tV);
          gV && gV.forEach((XV => {
            let PV = XV.v === tV ? XV.w : XV.v,
              pV = fV.edge(PV, tV),
              IV = void 0 !== pV ? pV.weight : 0;
            fV.setEdge(PV, tV, {
              weight: VV.edge(XV).weight + IV
            })
          })), Object.hasOwn(IV, "minRank") && fV.setNode(tV, {
            borderLeft: IV.borderLeft[XV],
            borderRight: IV.borderRight[XV]
          })
        }
      })), fV
    }

    function PP(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof XV.customOrder) return void XV.customOrder(VV, PP);
      let tV = AV(VV),
        pV = tP(VV, VX(1, tV + 1), "inEdges"),
        fV = tP(VV, VX(tV - 1, -1, -1), "outEdges"),
        IV = MX(VV, PV);
      if (fP(VV, IV), XV.disableOptimalOrderHeuristic) return;
      let SV, gV = Number.POSITIVE_INFINITY,
        jV = XV.constraints || [];
      for (let ZV = 0, cV = 0; cV < 4; ++ZV, ++cV) {
        pP(ZV % 2 ? pV : fV, ZV % 4 >= 2, jV, PV), IV = JV(VV);
        let XV = AX(VV, IV);
        XV < gV ? (cV = 0, SV = Object.assign({}, IV), gV = XV) : XV === gV && (SV = structuredClone(IV))
      }
      fP(VV, SV)
    }

    function tP(VV, XV, PV) {
      let tV = new Map,
        pV = (VV, XV) => {
          tV.has(VV) || tV.set(VV, []), tV.get(VV).push(XV)
        };
      for (let fV of VV.nodes()) {
        let XV = VV.node(fV);
        if ("number" == typeof XV.rank && pV(XV.rank, fV), "number" == typeof XV.minRank && "number" == typeof XV.maxRank)
          for (let VV = XV.minRank; VV <= XV.maxRank; VV++) VV !== XV.rank && pV(VV, fV)
      }
      return XV.map((function(XV) {
        return XP(VV, XV, PV, tV.get(XV) || [])
      }))
    }

    function pP(VV, XV, PV, tV) {
      let pV = !0,
        fV = new oV;
      VV.forEach((function(VV) {
        PV.forEach((VV => fV.setEdge(VV.left, VV.right)));
        let IV = VV.graph().root,
          {
            result: SV,
            usedBias: gV
          } = VP(VV, IV, fV, tV, pV);
        XV && gV && (pV = !pV), SV.vs.forEach(((XV, PV) => VV.node(XV).order = PV)),
          function(VV, XV, PV) {
            let tV, pV = {};
            PV.forEach((PV => {
              let fV, IV, SV = VV.parent(PV);
              for (; SV;) {
                if (fV = VV.parent(SV), fV ? (IV = pV[fV], pV[fV] = SV) : (IV = tV, tV = SV), IV && IV !== SV) return void XV.setEdge(IV, SV);
                SV = fV
              }
            }))
          }(VV, fV, SV.vs)
      }))
    }

    function fP(VV, XV) {
      Object.values(XV).forEach((XV => XV.forEach(((XV, PV) => VV.node(XV).order = PV))))
    }

    function IP(VV, XV, PV) {
      if (XV > PV) {
        let VV = XV;
        XV = PV, PV = VV
      }
      let tV = VV[XV];
      tV || (VV[XV] = tV = {}), tV[PV] = !0
    }

    function SP(VV, XV, PV) {
      if (XV > PV) {
        let VV = XV;
        XV = PV, PV = VV
      }
      let tV = VV[XV];
      return void 0 !== tV && Object.hasOwn(tV, PV)
    }

    function gP(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        fV = {},
        IV = function(VV, XV, PV, tV) {
          let pV = new oV,
            fV = VV.graph(),
            IV = function(VV, XV, PV) {
              return (tV, pV, fV) => {
                let IV, SV = tV.node(pV),
                  gV = tV.node(fV),
                  jV = 0;
                if (jV += SV.width / 2, Object.hasOwn(SV, "labelpos")) switch (SV.labelpos.toLowerCase()) {
                  case "l":
                    IV = -SV.width / 2;
                    break;
                  case "r":
                    IV = SV.width / 2
                }
                if (IV && (jV += PV ? IV : -IV), IV = void 0, jV += (SV.dummy ? XV : VV) / 2, jV += (gV.dummy ? XV : VV) / 2, jV += gV.width / 2, Object.hasOwn(gV, "labelpos")) switch (gV.labelpos.toLowerCase()) {
                  case "l":
                    IV = gV.width / 2;
                    break;
                  case "r":
                    IV = -gV.width / 2
                }
                return IV && (jV += PV ? IV : -IV), jV
              }
            }(fV.nodesep, fV.edgesep, tV);
          return XV.forEach((XV => {
            let tV;
            XV.forEach((XV => {
              let fV = PV[XV];
              if (void 0 !== fV) {
                if (pV.setNode(fV), void 0 !== tV) {
                  let SV = PV[tV];
                  if (void 0 !== SV) {
                    let PV = pV.edge(SV, fV);
                    pV.setEdge(SV, fV, Math.max(IV(VV, XV, tV), PV || 0))
                  }
                }
                tV = XV
              }
            }))
          })), pV
        }(VV, XV, PV, pV),
        SV = pV ? "borderLeft" : "borderRight";

      function gV(VV, XV) {
        let PV = IV.nodes().slice(),
          tV = {},
          pV = PV.pop();
        for (; pV;) {
          if (tV[pV]) VV(pV);
          else {
            tV[pV] = !0, PV.push(pV);
            for (let VV of XV(pV)) PV.push(VV)
          }
          pV = PV.pop()
        }
      }
      return gV((function(VV) {
        let XV = IV.inEdges(VV);
        fV[VV] = XV ? XV.reduce(((VV, XV) => {
          var PV;
          let tV = null != (PV = fV[XV.v]) ? PV : 0,
            pV = IV.edge(XV);
          return Math.max(VV, tV + (void 0 !== pV ? pV : 0))
        }), 0) : 0
      }), (function(VV) {
        return IV.predecessors(VV) || []
      })), gV((function(XV) {
        let PV = IV.outEdges(XV),
          tV = Number.POSITIVE_INFINITY;
        PV && (tV = PV.reduce(((VV, XV) => {
          let PV = fV[XV.w],
            tV = IV.edge(XV);
          return Math.min(VV, (void 0 !== PV ? PV : 0) - (void 0 !== tV ? tV : 0))
        }), Number.POSITIVE_INFINITY));
        let pV = VV.node(XV);
        tV !== Number.POSITIVE_INFINITY && pV.borderType !== SV && (fV[XV] = Math.max(void 0 !== fV[XV] ? fV[XV] : 0, tV))
      }), (function(VV) {
        return IV.successors(VV) || []
      })), Object.keys(tV).forEach((VV => {
        var XV;
        let tV = PV[VV];
        void 0 !== tV && (fV[VV] = null != (XV = fV[tV]) ? XV : 0)
      })), fV
    }

    function jP(VV, XV) {
      let PV, tV = JV(VV),
        pV = Object.assign(function(VV, XV) {
          let PV = {};
          return XV.length && XV.reduce((function(XV, tV) {
            let pV = 0,
              fV = 0,
              IV = XV.length,
              SV = tV[tV.length - 1];
            return tV.forEach(((XV, gV) => {
              let jV = function(VV, XV) {
                  if (VV.node(XV).dummy) {
                    let PV = VV.predecessors(XV);
                    if (PV) return PV.find((XV => VV.node(XV).dummy))
                  }
                }(VV, XV),
                ZV = jV ? VV.node(jV).order : IV;
              (jV || XV === SV) && (tV.slice(fV, gV + 1).forEach((XV => {
                let tV = VV.predecessors(XV);
                tV && tV.forEach((tV => {
                  let fV = VV.node(tV),
                    IV = fV.order;
                  (IV < pV || ZV < IV) && (!fV.dummy || !VV.node(XV).dummy) && IP(PV, tV, XV)
                }))
              })), fV = gV + 1, pV = ZV)
            })), tV
          })), PV
        }(VV, tV), function(VV, XV) {
          let PV = {};

          function tV(XV, tV, pV, fV, IV) {
            VX(tV, pV).forEach((tV => {
              let pV = XV[tV];
              if (void 0 !== pV && VV.node(pV).dummy) {
                let XV = VV.predecessors(pV);
                XV && XV.forEach((XV => {
                  if (void 0 === XV) return;
                  let tV = VV.node(XV);
                  tV.dummy && (tV.order < fV || tV.order > IV) && IP(PV, XV, pV)
                }))
              }
            }))
          }
          return XV.length && XV.reduce((function(XV, PV) {
            let pV = -1,
              fV = -1,
              IV = 0;
            return PV.forEach(((SV, gV) => {
              if ("border" === VV.node(SV).dummy) {
                let XV = VV.predecessors(SV);
                if (XV && XV.length) {
                  let SV = XV[0];
                  if (void 0 === SV) return;
                  fV = VV.node(SV).order, tV(PV, IV, gV, pV, fV), IV = gV, pV = fV
                }
              }
              tV(PV, IV, PV.length, fV, XV.length)
            })), PV
          })), PV
        }(VV, tV)),
        fV = {};
      ["u", "d"].forEach((IV => {
        PV = "u" === IV ? tV : Object.values(tV).reverse(), ["l", "r"].forEach((tV => {
          "r" === tV && (PV = PV.map((VV => Object.values(VV).reverse())));
          let SV = function(VV, XV, PV, tV, pV) {
              let fV = {},
                IV = {},
                SV = {};
              return XV.forEach((VV => {
                VV.forEach(((VV, XV) => {
                  fV[VV] = VV, IV[VV] = VV, SV[VV] = XV
                }))
              })), XV.forEach((XV => {
                let gV = -1,
                  jV = -1,
                  ZV = !1,
                  cV = XV,
                  bV = XV.findIndex((XV => (null == pV ? void 0 : pV.includes(XV)) || ZP(XV, VV, pV)));
                bV > 0 && (cV = [XV[bV], ...XV.slice(0, bV), ...XV.slice(bV + 1)], ZV = !0), cV.forEach((XV => {
                  var cV;
                  let bV = tV(XV);
                  if (bV && bV.length) {
                    null != pV && pV.includes(XV) && (bV = bV.filter((XV => ZP(XV, VV, pV))));
                    let tV = bV.sort(((VV, XV) => {
                        let PV = SV[VV],
                          tV = SV[XV];
                        return (void 0 !== PV ? PV : 0) - (void 0 !== tV ? tV : 0)
                      })),
                      kV = (tV.length - 1) / 2;
                    for (let VV = Math.floor(kV), pV = Math.ceil(kV); VV <= pV; ++VV) {
                      let pV = tV[VV];
                      if (void 0 === pV) continue;
                      let bV = SV[pV];
                      if (void 0 !== bV && IV[XV] === XV && gV < bV && SV[pV] !== jV && !SP(PV, XV, pV)) {
                        let VV = fV[pV];
                        void 0 !== VV && (IV[pV] = XV, IV[XV] = fV[XV] = VV, gV = bV, ZV && (gV = -1, jV = null != (cV = SV[pV]) ? cV : -1, ZV = !1))
                      }
                    }
                  }
                }))
              })), {
                root: fV,
                align: IV
              }
            }(VV, PV, pV, (XV => ("u" === IV ? VV.predecessors(XV) : VV.successors(XV)) || []), XV),
            gV = gP(VV, PV, SV.root, SV.align, "r" === tV);
          "r" === tV && (gV = PX(gV, (VV => -VV))), fV[IV + tV] = gV
        }))
      }));
      let IV = function(VV, XV) {
        return Object.values(XV).reduce(((XV, PV) => {
          let tV = Number.NEGATIVE_INFINITY,
            pV = Number.POSITIVE_INFINITY;
          Object.entries(PV).forEach((XV => {
            let [PV, fV] = XV, IV = function(VV, XV) {
              return VV.node(XV).width
            }(VV, PV) / 2;
            tV = Math.max(fV + IV, tV), pV = Math.min(fV - IV, pV)
          }));
          let fV = tV - pV;
          return fV < XV[0] && (XV = [fV, PV]), XV
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(VV, fV);
      return function(VV, XV) {
          let PV = Object.values(XV),
            tV = MV(Math.min, PV),
            pV = MV(Math.max, PV);
          ["u", "d"].forEach((PV => {
            ["l", "r"].forEach((fV => {
              let IV = PV + fV,
                SV = VV[IV];
              if (!SV || SV === XV) return;
              let gV = Object.values(SV),
                jV = tV - MV(Math.min, gV);
              "l" !== fV && (jV = pV - MV(Math.max, gV)), jV && (VV[IV] = PX(SV, (VV => VV + jV)))
            }))
          }))
        }(fV, IV),
        function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            PV = VV.ul;
          return PV ? PX(PV, ((PV, tV) => {
            var pV, fV;
            if (XV) {
              let PV = XV.toLowerCase(),
                pV = VV[PV];
              if (pV && void 0 !== pV[tV]) return pV[tV]
            }
            let IV = Object.values(VV).map((VV => {
              let XV = VV[tV];
              return void 0 !== XV ? XV : 0
            })).sort(((VV, XV) => VV - XV));
            return ((null != (pV = IV[1]) ? pV : 0) + (null != (fV = IV[2]) ? fV : 0)) / 2
          })) : {}
        }(fV, VV.graph().align)
    }

    function ZP(VV, XV, PV) {
      var tV;
      if (!PV) return !1;
      let pV = null == (tV = XV.node(VV)) ? void 0 : tV.edgeObj;
      if (!pV || XV.node(VV).edgeLabel.reversed) return !1;
      let fV = PV.indexOf(null == pV ? void 0 : pV.v),
        IV = PV.indexOf(null == pV ? void 0 : pV.w);
      return -1 !== fV && -1 !== IV && fV === (IV + 1) % PV.length || fV === (IV - 1) % PV.length
    }

    function cP(VV, XV) {
      (function(VV) {
        let XV = JV(VV),
          PV = VV.graph(),
          tV = PV.ranksep,
          pV = PV.rankalign,
          fV = 0;
        XV.forEach((XV => {
          let PV = XV.reduce(((XV, PV) => {
            var tV;
            let pV = null != (tV = VV.node(PV).height) ? tV : 0;
            return XV > pV ? XV : pV
          }), 0);
          XV.forEach((XV => {
            let tV = VV.node(XV);
            tV.y = "top" === pV ? fV + tV.height / 2 : "bottom" === pV ? fV + PV - tV.height / 2 : fV + PV / 2
          })), fV += PV + tV
        }))
      })(VV = qV(VV)), Object.entries(jP(VV, XV)).forEach((XV => {
        let [PV, tV] = XV;
        return VV.node(PV).x = tV
      }))
    }
    var bP = new WeakMap;

    function kP(VV) {
      return TP(VV, xV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), VV
    }

    function LP(VV, XV, PV) {
      let tV = XV;
      for (; void 0 !== tV;) {
        let XV = VV.parent(tV);
        if (XV === PV) return tV;
        tV = XV
      }
    }

    function TP(VV, XV, PV) {
      var tV;
      let pV = VV.nodes().filter((XV => VV.children(XV).length)),
        fV = {};
      pV.forEach((tV => {
        let pV = VV.node(tV);
        if (pV && pV.rankdir) {
          let IV = new oV({
            multigraph: !0,
            compound: !0
          });
          IV.setGraph({
            rankdir: pV.rankdir
          });
          let SV = VV.children(tV);
          SV.forEach((XV => {
            let PV = {
              ...VV.node(XV)
            };
            IV.setNode(XV, PV);
            let pV = VV.parent(XV);
            pV && pV !== tV && SV.includes(pV) && IV.setParent(XV, pV)
          }));
          let gV = new Set;
          VV.edges().forEach((XV => {
            let PV = LP(VV, XV.v, tV),
              pV = LP(VV, XV.w, tV);
            if (PV && pV && PV !== pV) {
              let tV = `${PV}\0${pV}`;
              gV.has(tV) || (gV.add(tV), IV.setEdge(PV, pV, {
                ...VV.edge(XV)
              }))
            }
          })), TP(IV, XV, PV);
          let jV = FP(IV);
          wP(jV, XV, PV, null), nP(IV, jV);
          let ZV = 1 / 0,
            cV = 1 / 0,
            bV = -1 / 0,
            kV = -1 / 0;
          IV.nodes().forEach((VV => {
            if (VV === tV) return;
            let XV = IV.node(VV);
            XV && "number" == typeof XV.x && "number" == typeof XV.y && "number" == typeof XV.width && "number" == typeof XV.height && (ZV = Math.min(ZV, XV.x - XV.width / 2), bV = Math.max(bV, XV.x + XV.width / 2), cV = Math.min(cV, XV.y - XV.height / 2), kV = Math.max(kV, XV.y + XV.height / 2))
          })), (!isFinite(ZV) || !isFinite(cV) || !isFinite(bV) || !isFinite(kV)) && (ZV = cV = 0, bV = kV = 0);
          let LV = bV - ZV,
            TV = kV - cV;
          fV[tV] = {
            minX: ZV,
            LX: cV,
            maxX: bV,
            TX: kV,
            width: LV,
            height: TV,
            offsetX: ZV,
            offsetY: cV
          }, pV._dagreClusterSubgraph = IV
        }
      }));
      let IV = [],
        SV = new Map;
      pV.forEach((XV => {
        let PV = VV.node(XV);
        PV && PV.rankdir && fV[XV] && SV.set(XV, (VV.children(XV) || []).filter((VV => VV !== XV)))
      }));
      let gV = new Set([...SV.values()].flat()),
        jV = new Map;
      SV.forEach(((XV, PV) => {
        gV.has(PV) || jV.set(PV, (XV => {
          let PV = [],
            tV = (VV.children(XV) || []).filter((VV => VV !== XV));
          for (; tV.length > 0;) {
            let XV = tV.shift();
            PV.push(XV), (VV.children(XV) || []).filter((VV => VV !== XV)).forEach((VV => tV.push(VV)))
          }
          return PV
        })(PV))
      }));
      let ZV = new Set([...jV.values()].flat()),
        cV = VV => {
          for (let [XV, PV] of jV)
            if (PV.includes(VV)) return XV;
          return VV
        },
        bV = [];
      VV.edges().forEach((XV => {
        (ZV.has(XV.v) || ZV.has(XV.w)) && bV.push({
          edge: XV,
          label: VV.edge(XV)
        })
      }));
      let kV = new Map;
      ZV.forEach((XV => {
        let PV = VV.parent(XV);
        kV.set(XV, "string" == typeof PV ? PV : void 0)
      })), jV.forEach(((XV, PV) => {
        let tV = VV.node(PV),
          pV = [];
        XV.forEach((XV => {
          let PV = VV.node(XV);
          PV && (pV.push({
            id: XV,
            node: PV,
            parent: kV.get(XV)
          }), VV.removeNode(XV))
        }));
        let SV = bV.filter((VV => {
            let {
              edge: PV
            } = VV;
            return XV.includes(PV.v) || XV.includes(PV.w)
          })),
          gV = fV[PV];
        tV && (IV.push({
          clusterId: PV,
          subgraph: tV._dagreClusterSubgraph,
          bounds: gV,
          children: XV,
          removedNodes: pV,
          removedEdges: SV
        }), tV.width = gV.width, tV.height = gV.height)
      }));
      let LV = new Set;
      bV.forEach((XV => {
        let {
          edge: PV,
          label: tV
        } = XV, pV = cV(PV.v), fV = cV(PV.w);
        if (pV !== fV && VV.hasNode(pV) && VV.hasNode(fV)) {
          let XV = `${pV}\0${fV}`;
          LV.has(XV) || (LV.add(XV), VV.setEdge(pV, fV, {
            ...tV,
            width: 0,
            height: 0
          }))
        }
      }));
      let TV = FP(VV),
        wV = wP(TV, XV, PV, null != (tV = bP.get(VV)) ? tV : null);
      bP.set(VV, wV), nP(VV, TV), LV.forEach((XV => {
        let PV = XV.indexOf("\0"),
          tV = XV.slice(0, PV),
          pV = XV.slice(PV + 1);
        VV.hasEdge(tV, pV) && VV.removeEdge(tV, pV)
      })), IV.forEach((XV => {
        let {
          clusterId: PV,
          subgraph: tV,
          bounds: pV,
          removedNodes: fV,
          removedEdges: IV
        } = XV;
        var SV, gV;
        let jV = VV.node(PV),
          ZV = null != (SV = null == jV ? void 0 : jV.x) ? SV : 0,
          cV = null != (gV = null == jV ? void 0 : jV.y) ? gV : 0,
          bV = (pV.minX + pV.maxX) / 2,
          kV = (pV.LX + pV.TX) / 2;
        fV.forEach((XV => {
          let {
            id: PV,
            node: tV,
            parent: pV
          } = XV;
          VV.setNode(PV, tV), void 0 !== pV && VV.setParent(PV, pV)
        })), IV.forEach((XV => {
          let {
            edge: PV,
            label: tV
          } = XV;
          VV.setEdge(PV, tV)
        })), tV.nodes().forEach((XV => {
          if (XV === PV) return;
          let pV = tV.node(XV),
            fV = VV.node(XV);
          fV && pV && "number" == typeof pV.x && "number" == typeof pV.y && (fV.x = ZV + (pV.x - bV), fV.y = cV + (pV.y - kV))
        })), delete jV._dagreClusterSubgraph
      })), pV.forEach((XV => {
        var PV, tV;
        let pV = VV.node(XV),
          IV = fV[XV];
        if (pV && pV.rankdir && pV._dagreClusterSubgraph && IV) {
          let fV = pV._dagreClusterSubgraph,
            SV = null != (PV = pV.x) ? PV : 0,
            gV = null != (tV = pV.y) ? tV : 0,
            jV = (IV.minX + IV.maxX) / 2,
            ZV = (IV.LX + IV.TX) / 2;
          fV.nodes().forEach((PV => {
            if (PV === XV) return;
            let tV = fV.node(PV),
              pV = VV.node(PV);
            if (pV && tV && "number" == typeof tV.x && "number" == typeof tV.y) {
              let VV = tV.x - jV,
                XV = tV.y - ZV;
              pV.x = SV + VV, pV.y = gV + XV
            }
          })), delete pV._dagreClusterSubgraph
        }
      }))
    }

    function wP(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var pV, fV;
      let IV = !1 !== (null == PV ? void 0 : PV.useDynamic),
        SV = IV && null != (pV = null == tV ? void 0 : tV.graph) ? pV : null,
        gV = IV && null != (fV = null == tV ? void 0 : tV.rawNodes) ? fV : null;
      XV("    makeSpaceForEdgeLabels", (() => function(VV) {
        let XV = VV.graph();
        XV.ranksep /= 2, VV.edges().forEach((PV => {
          var tV;
          let pV = VV.edge(PV);
          pV.minlen *= 2, "c" !== (null != (tV = pV.labelpos) ? tV : "r").toLowerCase() && ("TB" === XV.rankdir || "BT" === XV.rankdir ? pV.width += pV.labeloffset : pV.height += pV.labeloffset)
        }))
      }(VV))), XV("    removeSelfEdges", (() => function(VV) {
        VV.edges().forEach((XV => {
          if (XV.v === XV.w) {
            let PV = VV.node(XV.v);
            PV.selfEdges || (PV.selfEdges = []), PV.selfEdges.push({
              e: XV,
              label: VV.edge(XV)
            }), VV.removeEdge(XV)
          }
        }))
      }(VV))), XV("    acyclic", (() => kX(VV, SV))), XV("    nestingGraph.run", (() => BX(VV))), XV("    rank", (() => zX(qV(VV)))), XV("    injectEdgeLabelProxies", (() => function(VV) {
        VV.edges().forEach((XV => {
          let PV = VV.edge(XV);
          if (PV.width && PV.height) {
            let PV = VV.node(XV.v),
              tV = {
                rank: (VV.node(XV.w).rank - PV.rank) / 2 + PV.rank,
                e: XV
              };
            hV(VV, "edge-proxy", tV, "_ep")
          }
        }))
      }(VV))), XV("    removeEmptyRanks", (() => function(VV) {
        let XV = VV.nodes().map((XV => VV.node(XV).rank)).filter((VV => void 0 !== VV)),
          PV = MV(Math.min, XV),
          tV = [];
        VV.nodes().forEach((XV => {
          let pV = VV.node(XV).rank - PV;
          tV[pV] || (tV[pV] = []), tV[pV].push(XV)
        }));
        let pV = 0,
          fV = VV.graph().nodeRankFactor;
        Array.from(tV).forEach(((XV, PV) => {
          void 0 === XV && PV % fV !== 0 ? --pV : void 0 !== XV && pV && XV.forEach((XV => VV.node(XV).rank += pV))
        }))
      }(VV))), XV("    nestingGraph.cleanup", (() => function(VV) {
        let XV = VV.graph();
        VV.removeNode(XV.nestingRoot), delete XV.nestingRoot, VV.edges().forEach((XV => {
          VV.edge(XV).nestingEdge && VV.removeEdge(XV)
        }))
      }(VV))), XV("    normalizeRanks", (() => function(VV) {
        let XV = VV.nodes().map((XV => {
            let PV = VV.node(XV).rank;
            return void 0 === PV ? Number.MAX_VALUE : PV
          })),
          PV = MV(Math.min, XV);
        VV.nodes().forEach((XV => {
          let tV = VV.node(XV);
          Object.hasOwn(tV, "rank") && (tV.rank -= PV)
        }))
      }(VV))), XV("    assignRankMinMax", (() => function(VV) {
        let XV = 0;
        VV.nodes().forEach((PV => {
          let tV = VV.node(PV);
          tV.borderTop && (tV.minRank = VV.node(tV.borderTop).rank, tV.maxRank = VV.node(tV.borderBottom).rank, XV = Math.max(XV, tV.maxRank))
        })), VV.graph().maxRank = XV
      }(VV))), XV("    removeEdgeLabelProxies", (() => function(VV) {
        VV.nodes().forEach((XV => {
          let PV = VV.node(XV);
          if ("edge-proxy" === PV.dummy) {
            let tV = PV;
            VV.edge(tV.e).labelRank = PV.rank, VV.removeNode(XV)
          }
        }))
      }(VV))), XV("    normalize.run", (() => LX(VV))), XV("    parentDummyChains", (() => DX(VV))), XV("    addBorderSegments", (() => oX(VV))), XV("    order", (() => PP(VV, PV, gV))), XV("    insertSelfEdges", (() => function(VV) {
        JV(VV).forEach((XV => {
          let PV = 0;
          XV.forEach(((XV, tV) => {
            let pV = VV.node(XV);
            "number" != typeof pV.rank && (pV.rank = 0), pV.order = tV + PV, (pV.selfEdges || []).forEach((XV => {
              hV(VV, "selfedge", {
                width: XV.label.width,
                height: XV.label.height,
                rank: pV.rank,
                order: tV + ++PV,
                e: XV.e,
                edgeLabel: XV.label
              }, "_se"), (!Array.isArray(XV.label.points) || 7 !== XV.label.points.length) && (XV.label.points = [{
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
            })), delete pV.selfEdges
          }))
        }))
      }(VV))), XV("    adjustCoordinateSystem", (() => function(VV) {
        var XV;
        let PV = null == (XV = VV.graph().rankdir) ? void 0 : XV.toLowerCase();
        ("lr" === PV || "rl" === PV) && GX(VV)
      }(VV))), XV("    position", (() => cP(VV, PV.corePath))), XV("    positionSelfEdges", (() => function(VV) {
        VV.nodes().forEach((XV => {
          let PV = VV.node(XV),
            tV = VV => "number" == typeof VV && isFinite(VV);
          if ("selfedge" === PV.dummy) {
            let pV = PV,
              fV = VV.node(pV.e.v),
              IV = tV(null == fV ? void 0 : fV.x) ? fV.x : 0,
              SV = tV(null == fV ? void 0 : fV.y) ? fV.y : 0,
              gV = tV(null == fV ? void 0 : fV.width) ? fV.width : 0,
              jV = tV(null == fV ? void 0 : fV.height) ? fV.height : 0,
              ZV = tV(PV.x) ? PV.x : IV,
              cV = tV(PV.y) ? PV.y : SV,
              bV = gV / 2,
              kV = jV / 2;
            pV.edgeLabel.points = [{
              x: ZV + bV,
              y: cV - kV
            }, {
              x: ZV + bV,
              y: cV - kV
            }, {
              x: ZV,
              y: cV
            }, {
              x: ZV - bV,
              y: cV + kV
            }, {
              x: ZV - bV,
              y: cV + kV
            }, {
              x: ZV,
              y: cV
            }, {
              x: ZV,
              y: cV
            }], pV.edgeLabel.x = ZV, pV.edgeLabel.y = cV, VV.setEdge(pV.e, pV.edgeLabel), VV.removeNode(XV)
          } else PV && Array.isArray(PV.selfEdges) && PV.selfEdges.forEach((VV => {
            if (!Array.isArray(VV.label.points) || 7 !== VV.label.points.length) {
              let XV = tV(PV.x) ? PV.x : 0,
                pV = tV(PV.y) ? PV.y : 0,
                fV = (tV(PV.width) ? PV.width : 0) / 2,
                IV = (tV(PV.height) ? PV.height : 0) / 2;
              VV.label.points = [{
                x: XV + fV,
                y: pV - IV
              }, {
                x: XV + fV,
                y: pV - IV
              }, {
                x: XV,
                y: pV
              }, {
                x: XV - fV,
                y: pV + IV
              }, {
                x: XV - fV,
                y: pV + IV
              }, {
                x: XV,
                y: pV
              }, {
                x: XV,
                y: pV
              }]
            }
          }))
        }))
      }(VV)));
      let jV = JSON.parse(JSON.stringify(VV._nodes));
      return XV("    removeBorderNodes", (() => function(VV) {
        VV.nodes().forEach((XV => {
          if (VV.children(XV).length) {
            let PV = VV.node(XV),
              tV = VV.node(PV.borderTop),
              pV = VV.node(PV.borderBottom),
              fV = VV.node(PV.borderLeft[PV.borderLeft.length - 1]),
              IV = VV.node(PV.borderRight[PV.borderRight.length - 1]);
            PV.width = Math.abs(IV.x - fV.x), PV.height = Math.abs(pV.y - tV.y), PV.x = fV.x + PV.width / 2, PV.y = tV.y + PV.height / 2
          }
        })), VV.nodes().forEach((XV => {
          "border" === VV.node(XV).dummy && VV.removeNode(XV)
        }))
      }(VV))), XV("    normalize.undo", (() => function(VV) {
        VV.graph().dummyChains.forEach((XV => {
          let PV, tV = VV.node(XV),
            pV = tV.edgeLabel;
          for (VV.setEdge(tV.edgeObj, pV); tV.dummy;) PV = VV.successors(XV)[0], VV.removeNode(XV), pV.points.push({
            x: tV.x,
            y: tV.y
          }), "edge-label" === tV.dummy && (pV.x = tV.x, pV.y = tV.y, pV.width = tV.width, pV.height = tV.height), XV = PV, tV = VV.node(XV)
        }))
      }(VV))), XV("    fixupEdgeLabelCoords", (() => function(VV) {
        VV.edges().forEach((XV => {
          let PV = VV.edge(XV);
          if (Object.hasOwn(PV, "x")) switch (("l" === PV.labelpos || "r" === PV.labelpos) && (PV.width -= PV.labeloffset), PV.labelpos) {
            case "l":
              PV.x -= PV.width / 2 + PV.labeloffset;
              break;
            case "r":
              PV.x += PV.width / 2 + PV.labeloffset
          }
        }))
      }(VV))), XV("    undoCoordinateSystem", (() => qX(VV))), XV("    translateGraph", (() => function(VV) {
        let XV = Number.POSITIVE_INFINITY,
          PV = 0,
          tV = Number.POSITIVE_INFINITY,
          pV = 0,
          fV = VV.graph(),
          IV = fV.marginx || 0,
          SV = fV.marginy || 0;

        function gV(VV) {
          let fV = VV.x,
            IV = VV.y,
            SV = VV.width,
            gV = VV.height;
          XV = Math.min(XV, fV - SV / 2), PV = Math.max(PV, fV + SV / 2), tV = Math.min(tV, IV - gV / 2), pV = Math.max(pV, IV + gV / 2)
        }
        VV.nodes().forEach((XV => gV(VV.node(XV)))), VV.edges().forEach((XV => {
          let PV = VV.edge(XV);
          Object.hasOwn(PV, "x") && gV(PV)
        })), XV -= IV, tV -= SV, VV.nodes().forEach((PV => {
          let pV = VV.node(PV);
          pV.x -= XV, pV.y -= tV
        })), VV.edges().forEach((PV => {
          let pV = VV.edge(PV);
          pV.points.forEach((VV => {
            VV.x -= XV, VV.y -= tV
          })), Object.hasOwn(pV, "x") && (pV.x -= XV), Object.hasOwn(pV, "y") && (pV.y -= tV)
        })), fV.width = PV - XV + IV, fV.height = pV - tV + SV
      }(VV))), XV("    assignNodeIntersects", (() => function(VV) {
        VV.edges().forEach((XV => {
          if (XV.v === XV.w) return;
          let PV, tV, pV = VV.edge(XV),
            fV = VV.node(XV.v),
            IV = VV.node(XV.w);
          pV.points ? (PV = pV.points[0], tV = pV.points[pV.points.length - 1]) : (pV.points = [], PV = IV, tV = fV), pV.points.unshift(GV(fV, PV)), pV.points.push(GV(IV, tV))
        }))
      }(VV))), XV("    reversePoints", (() => function(VV) {
        VV.edges().forEach((XV => {
          let PV = VV.edge(XV);
          PV.reversed && PV.points.reverse()
        }))
      }(VV))), XV("    acyclic.undo", (() => function(VV) {
        VV.edges().forEach((XV => {
          let PV = VV.edge(XV);
          if (PV.reversed) {
            VV.removeEdge(XV);
            let tV = PV.forwardName;
            delete PV.reversed, delete PV.forwardName, VV.setEdge(XV.w, XV.v, PV, tV)
          }
        }))
      }(VV))), {
        graph: VV,
        rawNodes: jV
      }
    }

    function nP(VV, XV) {
      VV.nodes().forEach((PV => {
        let tV = VV.node(PV),
          pV = XV.node(PV);
        tV && (tV.x = pV.x, tV.y = pV.y, tV.order = pV.order, tV.rank = pV.rank, XV.children(PV).length && (tV.width = pV.width, tV.height = pV.height))
      })), VV.edges().forEach((PV => {
        let tV = VV.edge(PV),
          pV = XV.edge(PV);
        tV.points = pV.points, Object.hasOwn(pV, "x") && (tV.x = pV.x, tV.y = pV.y)
      })), VV.graph().width = XV.graph().width, VV.graph().height = XV.graph().height
    }
    var eP = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      sP = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      YP = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      UP = ["width", "height", "rank"],
      CP = {
        width: 0,
        height: 0
      },
      lP = ["minlen", "weight", "width", "height", "labeloffset"],
      EP = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      OP = ["labelpos"];

    function FP(VV) {
      let XV = new oV({
          multigraph: !0,
          compound: !0
        }),
        PV = rP(VV.graph());
      return XV.setGraph(Object.assign({}, sP, KP(PV, eP), XX(PV, YP))), VV.nodes().forEach((PV => {
        let tV = KP(rP(VV.node(PV)), UP);
        Object.keys(CP).forEach((VV => {
          void 0 === tV[VV] && (tV[VV] = CP[VV])
        })), XV.setNode(PV, tV);
        let pV = VV.parent(PV);
        void 0 !== pV && XV.setParent(PV, pV)
      })), VV.edges().forEach((PV => {
        let tV = rP(VV.edge(PV));
        XV.setEdge(PV, Object.assign({}, EP, KP(tV, lP), XX(tV, OP)))
      })), XV
    }

    function KP(VV, XV) {
      return PX(XX(VV, XV), Number)
    }

    function rP(VV) {
      let XV = {};
      return VV && Object.entries(VV).forEach((VV => {
        let [PV, tV] = VV;
        "string" == typeof PV && (PV = PV.toLowerCase()), XV[PV] = tV
      })), XV
    }

    function WP(VV) {
      let XV = JV(VV),
        PV = new oV({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return VV.nodes().forEach((XV => {
        PV.setNode(XV, {
          label: XV
        }), PV.setParent(XV, "layer" + VV.node(XV).rank)
      })), VV.edges().forEach((VV => PV.setEdge(VV.v, VV.w, {}, VV.name))), XV.forEach(((VV, XV) => {
        let tV = "layer" + XV;
        PV.setNode(tV, {
          rank: "same"
        }), VV.reduce(((VV, XV) => (PV.setEdge(VV, XV, {
          style: "invis"
        }), XV)))
      })), PV
    }
    var dP = {
        time: yV,
        notime: xV
      },
      aP = {
        graphlib: fV,
        version: fX,
        layout: kP,
        debug: WP,
        util: {
          time: yV,
          notime: xV
        }
      }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);