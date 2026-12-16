/*! For license information please see kqlyxh.164.0d458027.chunk.js.LICENSE.txt */
export const id = 164;
export const ids = [164];
export const modules = {
  9569: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      Graph: () => SI,
      debug: () => bi,
      default: () => Gi,
      graphlib: () => mI,
      layout: () => Pi,
      util: () => Wi,
      version: () => mJ
    });
    var pI = Object.defineProperty,
      rI = (II, JI, iI) => ((II, JI, iI) => JI in II ? pI(II, JI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iI
      }) : II[JI] = iI)(II, "symbol" != typeof JI ? JI + "" : JI, iI),
      mI = {};
    ((II, JI) => {
      for (var iI in JI) pI(II, iI, {
        get: JI[iI],
        enumerable: !0
      })
    })(mI, {
      Graph: () => SI,
      alg: () => XI
    });
    var EI = Object.defineProperty,
      gI = (II, JI) => {
        for (var iI in JI) EI(II, iI, {
          get: JI[iI],
          enumerable: !0
        })
      },
      wI = class {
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
        setNodes(II, JI) {
          return II.forEach((II => {
            void 0 !== JI ? this.setNode(II, JI) : this.setNode(II)
          })), this
        }
        setNode(II, JI) {
          return II in this._nodes ? (arguments.length > 1 && (this._nodes[II] = JI), this) : (this._nodes[II] = arguments.length > 1 ? JI : this._defaultNodeLabelFn(II), this._isCompound && (this._parent[II] = "\0", this._children[II] = {}, this._children["\0"][II] = !0), this._in[II] = {}, this._preds[II] = {}, this._out[II] = {}, this._sucs[II] = {}, ++this._nodeCount, this)
        }
        node(II) {
          return this._nodes[II]
        }
        hasNode(II) {
          return II in this._nodes
        }
        removeNode(II) {
          if (II in this._nodes) {
            let JI = II => this.removeEdge(this._edgeObjs[II]);
            delete this._nodes[II], this._isCompound && (this._removeFromParentsChildList(II), delete this._parent[II], this.children(II).forEach((II => {
              this.setParent(II)
            })), delete this._children[II]), Object.keys(this._in[II]).forEach(JI), delete this._in[II], delete this._preds[II], Object.keys(this._out[II]).forEach(JI), delete this._out[II], delete this._sucs[II], --this._nodeCount
          }
          return this
        }
        setParent(II, JI) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === JI) JI = "\0";
          else {
            for (let iI = JI += ""; void 0 !== iI; iI = this.parent(iI))
              if (iI === II) throw new Error("Setting " + JI + " as parent of " + II + " would create a cycle");
            this.setNode(JI)
          }
          return this.setNode(II), this._removeFromParentsChildList(II), this._parent[II] = JI, this._children[JI][II] = !0, this
        }
        parent(II) {
          if (this._isCompound) {
            let JI = this._parent[II];
            if ("\0" !== JI) return JI
          }
        }
        children() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let JI = this._children[II];
            if (JI) return Object.keys(JI)
          } else {
            if ("\0" === II) return this.nodes();
            if (this.hasNode(II)) return []
          }
          return []
        }
        predecessors(II) {
          let JI = this._preds[II];
          if (JI) return Object.keys(JI)
        }
        successors(II) {
          let JI = this._sucs[II];
          if (JI) return Object.keys(JI)
        }
        neighbors(II) {
          let JI = this.predecessors(II);
          if (JI) {
            let iI = new Set(JI),
              pI = this.successors(II);
            if (pI)
              for (let II of pI) iI.add(II);
            return Array.from(iI.values())
          }
        }
        isLeaf(II) {
          var JI;
          let iI;
          return iI = this.isDirected() ? this.successors(II) : this.neighbors(II), 0 === (null != (JI = null == iI ? void 0 : iI.length) ? JI : 0)
        }
        filterNodes(II) {
          let JI = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          JI.setGraph(this.graph()), Object.entries(this._nodes).forEach((iI => {
            let [pI, rI] = iI;
            II(pI) && JI.setNode(pI, rI)
          })), Object.values(this._edgeObjs).forEach((II => {
            JI.hasNode(II.v) && JI.hasNode(II.w) && JI.setEdge(II, this.edge(II))
          }));
          let iI = {},
            pI = II => {
              let rI = this.parent(II);
              return !rI || JI.hasNode(rI) ? (iI[II] = rI, rI) : rI in iI ? iI[rI] : pI(rI)
            };
          return this._isCompound && JI.nodes().forEach((II => JI.setParent(II, pI(II)))), JI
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
        setPath(II, JI) {
          return II.reduce(((II, iI) => (void 0 !== JI ? this.setEdge(II, iI, JI) : this.setEdge(II, iI), iI))), this
        }
        setEdge(II, JI, iI, pI) {
          let rI, mI, EI, gI, wI = !1;
          "object" == typeof II && null !== II && "v" in II ? (rI = II.v, mI = II.w, EI = II.name, 2 === arguments.length && (gI = JI, wI = !0)) : (rI = II, mI = JI, EI = pI, arguments.length > 2 && (gI = iI, wI = !0)), rI = "" + rI, mI = "" + mI, void 0 !== EI && (EI = "" + EI);
          let uI = xI(this._isDirected, rI, mI, EI);
          if (uI in this._edgeLabels) return wI && (this._edgeLabels[uI] = gI), this;
          if (void 0 !== EI && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(rI), this.setNode(mI), this._edgeLabels[uI] = wI ? gI : this._defaultEdgeLabelFn(rI, mI, EI);
          let kI = function(II, JI, iI, pI) {
            let rI = "" + JI,
              mI = "" + iI;
            if (!II && rI > mI) {
              let II = rI;
              rI = mI, mI = II
            }
            let EI = {
              v: rI,
              w: mI
            };
            return pI && (EI.name = pI), EI
          }(this._isDirected, rI, mI, EI);
          return rI = kI.v, mI = kI.w, Object.freeze(kI), this._edgeObjs[uI] = kI, MI(this._preds[mI], rI), MI(this._sucs[rI], mI), this._in[mI][uI] = kI, this._out[rI][uI] = kI, this._edgeCount++, this
        }
        edge(II, JI, iI) {
          let pI = 1 === arguments.length ? kI(this._isDirected, II) : xI(this._isDirected, II, JI, iI);
          return this._edgeLabels[pI]
        }
        edgeAsObj(II, JI, iI) {
          let pI = 1 === arguments.length ? this.edge(II) : this.edge(II, JI, iI);
          return "object" != typeof pI || null === pI ? {
            label: pI
          } : pI
        }
        hasEdge(II, JI, iI) {
          return (1 === arguments.length ? kI(this._isDirected, II) : xI(this._isDirected, II, JI, iI)) in this._edgeLabels
        }
        removeEdge(II, JI, iI) {
          let pI = 1 === arguments.length ? kI(this._isDirected, II) : xI(this._isDirected, II, JI, iI),
            rI = this._edgeObjs[pI];
          if (rI) {
            let II = rI.v,
              JI = rI.w;
            delete this._edgeLabels[pI], delete this._edgeObjs[pI], uI(this._preds[JI], II), uI(this._sucs[II], JI), delete this._in[JI][pI], delete this._out[II][pI], this._edgeCount--
          }
          return this
        }
        inEdges(II, JI) {
          return this.isDirected() ? this.filterEdges(this._in[II], II, JI) : this.nodeEdges(II, JI)
        }
        outEdges(II, JI) {
          return this.isDirected() ? this.filterEdges(this._out[II], II, JI) : this.nodeEdges(II, JI)
        }
        nodeEdges(II, JI) {
          if (II in this._nodes) return this.filterEdges({
            ...this._in[II],
            ...this._out[II]
          }, II, JI)
        }
        _removeFromParentsChildList(II) {
          delete this._children[this._parent[II]][II]
        }
        filterEdges(II, JI, iI) {
          if (!II) return;
          let pI = Object.values(II);
          return iI ? pI.filter((II => II.v === JI && II.w === iI || II.v === iI && II.w === JI)) : pI
        }
      };

    function MI(II, JI) {
      II[JI] ? II[JI]++ : II[JI] = 1
    }

    function uI(II, JI) {
      void 0 !== II[JI] && !--II[JI] && delete II[JI]
    }

    function xI(II, JI, iI, pI) {
      let rI = "" + JI,
        mI = "" + iI;
      if (!II && rI > mI) {
        let II = rI;
        rI = mI, mI = II
      }
      return rI + "\x01" + mI + "\x01" + (void 0 === pI ? "\0" : pI)
    }

    function kI(II, JI) {
      return xI(II, JI.v, JI.w, JI.name)
    }

    function eI(II) {
      let JI = {
          options: {
            directed: II.isDirected(),
            multigraph: II.isMultigraph(),
            compound: II.isCompound()
          },
          nodes: PI(II),
          edges: DI(II)
        },
        iI = II.graph();
      return void 0 !== iI && (JI.value = structuredClone(iI)), JI
    }

    function PI(II) {
      return II.nodes().map((JI => {
        let iI = II.node(JI),
          pI = II.parent(JI),
          rI = {
            v: JI
          };
        return void 0 !== iI && (rI.value = iI), void 0 !== pI && (rI.parent = pI), rI
      }))
    }

    function DI(II) {
      return II.edges().map((JI => {
        let iI = II.edge(JI),
          pI = {
            v: JI.v,
            w: JI.w
          };
        return void 0 !== JI.name && (pI.name = JI.name), void 0 !== iI && (pI.value = iI), pI
      }))
    }

    function LI(II) {
      let JI = new wI(II.options);
      return void 0 !== II.value && JI.setGraph(II.value), II.nodes.forEach((II => {
        JI.setNode(II.v, II.value), II.parent && JI.setParent(II.v, II.parent)
      })), II.edges.forEach((II => {
        JI.setEdge({
          v: II.v,
          w: II.w,
          name: II.name
        }, II.value)
      })), JI
    }
    gI({}, {
      read: () => LI,
      write: () => eI
    });
    var XI = {};
    gI(XI, {
      CycleException: () => AI,
      bellmanFord: () => qI,
      components: () => hI,
      dijkstra: () => yI,
      dijkstraAll: () => cI,
      findCycles: () => CI,
      floydWarshall: () => NI,
      isAcyclic: () => bI,
      postorder: () => oI,
      preorder: () => fI,
      prim: () => sI,
      shortestPaths: () => tI,
      tarjan: () => nI,
      topsort: () => VI
    });
    var HI = () => 1;

    function qI(II, JI, iI, pI) {
      return function(II, JI, iI, pI) {
        let rI, mI = {},
          EI = 0,
          gI = II.nodes(),
          wI = function(II) {
            let JI = mI[II.v],
              pI = mI[II.w];
            if (!JI || !pI) return;
            let EI = iI(II);
            JI.distance + EI < pI.distance && (mI[II.w] = {
              distance: JI.distance + EI,
              predecessor: II.v
            }, rI = !0)
          },
          MI = function() {
            gI.forEach((function(II) {
              pI(II).forEach((function(JI) {
                let iI = JI.v === II ? JI.v : JI.w,
                  pI = iI === JI.v ? JI.w : JI.v;
                wI({
                  v: iI,
                  w: pI
                })
              }))
            }))
          };
        gI.forEach((function(II) {
          let iI = II === JI ? 0 : Number.POSITIVE_INFINITY;
          mI[II] = {
            distance: iI,
            predecessor: ""
          }
        }));
        let uI = gI.length;
        for (let xI = 1; xI < uI && (rI = !1, EI++, MI(), rI); xI++);
        if (EI === uI - 1 && (rI = !1, MI(), rI)) throw new Error("The graph contains a negative weight cycle");
        return mI
      }(II, String(JI), iI || HI, pI || function(JI) {
        var iI;
        return null != (iI = II.outEdges(JI)) ? iI : []
      })
    }

    function hI(II) {
      let JI, iI = {},
        pI = [];

      function rI(pI) {
        var mI, EI;
        pI in iI || (iI[pI] = !0, JI.push(pI), null == (mI = II.successors(pI)) || mI.forEach(rI), null == (EI = II.predecessors(pI)) || EI.forEach(rI))
      }
      return II.nodes().forEach((function(II) {
        JI = [], rI(II), JI.length && pI.push(JI)
      })), pI
    }
    var ZI = class {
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
          let JI = this._keyIndices[II];
          if (void 0 !== JI) return this._arr[JI].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(II, JI) {
          let iI = this._keyIndices,
            pI = String(II);
          if (!(pI in iI)) {
            let II = this._arr,
              rI = II.length;
            return iI[pI] = rI, II.push({
              key: pI,
              priority: JI
            }), this._decrease(rI), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let II = this._arr.pop();
          return delete this._keyIndices[II.key], this._heapify(0), II.key
        }
        decrease(II, JI) {
          let iI = this._keyIndices[II];
          if (void 0 === iI) throw new Error(`Key not found: ${II}`);
          let pI = this._arr[iI].priority;
          if (JI > pI) throw new Error(`New priority is greater than current priority. Key: ${II} Old: ${pI} New: ${JI}`);
          this._arr[iI].priority = JI, this._decrease(iI)
        }
        _heapify(II) {
          let JI = this._arr,
            iI = 2 * II,
            pI = iI + 1,
            rI = II;
          iI < JI.length && (rI = JI[iI].priority < JI[rI].priority ? iI : rI, pI < JI.length && (rI = JI[pI].priority < JI[rI].priority ? pI : rI), rI !== II && (this._swap(II, rI), this._heapify(rI)))
        }
        _decrease(II) {
          let JI, iI = this._arr,
            pI = iI[II].priority;
          for (; 0 !== II && (JI = II >> 1, !(iI[JI].priority < pI));) this._swap(II, JI), II = JI
        }
        _swap(II, JI) {
          let iI = this._arr,
            pI = this._keyIndices,
            rI = iI[II],
            mI = iI[JI];
          iI[II] = mI, iI[JI] = rI, pI[mI.key] = II, pI[rI.key] = JI
        }
      },
      KI = () => 1;

    function yI(II, JI, iI, pI) {
      return function(II, JI, iI, pI) {
        let rI, mI, EI = {},
          gI = new ZI,
          wI = function(II) {
            let JI = II.v !== rI ? II.v : II.w,
              pI = EI[JI];
            if (!pI) return;
            let wI = iI(II),
              MI = mI.distance + wI;
            if (wI < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + II + " Weight: " + wI);
            MI < pI.distance && (pI.distance = MI, pI.predecessor = rI, gI.decrease(JI, MI))
          };
        for (II.nodes().forEach((function(II) {
            let iI = II === JI ? 0 : Number.POSITIVE_INFINITY;
            EI[II] = {
              distance: iI,
              predecessor: ""
            }, gI.add(II, iI)
          })); gI.size() > 0;) {
          rI = gI.removeMin();
          let II = EI[rI];
          if (!II || II.distance === Number.POSITIVE_INFINITY) break;
          mI = II, pI(rI).forEach(wI)
        }
        return EI
      }(II, String(JI), iI || KI, pI || function(JI) {
        var iI;
        return null != (iI = II.outEdges(JI)) ? iI : []
      })
    }

    function cI(II, JI, iI) {
      return II.nodes().reduce((function(pI, rI) {
        return pI[rI] = yI(II, rI, JI, iI), pI
      }), {})
    }

    function nI(II) {
      let JI = 0,
        iI = [],
        pI = {},
        rI = [];

      function mI(EI) {
        var gI;
        let wI = pI[EI] = {
          onStack: !0,
          lowlink: JI,
          index: JI++
        };
        if (iI.push(EI), null == (gI = II.successors(EI)) || gI.forEach((function(II) {
            if (II in pI) {
              let JI = pI[II];
              null != JI && JI.onStack && (wI.lowlink = Math.min(wI.lowlink, JI.index))
            } else {
              mI(II);
              let JI = pI[II];
              JI && (wI.lowlink = Math.min(wI.lowlink, JI.lowlink))
            }
          })), wI.lowlink === wI.index) {
          let II, JI = [];
          do {
            II = iI.pop();
            let rI = pI[II];
            rI && (rI.onStack = !1), JI.push(II)
          } while (EI !== II);
          rI.push(JI)
        }
      }
      return II.nodes().forEach((function(II) {
        II in pI || mI(II)
      })), rI
    }

    function CI(II) {
      return nI(II).filter((function(JI) {
        var iI;
        let pI = JI[0];
        return !!pI && (JI.length > 1 || 1 === JI.length && (null != (iI = II.outEdges(pI, pI)) ? iI : []).length > 0)
      }))
    }
    var FI = () => 1;

    function NI(II, JI, iI) {
      return function(II, JI, iI) {
        let pI = {},
          rI = II.nodes();
        return rI.forEach((function(II) {
          let mI = {};
          pI[II] = mI, mI[II] = {
            distance: 0,
            predecessor: ""
          }, rI.forEach((function(JI) {
            II !== JI && (mI[JI] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), iI(II).forEach((function(iI) {
            let pI = iI.v === II ? iI.w : iI.v,
              rI = JI(iI);
            mI[pI] = {
              distance: rI,
              predecessor: II
            }
          }))
        })), rI.forEach((function(II) {
          let JI = pI[II];
          JI && rI.forEach((function(iI) {
            let mI = pI[iI];
            mI && rI.forEach((function(iI) {
              let pI = mI[II],
                rI = JI[iI],
                EI = mI[iI];
              if (pI && rI && EI) {
                let II = pI.distance + rI.distance;
                II < EI.distance && (EI.distance = II, EI.predecessor = rI.predecessor)
              }
            }))
          }))
        })), pI
      }(II, JI || FI, iI || function(JI) {
        var iI;
        return null != (iI = II.outEdges(JI)) ? iI : []
      })
    }
    var AI = class extends Error {
      constructor(II) {
        super(II), this.name = "CycleException"
      }
    };

    function VI(II) {
      let JI = {},
        iI = {},
        pI = [];
      if (II.sinks().forEach((function rI(mI) {
          var EI;
          if (mI in iI) throw new AI;
          mI in JI || (iI[mI] = !0, JI[mI] = !0, null == (EI = II.predecessors(mI)) || EI.forEach(rI), delete iI[mI], pI.push(mI))
        })), Object.keys(JI).length !== II.nodeCount()) throw new AI;
      return pI
    }

    function bI(II) {
      try {
        VI(II)
      } catch (JI) {
        if (JI instanceof AI) return !1;
        throw JI
      }
      return !0
    }

    function WI(II, JI, iI, pI, rI) {
      Array.isArray(JI) || (JI = [JI]);
      let mI = JI => {
          var iI;
          return null != (iI = II.isDirected() ? II.successors(JI) : II.neighbors(JI)) ? iI : []
        },
        EI = {};
      return JI.forEach((function(JI) {
        if (!II.hasNode(JI)) throw new Error("Graph does not have node: " + JI);
        rI = GI(II, JI, "post" === iI, EI, mI, pI, rI)
      })), rI
    }

    function GI(II, JI, iI, pI, rI, mI, EI) {
      return JI in pI || (pI[JI] = !0, iI || (EI = mI(EI, JI)), rI(JI).forEach((function(JI) {
        EI = GI(II, JI, iI, pI, rI, mI, EI)
      })), iI && (EI = mI(EI, JI))), EI
    }

    function jI(II, JI, iI) {
      return WI(II, JI, iI, (function(II, JI) {
        return II.push(JI), II
      }), [])
    }

    function oI(II, JI) {
      return jI(II, JI, "post")
    }

    function fI(II, JI) {
      return jI(II, JI, "pre")
    }

    function sI(II, JI) {
      var iI;
      let pI, rI = new wI,
        mI = {},
        EI = new ZI;

      function gI(II) {
        let iI = II.v === pI ? II.w : II.v,
          rI = EI.priority(iI);
        if (void 0 !== rI) {
          let gI = JI(II);
          gI < rI && (mI[iI] = pI, EI.decrease(iI, gI))
        }
      }
      if (0 === II.nodeCount()) return rI;
      II.nodes().forEach((function(II) {
        EI.add(II, Number.POSITIVE_INFINITY), rI.setNode(II)
      }));
      let MI = II.nodes()[0];
      void 0 !== MI && EI.decrease(MI, 0);
      let uI = !1;
      for (; EI.size() > 0;) {
        if (pI = EI.removeMin(), pI in mI) rI.setEdge(pI, mI[pI]);
        else {
          if (uI) throw new Error("Input graph is not connected: " + II);
          uI = !0
        }
        null == (iI = II.nodeEdges(pI)) || iI.forEach(gI)
      }
      return rI
    }

    function tI(II, JI, iI, pI) {
      return function(II, JI, iI, pI) {
        if (void 0 === iI) return yI(II, JI, iI, pI);
        let rI = !1,
          mI = II.nodes();
        for (let EI = 0; EI < mI.length; EI++) {
          let gI = mI[EI];
          if (void 0 === gI) continue;
          let wI = pI(gI);
          for (let II = 0; II < wI.length; II++) {
            let JI = wI[II];
            if (!JI) continue;
            let pI = JI.v === gI ? JI.v : JI.w;
            iI({
              v: pI,
              w: pI === JI.v ? JI.w : JI.v
            }) < 0 && (rI = !0)
          }
          if (rI) return qI(II, JI, iI, pI)
        }
        return yI(II, JI, iI, pI)
      }(II, JI, iI, null != pI ? pI : JI => {
        var iI;
        return null != (iI = II.outEdges(JI)) ? iI : []
      })
    }
    var SI = wI;

    function TI(II, JI, iI, pI) {
      let rI = pI;
      for (; II.hasNode(rI);) rI = BI(pI);
      return iI.dummy = JI, II.setNode(rI, iI), rI
    }

    function dI(II) {
      let JI = new SI({
        multigraph: II.isMultigraph()
      }).setGraph(II.graph());
      return II.nodes().forEach((iI => {
        II.children(iI).length || JI.setNode(iI, II.node(iI))
      })), II.edges().forEach((iI => {
        JI.setEdge(iI, II.edge(iI))
      })), JI
    }

    function aI(II, JI) {
      let iI, pI, rI = II.x,
        mI = II.y,
        EI = JI.x - rI,
        gI = JI.y - mI,
        wI = II.width / 2,
        MI = II.height / 2;
      if (!EI && !gI) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(gI) * wI > Math.abs(EI) * MI ? (gI < 0 && (MI = -MI), iI = MI * EI / gI, pI = MI) : (EI < 0 && (wI = -wI), iI = wI, pI = wI * gI / EI), {
        x: rI + iI,
        y: mI + pI
      }
    }

    function OI(II) {
      let JI = IJ(UI(II) + 1).map((() => []));
      return II.nodes().forEach((iI => {
        let pI = II.node(iI),
          rI = pI.rank;
        void 0 !== rI && (JI[rI] || (JI[rI] = []), JI[rI][pI.order] = iI)
      })), JI
    }

    function YI(II, JI, iI, pI) {
      let rI = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (rI.rank = iI, rI.order = pI), TI(II, "border", rI, JI)
    }
    var RI = 65535;

    function QI(II, JI) {
      if (JI.length > RI) {
        let iI = function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RI,
            iI = [];
          for (let pI = 0; pI < II.length; pI += JI) {
            let rI = II.slice(pI, pI + JI);
            iI.push(rI)
          }
          return iI
        }(JI);
        return II(...iI.map((JI => II(...JI))))
      }
      return II(...JI)
    }

    function UI(II) {
      let JI = II.nodes().map((JI => {
        let iI = II.node(JI).rank;
        return void 0 === iI ? Number.MIN_VALUE : iI
      }));
      return QI(Math.max, JI)
    }

    function lI(II, JI) {
      let iI = Date.now();
      try {
        return JI()
      } finally {
        console.log(II + " time: " + (Date.now() - iI) + "ms")
      }
    }

    function vI(II, JI) {
      return JI()
    }
    var zI = 0;

    function BI(II) {
      return II + "" + ++zI
    }

    function IJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == JI && (JI = II, II = 0);
      let pI = II => II < JI;
      iI < 0 && (pI = II => JI < II);
      let rI = [];
      for (let mI = II; pI(mI); mI += iI) rI.push(mI);
      return rI
    }

    function JJ(II, JI) {
      let iI = {};
      for (let pI of JI) void 0 !== II[pI] && (iI[pI] = II[pI]);
      return iI
    }

    function iJ(II, JI) {
      let iI;
      return iI = "string" == typeof JI ? II => II[JI] : JI, Object.entries(II).reduce(((II, JI) => {
        let [pI, rI] = JI;
        return II[pI] = iI(rI, pI), II
      }), {})
    }
    var pJ = "\0";

    function rJ(II, JI, iI) {
      var pI, rI, mI, EI, gI, wI;
      if (!(II && JI && iI && "edge" === JI.dummy && "edge" === iI.dummy && JI.edgeObj && iI.edgeObj && II[JI.edgeObj.v] && II[iI.edgeObj.v] && II[JI.edgeObj.w] && II[iI.edgeObj.w])) return 0;
      let MI = !0;
      JI.edgeObj.w === iI.edgeObj.w && (MI = !1);
      let uI = MI ? null != (rI = null == (pI = II[JI.edgeObj.v]) ? void 0 : pI.rank) ? rI : NaN : null != (EI = null == (mI = II[JI.edgeObj.w]) ? void 0 : mI.rank) ? EI : NaN,
        xI = Object.entries(II).find((II => {
          var iI, pI;
          return (null == (iI = II[1].edgeObj) ? void 0 : iI.v) === JI.edgeObj.v && (null == (pI = II[1].edgeObj) ? void 0 : pI.w) === JI.edgeObj.w && II[1].rank === uI
        })),
        kI = Object.entries(II).find((II => {
          var JI, pI;
          return (null == (JI = II[1].edgeObj) ? void 0 : JI.v) === iI.edgeObj.v && (null == (pI = II[1].edgeObj) ? void 0 : pI.w) === iI.edgeObj.w && II[1].rank === uI
        }));
      if (!xI || !kI) return 0;
      let eI = null != (gI = xI[1].order) ? gI : NaN,
        PI = null != (wI = kI[1].order) ? wI : NaN;
      return isNaN(eI - PI) ? 0 : eI - PI
    }
    var mJ = "3.1.1";

    function EJ(II) {
      II._prev._next = II._next, II._next._prev = II._prev, delete II._next, delete II._prev
    }

    function gJ(II, JI) {
      if ("_next" !== II && "_prev" !== II) return JI
    }
    var wJ = class {
        constructor() {
          rI(this, "_sentinel");
          let II = {};
          II._next = II._prev = II, this._sentinel = II
        }
        dequeue() {
          let II = this._sentinel,
            JI = II._prev;
          if (JI !== II) return EJ(JI), JI
        }
        enqueue(II) {
          let JI = this._sentinel;
          II._prev && II._next && EJ(II), II._next = JI._next, JI._next._prev = II, JI._next = II, II._prev = JI
        }
        toString() {
          let II = [],
            JI = this._sentinel,
            iI = JI._prev;
          for (; iI !== JI;) II.push(JSON.stringify(iI, gJ)), iI = iI._prev;
          return "[" + II.join(", ") + "]"
        }
      },
      MJ = () => 1;

    function uJ(II, JI) {
      if (II.nodeCount() <= 1) return [];
      let iI = function(II, JI) {
        let iI = new SI,
          pI = 0,
          rI = 0;
        II.nodes().forEach((II => {
          iI.setNode(II, {
            v: II,
            in: 0,
            out: 0
          })
        })), II.edges().forEach((II => {
          let mI = iI.edge(II.v, II.w) || 0,
            EI = JI(II),
            gI = mI + EI;
          iI.setEdge(II.v, II.w, gI);
          let wI = iI.node(II.v),
            MI = iI.node(II.w);
          rI = Math.max(rI, wI.out += EI), pI = Math.max(pI, MI.in += EI)
        }));
        let mI = function(II) {
            let JI = [];
            for (let iI = 0; iI < II; iI++) JI.push(iI);
            return JI
          }(rI + pI + 3).map((() => new wJ)),
          EI = pI + 1;
        return iI.nodes().forEach((II => {
          kJ(mI, EI, iI.node(II))
        })), {
          graph: iI,
          buckets: mI,
          zeroIdx: EI
        }
      }(II, JI || MJ);
      return function(II, JI, iI) {
        var pI;
        let rI, mI = [],
          EI = JI[JI.length - 1],
          gI = JI[0];
        for (; II.nodeCount();) {
          for (; rI = gI.dequeue();) xJ(II, JI, iI, rI);
          for (; rI = EI.dequeue();) xJ(II, JI, iI, rI);
          if (II.nodeCount())
            for (let EI = JI.length - 2; EI > 0; --EI)
              if (rI = null == (pI = JI[EI]) ? void 0 : pI.dequeue(), rI) {
                mI = mI.concat(xJ(II, JI, iI, rI, !0) || []);
                break
              }
        }
        return mI
      }(iI.graph, iI.buckets, iI.zeroIdx).flatMap((JI => II.outEdges(JI.v, JI.w) || []))
    }

    function xJ(II, JI, iI, pI, rI) {
      let mI = [],
        EI = rI ? mI : void 0;
      return (II.inEdges(pI.v) || []).forEach((pI => {
        let EI = II.edge(pI),
          gI = II.node(pI.v);
        rI && mI.push({
          v: pI.v,
          w: pI.w
        }), gI.out -= EI, kJ(JI, iI, gI)
      })), (II.outEdges(pI.v) || []).forEach((pI => {
        let rI = II.edge(pI),
          mI = pI.w,
          EI = II.node(mI);
        EI.in -= rI, kJ(JI, iI, EI)
      })), II.removeNode(pI.v), EI
    }

    function kJ(II, JI, iI) {
      var pI, rI, mI;
      iI.out ? iI.in ? null == (mI = II[iI.out - iI.in + JI]) || mI.enqueue(iI) : null == (rI = II[II.length - 1]) || rI.enqueue(iI) : null == (pI = II[0]) || pI.enqueue(iI)
    }

    function eJ(II, JI) {
      var iI;
      ("greedy" === II.graph().acyclicer ? uJ(II, (iI = II, II => iI.edge(II).weight)) : function(II, JI) {
        let iI = [],
          pI = {},
          rI = {};

        function mI(JI) {
          Object.hasOwn(rI, JI) || (rI[JI] = !0, pI[JI] = !0, II.outEdges(JI).forEach((II => {
            Object.hasOwn(pI, II.w) ? iI.push(II) : mI(II.w)
          })), delete pI[JI])
        }

        function EI(mI) {
          var gI;
          Object.hasOwn(rI, mI) || (rI[mI] = !0, pI[mI] = !0, null == (gI = II.outEdges(mI)) || gI.forEach((rI => {
            var gI, wI;
            Object.hasOwn(pI, rI.w) || (null == (gI = JI.node(mI)) ? void 0 : gI.rank) > (null == (wI = JI.node(rI.w)) ? void 0 : wI.rank) && function(II, JI, iI) {
              let pI = new Set;

              function rI(JI) {
                var mI;
                if (II.sources().includes(JI)) return !0;
                pI.add(JI);
                for (let EI of null != (mI = II.inEdges(JI)) ? mI : [])
                  if ((EI.v !== iI.v || EI.w !== iI.w) && !pI.has(EI.v) && rI(EI.v)) return !0;
                return !1
              }
              return rI(JI)
            }(II, rI.w, rI) ? iI.push(rI) : EI(rI.w)
          })), delete pI[mI])
        }
        let gI = mI;
        return JI && "function" == typeof JI.node && (gI = EI), II.sources().forEach(gI), II.nodes().forEach(gI), iI
      }(II, null != JI ? JI : null)).forEach((JI => {
        let iI = II.edge(JI);
        II.removeEdge(JI), iI.forwardName = JI.name, iI.reversed = !0, II.setEdge(JI.w, JI.v, iI, BI("rev"))
      }))
    }

    function PJ(II) {
      II.graph().dummyChains = [], II.edges().forEach((JI => function(II, JI) {
        let iI, pI, rI, mI = JI.v,
          EI = II.node(mI).rank,
          gI = JI.w,
          wI = II.node(gI).rank,
          MI = JI.name,
          uI = II.edge(JI),
          xI = uI.labelRank;
        if (wI === EI + 1) return;
        for (II.removeEdge(JI), rI = 0, ++EI; EI < wI; ++rI, ++EI) uI.points = [], pI = {
          width: 0,
          height: 0,
          edgeLabel: uI,
          edgeObj: JI,
          rank: EI
        }, iI = TI(II, "edge", pI, "_d"), EI === xI && (pI.width = uI.width, pI.height = uI.height, pI.dummy = "edge-label", pI.labelpos = uI.labelpos), II.setEdge(mI, iI, {
          weight: uI.weight
        }, MI), 0 === rI && II.graph().dummyChains.push(iI), mI = iI;
        II.setEdge(mI, gI, {
          weight: uI.weight
        }, MI)
      }(II, JI)))
    }

    function DJ(II) {
      let JI = {};
      II.sources().forEach((function iI(pI) {
        let rI = II.node(pI);
        if (Object.hasOwn(JI, pI)) return rI.rank;
        JI[pI] = !0;
        let mI = II.outEdges(pI),
          EI = mI ? mI.map((JI => null == JI ? Number.POSITIVE_INFINITY : iI(JI.w) - II.edge(JI).minlen)) : [],
          gI = QI(Math.min, EI);
        return gI === Number.POSITIVE_INFINITY && (gI = 0), rI.rank = gI
      }))
    }

    function LJ(II, JI) {
      return II.node(JI.w).rank - II.node(JI.v).rank - II.edge(JI).minlen
    }
    var XJ = function(II) {
      let JI = new SI({
          directed: !1
        }),
        iI = II.nodes();
      if (0 === iI.length) throw new Error("Graph must have at least one node");
      let pI, rI, mI = iI[0],
        EI = II.nodeCount();
      for (JI.setNode(mI, {}); HJ(JI, II) < EI && (pI = qJ(JI, II), pI);) rI = JI.hasNode(pI.v) ? LJ(II, pI) : -LJ(II, pI), hJ(JI, II, rI);
      return JI
    };

    function HJ(II, JI) {
      return II.nodes().forEach((function iI(pI) {
        let rI = JI.nodeEdges(pI);
        rI && rI.forEach((rI => {
          let mI = rI.v,
            EI = pI === mI ? rI.w : mI;
          !II.hasNode(EI) && !LJ(JI, rI) && (II.setNode(EI, {}), II.setEdge(pI, EI, {}), iI(EI))
        }))
      })), II.nodeCount()
    }

    function qJ(II, JI) {
      return JI.edges().reduce(((iI, pI) => {
        let rI = Number.POSITIVE_INFINITY;
        return II.hasNode(pI.v) !== II.hasNode(pI.w) && (rI = LJ(JI, pI)), rI < iI[0] ? [rI, pI] : iI
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function hJ(II, JI, iI) {
      II.nodes().forEach((II => JI.node(II).rank += iI))
    }
    var {
      preorder: ZJ,
      postorder: KJ
    } = XI, yJ = cJ;

    function cJ(II) {
      II = function(II) {
        let JI = (new SI).setGraph(II.graph());
        return II.nodes().forEach((iI => JI.setNode(iI, II.node(iI)))), II.edges().forEach((iI => {
          let pI = JI.edge(iI.v, iI.w) || {
              weight: 0,
              minlen: 1
            },
            rI = II.edge(iI);
          JI.setEdge(iI.v, iI.w, {
            weight: pI.weight + rI.weight,
            minlen: Math.max(pI.minlen, rI.minlen)
          })
        })), JI
      }(II), DJ(II);
      let JI, iI, pI = XJ(II);
      for (FJ(pI), nJ(pI, II); JI = AJ(pI);) iI = VJ(pI, II, JI), bJ(pI, II, JI, iI)
    }

    function nJ(II, JI) {
      let iI = KJ(II, II.nodes());
      iI = iI.slice(0, iI.length - 1), iI.forEach((iI => function(II, JI, iI) {
        let pI = II.node(iI).parent,
          rI = II.edge(iI, pI);
        rI.cutvalue = CJ(II, JI, iI)
      }(II, JI, iI)))
    }

    function CJ(II, JI, iI) {
      let pI = II.node(iI).parent,
        rI = !0,
        mI = JI.edge(iI, pI),
        EI = 0;
      mI || (rI = !1, mI = JI.edge(pI, iI)), EI = mI.weight;
      let gI = JI.nodeEdges(iI);
      return gI && gI.forEach((mI => {
        let gI = mI.v === iI,
          wI = gI ? mI.w : mI.v;
        if (wI !== pI) {
          let pI = gI === rI,
            MI = JI.edge(mI).weight;
          if (EI += pI ? MI : -MI, function(II, JI, iI) {
              return II.hasEdge(JI, iI)
            }(II, iI, wI)) {
            let JI = II.edge(iI, wI).cutvalue;
            EI += pI ? -JI : JI
          }
        }
      })), EI
    }

    function FJ(II, JI) {
      arguments.length < 2 && (JI = II.nodes()[0]), NJ(II, {}, 1, JI)
    }

    function NJ(II, JI, iI, pI, rI) {
      let mI = iI,
        EI = II.node(pI);
      JI[pI] = !0;
      let gI = II.neighbors(pI);
      return gI && gI.forEach((rI => {
        Object.hasOwn(JI, rI) || (iI = NJ(II, JI, iI, rI, pI))
      })), EI.low = mI, EI.lim = iI++, rI ? EI.parent = rI : delete EI.parent, iI
    }

    function AJ(II) {
      return II.edges().find((JI => II.edge(JI).cutvalue < 0))
    }

    function VJ(II, JI, iI) {
      let pI = iI.v,
        rI = iI.w;
      JI.hasEdge(pI, rI) || (pI = iI.w, rI = iI.v);
      let mI = II.node(pI),
        EI = II.node(rI),
        gI = mI,
        wI = !1;
      return mI.lim > EI.lim && (gI = EI, wI = !0), JI.edges().filter((JI => wI === WJ(II, II.node(JI.v), gI) && wI !== WJ(II, II.node(JI.w), gI))).reduce(((II, iI) => LJ(JI, iI) < LJ(JI, II) ? iI : II))
    }

    function bJ(II, JI, iI, pI) {
      let rI = iI.v,
        mI = iI.w;
      II.removeEdge(rI, mI), II.setEdge(pI.v, pI.w, {}), FJ(II), nJ(II, JI),
        function(II, JI) {
          let iI = II.nodes().find((JI => !II.node(JI).parent));
          if (!iI) return;
          let pI = ZJ(II, [iI]);
          pI = pI.slice(1), pI.forEach((iI => {
            let pI = II.node(iI).parent,
              rI = JI.edge(iI, pI),
              mI = !1;
            rI || (rI = JI.edge(pI, iI), mI = !0), JI.node(iI).rank = JI.node(pI).rank + (mI ? rI.minlen : -rI.minlen)
          }))
        }(II, JI)
    }

    function WJ(II, JI, iI) {
      return iI.low <= JI.lim && JI.lim <= iI.lim
    }
    cJ.initLowLimValues = FJ, cJ.initCutValues = nJ, cJ.calcCutValue = CJ, cJ.leaveEdge = AJ, cJ.enterEdge = VJ, cJ.exchangeEdges = bJ;
    var GJ = function(II) {
      let JI = II.graph().ranker;
      if ("function" == typeof JI) return JI(II);
      switch (JI) {
        case "network-simplex":
        default:
          oJ(II);
          break;
        case "tight-tree":
          ! function(II) {
            DJ(II), XJ(II)
          }(II);
          break;
        case "longest-path":
          jJ(II);
        case "none":
      }
    };
    var jJ = DJ;

    function oJ(II) {
      yJ(II)
    }
    var fJ = function(II) {
      let JI = function(II) {
          let JI = {},
            iI = 0;

          function pI(rI) {
            let mI = iI;
            II.children(rI).forEach(pI), JI[rI] = {
              low: mI,
              lim: iI++
            }
          }
          return II.children(pJ).forEach(pI), JI
        }(II),
        iI = II.graph();
      if (!Array.isArray(iI.dummyChains)) return;
      iI.dummyChains.forEach((iI => {
        let pI = II.node(iI),
          rI = pI.edgeObj,
          mI = function(II, JI, iI, pI) {
            let rI, mI = [],
              EI = [],
              gI = Math.min(JI[iI].low, JI[pI].low),
              wI = Math.max(JI[iI].lim, JI[pI].lim);
            rI = iI;
            do {
              rI = II.parent(rI), mI.push(rI)
            } while (rI && (JI[rI].low > gI || wI > JI[rI].lim));
            let MI = rI,
              uI = pI;
            for (;
              (uI = II.parent(uI)) !== MI;) EI.push(uI);
            return {
              path: mI.concat(EI.reverse()),
              lca: MI
            }
          }(II, JI, rI.v, rI.w),
          EI = mI.path,
          gI = mI.lca,
          wI = 0,
          MI = EI[wI],
          uI = !0;
        for (; iI !== rI.w;) {
          if (pI = II.node(iI), uI) {
            for (;
              (MI = EI[wI]) !== gI && II.node(MI).maxRank < pI.rank;) wI++;
            MI === gI && (uI = !1)
          }
          if (!uI) {
            for (; wI < EI.length - 1 && II.node(EI[wI + 1]).minRank <= pI.rank;) wI++;
            MI = EI[wI]
          }
          void 0 !== MI && II.setParent(iI, MI), iI = II.successors(iI)[0]
        }
      }))
    };

    function sJ(II) {
      let JI = TI(II, "root", {}, "_root"),
        iI = function(II) {
          let JI = {};

          function iI(pI, rI) {
            let mI = II.children(pI);
            mI && mI.length && mI.forEach((II => iI(II, rI + 1))), JI[pI] = rI
          }
          return II.children(pJ).forEach((II => iI(II, 1))), JI
        }(II),
        pI = Object.values(iI),
        rI = QI(Math.max, pI) - 1,
        mI = 2 * rI + 1;
      II.graph().nestingRoot = JI, II.edges().forEach((JI => II.edge(JI).minlen *= mI));
      let EI = function(II) {
        return II.edges().reduce(((JI, iI) => JI + II.edge(iI).weight), 0)
      }(II) + 1;
      II.children(pJ).forEach((pI => {
        tJ(II, JI, mI, EI, rI, iI, pI)
      })), II.graph().nodeRankFactor = mI
    }

    function tJ(II, JI, iI, pI, rI, mI, EI) {
      var gI;
      let wI = II.children(EI);
      if (!wI.length) return void(EI !== JI && II.setEdge(JI, EI, {
        weight: 0,
        minlen: iI
      }));
      let MI = YI(II, "_bt"),
        uI = YI(II, "_bb"),
        xI = II.node(EI);
      II.setParent(MI, EI), xI.borderTop = MI, II.setParent(uI, EI), xI.borderBottom = uI, wI.forEach((gI => {
        var wI;
        tJ(II, JI, iI, pI, rI, mI, gI);
        let xI = II.node(gI),
          kI = xI.borderTop ? xI.borderTop : gI,
          eI = xI.borderBottom ? xI.borderBottom : gI,
          PI = xI.borderTop ? pI : 2 * pI,
          DI = kI !== eI ? 1 : rI - (null != (wI = mI[EI]) ? wI : 0) + 1;
        II.setEdge(MI, kI, {
          weight: PI,
          minlen: DI,
          nestingEdge: !0
        }), II.setEdge(eI, uI, {
          weight: PI,
          minlen: DI,
          nestingEdge: !0
        })
      })), II.parent(EI) || II.setEdge(JI, MI, {
        weight: 0,
        minlen: rI + (null != (gI = mI[EI]) ? gI : 0)
      })
    }
    var SJ = function(II) {
      II.children(pJ).forEach((function JI(iI) {
        let pI = II.children(iI),
          rI = II.node(iI);
        if (pI.length && pI.forEach(JI), rI && Object.hasOwn(rI, "minRank")) {
          rI.borderLeft = [], rI.borderRight = [];
          for (let JI = rI.minRank, pI = rI.maxRank + 1; JI < pI; ++JI) TJ(II, "borderLeft", "_bl", iI, rI, JI), TJ(II, "borderRight", "_br", iI, rI, JI)
        }
      }))
    };

    function TJ(II, JI, iI, pI, rI, mI) {
      let EI = {
          width: 0,
          height: 0,
          rank: mI,
          borderType: JI
        },
        gI = rI[JI][mI - 1],
        wI = TI(II, "border", EI, iI);
      rI[JI][mI] = wI, II.setParent(wI, pI), gI && II.setEdge(gI, wI, {
        weight: 1
      })
    }

    function dJ(II) {
      var JI;
      let iI = null == (JI = II.graph().rankdir) ? void 0 : JI.toLowerCase();
      ("bt" === iI || "rl" === iI) && function(II) {
        II.nodes().forEach((JI => YJ(II.node(JI)))), II.edges().forEach((JI => {
          var iI;
          let pI = II.edge(JI);
          null == (iI = pI.points) || iI.forEach(YJ), Object.hasOwn(pI, "y") && YJ(pI)
        }))
      }(II), ("lr" === iI || "rl" === iI) && (function(II) {
        II.nodes().forEach((JI => RJ(II.node(JI)))), II.edges().forEach((JI => {
          var iI;
          let pI = II.edge(JI);
          null == (iI = pI.points) || iI.forEach(RJ), Object.hasOwn(pI, "x") && RJ(pI)
        }))
      }(II), aJ(II))
    }

    function aJ(II) {
      II.nodes().forEach((JI => OJ(II.node(JI)))), II.edges().forEach((JI => OJ(II.edge(JI))))
    }

    function OJ(II) {
      let JI = II.width;
      II.width = II.height, II.height = JI
    }

    function YJ(II) {
      II.y = -II.y
    }

    function RJ(II) {
      let JI = II.x;
      II.x = II.y, II.y = JI
    }

    function QJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        iI = {},
        pI = II.nodes().filter((JI => !II.children(JI).length)),
        rI = pI.map((JI => II.node(JI).rank)),
        mI = IJ(QI(Math.max, rI) + 1).map((() => []));
      return pI.sort(((JI, iI) => II.node(JI).rank - II.node(iI).rank)).forEach((function pI(rI) {
        if (iI[rI]) return;
        iI[rI] = !0;
        let EI = II.node(rI);
        mI[EI.rank].push(rI);
        let gI = II.successors(rI);
        gI && [...gI].sort(((iI, pI) => function(iI, pI) {
          let rI = II.node(iI),
            mI = II.node(pI);
          return rJ(JI, rI, mI)
        }(iI, pI))).forEach(pI)
      })), mI
    }

    function UJ(II, JI) {
      let iI = 0;
      for (let pI = 1; pI < JI.length; ++pI) iI += lJ(II, JI[pI - 1], JI[pI]);
      return iI
    }

    function lJ(II, JI, iI) {
      let pI = function(II, JI) {
          return II.reduce(((II, iI, pI) => (II[iI] = JI[pI], II)), {})
        }(iI, iI.map(((II, JI) => JI))),
        rI = JI.flatMap((JI => {
          let iI = II.outEdges(JI);
          return iI ? iI.map((JI => ({
            pos: pI[JI.w],
            weight: II.edge(JI).weight
          }))).sort(((II, JI) => II.pos - JI.pos)) : []
        })),
        mI = 1;
      for (; mI < iI.length;) mI <<= 1;
      let EI = 2 * mI - 1;
      mI -= 1;
      let gI = new Array(EI).fill(0),
        wI = 0;
      return rI.forEach((II => {
        let JI = II.pos + mI;
        gI[JI] += II.weight;
        let iI = 0;
        for (; JI > 0;) JI % 2 && (iI += gI[JI + 1]), JI = JI - 1 >> 1, gI[JI] += II.weight;
        wI += II.weight * iI
      })), wI
    }

    function vJ(II, JI) {
      let iI = {};
      return II.forEach(((II, JI) => {
          let pI = {
            indegree: 0,
            in: [],
            out: [],
            vs: [II.v],
            i: JI
          };
          void 0 !== II.barycenter && (pI.barycenter = II.barycenter, pI.weight = II.weight), iI[II.v] = pI
        })), JI.edges().forEach((II => {
          let JI = iI[II.v],
            pI = iI[II.w];
          void 0 !== JI && void 0 !== pI && (pI.indegree++, JI.out.push(pI))
        })),
        function(II) {
          let JI = [];

          function iI(II) {
            return JI => {
              JI.merged || (void 0 === JI.barycenter || void 0 === II.barycenter || JI.barycenter >= II.barycenter) && function(II, JI) {
                let iI = 0,
                  pI = 0;
                II.weight && (iI += II.barycenter * II.weight, pI += II.weight), JI.weight && (iI += JI.barycenter * JI.weight, pI += JI.weight), II.vs = JI.vs.concat(II.vs), II.barycenter = iI / pI, II.weight = pI, II.i = Math.min(JI.i, II.i), JI.merged = !0
              }(II, JI)
            }
          }

          function pI(JI) {
            return iI => {
              iI.in.push(JI), 0 === --iI.indegree && II.push(iI)
            }
          }
          for (; II.length;) {
            let rI = II.pop();
            JI.push(rI), rI.in.reverse().forEach(iI(rI)), rI.out.forEach(pI(rI))
          }
          return JI.filter((II => !II.merged)).map((II => JJ(II, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(iI).filter((II => !II.indegree)))
    }

    function zJ(II, JI, iI, pI, rI) {
      let mI = {},
        EI = null,
        gI = null,
        wI = rI;
      "boolean" == typeof JI ? (wI = JI, mI = {}) : JI && (mI = JI, EI = null != iI ? iI : null, gI = null != pI ? pI : null);
      let MI = function(II, JI) {
          let iI = {
            lhs: [],
            rhs: []
          };
          return II.forEach((II => {
            JI(II) ? iI.lhs.push(II) : iI.rhs.push(II)
          })), iI
        }(II, (II => Object.hasOwn(II, "barycenter"))),
        uI = MI.lhs,
        xI = MI.rhs.sort(((II, JI) => JI.i - II.i)),
        kI = [],
        eI = 0,
        PI = 0,
        DI = 0;
      uI.sort(function(II, JI, iI) {
        return (pI, rI) => {
          if (pI.barycenter < rI.barycenter) return -1;
          if (pI.barycenter > rI.barycenter) return 1;
          if (II && ("string" == typeof pI.vs[0] || "string" == typeof rI.vs[0])) {
            let iI = II.node(pI.vs[0]),
              mI = II.node(rI.vs[0]),
              EI = rJ(JI, iI, mI);
            if (0 !== EI) return EI
          }
          return iI ? rI.i - pI.i : pI.i - rI.i
        }
      }(gI, EI, !!wI));
      for (let [XI, HI] of Object.entries(mI)) {
        let II = uI.findIndex((II => II.vs[0] === XI));
        uI.splice(II + 1, 0, HI)
      }
      DI = BJ(kI, xI, DI), uI.forEach((II => {
        DI += II.vs.length, kI.push(II.vs), eI += II.barycenter * II.weight, PI += II.weight, DI = BJ(kI, xI, DI)
      }));
      let LI = {
        vs: kI.flat(1)
      };
      return PI && (LI.barycenter = eI / PI, LI.weight = PI), LI
    }

    function BJ(II, JI, iI) {
      let pI;
      for (; JI.length && (pI = JI[JI.length - 1]).i <= iI;) JI.pop(), II.push(pI.vs), iI++;
      return iI
    }

    function Ii(II, JI, iI, pI, rI) {
      var mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI;
      let LI = null,
        XI = rI;
      "boolean" == typeof pI ? (XI = pI, LI = null) : void 0 !== pI && (LI = pI);
      let HI = II.children(JI),
        qI = II.node(JI),
        hI = qI ? qI.borderLeft : void 0,
        ZI = qI ? qI.borderRight : void 0,
        KI = {};
      hI && (HI = HI.filter((II => II !== hI && II !== ZI)));
      let yI = function(II) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((JI => {
          let iI = II.inEdges(JI);
          if (!iI || !iI.length) return {
            v: JI
          };
          {
            let pI = iI.reduce(((JI, iI) => {
              let pI = II.edge(iI),
                rI = II.node(iI.v);
              return {
                sum: JI.sum + pI.weight * rI.order,
                weight: JI.weight + pI.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: JI,
              barycenter: pI.sum / pI.weight,
              weight: pI.weight
            }
          }
        }))
      }(II, HI);
      yI.forEach((JI => {
        if (II.children(JI.v).length) {
          let {
            result: pI
          } = Ii(II, JI.v, iI, LI, XI);
          KI[JI.v] = pI, Object.hasOwn(pI, "barycenter") && function(II, JI) {
            void 0 !== II.barycenter ? (II.barycenter = (II.barycenter * II.weight + JI.barycenter * JI.weight) / (II.weight + JI.weight), II.weight += JI.weight) : (II.barycenter = JI.barycenter, II.weight = JI.weight)
          }(JI, pI)
        }
      }));
      let cI = vJ(yI, iI);
      ! function(II, JI) {
        II.forEach((II => {
          II.vs = II.vs.flatMap((II => JI[II] ? JI[II].vs : II))
        }))
      }(cI, KI);
      let nI = {},
        CI = !1;
      for (let NI = 0; NI < cI.length; NI++)
        for (let JI = NI + 1; JI < cI.length; JI++)
          if (cI[NI] && cI[JI] && null != (mI = cI[NI]) && mI.barycenter && null != (EI = cI[JI]) && EI.barycenter && (null == (gI = cI[NI]) ? void 0 : gI.barycenter) === cI[JI].barycenter) {
            let iI = null != (MI = null == (wI = cI[NI]) ? void 0 : wI.vs[0]) ? MI : "",
              pI = null != (xI = null == (uI = cI[JI]) ? void 0 : uI.vs[0]) ? xI : "",
              rI = II.node(iI),
              mI = II.node(pI);
            if ("edge" === rI.dummy && "edge" === mI.dummy && (null == (kI = rI.edgeObj) ? void 0 : kI.v) === (null == (eI = mI.edgeObj) ? void 0 : eI.v) && (null == (PI = rI.edgeObj) ? void 0 : PI.w) === (null == (DI = mI.edgeObj) ? void 0 : DI.w)) {
              if (rI.edgeLabel.reversed) {
                nI[pI] = cI[NI], cI.splice(NI, 1), NI--;
                break
              }
              nI[iI] = cI[JI], cI.splice(JI, 1), JI--
            } else CI = !0
          } let FI = zJ(cI, nI, LI, II, XI);
      if (hI && ZI) {
        FI.vs = [hI, FI.vs, ZI].flat(1);
        let JI = II.predecessors(hI);
        if (JI && JI.length) {
          let iI = II.node(JI[0]),
            pI = II.predecessors(ZI),
            rI = II.node(pI[0]);
          Object.hasOwn(FI, "barycenter") || (FI.barycenter = 0, FI.weight = 0), FI.barycenter = (FI.barycenter * FI.weight + iI.order + rI.order) / (FI.weight + 2), FI.weight += 2
        }
      }
      return Object.defineProperty(FI, "result", {
        value: FI,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(FI, "usedBias", {
        value: CI,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), FI
    }

    function Ji(II, JI, iI, pI) {
      pI || (pI = II.nodes());
      let rI = function(II) {
          let JI;
          for (; II.hasNode(JI = BI("_root")););
          return JI
        }(II),
        mI = new SI({
          compound: !0
        }).setGraph({
          root: rI
        }).setDefaultNodeLabel((JI => II.node(JI)));
      return pI.forEach((pI => {
        let EI = II.node(pI),
          gI = II.parent(pI);
        if (EI.rank === JI || EI.minRank <= JI && JI <= EI.maxRank) {
          mI.setNode(pI), mI.setParent(pI, gI || rI);
          let wI = II[iI](pI);
          wI && wI.forEach((JI => {
            let iI = JI.v === pI ? JI.w : JI.v,
              rI = mI.edge(iI, pI),
              EI = void 0 !== rI ? rI.weight : 0;
            mI.setEdge(iI, pI, {
              weight: II.edge(JI).weight + EI
            })
          })), Object.hasOwn(EI, "minRank") && mI.setNode(pI, {
            borderLeft: EI.borderLeft[JI],
            borderRight: EI.borderRight[JI]
          })
        }
      })), mI
    }

    function ii(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof JI.customOrder) return void JI.customOrder(II, ii);
      let pI = UI(II),
        rI = ri(II, IJ(1, pI + 1), "inEdges"),
        mI = ri(II, IJ(pI - 1, -1, -1), "outEdges"),
        EI = QJ(II, iI);
      if (Ei(II, EI), JI.disableOptimalOrderHeuristic) return;
      let gI, wI = Number.POSITIVE_INFINITY,
        MI = JI.constraints || [];
      for (let uI = 0, xI = 0; xI < 4; ++uI, ++xI) {
        mi(uI % 2 ? rI : mI, uI % 4 >= 2, MI, iI), EI = OI(II);
        let JI = UJ(II, EI);
        JI < wI ? (xI = 0, gI = Object.assign({}, EI), wI = JI) : JI === wI && (gI = structuredClone(EI))
      }
      Ei(II, gI)
    }

    function ri(II, JI, iI) {
      let pI = new Map,
        rI = (II, JI) => {
          pI.has(II) || pI.set(II, []), pI.get(II).push(JI)
        };
      for (let mI of II.nodes()) {
        let JI = II.node(mI);
        if ("number" == typeof JI.rank && rI(JI.rank, mI), "number" == typeof JI.minRank && "number" == typeof JI.maxRank)
          for (let II = JI.minRank; II <= JI.maxRank; II++) II !== JI.rank && rI(II, mI)
      }
      return JI.map((function(JI) {
        return Ji(II, JI, iI, pI.get(JI) || [])
      }))
    }

    function mi(II, JI, iI, pI) {
      let rI = !0,
        mI = new SI;
      II.forEach((function(II) {
        iI.forEach((II => mI.setEdge(II.left, II.right)));
        let EI = II.graph().root,
          {
            result: gI,
            usedBias: wI
          } = Ii(II, EI, mI, pI, rI);
        JI && wI && (rI = !rI), gI.vs.forEach(((JI, iI) => II.node(JI).order = iI)),
          function(II, JI, iI) {
            let pI, rI = {};
            iI.forEach((iI => {
              let mI, EI, gI = II.parent(iI);
              for (; gI;) {
                if (mI = II.parent(gI), mI ? (EI = rI[mI], rI[mI] = gI) : (EI = pI, pI = gI), EI && EI !== gI) return void JI.setEdge(EI, gI);
                gI = mI
              }
            }))
          }(II, mI, gI.vs)
      }))
    }

    function Ei(II, JI) {
      Object.values(JI).forEach((JI => JI.forEach(((JI, iI) => II.node(JI).order = iI))))
    }

    function gi(II, JI, iI) {
      if (JI > iI) {
        let II = JI;
        JI = iI, iI = II
      }
      let pI = II[JI];
      pI || (II[JI] = pI = {}), pI[iI] = !0
    }

    function wi(II, JI, iI) {
      if (JI > iI) {
        let II = JI;
        JI = iI, iI = II
      }
      let pI = II[JI];
      return void 0 !== pI && Object.hasOwn(pI, iI)
    }

    function Mi(II, JI, iI, pI) {
      let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        mI = {},
        EI = function(II, JI, iI, pI) {
          let rI = new SI,
            mI = II.graph(),
            EI = function(II, JI, iI) {
              return (pI, rI, mI) => {
                let EI, gI = pI.node(rI),
                  wI = pI.node(mI),
                  MI = 0;
                if (MI += gI.width / 2, Object.hasOwn(gI, "labelpos")) switch (gI.labelpos.toLowerCase()) {
                  case "l":
                    EI = -gI.width / 2;
                    break;
                  case "r":
                    EI = gI.width / 2
                }
                if (EI && (MI += iI ? EI : -EI), EI = void 0, MI += (gI.dummy ? JI : II) / 2, MI += (wI.dummy ? JI : II) / 2, MI += wI.width / 2, Object.hasOwn(wI, "labelpos")) switch (wI.labelpos.toLowerCase()) {
                  case "l":
                    EI = wI.width / 2;
                    break;
                  case "r":
                    EI = -wI.width / 2
                }
                return EI && (MI += iI ? EI : -EI), MI
              }
            }(mI.nodesep, mI.edgesep, pI);
          return JI.forEach((JI => {
            let pI;
            JI.forEach((JI => {
              let mI = iI[JI];
              if (void 0 !== mI) {
                if (rI.setNode(mI), void 0 !== pI) {
                  let gI = iI[pI];
                  if (void 0 !== gI) {
                    let iI = rI.edge(gI, mI);
                    rI.setEdge(gI, mI, Math.max(EI(II, JI, pI), iI || 0))
                  }
                }
                pI = JI
              }
            }))
          })), rI
        }(II, JI, iI, rI),
        gI = rI ? "borderLeft" : "borderRight";

      function wI(II, JI) {
        let iI = EI.nodes().slice(),
          pI = {},
          rI = iI.pop();
        for (; rI;) {
          if (pI[rI]) II(rI);
          else {
            pI[rI] = !0, iI.push(rI);
            for (let II of JI(rI)) iI.push(II)
          }
          rI = iI.pop()
        }
      }
      return wI((function(II) {
        let JI = EI.inEdges(II);
        mI[II] = JI ? JI.reduce(((II, JI) => {
          var iI;
          let pI = null != (iI = mI[JI.v]) ? iI : 0,
            rI = EI.edge(JI);
          return Math.max(II, pI + (void 0 !== rI ? rI : 0))
        }), 0) : 0
      }), (function(II) {
        return EI.predecessors(II) || []
      })), wI((function(JI) {
        let iI = EI.outEdges(JI),
          pI = Number.POSITIVE_INFINITY;
        iI && (pI = iI.reduce(((II, JI) => {
          let iI = mI[JI.w],
            pI = EI.edge(JI);
          return Math.min(II, (void 0 !== iI ? iI : 0) - (void 0 !== pI ? pI : 0))
        }), Number.POSITIVE_INFINITY));
        let rI = II.node(JI);
        pI !== Number.POSITIVE_INFINITY && rI.borderType !== gI && (mI[JI] = Math.max(void 0 !== mI[JI] ? mI[JI] : 0, pI))
      }), (function(II) {
        return EI.successors(II) || []
      })), Object.keys(pI).forEach((II => {
        var JI;
        let pI = iI[II];
        void 0 !== pI && (mI[II] = null != (JI = mI[pI]) ? JI : 0)
      })), mI
    }

    function ui(II, JI) {
      let iI, pI = OI(II),
        rI = Object.assign(function(II, JI) {
          let iI = {};
          return JI.length && JI.reduce((function(JI, pI) {
            let rI = 0,
              mI = 0,
              EI = JI.length,
              gI = pI[pI.length - 1];
            return pI.forEach(((JI, wI) => {
              let MI = function(II, JI) {
                  if (II.node(JI).dummy) {
                    let iI = II.predecessors(JI);
                    if (iI) return iI.find((JI => II.node(JI).dummy))
                  }
                }(II, JI),
                uI = MI ? II.node(MI).order : EI;
              (MI || JI === gI) && (pI.slice(mI, wI + 1).forEach((JI => {
                let pI = II.predecessors(JI);
                pI && pI.forEach((pI => {
                  let mI = II.node(pI),
                    EI = mI.order;
                  (EI < rI || uI < EI) && (!mI.dummy || !II.node(JI).dummy) && gi(iI, pI, JI)
                }))
              })), mI = wI + 1, rI = uI)
            })), pI
          })), iI
        }(II, pI), function(II, JI) {
          let iI = {};

          function pI(JI, pI, rI, mI, EI) {
            IJ(pI, rI).forEach((pI => {
              let rI = JI[pI];
              if (void 0 !== rI && II.node(rI).dummy) {
                let JI = II.predecessors(rI);
                JI && JI.forEach((JI => {
                  if (void 0 === JI) return;
                  let pI = II.node(JI);
                  pI.dummy && (pI.order < mI || pI.order > EI) && gi(iI, JI, rI)
                }))
              }
            }))
          }
          return JI.length && JI.reduce((function(JI, iI) {
            let rI = -1,
              mI = -1,
              EI = 0;
            return iI.forEach(((gI, wI) => {
              if ("border" === II.node(gI).dummy) {
                let JI = II.predecessors(gI);
                if (JI && JI.length) {
                  let gI = JI[0];
                  if (void 0 === gI) return;
                  mI = II.node(gI).order, pI(iI, EI, wI, rI, mI), EI = wI, rI = mI
                }
              }
              pI(iI, EI, iI.length, mI, JI.length)
            })), iI
          })), iI
        }(II, pI)),
        mI = {};
      ["u", "d"].forEach((EI => {
        iI = "u" === EI ? pI : Object.values(pI).reverse(), ["l", "r"].forEach((pI => {
          "r" === pI && (iI = iI.map((II => Object.values(II).reverse())));
          let gI = function(II, JI, iI, pI, rI) {
              let mI = {},
                EI = {},
                gI = {};
              return JI.forEach((II => {
                II.forEach(((II, JI) => {
                  mI[II] = II, EI[II] = II, gI[II] = JI
                }))
              })), JI.forEach((JI => {
                let wI = -1,
                  MI = -1,
                  uI = !1,
                  xI = JI,
                  kI = JI.findIndex((JI => (null == rI ? void 0 : rI.includes(JI)) || xi(JI, II, rI)));
                kI > 0 && (xI = [JI[kI], ...JI.slice(0, kI), ...JI.slice(kI + 1)], uI = !0), xI.forEach((JI => {
                  var xI;
                  let kI = pI(JI);
                  if (kI && kI.length) {
                    null != rI && rI.includes(JI) && (kI = kI.filter((JI => xi(JI, II, rI))));
                    let pI = kI.sort(((II, JI) => {
                        let iI = gI[II],
                          pI = gI[JI];
                        return (void 0 !== iI ? iI : 0) - (void 0 !== pI ? pI : 0)
                      })),
                      eI = (pI.length - 1) / 2;
                    for (let II = Math.floor(eI), rI = Math.ceil(eI); II <= rI; ++II) {
                      let rI = pI[II];
                      if (void 0 === rI) continue;
                      let kI = gI[rI];
                      if (void 0 !== kI && EI[JI] === JI && wI < kI && gI[rI] !== MI && !wi(iI, JI, rI)) {
                        let II = mI[rI];
                        void 0 !== II && (EI[rI] = JI, EI[JI] = mI[JI] = II, wI = kI, uI && (wI = -1, MI = null != (xI = gI[rI]) ? xI : -1, uI = !1))
                      }
                    }
                  }
                }))
              })), {
                root: mI,
                align: EI
              }
            }(II, iI, rI, (JI => ("u" === EI ? II.predecessors(JI) : II.successors(JI)) || []), JI),
            wI = Mi(II, iI, gI.root, gI.align, "r" === pI);
          "r" === pI && (wI = iJ(wI, (II => -II))), mI[EI + pI] = wI
        }))
      }));
      let EI = function(II, JI) {
        return Object.values(JI).reduce(((JI, iI) => {
          let pI = Number.NEGATIVE_INFINITY,
            rI = Number.POSITIVE_INFINITY;
          Object.entries(iI).forEach((JI => {
            let [iI, mI] = JI, EI = function(II, JI) {
              return II.node(JI).width
            }(II, iI) / 2;
            pI = Math.max(mI + EI, pI), rI = Math.min(mI - EI, rI)
          }));
          let mI = pI - rI;
          return mI < JI[0] && (JI = [mI, iI]), JI
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(II, mI);
      return function(II, JI) {
          let iI = Object.values(JI),
            pI = QI(Math.min, iI),
            rI = QI(Math.max, iI);
          ["u", "d"].forEach((iI => {
            ["l", "r"].forEach((mI => {
              let EI = iI + mI,
                gI = II[EI];
              if (!gI || gI === JI) return;
              let wI = Object.values(gI),
                MI = pI - QI(Math.min, wI);
              "l" !== mI && (MI = rI - QI(Math.max, wI)), MI && (II[EI] = iJ(gI, (II => II + MI)))
            }))
          }))
        }(mI, EI),
        function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            iI = II.ul;
          return iI ? iJ(iI, ((iI, pI) => {
            var rI, mI;
            if (JI) {
              let iI = JI.toLowerCase(),
                rI = II[iI];
              if (rI && void 0 !== rI[pI]) return rI[pI]
            }
            let EI = Object.values(II).map((II => {
              let JI = II[pI];
              return void 0 !== JI ? JI : 0
            })).sort(((II, JI) => II - JI));
            return ((null != (rI = EI[1]) ? rI : 0) + (null != (mI = EI[2]) ? mI : 0)) / 2
          })) : {}
        }(mI, II.graph().align)
    }

    function xi(II, JI, iI) {
      var pI;
      if (!iI) return !1;
      let rI = null == (pI = JI.node(II)) ? void 0 : pI.edgeObj;
      if (!rI || JI.node(II).edgeLabel.reversed) return !1;
      let mI = iI.indexOf(null == rI ? void 0 : rI.v),
        EI = iI.indexOf(null == rI ? void 0 : rI.w);
      return -1 !== mI && -1 !== EI && mI === (EI + 1) % iI.length || mI === (EI - 1) % iI.length
    }

    function ki(II, JI) {
      (function(II) {
        let JI = OI(II),
          iI = II.graph(),
          pI = iI.ranksep,
          rI = iI.rankalign,
          mI = 0;
        JI.forEach((JI => {
          let iI = JI.reduce(((JI, iI) => {
            var pI;
            let rI = null != (pI = II.node(iI).height) ? pI : 0;
            return JI > rI ? JI : rI
          }), 0);
          JI.forEach((JI => {
            let pI = II.node(JI);
            pI.y = "top" === rI ? mI + pI.height / 2 : "bottom" === rI ? mI + iI - pI.height / 2 : mI + iI / 2
          })), mI += iI + pI
        }))
      })(II = dI(II)), Object.entries(ui(II, JI)).forEach((JI => {
        let [iI, pI] = JI;
        return II.node(iI).x = pI
      }))
    }
    var ei = new WeakMap;

    function Pi(II) {
      return Li(II, vI, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), II
    }

    function Di(II, JI, iI) {
      let pI = JI;
      for (; void 0 !== pI;) {
        let JI = II.parent(pI);
        if (JI === iI) return pI;
        pI = JI
      }
    }

    function Li(II, JI, iI) {
      var pI;
      let rI = II.nodes().filter((JI => II.children(JI).length)),
        mI = {};
      rI.forEach((pI => {
        let rI = II.node(pI);
        if (rI && rI.rankdir) {
          let EI = new SI({
            multigraph: !0,
            compound: !0
          });
          EI.setGraph({
            rankdir: rI.rankdir
          });
          let gI = II.children(pI);
          gI.forEach((JI => {
            let iI = {
              ...II.node(JI)
            };
            EI.setNode(JI, iI);
            let rI = II.parent(JI);
            rI && rI !== pI && gI.includes(rI) && EI.setParent(JI, rI)
          }));
          let wI = new Set;
          II.edges().forEach((JI => {
            let iI = Di(II, JI.v, pI),
              rI = Di(II, JI.w, pI);
            if (iI && rI && iI !== rI) {
              let pI = `${iI}\0${rI}`;
              wI.has(pI) || (wI.add(pI), EI.setEdge(iI, rI, {
                ...II.edge(JI)
              }))
            }
          })), Li(EI, JI, iI);
          let MI = Ni(EI);
          Xi(MI, JI, iI, null), Hi(EI, MI);
          let uI = 1 / 0,
            xI = 1 / 0,
            kI = -1 / 0,
            eI = -1 / 0;
          EI.nodes().forEach((II => {
            if (II === pI) return;
            let JI = EI.node(II);
            JI && "number" == typeof JI.x && "number" == typeof JI.y && "number" == typeof JI.width && "number" == typeof JI.height && (uI = Math.min(uI, JI.x - JI.width / 2), kI = Math.max(kI, JI.x + JI.width / 2), xI = Math.min(xI, JI.y - JI.height / 2), eI = Math.max(eI, JI.y + JI.height / 2))
          })), (!isFinite(uI) || !isFinite(xI) || !isFinite(kI) || !isFinite(eI)) && (uI = xI = 0, kI = eI = 0);
          let PI = kI - uI,
            DI = eI - xI;
          mI[pI] = {
            minX: uI,
            Tr: xI,
            maxX: kI,
            dr: eI,
            width: PI,
            height: DI,
            offsetX: uI,
            offsetY: xI
          }, rI._dagreClusterSubgraph = EI
        }
      }));
      let EI = [],
        gI = new Map;
      rI.forEach((JI => {
        let iI = II.node(JI);
        iI && iI.rankdir && mI[JI] && gI.set(JI, (II.children(JI) || []).filter((II => II !== JI)))
      }));
      let wI = new Set([...gI.values()].flat()),
        MI = new Map;
      gI.forEach(((JI, iI) => {
        wI.has(iI) || MI.set(iI, (JI => {
          let iI = [],
            pI = (II.children(JI) || []).filter((II => II !== JI));
          for (; pI.length > 0;) {
            let JI = pI.shift();
            iI.push(JI), (II.children(JI) || []).filter((II => II !== JI)).forEach((II => pI.push(II)))
          }
          return iI
        })(iI))
      }));
      let uI = new Set([...MI.values()].flat()),
        xI = II => {
          for (let [JI, iI] of MI)
            if (iI.includes(II)) return JI;
          return II
        },
        kI = [];
      II.edges().forEach((JI => {
        (uI.has(JI.v) || uI.has(JI.w)) && kI.push({
          edge: JI,
          label: II.edge(JI)
        })
      }));
      let eI = new Map;
      uI.forEach((JI => {
        let iI = II.parent(JI);
        eI.set(JI, "string" == typeof iI ? iI : void 0)
      })), MI.forEach(((JI, iI) => {
        let pI = II.node(iI),
          rI = [];
        JI.forEach((JI => {
          let iI = II.node(JI);
          iI && (rI.push({
            id: JI,
            node: iI,
            parent: eI.get(JI)
          }), II.removeNode(JI))
        }));
        let gI = kI.filter((II => {
            let {
              edge: iI
            } = II;
            return JI.includes(iI.v) || JI.includes(iI.w)
          })),
          wI = mI[iI];
        pI && (EI.push({
          clusterId: iI,
          subgraph: pI._dagreClusterSubgraph,
          bounds: wI,
          children: JI,
          removedNodes: rI,
          removedEdges: gI
        }), pI.width = wI.width, pI.height = wI.height)
      }));
      let PI = new Set;
      kI.forEach((JI => {
        let {
          edge: iI,
          label: pI
        } = JI, rI = xI(iI.v), mI = xI(iI.w);
        if (rI !== mI && II.hasNode(rI) && II.hasNode(mI)) {
          let JI = `${rI}\0${mI}`;
          PI.has(JI) || (PI.add(JI), II.setEdge(rI, mI, {
            ...pI,
            width: 0,
            height: 0
          }))
        }
      }));
      let DI = Ni(II),
        LI = Xi(DI, JI, iI, null != (pI = ei.get(II)) ? pI : null);
      ei.set(II, LI), Hi(II, DI), PI.forEach((JI => {
        let iI = JI.indexOf("\0"),
          pI = JI.slice(0, iI),
          rI = JI.slice(iI + 1);
        II.hasEdge(pI, rI) && II.removeEdge(pI, rI)
      })), EI.forEach((JI => {
        let {
          clusterId: iI,
          subgraph: pI,
          bounds: rI,
          removedNodes: mI,
          removedEdges: EI
        } = JI;
        var gI, wI;
        let MI = II.node(iI),
          uI = null != (gI = null == MI ? void 0 : MI.x) ? gI : 0,
          xI = null != (wI = null == MI ? void 0 : MI.y) ? wI : 0,
          kI = (rI.minX + rI.maxX) / 2,
          eI = (rI.Tr + rI.dr) / 2;
        mI.forEach((JI => {
          let {
            id: iI,
            node: pI,
            parent: rI
          } = JI;
          II.setNode(iI, pI), void 0 !== rI && II.setParent(iI, rI)
        })), EI.forEach((JI => {
          let {
            edge: iI,
            label: pI
          } = JI;
          II.setEdge(iI, pI)
        })), pI.nodes().forEach((JI => {
          if (JI === iI) return;
          let rI = pI.node(JI),
            mI = II.node(JI);
          mI && rI && "number" == typeof rI.x && "number" == typeof rI.y && (mI.x = uI + (rI.x - kI), mI.y = xI + (rI.y - eI))
        })), delete MI._dagreClusterSubgraph
      })), rI.forEach((JI => {
        var iI, pI;
        let rI = II.node(JI),
          EI = mI[JI];
        if (rI && rI.rankdir && rI._dagreClusterSubgraph && EI) {
          let mI = rI._dagreClusterSubgraph,
            gI = null != (iI = rI.x) ? iI : 0,
            wI = null != (pI = rI.y) ? pI : 0,
            MI = (EI.minX + EI.maxX) / 2,
            uI = (EI.Tr + EI.dr) / 2;
          mI.nodes().forEach((iI => {
            if (iI === JI) return;
            let pI = mI.node(iI),
              rI = II.node(iI);
            if (rI && pI && "number" == typeof pI.x && "number" == typeof pI.y) {
              let II = pI.x - MI,
                JI = pI.y - uI;
              rI.x = gI + II, rI.y = wI + JI
            }
          })), delete rI._dagreClusterSubgraph
        }
      }))
    }

    function Xi(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var rI, mI;
      let EI = !1 !== (null == iI ? void 0 : iI.useDynamic),
        gI = EI && null != (rI = null == pI ? void 0 : pI.graph) ? rI : null,
        wI = EI && null != (mI = null == pI ? void 0 : pI.rawNodes) ? mI : null;
      JI("    makeSpaceForEdgeLabels", (() => function(II) {
        let JI = II.graph();
        JI.ranksep /= 2, II.edges().forEach((iI => {
          var pI;
          let rI = II.edge(iI);
          rI.minlen *= 2, "c" !== (null != (pI = rI.labelpos) ? pI : "r").toLowerCase() && ("TB" === JI.rankdir || "BT" === JI.rankdir ? rI.width += rI.labeloffset : rI.height += rI.labeloffset)
        }))
      }(II))), JI("    removeSelfEdges", (() => function(II) {
        II.edges().forEach((JI => {
          if (JI.v === JI.w) {
            let iI = II.node(JI.v);
            iI.selfEdges || (iI.selfEdges = []), iI.selfEdges.push({
              e: JI,
              label: II.edge(JI)
            }), II.removeEdge(JI)
          }
        }))
      }(II))), JI("    acyclic", (() => eJ(II, gI))), JI("    nestingGraph.run", (() => sJ(II))), JI("    rank", (() => GJ(dI(II)))), JI("    injectEdgeLabelProxies", (() => function(II) {
        II.edges().forEach((JI => {
          let iI = II.edge(JI);
          if (iI.width && iI.height) {
            let iI = II.node(JI.v),
              pI = {
                rank: (II.node(JI.w).rank - iI.rank) / 2 + iI.rank,
                e: JI
              };
            TI(II, "edge-proxy", pI, "_ep")
          }
        }))
      }(II))), JI("    removeEmptyRanks", (() => function(II) {
        let JI = II.nodes().map((JI => II.node(JI).rank)).filter((II => void 0 !== II)),
          iI = QI(Math.min, JI),
          pI = [];
        II.nodes().forEach((JI => {
          let rI = II.node(JI).rank - iI;
          pI[rI] || (pI[rI] = []), pI[rI].push(JI)
        }));
        let rI = 0,
          mI = II.graph().nodeRankFactor;
        Array.from(pI).forEach(((JI, iI) => {
          void 0 === JI && iI % mI !== 0 ? --rI : void 0 !== JI && rI && JI.forEach((JI => II.node(JI).rank += rI))
        }))
      }(II))), JI("    nestingGraph.cleanup", (() => function(II) {
        let JI = II.graph();
        II.removeNode(JI.nestingRoot), delete JI.nestingRoot, II.edges().forEach((JI => {
          II.edge(JI).nestingEdge && II.removeEdge(JI)
        }))
      }(II))), JI("    normalizeRanks", (() => function(II) {
        let JI = II.nodes().map((JI => {
            let iI = II.node(JI).rank;
            return void 0 === iI ? Number.MAX_VALUE : iI
          })),
          iI = QI(Math.min, JI);
        II.nodes().forEach((JI => {
          let pI = II.node(JI);
          Object.hasOwn(pI, "rank") && (pI.rank -= iI)
        }))
      }(II))), JI("    assignRankMinMax", (() => function(II) {
        let JI = 0;
        II.nodes().forEach((iI => {
          let pI = II.node(iI);
          pI.borderTop && (pI.minRank = II.node(pI.borderTop).rank, pI.maxRank = II.node(pI.borderBottom).rank, JI = Math.max(JI, pI.maxRank))
        })), II.graph().maxRank = JI
      }(II))), JI("    removeEdgeLabelProxies", (() => function(II) {
        II.nodes().forEach((JI => {
          let iI = II.node(JI);
          if ("edge-proxy" === iI.dummy) {
            let pI = iI;
            II.edge(pI.e).labelRank = iI.rank, II.removeNode(JI)
          }
        }))
      }(II))), JI("    normalize.run", (() => PJ(II))), JI("    parentDummyChains", (() => fJ(II))), JI("    addBorderSegments", (() => SJ(II))), JI("    order", (() => ii(II, iI, wI))), JI("    insertSelfEdges", (() => function(II) {
        OI(II).forEach((JI => {
          let iI = 0;
          JI.forEach(((JI, pI) => {
            let rI = II.node(JI);
            "number" != typeof rI.rank && (rI.rank = 0), rI.order = pI + iI, (rI.selfEdges || []).forEach((JI => {
              TI(II, "selfedge", {
                width: JI.label.width,
                height: JI.label.height,
                rank: rI.rank,
                order: pI + ++iI,
                e: JI.e,
                edgeLabel: JI.label
              }, "_se"), (!Array.isArray(JI.label.points) || 7 !== JI.label.points.length) && (JI.label.points = [{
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
            })), delete rI.selfEdges
          }))
        }))
      }(II))), JI("    adjustCoordinateSystem", (() => function(II) {
        var JI;
        let iI = null == (JI = II.graph().rankdir) ? void 0 : JI.toLowerCase();
        ("lr" === iI || "rl" === iI) && aJ(II)
      }(II))), JI("    position", (() => ki(II, iI.corePath))), JI("    positionSelfEdges", (() => function(II) {
        II.nodes().forEach((JI => {
          let iI = II.node(JI),
            pI = II => "number" == typeof II && isFinite(II);
          if ("selfedge" === iI.dummy) {
            let rI = iI,
              mI = II.node(rI.e.v),
              EI = pI(null == mI ? void 0 : mI.x) ? mI.x : 0,
              gI = pI(null == mI ? void 0 : mI.y) ? mI.y : 0,
              wI = pI(null == mI ? void 0 : mI.width) ? mI.width : 0,
              MI = pI(null == mI ? void 0 : mI.height) ? mI.height : 0,
              uI = pI(iI.x) ? iI.x : EI,
              xI = pI(iI.y) ? iI.y : gI,
              kI = wI / 2,
              eI = MI / 2;
            rI.edgeLabel.points = [{
              x: uI + kI,
              y: xI - eI
            }, {
              x: uI + kI,
              y: xI - eI
            }, {
              x: uI,
              y: xI
            }, {
              x: uI - kI,
              y: xI + eI
            }, {
              x: uI - kI,
              y: xI + eI
            }, {
              x: uI,
              y: xI
            }, {
              x: uI,
              y: xI
            }], rI.edgeLabel.x = uI, rI.edgeLabel.y = xI, II.setEdge(rI.e, rI.edgeLabel), II.removeNode(JI)
          } else iI && Array.isArray(iI.selfEdges) && iI.selfEdges.forEach((II => {
            if (!Array.isArray(II.label.points) || 7 !== II.label.points.length) {
              let JI = pI(iI.x) ? iI.x : 0,
                rI = pI(iI.y) ? iI.y : 0,
                mI = (pI(iI.width) ? iI.width : 0) / 2,
                EI = (pI(iI.height) ? iI.height : 0) / 2;
              II.label.points = [{
                x: JI + mI,
                y: rI - EI
              }, {
                x: JI + mI,
                y: rI - EI
              }, {
                x: JI,
                y: rI
              }, {
                x: JI - mI,
                y: rI + EI
              }, {
                x: JI - mI,
                y: rI + EI
              }, {
                x: JI,
                y: rI
              }, {
                x: JI,
                y: rI
              }]
            }
          }))
        }))
      }(II)));
      let MI = JSON.parse(JSON.stringify(II._nodes));
      return JI("    removeBorderNodes", (() => function(II) {
        II.nodes().forEach((JI => {
          if (II.children(JI).length) {
            let iI = II.node(JI),
              pI = II.node(iI.borderTop),
              rI = II.node(iI.borderBottom),
              mI = II.node(iI.borderLeft[iI.borderLeft.length - 1]),
              EI = II.node(iI.borderRight[iI.borderRight.length - 1]);
            iI.width = Math.abs(EI.x - mI.x), iI.height = Math.abs(rI.y - pI.y), iI.x = mI.x + iI.width / 2, iI.y = pI.y + iI.height / 2
          }
        })), II.nodes().forEach((JI => {
          "border" === II.node(JI).dummy && II.removeNode(JI)
        }))
      }(II))), JI("    normalize.undo", (() => function(II) {
        II.graph().dummyChains.forEach((JI => {
          let iI, pI = II.node(JI),
            rI = pI.edgeLabel;
          for (II.setEdge(pI.edgeObj, rI); pI.dummy;) iI = II.successors(JI)[0], II.removeNode(JI), rI.points.push({
            x: pI.x,
            y: pI.y
          }), "edge-label" === pI.dummy && (rI.x = pI.x, rI.y = pI.y, rI.width = pI.width, rI.height = pI.height), JI = iI, pI = II.node(JI)
        }))
      }(II))), JI("    fixupEdgeLabelCoords", (() => function(II) {
        II.edges().forEach((JI => {
          let iI = II.edge(JI);
          if (Object.hasOwn(iI, "x")) switch (("l" === iI.labelpos || "r" === iI.labelpos) && (iI.width -= iI.labeloffset), iI.labelpos) {
            case "l":
              iI.x -= iI.width / 2 + iI.labeloffset;
              break;
            case "r":
              iI.x += iI.width / 2 + iI.labeloffset
          }
        }))
      }(II))), JI("    undoCoordinateSystem", (() => dJ(II))), JI("    translateGraph", (() => function(II) {
        let JI = Number.POSITIVE_INFINITY,
          iI = 0,
          pI = Number.POSITIVE_INFINITY,
          rI = 0,
          mI = II.graph(),
          EI = mI.marginx || 0,
          gI = mI.marginy || 0;

        function wI(II) {
          let mI = II.x,
            EI = II.y,
            gI = II.width,
            wI = II.height;
          JI = Math.min(JI, mI - gI / 2), iI = Math.max(iI, mI + gI / 2), pI = Math.min(pI, EI - wI / 2), rI = Math.max(rI, EI + wI / 2)
        }
        II.nodes().forEach((JI => wI(II.node(JI)))), II.edges().forEach((JI => {
          let iI = II.edge(JI);
          Object.hasOwn(iI, "x") && wI(iI)
        })), JI -= EI, pI -= gI, II.nodes().forEach((iI => {
          let rI = II.node(iI);
          rI.x -= JI, rI.y -= pI
        })), II.edges().forEach((iI => {
          let rI = II.edge(iI);
          rI.points.forEach((II => {
            II.x -= JI, II.y -= pI
          })), Object.hasOwn(rI, "x") && (rI.x -= JI), Object.hasOwn(rI, "y") && (rI.y -= pI)
        })), mI.width = iI - JI + EI, mI.height = rI - pI + gI
      }(II))), JI("    assignNodeIntersects", (() => function(II) {
        II.edges().forEach((JI => {
          if (JI.v === JI.w) return;
          let iI, pI, rI = II.edge(JI),
            mI = II.node(JI.v),
            EI = II.node(JI.w);
          rI.points ? (iI = rI.points[0], pI = rI.points[rI.points.length - 1]) : (rI.points = [], iI = EI, pI = mI), rI.points.unshift(aI(mI, iI)), rI.points.push(aI(EI, pI))
        }))
      }(II))), JI("    reversePoints", (() => function(II) {
        II.edges().forEach((JI => {
          let iI = II.edge(JI);
          iI.reversed && iI.points.reverse()
        }))
      }(II))), JI("    acyclic.undo", (() => function(II) {
        II.edges().forEach((JI => {
          let iI = II.edge(JI);
          if (iI.reversed) {
            II.removeEdge(JI);
            let pI = iI.forwardName;
            delete iI.reversed, delete iI.forwardName, II.setEdge(JI.w, JI.v, iI, pI)
          }
        }))
      }(II))), {
        graph: II,
        rawNodes: MI
      }
    }

    function Hi(II, JI) {
      II.nodes().forEach((iI => {
        let pI = II.node(iI),
          rI = JI.node(iI);
        pI && (pI.x = rI.x, pI.y = rI.y, pI.order = rI.order, pI.rank = rI.rank, JI.children(iI).length && (pI.width = rI.width, pI.height = rI.height))
      })), II.edges().forEach((iI => {
        let pI = II.edge(iI),
          rI = JI.edge(iI);
        pI.points = rI.points, Object.hasOwn(rI, "x") && (pI.x = rI.x, pI.y = rI.y)
      })), II.graph().width = JI.graph().width, II.graph().height = JI.graph().height
    }
    var qi = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Zi = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Ki = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      yi = ["width", "height", "rank"],
      ci = {
        width: 0,
        height: 0
      },
      ni = ["minlen", "weight", "width", "height", "labeloffset"],
      Ci = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Fi = ["labelpos"];

    function Ni(II) {
      let JI = new SI({
          multigraph: !0,
          compound: !0
        }),
        iI = Vi(II.graph());
      return JI.setGraph(Object.assign({}, Zi, Ai(iI, qi), JJ(iI, Ki))), II.nodes().forEach((iI => {
        let pI = Ai(Vi(II.node(iI)), yi);
        Object.keys(ci).forEach((II => {
          void 0 === pI[II] && (pI[II] = ci[II])
        })), JI.setNode(iI, pI);
        let rI = II.parent(iI);
        void 0 !== rI && JI.setParent(iI, rI)
      })), II.edges().forEach((iI => {
        let pI = Vi(II.edge(iI));
        JI.setEdge(iI, Object.assign({}, Ci, Ai(pI, ni), JJ(pI, Fi)))
      })), JI
    }

    function Ai(II, JI) {
      return iJ(JJ(II, JI), Number)
    }

    function Vi(II) {
      let JI = {};
      return II && Object.entries(II).forEach((II => {
        let [iI, pI] = II;
        "string" == typeof iI && (iI = iI.toLowerCase()), JI[iI] = pI
      })), JI
    }

    function bi(II) {
      let JI = OI(II),
        iI = new SI({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return II.nodes().forEach((JI => {
        iI.setNode(JI, {
          label: JI
        }), iI.setParent(JI, "layer" + II.node(JI).rank)
      })), II.edges().forEach((II => iI.setEdge(II.v, II.w, {}, II.name))), JI.forEach(((II, JI) => {
        let pI = "layer" + JI;
        iI.setNode(pI, {
          rank: "same"
        }), II.reduce(((II, JI) => (iI.setEdge(II, JI, {
          style: "invis"
        }), JI)))
      })), iI
    }
    var Wi = {
        time: lI,
        notime: vI
      },
      Gi = {
        graphlib: mI,
        version: mJ,
        layout: Pi,
        debug: bi,
        util: {
          time: lI,
          notime: vI
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);