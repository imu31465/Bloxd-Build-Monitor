/*! For license information please see c6caxy.143.8e5d3e58.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8436: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Graph: () => Cb,
      debug: () => pQ,
      default: () => oQ,
      graphlib: () => Hb,
      layout: () => XQ,
      util: () => MQ,
      version: () => HL
    });
    var Yb = Object.defineProperty,
      Vb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Yb(bb, Lb, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qb
      }) : bb[Lb] = Qb)(bb, "symbol" != typeof Lb ? Lb + "" : Lb, Qb),
      Hb = {};
    ((bb, Lb) => {
      for (var Qb in Lb) Yb(bb, Qb, {
        get: Lb[Qb],
        enumerable: !0
      })
    })(Hb, {
      Graph: () => Cb,
      alg: () => ib
    });
    var Sb = Object.defineProperty,
      rb = (bb, Lb) => {
        for (var Qb in Lb) Sb(bb, Qb, {
          get: Lb[Qb],
          enumerable: !0
        })
      },
      fb = class {
        constructor(bb) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, bb && (this._isDirected = !("directed" in bb) || bb.directed, this._isMultigraph = "multigraph" in bb && bb.multigraph, this._isCompound = "compound" in bb && bb.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(bb) {
          return this._label = bb, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(bb) {
          return this._defaultNodeLabelFn = "function" != typeof bb ? () => bb : bb, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((bb => 0 === Object.keys(this._in[bb]).length))
        }
        sinks() {
          return this.nodes().filter((bb => 0 === Object.keys(this._out[bb]).length))
        }
        setNodes(bb, Lb) {
          return bb.forEach((bb => {
            void 0 !== Lb ? this.setNode(bb, Lb) : this.setNode(bb)
          })), this
        }
        setNode(bb, Lb) {
          return bb in this._nodes ? (arguments.length > 1 && (this._nodes[bb] = Lb), this) : (this._nodes[bb] = arguments.length > 1 ? Lb : this._defaultNodeLabelFn(bb), this._isCompound && (this._parent[bb] = "\0", this._children[bb] = {}, this._children["\0"][bb] = !0), this._in[bb] = {}, this._preds[bb] = {}, this._out[bb] = {}, this._sucs[bb] = {}, ++this._nodeCount, this)
        }
        node(bb) {
          return this._nodes[bb]
        }
        hasNode(bb) {
          return bb in this._nodes
        }
        removeNode(bb) {
          if (bb in this._nodes) {
            let Lb = bb => this.removeEdge(this._edgeObjs[bb]);
            delete this._nodes[bb], this._isCompound && (this._removeFromParentsChildList(bb), delete this._parent[bb], this.children(bb).forEach((bb => {
              this.setParent(bb)
            })), delete this._children[bb]), Object.keys(this._in[bb]).forEach(Lb), delete this._in[bb], delete this._preds[bb], Object.keys(this._out[bb]).forEach(Lb), delete this._out[bb], delete this._sucs[bb], --this._nodeCount
          }
          return this
        }
        setParent(bb, Lb) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Lb) Lb = "\0";
          else {
            for (let Qb = Lb += ""; void 0 !== Qb; Qb = this.parent(Qb))
              if (Qb === bb) throw new Error("Setting " + Lb + " as parent of " + bb + " would create a cycle");
            this.setNode(Lb)
          }
          return this.setNode(bb), this._removeFromParentsChildList(bb), this._parent[bb] = Lb, this._children[Lb][bb] = !0, this
        }
        parent(bb) {
          if (this._isCompound) {
            let Lb = this._parent[bb];
            if ("\0" !== Lb) return Lb
          }
        }
        children() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Lb = this._children[bb];
            if (Lb) return Object.keys(Lb)
          } else {
            if ("\0" === bb) return this.nodes();
            if (this.hasNode(bb)) return []
          }
          return []
        }
        predecessors(bb) {
          let Lb = this._preds[bb];
          if (Lb) return Object.keys(Lb)
        }
        successors(bb) {
          let Lb = this._sucs[bb];
          if (Lb) return Object.keys(Lb)
        }
        neighbors(bb) {
          let Lb = this.predecessors(bb);
          if (Lb) {
            let Qb = new Set(Lb),
              Yb = this.successors(bb);
            if (Yb)
              for (let bb of Yb) Qb.add(bb);
            return Array.from(Qb.values())
          }
        }
        isLeaf(bb) {
          var Lb;
          let Qb;
          return Qb = this.isDirected() ? this.successors(bb) : this.neighbors(bb), 0 === (null != (Lb = null == Qb ? void 0 : Qb.length) ? Lb : 0)
        }
        filterNodes(bb) {
          let Lb = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Lb.setGraph(this.graph()), Object.entries(this._nodes).forEach((Qb => {
            let [Yb, Vb] = Qb;
            bb(Yb) && Lb.setNode(Yb, Vb)
          })), Object.values(this._edgeObjs).forEach((bb => {
            Lb.hasNode(bb.v) && Lb.hasNode(bb.w) && Lb.setEdge(bb, this.edge(bb))
          }));
          let Qb = {},
            Yb = bb => {
              let Vb = this.parent(bb);
              return !Vb || Lb.hasNode(Vb) ? (Qb[bb] = Vb, Vb) : Vb in Qb ? Qb[Vb] : Yb(Vb)
            };
          return this._isCompound && Lb.nodes().forEach((bb => Lb.setParent(bb, Yb(bb)))), Lb
        }
        setDefaultEdgeLabel(bb) {
          return this._defaultEdgeLabelFn = "function" != typeof bb ? () => bb : bb, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(bb, Lb) {
          return bb.reduce(((bb, Qb) => (void 0 !== Lb ? this.setEdge(bb, Qb, Lb) : this.setEdge(bb, Qb), Qb))), this
        }
        setEdge(bb, Lb, Qb, Yb) {
          let Vb, Hb, Sb, rb, fb = !1;
          "object" == typeof bb && null !== bb && "v" in bb ? (Vb = bb.v, Hb = bb.w, Sb = bb.name, 2 === arguments.length && (rb = Lb, fb = !0)) : (Vb = bb, Hb = Lb, Sb = Yb, arguments.length > 2 && (rb = Qb, fb = !0)), Vb = "" + Vb, Hb = "" + Hb, void 0 !== Sb && (Sb = "" + Sb);
          let Ab = Fb(this._isDirected, Vb, Hb, Sb);
          if (Ab in this._edgeLabels) return fb && (this._edgeLabels[Ab] = rb), this;
          if (void 0 !== Sb && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Vb), this.setNode(Hb), this._edgeLabels[Ab] = fb ? rb : this._defaultEdgeLabelFn(Vb, Hb, Sb);
          let wb = function(bb, Lb, Qb, Yb) {
            let Vb = "" + Lb,
              Hb = "" + Qb;
            if (!bb && Vb > Hb) {
              let bb = Vb;
              Vb = Hb, Hb = bb
            }
            let Sb = {
              v: Vb,
              w: Hb
            };
            return Yb && (Sb.name = Yb), Sb
          }(this._isDirected, Vb, Hb, Sb);
          return Vb = wb.v, Hb = wb.w, Object.freeze(wb), this._edgeObjs[Ab] = wb, mb(this._preds[Hb], Vb), mb(this._sucs[Vb], Hb), this._in[Hb][Ab] = wb, this._out[Vb][Ab] = wb, this._edgeCount++, this
        }
        edge(bb, Lb, Qb) {
          let Yb = 1 === arguments.length ? wb(this._isDirected, bb) : Fb(this._isDirected, bb, Lb, Qb);
          return this._edgeLabels[Yb]
        }
        edgeAsObj(bb, Lb, Qb) {
          let Yb = 1 === arguments.length ? this.edge(bb) : this.edge(bb, Lb, Qb);
          return "object" != typeof Yb || null === Yb ? {
            label: Yb
          } : Yb
        }
        hasEdge(bb, Lb, Qb) {
          return (1 === arguments.length ? wb(this._isDirected, bb) : Fb(this._isDirected, bb, Lb, Qb)) in this._edgeLabels
        }
        removeEdge(bb, Lb, Qb) {
          let Yb = 1 === arguments.length ? wb(this._isDirected, bb) : Fb(this._isDirected, bb, Lb, Qb),
            Vb = this._edgeObjs[Yb];
          if (Vb) {
            let bb = Vb.v,
              Lb = Vb.w;
            delete this._edgeLabels[Yb], delete this._edgeObjs[Yb], Ab(this._preds[Lb], bb), Ab(this._sucs[bb], Lb), delete this._in[Lb][Yb], delete this._out[bb][Yb], this._edgeCount--
          }
          return this
        }
        inEdges(bb, Lb) {
          return this.isDirected() ? this.filterEdges(this._in[bb], bb, Lb) : this.nodeEdges(bb, Lb)
        }
        outEdges(bb, Lb) {
          return this.isDirected() ? this.filterEdges(this._out[bb], bb, Lb) : this.nodeEdges(bb, Lb)
        }
        nodeEdges(bb, Lb) {
          if (bb in this._nodes) return this.filterEdges({
            ...this._in[bb],
            ...this._out[bb]
          }, bb, Lb)
        }
        _removeFromParentsChildList(bb) {
          delete this._children[this._parent[bb]][bb]
        }
        filterEdges(bb, Lb, Qb) {
          if (!bb) return;
          let Yb = Object.values(bb);
          return Qb ? Yb.filter((bb => bb.v === Lb && bb.w === Qb || bb.v === Qb && bb.w === Lb)) : Yb
        }
      };

    function mb(bb, Lb) {
      bb[Lb] ? bb[Lb]++ : bb[Lb] = 1
    }

    function Ab(bb, Lb) {
      void 0 !== bb[Lb] && !--bb[Lb] && delete bb[Lb]
    }

    function Fb(bb, Lb, Qb, Yb) {
      let Vb = "" + Lb,
        Hb = "" + Qb;
      if (!bb && Vb > Hb) {
        let bb = Vb;
        Vb = Hb, Hb = bb
      }
      return Vb + "\x01" + Hb + "\x01" + (void 0 === Yb ? "\0" : Yb)
    }

    function wb(bb, Lb) {
      return Fb(bb, Lb.v, Lb.w, Lb.name)
    }

    function Xb(bb) {
      let Lb = {
          options: {
            directed: bb.isDirected(),
            multigraph: bb.isMultigraph(),
            compound: bb.isCompound()
          },
          nodes: Gb(bb),
          edges: Tb(bb)
        },
        Qb = bb.graph();
      return void 0 !== Qb && (Lb.value = structuredClone(Qb)), Lb
    }

    function Gb(bb) {
      return bb.nodes().map((Lb => {
        let Qb = bb.node(Lb),
          Yb = bb.parent(Lb),
          Vb = {
            v: Lb
          };
        return void 0 !== Qb && (Vb.value = Qb), void 0 !== Yb && (Vb.parent = Yb), Vb
      }))
    }

    function Tb(bb) {
      return bb.edges().map((Lb => {
        let Qb = bb.edge(Lb),
          Yb = {
            v: Lb.v,
            w: Lb.w
          };
        return void 0 !== Lb.name && (Yb.name = Lb.name), void 0 !== Qb && (Yb.value = Qb), Yb
      }))
    }

    function kb(bb) {
      let Lb = new fb(bb.options);
      return void 0 !== bb.value && Lb.setGraph(bb.value), bb.nodes.forEach((bb => {
        Lb.setNode(bb.v, bb.value), bb.parent && Lb.setParent(bb.v, bb.parent)
      })), bb.edges.forEach((bb => {
        Lb.setEdge({
          v: bb.v,
          w: bb.w,
          name: bb.name
        }, bb.value)
      })), Lb
    }
    rb({}, {
      read: () => kb,
      write: () => Xb
    });
    var ib = {};
    rb(ib, {
      CycleException: () => pb,
      bellmanFord: () => lb,
      components: () => Nb,
      dijkstra: () => zb,
      dijkstraAll: () => Pb,
      findCycles: () => Jb,
      floydWarshall: () => Kb,
      isAcyclic: () => ob,
      postorder: () => Ob,
      preorder: () => Bb,
      prim: () => hb,
      shortestPaths: () => tb,
      tarjan: () => gb,
      topsort: () => Mb
    });
    var ab = () => 1;

    function lb(bb, Lb, Qb, Yb) {
      return function(bb, Lb, Qb, Yb) {
        let Vb, Hb = {},
          Sb = 0,
          rb = bb.nodes(),
          fb = function(bb) {
            let Lb = Hb[bb.v],
              Yb = Hb[bb.w];
            if (!Lb || !Yb) return;
            let Sb = Qb(bb);
            Lb.distance + Sb < Yb.distance && (Hb[bb.w] = {
              distance: Lb.distance + Sb,
              predecessor: bb.v
            }, Vb = !0)
          },
          mb = function() {
            rb.forEach((function(bb) {
              Yb(bb).forEach((function(Lb) {
                let Qb = Lb.v === bb ? Lb.v : Lb.w,
                  Yb = Qb === Lb.v ? Lb.w : Lb.v;
                fb({
                  v: Qb,
                  w: Yb
                })
              }))
            }))
          };
        rb.forEach((function(bb) {
          let Qb = bb === Lb ? 0 : Number.POSITIVE_INFINITY;
          Hb[bb] = {
            distance: Qb,
            predecessor: ""
          }
        }));
        let Ab = rb.length;
        for (let Fb = 1; Fb < Ab && (Vb = !1, Sb++, mb(), Vb); Fb++);
        if (Sb === Ab - 1 && (Vb = !1, mb(), Vb)) throw new Error("The graph contains a negative weight cycle");
        return Hb
      }(bb, String(Lb), Qb || ab, Yb || function(Lb) {
        var Qb;
        return null != (Qb = bb.outEdges(Lb)) ? Qb : []
      })
    }

    function Nb(bb) {
      let Lb, Qb = {},
        Yb = [];

      function Vb(Yb) {
        var Hb, Sb;
        Yb in Qb || (Qb[Yb] = !0, Lb.push(Yb), null == (Hb = bb.successors(Yb)) || Hb.forEach(Vb), null == (Sb = bb.predecessors(Yb)) || Sb.forEach(Vb))
      }
      return bb.nodes().forEach((function(bb) {
        Lb = [], Vb(bb), Lb.length && Yb.push(Lb)
      })), Yb
    }
    var sb = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((bb => bb.key))
        }
        has(bb) {
          return bb in this._keyIndices
        }
        priority(bb) {
          let Lb = this._keyIndices[bb];
          if (void 0 !== Lb) return this._arr[Lb].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(bb, Lb) {
          let Qb = this._keyIndices,
            Yb = String(bb);
          if (!(Yb in Qb)) {
            let bb = this._arr,
              Vb = bb.length;
            return Qb[Yb] = Vb, bb.push({
              key: Yb,
              priority: Lb
            }), this._decrease(Vb), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let bb = this._arr.pop();
          return delete this._keyIndices[bb.key], this._heapify(0), bb.key
        }
        decrease(bb, Lb) {
          let Qb = this._keyIndices[bb];
          if (void 0 === Qb) throw new Error(`Key not found: ${bb}`);
          let Yb = this._arr[Qb].priority;
          if (Lb > Yb) throw new Error(`New priority is greater than current priority. Key: ${bb} Old: ${Yb} New: ${Lb}`);
          this._arr[Qb].priority = Lb, this._decrease(Qb)
        }
        _heapify(bb) {
          let Lb = this._arr,
            Qb = 2 * bb,
            Yb = Qb + 1,
            Vb = bb;
          Qb < Lb.length && (Vb = Lb[Qb].priority < Lb[Vb].priority ? Qb : Vb, Yb < Lb.length && (Vb = Lb[Yb].priority < Lb[Vb].priority ? Yb : Vb), Vb !== bb && (this._swap(bb, Vb), this._heapify(Vb)))
        }
        _decrease(bb) {
          let Lb, Qb = this._arr,
            Yb = Qb[bb].priority;
          for (; 0 !== bb && (Lb = bb >> 1, !(Qb[Lb].priority < Yb));) this._swap(bb, Lb), bb = Lb
        }
        _swap(bb, Lb) {
          let Qb = this._arr,
            Yb = this._keyIndices,
            Vb = Qb[bb],
            Hb = Qb[Lb];
          Qb[bb] = Hb, Qb[Lb] = Vb, Yb[Hb.key] = bb, Yb[Vb.key] = Lb
        }
      },
      xb = () => 1;

    function zb(bb, Lb, Qb, Yb) {
      return function(bb, Lb, Qb, Yb) {
        let Vb, Hb, Sb = {},
          rb = new sb,
          fb = function(bb) {
            let Lb = bb.v !== Vb ? bb.v : bb.w,
              Yb = Sb[Lb];
            if (!Yb) return;
            let fb = Qb(bb),
              mb = Hb.distance + fb;
            if (fb < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + bb + " Weight: " + fb);
            mb < Yb.distance && (Yb.distance = mb, Yb.predecessor = Vb, rb.decrease(Lb, mb))
          };
        for (bb.nodes().forEach((function(bb) {
            let Qb = bb === Lb ? 0 : Number.POSITIVE_INFINITY;
            Sb[bb] = {
              distance: Qb,
              predecessor: ""
            }, rb.add(bb, Qb)
          })); rb.size() > 0;) {
          Vb = rb.removeMin();
          let bb = Sb[Vb];
          if (!bb || bb.distance === Number.POSITIVE_INFINITY) break;
          Hb = bb, Yb(Vb).forEach(fb)
        }
        return Sb
      }(bb, String(Lb), Qb || xb, Yb || function(Lb) {
        var Qb;
        return null != (Qb = bb.outEdges(Lb)) ? Qb : []
      })
    }

    function Pb(bb, Lb, Qb) {
      return bb.nodes().reduce((function(Yb, Vb) {
        return Yb[Vb] = zb(bb, Vb, Lb, Qb), Yb
      }), {})
    }

    function gb(bb) {
      let Lb = 0,
        Qb = [],
        Yb = {},
        Vb = [];

      function Hb(Sb) {
        var rb;
        let fb = Yb[Sb] = {
          onStack: !0,
          lowlink: Lb,
          index: Lb++
        };
        if (Qb.push(Sb), null == (rb = bb.successors(Sb)) || rb.forEach((function(bb) {
            if (bb in Yb) {
              let Lb = Yb[bb];
              null != Lb && Lb.onStack && (fb.lowlink = Math.min(fb.lowlink, Lb.index))
            } else {
              Hb(bb);
              let Lb = Yb[bb];
              Lb && (fb.lowlink = Math.min(fb.lowlink, Lb.lowlink))
            }
          })), fb.lowlink === fb.index) {
          let bb, Lb = [];
          do {
            bb = Qb.pop();
            let Vb = Yb[bb];
            Vb && (Vb.onStack = !1), Lb.push(bb)
          } while (Sb !== bb);
          Vb.push(Lb)
        }
      }
      return bb.nodes().forEach((function(bb) {
        bb in Yb || Hb(bb)
      })), Vb
    }

    function Jb(bb) {
      return gb(bb).filter((function(Lb) {
        var Qb;
        let Yb = Lb[0];
        return !!Yb && (Lb.length > 1 || 1 === Lb.length && (null != (Qb = bb.outEdges(Yb, Yb)) ? Qb : []).length > 0)
      }))
    }
    var eb = () => 1;

    function Kb(bb, Lb, Qb) {
      return function(bb, Lb, Qb) {
        let Yb = {},
          Vb = bb.nodes();
        return Vb.forEach((function(bb) {
          let Hb = {};
          Yb[bb] = Hb, Hb[bb] = {
            distance: 0,
            predecessor: ""
          }, Vb.forEach((function(Lb) {
            bb !== Lb && (Hb[Lb] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Qb(bb).forEach((function(Qb) {
            let Yb = Qb.v === bb ? Qb.w : Qb.v,
              Vb = Lb(Qb);
            Hb[Yb] = {
              distance: Vb,
              predecessor: bb
            }
          }))
        })), Vb.forEach((function(bb) {
          let Lb = Yb[bb];
          Lb && Vb.forEach((function(Qb) {
            let Hb = Yb[Qb];
            Hb && Vb.forEach((function(Qb) {
              let Yb = Hb[bb],
                Vb = Lb[Qb],
                Sb = Hb[Qb];
              if (Yb && Vb && Sb) {
                let bb = Yb.distance + Vb.distance;
                bb < Sb.distance && (Sb.distance = bb, Sb.predecessor = Vb.predecessor)
              }
            }))
          }))
        })), Yb
      }(bb, Lb || eb, Qb || function(Lb) {
        var Qb;
        return null != (Qb = bb.outEdges(Lb)) ? Qb : []
      })
    }
    var pb = class extends Error {
      constructor(bb) {
        super(bb), this.name = "CycleException"
      }
    };

    function Mb(bb) {
      let Lb = {},
        Qb = {},
        Yb = [];
      if (bb.sinks().forEach((function Vb(Hb) {
          var Sb;
          if (Hb in Qb) throw new pb;
          Hb in Lb || (Qb[Hb] = !0, Lb[Hb] = !0, null == (Sb = bb.predecessors(Hb)) || Sb.forEach(Vb), delete Qb[Hb], Yb.push(Hb))
        })), Object.keys(Lb).length !== bb.nodeCount()) throw new pb;
      return Yb
    }

    function ob(bb) {
      try {
        Mb(bb)
      } catch (Lb) {
        if (Lb instanceof pb) return !1;
        throw Lb
      }
      return !0
    }

    function jb(bb, Lb, Qb, Yb, Vb) {
      Array.isArray(Lb) || (Lb = [Lb]);
      let Hb = Lb => {
          var Qb;
          return null != (Qb = bb.isDirected() ? bb.successors(Lb) : bb.neighbors(Lb)) ? Qb : []
        },
        Sb = {};
      return Lb.forEach((function(Lb) {
        if (!bb.hasNode(Lb)) throw new Error("Graph does not have node: " + Lb);
        Vb = Ib(bb, Lb, "post" === Qb, Sb, Hb, Yb, Vb)
      })), Vb
    }

    function Ib(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      return Lb in Yb || (Yb[Lb] = !0, Qb || (Sb = Hb(Sb, Lb)), Vb(Lb).forEach((function(Lb) {
        Sb = Ib(bb, Lb, Qb, Yb, Vb, Hb, Sb)
      })), Qb && (Sb = Hb(Sb, Lb))), Sb
    }

    function Eb(bb, Lb, Qb) {
      return jb(bb, Lb, Qb, (function(bb, Lb) {
        return bb.push(Lb), bb
      }), [])
    }

    function Ob(bb, Lb) {
      return Eb(bb, Lb, "post")
    }

    function Bb(bb, Lb) {
      return Eb(bb, Lb, "pre")
    }

    function hb(bb, Lb) {
      var Qb;
      let Yb, Vb = new fb,
        Hb = {},
        Sb = new sb;

      function rb(bb) {
        let Qb = bb.v === Yb ? bb.w : bb.v,
          Vb = Sb.priority(Qb);
        if (void 0 !== Vb) {
          let rb = Lb(bb);
          rb < Vb && (Hb[Qb] = Yb, Sb.decrease(Qb, rb))
        }
      }
      if (0 === bb.nodeCount()) return Vb;
      bb.nodes().forEach((function(bb) {
        Sb.add(bb, Number.POSITIVE_INFINITY), Vb.setNode(bb)
      }));
      let mb = bb.nodes()[0];
      void 0 !== mb && Sb.decrease(mb, 0);
      let Ab = !1;
      for (; Sb.size() > 0;) {
        if (Yb = Sb.removeMin(), Yb in Hb) Vb.setEdge(Yb, Hb[Yb]);
        else {
          if (Ab) throw new Error("Input graph is not connected: " + bb);
          Ab = !0
        }
        null == (Qb = bb.nodeEdges(Yb)) || Qb.forEach(rb)
      }
      return Vb
    }

    function tb(bb, Lb, Qb, Yb) {
      return function(bb, Lb, Qb, Yb) {
        if (void 0 === Qb) return zb(bb, Lb, Qb, Yb);
        let Vb = !1,
          Hb = bb.nodes();
        for (let Sb = 0; Sb < Hb.length; Sb++) {
          let rb = Hb[Sb];
          if (void 0 === rb) continue;
          let fb = Yb(rb);
          for (let bb = 0; bb < fb.length; bb++) {
            let Lb = fb[bb];
            if (!Lb) continue;
            let Yb = Lb.v === rb ? Lb.v : Lb.w;
            Qb({
              v: Yb,
              w: Yb === Lb.v ? Lb.w : Lb.v
            }) < 0 && (Vb = !0)
          }
          if (Vb) return lb(bb, Lb, Qb, Yb)
        }
        return zb(bb, Lb, Qb, Yb)
      }(bb, Lb, Qb, null != Yb ? Yb : Lb => {
        var Qb;
        return null != (Qb = bb.outEdges(Lb)) ? Qb : []
      })
    }
    var Cb = fb;

    function qb(bb, Lb, Qb, Yb) {
      let Vb = Yb;
      for (; bb.hasNode(Vb);) Vb = db(Yb);
      return Qb.dummy = Lb, bb.setNode(Vb, Qb), Vb
    }

    function ub(bb) {
      let Lb = new Cb({
        multigraph: bb.isMultigraph()
      }).setGraph(bb.graph());
      return bb.nodes().forEach((Qb => {
        bb.children(Qb).length || Lb.setNode(Qb, bb.node(Qb))
      })), bb.edges().forEach((Qb => {
        Lb.setEdge(Qb, bb.edge(Qb))
      })), Lb
    }

    function cb(bb, Lb) {
      let Qb, Yb, Vb = bb.x,
        Hb = bb.y,
        Sb = Lb.x - Vb,
        rb = Lb.y - Hb,
        fb = bb.width / 2,
        mb = bb.height / 2;
      if (!Sb && !rb) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(rb) * fb > Math.abs(Sb) * mb ? (rb < 0 && (mb = -mb), Qb = mb * Sb / rb, Yb = mb) : (Sb < 0 && (fb = -fb), Qb = fb, Yb = fb * rb / Sb), {
        x: Vb + Qb,
        y: Hb + Yb
      }
    }

    function yb(bb) {
      let Lb = bL(Zb(bb) + 1).map((() => []));
      return bb.nodes().forEach((Qb => {
        let Yb = bb.node(Qb),
          Vb = Yb.rank;
        void 0 !== Vb && (Lb[Vb] || (Lb[Vb] = []), Lb[Vb][Yb.order] = Qb)
      })), Lb
    }

    function Wb(bb, Lb, Qb, Yb) {
      let Vb = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Vb.rank = Qb, Vb.order = Yb), qb(bb, "border", Vb, Lb)
    }
    var Db = 65535;

    function Ub(bb, Lb) {
      if (Lb.length > Db) {
        let Qb = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Db,
            Qb = [];
          for (let Yb = 0; Yb < bb.length; Yb += Lb) {
            let Vb = bb.slice(Yb, Yb + Lb);
            Qb.push(Vb)
          }
          return Qb
        }(Lb);
        return bb(...Qb.map((Lb => bb(...Lb))))
      }
      return bb(...Lb)
    }

    function Zb(bb) {
      let Lb = bb.nodes().map((Lb => {
        let Qb = bb.node(Lb).rank;
        return void 0 === Qb ? Number.MIN_VALUE : Qb
      }));
      return Ub(Math.max, Lb)
    }

    function nb(bb, Lb) {
      let Qb = Date.now();
      try {
        return Lb()
      } finally {
        console.log(bb + " time: " + (Date.now() - Qb) + "ms")
      }
    }

    function vb(bb, Lb) {
      return Lb()
    }
    var Rb = 0;

    function db(bb) {
      return bb + "" + ++Rb
    }

    function bL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Lb && (Lb = bb, bb = 0);
      let Yb = bb => bb < Lb;
      Qb < 0 && (Yb = bb => Lb < bb);
      let Vb = [];
      for (let Hb = bb; Yb(Hb); Hb += Qb) Vb.push(Hb);
      return Vb
    }

    function LL(bb, Lb) {
      let Qb = {};
      for (let Yb of Lb) void 0 !== bb[Yb] && (Qb[Yb] = bb[Yb]);
      return Qb
    }

    function QL(bb, Lb) {
      let Qb;
      return Qb = "string" == typeof Lb ? bb => bb[Lb] : Lb, Object.entries(bb).reduce(((bb, Lb) => {
        let [Yb, Vb] = Lb;
        return bb[Yb] = Qb(Vb, Yb), bb
      }), {})
    }
    var YL = "\0";

    function VL(bb, Lb, Qb) {
      var Yb, Vb, Hb, Sb, rb, fb;
      if (!(bb && Lb && Qb && "edge" === Lb.dummy && "edge" === Qb.dummy && Lb.edgeObj && Qb.edgeObj && bb[Lb.edgeObj.v] && bb[Qb.edgeObj.v] && bb[Lb.edgeObj.w] && bb[Qb.edgeObj.w])) return 0;
      let mb = !0;
      Lb.edgeObj.w === Qb.edgeObj.w && (mb = !1);
      let Ab = mb ? null != (Vb = null == (Yb = bb[Lb.edgeObj.v]) ? void 0 : Yb.rank) ? Vb : NaN : null != (Sb = null == (Hb = bb[Lb.edgeObj.w]) ? void 0 : Hb.rank) ? Sb : NaN,
        Fb = Object.entries(bb).find((bb => {
          var Qb, Yb;
          return (null == (Qb = bb[1].edgeObj) ? void 0 : Qb.v) === Lb.edgeObj.v && (null == (Yb = bb[1].edgeObj) ? void 0 : Yb.w) === Lb.edgeObj.w && bb[1].rank === Ab
        })),
        wb = Object.entries(bb).find((bb => {
          var Lb, Yb;
          return (null == (Lb = bb[1].edgeObj) ? void 0 : Lb.v) === Qb.edgeObj.v && (null == (Yb = bb[1].edgeObj) ? void 0 : Yb.w) === Qb.edgeObj.w && bb[1].rank === Ab
        }));
      if (!Fb || !wb) return 0;
      let Xb = null != (rb = Fb[1].order) ? rb : NaN,
        Gb = null != (fb = wb[1].order) ? fb : NaN;
      return isNaN(Xb - Gb) ? 0 : Xb - Gb
    }
    var HL = "3.1.1";

    function SL(bb) {
      bb._prev._next = bb._next, bb._next._prev = bb._prev, delete bb._next, delete bb._prev
    }

    function rL(bb, Lb) {
      if ("_next" !== bb && "_prev" !== bb) return Lb
    }
    var fL = class {
        constructor() {
          Vb(this, "_sentinel");
          let bb = {};
          bb._next = bb._prev = bb, this._sentinel = bb
        }
        dequeue() {
          let bb = this._sentinel,
            Lb = bb._prev;
          if (Lb !== bb) return SL(Lb), Lb
        }
        enqueue(bb) {
          let Lb = this._sentinel;
          bb._prev && bb._next && SL(bb), bb._next = Lb._next, Lb._next._prev = bb, Lb._next = bb, bb._prev = Lb
        }
        toString() {
          let bb = [],
            Lb = this._sentinel,
            Qb = Lb._prev;
          for (; Qb !== Lb;) bb.push(JSON.stringify(Qb, rL)), Qb = Qb._prev;
          return "[" + bb.join(", ") + "]"
        }
      },
      mL = () => 1;

    function AL(bb, Lb) {
      if (bb.nodeCount() <= 1) return [];
      let Qb = function(bb, Lb) {
        let Qb = new Cb,
          Yb = 0,
          Vb = 0;
        bb.nodes().forEach((bb => {
          Qb.setNode(bb, {
            v: bb,
            in: 0,
            out: 0
          })
        })), bb.edges().forEach((bb => {
          let Hb = Qb.edge(bb.v, bb.w) || 0,
            Sb = Lb(bb),
            rb = Hb + Sb;
          Qb.setEdge(bb.v, bb.w, rb);
          let fb = Qb.node(bb.v),
            mb = Qb.node(bb.w);
          Vb = Math.max(Vb, fb.out += Sb), Yb = Math.max(Yb, mb.in += Sb)
        }));
        let Hb = function(bb) {
            let Lb = [];
            for (let Qb = 0; Qb < bb; Qb++) Lb.push(Qb);
            return Lb
          }(Vb + Yb + 3).map((() => new fL)),
          Sb = Yb + 1;
        return Qb.nodes().forEach((bb => {
          wL(Hb, Sb, Qb.node(bb))
        })), {
          graph: Qb,
          buckets: Hb,
          zeroIdx: Sb
        }
      }(bb, Lb || mL);
      return function(bb, Lb, Qb) {
        var Yb;
        let Vb, Hb = [],
          Sb = Lb[Lb.length - 1],
          rb = Lb[0];
        for (; bb.nodeCount();) {
          for (; Vb = rb.dequeue();) FL(bb, Lb, Qb, Vb);
          for (; Vb = Sb.dequeue();) FL(bb, Lb, Qb, Vb);
          if (bb.nodeCount())
            for (let Sb = Lb.length - 2; Sb > 0; --Sb)
              if (Vb = null == (Yb = Lb[Sb]) ? void 0 : Yb.dequeue(), Vb) {
                Hb = Hb.concat(FL(bb, Lb, Qb, Vb, !0) || []);
                break
              }
        }
        return Hb
      }(Qb.graph, Qb.buckets, Qb.zeroIdx).flatMap((Lb => bb.outEdges(Lb.v, Lb.w) || []))
    }

    function FL(bb, Lb, Qb, Yb, Vb) {
      let Hb = [],
        Sb = Vb ? Hb : void 0;
      return (bb.inEdges(Yb.v) || []).forEach((Yb => {
        let Sb = bb.edge(Yb),
          rb = bb.node(Yb.v);
        Vb && Hb.push({
          v: Yb.v,
          w: Yb.w
        }), rb.out -= Sb, wL(Lb, Qb, rb)
      })), (bb.outEdges(Yb.v) || []).forEach((Yb => {
        let Vb = bb.edge(Yb),
          Hb = Yb.w,
          Sb = bb.node(Hb);
        Sb.in -= Vb, wL(Lb, Qb, Sb)
      })), bb.removeNode(Yb.v), Sb
    }

    function wL(bb, Lb, Qb) {
      var Yb, Vb, Hb;
      Qb.out ? Qb.in ? null == (Hb = bb[Qb.out - Qb.in + Lb]) || Hb.enqueue(Qb) : null == (Vb = bb[bb.length - 1]) || Vb.enqueue(Qb) : null == (Yb = bb[0]) || Yb.enqueue(Qb)
    }

    function XL(bb, Lb) {
      var Qb;
      ("greedy" === bb.graph().acyclicer ? AL(bb, (Qb = bb, bb => Qb.edge(bb).weight)) : function(bb, Lb) {
        let Qb = [],
          Yb = {},
          Vb = {};

        function Hb(Lb) {
          Object.hasOwn(Vb, Lb) || (Vb[Lb] = !0, Yb[Lb] = !0, bb.outEdges(Lb).forEach((bb => {
            Object.hasOwn(Yb, bb.w) ? Qb.push(bb) : Hb(bb.w)
          })), delete Yb[Lb])
        }

        function Sb(Hb) {
          var rb;
          Object.hasOwn(Vb, Hb) || (Vb[Hb] = !0, Yb[Hb] = !0, null == (rb = bb.outEdges(Hb)) || rb.forEach((Vb => {
            var rb, fb;
            Object.hasOwn(Yb, Vb.w) || (null == (rb = Lb.node(Hb)) ? void 0 : rb.rank) > (null == (fb = Lb.node(Vb.w)) ? void 0 : fb.rank) && function(bb, Lb, Qb) {
              let Yb = new Set;

              function Vb(Lb) {
                var Hb;
                if (bb.sources().includes(Lb)) return !0;
                Yb.add(Lb);
                for (let Sb of null != (Hb = bb.inEdges(Lb)) ? Hb : [])
                  if ((Sb.v !== Qb.v || Sb.w !== Qb.w) && !Yb.has(Sb.v) && Vb(Sb.v)) return !0;
                return !1
              }
              return Vb(Lb)
            }(bb, Vb.w, Vb) ? Qb.push(Vb) : Sb(Vb.w)
          })), delete Yb[Hb])
        }
        let rb = Hb;
        return Lb && "function" == typeof Lb.node && (rb = Sb), bb.sources().forEach(rb), bb.nodes().forEach(rb), Qb
      }(bb, null != Lb ? Lb : null)).forEach((Lb => {
        let Qb = bb.edge(Lb);
        bb.removeEdge(Lb), Qb.forwardName = Lb.name, Qb.reversed = !0, bb.setEdge(Lb.w, Lb.v, Qb, db("rev"))
      }))
    }

    function GL(bb) {
      bb.graph().dummyChains = [], bb.edges().forEach((Lb => function(bb, Lb) {
        let Qb, Yb, Vb, Hb = Lb.v,
          Sb = bb.node(Hb).rank,
          rb = Lb.w,
          fb = bb.node(rb).rank,
          mb = Lb.name,
          Ab = bb.edge(Lb),
          Fb = Ab.labelRank;
        if (fb === Sb + 1) return;
        for (bb.removeEdge(Lb), Vb = 0, ++Sb; Sb < fb; ++Vb, ++Sb) Ab.points = [], Yb = {
          width: 0,
          height: 0,
          edgeLabel: Ab,
          edgeObj: Lb,
          rank: Sb
        }, Qb = qb(bb, "edge", Yb, "_d"), Sb === Fb && (Yb.width = Ab.width, Yb.height = Ab.height, Yb.dummy = "edge-label", Yb.labelpos = Ab.labelpos), bb.setEdge(Hb, Qb, {
          weight: Ab.weight
        }, mb), 0 === Vb && bb.graph().dummyChains.push(Qb), Hb = Qb;
        bb.setEdge(Hb, rb, {
          weight: Ab.weight
        }, mb)
      }(bb, Lb)))
    }

    function TL(bb) {
      let Lb = {};
      bb.sources().forEach((function Qb(Yb) {
        let Vb = bb.node(Yb);
        if (Object.hasOwn(Lb, Yb)) return Vb.rank;
        Lb[Yb] = !0;
        let Hb = bb.outEdges(Yb),
          Sb = Hb ? Hb.map((Lb => null == Lb ? Number.POSITIVE_INFINITY : Qb(Lb.w) - bb.edge(Lb).minlen)) : [],
          rb = Ub(Math.min, Sb);
        return rb === Number.POSITIVE_INFINITY && (rb = 0), Vb.rank = rb
      }))
    }

    function kL(bb, Lb) {
      return bb.node(Lb.w).rank - bb.node(Lb.v).rank - bb.edge(Lb).minlen
    }
    var iL = function(bb) {
      let Lb = new Cb({
          directed: !1
        }),
        Qb = bb.nodes();
      if (0 === Qb.length) throw new Error("Graph must have at least one node");
      let Yb, Vb, Hb = Qb[0],
        Sb = bb.nodeCount();
      for (Lb.setNode(Hb, {}); aL(Lb, bb) < Sb && (Yb = lL(Lb, bb), Yb);) Vb = Lb.hasNode(Yb.v) ? kL(bb, Yb) : -kL(bb, Yb), NL(Lb, bb, Vb);
      return Lb
    };

    function aL(bb, Lb) {
      return bb.nodes().forEach((function Qb(Yb) {
        let Vb = Lb.nodeEdges(Yb);
        Vb && Vb.forEach((Vb => {
          let Hb = Vb.v,
            Sb = Yb === Hb ? Vb.w : Hb;
          !bb.hasNode(Sb) && !kL(Lb, Vb) && (bb.setNode(Sb, {}), bb.setEdge(Yb, Sb, {}), Qb(Sb))
        }))
      })), bb.nodeCount()
    }

    function lL(bb, Lb) {
      return Lb.edges().reduce(((Qb, Yb) => {
        let Vb = Number.POSITIVE_INFINITY;
        return bb.hasNode(Yb.v) !== bb.hasNode(Yb.w) && (Vb = kL(Lb, Yb)), Vb < Qb[0] ? [Vb, Yb] : Qb
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function NL(bb, Lb, Qb) {
      bb.nodes().forEach((bb => Lb.node(bb).rank += Qb))
    }
    var {
      preorder: sL,
      postorder: xL
    } = ib, zL = PL;

    function PL(bb) {
      bb = function(bb) {
        let Lb = (new Cb).setGraph(bb.graph());
        return bb.nodes().forEach((Qb => Lb.setNode(Qb, bb.node(Qb)))), bb.edges().forEach((Qb => {
          let Yb = Lb.edge(Qb.v, Qb.w) || {
              weight: 0,
              minlen: 1
            },
            Vb = bb.edge(Qb);
          Lb.setEdge(Qb.v, Qb.w, {
            weight: Yb.weight + Vb.weight,
            minlen: Math.max(Yb.minlen, Vb.minlen)
          })
        })), Lb
      }(bb), TL(bb);
      let Lb, Qb, Yb = iL(bb);
      for (eL(Yb), gL(Yb, bb); Lb = pL(Yb);) Qb = ML(Yb, bb, Lb), oL(Yb, bb, Lb, Qb)
    }

    function gL(bb, Lb) {
      let Qb = xL(bb, bb.nodes());
      Qb = Qb.slice(0, Qb.length - 1), Qb.forEach((Qb => function(bb, Lb, Qb) {
        let Yb = bb.node(Qb).parent,
          Vb = bb.edge(Qb, Yb);
        Vb.cutvalue = JL(bb, Lb, Qb)
      }(bb, Lb, Qb)))
    }

    function JL(bb, Lb, Qb) {
      let Yb = bb.node(Qb).parent,
        Vb = !0,
        Hb = Lb.edge(Qb, Yb),
        Sb = 0;
      Hb || (Vb = !1, Hb = Lb.edge(Yb, Qb)), Sb = Hb.weight;
      let rb = Lb.nodeEdges(Qb);
      return rb && rb.forEach((Hb => {
        let rb = Hb.v === Qb,
          fb = rb ? Hb.w : Hb.v;
        if (fb !== Yb) {
          let Yb = rb === Vb,
            mb = Lb.edge(Hb).weight;
          if (Sb += Yb ? mb : -mb, function(bb, Lb, Qb) {
              return bb.hasEdge(Lb, Qb)
            }(bb, Qb, fb)) {
            let Lb = bb.edge(Qb, fb).cutvalue;
            Sb += Yb ? -Lb : Lb
          }
        }
      })), Sb
    }

    function eL(bb, Lb) {
      arguments.length < 2 && (Lb = bb.nodes()[0]), KL(bb, {}, 1, Lb)
    }

    function KL(bb, Lb, Qb, Yb, Vb) {
      let Hb = Qb,
        Sb = bb.node(Yb);
      Lb[Yb] = !0;
      let rb = bb.neighbors(Yb);
      return rb && rb.forEach((Vb => {
        Object.hasOwn(Lb, Vb) || (Qb = KL(bb, Lb, Qb, Vb, Yb))
      })), Sb.low = Hb, Sb.lim = Qb++, Vb ? Sb.parent = Vb : delete Sb.parent, Qb
    }

    function pL(bb) {
      return bb.edges().find((Lb => bb.edge(Lb).cutvalue < 0))
    }

    function ML(bb, Lb, Qb) {
      let Yb = Qb.v,
        Vb = Qb.w;
      Lb.hasEdge(Yb, Vb) || (Yb = Qb.w, Vb = Qb.v);
      let Hb = bb.node(Yb),
        Sb = bb.node(Vb),
        rb = Hb,
        fb = !1;
      return Hb.lim > Sb.lim && (rb = Sb, fb = !0), Lb.edges().filter((Lb => fb === jL(bb, bb.node(Lb.v), rb) && fb !== jL(bb, bb.node(Lb.w), rb))).reduce(((bb, Qb) => kL(Lb, Qb) < kL(Lb, bb) ? Qb : bb))
    }

    function oL(bb, Lb, Qb, Yb) {
      let Vb = Qb.v,
        Hb = Qb.w;
      bb.removeEdge(Vb, Hb), bb.setEdge(Yb.v, Yb.w, {}), eL(bb), gL(bb, Lb),
        function(bb, Lb) {
          let Qb = bb.nodes().find((Lb => !bb.node(Lb).parent));
          if (!Qb) return;
          let Yb = sL(bb, [Qb]);
          Yb = Yb.slice(1), Yb.forEach((Qb => {
            let Yb = bb.node(Qb).parent,
              Vb = Lb.edge(Qb, Yb),
              Hb = !1;
            Vb || (Vb = Lb.edge(Yb, Qb), Hb = !0), Lb.node(Qb).rank = Lb.node(Yb).rank + (Hb ? Vb.minlen : -Vb.minlen)
          }))
        }(bb, Lb)
    }

    function jL(bb, Lb, Qb) {
      return Qb.low <= Lb.lim && Lb.lim <= Qb.lim
    }
    PL.initLowLimValues = eL, PL.initCutValues = gL, PL.calcCutValue = JL, PL.leaveEdge = pL, PL.enterEdge = ML, PL.exchangeEdges = oL;
    var IL = function(bb) {
      let Lb = bb.graph().ranker;
      if ("function" == typeof Lb) return Lb(bb);
      switch (Lb) {
        case "network-simplex":
        default:
          OL(bb);
          break;
        case "tight-tree":
          ! function(bb) {
            TL(bb), iL(bb)
          }(bb);
          break;
        case "longest-path":
          EL(bb);
        case "none":
      }
    };
    var EL = TL;

    function OL(bb) {
      zL(bb)
    }
    var BL = function(bb) {
      let Lb = function(bb) {
          let Lb = {},
            Qb = 0;

          function Yb(Vb) {
            let Hb = Qb;
            bb.children(Vb).forEach(Yb), Lb[Vb] = {
              low: Hb,
              lim: Qb++
            }
          }
          return bb.children(YL).forEach(Yb), Lb
        }(bb),
        Qb = bb.graph();
      if (!Array.isArray(Qb.dummyChains)) return;
      Qb.dummyChains.forEach((Qb => {
        let Yb = bb.node(Qb),
          Vb = Yb.edgeObj,
          Hb = function(bb, Lb, Qb, Yb) {
            let Vb, Hb = [],
              Sb = [],
              rb = Math.min(Lb[Qb].low, Lb[Yb].low),
              fb = Math.max(Lb[Qb].lim, Lb[Yb].lim);
            Vb = Qb;
            do {
              Vb = bb.parent(Vb), Hb.push(Vb)
            } while (Vb && (Lb[Vb].low > rb || fb > Lb[Vb].lim));
            let mb = Vb,
              Ab = Yb;
            for (;
              (Ab = bb.parent(Ab)) !== mb;) Sb.push(Ab);
            return {
              path: Hb.concat(Sb.reverse()),
              lca: mb
            }
          }(bb, Lb, Vb.v, Vb.w),
          Sb = Hb.path,
          rb = Hb.lca,
          fb = 0,
          mb = Sb[fb],
          Ab = !0;
        for (; Qb !== Vb.w;) {
          if (Yb = bb.node(Qb), Ab) {
            for (;
              (mb = Sb[fb]) !== rb && bb.node(mb).maxRank < Yb.rank;) fb++;
            mb === rb && (Ab = !1)
          }
          if (!Ab) {
            for (; fb < Sb.length - 1 && bb.node(Sb[fb + 1]).minRank <= Yb.rank;) fb++;
            mb = Sb[fb]
          }
          void 0 !== mb && bb.setParent(Qb, mb), Qb = bb.successors(Qb)[0]
        }
      }))
    };

    function hL(bb) {
      let Lb = qb(bb, "root", {}, "_root"),
        Qb = function(bb) {
          let Lb = {};

          function Qb(Yb, Vb) {
            let Hb = bb.children(Yb);
            Hb && Hb.length && Hb.forEach((bb => Qb(bb, Vb + 1))), Lb[Yb] = Vb
          }
          return bb.children(YL).forEach((bb => Qb(bb, 1))), Lb
        }(bb),
        Yb = Object.values(Qb),
        Vb = Ub(Math.max, Yb) - 1,
        Hb = 2 * Vb + 1;
      bb.graph().nestingRoot = Lb, bb.edges().forEach((Lb => bb.edge(Lb).minlen *= Hb));
      let Sb = function(bb) {
        return bb.edges().reduce(((Lb, Qb) => Lb + bb.edge(Qb).weight), 0)
      }(bb) + 1;
      bb.children(YL).forEach((Yb => {
        tL(bb, Lb, Hb, Sb, Vb, Qb, Yb)
      })), bb.graph().nodeRankFactor = Hb
    }

    function tL(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      var rb;
      let fb = bb.children(Sb);
      if (!fb.length) return void(Sb !== Lb && bb.setEdge(Lb, Sb, {
        weight: 0,
        minlen: Qb
      }));
      let mb = Wb(bb, "_bt"),
        Ab = Wb(bb, "_bb"),
        Fb = bb.node(Sb);
      bb.setParent(mb, Sb), Fb.borderTop = mb, bb.setParent(Ab, Sb), Fb.borderBottom = Ab, fb.forEach((rb => {
        var fb;
        tL(bb, Lb, Qb, Yb, Vb, Hb, rb);
        let Fb = bb.node(rb),
          wb = Fb.borderTop ? Fb.borderTop : rb,
          Xb = Fb.borderBottom ? Fb.borderBottom : rb,
          Gb = Fb.borderTop ? Yb : 2 * Yb,
          Tb = wb !== Xb ? 1 : Vb - (null != (fb = Hb[Sb]) ? fb : 0) + 1;
        bb.setEdge(mb, wb, {
          weight: Gb,
          minlen: Tb,
          nestingEdge: !0
        }), bb.setEdge(Xb, Ab, {
          weight: Gb,
          minlen: Tb,
          nestingEdge: !0
        })
      })), bb.parent(Sb) || bb.setEdge(Lb, mb, {
        weight: 0,
        minlen: Vb + (null != (rb = Hb[Sb]) ? rb : 0)
      })
    }
    var CL = function(bb) {
      bb.children(YL).forEach((function Lb(Qb) {
        let Yb = bb.children(Qb),
          Vb = bb.node(Qb);
        if (Yb.length && Yb.forEach(Lb), Vb && Object.hasOwn(Vb, "minRank")) {
          Vb.borderLeft = [], Vb.borderRight = [];
          for (let Lb = Vb.minRank, Yb = Vb.maxRank + 1; Lb < Yb; ++Lb) qL(bb, "borderLeft", "_bl", Qb, Vb, Lb), qL(bb, "borderRight", "_br", Qb, Vb, Lb)
        }
      }))
    };

    function qL(bb, Lb, Qb, Yb, Vb, Hb) {
      let Sb = {
          width: 0,
          height: 0,
          rank: Hb,
          borderType: Lb
        },
        rb = Vb[Lb][Hb - 1],
        fb = qb(bb, "border", Sb, Qb);
      Vb[Lb][Hb] = fb, bb.setParent(fb, Yb), rb && bb.setEdge(rb, fb, {
        weight: 1
      })
    }

    function uL(bb) {
      var Lb;
      let Qb = null == (Lb = bb.graph().rankdir) ? void 0 : Lb.toLowerCase();
      ("bt" === Qb || "rl" === Qb) && function(bb) {
        bb.nodes().forEach((Lb => WL(bb.node(Lb)))), bb.edges().forEach((Lb => {
          var Qb;
          let Yb = bb.edge(Lb);
          null == (Qb = Yb.points) || Qb.forEach(WL), Object.hasOwn(Yb, "y") && WL(Yb)
        }))
      }(bb), ("lr" === Qb || "rl" === Qb) && (function(bb) {
        bb.nodes().forEach((Lb => DL(bb.node(Lb)))), bb.edges().forEach((Lb => {
          var Qb;
          let Yb = bb.edge(Lb);
          null == (Qb = Yb.points) || Qb.forEach(DL), Object.hasOwn(Yb, "x") && DL(Yb)
        }))
      }(bb), cL(bb))
    }

    function cL(bb) {
      bb.nodes().forEach((Lb => yL(bb.node(Lb)))), bb.edges().forEach((Lb => yL(bb.edge(Lb))))
    }

    function yL(bb) {
      let Lb = bb.width;
      bb.width = bb.height, bb.height = Lb
    }

    function WL(bb) {
      bb.y = -bb.y
    }

    function DL(bb) {
      let Lb = bb.x;
      bb.x = bb.y, bb.y = Lb
    }

    function UL(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Qb = {},
        Yb = bb.nodes().filter((Lb => !bb.children(Lb).length)),
        Vb = Yb.map((Lb => bb.node(Lb).rank)),
        Hb = bL(Ub(Math.max, Vb) + 1).map((() => []));
      return Yb.sort(((Lb, Qb) => bb.node(Lb).rank - bb.node(Qb).rank)).forEach((function Yb(Vb) {
        if (Qb[Vb]) return;
        Qb[Vb] = !0;
        let Sb = bb.node(Vb);
        Hb[Sb.rank].push(Vb);
        let rb = bb.successors(Vb);
        rb && [...rb].sort(((Qb, Yb) => function(Qb, Yb) {
          let Vb = bb.node(Qb),
            Hb = bb.node(Yb);
          return VL(Lb, Vb, Hb)
        }(Qb, Yb))).forEach(Yb)
      })), Hb
    }

    function ZL(bb, Lb) {
      let Qb = 0;
      for (let Yb = 1; Yb < Lb.length; ++Yb) Qb += nL(bb, Lb[Yb - 1], Lb[Yb]);
      return Qb
    }

    function nL(bb, Lb, Qb) {
      let Yb = function(bb, Lb) {
          return bb.reduce(((bb, Qb, Yb) => (bb[Qb] = Lb[Yb], bb)), {})
        }(Qb, Qb.map(((bb, Lb) => Lb))),
        Vb = Lb.flatMap((Lb => {
          let Qb = bb.outEdges(Lb);
          return Qb ? Qb.map((Lb => ({
            pos: Yb[Lb.w],
            weight: bb.edge(Lb).weight
          }))).sort(((bb, Lb) => bb.pos - Lb.pos)) : []
        })),
        Hb = 1;
      for (; Hb < Qb.length;) Hb <<= 1;
      let Sb = 2 * Hb - 1;
      Hb -= 1;
      let rb = new Array(Sb).fill(0),
        fb = 0;
      return Vb.forEach((bb => {
        let Lb = bb.pos + Hb;
        rb[Lb] += bb.weight;
        let Qb = 0;
        for (; Lb > 0;) Lb % 2 && (Qb += rb[Lb + 1]), Lb = Lb - 1 >> 1, rb[Lb] += bb.weight;
        fb += bb.weight * Qb
      })), fb
    }

    function vL(bb, Lb) {
      let Qb = {};
      return bb.forEach(((bb, Lb) => {
          let Yb = {
            indegree: 0,
            in: [],
            out: [],
            vs: [bb.v],
            i: Lb
          };
          void 0 !== bb.barycenter && (Yb.barycenter = bb.barycenter, Yb.weight = bb.weight), Qb[bb.v] = Yb
        })), Lb.edges().forEach((bb => {
          let Lb = Qb[bb.v],
            Yb = Qb[bb.w];
          void 0 !== Lb && void 0 !== Yb && (Yb.indegree++, Lb.out.push(Yb))
        })),
        function(bb) {
          let Lb = [];

          function Qb(bb) {
            return Lb => {
              Lb.merged || (void 0 === Lb.barycenter || void 0 === bb.barycenter || Lb.barycenter >= bb.barycenter) && function(bb, Lb) {
                let Qb = 0,
                  Yb = 0;
                bb.weight && (Qb += bb.barycenter * bb.weight, Yb += bb.weight), Lb.weight && (Qb += Lb.barycenter * Lb.weight, Yb += Lb.weight), bb.vs = Lb.vs.concat(bb.vs), bb.barycenter = Qb / Yb, bb.weight = Yb, bb.i = Math.min(Lb.i, bb.i), Lb.merged = !0
              }(bb, Lb)
            }
          }

          function Yb(Lb) {
            return Qb => {
              Qb.in.push(Lb), 0 === --Qb.indegree && bb.push(Qb)
            }
          }
          for (; bb.length;) {
            let Vb = bb.pop();
            Lb.push(Vb), Vb.in.reverse().forEach(Qb(Vb)), Vb.out.forEach(Yb(Vb))
          }
          return Lb.filter((bb => !bb.merged)).map((bb => LL(bb, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Qb).filter((bb => !bb.indegree)))
    }

    function RL(bb, Lb, Qb, Yb, Vb) {
      let Hb = {},
        Sb = null,
        rb = null,
        fb = Vb;
      "boolean" == typeof Lb ? (fb = Lb, Hb = {}) : Lb && (Hb = Lb, Sb = null != Qb ? Qb : null, rb = null != Yb ? Yb : null);
      let mb = function(bb, Lb) {
          let Qb = {
            lhs: [],
            rhs: []
          };
          return bb.forEach((bb => {
            Lb(bb) ? Qb.lhs.push(bb) : Qb.rhs.push(bb)
          })), Qb
        }(bb, (bb => Object.hasOwn(bb, "barycenter"))),
        Ab = mb.lhs,
        Fb = mb.rhs.sort(((bb, Lb) => Lb.i - bb.i)),
        wb = [],
        Xb = 0,
        Gb = 0,
        Tb = 0;
      Ab.sort(function(bb, Lb, Qb) {
        return (Yb, Vb) => {
          if (Yb.barycenter < Vb.barycenter) return -1;
          if (Yb.barycenter > Vb.barycenter) return 1;
          if (bb && ("string" == typeof Yb.vs[0] || "string" == typeof Vb.vs[0])) {
            let Qb = bb.node(Yb.vs[0]),
              Hb = bb.node(Vb.vs[0]),
              Sb = VL(Lb, Qb, Hb);
            if (0 !== Sb) return Sb
          }
          return Qb ? Vb.i - Yb.i : Yb.i - Vb.i
        }
      }(rb, Sb, !!fb));
      for (let [ib, ab] of Object.entries(Hb)) {
        let bb = Ab.findIndex((bb => bb.vs[0] === ib));
        Ab.splice(bb + 1, 0, ab)
      }
      Tb = dL(wb, Fb, Tb), Ab.forEach((bb => {
        Tb += bb.vs.length, wb.push(bb.vs), Xb += bb.barycenter * bb.weight, Gb += bb.weight, Tb = dL(wb, Fb, Tb)
      }));
      let kb = {
        vs: wb.flat(1)
      };
      return Gb && (kb.barycenter = Xb / Gb, kb.weight = Gb), kb
    }

    function dL(bb, Lb, Qb) {
      let Yb;
      for (; Lb.length && (Yb = Lb[Lb.length - 1]).i <= Qb;) Lb.pop(), bb.push(Yb.vs), Qb++;
      return Qb
    }

    function bQ(bb, Lb, Qb, Yb, Vb) {
      var Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb;
      let kb = null,
        ib = Vb;
      "boolean" == typeof Yb ? (ib = Yb, kb = null) : void 0 !== Yb && (kb = Yb);
      let ab = bb.children(Lb),
        lb = bb.node(Lb),
        Nb = lb ? lb.borderLeft : void 0,
        sb = lb ? lb.borderRight : void 0,
        xb = {};
      Nb && (ab = ab.filter((bb => bb !== Nb && bb !== sb)));
      let zb = function(bb) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Lb => {
          let Qb = bb.inEdges(Lb);
          if (!Qb || !Qb.length) return {
            v: Lb
          };
          {
            let Yb = Qb.reduce(((Lb, Qb) => {
              let Yb = bb.edge(Qb),
                Vb = bb.node(Qb.v);
              return {
                sum: Lb.sum + Yb.weight * Vb.order,
                weight: Lb.weight + Yb.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Lb,
              barycenter: Yb.sum / Yb.weight,
              weight: Yb.weight
            }
          }
        }))
      }(bb, ab);
      zb.forEach((Lb => {
        if (bb.children(Lb.v).length) {
          let {
            result: Yb
          } = bQ(bb, Lb.v, Qb, kb, ib);
          xb[Lb.v] = Yb, Object.hasOwn(Yb, "barycenter") && function(bb, Lb) {
            void 0 !== bb.barycenter ? (bb.barycenter = (bb.barycenter * bb.weight + Lb.barycenter * Lb.weight) / (bb.weight + Lb.weight), bb.weight += Lb.weight) : (bb.barycenter = Lb.barycenter, bb.weight = Lb.weight)
          }(Lb, Yb)
        }
      }));
      let Pb = vL(zb, Qb);
      ! function(bb, Lb) {
        bb.forEach((bb => {
          bb.vs = bb.vs.flatMap((bb => Lb[bb] ? Lb[bb].vs : bb))
        }))
      }(Pb, xb);
      let gb = {},
        Jb = !1;
      for (let Kb = 0; Kb < Pb.length; Kb++)
        for (let Lb = Kb + 1; Lb < Pb.length; Lb++)
          if (Pb[Kb] && Pb[Lb] && null != (Hb = Pb[Kb]) && Hb.barycenter && null != (Sb = Pb[Lb]) && Sb.barycenter && (null == (rb = Pb[Kb]) ? void 0 : rb.barycenter) === Pb[Lb].barycenter) {
            let Qb = null != (mb = null == (fb = Pb[Kb]) ? void 0 : fb.vs[0]) ? mb : "",
              Yb = null != (Fb = null == (Ab = Pb[Lb]) ? void 0 : Ab.vs[0]) ? Fb : "",
              Vb = bb.node(Qb),
              Hb = bb.node(Yb);
            if ("edge" === Vb.dummy && "edge" === Hb.dummy && (null == (wb = Vb.edgeObj) ? void 0 : wb.v) === (null == (Xb = Hb.edgeObj) ? void 0 : Xb.v) && (null == (Gb = Vb.edgeObj) ? void 0 : Gb.w) === (null == (Tb = Hb.edgeObj) ? void 0 : Tb.w)) {
              if (Vb.edgeLabel.reversed) {
                gb[Yb] = Pb[Kb], Pb.splice(Kb, 1), Kb--;
                break
              }
              gb[Qb] = Pb[Lb], Pb.splice(Lb, 1), Lb--
            } else Jb = !0
          } let eb = RL(Pb, gb, kb, bb, ib);
      if (Nb && sb) {
        eb.vs = [Nb, eb.vs, sb].flat(1);
        let Lb = bb.predecessors(Nb);
        if (Lb && Lb.length) {
          let Qb = bb.node(Lb[0]),
            Yb = bb.predecessors(sb),
            Vb = bb.node(Yb[0]);
          Object.hasOwn(eb, "barycenter") || (eb.barycenter = 0, eb.weight = 0), eb.barycenter = (eb.barycenter * eb.weight + Qb.order + Vb.order) / (eb.weight + 2), eb.weight += 2
        }
      }
      return Object.defineProperty(eb, "result", {
        value: eb,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(eb, "usedBias", {
        value: Jb,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), eb
    }

    function LQ(bb, Lb, Qb, Yb) {
      Yb || (Yb = bb.nodes());
      let Vb = function(bb) {
          let Lb;
          for (; bb.hasNode(Lb = db("_root")););
          return Lb
        }(bb),
        Hb = new Cb({
          compound: !0
        }).setGraph({
          root: Vb
        }).setDefaultNodeLabel((Lb => bb.node(Lb)));
      return Yb.forEach((Yb => {
        let Sb = bb.node(Yb),
          rb = bb.parent(Yb);
        if (Sb.rank === Lb || Sb.minRank <= Lb && Lb <= Sb.maxRank) {
          Hb.setNode(Yb), Hb.setParent(Yb, rb || Vb);
          let fb = bb[Qb](Yb);
          fb && fb.forEach((Lb => {
            let Qb = Lb.v === Yb ? Lb.w : Lb.v,
              Vb = Hb.edge(Qb, Yb),
              Sb = void 0 !== Vb ? Vb.weight : 0;
            Hb.setEdge(Qb, Yb, {
              weight: bb.edge(Lb).weight + Sb
            })
          })), Object.hasOwn(Sb, "minRank") && Hb.setNode(Yb, {
            borderLeft: Sb.borderLeft[Lb],
            borderRight: Sb.borderRight[Lb]
          })
        }
      })), Hb
    }

    function QQ(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Lb.customOrder) return void Lb.customOrder(bb, QQ);
      let Yb = Zb(bb),
        Vb = YQ(bb, bL(1, Yb + 1), "inEdges"),
        Hb = YQ(bb, bL(Yb - 1, -1, -1), "outEdges"),
        Sb = UL(bb, Qb);
      if (HQ(bb, Sb), Lb.disableOptimalOrderHeuristic) return;
      let rb, fb = Number.POSITIVE_INFINITY,
        mb = Lb.constraints || [];
      for (let Ab = 0, Fb = 0; Fb < 4; ++Ab, ++Fb) {
        VQ(Ab % 2 ? Vb : Hb, Ab % 4 >= 2, mb, Qb), Sb = yb(bb);
        let Lb = ZL(bb, Sb);
        Lb < fb ? (Fb = 0, rb = Object.assign({}, Sb), fb = Lb) : Lb === fb && (rb = structuredClone(Sb))
      }
      HQ(bb, rb)
    }

    function YQ(bb, Lb, Qb) {
      let Yb = new Map,
        Vb = (bb, Lb) => {
          Yb.has(bb) || Yb.set(bb, []), Yb.get(bb).push(Lb)
        };
      for (let Hb of bb.nodes()) {
        let Lb = bb.node(Hb);
        if ("number" == typeof Lb.rank && Vb(Lb.rank, Hb), "number" == typeof Lb.minRank && "number" == typeof Lb.maxRank)
          for (let bb = Lb.minRank; bb <= Lb.maxRank; bb++) bb !== Lb.rank && Vb(bb, Hb)
      }
      return Lb.map((function(Lb) {
        return LQ(bb, Lb, Qb, Yb.get(Lb) || [])
      }))
    }

    function VQ(bb, Lb, Qb, Yb) {
      let Vb = !0,
        Hb = new Cb;
      bb.forEach((function(bb) {
        Qb.forEach((bb => Hb.setEdge(bb.left, bb.right)));
        let Sb = bb.graph().root,
          {
            result: rb,
            usedBias: fb
          } = bQ(bb, Sb, Hb, Yb, Vb);
        Lb && fb && (Vb = !Vb), rb.vs.forEach(((Lb, Qb) => bb.node(Lb).order = Qb)),
          function(bb, Lb, Qb) {
            let Yb, Vb = {};
            Qb.forEach((Qb => {
              let Hb, Sb, rb = bb.parent(Qb);
              for (; rb;) {
                if (Hb = bb.parent(rb), Hb ? (Sb = Vb[Hb], Vb[Hb] = rb) : (Sb = Yb, Yb = rb), Sb && Sb !== rb) return void Lb.setEdge(Sb, rb);
                rb = Hb
              }
            }))
          }(bb, Hb, rb.vs)
      }))
    }

    function HQ(bb, Lb) {
      Object.values(Lb).forEach((Lb => Lb.forEach(((Lb, Qb) => bb.node(Lb).order = Qb))))
    }

    function SQ(bb, Lb, Qb) {
      if (Lb > Qb) {
        let bb = Lb;
        Lb = Qb, Qb = bb
      }
      let Yb = bb[Lb];
      Yb || (bb[Lb] = Yb = {}), Yb[Qb] = !0
    }

    function rQ(bb, Lb, Qb) {
      if (Lb > Qb) {
        let bb = Lb;
        Lb = Qb, Qb = bb
      }
      let Yb = bb[Lb];
      return void 0 !== Yb && Object.hasOwn(Yb, Qb)
    }

    function fQ(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Hb = {},
        Sb = function(bb, Lb, Qb, Yb) {
          let Vb = new Cb,
            Hb = bb.graph(),
            Sb = function(bb, Lb, Qb) {
              return (Yb, Vb, Hb) => {
                let Sb, rb = Yb.node(Vb),
                  fb = Yb.node(Hb),
                  mb = 0;
                if (mb += rb.width / 2, Object.hasOwn(rb, "labelpos")) switch (rb.labelpos.toLowerCase()) {
                  case "l":
                    Sb = -rb.width / 2;
                    break;
                  case "r":
                    Sb = rb.width / 2
                }
                if (Sb && (mb += Qb ? Sb : -Sb), Sb = void 0, mb += (rb.dummy ? Lb : bb) / 2, mb += (fb.dummy ? Lb : bb) / 2, mb += fb.width / 2, Object.hasOwn(fb, "labelpos")) switch (fb.labelpos.toLowerCase()) {
                  case "l":
                    Sb = fb.width / 2;
                    break;
                  case "r":
                    Sb = -fb.width / 2
                }
                return Sb && (mb += Qb ? Sb : -Sb), mb
              }
            }(Hb.nodesep, Hb.edgesep, Yb);
          return Lb.forEach((Lb => {
            let Yb;
            Lb.forEach((Lb => {
              let Hb = Qb[Lb];
              if (void 0 !== Hb) {
                if (Vb.setNode(Hb), void 0 !== Yb) {
                  let rb = Qb[Yb];
                  if (void 0 !== rb) {
                    let Qb = Vb.edge(rb, Hb);
                    Vb.setEdge(rb, Hb, Math.max(Sb(bb, Lb, Yb), Qb || 0))
                  }
                }
                Yb = Lb
              }
            }))
          })), Vb
        }(bb, Lb, Qb, Vb),
        rb = Vb ? "borderLeft" : "borderRight";

      function fb(bb, Lb) {
        let Qb = Sb.nodes().slice(),
          Yb = {},
          Vb = Qb.pop();
        for (; Vb;) {
          if (Yb[Vb]) bb(Vb);
          else {
            Yb[Vb] = !0, Qb.push(Vb);
            for (let bb of Lb(Vb)) Qb.push(bb)
          }
          Vb = Qb.pop()
        }
      }
      return fb((function(bb) {
        let Lb = Sb.inEdges(bb);
        Hb[bb] = Lb ? Lb.reduce(((bb, Lb) => {
          var Qb;
          let Yb = null != (Qb = Hb[Lb.v]) ? Qb : 0,
            Vb = Sb.edge(Lb);
          return Math.max(bb, Yb + (void 0 !== Vb ? Vb : 0))
        }), 0) : 0
      }), (function(bb) {
        return Sb.predecessors(bb) || []
      })), fb((function(Lb) {
        let Qb = Sb.outEdges(Lb),
          Yb = Number.POSITIVE_INFINITY;
        Qb && (Yb = Qb.reduce(((bb, Lb) => {
          let Qb = Hb[Lb.w],
            Yb = Sb.edge(Lb);
          return Math.min(bb, (void 0 !== Qb ? Qb : 0) - (void 0 !== Yb ? Yb : 0))
        }), Number.POSITIVE_INFINITY));
        let Vb = bb.node(Lb);
        Yb !== Number.POSITIVE_INFINITY && Vb.borderType !== rb && (Hb[Lb] = Math.max(void 0 !== Hb[Lb] ? Hb[Lb] : 0, Yb))
      }), (function(bb) {
        return Sb.successors(bb) || []
      })), Object.keys(Yb).forEach((bb => {
        var Lb;
        let Yb = Qb[bb];
        void 0 !== Yb && (Hb[bb] = null != (Lb = Hb[Yb]) ? Lb : 0)
      })), Hb
    }

    function mQ(bb, Lb) {
      let Qb, Yb = yb(bb),
        Vb = Object.assign(function(bb, Lb) {
          let Qb = {};
          return Lb.length && Lb.reduce((function(Lb, Yb) {
            let Vb = 0,
              Hb = 0,
              Sb = Lb.length,
              rb = Yb[Yb.length - 1];
            return Yb.forEach(((Lb, fb) => {
              let mb = function(bb, Lb) {
                  if (bb.node(Lb).dummy) {
                    let Qb = bb.predecessors(Lb);
                    if (Qb) return Qb.find((Lb => bb.node(Lb).dummy))
                  }
                }(bb, Lb),
                Ab = mb ? bb.node(mb).order : Sb;
              (mb || Lb === rb) && (Yb.slice(Hb, fb + 1).forEach((Lb => {
                let Yb = bb.predecessors(Lb);
                Yb && Yb.forEach((Yb => {
                  let Hb = bb.node(Yb),
                    Sb = Hb.order;
                  (Sb < Vb || Ab < Sb) && (!Hb.dummy || !bb.node(Lb).dummy) && SQ(Qb, Yb, Lb)
                }))
              })), Hb = fb + 1, Vb = Ab)
            })), Yb
          })), Qb
        }(bb, Yb), function(bb, Lb) {
          let Qb = {};

          function Yb(Lb, Yb, Vb, Hb, Sb) {
            bL(Yb, Vb).forEach((Yb => {
              let Vb = Lb[Yb];
              if (void 0 !== Vb && bb.node(Vb).dummy) {
                let Lb = bb.predecessors(Vb);
                Lb && Lb.forEach((Lb => {
                  if (void 0 === Lb) return;
                  let Yb = bb.node(Lb);
                  Yb.dummy && (Yb.order < Hb || Yb.order > Sb) && SQ(Qb, Lb, Vb)
                }))
              }
            }))
          }
          return Lb.length && Lb.reduce((function(Lb, Qb) {
            let Vb = -1,
              Hb = -1,
              Sb = 0;
            return Qb.forEach(((rb, fb) => {
              if ("border" === bb.node(rb).dummy) {
                let Lb = bb.predecessors(rb);
                if (Lb && Lb.length) {
                  let rb = Lb[0];
                  if (void 0 === rb) return;
                  Hb = bb.node(rb).order, Yb(Qb, Sb, fb, Vb, Hb), Sb = fb, Vb = Hb
                }
              }
              Yb(Qb, Sb, Qb.length, Hb, Lb.length)
            })), Qb
          })), Qb
        }(bb, Yb)),
        Hb = {};
      ["u", "d"].forEach((Sb => {
        Qb = "u" === Sb ? Yb : Object.values(Yb).reverse(), ["l", "r"].forEach((Yb => {
          "r" === Yb && (Qb = Qb.map((bb => Object.values(bb).reverse())));
          let rb = function(bb, Lb, Qb, Yb, Vb) {
              let Hb = {},
                Sb = {},
                rb = {};
              return Lb.forEach((bb => {
                bb.forEach(((bb, Lb) => {
                  Hb[bb] = bb, Sb[bb] = bb, rb[bb] = Lb
                }))
              })), Lb.forEach((Lb => {
                let fb = -1,
                  mb = -1,
                  Ab = !1,
                  Fb = Lb,
                  wb = Lb.findIndex((Lb => (null == Vb ? void 0 : Vb.includes(Lb)) || AQ(Lb, bb, Vb)));
                wb > 0 && (Fb = [Lb[wb], ...Lb.slice(0, wb), ...Lb.slice(wb + 1)], Ab = !0), Fb.forEach((Lb => {
                  var Fb;
                  let wb = Yb(Lb);
                  if (wb && wb.length) {
                    null != Vb && Vb.includes(Lb) && (wb = wb.filter((Lb => AQ(Lb, bb, Vb))));
                    let Yb = wb.sort(((bb, Lb) => {
                        let Qb = rb[bb],
                          Yb = rb[Lb];
                        return (void 0 !== Qb ? Qb : 0) - (void 0 !== Yb ? Yb : 0)
                      })),
                      Xb = (Yb.length - 1) / 2;
                    for (let bb = Math.floor(Xb), Vb = Math.ceil(Xb); bb <= Vb; ++bb) {
                      let Vb = Yb[bb];
                      if (void 0 === Vb) continue;
                      let wb = rb[Vb];
                      if (void 0 !== wb && Sb[Lb] === Lb && fb < wb && rb[Vb] !== mb && !rQ(Qb, Lb, Vb)) {
                        let bb = Hb[Vb];
                        void 0 !== bb && (Sb[Vb] = Lb, Sb[Lb] = Hb[Lb] = bb, fb = wb, Ab && (fb = -1, mb = null != (Fb = rb[Vb]) ? Fb : -1, Ab = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Hb,
                align: Sb
              }
            }(bb, Qb, Vb, (Lb => ("u" === Sb ? bb.predecessors(Lb) : bb.successors(Lb)) || []), Lb),
            fb = fQ(bb, Qb, rb.root, rb.align, "r" === Yb);
          "r" === Yb && (fb = QL(fb, (bb => -bb))), Hb[Sb + Yb] = fb
        }))
      }));
      let Sb = function(bb, Lb) {
        return Object.values(Lb).reduce(((Lb, Qb) => {
          let Yb = Number.NEGATIVE_INFINITY,
            Vb = Number.POSITIVE_INFINITY;
          Object.entries(Qb).forEach((Lb => {
            let [Qb, Hb] = Lb, Sb = function(bb, Lb) {
              return bb.node(Lb).width
            }(bb, Qb) / 2;
            Yb = Math.max(Hb + Sb, Yb), Vb = Math.min(Hb - Sb, Vb)
          }));
          let Hb = Yb - Vb;
          return Hb < Lb[0] && (Lb = [Hb, Qb]), Lb
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(bb, Hb);
      return function(bb, Lb) {
          let Qb = Object.values(Lb),
            Yb = Ub(Math.min, Qb),
            Vb = Ub(Math.max, Qb);
          ["u", "d"].forEach((Qb => {
            ["l", "r"].forEach((Hb => {
              let Sb = Qb + Hb,
                rb = bb[Sb];
              if (!rb || rb === Lb) return;
              let fb = Object.values(rb),
                mb = Yb - Ub(Math.min, fb);
              "l" !== Hb && (mb = Vb - Ub(Math.max, fb)), mb && (bb[Sb] = QL(rb, (bb => bb + mb)))
            }))
          }))
        }(Hb, Sb),
        function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Qb = bb.ul;
          return Qb ? QL(Qb, ((Qb, Yb) => {
            var Vb, Hb;
            if (Lb) {
              let Qb = Lb.toLowerCase(),
                Vb = bb[Qb];
              if (Vb && void 0 !== Vb[Yb]) return Vb[Yb]
            }
            let Sb = Object.values(bb).map((bb => {
              let Lb = bb[Yb];
              return void 0 !== Lb ? Lb : 0
            })).sort(((bb, Lb) => bb - Lb));
            return ((null != (Vb = Sb[1]) ? Vb : 0) + (null != (Hb = Sb[2]) ? Hb : 0)) / 2
          })) : {}
        }(Hb, bb.graph().align)
    }

    function AQ(bb, Lb, Qb) {
      var Yb;
      if (!Qb) return !1;
      let Vb = null == (Yb = Lb.node(bb)) ? void 0 : Yb.edgeObj;
      if (!Vb || Lb.node(bb).edgeLabel.reversed) return !1;
      let Hb = Qb.indexOf(null == Vb ? void 0 : Vb.v),
        Sb = Qb.indexOf(null == Vb ? void 0 : Vb.w);
      return -1 !== Hb && -1 !== Sb && Hb === (Sb + 1) % Qb.length || Hb === (Sb - 1) % Qb.length
    }

    function FQ(bb, Lb) {
      (function(bb) {
        let Lb = yb(bb),
          Qb = bb.graph(),
          Yb = Qb.ranksep,
          Vb = Qb.rankalign,
          Hb = 0;
        Lb.forEach((Lb => {
          let Qb = Lb.reduce(((Lb, Qb) => {
            var Yb;
            let Vb = null != (Yb = bb.node(Qb).height) ? Yb : 0;
            return Lb > Vb ? Lb : Vb
          }), 0);
          Lb.forEach((Lb => {
            let Yb = bb.node(Lb);
            Yb.y = "top" === Vb ? Hb + Yb.height / 2 : "bottom" === Vb ? Hb + Qb - Yb.height / 2 : Hb + Qb / 2
          })), Hb += Qb + Yb
        }))
      })(bb = ub(bb)), Object.entries(mQ(bb, Lb)).forEach((Lb => {
        let [Qb, Yb] = Lb;
        return bb.node(Qb).x = Yb
      }))
    }
    var wQ = new WeakMap;

    function XQ(bb) {
      return TQ(bb, vb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), bb
    }

    function GQ(bb, Lb, Qb) {
      let Yb = Lb;
      for (; void 0 !== Yb;) {
        let Lb = bb.parent(Yb);
        if (Lb === Qb) return Yb;
        Yb = Lb
      }
    }

    function TQ(bb, Lb, Qb) {
      var Yb;
      let Vb = bb.nodes().filter((Lb => bb.children(Lb).length)),
        Hb = {};
      Vb.forEach((Yb => {
        let Vb = bb.node(Yb);
        if (Vb && Vb.rankdir) {
          let Sb = new Cb({
            multigraph: !0,
            compound: !0
          });
          Sb.setGraph({
            rankdir: Vb.rankdir
          });
          let rb = bb.children(Yb);
          rb.forEach((Lb => {
            let Qb = {
              ...bb.node(Lb)
            };
            Sb.setNode(Lb, Qb);
            let Vb = bb.parent(Lb);
            Vb && Vb !== Yb && rb.includes(Vb) && Sb.setParent(Lb, Vb)
          }));
          let fb = new Set;
          bb.edges().forEach((Lb => {
            let Qb = GQ(bb, Lb.v, Yb),
              Vb = GQ(bb, Lb.w, Yb);
            if (Qb && Vb && Qb !== Vb) {
              let Yb = `${Qb}\0${Vb}`;
              fb.has(Yb) || (fb.add(Yb), Sb.setEdge(Qb, Vb, {
                ...bb.edge(Lb)
              }))
            }
          })), TQ(Sb, Lb, Qb);
          let mb = JQ(Sb);
          kQ(mb, Lb, Qb, null), iQ(Sb, mb);
          let Ab = 1 / 0,
            Fb = 1 / 0,
            wb = -1 / 0,
            Xb = -1 / 0;
          Sb.nodes().forEach((bb => {
            if (bb === Yb) return;
            let Lb = Sb.node(bb);
            Lb && "number" == typeof Lb.x && "number" == typeof Lb.y && "number" == typeof Lb.width && "number" == typeof Lb.height && (Ab = Math.min(Ab, Lb.x - Lb.width / 2), wb = Math.max(wb, Lb.x + Lb.width / 2), Fb = Math.min(Fb, Lb.y - Lb.height / 2), Xb = Math.max(Xb, Lb.y + Lb.height / 2))
          })), (!isFinite(Ab) || !isFinite(Fb) || !isFinite(wb) || !isFinite(Xb)) && (Ab = Fb = 0, wb = Xb = 0);
          let Gb = wb - Ab,
            Tb = Xb - Fb;
          Hb[Yb] = {
            minX: Ab,
            uQ: Fb,
            maxX: wb,
            cQ: Xb,
            width: Gb,
            height: Tb,
            offsetX: Ab,
            offsetY: Fb
          }, Vb._dagreClusterSubgraph = Sb
        }
      }));
      let Sb = [],
        rb = new Map;
      Vb.forEach((Lb => {
        let Qb = bb.node(Lb);
        Qb && Qb.rankdir && Hb[Lb] && rb.set(Lb, (bb.children(Lb) || []).filter((bb => bb !== Lb)))
      }));
      let fb = new Set([...rb.values()].flat()),
        mb = new Map;
      rb.forEach(((Lb, Qb) => {
        fb.has(Qb) || mb.set(Qb, (Lb => {
          let Qb = [],
            Yb = (bb.children(Lb) || []).filter((bb => bb !== Lb));
          for (; Yb.length > 0;) {
            let Lb = Yb.shift();
            Qb.push(Lb), (bb.children(Lb) || []).filter((bb => bb !== Lb)).forEach((bb => Yb.push(bb)))
          }
          return Qb
        })(Qb))
      }));
      let Ab = new Set([...mb.values()].flat()),
        Fb = bb => {
          for (let [Lb, Qb] of mb)
            if (Qb.includes(bb)) return Lb;
          return bb
        },
        wb = [];
      bb.edges().forEach((Lb => {
        (Ab.has(Lb.v) || Ab.has(Lb.w)) && wb.push({
          edge: Lb,
          label: bb.edge(Lb)
        })
      }));
      let Xb = new Map;
      Ab.forEach((Lb => {
        let Qb = bb.parent(Lb);
        Xb.set(Lb, "string" == typeof Qb ? Qb : void 0)
      })), mb.forEach(((Lb, Qb) => {
        let Yb = bb.node(Qb),
          Vb = [];
        Lb.forEach((Lb => {
          let Qb = bb.node(Lb);
          Qb && (Vb.push({
            id: Lb,
            node: Qb,
            parent: Xb.get(Lb)
          }), bb.removeNode(Lb))
        }));
        let rb = wb.filter((bb => {
            let {
              edge: Qb
            } = bb;
            return Lb.includes(Qb.v) || Lb.includes(Qb.w)
          })),
          fb = Hb[Qb];
        Yb && (Sb.push({
          clusterId: Qb,
          subgraph: Yb._dagreClusterSubgraph,
          bounds: fb,
          children: Lb,
          removedNodes: Vb,
          removedEdges: rb
        }), Yb.width = fb.width, Yb.height = fb.height)
      }));
      let Gb = new Set;
      wb.forEach((Lb => {
        let {
          edge: Qb,
          label: Yb
        } = Lb, Vb = Fb(Qb.v), Hb = Fb(Qb.w);
        if (Vb !== Hb && bb.hasNode(Vb) && bb.hasNode(Hb)) {
          let Lb = `${Vb}\0${Hb}`;
          Gb.has(Lb) || (Gb.add(Lb), bb.setEdge(Vb, Hb, {
            ...Yb,
            width: 0,
            height: 0
          }))
        }
      }));
      let Tb = JQ(bb),
        kb = kQ(Tb, Lb, Qb, null != (Yb = wQ.get(bb)) ? Yb : null);
      wQ.set(bb, kb), iQ(bb, Tb), Gb.forEach((Lb => {
        let Qb = Lb.indexOf("\0"),
          Yb = Lb.slice(0, Qb),
          Vb = Lb.slice(Qb + 1);
        bb.hasEdge(Yb, Vb) && bb.removeEdge(Yb, Vb)
      })), Sb.forEach((Lb => {
        let {
          clusterId: Qb,
          subgraph: Yb,
          bounds: Vb,
          removedNodes: Hb,
          removedEdges: Sb
        } = Lb;
        var rb, fb;
        let mb = bb.node(Qb),
          Ab = null != (rb = null == mb ? void 0 : mb.x) ? rb : 0,
          Fb = null != (fb = null == mb ? void 0 : mb.y) ? fb : 0,
          wb = (Vb.minX + Vb.maxX) / 2,
          Xb = (Vb.uQ + Vb.cQ) / 2;
        Hb.forEach((Lb => {
          let {
            id: Qb,
            node: Yb,
            parent: Vb
          } = Lb;
          bb.setNode(Qb, Yb), void 0 !== Vb && bb.setParent(Qb, Vb)
        })), Sb.forEach((Lb => {
          let {
            edge: Qb,
            label: Yb
          } = Lb;
          bb.setEdge(Qb, Yb)
        })), Yb.nodes().forEach((Lb => {
          if (Lb === Qb) return;
          let Vb = Yb.node(Lb),
            Hb = bb.node(Lb);
          Hb && Vb && "number" == typeof Vb.x && "number" == typeof Vb.y && (Hb.x = Ab + (Vb.x - wb), Hb.y = Fb + (Vb.y - Xb))
        })), delete mb._dagreClusterSubgraph
      })), Vb.forEach((Lb => {
        var Qb, Yb;
        let Vb = bb.node(Lb),
          Sb = Hb[Lb];
        if (Vb && Vb.rankdir && Vb._dagreClusterSubgraph && Sb) {
          let Hb = Vb._dagreClusterSubgraph,
            rb = null != (Qb = Vb.x) ? Qb : 0,
            fb = null != (Yb = Vb.y) ? Yb : 0,
            mb = (Sb.minX + Sb.maxX) / 2,
            Ab = (Sb.uQ + Sb.cQ) / 2;
          Hb.nodes().forEach((Qb => {
            if (Qb === Lb) return;
            let Yb = Hb.node(Qb),
              Vb = bb.node(Qb);
            if (Vb && Yb && "number" == typeof Yb.x && "number" == typeof Yb.y) {
              let bb = Yb.x - mb,
                Lb = Yb.y - Ab;
              Vb.x = rb + bb, Vb.y = fb + Lb
            }
          })), delete Vb._dagreClusterSubgraph
        }
      }))
    }

    function kQ(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Vb, Hb;
      let Sb = !1 !== (null == Qb ? void 0 : Qb.useDynamic),
        rb = Sb && null != (Vb = null == Yb ? void 0 : Yb.graph) ? Vb : null,
        fb = Sb && null != (Hb = null == Yb ? void 0 : Yb.rawNodes) ? Hb : null;
      Lb("    makeSpaceForEdgeLabels", (() => function(bb) {
        let Lb = bb.graph();
        Lb.ranksep /= 2, bb.edges().forEach((Qb => {
          var Yb;
          let Vb = bb.edge(Qb);
          Vb.minlen *= 2, "c" !== (null != (Yb = Vb.labelpos) ? Yb : "r").toLowerCase() && ("TB" === Lb.rankdir || "BT" === Lb.rankdir ? Vb.width += Vb.labeloffset : Vb.height += Vb.labeloffset)
        }))
      }(bb))), Lb("    removeSelfEdges", (() => function(bb) {
        bb.edges().forEach((Lb => {
          if (Lb.v === Lb.w) {
            let Qb = bb.node(Lb.v);
            Qb.selfEdges || (Qb.selfEdges = []), Qb.selfEdges.push({
              e: Lb,
              label: bb.edge(Lb)
            }), bb.removeEdge(Lb)
          }
        }))
      }(bb))), Lb("    acyclic", (() => XL(bb, rb))), Lb("    nestingGraph.run", (() => hL(bb))), Lb("    rank", (() => IL(ub(bb)))), Lb("    injectEdgeLabelProxies", (() => function(bb) {
        bb.edges().forEach((Lb => {
          let Qb = bb.edge(Lb);
          if (Qb.width && Qb.height) {
            let Qb = bb.node(Lb.v),
              Yb = {
                rank: (bb.node(Lb.w).rank - Qb.rank) / 2 + Qb.rank,
                e: Lb
              };
            qb(bb, "edge-proxy", Yb, "_ep")
          }
        }))
      }(bb))), Lb("    removeEmptyRanks", (() => function(bb) {
        let Lb = bb.nodes().map((Lb => bb.node(Lb).rank)).filter((bb => void 0 !== bb)),
          Qb = Ub(Math.min, Lb),
          Yb = [];
        bb.nodes().forEach((Lb => {
          let Vb = bb.node(Lb).rank - Qb;
          Yb[Vb] || (Yb[Vb] = []), Yb[Vb].push(Lb)
        }));
        let Vb = 0,
          Hb = bb.graph().nodeRankFactor;
        Array.from(Yb).forEach(((Lb, Qb) => {
          void 0 === Lb && Qb % Hb !== 0 ? --Vb : void 0 !== Lb && Vb && Lb.forEach((Lb => bb.node(Lb).rank += Vb))
        }))
      }(bb))), Lb("    nestingGraph.cleanup", (() => function(bb) {
        let Lb = bb.graph();
        bb.removeNode(Lb.nestingRoot), delete Lb.nestingRoot, bb.edges().forEach((Lb => {
          bb.edge(Lb).nestingEdge && bb.removeEdge(Lb)
        }))
      }(bb))), Lb("    normalizeRanks", (() => function(bb) {
        let Lb = bb.nodes().map((Lb => {
            let Qb = bb.node(Lb).rank;
            return void 0 === Qb ? Number.MAX_VALUE : Qb
          })),
          Qb = Ub(Math.min, Lb);
        bb.nodes().forEach((Lb => {
          let Yb = bb.node(Lb);
          Object.hasOwn(Yb, "rank") && (Yb.rank -= Qb)
        }))
      }(bb))), Lb("    assignRankMinMax", (() => function(bb) {
        let Lb = 0;
        bb.nodes().forEach((Qb => {
          let Yb = bb.node(Qb);
          Yb.borderTop && (Yb.minRank = bb.node(Yb.borderTop).rank, Yb.maxRank = bb.node(Yb.borderBottom).rank, Lb = Math.max(Lb, Yb.maxRank))
        })), bb.graph().maxRank = Lb
      }(bb))), Lb("    removeEdgeLabelProxies", (() => function(bb) {
        bb.nodes().forEach((Lb => {
          let Qb = bb.node(Lb);
          if ("edge-proxy" === Qb.dummy) {
            let Yb = Qb;
            bb.edge(Yb.e).labelRank = Qb.rank, bb.removeNode(Lb)
          }
        }))
      }(bb))), Lb("    normalize.run", (() => GL(bb))), Lb("    parentDummyChains", (() => BL(bb))), Lb("    addBorderSegments", (() => CL(bb))), Lb("    order", (() => QQ(bb, Qb, fb))), Lb("    insertSelfEdges", (() => function(bb) {
        yb(bb).forEach((Lb => {
          let Qb = 0;
          Lb.forEach(((Lb, Yb) => {
            let Vb = bb.node(Lb);
            "number" != typeof Vb.rank && (Vb.rank = 0), Vb.order = Yb + Qb, (Vb.selfEdges || []).forEach((Lb => {
              qb(bb, "selfedge", {
                width: Lb.label.width,
                height: Lb.label.height,
                rank: Vb.rank,
                order: Yb + ++Qb,
                e: Lb.e,
                edgeLabel: Lb.label
              }, "_se"), (!Array.isArray(Lb.label.points) || 7 !== Lb.label.points.length) && (Lb.label.points = [{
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
            })), delete Vb.selfEdges
          }))
        }))
      }(bb))), Lb("    adjustCoordinateSystem", (() => function(bb) {
        var Lb;
        let Qb = null == (Lb = bb.graph().rankdir) ? void 0 : Lb.toLowerCase();
        ("lr" === Qb || "rl" === Qb) && cL(bb)
      }(bb))), Lb("    position", (() => FQ(bb, Qb.corePath))), Lb("    positionSelfEdges", (() => function(bb) {
        bb.nodes().forEach((Lb => {
          let Qb = bb.node(Lb),
            Yb = bb => "number" == typeof bb && isFinite(bb);
          if ("selfedge" === Qb.dummy) {
            let Vb = Qb,
              Hb = bb.node(Vb.e.v),
              Sb = Yb(null == Hb ? void 0 : Hb.x) ? Hb.x : 0,
              rb = Yb(null == Hb ? void 0 : Hb.y) ? Hb.y : 0,
              fb = Yb(null == Hb ? void 0 : Hb.width) ? Hb.width : 0,
              mb = Yb(null == Hb ? void 0 : Hb.height) ? Hb.height : 0,
              Ab = Yb(Qb.x) ? Qb.x : Sb,
              Fb = Yb(Qb.y) ? Qb.y : rb,
              wb = fb / 2,
              Xb = mb / 2;
            Vb.edgeLabel.points = [{
              x: Ab + wb,
              y: Fb - Xb
            }, {
              x: Ab + wb,
              y: Fb - Xb
            }, {
              x: Ab,
              y: Fb
            }, {
              x: Ab - wb,
              y: Fb + Xb
            }, {
              x: Ab - wb,
              y: Fb + Xb
            }, {
              x: Ab,
              y: Fb
            }, {
              x: Ab,
              y: Fb
            }], Vb.edgeLabel.x = Ab, Vb.edgeLabel.y = Fb, bb.setEdge(Vb.e, Vb.edgeLabel), bb.removeNode(Lb)
          } else Qb && Array.isArray(Qb.selfEdges) && Qb.selfEdges.forEach((bb => {
            if (!Array.isArray(bb.label.points) || 7 !== bb.label.points.length) {
              let Lb = Yb(Qb.x) ? Qb.x : 0,
                Vb = Yb(Qb.y) ? Qb.y : 0,
                Hb = (Yb(Qb.width) ? Qb.width : 0) / 2,
                Sb = (Yb(Qb.height) ? Qb.height : 0) / 2;
              bb.label.points = [{
                x: Lb + Hb,
                y: Vb - Sb
              }, {
                x: Lb + Hb,
                y: Vb - Sb
              }, {
                x: Lb,
                y: Vb
              }, {
                x: Lb - Hb,
                y: Vb + Sb
              }, {
                x: Lb - Hb,
                y: Vb + Sb
              }, {
                x: Lb,
                y: Vb
              }, {
                x: Lb,
                y: Vb
              }]
            }
          }))
        }))
      }(bb)));
      let mb = JSON.parse(JSON.stringify(bb._nodes));
      return Lb("    removeBorderNodes", (() => function(bb) {
        bb.nodes().forEach((Lb => {
          if (bb.children(Lb).length) {
            let Qb = bb.node(Lb),
              Yb = bb.node(Qb.borderTop),
              Vb = bb.node(Qb.borderBottom),
              Hb = bb.node(Qb.borderLeft[Qb.borderLeft.length - 1]),
              Sb = bb.node(Qb.borderRight[Qb.borderRight.length - 1]);
            Qb.width = Math.abs(Sb.x - Hb.x), Qb.height = Math.abs(Vb.y - Yb.y), Qb.x = Hb.x + Qb.width / 2, Qb.y = Yb.y + Qb.height / 2
          }
        })), bb.nodes().forEach((Lb => {
          "border" === bb.node(Lb).dummy && bb.removeNode(Lb)
        }))
      }(bb))), Lb("    normalize.undo", (() => function(bb) {
        bb.graph().dummyChains.forEach((Lb => {
          let Qb, Yb = bb.node(Lb),
            Vb = Yb.edgeLabel;
          for (bb.setEdge(Yb.edgeObj, Vb); Yb.dummy;) Qb = bb.successors(Lb)[0], bb.removeNode(Lb), Vb.points.push({
            x: Yb.x,
            y: Yb.y
          }), "edge-label" === Yb.dummy && (Vb.x = Yb.x, Vb.y = Yb.y, Vb.width = Yb.width, Vb.height = Yb.height), Lb = Qb, Yb = bb.node(Lb)
        }))
      }(bb))), Lb("    fixupEdgeLabelCoords", (() => function(bb) {
        bb.edges().forEach((Lb => {
          let Qb = bb.edge(Lb);
          if (Object.hasOwn(Qb, "x")) switch (("l" === Qb.labelpos || "r" === Qb.labelpos) && (Qb.width -= Qb.labeloffset), Qb.labelpos) {
            case "l":
              Qb.x -= Qb.width / 2 + Qb.labeloffset;
              break;
            case "r":
              Qb.x += Qb.width / 2 + Qb.labeloffset
          }
        }))
      }(bb))), Lb("    undoCoordinateSystem", (() => uL(bb))), Lb("    translateGraph", (() => function(bb) {
        let Lb = Number.POSITIVE_INFINITY,
          Qb = 0,
          Yb = Number.POSITIVE_INFINITY,
          Vb = 0,
          Hb = bb.graph(),
          Sb = Hb.marginx || 0,
          rb = Hb.marginy || 0;

        function fb(bb) {
          let Hb = bb.x,
            Sb = bb.y,
            rb = bb.width,
            fb = bb.height;
          Lb = Math.min(Lb, Hb - rb / 2), Qb = Math.max(Qb, Hb + rb / 2), Yb = Math.min(Yb, Sb - fb / 2), Vb = Math.max(Vb, Sb + fb / 2)
        }
        bb.nodes().forEach((Lb => fb(bb.node(Lb)))), bb.edges().forEach((Lb => {
          let Qb = bb.edge(Lb);
          Object.hasOwn(Qb, "x") && fb(Qb)
        })), Lb -= Sb, Yb -= rb, bb.nodes().forEach((Qb => {
          let Vb = bb.node(Qb);
          Vb.x -= Lb, Vb.y -= Yb
        })), bb.edges().forEach((Qb => {
          let Vb = bb.edge(Qb);
          Vb.points.forEach((bb => {
            bb.x -= Lb, bb.y -= Yb
          })), Object.hasOwn(Vb, "x") && (Vb.x -= Lb), Object.hasOwn(Vb, "y") && (Vb.y -= Yb)
        })), Hb.width = Qb - Lb + Sb, Hb.height = Vb - Yb + rb
      }(bb))), Lb("    assignNodeIntersects", (() => function(bb) {
        bb.edges().forEach((Lb => {
          if (Lb.v === Lb.w) return;
          let Qb, Yb, Vb = bb.edge(Lb),
            Hb = bb.node(Lb.v),
            Sb = bb.node(Lb.w);
          Vb.points ? (Qb = Vb.points[0], Yb = Vb.points[Vb.points.length - 1]) : (Vb.points = [], Qb = Sb, Yb = Hb), Vb.points.unshift(cb(Hb, Qb)), Vb.points.push(cb(Sb, Yb))
        }))
      }(bb))), Lb("    reversePoints", (() => function(bb) {
        bb.edges().forEach((Lb => {
          let Qb = bb.edge(Lb);
          Qb.reversed && Qb.points.reverse()
        }))
      }(bb))), Lb("    acyclic.undo", (() => function(bb) {
        bb.edges().forEach((Lb => {
          let Qb = bb.edge(Lb);
          if (Qb.reversed) {
            bb.removeEdge(Lb);
            let Yb = Qb.forwardName;
            delete Qb.reversed, delete Qb.forwardName, bb.setEdge(Lb.w, Lb.v, Qb, Yb)
          }
        }))
      }(bb))), {
        graph: bb,
        rawNodes: mb
      }
    }

    function iQ(bb, Lb) {
      bb.nodes().forEach((Qb => {
        let Yb = bb.node(Qb),
          Vb = Lb.node(Qb);
        Yb && (Yb.x = Vb.x, Yb.y = Vb.y, Yb.order = Vb.order, Yb.rank = Vb.rank, Lb.children(Qb).length && (Yb.width = Vb.width, Yb.height = Vb.height))
      })), bb.edges().forEach((Qb => {
        let Yb = bb.edge(Qb),
          Vb = Lb.edge(Qb);
        Yb.points = Vb.points, Object.hasOwn(Vb, "x") && (Yb.x = Vb.x, Yb.y = Vb.y)
      })), bb.graph().width = Lb.graph().width, bb.graph().height = Lb.graph().height
    }
    var aQ = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      lQ = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      NQ = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      sQ = ["width", "height", "rank"],
      xQ = {
        width: 0,
        height: 0
      },
      zQ = ["minlen", "weight", "width", "height", "labeloffset"],
      PQ = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      gQ = ["labelpos"];

    function JQ(bb) {
      let Lb = new Cb({
          multigraph: !0,
          compound: !0
        }),
        Qb = KQ(bb.graph());
      return Lb.setGraph(Object.assign({}, lQ, eQ(Qb, aQ), LL(Qb, NQ))), bb.nodes().forEach((Qb => {
        let Yb = eQ(KQ(bb.node(Qb)), sQ);
        Object.keys(xQ).forEach((bb => {
          void 0 === Yb[bb] && (Yb[bb] = xQ[bb])
        })), Lb.setNode(Qb, Yb);
        let Vb = bb.parent(Qb);
        void 0 !== Vb && Lb.setParent(Qb, Vb)
      })), bb.edges().forEach((Qb => {
        let Yb = KQ(bb.edge(Qb));
        Lb.setEdge(Qb, Object.assign({}, PQ, eQ(Yb, zQ), LL(Yb, gQ)))
      })), Lb
    }

    function eQ(bb, Lb) {
      return QL(LL(bb, Lb), Number)
    }

    function KQ(bb) {
      let Lb = {};
      return bb && Object.entries(bb).forEach((bb => {
        let [Qb, Yb] = bb;
        "string" == typeof Qb && (Qb = Qb.toLowerCase()), Lb[Qb] = Yb
      })), Lb
    }

    function pQ(bb) {
      let Lb = yb(bb),
        Qb = new Cb({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return bb.nodes().forEach((Lb => {
        Qb.setNode(Lb, {
          label: Lb
        }), Qb.setParent(Lb, "layer" + bb.node(Lb).rank)
      })), bb.edges().forEach((bb => Qb.setEdge(bb.v, bb.w, {}, bb.name))), Lb.forEach(((bb, Lb) => {
        let Yb = "layer" + Lb;
        Qb.setNode(Yb, {
          rank: "same"
        }), bb.reduce(((bb, Lb) => (Qb.setEdge(bb, Lb, {
          style: "invis"
        }), Lb)))
      })), Qb
    }
    var MQ = {
        time: nb,
        notime: vb
      },
      oQ = {
        graphlib: Hb,
        version: HL,
        layout: XQ,
        debug: pQ,
        util: {
          time: nb,
          notime: vb
        }
      }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);