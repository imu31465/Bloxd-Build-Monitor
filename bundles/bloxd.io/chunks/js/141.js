/*! For license information please see rsoc6a.141.13abe8d4.chunk.js.LICENSE.txt */
export const id = 141;
export const ids = [141];
export const modules = {
  7367: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Graph: () => qX,
      debug: () => VC,
      default: () => UC,
      graphlib: () => nX,
      layout: () => PC,
      util: () => MC,
      version: () => nR
    });
    var fX = Object.defineProperty,
      aX = (XX, RX, CX) => ((XX, RX, CX) => RX in XX ? fX(XX, RX, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: CX
      }) : XX[RX] = CX)(XX, "symbol" != typeof RX ? RX + "" : RX, CX),
      nX = {};
    ((XX, RX) => {
      for (var CX in RX) fX(XX, CX, {
        get: RX[CX],
        enumerable: !0
      })
    })(nX, {
      Graph: () => qX,
      alg: () => bX
    });
    var AX = Object.defineProperty,
      oX = (XX, RX) => {
        for (var CX in RX) AX(XX, CX, {
          get: RX[CX],
          enumerable: !0
        })
      },
      iX = class {
        constructor(XX) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, XX && (this._isDirected = !("directed" in XX) || XX.directed, this._isMultigraph = "multigraph" in XX && XX.multigraph, this._isCompound = "compound" in XX && XX.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(XX) {
          return this._label = XX, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(XX) {
          return this._defaultNodeLabelFn = "function" != typeof XX ? () => XX : XX, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((XX => 0 === Object.keys(this._in[XX]).length))
        }
        sinks() {
          return this.nodes().filter((XX => 0 === Object.keys(this._out[XX]).length))
        }
        setNodes(XX, RX) {
          return XX.forEach((XX => {
            void 0 !== RX ? this.setNode(XX, RX) : this.setNode(XX)
          })), this
        }
        setNode(XX, RX) {
          return XX in this._nodes ? (arguments.length > 1 && (this._nodes[XX] = RX), this) : (this._nodes[XX] = arguments.length > 1 ? RX : this._defaultNodeLabelFn(XX), this._isCompound && (this._parent[XX] = "\0", this._children[XX] = {}, this._children["\0"][XX] = !0), this._in[XX] = {}, this._preds[XX] = {}, this._out[XX] = {}, this._sucs[XX] = {}, ++this._nodeCount, this)
        }
        node(XX) {
          return this._nodes[XX]
        }
        hasNode(XX) {
          return XX in this._nodes
        }
        removeNode(XX) {
          if (XX in this._nodes) {
            let RX = XX => this.removeEdge(this._edgeObjs[XX]);
            delete this._nodes[XX], this._isCompound && (this._removeFromParentsChildList(XX), delete this._parent[XX], this.children(XX).forEach((XX => {
              this.setParent(XX)
            })), delete this._children[XX]), Object.keys(this._in[XX]).forEach(RX), delete this._in[XX], delete this._preds[XX], Object.keys(this._out[XX]).forEach(RX), delete this._out[XX], delete this._sucs[XX], --this._nodeCount
          }
          return this
        }
        setParent(XX, RX) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === RX) RX = "\0";
          else {
            for (let CX = RX += ""; void 0 !== CX; CX = this.parent(CX))
              if (CX === XX) throw new Error("Setting " + RX + " as parent of " + XX + " would create a cycle");
            this.setNode(RX)
          }
          return this.setNode(XX), this._removeFromParentsChildList(XX), this._parent[XX] = RX, this._children[RX][XX] = !0, this
        }
        parent(XX) {
          if (this._isCompound) {
            let RX = this._parent[XX];
            if ("\0" !== RX) return RX
          }
        }
        children() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let RX = this._children[XX];
            if (RX) return Object.keys(RX)
          } else {
            if ("\0" === XX) return this.nodes();
            if (this.hasNode(XX)) return []
          }
          return []
        }
        predecessors(XX) {
          let RX = this._preds[XX];
          if (RX) return Object.keys(RX)
        }
        successors(XX) {
          let RX = this._sucs[XX];
          if (RX) return Object.keys(RX)
        }
        neighbors(XX) {
          let RX = this.predecessors(XX);
          if (RX) {
            let CX = new Set(RX),
              fX = this.successors(XX);
            if (fX)
              for (let XX of fX) CX.add(XX);
            return Array.from(CX.values())
          }
        }
        isLeaf(XX) {
          var RX;
          let CX;
          return CX = this.isDirected() ? this.successors(XX) : this.neighbors(XX), 0 === (null != (RX = null == CX ? void 0 : CX.length) ? RX : 0)
        }
        filterNodes(XX) {
          let RX = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          RX.setGraph(this.graph()), Object.entries(this._nodes).forEach((CX => {
            let [fX, aX] = CX;
            XX(fX) && RX.setNode(fX, aX)
          })), Object.values(this._edgeObjs).forEach((XX => {
            RX.hasNode(XX.v) && RX.hasNode(XX.w) && RX.setEdge(XX, this.edge(XX))
          }));
          let CX = {},
            fX = XX => {
              let aX = this.parent(XX);
              return !aX || RX.hasNode(aX) ? (CX[XX] = aX, aX) : aX in CX ? CX[aX] : fX(aX)
            };
          return this._isCompound && RX.nodes().forEach((XX => RX.setParent(XX, fX(XX)))), RX
        }
        setDefaultEdgeLabel(XX) {
          return this._defaultEdgeLabelFn = "function" != typeof XX ? () => XX : XX, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(XX, RX) {
          return XX.reduce(((XX, CX) => (void 0 !== RX ? this.setEdge(XX, CX, RX) : this.setEdge(XX, CX), CX))), this
        }
        setEdge(XX, RX, CX, fX) {
          let aX, nX, AX, oX, iX = !1;
          "object" == typeof XX && null !== XX && "v" in XX ? (aX = XX.v, nX = XX.w, AX = XX.name, 2 === arguments.length && (oX = RX, iX = !0)) : (aX = XX, nX = RX, AX = fX, arguments.length > 2 && (oX = CX, iX = !0)), aX = "" + aX, nX = "" + nX, void 0 !== AX && (AX = "" + AX);
          let cX = dX(this._isDirected, aX, nX, AX);
          if (cX in this._edgeLabels) return iX && (this._edgeLabels[cX] = oX), this;
          if (void 0 !== AX && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(aX), this.setNode(nX), this._edgeLabels[cX] = iX ? oX : this._defaultEdgeLabelFn(aX, nX, AX);
          let hX = function(XX, RX, CX, fX) {
            let aX = "" + RX,
              nX = "" + CX;
            if (!XX && aX > nX) {
              let XX = aX;
              aX = nX, nX = XX
            }
            let AX = {
              v: aX,
              w: nX
            };
            return fX && (AX.name = fX), AX
          }(this._isDirected, aX, nX, AX);
          return aX = hX.v, nX = hX.w, Object.freeze(hX), this._edgeObjs[cX] = hX, LX(this._preds[nX], aX), LX(this._sucs[aX], nX), this._in[nX][cX] = hX, this._out[aX][cX] = hX, this._edgeCount++, this
        }
        edge(XX, RX, CX) {
          let fX = 1 === arguments.length ? hX(this._isDirected, XX) : dX(this._isDirected, XX, RX, CX);
          return this._edgeLabels[fX]
        }
        edgeAsObj(XX, RX, CX) {
          let fX = 1 === arguments.length ? this.edge(XX) : this.edge(XX, RX, CX);
          return "object" != typeof fX || null === fX ? {
            label: fX
          } : fX
        }
        hasEdge(XX, RX, CX) {
          return (1 === arguments.length ? hX(this._isDirected, XX) : dX(this._isDirected, XX, RX, CX)) in this._edgeLabels
        }
        removeEdge(XX, RX, CX) {
          let fX = 1 === arguments.length ? hX(this._isDirected, XX) : dX(this._isDirected, XX, RX, CX),
            aX = this._edgeObjs[fX];
          if (aX) {
            let XX = aX.v,
              RX = aX.w;
            delete this._edgeLabels[fX], delete this._edgeObjs[fX], cX(this._preds[RX], XX), cX(this._sucs[XX], RX), delete this._in[RX][fX], delete this._out[XX][fX], this._edgeCount--
          }
          return this
        }
        inEdges(XX, RX) {
          return this.isDirected() ? this.filterEdges(this._in[XX], XX, RX) : this.nodeEdges(XX, RX)
        }
        outEdges(XX, RX) {
          return this.isDirected() ? this.filterEdges(this._out[XX], XX, RX) : this.nodeEdges(XX, RX)
        }
        nodeEdges(XX, RX) {
          if (XX in this._nodes) return this.filterEdges({
            ...this._in[XX],
            ...this._out[XX]
          }, XX, RX)
        }
        _removeFromParentsChildList(XX) {
          delete this._children[this._parent[XX]][XX]
        }
        filterEdges(XX, RX, CX) {
          if (!XX) return;
          let fX = Object.values(XX);
          return CX ? fX.filter((XX => XX.v === RX && XX.w === CX || XX.v === CX && XX.w === RX)) : fX
        }
      };

    function LX(XX, RX) {
      XX[RX] ? XX[RX]++ : XX[RX] = 1
    }

    function cX(XX, RX) {
      void 0 !== XX[RX] && !--XX[RX] && delete XX[RX]
    }

    function dX(XX, RX, CX, fX) {
      let aX = "" + RX,
        nX = "" + CX;
      if (!XX && aX > nX) {
        let XX = aX;
        aX = nX, nX = XX
      }
      return aX + "\x01" + nX + "\x01" + (void 0 === fX ? "\0" : fX)
    }

    function hX(XX, RX) {
      return dX(XX, RX.v, RX.w, RX.name)
    }

    function PX(XX) {
      let RX = {
          options: {
            directed: XX.isDirected(),
            multigraph: XX.isMultigraph(),
            compound: XX.isCompound()
          },
          nodes: GX(XX),
          edges: NX(XX)
        },
        CX = XX.graph();
      return void 0 !== CX && (RX.value = structuredClone(CX)), RX
    }

    function GX(XX) {
      return XX.nodes().map((RX => {
        let CX = XX.node(RX),
          fX = XX.parent(RX),
          aX = {
            v: RX
          };
        return void 0 !== CX && (aX.value = CX), void 0 !== fX && (aX.parent = fX), aX
      }))
    }

    function NX(XX) {
      return XX.edges().map((RX => {
        let CX = XX.edge(RX),
          fX = {
            v: RX.v,
            w: RX.w
          };
        return void 0 !== RX.name && (fX.name = RX.name), void 0 !== CX && (fX.value = CX), fX
      }))
    }

    function eX(XX) {
      let RX = new iX(XX.options);
      return void 0 !== XX.value && RX.setGraph(XX.value), XX.nodes.forEach((XX => {
        RX.setNode(XX.v, XX.value), XX.parent && RX.setParent(XX.v, XX.parent)
      })), XX.edges.forEach((XX => {
        RX.setEdge({
          v: XX.v,
          w: XX.w,
          name: XX.name
        }, XX.value)
      })), RX
    }
    oX({}, {
      read: () => eX,
      write: () => PX
    });
    var bX = {};
    oX(bX, {
      CycleException: () => VX,
      bellmanFord: () => TX,
      components: () => uX,
      dijkstra: () => zX,
      dijkstraAll: () => WX,
      findCycles: () => JX,
      floydWarshall: () => BX,
      isAcyclic: () => UX,
      postorder: () => kX,
      preorder: () => mX,
      prim: () => vX,
      shortestPaths: () => KX,
      tarjan: () => ZX,
      topsort: () => MX
    });
    var QX = () => 1;

    function TX(XX, RX, CX, fX) {
      return function(XX, RX, CX, fX) {
        let aX, nX = {},
          AX = 0,
          oX = XX.nodes(),
          iX = function(XX) {
            let RX = nX[XX.v],
              fX = nX[XX.w];
            if (!RX || !fX) return;
            let AX = CX(XX);
            RX.distance + AX < fX.distance && (nX[XX.w] = {
              distance: RX.distance + AX,
              predecessor: XX.v
            }, aX = !0)
          },
          LX = function() {
            oX.forEach((function(XX) {
              fX(XX).forEach((function(RX) {
                let CX = RX.v === XX ? RX.v : RX.w,
                  fX = CX === RX.v ? RX.w : RX.v;
                iX({
                  v: CX,
                  w: fX
                })
              }))
            }))
          };
        oX.forEach((function(XX) {
          let CX = XX === RX ? 0 : Number.POSITIVE_INFINITY;
          nX[XX] = {
            distance: CX,
            predecessor: ""
          }
        }));
        let cX = oX.length;
        for (let dX = 1; dX < cX && (aX = !1, AX++, LX(), aX); dX++);
        if (AX === cX - 1 && (aX = !1, LX(), aX)) throw new Error("The graph contains a negative weight cycle");
        return nX
      }(XX, String(RX), CX || QX, fX || function(RX) {
        var CX;
        return null != (CX = XX.outEdges(RX)) ? CX : []
      })
    }

    function uX(XX) {
      let RX, CX = {},
        fX = [];

      function aX(fX) {
        var nX, AX;
        fX in CX || (CX[fX] = !0, RX.push(fX), null == (nX = XX.successors(fX)) || nX.forEach(aX), null == (AX = XX.predecessors(fX)) || AX.forEach(aX))
      }
      return XX.nodes().forEach((function(XX) {
        RX = [], aX(XX), RX.length && fX.push(RX)
      })), fX
    }
    var jX = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((XX => XX.key))
        }
        has(XX) {
          return XX in this._keyIndices
        }
        priority(XX) {
          let RX = this._keyIndices[XX];
          if (void 0 !== RX) return this._arr[RX].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(XX, RX) {
          let CX = this._keyIndices,
            fX = String(XX);
          if (!(fX in CX)) {
            let XX = this._arr,
              aX = XX.length;
            return CX[fX] = aX, XX.push({
              key: fX,
              priority: RX
            }), this._decrease(aX), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let XX = this._arr.pop();
          return delete this._keyIndices[XX.key], this._heapify(0), XX.key
        }
        decrease(XX, RX) {
          let CX = this._keyIndices[XX];
          if (void 0 === CX) throw new Error(`Key not found: ${XX}`);
          let fX = this._arr[CX].priority;
          if (RX > fX) throw new Error(`New priority is greater than current priority. Key: ${XX} Old: ${fX} New: ${RX}`);
          this._arr[CX].priority = RX, this._decrease(CX)
        }
        _heapify(XX) {
          let RX = this._arr,
            CX = 2 * XX,
            fX = CX + 1,
            aX = XX;
          CX < RX.length && (aX = RX[CX].priority < RX[aX].priority ? CX : aX, fX < RX.length && (aX = RX[fX].priority < RX[aX].priority ? fX : aX), aX !== XX && (this._swap(XX, aX), this._heapify(aX)))
        }
        _decrease(XX) {
          let RX, CX = this._arr,
            fX = CX[XX].priority;
          for (; 0 !== XX && (RX = XX >> 1, !(CX[RX].priority < fX));) this._swap(XX, RX), XX = RX
        }
        _swap(XX, RX) {
          let CX = this._arr,
            fX = this._keyIndices,
            aX = CX[XX],
            nX = CX[RX];
          CX[XX] = nX, CX[RX] = aX, fX[nX.key] = XX, fX[aX.key] = RX
        }
      },
      SX = () => 1;

    function zX(XX, RX, CX, fX) {
      return function(XX, RX, CX, fX) {
        let aX, nX, AX = {},
          oX = new jX,
          iX = function(XX) {
            let RX = XX.v !== aX ? XX.v : XX.w,
              fX = AX[RX];
            if (!fX) return;
            let iX = CX(XX),
              LX = nX.distance + iX;
            if (iX < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + XX + " Weight: " + iX);
            LX < fX.distance && (fX.distance = LX, fX.predecessor = aX, oX.decrease(RX, LX))
          };
        for (XX.nodes().forEach((function(XX) {
            let CX = XX === RX ? 0 : Number.POSITIVE_INFINITY;
            AX[XX] = {
              distance: CX,
              predecessor: ""
            }, oX.add(XX, CX)
          })); oX.size() > 0;) {
          aX = oX.removeMin();
          let XX = AX[aX];
          if (!XX || XX.distance === Number.POSITIVE_INFINITY) break;
          nX = XX, fX(aX).forEach(iX)
        }
        return AX
      }(XX, String(RX), CX || SX, fX || function(RX) {
        var CX;
        return null != (CX = XX.outEdges(RX)) ? CX : []
      })
    }

    function WX(XX, RX, CX) {
      return XX.nodes().reduce((function(fX, aX) {
        return fX[aX] = zX(XX, aX, RX, CX), fX
      }), {})
    }

    function ZX(XX) {
      let RX = 0,
        CX = [],
        fX = {},
        aX = [];

      function nX(AX) {
        var oX;
        let iX = fX[AX] = {
          onStack: !0,
          lowlink: RX,
          index: RX++
        };
        if (CX.push(AX), null == (oX = XX.successors(AX)) || oX.forEach((function(XX) {
            if (XX in fX) {
              let RX = fX[XX];
              null != RX && RX.onStack && (iX.lowlink = Math.min(iX.lowlink, RX.index))
            } else {
              nX(XX);
              let RX = fX[XX];
              RX && (iX.lowlink = Math.min(iX.lowlink, RX.lowlink))
            }
          })), iX.lowlink === iX.index) {
          let XX, RX = [];
          do {
            XX = CX.pop();
            let aX = fX[XX];
            aX && (aX.onStack = !1), RX.push(XX)
          } while (AX !== XX);
          aX.push(RX)
        }
      }
      return XX.nodes().forEach((function(XX) {
        XX in fX || nX(XX)
      })), aX
    }

    function JX(XX) {
      return ZX(XX).filter((function(RX) {
        var CX;
        let fX = RX[0];
        return !!fX && (RX.length > 1 || 1 === RX.length && (null != (CX = XX.outEdges(fX, fX)) ? CX : []).length > 0)
      }))
    }
    var pX = () => 1;

    function BX(XX, RX, CX) {
      return function(XX, RX, CX) {
        let fX = {},
          aX = XX.nodes();
        return aX.forEach((function(XX) {
          let nX = {};
          fX[XX] = nX, nX[XX] = {
            distance: 0,
            predecessor: ""
          }, aX.forEach((function(RX) {
            XX !== RX && (nX[RX] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), CX(XX).forEach((function(CX) {
            let fX = CX.v === XX ? CX.w : CX.v,
              aX = RX(CX);
            nX[fX] = {
              distance: aX,
              predecessor: XX
            }
          }))
        })), aX.forEach((function(XX) {
          let RX = fX[XX];
          RX && aX.forEach((function(CX) {
            let nX = fX[CX];
            nX && aX.forEach((function(CX) {
              let fX = nX[XX],
                aX = RX[CX],
                AX = nX[CX];
              if (fX && aX && AX) {
                let XX = fX.distance + aX.distance;
                XX < AX.distance && (AX.distance = XX, AX.predecessor = aX.predecessor)
              }
            }))
          }))
        })), fX
      }(XX, RX || pX, CX || function(RX) {
        var CX;
        return null != (CX = XX.outEdges(RX)) ? CX : []
      })
    }
    var VX = class extends Error {
      constructor(XX) {
        super(XX), this.name = "CycleException"
      }
    };

    function MX(XX) {
      let RX = {},
        CX = {},
        fX = [];
      if (XX.sinks().forEach((function aX(nX) {
          var AX;
          if (nX in CX) throw new VX;
          nX in RX || (CX[nX] = !0, RX[nX] = !0, null == (AX = XX.predecessors(nX)) || AX.forEach(aX), delete CX[nX], fX.push(nX))
        })), Object.keys(RX).length !== XX.nodeCount()) throw new VX;
      return fX
    }

    function UX(XX) {
      try {
        MX(XX)
      } catch (RX) {
        if (RX instanceof VX) return !1;
        throw RX
      }
      return !0
    }

    function FX(XX, RX, CX, fX, aX) {
      Array.isArray(RX) || (RX = [RX]);
      let nX = RX => {
          var CX;
          return null != (CX = XX.isDirected() ? XX.successors(RX) : XX.neighbors(RX)) ? CX : []
        },
        AX = {};
      return RX.forEach((function(RX) {
        if (!XX.hasNode(RX)) throw new Error("Graph does not have node: " + RX);
        aX = xX(XX, RX, "post" === CX, AX, nX, fX, aX)
      })), aX
    }

    function xX(XX, RX, CX, fX, aX, nX, AX) {
      return RX in fX || (fX[RX] = !0, CX || (AX = nX(AX, RX)), aX(RX).forEach((function(RX) {
        AX = xX(XX, RX, CX, fX, aX, nX, AX)
      })), CX && (AX = nX(AX, RX))), AX
    }

    function yX(XX, RX, CX) {
      return FX(XX, RX, CX, (function(XX, RX) {
        return XX.push(RX), XX
      }), [])
    }

    function kX(XX, RX) {
      return yX(XX, RX, "post")
    }

    function mX(XX, RX) {
      return yX(XX, RX, "pre")
    }

    function vX(XX, RX) {
      var CX;
      let fX, aX = new iX,
        nX = {},
        AX = new jX;

      function oX(XX) {
        let CX = XX.v === fX ? XX.w : XX.v,
          aX = AX.priority(CX);
        if (void 0 !== aX) {
          let oX = RX(XX);
          oX < aX && (nX[CX] = fX, AX.decrease(CX, oX))
        }
      }
      if (0 === XX.nodeCount()) return aX;
      XX.nodes().forEach((function(XX) {
        AX.add(XX, Number.POSITIVE_INFINITY), aX.setNode(XX)
      }));
      let LX = XX.nodes()[0];
      void 0 !== LX && AX.decrease(LX, 0);
      let cX = !1;
      for (; AX.size() > 0;) {
        if (fX = AX.removeMin(), fX in nX) aX.setEdge(fX, nX[fX]);
        else {
          if (cX) throw new Error("Input graph is not connected: " + XX);
          cX = !0
        }
        null == (CX = XX.nodeEdges(fX)) || CX.forEach(oX)
      }
      return aX
    }

    function KX(XX, RX, CX, fX) {
      return function(XX, RX, CX, fX) {
        if (void 0 === CX) return zX(XX, RX, CX, fX);
        let aX = !1,
          nX = XX.nodes();
        for (let AX = 0; AX < nX.length; AX++) {
          let oX = nX[AX];
          if (void 0 === oX) continue;
          let iX = fX(oX);
          for (let XX = 0; XX < iX.length; XX++) {
            let RX = iX[XX];
            if (!RX) continue;
            let fX = RX.v === oX ? RX.v : RX.w;
            CX({
              v: fX,
              w: fX === RX.v ? RX.w : RX.v
            }) < 0 && (aX = !0)
          }
          if (aX) return TX(XX, RX, CX, fX)
        }
        return zX(XX, RX, CX, fX)
      }(XX, RX, CX, null != fX ? fX : RX => {
        var CX;
        return null != (CX = XX.outEdges(RX)) ? CX : []
      })
    }
    var qX = iX;

    function lX(XX, RX, CX, fX) {
      let aX = fX;
      for (; XX.hasNode(aX);) aX = rX(fX);
      return CX.dummy = RX, XX.setNode(aX, CX), aX
    }

    function YX(XX) {
      let RX = new qX({
        multigraph: XX.isMultigraph()
      }).setGraph(XX.graph());
      return XX.nodes().forEach((CX => {
        XX.children(CX).length || RX.setNode(CX, XX.node(CX))
      })), XX.edges().forEach((CX => {
        RX.setEdge(CX, XX.edge(CX))
      })), RX
    }

    function DX(XX, RX) {
      let CX, fX, aX = XX.x,
        nX = XX.y,
        AX = RX.x - aX,
        oX = RX.y - nX,
        iX = XX.width / 2,
        LX = XX.height / 2;
      if (!AX && !oX) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(oX) * iX > Math.abs(AX) * LX ? (oX < 0 && (LX = -LX), CX = LX * AX / oX, fX = LX) : (AX < 0 && (iX = -iX), CX = iX, fX = iX * oX / AX), {
        x: aX + CX,
        y: nX + fX
      }
    }

    function IX(XX) {
      let RX = XR(OX(XX) + 1).map((() => []));
      return XX.nodes().forEach((CX => {
        let fX = XX.node(CX),
          aX = fX.rank;
        void 0 !== aX && (RX[aX] || (RX[aX] = []), RX[aX][fX.order] = CX)
      })), RX
    }

    function wX(XX, RX, CX, fX) {
      let aX = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (aX.rank = CX, aX.order = fX), lX(XX, "border", aX, RX)
    }
    var HX = 65535;

    function sX(XX, RX) {
      if (RX.length > HX) {
        let CX = function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HX,
            CX = [];
          for (let fX = 0; fX < XX.length; fX += RX) {
            let aX = XX.slice(fX, fX + RX);
            CX.push(aX)
          }
          return CX
        }(RX);
        return XX(...CX.map((RX => XX(...RX))))
      }
      return XX(...RX)
    }

    function OX(XX) {
      let RX = XX.nodes().map((RX => {
        let CX = XX.node(RX).rank;
        return void 0 === CX ? Number.MIN_VALUE : CX
      }));
      return sX(Math.max, RX)
    }

    function gX(XX, RX) {
      let CX = Date.now();
      try {
        return RX()
      } finally {
        console.log(XX + " time: " + (Date.now() - CX) + "ms")
      }
    }

    function EX(XX, RX) {
      return RX()
    }
    var tX = 0;

    function rX(XX) {
      return XX + "" + ++tX
    }

    function XR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == RX && (RX = XX, XX = 0);
      let fX = XX => XX < RX;
      CX < 0 && (fX = XX => RX < XX);
      let aX = [];
      for (let nX = XX; fX(nX); nX += CX) aX.push(nX);
      return aX
    }

    function RR(XX, RX) {
      let CX = {};
      for (let fX of RX) void 0 !== XX[fX] && (CX[fX] = XX[fX]);
      return CX
    }

    function CR(XX, RX) {
      let CX;
      return CX = "string" == typeof RX ? XX => XX[RX] : RX, Object.entries(XX).reduce(((XX, RX) => {
        let [fX, aX] = RX;
        return XX[fX] = CX(aX, fX), XX
      }), {})
    }
    var fR = "\0";

    function aR(XX, RX, CX) {
      var fX, aX, nX, AX, oX, iX;
      if (!(XX && RX && CX && "edge" === RX.dummy && "edge" === CX.dummy && RX.edgeObj && CX.edgeObj && XX[RX.edgeObj.v] && XX[CX.edgeObj.v] && XX[RX.edgeObj.w] && XX[CX.edgeObj.w])) return 0;
      let LX = !0;
      RX.edgeObj.w === CX.edgeObj.w && (LX = !1);
      let cX = LX ? null != (aX = null == (fX = XX[RX.edgeObj.v]) ? void 0 : fX.rank) ? aX : NaN : null != (AX = null == (nX = XX[RX.edgeObj.w]) ? void 0 : nX.rank) ? AX : NaN,
        dX = Object.entries(XX).find((XX => {
          var CX, fX;
          return (null == (CX = XX[1].edgeObj) ? void 0 : CX.v) === RX.edgeObj.v && (null == (fX = XX[1].edgeObj) ? void 0 : fX.w) === RX.edgeObj.w && XX[1].rank === cX
        })),
        hX = Object.entries(XX).find((XX => {
          var RX, fX;
          return (null == (RX = XX[1].edgeObj) ? void 0 : RX.v) === CX.edgeObj.v && (null == (fX = XX[1].edgeObj) ? void 0 : fX.w) === CX.edgeObj.w && XX[1].rank === cX
        }));
      if (!dX || !hX) return 0;
      let PX = null != (oX = dX[1].order) ? oX : NaN,
        GX = null != (iX = hX[1].order) ? iX : NaN;
      return isNaN(PX - GX) ? 0 : PX - GX
    }
    var nR = "3.1.1";

    function AR(XX) {
      XX._prev._next = XX._next, XX._next._prev = XX._prev, delete XX._next, delete XX._prev
    }

    function oR(XX, RX) {
      if ("_next" !== XX && "_prev" !== XX) return RX
    }
    var iR = class {
        constructor() {
          aX(this, "_sentinel");
          let XX = {};
          XX._next = XX._prev = XX, this._sentinel = XX
        }
        dequeue() {
          let XX = this._sentinel,
            RX = XX._prev;
          if (RX !== XX) return AR(RX), RX
        }
        enqueue(XX) {
          let RX = this._sentinel;
          XX._prev && XX._next && AR(XX), XX._next = RX._next, RX._next._prev = XX, RX._next = XX, XX._prev = RX
        }
        toString() {
          let XX = [],
            RX = this._sentinel,
            CX = RX._prev;
          for (; CX !== RX;) XX.push(JSON.stringify(CX, oR)), CX = CX._prev;
          return "[" + XX.join(", ") + "]"
        }
      },
      LR = () => 1;

    function cR(XX, RX) {
      if (XX.nodeCount() <= 1) return [];
      let CX = function(XX, RX) {
        let CX = new qX,
          fX = 0,
          aX = 0;
        XX.nodes().forEach((XX => {
          CX.setNode(XX, {
            v: XX,
            in: 0,
            out: 0
          })
        })), XX.edges().forEach((XX => {
          let nX = CX.edge(XX.v, XX.w) || 0,
            AX = RX(XX),
            oX = nX + AX;
          CX.setEdge(XX.v, XX.w, oX);
          let iX = CX.node(XX.v),
            LX = CX.node(XX.w);
          aX = Math.max(aX, iX.out += AX), fX = Math.max(fX, LX.in += AX)
        }));
        let nX = function(XX) {
            let RX = [];
            for (let CX = 0; CX < XX; CX++) RX.push(CX);
            return RX
          }(aX + fX + 3).map((() => new iR)),
          AX = fX + 1;
        return CX.nodes().forEach((XX => {
          hR(nX, AX, CX.node(XX))
        })), {
          graph: CX,
          buckets: nX,
          zeroIdx: AX
        }
      }(XX, RX || LR);
      return function(XX, RX, CX) {
        var fX;
        let aX, nX = [],
          AX = RX[RX.length - 1],
          oX = RX[0];
        for (; XX.nodeCount();) {
          for (; aX = oX.dequeue();) dR(XX, RX, CX, aX);
          for (; aX = AX.dequeue();) dR(XX, RX, CX, aX);
          if (XX.nodeCount())
            for (let AX = RX.length - 2; AX > 0; --AX)
              if (aX = null == (fX = RX[AX]) ? void 0 : fX.dequeue(), aX) {
                nX = nX.concat(dR(XX, RX, CX, aX, !0) || []);
                break
              }
        }
        return nX
      }(CX.graph, CX.buckets, CX.zeroIdx).flatMap((RX => XX.outEdges(RX.v, RX.w) || []))
    }

    function dR(XX, RX, CX, fX, aX) {
      let nX = [],
        AX = aX ? nX : void 0;
      return (XX.inEdges(fX.v) || []).forEach((fX => {
        let AX = XX.edge(fX),
          oX = XX.node(fX.v);
        aX && nX.push({
          v: fX.v,
          w: fX.w
        }), oX.out -= AX, hR(RX, CX, oX)
      })), (XX.outEdges(fX.v) || []).forEach((fX => {
        let aX = XX.edge(fX),
          nX = fX.w,
          AX = XX.node(nX);
        AX.in -= aX, hR(RX, CX, AX)
      })), XX.removeNode(fX.v), AX
    }

    function hR(XX, RX, CX) {
      var fX, aX, nX;
      CX.out ? CX.in ? null == (nX = XX[CX.out - CX.in + RX]) || nX.enqueue(CX) : null == (aX = XX[XX.length - 1]) || aX.enqueue(CX) : null == (fX = XX[0]) || fX.enqueue(CX)
    }

    function PR(XX, RX) {
      var CX;
      ("greedy" === XX.graph().acyclicer ? cR(XX, (CX = XX, XX => CX.edge(XX).weight)) : function(XX, RX) {
        let CX = [],
          fX = {},
          aX = {};

        function nX(RX) {
          Object.hasOwn(aX, RX) || (aX[RX] = !0, fX[RX] = !0, XX.outEdges(RX).forEach((XX => {
            Object.hasOwn(fX, XX.w) ? CX.push(XX) : nX(XX.w)
          })), delete fX[RX])
        }

        function AX(nX) {
          var oX;
          Object.hasOwn(aX, nX) || (aX[nX] = !0, fX[nX] = !0, null == (oX = XX.outEdges(nX)) || oX.forEach((aX => {
            var oX, iX;
            Object.hasOwn(fX, aX.w) || (null == (oX = RX.node(nX)) ? void 0 : oX.rank) > (null == (iX = RX.node(aX.w)) ? void 0 : iX.rank) && function(XX, RX, CX) {
              let fX = new Set;

              function aX(RX) {
                var nX;
                if (XX.sources().includes(RX)) return !0;
                fX.add(RX);
                for (let AX of null != (nX = XX.inEdges(RX)) ? nX : [])
                  if ((AX.v !== CX.v || AX.w !== CX.w) && !fX.has(AX.v) && aX(AX.v)) return !0;
                return !1
              }
              return aX(RX)
            }(XX, aX.w, aX) ? CX.push(aX) : AX(aX.w)
          })), delete fX[nX])
        }
        let oX = nX;
        return RX && "function" == typeof RX.node && (oX = AX), XX.sources().forEach(oX), XX.nodes().forEach(oX), CX
      }(XX, null != RX ? RX : null)).forEach((RX => {
        let CX = XX.edge(RX);
        XX.removeEdge(RX), CX.forwardName = RX.name, CX.reversed = !0, XX.setEdge(RX.w, RX.v, CX, rX("rev"))
      }))
    }

    function GR(XX) {
      XX.graph().dummyChains = [], XX.edges().forEach((RX => function(XX, RX) {
        let CX, fX, aX, nX = RX.v,
          AX = XX.node(nX).rank,
          oX = RX.w,
          iX = XX.node(oX).rank,
          LX = RX.name,
          cX = XX.edge(RX),
          dX = cX.labelRank;
        if (iX === AX + 1) return;
        for (XX.removeEdge(RX), aX = 0, ++AX; AX < iX; ++aX, ++AX) cX.points = [], fX = {
          width: 0,
          height: 0,
          edgeLabel: cX,
          edgeObj: RX,
          rank: AX
        }, CX = lX(XX, "edge", fX, "_d"), AX === dX && (fX.width = cX.width, fX.height = cX.height, fX.dummy = "edge-label", fX.labelpos = cX.labelpos), XX.setEdge(nX, CX, {
          weight: cX.weight
        }, LX), 0 === aX && XX.graph().dummyChains.push(CX), nX = CX;
        XX.setEdge(nX, oX, {
          weight: cX.weight
        }, LX)
      }(XX, RX)))
    }

    function NR(XX) {
      let RX = {};
      XX.sources().forEach((function CX(fX) {
        let aX = XX.node(fX);
        if (Object.hasOwn(RX, fX)) return aX.rank;
        RX[fX] = !0;
        let nX = XX.outEdges(fX),
          AX = nX ? nX.map((RX => null == RX ? Number.POSITIVE_INFINITY : CX(RX.w) - XX.edge(RX).minlen)) : [],
          oX = sX(Math.min, AX);
        return oX === Number.POSITIVE_INFINITY && (oX = 0), aX.rank = oX
      }))
    }

    function eR(XX, RX) {
      return XX.node(RX.w).rank - XX.node(RX.v).rank - XX.edge(RX).minlen
    }
    var bR = function(XX) {
      let RX = new qX({
          directed: !1
        }),
        CX = XX.nodes();
      if (0 === CX.length) throw new Error("Graph must have at least one node");
      let fX, aX, nX = CX[0],
        AX = XX.nodeCount();
      for (RX.setNode(nX, {}); QR(RX, XX) < AX && (fX = TR(RX, XX), fX);) aX = RX.hasNode(fX.v) ? eR(XX, fX) : -eR(XX, fX), uR(RX, XX, aX);
      return RX
    };

    function QR(XX, RX) {
      return XX.nodes().forEach((function CX(fX) {
        let aX = RX.nodeEdges(fX);
        aX && aX.forEach((aX => {
          let nX = aX.v,
            AX = fX === nX ? aX.w : nX;
          !XX.hasNode(AX) && !eR(RX, aX) && (XX.setNode(AX, {}), XX.setEdge(fX, AX, {}), CX(AX))
        }))
      })), XX.nodeCount()
    }

    function TR(XX, RX) {
      return RX.edges().reduce(((CX, fX) => {
        let aX = Number.POSITIVE_INFINITY;
        return XX.hasNode(fX.v) !== XX.hasNode(fX.w) && (aX = eR(RX, fX)), aX < CX[0] ? [aX, fX] : CX
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function uR(XX, RX, CX) {
      XX.nodes().forEach((XX => RX.node(XX).rank += CX))
    }
    var {
      preorder: jR,
      postorder: SR
    } = bX, zR = WR;

    function WR(XX) {
      XX = function(XX) {
        let RX = (new qX).setGraph(XX.graph());
        return XX.nodes().forEach((CX => RX.setNode(CX, XX.node(CX)))), XX.edges().forEach((CX => {
          let fX = RX.edge(CX.v, CX.w) || {
              weight: 0,
              minlen: 1
            },
            aX = XX.edge(CX);
          RX.setEdge(CX.v, CX.w, {
            weight: fX.weight + aX.weight,
            minlen: Math.max(fX.minlen, aX.minlen)
          })
        })), RX
      }(XX), NR(XX);
      let RX, CX, fX = bR(XX);
      for (pR(fX), ZR(fX, XX); RX = VR(fX);) CX = MR(fX, XX, RX), UR(fX, XX, RX, CX)
    }

    function ZR(XX, RX) {
      let CX = SR(XX, XX.nodes());
      CX = CX.slice(0, CX.length - 1), CX.forEach((CX => function(XX, RX, CX) {
        let fX = XX.node(CX).parent,
          aX = XX.edge(CX, fX);
        aX.cutvalue = JR(XX, RX, CX)
      }(XX, RX, CX)))
    }

    function JR(XX, RX, CX) {
      let fX = XX.node(CX).parent,
        aX = !0,
        nX = RX.edge(CX, fX),
        AX = 0;
      nX || (aX = !1, nX = RX.edge(fX, CX)), AX = nX.weight;
      let oX = RX.nodeEdges(CX);
      return oX && oX.forEach((nX => {
        let oX = nX.v === CX,
          iX = oX ? nX.w : nX.v;
        if (iX !== fX) {
          let fX = oX === aX,
            LX = RX.edge(nX).weight;
          if (AX += fX ? LX : -LX, function(XX, RX, CX) {
              return XX.hasEdge(RX, CX)
            }(XX, CX, iX)) {
            let RX = XX.edge(CX, iX).cutvalue;
            AX += fX ? -RX : RX
          }
        }
      })), AX
    }

    function pR(XX, RX) {
      arguments.length < 2 && (RX = XX.nodes()[0]), BR(XX, {}, 1, RX)
    }

    function BR(XX, RX, CX, fX, aX) {
      let nX = CX,
        AX = XX.node(fX);
      RX[fX] = !0;
      let oX = XX.neighbors(fX);
      return oX && oX.forEach((aX => {
        Object.hasOwn(RX, aX) || (CX = BR(XX, RX, CX, aX, fX))
      })), AX.low = nX, AX.lim = CX++, aX ? AX.parent = aX : delete AX.parent, CX
    }

    function VR(XX) {
      return XX.edges().find((RX => XX.edge(RX).cutvalue < 0))
    }

    function MR(XX, RX, CX) {
      let fX = CX.v,
        aX = CX.w;
      RX.hasEdge(fX, aX) || (fX = CX.w, aX = CX.v);
      let nX = XX.node(fX),
        AX = XX.node(aX),
        oX = nX,
        iX = !1;
      return nX.lim > AX.lim && (oX = AX, iX = !0), RX.edges().filter((RX => iX === FR(XX, XX.node(RX.v), oX) && iX !== FR(XX, XX.node(RX.w), oX))).reduce(((XX, CX) => eR(RX, CX) < eR(RX, XX) ? CX : XX))
    }

    function UR(XX, RX, CX, fX) {
      let aX = CX.v,
        nX = CX.w;
      XX.removeEdge(aX, nX), XX.setEdge(fX.v, fX.w, {}), pR(XX), ZR(XX, RX),
        function(XX, RX) {
          let CX = XX.nodes().find((RX => !XX.node(RX).parent));
          if (!CX) return;
          let fX = jR(XX, [CX]);
          fX = fX.slice(1), fX.forEach((CX => {
            let fX = XX.node(CX).parent,
              aX = RX.edge(CX, fX),
              nX = !1;
            aX || (aX = RX.edge(fX, CX), nX = !0), RX.node(CX).rank = RX.node(fX).rank + (nX ? aX.minlen : -aX.minlen)
          }))
        }(XX, RX)
    }

    function FR(XX, RX, CX) {
      return CX.low <= RX.lim && RX.lim <= CX.lim
    }
    WR.initLowLimValues = pR, WR.initCutValues = ZR, WR.calcCutValue = JR, WR.leaveEdge = VR, WR.enterEdge = MR, WR.exchangeEdges = UR;
    var xR = function(XX) {
      let RX = XX.graph().ranker;
      if ("function" == typeof RX) return RX(XX);
      switch (RX) {
        case "network-simplex":
        default:
          kR(XX);
          break;
        case "tight-tree":
          ! function(XX) {
            NR(XX), bR(XX)
          }(XX);
          break;
        case "longest-path":
          yR(XX);
        case "none":
      }
    };
    var yR = NR;

    function kR(XX) {
      zR(XX)
    }
    var mR = function(XX) {
      let RX = function(XX) {
          let RX = {},
            CX = 0;

          function fX(aX) {
            let nX = CX;
            XX.children(aX).forEach(fX), RX[aX] = {
              low: nX,
              lim: CX++
            }
          }
          return XX.children(fR).forEach(fX), RX
        }(XX),
        CX = XX.graph();
      if (!Array.isArray(CX.dummyChains)) return;
      CX.dummyChains.forEach((CX => {
        let fX = XX.node(CX),
          aX = fX.edgeObj,
          nX = function(XX, RX, CX, fX) {
            let aX, nX = [],
              AX = [],
              oX = Math.min(RX[CX].low, RX[fX].low),
              iX = Math.max(RX[CX].lim, RX[fX].lim);
            aX = CX;
            do {
              aX = XX.parent(aX), nX.push(aX)
            } while (aX && (RX[aX].low > oX || iX > RX[aX].lim));
            let LX = aX,
              cX = fX;
            for (;
              (cX = XX.parent(cX)) !== LX;) AX.push(cX);
            return {
              path: nX.concat(AX.reverse()),
              lca: LX
            }
          }(XX, RX, aX.v, aX.w),
          AX = nX.path,
          oX = nX.lca,
          iX = 0,
          LX = AX[iX],
          cX = !0;
        for (; CX !== aX.w;) {
          if (fX = XX.node(CX), cX) {
            for (;
              (LX = AX[iX]) !== oX && XX.node(LX).maxRank < fX.rank;) iX++;
            LX === oX && (cX = !1)
          }
          if (!cX) {
            for (; iX < AX.length - 1 && XX.node(AX[iX + 1]).minRank <= fX.rank;) iX++;
            LX = AX[iX]
          }
          void 0 !== LX && XX.setParent(CX, LX), CX = XX.successors(CX)[0]
        }
      }))
    };

    function vR(XX) {
      let RX = lX(XX, "root", {}, "_root"),
        CX = function(XX) {
          let RX = {};

          function CX(fX, aX) {
            let nX = XX.children(fX);
            nX && nX.length && nX.forEach((XX => CX(XX, aX + 1))), RX[fX] = aX
          }
          return XX.children(fR).forEach((XX => CX(XX, 1))), RX
        }(XX),
        fX = Object.values(CX),
        aX = sX(Math.max, fX) - 1,
        nX = 2 * aX + 1;
      XX.graph().nestingRoot = RX, XX.edges().forEach((RX => XX.edge(RX).minlen *= nX));
      let AX = function(XX) {
        return XX.edges().reduce(((RX, CX) => RX + XX.edge(CX).weight), 0)
      }(XX) + 1;
      XX.children(fR).forEach((fX => {
        KR(XX, RX, nX, AX, aX, CX, fX)
      })), XX.graph().nodeRankFactor = nX
    }

    function KR(XX, RX, CX, fX, aX, nX, AX) {
      var oX;
      let iX = XX.children(AX);
      if (!iX.length) return void(AX !== RX && XX.setEdge(RX, AX, {
        weight: 0,
        minlen: CX
      }));
      let LX = wX(XX, "_bt"),
        cX = wX(XX, "_bb"),
        dX = XX.node(AX);
      XX.setParent(LX, AX), dX.borderTop = LX, XX.setParent(cX, AX), dX.borderBottom = cX, iX.forEach((oX => {
        var iX;
        KR(XX, RX, CX, fX, aX, nX, oX);
        let dX = XX.node(oX),
          hX = dX.borderTop ? dX.borderTop : oX,
          PX = dX.borderBottom ? dX.borderBottom : oX,
          GX = dX.borderTop ? fX : 2 * fX,
          NX = hX !== PX ? 1 : aX - (null != (iX = nX[AX]) ? iX : 0) + 1;
        XX.setEdge(LX, hX, {
          weight: GX,
          minlen: NX,
          nestingEdge: !0
        }), XX.setEdge(PX, cX, {
          weight: GX,
          minlen: NX,
          nestingEdge: !0
        })
      })), XX.parent(AX) || XX.setEdge(RX, LX, {
        weight: 0,
        minlen: aX + (null != (oX = nX[AX]) ? oX : 0)
      })
    }
    var qR = function(XX) {
      XX.children(fR).forEach((function RX(CX) {
        let fX = XX.children(CX),
          aX = XX.node(CX);
        if (fX.length && fX.forEach(RX), aX && Object.hasOwn(aX, "minRank")) {
          aX.borderLeft = [], aX.borderRight = [];
          for (let RX = aX.minRank, fX = aX.maxRank + 1; RX < fX; ++RX) lR(XX, "borderLeft", "_bl", CX, aX, RX), lR(XX, "borderRight", "_br", CX, aX, RX)
        }
      }))
    };

    function lR(XX, RX, CX, fX, aX, nX) {
      let AX = {
          width: 0,
          height: 0,
          rank: nX,
          borderType: RX
        },
        oX = aX[RX][nX - 1],
        iX = lX(XX, "border", AX, CX);
      aX[RX][nX] = iX, XX.setParent(iX, fX), oX && XX.setEdge(oX, iX, {
        weight: 1
      })
    }

    function YR(XX) {
      var RX;
      let CX = null == (RX = XX.graph().rankdir) ? void 0 : RX.toLowerCase();
      ("bt" === CX || "rl" === CX) && function(XX) {
        XX.nodes().forEach((RX => wR(XX.node(RX)))), XX.edges().forEach((RX => {
          var CX;
          let fX = XX.edge(RX);
          null == (CX = fX.points) || CX.forEach(wR), Object.hasOwn(fX, "y") && wR(fX)
        }))
      }(XX), ("lr" === CX || "rl" === CX) && (function(XX) {
        XX.nodes().forEach((RX => HR(XX.node(RX)))), XX.edges().forEach((RX => {
          var CX;
          let fX = XX.edge(RX);
          null == (CX = fX.points) || CX.forEach(HR), Object.hasOwn(fX, "x") && HR(fX)
        }))
      }(XX), DR(XX))
    }

    function DR(XX) {
      XX.nodes().forEach((RX => IR(XX.node(RX)))), XX.edges().forEach((RX => IR(XX.edge(RX))))
    }

    function IR(XX) {
      let RX = XX.width;
      XX.width = XX.height, XX.height = RX
    }

    function wR(XX) {
      XX.y = -XX.y
    }

    function HR(XX) {
      let RX = XX.x;
      XX.x = XX.y, XX.y = RX
    }

    function sR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        CX = {},
        fX = XX.nodes().filter((RX => !XX.children(RX).length)),
        aX = fX.map((RX => XX.node(RX).rank)),
        nX = XR(sX(Math.max, aX) + 1).map((() => []));
      return fX.sort(((RX, CX) => XX.node(RX).rank - XX.node(CX).rank)).forEach((function fX(aX) {
        if (CX[aX]) return;
        CX[aX] = !0;
        let AX = XX.node(aX);
        nX[AX.rank].push(aX);
        let oX = XX.successors(aX);
        oX && [...oX].sort(((CX, fX) => function(CX, fX) {
          let aX = XX.node(CX),
            nX = XX.node(fX);
          return aR(RX, aX, nX)
        }(CX, fX))).forEach(fX)
      })), nX
    }

    function OR(XX, RX) {
      let CX = 0;
      for (let fX = 1; fX < RX.length; ++fX) CX += gR(XX, RX[fX - 1], RX[fX]);
      return CX
    }

    function gR(XX, RX, CX) {
      let fX = function(XX, RX) {
          return XX.reduce(((XX, CX, fX) => (XX[CX] = RX[fX], XX)), {})
        }(CX, CX.map(((XX, RX) => RX))),
        aX = RX.flatMap((RX => {
          let CX = XX.outEdges(RX);
          return CX ? CX.map((RX => ({
            pos: fX[RX.w],
            weight: XX.edge(RX).weight
          }))).sort(((XX, RX) => XX.pos - RX.pos)) : []
        })),
        nX = 1;
      for (; nX < CX.length;) nX <<= 1;
      let AX = 2 * nX - 1;
      nX -= 1;
      let oX = new Array(AX).fill(0),
        iX = 0;
      return aX.forEach((XX => {
        let RX = XX.pos + nX;
        oX[RX] += XX.weight;
        let CX = 0;
        for (; RX > 0;) RX % 2 && (CX += oX[RX + 1]), RX = RX - 1 >> 1, oX[RX] += XX.weight;
        iX += XX.weight * CX
      })), iX
    }

    function ER(XX, RX) {
      let CX = {};
      return XX.forEach(((XX, RX) => {
          let fX = {
            indegree: 0,
            in: [],
            out: [],
            vs: [XX.v],
            i: RX
          };
          void 0 !== XX.barycenter && (fX.barycenter = XX.barycenter, fX.weight = XX.weight), CX[XX.v] = fX
        })), RX.edges().forEach((XX => {
          let RX = CX[XX.v],
            fX = CX[XX.w];
          void 0 !== RX && void 0 !== fX && (fX.indegree++, RX.out.push(fX))
        })),
        function(XX) {
          let RX = [];

          function CX(XX) {
            return RX => {
              RX.merged || (void 0 === RX.barycenter || void 0 === XX.barycenter || RX.barycenter >= XX.barycenter) && function(XX, RX) {
                let CX = 0,
                  fX = 0;
                XX.weight && (CX += XX.barycenter * XX.weight, fX += XX.weight), RX.weight && (CX += RX.barycenter * RX.weight, fX += RX.weight), XX.vs = RX.vs.concat(XX.vs), XX.barycenter = CX / fX, XX.weight = fX, XX.i = Math.min(RX.i, XX.i), RX.merged = !0
              }(XX, RX)
            }
          }

          function fX(RX) {
            return CX => {
              CX.in.push(RX), 0 === --CX.indegree && XX.push(CX)
            }
          }
          for (; XX.length;) {
            let aX = XX.pop();
            RX.push(aX), aX.in.reverse().forEach(CX(aX)), aX.out.forEach(fX(aX))
          }
          return RX.filter((XX => !XX.merged)).map((XX => RR(XX, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(CX).filter((XX => !XX.indegree)))
    }

    function tR(XX, RX, CX, fX, aX) {
      let nX = {},
        AX = null,
        oX = null,
        iX = aX;
      "boolean" == typeof RX ? (iX = RX, nX = {}) : RX && (nX = RX, AX = null != CX ? CX : null, oX = null != fX ? fX : null);
      let LX = function(XX, RX) {
          let CX = {
            lhs: [],
            rhs: []
          };
          return XX.forEach((XX => {
            RX(XX) ? CX.lhs.push(XX) : CX.rhs.push(XX)
          })), CX
        }(XX, (XX => Object.hasOwn(XX, "barycenter"))),
        cX = LX.lhs,
        dX = LX.rhs.sort(((XX, RX) => RX.i - XX.i)),
        hX = [],
        PX = 0,
        GX = 0,
        NX = 0;
      cX.sort(function(XX, RX, CX) {
        return (fX, aX) => {
          if (fX.barycenter < aX.barycenter) return -1;
          if (fX.barycenter > aX.barycenter) return 1;
          if (XX && ("string" == typeof fX.vs[0] || "string" == typeof aX.vs[0])) {
            let CX = XX.node(fX.vs[0]),
              nX = XX.node(aX.vs[0]),
              AX = aR(RX, CX, nX);
            if (0 !== AX) return AX
          }
          return CX ? aX.i - fX.i : fX.i - aX.i
        }
      }(oX, AX, !!iX));
      for (let [bX, QX] of Object.entries(nX)) {
        let XX = cX.findIndex((XX => XX.vs[0] === bX));
        cX.splice(XX + 1, 0, QX)
      }
      NX = rR(hX, dX, NX), cX.forEach((XX => {
        NX += XX.vs.length, hX.push(XX.vs), PX += XX.barycenter * XX.weight, GX += XX.weight, NX = rR(hX, dX, NX)
      }));
      let eX = {
        vs: hX.flat(1)
      };
      return GX && (eX.barycenter = PX / GX, eX.weight = GX), eX
    }

    function rR(XX, RX, CX) {
      let fX;
      for (; RX.length && (fX = RX[RX.length - 1]).i <= CX;) RX.pop(), XX.push(fX.vs), CX++;
      return CX
    }

    function XC(XX, RX, CX, fX, aX) {
      var nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX;
      let eX = null,
        bX = aX;
      "boolean" == typeof fX ? (bX = fX, eX = null) : void 0 !== fX && (eX = fX);
      let QX = XX.children(RX),
        TX = XX.node(RX),
        uX = TX ? TX.borderLeft : void 0,
        jX = TX ? TX.borderRight : void 0,
        SX = {};
      uX && (QX = QX.filter((XX => XX !== uX && XX !== jX)));
      let zX = function(XX) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((RX => {
          let CX = XX.inEdges(RX);
          if (!CX || !CX.length) return {
            v: RX
          };
          {
            let fX = CX.reduce(((RX, CX) => {
              let fX = XX.edge(CX),
                aX = XX.node(CX.v);
              return {
                sum: RX.sum + fX.weight * aX.order,
                weight: RX.weight + fX.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: RX,
              barycenter: fX.sum / fX.weight,
              weight: fX.weight
            }
          }
        }))
      }(XX, QX);
      zX.forEach((RX => {
        if (XX.children(RX.v).length) {
          let {
            result: fX
          } = XC(XX, RX.v, CX, eX, bX);
          SX[RX.v] = fX, Object.hasOwn(fX, "barycenter") && function(XX, RX) {
            void 0 !== XX.barycenter ? (XX.barycenter = (XX.barycenter * XX.weight + RX.barycenter * RX.weight) / (XX.weight + RX.weight), XX.weight += RX.weight) : (XX.barycenter = RX.barycenter, XX.weight = RX.weight)
          }(RX, fX)
        }
      }));
      let WX = ER(zX, CX);
      ! function(XX, RX) {
        XX.forEach((XX => {
          XX.vs = XX.vs.flatMap((XX => RX[XX] ? RX[XX].vs : XX))
        }))
      }(WX, SX);
      let ZX = {},
        JX = !1;
      for (let BX = 0; BX < WX.length; BX++)
        for (let RX = BX + 1; RX < WX.length; RX++)
          if (WX[BX] && WX[RX] && null != (nX = WX[BX]) && nX.barycenter && null != (AX = WX[RX]) && AX.barycenter && (null == (oX = WX[BX]) ? void 0 : oX.barycenter) === WX[RX].barycenter) {
            let CX = null != (LX = null == (iX = WX[BX]) ? void 0 : iX.vs[0]) ? LX : "",
              fX = null != (dX = null == (cX = WX[RX]) ? void 0 : cX.vs[0]) ? dX : "",
              aX = XX.node(CX),
              nX = XX.node(fX);
            if ("edge" === aX.dummy && "edge" === nX.dummy && (null == (hX = aX.edgeObj) ? void 0 : hX.v) === (null == (PX = nX.edgeObj) ? void 0 : PX.v) && (null == (GX = aX.edgeObj) ? void 0 : GX.w) === (null == (NX = nX.edgeObj) ? void 0 : NX.w)) {
              if (aX.edgeLabel.reversed) {
                ZX[fX] = WX[BX], WX.splice(BX, 1), BX--;
                break
              }
              ZX[CX] = WX[RX], WX.splice(RX, 1), RX--
            } else JX = !0
          } let pX = tR(WX, ZX, eX, XX, bX);
      if (uX && jX) {
        pX.vs = [uX, pX.vs, jX].flat(1);
        let RX = XX.predecessors(uX);
        if (RX && RX.length) {
          let CX = XX.node(RX[0]),
            fX = XX.predecessors(jX),
            aX = XX.node(fX[0]);
          Object.hasOwn(pX, "barycenter") || (pX.barycenter = 0, pX.weight = 0), pX.barycenter = (pX.barycenter * pX.weight + CX.order + aX.order) / (pX.weight + 2), pX.weight += 2
        }
      }
      return Object.defineProperty(pX, "result", {
        value: pX,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(pX, "usedBias", {
        value: JX,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), pX
    }

    function RC(XX, RX, CX, fX) {
      fX || (fX = XX.nodes());
      let aX = function(XX) {
          let RX;
          for (; XX.hasNode(RX = rX("_root")););
          return RX
        }(XX),
        nX = new qX({
          compound: !0
        }).setGraph({
          root: aX
        }).setDefaultNodeLabel((RX => XX.node(RX)));
      return fX.forEach((fX => {
        let AX = XX.node(fX),
          oX = XX.parent(fX);
        if (AX.rank === RX || AX.minRank <= RX && RX <= AX.maxRank) {
          nX.setNode(fX), nX.setParent(fX, oX || aX);
          let iX = XX[CX](fX);
          iX && iX.forEach((RX => {
            let CX = RX.v === fX ? RX.w : RX.v,
              aX = nX.edge(CX, fX),
              AX = void 0 !== aX ? aX.weight : 0;
            nX.setEdge(CX, fX, {
              weight: XX.edge(RX).weight + AX
            })
          })), Object.hasOwn(AX, "minRank") && nX.setNode(fX, {
            borderLeft: AX.borderLeft[RX],
            borderRight: AX.borderRight[RX]
          })
        }
      })), nX
    }

    function CC(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof RX.customOrder) return void RX.customOrder(XX, CC);
      let fX = OX(XX),
        aX = fC(XX, XR(1, fX + 1), "inEdges"),
        nX = fC(XX, XR(fX - 1, -1, -1), "outEdges"),
        AX = sR(XX, CX);
      if (nC(XX, AX), RX.disableOptimalOrderHeuristic) return;
      let oX, iX = Number.POSITIVE_INFINITY,
        LX = RX.constraints || [];
      for (let cX = 0, dX = 0; dX < 4; ++cX, ++dX) {
        aC(cX % 2 ? aX : nX, cX % 4 >= 2, LX, CX), AX = IX(XX);
        let RX = OR(XX, AX);
        RX < iX ? (dX = 0, oX = Object.assign({}, AX), iX = RX) : RX === iX && (oX = structuredClone(AX))
      }
      nC(XX, oX)
    }

    function fC(XX, RX, CX) {
      let fX = new Map,
        aX = (XX, RX) => {
          fX.has(XX) || fX.set(XX, []), fX.get(XX).push(RX)
        };
      for (let nX of XX.nodes()) {
        let RX = XX.node(nX);
        if ("number" == typeof RX.rank && aX(RX.rank, nX), "number" == typeof RX.minRank && "number" == typeof RX.maxRank)
          for (let XX = RX.minRank; XX <= RX.maxRank; XX++) XX !== RX.rank && aX(XX, nX)
      }
      return RX.map((function(RX) {
        return RC(XX, RX, CX, fX.get(RX) || [])
      }))
    }

    function aC(XX, RX, CX, fX) {
      let aX = !0,
        nX = new qX;
      XX.forEach((function(XX) {
        CX.forEach((XX => nX.setEdge(XX.left, XX.right)));
        let AX = XX.graph().root,
          {
            result: oX,
            usedBias: iX
          } = XC(XX, AX, nX, fX, aX);
        RX && iX && (aX = !aX), oX.vs.forEach(((RX, CX) => XX.node(RX).order = CX)),
          function(XX, RX, CX) {
            let fX, aX = {};
            CX.forEach((CX => {
              let nX, AX, oX = XX.parent(CX);
              for (; oX;) {
                if (nX = XX.parent(oX), nX ? (AX = aX[nX], aX[nX] = oX) : (AX = fX, fX = oX), AX && AX !== oX) return void RX.setEdge(AX, oX);
                oX = nX
              }
            }))
          }(XX, nX, oX.vs)
      }))
    }

    function nC(XX, RX) {
      Object.values(RX).forEach((RX => RX.forEach(((RX, CX) => XX.node(RX).order = CX))))
    }

    function AC(XX, RX, CX) {
      if (RX > CX) {
        let XX = RX;
        RX = CX, CX = XX
      }
      let fX = XX[RX];
      fX || (XX[RX] = fX = {}), fX[CX] = !0
    }

    function oC(XX, RX, CX) {
      if (RX > CX) {
        let XX = RX;
        RX = CX, CX = XX
      }
      let fX = XX[RX];
      return void 0 !== fX && Object.hasOwn(fX, CX)
    }

    function iC(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        nX = {},
        AX = function(XX, RX, CX, fX) {
          let aX = new qX,
            nX = XX.graph(),
            AX = function(XX, RX, CX) {
              return (fX, aX, nX) => {
                let AX, oX = fX.node(aX),
                  iX = fX.node(nX),
                  LX = 0;
                if (LX += oX.width / 2, Object.hasOwn(oX, "labelpos")) switch (oX.labelpos.toLowerCase()) {
                  case "l":
                    AX = -oX.width / 2;
                    break;
                  case "r":
                    AX = oX.width / 2
                }
                if (AX && (LX += CX ? AX : -AX), AX = void 0, LX += (oX.dummy ? RX : XX) / 2, LX += (iX.dummy ? RX : XX) / 2, LX += iX.width / 2, Object.hasOwn(iX, "labelpos")) switch (iX.labelpos.toLowerCase()) {
                  case "l":
                    AX = iX.width / 2;
                    break;
                  case "r":
                    AX = -iX.width / 2
                }
                return AX && (LX += CX ? AX : -AX), LX
              }
            }(nX.nodesep, nX.edgesep, fX);
          return RX.forEach((RX => {
            let fX;
            RX.forEach((RX => {
              let nX = CX[RX];
              if (void 0 !== nX) {
                if (aX.setNode(nX), void 0 !== fX) {
                  let oX = CX[fX];
                  if (void 0 !== oX) {
                    let CX = aX.edge(oX, nX);
                    aX.setEdge(oX, nX, Math.max(AX(XX, RX, fX), CX || 0))
                  }
                }
                fX = RX
              }
            }))
          })), aX
        }(XX, RX, CX, aX),
        oX = aX ? "borderLeft" : "borderRight";

      function iX(XX, RX) {
        let CX = AX.nodes().slice(),
          fX = {},
          aX = CX.pop();
        for (; aX;) {
          if (fX[aX]) XX(aX);
          else {
            fX[aX] = !0, CX.push(aX);
            for (let XX of RX(aX)) CX.push(XX)
          }
          aX = CX.pop()
        }
      }
      return iX((function(XX) {
        let RX = AX.inEdges(XX);
        nX[XX] = RX ? RX.reduce(((XX, RX) => {
          var CX;
          let fX = null != (CX = nX[RX.v]) ? CX : 0,
            aX = AX.edge(RX);
          return Math.max(XX, fX + (void 0 !== aX ? aX : 0))
        }), 0) : 0
      }), (function(XX) {
        return AX.predecessors(XX) || []
      })), iX((function(RX) {
        let CX = AX.outEdges(RX),
          fX = Number.POSITIVE_INFINITY;
        CX && (fX = CX.reduce(((XX, RX) => {
          let CX = nX[RX.w],
            fX = AX.edge(RX);
          return Math.min(XX, (void 0 !== CX ? CX : 0) - (void 0 !== fX ? fX : 0))
        }), Number.POSITIVE_INFINITY));
        let aX = XX.node(RX);
        fX !== Number.POSITIVE_INFINITY && aX.borderType !== oX && (nX[RX] = Math.max(void 0 !== nX[RX] ? nX[RX] : 0, fX))
      }), (function(XX) {
        return AX.successors(XX) || []
      })), Object.keys(fX).forEach((XX => {
        var RX;
        let fX = CX[XX];
        void 0 !== fX && (nX[XX] = null != (RX = nX[fX]) ? RX : 0)
      })), nX
    }

    function LC(XX, RX) {
      let CX, fX = IX(XX),
        aX = Object.assign(function(XX, RX) {
          let CX = {};
          return RX.length && RX.reduce((function(RX, fX) {
            let aX = 0,
              nX = 0,
              AX = RX.length,
              oX = fX[fX.length - 1];
            return fX.forEach(((RX, iX) => {
              let LX = function(XX, RX) {
                  if (XX.node(RX).dummy) {
                    let CX = XX.predecessors(RX);
                    if (CX) return CX.find((RX => XX.node(RX).dummy))
                  }
                }(XX, RX),
                cX = LX ? XX.node(LX).order : AX;
              (LX || RX === oX) && (fX.slice(nX, iX + 1).forEach((RX => {
                let fX = XX.predecessors(RX);
                fX && fX.forEach((fX => {
                  let nX = XX.node(fX),
                    AX = nX.order;
                  (AX < aX || cX < AX) && (!nX.dummy || !XX.node(RX).dummy) && AC(CX, fX, RX)
                }))
              })), nX = iX + 1, aX = cX)
            })), fX
          })), CX
        }(XX, fX), function(XX, RX) {
          let CX = {};

          function fX(RX, fX, aX, nX, AX) {
            XR(fX, aX).forEach((fX => {
              let aX = RX[fX];
              if (void 0 !== aX && XX.node(aX).dummy) {
                let RX = XX.predecessors(aX);
                RX && RX.forEach((RX => {
                  if (void 0 === RX) return;
                  let fX = XX.node(RX);
                  fX.dummy && (fX.order < nX || fX.order > AX) && AC(CX, RX, aX)
                }))
              }
            }))
          }
          return RX.length && RX.reduce((function(RX, CX) {
            let aX = -1,
              nX = -1,
              AX = 0;
            return CX.forEach(((oX, iX) => {
              if ("border" === XX.node(oX).dummy) {
                let RX = XX.predecessors(oX);
                if (RX && RX.length) {
                  let oX = RX[0];
                  if (void 0 === oX) return;
                  nX = XX.node(oX).order, fX(CX, AX, iX, aX, nX), AX = iX, aX = nX
                }
              }
              fX(CX, AX, CX.length, nX, RX.length)
            })), CX
          })), CX
        }(XX, fX)),
        nX = {};
      ["u", "d"].forEach((AX => {
        CX = "u" === AX ? fX : Object.values(fX).reverse(), ["l", "r"].forEach((fX => {
          "r" === fX && (CX = CX.map((XX => Object.values(XX).reverse())));
          let oX = function(XX, RX, CX, fX, aX) {
              let nX = {},
                AX = {},
                oX = {};
              return RX.forEach((XX => {
                XX.forEach(((XX, RX) => {
                  nX[XX] = XX, AX[XX] = XX, oX[XX] = RX
                }))
              })), RX.forEach((RX => {
                let iX = -1,
                  LX = -1,
                  cX = !1,
                  dX = RX,
                  hX = RX.findIndex((RX => (null == aX ? void 0 : aX.includes(RX)) || cC(RX, XX, aX)));
                hX > 0 && (dX = [RX[hX], ...RX.slice(0, hX), ...RX.slice(hX + 1)], cX = !0), dX.forEach((RX => {
                  var dX;
                  let hX = fX(RX);
                  if (hX && hX.length) {
                    null != aX && aX.includes(RX) && (hX = hX.filter((RX => cC(RX, XX, aX))));
                    let fX = hX.sort(((XX, RX) => {
                        let CX = oX[XX],
                          fX = oX[RX];
                        return (void 0 !== CX ? CX : 0) - (void 0 !== fX ? fX : 0)
                      })),
                      PX = (fX.length - 1) / 2;
                    for (let XX = Math.floor(PX), aX = Math.ceil(PX); XX <= aX; ++XX) {
                      let aX = fX[XX];
                      if (void 0 === aX) continue;
                      let hX = oX[aX];
                      if (void 0 !== hX && AX[RX] === RX && iX < hX && oX[aX] !== LX && !oC(CX, RX, aX)) {
                        let XX = nX[aX];
                        void 0 !== XX && (AX[aX] = RX, AX[RX] = nX[RX] = XX, iX = hX, cX && (iX = -1, LX = null != (dX = oX[aX]) ? dX : -1, cX = !1))
                      }
                    }
                  }
                }))
              })), {
                root: nX,
                align: AX
              }
            }(XX, CX, aX, (RX => ("u" === AX ? XX.predecessors(RX) : XX.successors(RX)) || []), RX),
            iX = iC(XX, CX, oX.root, oX.align, "r" === fX);
          "r" === fX && (iX = CR(iX, (XX => -XX))), nX[AX + fX] = iX
        }))
      }));
      let AX = function(XX, RX) {
        return Object.values(RX).reduce(((RX, CX) => {
          let fX = Number.NEGATIVE_INFINITY,
            aX = Number.POSITIVE_INFINITY;
          Object.entries(CX).forEach((RX => {
            let [CX, nX] = RX, AX = function(XX, RX) {
              return XX.node(RX).width
            }(XX, CX) / 2;
            fX = Math.max(nX + AX, fX), aX = Math.min(nX - AX, aX)
          }));
          let nX = fX - aX;
          return nX < RX[0] && (RX = [nX, CX]), RX
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(XX, nX);
      return function(XX, RX) {
          let CX = Object.values(RX),
            fX = sX(Math.min, CX),
            aX = sX(Math.max, CX);
          ["u", "d"].forEach((CX => {
            ["l", "r"].forEach((nX => {
              let AX = CX + nX,
                oX = XX[AX];
              if (!oX || oX === RX) return;
              let iX = Object.values(oX),
                LX = fX - sX(Math.min, iX);
              "l" !== nX && (LX = aX - sX(Math.max, iX)), LX && (XX[AX] = CR(oX, (XX => XX + LX)))
            }))
          }))
        }(nX, AX),
        function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            CX = XX.ul;
          return CX ? CR(CX, ((CX, fX) => {
            var aX, nX;
            if (RX) {
              let CX = RX.toLowerCase(),
                aX = XX[CX];
              if (aX && void 0 !== aX[fX]) return aX[fX]
            }
            let AX = Object.values(XX).map((XX => {
              let RX = XX[fX];
              return void 0 !== RX ? RX : 0
            })).sort(((XX, RX) => XX - RX));
            return ((null != (aX = AX[1]) ? aX : 0) + (null != (nX = AX[2]) ? nX : 0)) / 2
          })) : {}
        }(nX, XX.graph().align)
    }

    function cC(XX, RX, CX) {
      var fX;
      if (!CX) return !1;
      let aX = null == (fX = RX.node(XX)) ? void 0 : fX.edgeObj;
      if (!aX || RX.node(XX).edgeLabel.reversed) return !1;
      let nX = CX.indexOf(null == aX ? void 0 : aX.v),
        AX = CX.indexOf(null == aX ? void 0 : aX.w);
      return -1 !== nX && -1 !== AX && nX === (AX + 1) % CX.length || nX === (AX - 1) % CX.length
    }

    function dC(XX, RX) {
      (function(XX) {
        let RX = IX(XX),
          CX = XX.graph(),
          fX = CX.ranksep,
          aX = CX.rankalign,
          nX = 0;
        RX.forEach((RX => {
          let CX = RX.reduce(((RX, CX) => {
            var fX;
            let aX = null != (fX = XX.node(CX).height) ? fX : 0;
            return RX > aX ? RX : aX
          }), 0);
          RX.forEach((RX => {
            let fX = XX.node(RX);
            fX.y = "top" === aX ? nX + fX.height / 2 : "bottom" === aX ? nX + CX - fX.height / 2 : nX + CX / 2
          })), nX += CX + fX
        }))
      })(XX = YX(XX)), Object.entries(LC(XX, RX)).forEach((RX => {
        let [CX, fX] = RX;
        return XX.node(CX).x = fX
      }))
    }
    var hC = new WeakMap;

    function PC(XX) {
      return NC(XX, EX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), XX
    }

    function GC(XX, RX, CX) {
      let fX = RX;
      for (; void 0 !== fX;) {
        let RX = XX.parent(fX);
        if (RX === CX) return fX;
        fX = RX
      }
    }

    function NC(XX, RX, CX) {
      var fX;
      let aX = XX.nodes().filter((RX => XX.children(RX).length)),
        nX = {};
      aX.forEach((fX => {
        let aX = XX.node(fX);
        if (aX && aX.rankdir) {
          let AX = new qX({
            multigraph: !0,
            compound: !0
          });
          AX.setGraph({
            rankdir: aX.rankdir
          });
          let oX = XX.children(fX);
          oX.forEach((RX => {
            let CX = {
              ...XX.node(RX)
            };
            AX.setNode(RX, CX);
            let aX = XX.parent(RX);
            aX && aX !== fX && oX.includes(aX) && AX.setParent(RX, aX)
          }));
          let iX = new Set;
          XX.edges().forEach((RX => {
            let CX = GC(XX, RX.v, fX),
              aX = GC(XX, RX.w, fX);
            if (CX && aX && CX !== aX) {
              let fX = `${CX}\0${aX}`;
              iX.has(fX) || (iX.add(fX), AX.setEdge(CX, aX, {
                ...XX.edge(RX)
              }))
            }
          })), NC(AX, RX, CX);
          let LX = JC(AX);
          eC(LX, RX, CX, null), bC(AX, LX);
          let cX = 1 / 0,
            dX = 1 / 0,
            hX = -1 / 0,
            PX = -1 / 0;
          AX.nodes().forEach((XX => {
            if (XX === fX) return;
            let RX = AX.node(XX);
            RX && "number" == typeof RX.x && "number" == typeof RX.y && "number" == typeof RX.width && "number" == typeof RX.height && (cX = Math.min(cX, RX.x - RX.width / 2), hX = Math.max(hX, RX.x + RX.width / 2), dX = Math.min(dX, RX.y - RX.height / 2), PX = Math.max(PX, RX.y + RX.height / 2))
          })), (!isFinite(cX) || !isFinite(dX) || !isFinite(hX) || !isFinite(PX)) && (cX = dX = 0, hX = PX = 0);
          let GX = hX - cX,
            NX = PX - dX;
          nX[fX] = {
            minX: cX,
            Nf: dX,
            maxX: hX,
            ef: PX,
            width: GX,
            height: NX,
            offsetX: cX,
            offsetY: dX
          }, aX._dagreClusterSubgraph = AX
        }
      }));
      let AX = [],
        oX = new Map;
      aX.forEach((RX => {
        let CX = XX.node(RX);
        CX && CX.rankdir && nX[RX] && oX.set(RX, (XX.children(RX) || []).filter((XX => XX !== RX)))
      }));
      let iX = new Set([...oX.values()].flat()),
        LX = new Map;
      oX.forEach(((RX, CX) => {
        iX.has(CX) || LX.set(CX, (RX => {
          let CX = [],
            fX = (XX.children(RX) || []).filter((XX => XX !== RX));
          for (; fX.length > 0;) {
            let RX = fX.shift();
            CX.push(RX), (XX.children(RX) || []).filter((XX => XX !== RX)).forEach((XX => fX.push(XX)))
          }
          return CX
        })(CX))
      }));
      let cX = new Set([...LX.values()].flat()),
        dX = XX => {
          for (let [RX, CX] of LX)
            if (CX.includes(XX)) return RX;
          return XX
        },
        hX = [];
      XX.edges().forEach((RX => {
        (cX.has(RX.v) || cX.has(RX.w)) && hX.push({
          edge: RX,
          label: XX.edge(RX)
        })
      }));
      let PX = new Map;
      cX.forEach((RX => {
        let CX = XX.parent(RX);
        PX.set(RX, "string" == typeof CX ? CX : void 0)
      })), LX.forEach(((RX, CX) => {
        let fX = XX.node(CX),
          aX = [];
        RX.forEach((RX => {
          let CX = XX.node(RX);
          CX && (aX.push({
            id: RX,
            node: CX,
            parent: PX.get(RX)
          }), XX.removeNode(RX))
        }));
        let oX = hX.filter((XX => {
            let {
              edge: CX
            } = XX;
            return RX.includes(CX.v) || RX.includes(CX.w)
          })),
          iX = nX[CX];
        fX && (AX.push({
          clusterId: CX,
          subgraph: fX._dagreClusterSubgraph,
          bounds: iX,
          children: RX,
          removedNodes: aX,
          removedEdges: oX
        }), fX.width = iX.width, fX.height = iX.height)
      }));
      let GX = new Set;
      hX.forEach((RX => {
        let {
          edge: CX,
          label: fX
        } = RX, aX = dX(CX.v), nX = dX(CX.w);
        if (aX !== nX && XX.hasNode(aX) && XX.hasNode(nX)) {
          let RX = `${aX}\0${nX}`;
          GX.has(RX) || (GX.add(RX), XX.setEdge(aX, nX, {
            ...fX,
            width: 0,
            height: 0
          }))
        }
      }));
      let NX = JC(XX),
        eX = eC(NX, RX, CX, null != (fX = hC.get(XX)) ? fX : null);
      hC.set(XX, eX), bC(XX, NX), GX.forEach((RX => {
        let CX = RX.indexOf("\0"),
          fX = RX.slice(0, CX),
          aX = RX.slice(CX + 1);
        XX.hasEdge(fX, aX) && XX.removeEdge(fX, aX)
      })), AX.forEach((RX => {
        let {
          clusterId: CX,
          subgraph: fX,
          bounds: aX,
          removedNodes: nX,
          removedEdges: AX
        } = RX;
        var oX, iX;
        let LX = XX.node(CX),
          cX = null != (oX = null == LX ? void 0 : LX.x) ? oX : 0,
          dX = null != (iX = null == LX ? void 0 : LX.y) ? iX : 0,
          hX = (aX.minX + aX.maxX) / 2,
          PX = (aX.Nf + aX.ef) / 2;
        nX.forEach((RX => {
          let {
            id: CX,
            node: fX,
            parent: aX
          } = RX;
          XX.setNode(CX, fX), void 0 !== aX && XX.setParent(CX, aX)
        })), AX.forEach((RX => {
          let {
            edge: CX,
            label: fX
          } = RX;
          XX.setEdge(CX, fX)
        })), fX.nodes().forEach((RX => {
          if (RX === CX) return;
          let aX = fX.node(RX),
            nX = XX.node(RX);
          nX && aX && "number" == typeof aX.x && "number" == typeof aX.y && (nX.x = cX + (aX.x - hX), nX.y = dX + (aX.y - PX))
        })), delete LX._dagreClusterSubgraph
      })), aX.forEach((RX => {
        var CX, fX;
        let aX = XX.node(RX),
          AX = nX[RX];
        if (aX && aX.rankdir && aX._dagreClusterSubgraph && AX) {
          let nX = aX._dagreClusterSubgraph,
            oX = null != (CX = aX.x) ? CX : 0,
            iX = null != (fX = aX.y) ? fX : 0,
            LX = (AX.minX + AX.maxX) / 2,
            cX = (AX.Nf + AX.ef) / 2;
          nX.nodes().forEach((CX => {
            if (CX === RX) return;
            let fX = nX.node(CX),
              aX = XX.node(CX);
            if (aX && fX && "number" == typeof fX.x && "number" == typeof fX.y) {
              let XX = fX.x - LX,
                RX = fX.y - cX;
              aX.x = oX + XX, aX.y = iX + RX
            }
          })), delete aX._dagreClusterSubgraph
        }
      }))
    }

    function eC(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var aX, nX;
      let AX = !1 !== (null == CX ? void 0 : CX.useDynamic),
        oX = AX && null != (aX = null == fX ? void 0 : fX.graph) ? aX : null,
        iX = AX && null != (nX = null == fX ? void 0 : fX.rawNodes) ? nX : null;
      RX("    makeSpaceForEdgeLabels", (() => function(XX) {
        let RX = XX.graph();
        RX.ranksep /= 2, XX.edges().forEach((CX => {
          var fX;
          let aX = XX.edge(CX);
          aX.minlen *= 2, "c" !== (null != (fX = aX.labelpos) ? fX : "r").toLowerCase() && ("TB" === RX.rankdir || "BT" === RX.rankdir ? aX.width += aX.labeloffset : aX.height += aX.labeloffset)
        }))
      }(XX))), RX("    removeSelfEdges", (() => function(XX) {
        XX.edges().forEach((RX => {
          if (RX.v === RX.w) {
            let CX = XX.node(RX.v);
            CX.selfEdges || (CX.selfEdges = []), CX.selfEdges.push({
              e: RX,
              label: XX.edge(RX)
            }), XX.removeEdge(RX)
          }
        }))
      }(XX))), RX("    acyclic", (() => PR(XX, oX))), RX("    nestingGraph.run", (() => vR(XX))), RX("    rank", (() => xR(YX(XX)))), RX("    injectEdgeLabelProxies", (() => function(XX) {
        XX.edges().forEach((RX => {
          let CX = XX.edge(RX);
          if (CX.width && CX.height) {
            let CX = XX.node(RX.v),
              fX = {
                rank: (XX.node(RX.w).rank - CX.rank) / 2 + CX.rank,
                e: RX
              };
            lX(XX, "edge-proxy", fX, "_ep")
          }
        }))
      }(XX))), RX("    removeEmptyRanks", (() => function(XX) {
        let RX = XX.nodes().map((RX => XX.node(RX).rank)).filter((XX => void 0 !== XX)),
          CX = sX(Math.min, RX),
          fX = [];
        XX.nodes().forEach((RX => {
          let aX = XX.node(RX).rank - CX;
          fX[aX] || (fX[aX] = []), fX[aX].push(RX)
        }));
        let aX = 0,
          nX = XX.graph().nodeRankFactor;
        Array.from(fX).forEach(((RX, CX) => {
          void 0 === RX && CX % nX !== 0 ? --aX : void 0 !== RX && aX && RX.forEach((RX => XX.node(RX).rank += aX))
        }))
      }(XX))), RX("    nestingGraph.cleanup", (() => function(XX) {
        let RX = XX.graph();
        XX.removeNode(RX.nestingRoot), delete RX.nestingRoot, XX.edges().forEach((RX => {
          XX.edge(RX).nestingEdge && XX.removeEdge(RX)
        }))
      }(XX))), RX("    normalizeRanks", (() => function(XX) {
        let RX = XX.nodes().map((RX => {
            let CX = XX.node(RX).rank;
            return void 0 === CX ? Number.MAX_VALUE : CX
          })),
          CX = sX(Math.min, RX);
        XX.nodes().forEach((RX => {
          let fX = XX.node(RX);
          Object.hasOwn(fX, "rank") && (fX.rank -= CX)
        }))
      }(XX))), RX("    assignRankMinMax", (() => function(XX) {
        let RX = 0;
        XX.nodes().forEach((CX => {
          let fX = XX.node(CX);
          fX.borderTop && (fX.minRank = XX.node(fX.borderTop).rank, fX.maxRank = XX.node(fX.borderBottom).rank, RX = Math.max(RX, fX.maxRank))
        })), XX.graph().maxRank = RX
      }(XX))), RX("    removeEdgeLabelProxies", (() => function(XX) {
        XX.nodes().forEach((RX => {
          let CX = XX.node(RX);
          if ("edge-proxy" === CX.dummy) {
            let fX = CX;
            XX.edge(fX.e).labelRank = CX.rank, XX.removeNode(RX)
          }
        }))
      }(XX))), RX("    normalize.run", (() => GR(XX))), RX("    parentDummyChains", (() => mR(XX))), RX("    addBorderSegments", (() => qR(XX))), RX("    order", (() => CC(XX, CX, iX))), RX("    insertSelfEdges", (() => function(XX) {
        IX(XX).forEach((RX => {
          let CX = 0;
          RX.forEach(((RX, fX) => {
            let aX = XX.node(RX);
            "number" != typeof aX.rank && (aX.rank = 0), aX.order = fX + CX, (aX.selfEdges || []).forEach((RX => {
              lX(XX, "selfedge", {
                width: RX.label.width,
                height: RX.label.height,
                rank: aX.rank,
                order: fX + ++CX,
                e: RX.e,
                edgeLabel: RX.label
              }, "_se"), (!Array.isArray(RX.label.points) || 7 !== RX.label.points.length) && (RX.label.points = [{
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
            })), delete aX.selfEdges
          }))
        }))
      }(XX))), RX("    adjustCoordinateSystem", (() => function(XX) {
        var RX;
        let CX = null == (RX = XX.graph().rankdir) ? void 0 : RX.toLowerCase();
        ("lr" === CX || "rl" === CX) && DR(XX)
      }(XX))), RX("    position", (() => dC(XX, CX.corePath))), RX("    positionSelfEdges", (() => function(XX) {
        XX.nodes().forEach((RX => {
          let CX = XX.node(RX),
            fX = XX => "number" == typeof XX && isFinite(XX);
          if ("selfedge" === CX.dummy) {
            let aX = CX,
              nX = XX.node(aX.e.v),
              AX = fX(null == nX ? void 0 : nX.x) ? nX.x : 0,
              oX = fX(null == nX ? void 0 : nX.y) ? nX.y : 0,
              iX = fX(null == nX ? void 0 : nX.width) ? nX.width : 0,
              LX = fX(null == nX ? void 0 : nX.height) ? nX.height : 0,
              cX = fX(CX.x) ? CX.x : AX,
              dX = fX(CX.y) ? CX.y : oX,
              hX = iX / 2,
              PX = LX / 2;
            aX.edgeLabel.points = [{
              x: cX + hX,
              y: dX - PX
            }, {
              x: cX + hX,
              y: dX - PX
            }, {
              x: cX,
              y: dX
            }, {
              x: cX - hX,
              y: dX + PX
            }, {
              x: cX - hX,
              y: dX + PX
            }, {
              x: cX,
              y: dX
            }, {
              x: cX,
              y: dX
            }], aX.edgeLabel.x = cX, aX.edgeLabel.y = dX, XX.setEdge(aX.e, aX.edgeLabel), XX.removeNode(RX)
          } else CX && Array.isArray(CX.selfEdges) && CX.selfEdges.forEach((XX => {
            if (!Array.isArray(XX.label.points) || 7 !== XX.label.points.length) {
              let RX = fX(CX.x) ? CX.x : 0,
                aX = fX(CX.y) ? CX.y : 0,
                nX = (fX(CX.width) ? CX.width : 0) / 2,
                AX = (fX(CX.height) ? CX.height : 0) / 2;
              XX.label.points = [{
                x: RX + nX,
                y: aX - AX
              }, {
                x: RX + nX,
                y: aX - AX
              }, {
                x: RX,
                y: aX
              }, {
                x: RX - nX,
                y: aX + AX
              }, {
                x: RX - nX,
                y: aX + AX
              }, {
                x: RX,
                y: aX
              }, {
                x: RX,
                y: aX
              }]
            }
          }))
        }))
      }(XX)));
      let LX = JSON.parse(JSON.stringify(XX._nodes));
      return RX("    removeBorderNodes", (() => function(XX) {
        XX.nodes().forEach((RX => {
          if (XX.children(RX).length) {
            let CX = XX.node(RX),
              fX = XX.node(CX.borderTop),
              aX = XX.node(CX.borderBottom),
              nX = XX.node(CX.borderLeft[CX.borderLeft.length - 1]),
              AX = XX.node(CX.borderRight[CX.borderRight.length - 1]);
            CX.width = Math.abs(AX.x - nX.x), CX.height = Math.abs(aX.y - fX.y), CX.x = nX.x + CX.width / 2, CX.y = fX.y + CX.height / 2
          }
        })), XX.nodes().forEach((RX => {
          "border" === XX.node(RX).dummy && XX.removeNode(RX)
        }))
      }(XX))), RX("    normalize.undo", (() => function(XX) {
        XX.graph().dummyChains.forEach((RX => {
          let CX, fX = XX.node(RX),
            aX = fX.edgeLabel;
          for (XX.setEdge(fX.edgeObj, aX); fX.dummy;) CX = XX.successors(RX)[0], XX.removeNode(RX), aX.points.push({
            x: fX.x,
            y: fX.y
          }), "edge-label" === fX.dummy && (aX.x = fX.x, aX.y = fX.y, aX.width = fX.width, aX.height = fX.height), RX = CX, fX = XX.node(RX)
        }))
      }(XX))), RX("    fixupEdgeLabelCoords", (() => function(XX) {
        XX.edges().forEach((RX => {
          let CX = XX.edge(RX);
          if (Object.hasOwn(CX, "x")) switch (("l" === CX.labelpos || "r" === CX.labelpos) && (CX.width -= CX.labeloffset), CX.labelpos) {
            case "l":
              CX.x -= CX.width / 2 + CX.labeloffset;
              break;
            case "r":
              CX.x += CX.width / 2 + CX.labeloffset
          }
        }))
      }(XX))), RX("    undoCoordinateSystem", (() => YR(XX))), RX("    translateGraph", (() => function(XX) {
        let RX = Number.POSITIVE_INFINITY,
          CX = 0,
          fX = Number.POSITIVE_INFINITY,
          aX = 0,
          nX = XX.graph(),
          AX = nX.marginx || 0,
          oX = nX.marginy || 0;

        function iX(XX) {
          let nX = XX.x,
            AX = XX.y,
            oX = XX.width,
            iX = XX.height;
          RX = Math.min(RX, nX - oX / 2), CX = Math.max(CX, nX + oX / 2), fX = Math.min(fX, AX - iX / 2), aX = Math.max(aX, AX + iX / 2)
        }
        XX.nodes().forEach((RX => iX(XX.node(RX)))), XX.edges().forEach((RX => {
          let CX = XX.edge(RX);
          Object.hasOwn(CX, "x") && iX(CX)
        })), RX -= AX, fX -= oX, XX.nodes().forEach((CX => {
          let aX = XX.node(CX);
          aX.x -= RX, aX.y -= fX
        })), XX.edges().forEach((CX => {
          let aX = XX.edge(CX);
          aX.points.forEach((XX => {
            XX.x -= RX, XX.y -= fX
          })), Object.hasOwn(aX, "x") && (aX.x -= RX), Object.hasOwn(aX, "y") && (aX.y -= fX)
        })), nX.width = CX - RX + AX, nX.height = aX - fX + oX
      }(XX))), RX("    assignNodeIntersects", (() => function(XX) {
        XX.edges().forEach((RX => {
          if (RX.v === RX.w) return;
          let CX, fX, aX = XX.edge(RX),
            nX = XX.node(RX.v),
            AX = XX.node(RX.w);
          aX.points ? (CX = aX.points[0], fX = aX.points[aX.points.length - 1]) : (aX.points = [], CX = AX, fX = nX), aX.points.unshift(DX(nX, CX)), aX.points.push(DX(AX, fX))
        }))
      }(XX))), RX("    reversePoints", (() => function(XX) {
        XX.edges().forEach((RX => {
          let CX = XX.edge(RX);
          CX.reversed && CX.points.reverse()
        }))
      }(XX))), RX("    acyclic.undo", (() => function(XX) {
        XX.edges().forEach((RX => {
          let CX = XX.edge(RX);
          if (CX.reversed) {
            XX.removeEdge(RX);
            let fX = CX.forwardName;
            delete CX.reversed, delete CX.forwardName, XX.setEdge(RX.w, RX.v, CX, fX)
          }
        }))
      }(XX))), {
        graph: XX,
        rawNodes: LX
      }
    }

    function bC(XX, RX) {
      XX.nodes().forEach((CX => {
        let fX = XX.node(CX),
          aX = RX.node(CX);
        fX && (fX.x = aX.x, fX.y = aX.y, fX.order = aX.order, fX.rank = aX.rank, RX.children(CX).length && (fX.width = aX.width, fX.height = aX.height))
      })), XX.edges().forEach((CX => {
        let fX = XX.edge(CX),
          aX = RX.edge(CX);
        fX.points = aX.points, Object.hasOwn(aX, "x") && (fX.x = aX.x, fX.y = aX.y)
      })), XX.graph().width = RX.graph().width, XX.graph().height = RX.graph().height
    }
    var QC = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      TC = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      uC = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      jC = ["width", "height", "rank"],
      SC = {
        width: 0,
        height: 0
      },
      zC = ["minlen", "weight", "width", "height", "labeloffset"],
      WC = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      ZC = ["labelpos"];

    function JC(XX) {
      let RX = new qX({
          multigraph: !0,
          compound: !0
        }),
        CX = BC(XX.graph());
      return RX.setGraph(Object.assign({}, TC, pC(CX, QC), RR(CX, uC))), XX.nodes().forEach((CX => {
        let fX = pC(BC(XX.node(CX)), jC);
        Object.keys(SC).forEach((XX => {
          void 0 === fX[XX] && (fX[XX] = SC[XX])
        })), RX.setNode(CX, fX);
        let aX = XX.parent(CX);
        void 0 !== aX && RX.setParent(CX, aX)
      })), XX.edges().forEach((CX => {
        let fX = BC(XX.edge(CX));
        RX.setEdge(CX, Object.assign({}, WC, pC(fX, zC), RR(fX, ZC)))
      })), RX
    }

    function pC(XX, RX) {
      return CR(RR(XX, RX), Number)
    }

    function BC(XX) {
      let RX = {};
      return XX && Object.entries(XX).forEach((XX => {
        let [CX, fX] = XX;
        "string" == typeof CX && (CX = CX.toLowerCase()), RX[CX] = fX
      })), RX
    }

    function VC(XX) {
      let RX = IX(XX),
        CX = new qX({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return XX.nodes().forEach((RX => {
        CX.setNode(RX, {
          label: RX
        }), CX.setParent(RX, "layer" + XX.node(RX).rank)
      })), XX.edges().forEach((XX => CX.setEdge(XX.v, XX.w, {}, XX.name))), RX.forEach(((XX, RX) => {
        let fX = "layer" + RX;
        CX.setNode(fX, {
          rank: "same"
        }), XX.reduce(((XX, RX) => (CX.setEdge(XX, RX, {
          style: "invis"
        }), RX)))
      })), CX
    }
    var MC = {
        time: gX,
        notime: EX
      },
      UC = {
        graphlib: nX,
        version: nR,
        layout: PC,
        debug: VC,
        util: {
          time: gX,
          notime: EX
        }
      }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);