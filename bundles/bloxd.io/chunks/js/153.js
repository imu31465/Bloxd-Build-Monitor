/*! For license information please see wzxp2c.153.432af843.chunk.js.LICENSE.txt */
export const id = 153;
export const ids = [153];
export const modules = {
  9039: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      Graph: () => Pp,
      debug: () => ng,
      default: () => mg,
      graphlib: () => zp,
      layout: () => ig,
      util: () => Xg,
      version: () => Oo
    });
    var Zp = Object.defineProperty,
      Tp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Zp(pp, op, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gp
      }) : pp[op] = gp)(pp, "symbol" != typeof op ? op + "" : op, gp),
      zp = {};
    ((pp, op) => {
      for (var gp in op) Zp(pp, gp, {
        get: op[gp],
        enumerable: !0
      })
    })(zp, {
      Graph: () => Pp,
      alg: () => Up
    });
    var Op = Object.defineProperty,
      Dp = (pp, op) => {
        for (var gp in op) Op(pp, gp, {
          get: op[gp],
          enumerable: !0
        })
      },
      ap = class {
        constructor(pp) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, pp && (this._isDirected = !("directed" in pp) || pp.directed, this._isMultigraph = "multigraph" in pp && pp.multigraph, this._isCompound = "compound" in pp && pp.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(pp) {
          return this._label = pp, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(pp) {
          return this._defaultNodeLabelFn = "function" != typeof pp ? () => pp : pp, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((pp => 0 === Object.keys(this._in[pp]).length))
        }
        sinks() {
          return this.nodes().filter((pp => 0 === Object.keys(this._out[pp]).length))
        }
        setNodes(pp, op) {
          return pp.forEach((pp => {
            void 0 !== op ? this.setNode(pp, op) : this.setNode(pp)
          })), this
        }
        setNode(pp, op) {
          return pp in this._nodes ? (arguments.length > 1 && (this._nodes[pp] = op), this) : (this._nodes[pp] = arguments.length > 1 ? op : this._defaultNodeLabelFn(pp), this._isCompound && (this._parent[pp] = "\0", this._children[pp] = {}, this._children["\0"][pp] = !0), this._in[pp] = {}, this._preds[pp] = {}, this._out[pp] = {}, this._sucs[pp] = {}, ++this._nodeCount, this)
        }
        node(pp) {
          return this._nodes[pp]
        }
        hasNode(pp) {
          return pp in this._nodes
        }
        removeNode(pp) {
          if (pp in this._nodes) {
            let op = pp => this.removeEdge(this._edgeObjs[pp]);
            delete this._nodes[pp], this._isCompound && (this._removeFromParentsChildList(pp), delete this._parent[pp], this.children(pp).forEach((pp => {
              this.setParent(pp)
            })), delete this._children[pp]), Object.keys(this._in[pp]).forEach(op), delete this._in[pp], delete this._preds[pp], Object.keys(this._out[pp]).forEach(op), delete this._out[pp], delete this._sucs[pp], --this._nodeCount
          }
          return this
        }
        setParent(pp, op) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === op) op = "\0";
          else {
            for (let gp = op += ""; void 0 !== gp; gp = this.parent(gp))
              if (gp === pp) throw new Error("Setting " + op + " as parent of " + pp + " would create a cycle");
            this.setNode(op)
          }
          return this.setNode(pp), this._removeFromParentsChildList(pp), this._parent[pp] = op, this._children[op][pp] = !0, this
        }
        parent(pp) {
          if (this._isCompound) {
            let op = this._parent[pp];
            if ("\0" !== op) return op
          }
        }
        children() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let op = this._children[pp];
            if (op) return Object.keys(op)
          } else {
            if ("\0" === pp) return this.nodes();
            if (this.hasNode(pp)) return []
          }
          return []
        }
        predecessors(pp) {
          let op = this._preds[pp];
          if (op) return Object.keys(op)
        }
        successors(pp) {
          let op = this._sucs[pp];
          if (op) return Object.keys(op)
        }
        neighbors(pp) {
          let op = this.predecessors(pp);
          if (op) {
            let gp = new Set(op),
              Zp = this.successors(pp);
            if (Zp)
              for (let pp of Zp) gp.add(pp);
            return Array.from(gp.values())
          }
        }
        isLeaf(pp) {
          var op;
          let gp;
          return gp = this.isDirected() ? this.successors(pp) : this.neighbors(pp), 0 === (null != (op = null == gp ? void 0 : gp.length) ? op : 0)
        }
        filterNodes(pp) {
          let op = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          op.setGraph(this.graph()), Object.entries(this._nodes).forEach((gp => {
            let [Zp, Tp] = gp;
            pp(Zp) && op.setNode(Zp, Tp)
          })), Object.values(this._edgeObjs).forEach((pp => {
            op.hasNode(pp.v) && op.hasNode(pp.w) && op.setEdge(pp, this.edge(pp))
          }));
          let gp = {},
            Zp = pp => {
              let Tp = this.parent(pp);
              return !Tp || op.hasNode(Tp) ? (gp[pp] = Tp, Tp) : Tp in gp ? gp[Tp] : Zp(Tp)
            };
          return this._isCompound && op.nodes().forEach((pp => op.setParent(pp, Zp(pp)))), op
        }
        setDefaultEdgeLabel(pp) {
          return this._defaultEdgeLabelFn = "function" != typeof pp ? () => pp : pp, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(pp, op) {
          return pp.reduce(((pp, gp) => (void 0 !== op ? this.setEdge(pp, gp, op) : this.setEdge(pp, gp), gp))), this
        }
        setEdge(pp, op, gp, Zp) {
          let Tp, zp, Op, Dp, ap = !1;
          "object" == typeof pp && null !== pp && "v" in pp ? (Tp = pp.v, zp = pp.w, Op = pp.name, 2 === arguments.length && (Dp = op, ap = !0)) : (Tp = pp, zp = op, Op = Zp, arguments.length > 2 && (Dp = gp, ap = !0)), Tp = "" + Tp, zp = "" + zp, void 0 !== Op && (Op = "" + Op);
          let Ip = lp(this._isDirected, Tp, zp, Op);
          if (Ip in this._edgeLabels) return ap && (this._edgeLabels[Ip] = Dp), this;
          if (void 0 !== Op && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Tp), this.setNode(zp), this._edgeLabels[Ip] = ap ? Dp : this._defaultEdgeLabelFn(Tp, zp, Op);
          let bp = function(pp, op, gp, Zp) {
            let Tp = "" + op,
              zp = "" + gp;
            if (!pp && Tp > zp) {
              let pp = Tp;
              Tp = zp, zp = pp
            }
            let Op = {
              v: Tp,
              w: zp
            };
            return Zp && (Op.name = Zp), Op
          }(this._isDirected, Tp, zp, Op);
          return Tp = bp.v, zp = bp.w, Object.freeze(bp), this._edgeObjs[Ip] = bp, Bp(this._preds[zp], Tp), Bp(this._sucs[Tp], zp), this._in[zp][Ip] = bp, this._out[Tp][Ip] = bp, this._edgeCount++, this
        }
        edge(pp, op, gp) {
          let Zp = 1 === arguments.length ? bp(this._isDirected, pp) : lp(this._isDirected, pp, op, gp);
          return this._edgeLabels[Zp]
        }
        edgeAsObj(pp, op, gp) {
          let Zp = 1 === arguments.length ? this.edge(pp) : this.edge(pp, op, gp);
          return "object" != typeof Zp || null === Zp ? {
            label: Zp
          } : Zp
        }
        hasEdge(pp, op, gp) {
          return (1 === arguments.length ? bp(this._isDirected, pp) : lp(this._isDirected, pp, op, gp)) in this._edgeLabels
        }
        removeEdge(pp, op, gp) {
          let Zp = 1 === arguments.length ? bp(this._isDirected, pp) : lp(this._isDirected, pp, op, gp),
            Tp = this._edgeObjs[Zp];
          if (Tp) {
            let pp = Tp.v,
              op = Tp.w;
            delete this._edgeLabels[Zp], delete this._edgeObjs[Zp], Ip(this._preds[op], pp), Ip(this._sucs[pp], op), delete this._in[op][Zp], delete this._out[pp][Zp], this._edgeCount--
          }
          return this
        }
        inEdges(pp, op) {
          return this.isDirected() ? this.filterEdges(this._in[pp], pp, op) : this.nodeEdges(pp, op)
        }
        outEdges(pp, op) {
          return this.isDirected() ? this.filterEdges(this._out[pp], pp, op) : this.nodeEdges(pp, op)
        }
        nodeEdges(pp, op) {
          if (pp in this._nodes) return this.filterEdges({
            ...this._in[pp],
            ...this._out[pp]
          }, pp, op)
        }
        _removeFromParentsChildList(pp) {
          delete this._children[this._parent[pp]][pp]
        }
        filterEdges(pp, op, gp) {
          if (!pp) return;
          let Zp = Object.values(pp);
          return gp ? Zp.filter((pp => pp.v === op && pp.w === gp || pp.v === gp && pp.w === op)) : Zp
        }
      };

    function Bp(pp, op) {
      pp[op] ? pp[op]++ : pp[op] = 1
    }

    function Ip(pp, op) {
      void 0 !== pp[op] && !--pp[op] && delete pp[op]
    }

    function lp(pp, op, gp, Zp) {
      let Tp = "" + op,
        zp = "" + gp;
      if (!pp && Tp > zp) {
        let pp = Tp;
        Tp = zp, zp = pp
      }
      return Tp + "\x01" + zp + "\x01" + (void 0 === Zp ? "\0" : Zp)
    }

    function bp(pp, op) {
      return lp(pp, op.v, op.w, op.name)
    }

    function jp(pp) {
      let op = {
          options: {
            directed: pp.isDirected(),
            multigraph: pp.isMultigraph(),
            compound: pp.isCompound()
          },
          nodes: qp(pp),
          edges: Cp(pp)
        },
        gp = pp.graph();
      return void 0 !== gp && (op.value = structuredClone(gp)), op
    }

    function qp(pp) {
      return pp.nodes().map((op => {
        let gp = pp.node(op),
          Zp = pp.parent(op),
          Tp = {
            v: op
          };
        return void 0 !== gp && (Tp.value = gp), void 0 !== Zp && (Tp.parent = Zp), Tp
      }))
    }

    function Cp(pp) {
      return pp.edges().map((op => {
        let gp = pp.edge(op),
          Zp = {
            v: op.v,
            w: op.w
          };
        return void 0 !== op.name && (Zp.name = op.name), void 0 !== gp && (Zp.value = gp), Zp
      }))
    }

    function ip(pp) {
      let op = new ap(pp.options);
      return void 0 !== pp.value && op.setGraph(pp.value), pp.nodes.forEach((pp => {
        op.setNode(pp.v, pp.value), pp.parent && op.setParent(pp.v, pp.parent)
      })), pp.edges.forEach((pp => {
        op.setEdge({
          v: pp.v,
          w: pp.w,
          name: pp.name
        }, pp.value)
      })), op
    }
    Dp({}, {
      read: () => ip,
      write: () => jp
    });
    var Up = {};
    Dp(Up, {
      CycleException: () => Lp,
      bellmanFord: () => dp,
      components: () => Vp,
      dijkstra: () => Rp,
      dijkstraAll: () => Fp,
      findCycles: () => yp,
      floydWarshall: () => Jp,
      isAcyclic: () => Mp,
      postorder: () => Wp,
      preorder: () => cp,
      prim: () => Gp,
      shortestPaths: () => wp,
      tarjan: () => Ap,
      topsort: () => kp
    });
    var rp = () => 1;

    function dp(pp, op, gp, Zp) {
      return function(pp, op, gp, Zp) {
        let Tp, zp = {},
          Op = 0,
          Dp = pp.nodes(),
          ap = function(pp) {
            let op = zp[pp.v],
              Zp = zp[pp.w];
            if (!op || !Zp) return;
            let Op = gp(pp);
            op.distance + Op < Zp.distance && (zp[pp.w] = {
              distance: op.distance + Op,
              predecessor: pp.v
            }, Tp = !0)
          },
          Bp = function() {
            Dp.forEach((function(pp) {
              Zp(pp).forEach((function(op) {
                let gp = op.v === pp ? op.v : op.w,
                  Zp = gp === op.v ? op.w : op.v;
                ap({
                  v: gp,
                  w: Zp
                })
              }))
            }))
          };
        Dp.forEach((function(pp) {
          let gp = pp === op ? 0 : Number.POSITIVE_INFINITY;
          zp[pp] = {
            distance: gp,
            predecessor: ""
          }
        }));
        let Ip = Dp.length;
        for (let lp = 1; lp < Ip && (Tp = !1, Op++, Bp(), Tp); lp++);
        if (Op === Ip - 1 && (Tp = !1, Bp(), Tp)) throw new Error("The graph contains a negative weight cycle");
        return zp
      }(pp, String(op), gp || rp, Zp || function(op) {
        var gp;
        return null != (gp = pp.outEdges(op)) ? gp : []
      })
    }

    function Vp(pp) {
      let op, gp = {},
        Zp = [];

      function Tp(Zp) {
        var zp, Op;
        Zp in gp || (gp[Zp] = !0, op.push(Zp), null == (zp = pp.successors(Zp)) || zp.forEach(Tp), null == (Op = pp.predecessors(Zp)) || Op.forEach(Tp))
      }
      return pp.nodes().forEach((function(pp) {
        op = [], Tp(pp), op.length && Zp.push(op)
      })), Zp
    }
    var vp = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((pp => pp.key))
        }
        has(pp) {
          return pp in this._keyIndices
        }
        priority(pp) {
          let op = this._keyIndices[pp];
          if (void 0 !== op) return this._arr[op].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(pp, op) {
          let gp = this._keyIndices,
            Zp = String(pp);
          if (!(Zp in gp)) {
            let pp = this._arr,
              Tp = pp.length;
            return gp[Zp] = Tp, pp.push({
              key: Zp,
              priority: op
            }), this._decrease(Tp), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let pp = this._arr.pop();
          return delete this._keyIndices[pp.key], this._heapify(0), pp.key
        }
        decrease(pp, op) {
          let gp = this._keyIndices[pp];
          if (void 0 === gp) throw new Error(`Key not found: ${pp}`);
          let Zp = this._arr[gp].priority;
          if (op > Zp) throw new Error(`New priority is greater than current priority. Key: ${pp} Old: ${Zp} New: ${op}`);
          this._arr[gp].priority = op, this._decrease(gp)
        }
        _heapify(pp) {
          let op = this._arr,
            gp = 2 * pp,
            Zp = gp + 1,
            Tp = pp;
          gp < op.length && (Tp = op[gp].priority < op[Tp].priority ? gp : Tp, Zp < op.length && (Tp = op[Zp].priority < op[Tp].priority ? Zp : Tp), Tp !== pp && (this._swap(pp, Tp), this._heapify(Tp)))
        }
        _decrease(pp) {
          let op, gp = this._arr,
            Zp = gp[pp].priority;
          for (; 0 !== pp && (op = pp >> 1, !(gp[op].priority < Zp));) this._swap(pp, op), pp = op
        }
        _swap(pp, op) {
          let gp = this._arr,
            Zp = this._keyIndices,
            Tp = gp[pp],
            zp = gp[op];
          gp[pp] = zp, gp[op] = Tp, Zp[zp.key] = pp, Zp[Tp.key] = op
        }
      },
      Sp = () => 1;

    function Rp(pp, op, gp, Zp) {
      return function(pp, op, gp, Zp) {
        let Tp, zp, Op = {},
          Dp = new vp,
          ap = function(pp) {
            let op = pp.v !== Tp ? pp.v : pp.w,
              Zp = Op[op];
            if (!Zp) return;
            let ap = gp(pp),
              Bp = zp.distance + ap;
            if (ap < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + pp + " Weight: " + ap);
            Bp < Zp.distance && (Zp.distance = Bp, Zp.predecessor = Tp, Dp.decrease(op, Bp))
          };
        for (pp.nodes().forEach((function(pp) {
            let gp = pp === op ? 0 : Number.POSITIVE_INFINITY;
            Op[pp] = {
              distance: gp,
              predecessor: ""
            }, Dp.add(pp, gp)
          })); Dp.size() > 0;) {
          Tp = Dp.removeMin();
          let pp = Op[Tp];
          if (!pp || pp.distance === Number.POSITIVE_INFINITY) break;
          zp = pp, Zp(Tp).forEach(ap)
        }
        return Op
      }(pp, String(op), gp || Sp, Zp || function(op) {
        var gp;
        return null != (gp = pp.outEdges(op)) ? gp : []
      })
    }

    function Fp(pp, op, gp) {
      return pp.nodes().reduce((function(Zp, Tp) {
        return Zp[Tp] = Rp(pp, Tp, op, gp), Zp
      }), {})
    }

    function Ap(pp) {
      let op = 0,
        gp = [],
        Zp = {},
        Tp = [];

      function zp(Op) {
        var Dp;
        let ap = Zp[Op] = {
          onStack: !0,
          lowlink: op,
          index: op++
        };
        if (gp.push(Op), null == (Dp = pp.successors(Op)) || Dp.forEach((function(pp) {
            if (pp in Zp) {
              let op = Zp[pp];
              null != op && op.onStack && (ap.lowlink = Math.min(ap.lowlink, op.index))
            } else {
              zp(pp);
              let op = Zp[pp];
              op && (ap.lowlink = Math.min(ap.lowlink, op.lowlink))
            }
          })), ap.lowlink === ap.index) {
          let pp, op = [];
          do {
            pp = gp.pop();
            let Tp = Zp[pp];
            Tp && (Tp.onStack = !1), op.push(pp)
          } while (Op !== pp);
          Tp.push(op)
        }
      }
      return pp.nodes().forEach((function(pp) {
        pp in Zp || zp(pp)
      })), Tp
    }

    function yp(pp) {
      return Ap(pp).filter((function(op) {
        var gp;
        let Zp = op[0];
        return !!Zp && (op.length > 1 || 1 === op.length && (null != (gp = pp.outEdges(Zp, Zp)) ? gp : []).length > 0)
      }))
    }
    var sp = () => 1;

    function Jp(pp, op, gp) {
      return function(pp, op, gp) {
        let Zp = {},
          Tp = pp.nodes();
        return Tp.forEach((function(pp) {
          let zp = {};
          Zp[pp] = zp, zp[pp] = {
            distance: 0,
            predecessor: ""
          }, Tp.forEach((function(op) {
            pp !== op && (zp[op] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), gp(pp).forEach((function(gp) {
            let Zp = gp.v === pp ? gp.w : gp.v,
              Tp = op(gp);
            zp[Zp] = {
              distance: Tp,
              predecessor: pp
            }
          }))
        })), Tp.forEach((function(pp) {
          let op = Zp[pp];
          op && Tp.forEach((function(gp) {
            let zp = Zp[gp];
            zp && Tp.forEach((function(gp) {
              let Zp = zp[pp],
                Tp = op[gp],
                Op = zp[gp];
              if (Zp && Tp && Op) {
                let pp = Zp.distance + Tp.distance;
                pp < Op.distance && (Op.distance = pp, Op.predecessor = Tp.predecessor)
              }
            }))
          }))
        })), Zp
      }(pp, op || sp, gp || function(op) {
        var gp;
        return null != (gp = pp.outEdges(op)) ? gp : []
      })
    }
    var Lp = class extends Error {
      constructor(pp) {
        super(pp), this.name = "CycleException"
      }
    };

    function kp(pp) {
      let op = {},
        gp = {},
        Zp = [];
      if (pp.sinks().forEach((function Tp(zp) {
          var Op;
          if (zp in gp) throw new Lp;
          zp in op || (gp[zp] = !0, op[zp] = !0, null == (Op = pp.predecessors(zp)) || Op.forEach(Tp), delete gp[zp], Zp.push(zp))
        })), Object.keys(op).length !== pp.nodeCount()) throw new Lp;
      return Zp
    }

    function Mp(pp) {
      try {
        kp(pp)
      } catch (op) {
        if (op instanceof Lp) return !1;
        throw op
      }
      return !0
    }

    function np(pp, op, gp, Zp, Tp) {
      Array.isArray(op) || (op = [op]);
      let zp = op => {
          var gp;
          return null != (gp = pp.isDirected() ? pp.successors(op) : pp.neighbors(op)) ? gp : []
        },
        Op = {};
      return op.forEach((function(op) {
        if (!pp.hasNode(op)) throw new Error("Graph does not have node: " + op);
        Tp = Xp(pp, op, "post" === gp, Op, zp, Zp, Tp)
      })), Tp
    }

    function Xp(pp, op, gp, Zp, Tp, zp, Op) {
      return op in Zp || (Zp[op] = !0, gp || (Op = zp(Op, op)), Tp(op).forEach((function(op) {
        Op = Xp(pp, op, gp, Zp, Tp, zp, Op)
      })), gp && (Op = zp(Op, op))), Op
    }

    function mp(pp, op, gp) {
      return np(pp, op, gp, (function(pp, op) {
        return pp.push(op), pp
      }), [])
    }

    function Wp(pp, op) {
      return mp(pp, op, "post")
    }

    function cp(pp, op) {
      return mp(pp, op, "pre")
    }

    function Gp(pp, op) {
      var gp;
      let Zp, Tp = new ap,
        zp = {},
        Op = new vp;

      function Dp(pp) {
        let gp = pp.v === Zp ? pp.w : pp.v,
          Tp = Op.priority(gp);
        if (void 0 !== Tp) {
          let Dp = op(pp);
          Dp < Tp && (zp[gp] = Zp, Op.decrease(gp, Dp))
        }
      }
      if (0 === pp.nodeCount()) return Tp;
      pp.nodes().forEach((function(pp) {
        Op.add(pp, Number.POSITIVE_INFINITY), Tp.setNode(pp)
      }));
      let Bp = pp.nodes()[0];
      void 0 !== Bp && Op.decrease(Bp, 0);
      let Ip = !1;
      for (; Op.size() > 0;) {
        if (Zp = Op.removeMin(), Zp in zp) Tp.setEdge(Zp, zp[Zp]);
        else {
          if (Ip) throw new Error("Input graph is not connected: " + pp);
          Ip = !0
        }
        null == (gp = pp.nodeEdges(Zp)) || gp.forEach(Dp)
      }
      return Tp
    }

    function wp(pp, op, gp, Zp) {
      return function(pp, op, gp, Zp) {
        if (void 0 === gp) return Rp(pp, op, gp, Zp);
        let Tp = !1,
          zp = pp.nodes();
        for (let Op = 0; Op < zp.length; Op++) {
          let Dp = zp[Op];
          if (void 0 === Dp) continue;
          let ap = Zp(Dp);
          for (let pp = 0; pp < ap.length; pp++) {
            let op = ap[pp];
            if (!op) continue;
            let Zp = op.v === Dp ? op.v : op.w;
            gp({
              v: Zp,
              w: Zp === op.v ? op.w : op.v
            }) < 0 && (Tp = !0)
          }
          if (Tp) return dp(pp, op, gp, Zp)
        }
        return Rp(pp, op, gp, Zp)
      }(pp, op, gp, null != Zp ? Zp : op => {
        var gp;
        return null != (gp = pp.outEdges(op)) ? gp : []
      })
    }
    var Pp = ap;

    function Hp(pp, op, gp, Zp) {
      let Tp = Zp;
      for (; pp.hasNode(Tp);) Tp = po(Zp);
      return gp.dummy = op, pp.setNode(Tp, gp), Tp
    }

    function Yp(pp) {
      let op = new Pp({
        multigraph: pp.isMultigraph()
      }).setGraph(pp.graph());
      return pp.nodes().forEach((gp => {
        pp.children(gp).length || op.setNode(gp, pp.node(gp))
      })), pp.edges().forEach((gp => {
        op.setEdge(gp, pp.edge(gp))
      })), op
    }

    function xp(pp, op) {
      let gp, Zp, Tp = pp.x,
        zp = pp.y,
        Op = op.x - Tp,
        Dp = op.y - zp,
        ap = pp.width / 2,
        Bp = pp.height / 2;
      if (!Op && !Dp) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Dp) * ap > Math.abs(Op) * Bp ? (Dp < 0 && (Bp = -Bp), gp = Bp * Op / Dp, Zp = Bp) : (Op < 0 && (ap = -ap), gp = ap, Zp = ap * Dp / Op), {
        x: Tp + gp,
        y: zp + Zp
      }
    }

    function Qp(pp) {
      let op = oo(ep(pp) + 1).map((() => []));
      return pp.nodes().forEach((gp => {
        let Zp = pp.node(gp),
          Tp = Zp.rank;
        void 0 !== Tp && (op[Tp] || (op[Tp] = []), op[Tp][Zp.order] = gp)
      })), op
    }

    function Ep(pp, op, gp, Zp) {
      let Tp = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Tp.rank = gp, Tp.order = Zp), Hp(pp, "border", Tp, op)
    }
    var hp = 65535;

    function tp(pp, op) {
      if (op.length > hp) {
        let gp = function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hp,
            gp = [];
          for (let Zp = 0; Zp < pp.length; Zp += op) {
            let Tp = pp.slice(Zp, Zp + op);
            gp.push(Tp)
          }
          return gp
        }(op);
        return pp(...gp.map((op => pp(...op))))
      }
      return pp(...op)
    }

    function ep(pp) {
      let op = pp.nodes().map((op => {
        let gp = pp.node(op).rank;
        return void 0 === gp ? Number.MIN_VALUE : gp
      }));
      return tp(Math.max, op)
    }

    function fp(pp, op) {
      let gp = Date.now();
      try {
        return op()
      } finally {
        console.log(pp + " time: " + (Date.now() - gp) + "ms")
      }
    }

    function Kp(pp, op) {
      return op()
    }
    var Np = 0;

    function po(pp) {
      return pp + "" + ++Np
    }

    function oo(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == op && (op = pp, pp = 0);
      let Zp = pp => pp < op;
      gp < 0 && (Zp = pp => op < pp);
      let Tp = [];
      for (let zp = pp; Zp(zp); zp += gp) Tp.push(zp);
      return Tp
    }

    function go(pp, op) {
      let gp = {};
      for (let Zp of op) void 0 !== pp[Zp] && (gp[Zp] = pp[Zp]);
      return gp
    }

    function Zo(pp, op) {
      let gp;
      return gp = "string" == typeof op ? pp => pp[op] : op, Object.entries(pp).reduce(((pp, op) => {
        let [Zp, Tp] = op;
        return pp[Zp] = gp(Tp, Zp), pp
      }), {})
    }
    var To = "\0";

    function zo(pp, op, gp) {
      var Zp, Tp, zp, Op, Dp, ap;
      if (!(pp && op && gp && "edge" === op.dummy && "edge" === gp.dummy && op.edgeObj && gp.edgeObj && pp[op.edgeObj.v] && pp[gp.edgeObj.v] && pp[op.edgeObj.w] && pp[gp.edgeObj.w])) return 0;
      let Bp = !0;
      op.edgeObj.w === gp.edgeObj.w && (Bp = !1);
      let Ip = Bp ? null != (Tp = null == (Zp = pp[op.edgeObj.v]) ? void 0 : Zp.rank) ? Tp : NaN : null != (Op = null == (zp = pp[op.edgeObj.w]) ? void 0 : zp.rank) ? Op : NaN,
        lp = Object.entries(pp).find((pp => {
          var gp, Zp;
          return (null == (gp = pp[1].edgeObj) ? void 0 : gp.v) === op.edgeObj.v && (null == (Zp = pp[1].edgeObj) ? void 0 : Zp.w) === op.edgeObj.w && pp[1].rank === Ip
        })),
        bp = Object.entries(pp).find((pp => {
          var op, Zp;
          return (null == (op = pp[1].edgeObj) ? void 0 : op.v) === gp.edgeObj.v && (null == (Zp = pp[1].edgeObj) ? void 0 : Zp.w) === gp.edgeObj.w && pp[1].rank === Ip
        }));
      if (!lp || !bp) return 0;
      let jp = null != (Dp = lp[1].order) ? Dp : NaN,
        qp = null != (ap = bp[1].order) ? ap : NaN;
      return isNaN(jp - qp) ? 0 : jp - qp
    }
    var Oo = "3.1.1";

    function Do(pp) {
      pp._prev._next = pp._next, pp._next._prev = pp._prev, delete pp._next, delete pp._prev
    }

    function ao(pp, op) {
      if ("_next" !== pp && "_prev" !== pp) return op
    }
    var Bo = class {
        constructor() {
          Tp(this, "_sentinel");
          let pp = {};
          pp._next = pp._prev = pp, this._sentinel = pp
        }
        dequeue() {
          let pp = this._sentinel,
            op = pp._prev;
          if (op !== pp) return Do(op), op
        }
        enqueue(pp) {
          let op = this._sentinel;
          pp._prev && pp._next && Do(pp), pp._next = op._next, op._next._prev = pp, op._next = pp, pp._prev = op
        }
        toString() {
          let pp = [],
            op = this._sentinel,
            gp = op._prev;
          for (; gp !== op;) pp.push(JSON.stringify(gp, ao)), gp = gp._prev;
          return "[" + pp.join(", ") + "]"
        }
      },
      Io = () => 1;

    function bo(pp, op) {
      if (pp.nodeCount() <= 1) return [];
      let gp = function(pp, op) {
        let gp = new Pp,
          Zp = 0,
          Tp = 0;
        pp.nodes().forEach((pp => {
          gp.setNode(pp, {
            v: pp,
            in: 0,
            out: 0
          })
        })), pp.edges().forEach((pp => {
          let zp = gp.edge(pp.v, pp.w) || 0,
            Op = op(pp),
            Dp = zp + Op;
          gp.setEdge(pp.v, pp.w, Dp);
          let ap = gp.node(pp.v),
            Bp = gp.node(pp.w);
          Tp = Math.max(Tp, ap.out += Op), Zp = Math.max(Zp, Bp.in += Op)
        }));
        let zp = function(pp) {
            let op = [];
            for (let gp = 0; gp < pp; gp++) op.push(gp);
            return op
          }(Tp + Zp + 3).map((() => new Bo)),
          Op = Zp + 1;
        return gp.nodes().forEach((pp => {
          qo(zp, Op, gp.node(pp))
        })), {
          graph: gp,
          buckets: zp,
          zeroIdx: Op
        }
      }(pp, op || Io);
      return function(pp, op, gp) {
        var Zp;
        let Tp, zp = [],
          Op = op[op.length - 1],
          Dp = op[0];
        for (; pp.nodeCount();) {
          for (; Tp = Dp.dequeue();) jo(pp, op, gp, Tp);
          for (; Tp = Op.dequeue();) jo(pp, op, gp, Tp);
          if (pp.nodeCount())
            for (let Op = op.length - 2; Op > 0; --Op)
              if (Tp = null == (Zp = op[Op]) ? void 0 : Zp.dequeue(), Tp) {
                zp = zp.concat(jo(pp, op, gp, Tp, !0) || []);
                break
              }
        }
        return zp
      }(gp.graph, gp.buckets, gp.zeroIdx).flatMap((op => pp.outEdges(op.v, op.w) || []))
    }

    function jo(pp, op, gp, Zp, Tp) {
      let zp = [],
        Op = Tp ? zp : void 0;
      return (pp.inEdges(Zp.v) || []).forEach((Zp => {
        let Op = pp.edge(Zp),
          Dp = pp.node(Zp.v);
        Tp && zp.push({
          v: Zp.v,
          w: Zp.w
        }), Dp.out -= Op, qo(op, gp, Dp)
      })), (pp.outEdges(Zp.v) || []).forEach((Zp => {
        let Tp = pp.edge(Zp),
          zp = Zp.w,
          Op = pp.node(zp);
        Op.in -= Tp, qo(op, gp, Op)
      })), pp.removeNode(Zp.v), Op
    }

    function qo(pp, op, gp) {
      var Zp, Tp, zp;
      gp.out ? gp.in ? null == (zp = pp[gp.out - gp.in + op]) || zp.enqueue(gp) : null == (Tp = pp[pp.length - 1]) || Tp.enqueue(gp) : null == (Zp = pp[0]) || Zp.enqueue(gp)
    }

    function Co(pp, op) {
      var gp;
      ("greedy" === pp.graph().acyclicer ? bo(pp, (gp = pp, pp => gp.edge(pp).weight)) : function(pp, op) {
        let gp = [],
          Zp = {},
          Tp = {};

        function zp(op) {
          Object.hasOwn(Tp, op) || (Tp[op] = !0, Zp[op] = !0, pp.outEdges(op).forEach((pp => {
            Object.hasOwn(Zp, pp.w) ? gp.push(pp) : zp(pp.w)
          })), delete Zp[op])
        }

        function Op(zp) {
          var Dp;
          Object.hasOwn(Tp, zp) || (Tp[zp] = !0, Zp[zp] = !0, null == (Dp = pp.outEdges(zp)) || Dp.forEach((Tp => {
            var Dp, ap;
            Object.hasOwn(Zp, Tp.w) || (null == (Dp = op.node(zp)) ? void 0 : Dp.rank) > (null == (ap = op.node(Tp.w)) ? void 0 : ap.rank) && function(pp, op, gp) {
              let Zp = new Set;

              function Tp(op) {
                var zp;
                if (pp.sources().includes(op)) return !0;
                Zp.add(op);
                for (let Op of null != (zp = pp.inEdges(op)) ? zp : [])
                  if ((Op.v !== gp.v || Op.w !== gp.w) && !Zp.has(Op.v) && Tp(Op.v)) return !0;
                return !1
              }
              return Tp(op)
            }(pp, Tp.w, Tp) ? gp.push(Tp) : Op(Tp.w)
          })), delete Zp[zp])
        }
        let Dp = zp;
        return op && "function" == typeof op.node && (Dp = Op), pp.sources().forEach(Dp), pp.nodes().forEach(Dp), gp
      }(pp, null != op ? op : null)).forEach((op => {
        let gp = pp.edge(op);
        pp.removeEdge(op), gp.forwardName = op.name, gp.reversed = !0, pp.setEdge(op.w, op.v, gp, po("rev"))
      }))
    }

    function io(pp) {
      pp.graph().dummyChains = [], pp.edges().forEach((op => function(pp, op) {
        let gp, Zp, Tp, zp = op.v,
          Op = pp.node(zp).rank,
          Dp = op.w,
          ap = pp.node(Dp).rank,
          Bp = op.name,
          Ip = pp.edge(op),
          lp = Ip.labelRank;
        if (ap === Op + 1) return;
        for (pp.removeEdge(op), Tp = 0, ++Op; Op < ap; ++Tp, ++Op) Ip.points = [], Zp = {
          width: 0,
          height: 0,
          edgeLabel: Ip,
          edgeObj: op,
          rank: Op
        }, gp = Hp(pp, "edge", Zp, "_d"), Op === lp && (Zp.width = Ip.width, Zp.height = Ip.height, Zp.dummy = "edge-label", Zp.labelpos = Ip.labelpos), pp.setEdge(zp, gp, {
          weight: Ip.weight
        }, Bp), 0 === Tp && pp.graph().dummyChains.push(gp), zp = gp;
        pp.setEdge(zp, Dp, {
          weight: Ip.weight
        }, Bp)
      }(pp, op)))
    }

    function Uo(pp) {
      let op = {};
      pp.sources().forEach((function gp(Zp) {
        let Tp = pp.node(Zp);
        if (Object.hasOwn(op, Zp)) return Tp.rank;
        op[Zp] = !0;
        let zp = pp.outEdges(Zp),
          Op = zp ? zp.map((op => null == op ? Number.POSITIVE_INFINITY : gp(op.w) - pp.edge(op).minlen)) : [],
          Dp = tp(Math.min, Op);
        return Dp === Number.POSITIVE_INFINITY && (Dp = 0), Tp.rank = Dp
      }))
    }

    function ro(pp, op) {
      return pp.node(op.w).rank - pp.node(op.v).rank - pp.edge(op).minlen
    }
    var Vo = function(pp) {
      let op = new Pp({
          directed: !1
        }),
        gp = pp.nodes();
      if (0 === gp.length) throw new Error("Graph must have at least one node");
      let Zp, Tp, zp = gp[0],
        Op = pp.nodeCount();
      for (op.setNode(zp, {}); vo(op, pp) < Op && (Zp = So(op, pp), Zp);) Tp = op.hasNode(Zp.v) ? ro(pp, Zp) : -ro(pp, Zp), Ro(op, pp, Tp);
      return op
    };

    function vo(pp, op) {
      return pp.nodes().forEach((function gp(Zp) {
        let Tp = op.nodeEdges(Zp);
        Tp && Tp.forEach((Tp => {
          let zp = Tp.v,
            Op = Zp === zp ? Tp.w : zp;
          !pp.hasNode(Op) && !ro(op, Tp) && (pp.setNode(Op, {}), pp.setEdge(Zp, Op, {}), gp(Op))
        }))
      })), pp.nodeCount()
    }

    function So(pp, op) {
      return op.edges().reduce(((gp, Zp) => {
        let Tp = Number.POSITIVE_INFINITY;
        return pp.hasNode(Zp.v) !== pp.hasNode(Zp.w) && (Tp = ro(op, Zp)), Tp < gp[0] ? [Tp, Zp] : gp
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Ro(pp, op, gp) {
      pp.nodes().forEach((pp => op.node(pp).rank += gp))
    }
    var {
      preorder: Fo,
      postorder: Ao
    } = Up, yo = so;

    function so(pp) {
      pp = function(pp) {
        let op = (new Pp).setGraph(pp.graph());
        return pp.nodes().forEach((gp => op.setNode(gp, pp.node(gp)))), pp.edges().forEach((gp => {
          let Zp = op.edge(gp.v, gp.w) || {
              weight: 0,
              minlen: 1
            },
            Tp = pp.edge(gp);
          op.setEdge(gp.v, gp.w, {
            weight: Zp.weight + Tp.weight,
            minlen: Math.max(Zp.minlen, Tp.minlen)
          })
        })), op
      }(pp), Uo(pp);
      let op, gp, Zp = Vo(pp);
      for (ko(Zp), Jo(Zp, pp); op = no(Zp);) gp = Xo(Zp, pp, op), mo(Zp, pp, op, gp)
    }

    function Jo(pp, op) {
      let gp = Ao(pp, pp.nodes());
      gp = gp.slice(0, gp.length - 1), gp.forEach((gp => function(pp, op, gp) {
        let Zp = pp.node(gp).parent,
          Tp = pp.edge(gp, Zp);
        Tp.cutvalue = Lo(pp, op, gp)
      }(pp, op, gp)))
    }

    function Lo(pp, op, gp) {
      let Zp = pp.node(gp).parent,
        Tp = !0,
        zp = op.edge(gp, Zp),
        Op = 0;
      zp || (Tp = !1, zp = op.edge(Zp, gp)), Op = zp.weight;
      let Dp = op.nodeEdges(gp);
      return Dp && Dp.forEach((zp => {
        let Dp = zp.v === gp,
          ap = Dp ? zp.w : zp.v;
        if (ap !== Zp) {
          let Zp = Dp === Tp,
            Bp = op.edge(zp).weight;
          if (Op += Zp ? Bp : -Bp, function(pp, op, gp) {
              return pp.hasEdge(op, gp)
            }(pp, gp, ap)) {
            let op = pp.edge(gp, ap).cutvalue;
            Op += Zp ? -op : op
          }
        }
      })), Op
    }

    function ko(pp, op) {
      arguments.length < 2 && (op = pp.nodes()[0]), Mo(pp, {}, 1, op)
    }

    function Mo(pp, op, gp, Zp, Tp) {
      let zp = gp,
        Op = pp.node(Zp);
      op[Zp] = !0;
      let Dp = pp.neighbors(Zp);
      return Dp && Dp.forEach((Tp => {
        Object.hasOwn(op, Tp) || (gp = Mo(pp, op, gp, Tp, Zp))
      })), Op.low = zp, Op.lim = gp++, Tp ? Op.parent = Tp : delete Op.parent, gp
    }

    function no(pp) {
      return pp.edges().find((op => pp.edge(op).cutvalue < 0))
    }

    function Xo(pp, op, gp) {
      let Zp = gp.v,
        Tp = gp.w;
      op.hasEdge(Zp, Tp) || (Zp = gp.w, Tp = gp.v);
      let zp = pp.node(Zp),
        Op = pp.node(Tp),
        Dp = zp,
        ap = !1;
      return zp.lim > Op.lim && (Dp = Op, ap = !0), op.edges().filter((op => ap === Wo(pp, pp.node(op.v), Dp) && ap !== Wo(pp, pp.node(op.w), Dp))).reduce(((pp, gp) => ro(op, gp) < ro(op, pp) ? gp : pp))
    }

    function mo(pp, op, gp, Zp) {
      let Tp = gp.v,
        zp = gp.w;
      pp.removeEdge(Tp, zp), pp.setEdge(Zp.v, Zp.w, {}), ko(pp), Jo(pp, op),
        function(pp, op) {
          let gp = pp.nodes().find((op => !pp.node(op).parent));
          if (!gp) return;
          let Zp = Fo(pp, [gp]);
          Zp = Zp.slice(1), Zp.forEach((gp => {
            let Zp = pp.node(gp).parent,
              Tp = op.edge(gp, Zp),
              zp = !1;
            Tp || (Tp = op.edge(Zp, gp), zp = !0), op.node(gp).rank = op.node(Zp).rank + (zp ? Tp.minlen : -Tp.minlen)
          }))
        }(pp, op)
    }

    function Wo(pp, op, gp) {
      return gp.low <= op.lim && op.lim <= gp.lim
    }
    so.initLowLimValues = ko, so.initCutValues = Jo, so.calcCutValue = Lo, so.leaveEdge = no, so.enterEdge = Xo, so.exchangeEdges = mo;
    var co = function(pp) {
      let op = pp.graph().ranker;
      if ("function" == typeof op) return op(pp);
      switch (op) {
        case "network-simplex":
        default:
          wo(pp);
          break;
        case "tight-tree":
          ! function(pp) {
            Uo(pp), Vo(pp)
          }(pp);
          break;
        case "longest-path":
          Go(pp);
        case "none":
      }
    };
    var Go = Uo;

    function wo(pp) {
      yo(pp)
    }
    var Po = function(pp) {
      let op = function(pp) {
          let op = {},
            gp = 0;

          function Zp(Tp) {
            let zp = gp;
            pp.children(Tp).forEach(Zp), op[Tp] = {
              low: zp,
              lim: gp++
            }
          }
          return pp.children(To).forEach(Zp), op
        }(pp),
        gp = pp.graph();
      if (!Array.isArray(gp.dummyChains)) return;
      gp.dummyChains.forEach((gp => {
        let Zp = pp.node(gp),
          Tp = Zp.edgeObj,
          zp = function(pp, op, gp, Zp) {
            let Tp, zp = [],
              Op = [],
              Dp = Math.min(op[gp].low, op[Zp].low),
              ap = Math.max(op[gp].lim, op[Zp].lim);
            Tp = gp;
            do {
              Tp = pp.parent(Tp), zp.push(Tp)
            } while (Tp && (op[Tp].low > Dp || ap > op[Tp].lim));
            let Bp = Tp,
              Ip = Zp;
            for (;
              (Ip = pp.parent(Ip)) !== Bp;) Op.push(Ip);
            return {
              path: zp.concat(Op.reverse()),
              lca: Bp
            }
          }(pp, op, Tp.v, Tp.w),
          Op = zp.path,
          Dp = zp.lca,
          ap = 0,
          Bp = Op[ap],
          Ip = !0;
        for (; gp !== Tp.w;) {
          if (Zp = pp.node(gp), Ip) {
            for (;
              (Bp = Op[ap]) !== Dp && pp.node(Bp).maxRank < Zp.rank;) ap++;
            Bp === Dp && (Ip = !1)
          }
          if (!Ip) {
            for (; ap < Op.length - 1 && pp.node(Op[ap + 1]).minRank <= Zp.rank;) ap++;
            Bp = Op[ap]
          }
          void 0 !== Bp && pp.setParent(gp, Bp), gp = pp.successors(gp)[0]
        }
      }))
    };

    function Ho(pp) {
      let op = Hp(pp, "root", {}, "_root"),
        gp = function(pp) {
          let op = {};

          function gp(Zp, Tp) {
            let zp = pp.children(Zp);
            zp && zp.length && zp.forEach((pp => gp(pp, Tp + 1))), op[Zp] = Tp
          }
          return pp.children(To).forEach((pp => gp(pp, 1))), op
        }(pp),
        Zp = Object.values(gp),
        Tp = tp(Math.max, Zp) - 1,
        zp = 2 * Tp + 1;
      pp.graph().nestingRoot = op, pp.edges().forEach((op => pp.edge(op).minlen *= zp));
      let Op = function(pp) {
        return pp.edges().reduce(((op, gp) => op + pp.edge(gp).weight), 0)
      }(pp) + 1;
      pp.children(To).forEach((Zp => {
        uo(pp, op, zp, Op, Tp, gp, Zp)
      })), pp.graph().nodeRankFactor = zp
    }

    function uo(pp, op, gp, Zp, Tp, zp, Op) {
      var Dp;
      let ap = pp.children(Op);
      if (!ap.length) return void(Op !== op && pp.setEdge(op, Op, {
        weight: 0,
        minlen: gp
      }));
      let Bp = Ep(pp, "_bt"),
        Ip = Ep(pp, "_bb"),
        lp = pp.node(Op);
      pp.setParent(Bp, Op), lp.borderTop = Bp, pp.setParent(Ip, Op), lp.borderBottom = Ip, ap.forEach((Dp => {
        var ap;
        uo(pp, op, gp, Zp, Tp, zp, Dp);
        let lp = pp.node(Dp),
          bp = lp.borderTop ? lp.borderTop : Dp,
          jp = lp.borderBottom ? lp.borderBottom : Dp,
          qp = lp.borderTop ? Zp : 2 * Zp,
          Cp = bp !== jp ? 1 : Tp - (null != (ap = zp[Op]) ? ap : 0) + 1;
        pp.setEdge(Bp, bp, {
          weight: qp,
          minlen: Cp,
          nestingEdge: !0
        }), pp.setEdge(jp, Ip, {
          weight: qp,
          minlen: Cp,
          nestingEdge: !0
        })
      })), pp.parent(Op) || pp.setEdge(op, Bp, {
        weight: 0,
        minlen: Tp + (null != (Dp = zp[Op]) ? Dp : 0)
      })
    }
    var Yo = function(pp) {
      pp.children(To).forEach((function op(gp) {
        let Zp = pp.children(gp),
          Tp = pp.node(gp);
        if (Zp.length && Zp.forEach(op), Tp && Object.hasOwn(Tp, "minRank")) {
          Tp.borderLeft = [], Tp.borderRight = [];
          for (let op = Tp.minRank, Zp = Tp.maxRank + 1; op < Zp; ++op) xo(pp, "borderLeft", "_bl", gp, Tp, op), xo(pp, "borderRight", "_br", gp, Tp, op)
        }
      }))
    };

    function xo(pp, op, gp, Zp, Tp, zp) {
      let Op = {
          width: 0,
          height: 0,
          rank: zp,
          borderType: op
        },
        Dp = Tp[op][zp - 1],
        ap = Hp(pp, "border", Op, gp);
      Tp[op][zp] = ap, pp.setParent(ap, Zp), Dp && pp.setEdge(Dp, ap, {
        weight: 1
      })
    }

    function Qo(pp) {
      var op;
      let gp = null == (op = pp.graph().rankdir) ? void 0 : op.toLowerCase();
      ("bt" === gp || "rl" === gp) && function(pp) {
        pp.nodes().forEach((op => to(pp.node(op)))), pp.edges().forEach((op => {
          var gp;
          let Zp = pp.edge(op);
          null == (gp = Zp.points) || gp.forEach(to), Object.hasOwn(Zp, "y") && to(Zp)
        }))
      }(pp), ("lr" === gp || "rl" === gp) && (function(pp) {
        pp.nodes().forEach((op => eo(pp.node(op)))), pp.edges().forEach((op => {
          var gp;
          let Zp = pp.edge(op);
          null == (gp = Zp.points) || gp.forEach(eo), Object.hasOwn(Zp, "x") && eo(Zp)
        }))
      }(pp), Eo(pp))
    }

    function Eo(pp) {
      pp.nodes().forEach((op => ho(pp.node(op)))), pp.edges().forEach((op => ho(pp.edge(op))))
    }

    function ho(pp) {
      let op = pp.width;
      pp.width = pp.height, pp.height = op
    }

    function to(pp) {
      pp.y = -pp.y
    }

    function eo(pp) {
      let op = pp.x;
      pp.x = pp.y, pp.y = op
    }

    function fo(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        gp = {},
        Zp = pp.nodes().filter((op => !pp.children(op).length)),
        Tp = Zp.map((op => pp.node(op).rank)),
        zp = oo(tp(Math.max, Tp) + 1).map((() => []));
      return Zp.sort(((op, gp) => pp.node(op).rank - pp.node(gp).rank)).forEach((function Zp(Tp) {
        if (gp[Tp]) return;
        gp[Tp] = !0;
        let Op = pp.node(Tp);
        zp[Op.rank].push(Tp);
        let Dp = pp.successors(Tp);
        Dp && [...Dp].sort(((gp, Zp) => function(gp, Zp) {
          let Tp = pp.node(gp),
            zp = pp.node(Zp);
          return zo(op, Tp, zp)
        }(gp, Zp))).forEach(Zp)
      })), zp
    }

    function Ko(pp, op) {
      let gp = 0;
      for (let Zp = 1; Zp < op.length; ++Zp) gp += No(pp, op[Zp - 1], op[Zp]);
      return gp
    }

    function No(pp, op, gp) {
      let Zp = function(pp, op) {
          return pp.reduce(((pp, gp, Zp) => (pp[gp] = op[Zp], pp)), {})
        }(gp, gp.map(((pp, op) => op))),
        Tp = op.flatMap((op => {
          let gp = pp.outEdges(op);
          return gp ? gp.map((op => ({
            pos: Zp[op.w],
            weight: pp.edge(op).weight
          }))).sort(((pp, op) => pp.pos - op.pos)) : []
        })),
        zp = 1;
      for (; zp < gp.length;) zp <<= 1;
      let Op = 2 * zp - 1;
      zp -= 1;
      let Dp = new Array(Op).fill(0),
        ap = 0;
      return Tp.forEach((pp => {
        let op = pp.pos + zp;
        Dp[op] += pp.weight;
        let gp = 0;
        for (; op > 0;) op % 2 && (gp += Dp[op + 1]), op = op - 1 >> 1, Dp[op] += pp.weight;
        ap += pp.weight * gp
      })), ap
    }

    function pg(pp, op) {
      let gp = {};
      return pp.forEach(((pp, op) => {
          let Zp = {
            indegree: 0,
            in: [],
            out: [],
            vs: [pp.v],
            i: op
          };
          void 0 !== pp.barycenter && (Zp.barycenter = pp.barycenter, Zp.weight = pp.weight), gp[pp.v] = Zp
        })), op.edges().forEach((pp => {
          let op = gp[pp.v],
            Zp = gp[pp.w];
          void 0 !== op && void 0 !== Zp && (Zp.indegree++, op.out.push(Zp))
        })),
        function(pp) {
          let op = [];

          function gp(pp) {
            return op => {
              op.merged || (void 0 === op.barycenter || void 0 === pp.barycenter || op.barycenter >= pp.barycenter) && function(pp, op) {
                let gp = 0,
                  Zp = 0;
                pp.weight && (gp += pp.barycenter * pp.weight, Zp += pp.weight), op.weight && (gp += op.barycenter * op.weight, Zp += op.weight), pp.vs = op.vs.concat(pp.vs), pp.barycenter = gp / Zp, pp.weight = Zp, pp.i = Math.min(op.i, pp.i), op.merged = !0
              }(pp, op)
            }
          }

          function Zp(op) {
            return gp => {
              gp.in.push(op), 0 === --gp.indegree && pp.push(gp)
            }
          }
          for (; pp.length;) {
            let Tp = pp.pop();
            op.push(Tp), Tp.in.reverse().forEach(gp(Tp)), Tp.out.forEach(Zp(Tp))
          }
          return op.filter((pp => !pp.merged)).map((pp => go(pp, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(gp).filter((pp => !pp.indegree)))
    }

    function og(pp, op, gp, Zp, Tp) {
      let zp = {},
        Op = null,
        Dp = null,
        ap = Tp;
      "boolean" == typeof op ? (ap = op, zp = {}) : op && (zp = op, Op = null != gp ? gp : null, Dp = null != Zp ? Zp : null);
      let Bp = function(pp, op) {
          let gp = {
            lhs: [],
            rhs: []
          };
          return pp.forEach((pp => {
            op(pp) ? gp.lhs.push(pp) : gp.rhs.push(pp)
          })), gp
        }(pp, (pp => Object.hasOwn(pp, "barycenter"))),
        Ip = Bp.lhs,
        lp = Bp.rhs.sort(((pp, op) => op.i - pp.i)),
        bp = [],
        jp = 0,
        qp = 0,
        Cp = 0;
      Ip.sort(function(pp, op, gp) {
        return (Zp, Tp) => {
          if (Zp.barycenter < Tp.barycenter) return -1;
          if (Zp.barycenter > Tp.barycenter) return 1;
          if (pp && ("string" == typeof Zp.vs[0] || "string" == typeof Tp.vs[0])) {
            let gp = pp.node(Zp.vs[0]),
              zp = pp.node(Tp.vs[0]),
              Op = zo(op, gp, zp);
            if (0 !== Op) return Op
          }
          return gp ? Tp.i - Zp.i : Zp.i - Tp.i
        }
      }(Dp, Op, !!ap));
      for (let [Up, rp] of Object.entries(zp)) {
        let pp = Ip.findIndex((pp => pp.vs[0] === Up));
        Ip.splice(pp + 1, 0, rp)
      }
      Cp = gg(bp, lp, Cp), Ip.forEach((pp => {
        Cp += pp.vs.length, bp.push(pp.vs), jp += pp.barycenter * pp.weight, qp += pp.weight, Cp = gg(bp, lp, Cp)
      }));
      let ip = {
        vs: bp.flat(1)
      };
      return qp && (ip.barycenter = jp / qp, ip.weight = qp), ip
    }

    function gg(pp, op, gp) {
      let Zp;
      for (; op.length && (Zp = op[op.length - 1]).i <= gp;) op.pop(), pp.push(Zp.vs), gp++;
      return gp
    }

    function Zg(pp, op, gp, Zp, Tp) {
      var zp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp;
      let ip = null,
        Up = Tp;
      "boolean" == typeof Zp ? (Up = Zp, ip = null) : void 0 !== Zp && (ip = Zp);
      let rp = pp.children(op),
        dp = pp.node(op),
        Vp = dp ? dp.borderLeft : void 0,
        vp = dp ? dp.borderRight : void 0,
        Sp = {};
      Vp && (rp = rp.filter((pp => pp !== Vp && pp !== vp)));
      let Rp = function(pp) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((op => {
          let gp = pp.inEdges(op);
          if (!gp || !gp.length) return {
            v: op
          };
          {
            let Zp = gp.reduce(((op, gp) => {
              let Zp = pp.edge(gp),
                Tp = pp.node(gp.v);
              return {
                sum: op.sum + Zp.weight * Tp.order,
                weight: op.weight + Zp.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: op,
              barycenter: Zp.sum / Zp.weight,
              weight: Zp.weight
            }
          }
        }))
      }(pp, rp);
      Rp.forEach((op => {
        if (pp.children(op.v).length) {
          let {
            result: Zp
          } = Zg(pp, op.v, gp, ip, Up);
          Sp[op.v] = Zp, Object.hasOwn(Zp, "barycenter") && function(pp, op) {
            void 0 !== pp.barycenter ? (pp.barycenter = (pp.barycenter * pp.weight + op.barycenter * op.weight) / (pp.weight + op.weight), pp.weight += op.weight) : (pp.barycenter = op.barycenter, pp.weight = op.weight)
          }(op, Zp)
        }
      }));
      let Fp = pg(Rp, gp);
      ! function(pp, op) {
        pp.forEach((pp => {
          pp.vs = pp.vs.flatMap((pp => op[pp] ? op[pp].vs : pp))
        }))
      }(Fp, Sp);
      let Ap = {},
        yp = !1;
      for (let Jp = 0; Jp < Fp.length; Jp++)
        for (let op = Jp + 1; op < Fp.length; op++)
          if (Fp[Jp] && Fp[op] && null != (zp = Fp[Jp]) && zp.barycenter && null != (Op = Fp[op]) && Op.barycenter && (null == (Dp = Fp[Jp]) ? void 0 : Dp.barycenter) === Fp[op].barycenter) {
            let gp = null != (Bp = null == (ap = Fp[Jp]) ? void 0 : ap.vs[0]) ? Bp : "",
              Zp = null != (lp = null == (Ip = Fp[op]) ? void 0 : Ip.vs[0]) ? lp : "",
              Tp = pp.node(gp),
              zp = pp.node(Zp);
            if ("edge" === Tp.dummy && "edge" === zp.dummy && (null == (bp = Tp.edgeObj) ? void 0 : bp.v) === (null == (jp = zp.edgeObj) ? void 0 : jp.v) && (null == (qp = Tp.edgeObj) ? void 0 : qp.w) === (null == (Cp = zp.edgeObj) ? void 0 : Cp.w)) {
              if (Tp.edgeLabel.reversed) {
                Ap[Zp] = Fp[Jp], Fp.splice(Jp, 1), Jp--;
                break
              }
              Ap[gp] = Fp[op], Fp.splice(op, 1), op--
            } else yp = !0
          } let sp = og(Fp, Ap, ip, pp, Up);
      if (Vp && vp) {
        sp.vs = [Vp, sp.vs, vp].flat(1);
        let op = pp.predecessors(Vp);
        if (op && op.length) {
          let gp = pp.node(op[0]),
            Zp = pp.predecessors(vp),
            Tp = pp.node(Zp[0]);
          Object.hasOwn(sp, "barycenter") || (sp.barycenter = 0, sp.weight = 0), sp.barycenter = (sp.barycenter * sp.weight + gp.order + Tp.order) / (sp.weight + 2), sp.weight += 2
        }
      }
      return Object.defineProperty(sp, "result", {
        value: sp,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(sp, "usedBias", {
        value: yp,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), sp
    }

    function Tg(pp, op, gp, Zp) {
      Zp || (Zp = pp.nodes());
      let Tp = function(pp) {
          let op;
          for (; pp.hasNode(op = po("_root")););
          return op
        }(pp),
        zp = new Pp({
          compound: !0
        }).setGraph({
          root: Tp
        }).setDefaultNodeLabel((op => pp.node(op)));
      return Zp.forEach((Zp => {
        let Op = pp.node(Zp),
          Dp = pp.parent(Zp);
        if (Op.rank === op || Op.minRank <= op && op <= Op.maxRank) {
          zp.setNode(Zp), zp.setParent(Zp, Dp || Tp);
          let ap = pp[gp](Zp);
          ap && ap.forEach((op => {
            let gp = op.v === Zp ? op.w : op.v,
              Tp = zp.edge(gp, Zp),
              Op = void 0 !== Tp ? Tp.weight : 0;
            zp.setEdge(gp, Zp, {
              weight: pp.edge(op).weight + Op
            })
          })), Object.hasOwn(Op, "minRank") && zp.setNode(Zp, {
            borderLeft: Op.borderLeft[op],
            borderRight: Op.borderRight[op]
          })
        }
      })), zp
    }

    function zg(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof op.customOrder) return void op.customOrder(pp, zg);
      let Zp = ep(pp),
        Tp = Og(pp, oo(1, Zp + 1), "inEdges"),
        zp = Og(pp, oo(Zp - 1, -1, -1), "outEdges"),
        Op = fo(pp, gp);
      if (ag(pp, Op), op.disableOptimalOrderHeuristic) return;
      let Dp, ap = Number.POSITIVE_INFINITY,
        Bp = op.constraints || [];
      for (let Ip = 0, lp = 0; lp < 4; ++Ip, ++lp) {
        Dg(Ip % 2 ? Tp : zp, Ip % 4 >= 2, Bp, gp), Op = Qp(pp);
        let op = Ko(pp, Op);
        op < ap ? (lp = 0, Dp = Object.assign({}, Op), ap = op) : op === ap && (Dp = structuredClone(Op))
      }
      ag(pp, Dp)
    }

    function Og(pp, op, gp) {
      let Zp = new Map,
        Tp = (pp, op) => {
          Zp.has(pp) || Zp.set(pp, []), Zp.get(pp).push(op)
        };
      for (let zp of pp.nodes()) {
        let op = pp.node(zp);
        if ("number" == typeof op.rank && Tp(op.rank, zp), "number" == typeof op.minRank && "number" == typeof op.maxRank)
          for (let pp = op.minRank; pp <= op.maxRank; pp++) pp !== op.rank && Tp(pp, zp)
      }
      return op.map((function(op) {
        return Tg(pp, op, gp, Zp.get(op) || [])
      }))
    }

    function Dg(pp, op, gp, Zp) {
      let Tp = !0,
        zp = new Pp;
      pp.forEach((function(pp) {
        gp.forEach((pp => zp.setEdge(pp.left, pp.right)));
        let Op = pp.graph().root,
          {
            result: Dp,
            usedBias: ap
          } = Zg(pp, Op, zp, Zp, Tp);
        op && ap && (Tp = !Tp), Dp.vs.forEach(((op, gp) => pp.node(op).order = gp)),
          function(pp, op, gp) {
            let Zp, Tp = {};
            gp.forEach((gp => {
              let zp, Op, Dp = pp.parent(gp);
              for (; Dp;) {
                if (zp = pp.parent(Dp), zp ? (Op = Tp[zp], Tp[zp] = Dp) : (Op = Zp, Zp = Dp), Op && Op !== Dp) return void op.setEdge(Op, Dp);
                Dp = zp
              }
            }))
          }(pp, zp, Dp.vs)
      }))
    }

    function ag(pp, op) {
      Object.values(op).forEach((op => op.forEach(((op, gp) => pp.node(op).order = gp))))
    }

    function Bg(pp, op, gp) {
      if (op > gp) {
        let pp = op;
        op = gp, gp = pp
      }
      let Zp = pp[op];
      Zp || (pp[op] = Zp = {}), Zp[gp] = !0
    }

    function Ig(pp, op, gp) {
      if (op > gp) {
        let pp = op;
        op = gp, gp = pp
      }
      let Zp = pp[op];
      return void 0 !== Zp && Object.hasOwn(Zp, gp)
    }

    function lg(pp, op, gp, Zp) {
      let Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        zp = {},
        Op = function(pp, op, gp, Zp) {
          let Tp = new Pp,
            zp = pp.graph(),
            Op = function(pp, op, gp) {
              return (Zp, Tp, zp) => {
                let Op, Dp = Zp.node(Tp),
                  ap = Zp.node(zp),
                  Bp = 0;
                if (Bp += Dp.width / 2, Object.hasOwn(Dp, "labelpos")) switch (Dp.labelpos.toLowerCase()) {
                  case "l":
                    Op = -Dp.width / 2;
                    break;
                  case "r":
                    Op = Dp.width / 2
                }
                if (Op && (Bp += gp ? Op : -Op), Op = void 0, Bp += (Dp.dummy ? op : pp) / 2, Bp += (ap.dummy ? op : pp) / 2, Bp += ap.width / 2, Object.hasOwn(ap, "labelpos")) switch (ap.labelpos.toLowerCase()) {
                  case "l":
                    Op = ap.width / 2;
                    break;
                  case "r":
                    Op = -ap.width / 2
                }
                return Op && (Bp += gp ? Op : -Op), Bp
              }
            }(zp.nodesep, zp.edgesep, Zp);
          return op.forEach((op => {
            let Zp;
            op.forEach((op => {
              let zp = gp[op];
              if (void 0 !== zp) {
                if (Tp.setNode(zp), void 0 !== Zp) {
                  let Dp = gp[Zp];
                  if (void 0 !== Dp) {
                    let gp = Tp.edge(Dp, zp);
                    Tp.setEdge(Dp, zp, Math.max(Op(pp, op, Zp), gp || 0))
                  }
                }
                Zp = op
              }
            }))
          })), Tp
        }(pp, op, gp, Tp),
        Dp = Tp ? "borderLeft" : "borderRight";

      function ap(pp, op) {
        let gp = Op.nodes().slice(),
          Zp = {},
          Tp = gp.pop();
        for (; Tp;) {
          if (Zp[Tp]) pp(Tp);
          else {
            Zp[Tp] = !0, gp.push(Tp);
            for (let pp of op(Tp)) gp.push(pp)
          }
          Tp = gp.pop()
        }
      }
      return ap((function(pp) {
        let op = Op.inEdges(pp);
        zp[pp] = op ? op.reduce(((pp, op) => {
          var gp;
          let Zp = null != (gp = zp[op.v]) ? gp : 0,
            Tp = Op.edge(op);
          return Math.max(pp, Zp + (void 0 !== Tp ? Tp : 0))
        }), 0) : 0
      }), (function(pp) {
        return Op.predecessors(pp) || []
      })), ap((function(op) {
        let gp = Op.outEdges(op),
          Zp = Number.POSITIVE_INFINITY;
        gp && (Zp = gp.reduce(((pp, op) => {
          let gp = zp[op.w],
            Zp = Op.edge(op);
          return Math.min(pp, (void 0 !== gp ? gp : 0) - (void 0 !== Zp ? Zp : 0))
        }), Number.POSITIVE_INFINITY));
        let Tp = pp.node(op);
        Zp !== Number.POSITIVE_INFINITY && Tp.borderType !== Dp && (zp[op] = Math.max(void 0 !== zp[op] ? zp[op] : 0, Zp))
      }), (function(pp) {
        return Op.successors(pp) || []
      })), Object.keys(Zp).forEach((pp => {
        var op;
        let Zp = gp[pp];
        void 0 !== Zp && (zp[pp] = null != (op = zp[Zp]) ? op : 0)
      })), zp
    }

    function bg(pp, op) {
      let gp, Zp = Qp(pp),
        Tp = Object.assign(function(pp, op) {
          let gp = {};
          return op.length && op.reduce((function(op, Zp) {
            let Tp = 0,
              zp = 0,
              Op = op.length,
              Dp = Zp[Zp.length - 1];
            return Zp.forEach(((op, ap) => {
              let Bp = function(pp, op) {
                  if (pp.node(op).dummy) {
                    let gp = pp.predecessors(op);
                    if (gp) return gp.find((op => pp.node(op).dummy))
                  }
                }(pp, op),
                Ip = Bp ? pp.node(Bp).order : Op;
              (Bp || op === Dp) && (Zp.slice(zp, ap + 1).forEach((op => {
                let Zp = pp.predecessors(op);
                Zp && Zp.forEach((Zp => {
                  let zp = pp.node(Zp),
                    Op = zp.order;
                  (Op < Tp || Ip < Op) && (!zp.dummy || !pp.node(op).dummy) && Bg(gp, Zp, op)
                }))
              })), zp = ap + 1, Tp = Ip)
            })), Zp
          })), gp
        }(pp, Zp), function(pp, op) {
          let gp = {};

          function Zp(op, Zp, Tp, zp, Op) {
            oo(Zp, Tp).forEach((Zp => {
              let Tp = op[Zp];
              if (void 0 !== Tp && pp.node(Tp).dummy) {
                let op = pp.predecessors(Tp);
                op && op.forEach((op => {
                  if (void 0 === op) return;
                  let Zp = pp.node(op);
                  Zp.dummy && (Zp.order < zp || Zp.order > Op) && Bg(gp, op, Tp)
                }))
              }
            }))
          }
          return op.length && op.reduce((function(op, gp) {
            let Tp = -1,
              zp = -1,
              Op = 0;
            return gp.forEach(((Dp, ap) => {
              if ("border" === pp.node(Dp).dummy) {
                let op = pp.predecessors(Dp);
                if (op && op.length) {
                  let Dp = op[0];
                  if (void 0 === Dp) return;
                  zp = pp.node(Dp).order, Zp(gp, Op, ap, Tp, zp), Op = ap, Tp = zp
                }
              }
              Zp(gp, Op, gp.length, zp, op.length)
            })), gp
          })), gp
        }(pp, Zp)),
        zp = {};
      ["u", "d"].forEach((Op => {
        gp = "u" === Op ? Zp : Object.values(Zp).reverse(), ["l", "r"].forEach((Zp => {
          "r" === Zp && (gp = gp.map((pp => Object.values(pp).reverse())));
          let Dp = function(pp, op, gp, Zp, Tp) {
              let zp = {},
                Op = {},
                Dp = {};
              return op.forEach((pp => {
                pp.forEach(((pp, op) => {
                  zp[pp] = pp, Op[pp] = pp, Dp[pp] = op
                }))
              })), op.forEach((op => {
                let ap = -1,
                  Bp = -1,
                  Ip = !1,
                  lp = op,
                  bp = op.findIndex((op => (null == Tp ? void 0 : Tp.includes(op)) || jg(op, pp, Tp)));
                bp > 0 && (lp = [op[bp], ...op.slice(0, bp), ...op.slice(bp + 1)], Ip = !0), lp.forEach((op => {
                  var lp;
                  let bp = Zp(op);
                  if (bp && bp.length) {
                    null != Tp && Tp.includes(op) && (bp = bp.filter((op => jg(op, pp, Tp))));
                    let Zp = bp.sort(((pp, op) => {
                        let gp = Dp[pp],
                          Zp = Dp[op];
                        return (void 0 !== gp ? gp : 0) - (void 0 !== Zp ? Zp : 0)
                      })),
                      jp = (Zp.length - 1) / 2;
                    for (let pp = Math.floor(jp), Tp = Math.ceil(jp); pp <= Tp; ++pp) {
                      let Tp = Zp[pp];
                      if (void 0 === Tp) continue;
                      let bp = Dp[Tp];
                      if (void 0 !== bp && Op[op] === op && ap < bp && Dp[Tp] !== Bp && !Ig(gp, op, Tp)) {
                        let pp = zp[Tp];
                        void 0 !== pp && (Op[Tp] = op, Op[op] = zp[op] = pp, ap = bp, Ip && (ap = -1, Bp = null != (lp = Dp[Tp]) ? lp : -1, Ip = !1))
                      }
                    }
                  }
                }))
              })), {
                root: zp,
                align: Op
              }
            }(pp, gp, Tp, (op => ("u" === Op ? pp.predecessors(op) : pp.successors(op)) || []), op),
            ap = lg(pp, gp, Dp.root, Dp.align, "r" === Zp);
          "r" === Zp && (ap = Zo(ap, (pp => -pp))), zp[Op + Zp] = ap
        }))
      }));
      let Op = function(pp, op) {
        return Object.values(op).reduce(((op, gp) => {
          let Zp = Number.NEGATIVE_INFINITY,
            Tp = Number.POSITIVE_INFINITY;
          Object.entries(gp).forEach((op => {
            let [gp, zp] = op, Op = function(pp, op) {
              return pp.node(op).width
            }(pp, gp) / 2;
            Zp = Math.max(zp + Op, Zp), Tp = Math.min(zp - Op, Tp)
          }));
          let zp = Zp - Tp;
          return zp < op[0] && (op = [zp, gp]), op
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(pp, zp);
      return function(pp, op) {
          let gp = Object.values(op),
            Zp = tp(Math.min, gp),
            Tp = tp(Math.max, gp);
          ["u", "d"].forEach((gp => {
            ["l", "r"].forEach((zp => {
              let Op = gp + zp,
                Dp = pp[Op];
              if (!Dp || Dp === op) return;
              let ap = Object.values(Dp),
                Bp = Zp - tp(Math.min, ap);
              "l" !== zp && (Bp = Tp - tp(Math.max, ap)), Bp && (pp[Op] = Zo(Dp, (pp => pp + Bp)))
            }))
          }))
        }(zp, Op),
        function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            gp = pp.ul;
          return gp ? Zo(gp, ((gp, Zp) => {
            var Tp, zp;
            if (op) {
              let gp = op.toLowerCase(),
                Tp = pp[gp];
              if (Tp && void 0 !== Tp[Zp]) return Tp[Zp]
            }
            let Op = Object.values(pp).map((pp => {
              let op = pp[Zp];
              return void 0 !== op ? op : 0
            })).sort(((pp, op) => pp - op));
            return ((null != (Tp = Op[1]) ? Tp : 0) + (null != (zp = Op[2]) ? zp : 0)) / 2
          })) : {}
        }(zp, pp.graph().align)
    }

    function jg(pp, op, gp) {
      var Zp;
      if (!gp) return !1;
      let Tp = null == (Zp = op.node(pp)) ? void 0 : Zp.edgeObj;
      if (!Tp || op.node(pp).edgeLabel.reversed) return !1;
      let zp = gp.indexOf(null == Tp ? void 0 : Tp.v),
        Op = gp.indexOf(null == Tp ? void 0 : Tp.w);
      return -1 !== zp && -1 !== Op && zp === (Op + 1) % gp.length || zp === (Op - 1) % gp.length
    }

    function qg(pp, op) {
      (function(pp) {
        let op = Qp(pp),
          gp = pp.graph(),
          Zp = gp.ranksep,
          Tp = gp.rankalign,
          zp = 0;
        op.forEach((op => {
          let gp = op.reduce(((op, gp) => {
            var Zp;
            let Tp = null != (Zp = pp.node(gp).height) ? Zp : 0;
            return op > Tp ? op : Tp
          }), 0);
          op.forEach((op => {
            let Zp = pp.node(op);
            Zp.y = "top" === Tp ? zp + Zp.height / 2 : "bottom" === Tp ? zp + gp - Zp.height / 2 : zp + gp / 2
          })), zp += gp + Zp
        }))
      })(pp = Yp(pp)), Object.entries(bg(pp, op)).forEach((op => {
        let [gp, Zp] = op;
        return pp.node(gp).x = Zp
      }))
    }
    var Cg = new WeakMap;

    function ig(pp) {
      return rg(pp, Kp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), pp
    }

    function Ug(pp, op, gp) {
      let Zp = op;
      for (; void 0 !== Zp;) {
        let op = pp.parent(Zp);
        if (op === gp) return Zp;
        Zp = op
      }
    }

    function rg(pp, op, gp) {
      var Zp;
      let Tp = pp.nodes().filter((op => pp.children(op).length)),
        zp = {};
      Tp.forEach((Zp => {
        let Tp = pp.node(Zp);
        if (Tp && Tp.rankdir) {
          let Op = new Pp({
            multigraph: !0,
            compound: !0
          });
          Op.setGraph({
            rankdir: Tp.rankdir
          });
          let Dp = pp.children(Zp);
          Dp.forEach((op => {
            let gp = {
              ...pp.node(op)
            };
            Op.setNode(op, gp);
            let Tp = pp.parent(op);
            Tp && Tp !== Zp && Dp.includes(Tp) && Op.setParent(op, Tp)
          }));
          let ap = new Set;
          pp.edges().forEach((op => {
            let gp = Ug(pp, op.v, Zp),
              Tp = Ug(pp, op.w, Zp);
            if (gp && Tp && gp !== Tp) {
              let Zp = `${gp}\0${Tp}`;
              ap.has(Zp) || (ap.add(Zp), Op.setEdge(gp, Tp, {
                ...pp.edge(op)
              }))
            }
          })), rg(Op, op, gp);
          let Bp = Lg(Op);
          dg(Bp, op, gp, null), Vg(Op, Bp);
          let Ip = 1 / 0,
            lp = 1 / 0,
            bp = -1 / 0,
            jp = -1 / 0;
          Op.nodes().forEach((pp => {
            if (pp === Zp) return;
            let op = Op.node(pp);
            op && "number" == typeof op.x && "number" == typeof op.y && "number" == typeof op.width && "number" == typeof op.height && (Ip = Math.min(Ip, op.x - op.width / 2), bp = Math.max(bp, op.x + op.width / 2), lp = Math.min(lp, op.y - op.height / 2), jp = Math.max(jp, op.y + op.height / 2))
          })), (!isFinite(Ip) || !isFinite(lp) || !isFinite(bp) || !isFinite(jp)) && (Ip = lp = 0, bp = jp = 0);
          let qp = bp - Ip,
            Cp = jp - lp;
          zp[Zp] = {
            minX: Ip,
            MZ: lp,
            maxX: bp,
            nZ: jp,
            width: qp,
            height: Cp,
            offsetX: Ip,
            offsetY: lp
          }, Tp._dagreClusterSubgraph = Op
        }
      }));
      let Op = [],
        Dp = new Map;
      Tp.forEach((op => {
        let gp = pp.node(op);
        gp && gp.rankdir && zp[op] && Dp.set(op, (pp.children(op) || []).filter((pp => pp !== op)))
      }));
      let ap = new Set([...Dp.values()].flat()),
        Bp = new Map;
      Dp.forEach(((op, gp) => {
        ap.has(gp) || Bp.set(gp, (op => {
          let gp = [],
            Zp = (pp.children(op) || []).filter((pp => pp !== op));
          for (; Zp.length > 0;) {
            let op = Zp.shift();
            gp.push(op), (pp.children(op) || []).filter((pp => pp !== op)).forEach((pp => Zp.push(pp)))
          }
          return gp
        })(gp))
      }));
      let Ip = new Set([...Bp.values()].flat()),
        lp = pp => {
          for (let [op, gp] of Bp)
            if (gp.includes(pp)) return op;
          return pp
        },
        bp = [];
      pp.edges().forEach((op => {
        (Ip.has(op.v) || Ip.has(op.w)) && bp.push({
          edge: op,
          label: pp.edge(op)
        })
      }));
      let jp = new Map;
      Ip.forEach((op => {
        let gp = pp.parent(op);
        jp.set(op, "string" == typeof gp ? gp : void 0)
      })), Bp.forEach(((op, gp) => {
        let Zp = pp.node(gp),
          Tp = [];
        op.forEach((op => {
          let gp = pp.node(op);
          gp && (Tp.push({
            id: op,
            node: gp,
            parent: jp.get(op)
          }), pp.removeNode(op))
        }));
        let Dp = bp.filter((pp => {
            let {
              edge: gp
            } = pp;
            return op.includes(gp.v) || op.includes(gp.w)
          })),
          ap = zp[gp];
        Zp && (Op.push({
          clusterId: gp,
          subgraph: Zp._dagreClusterSubgraph,
          bounds: ap,
          children: op,
          removedNodes: Tp,
          removedEdges: Dp
        }), Zp.width = ap.width, Zp.height = ap.height)
      }));
      let qp = new Set;
      bp.forEach((op => {
        let {
          edge: gp,
          label: Zp
        } = op, Tp = lp(gp.v), zp = lp(gp.w);
        if (Tp !== zp && pp.hasNode(Tp) && pp.hasNode(zp)) {
          let op = `${Tp}\0${zp}`;
          qp.has(op) || (qp.add(op), pp.setEdge(Tp, zp, {
            ...Zp,
            width: 0,
            height: 0
          }))
        }
      }));
      let Cp = Lg(pp),
        ip = dg(Cp, op, gp, null != (Zp = Cg.get(pp)) ? Zp : null);
      Cg.set(pp, ip), Vg(pp, Cp), qp.forEach((op => {
        let gp = op.indexOf("\0"),
          Zp = op.slice(0, gp),
          Tp = op.slice(gp + 1);
        pp.hasEdge(Zp, Tp) && pp.removeEdge(Zp, Tp)
      })), Op.forEach((op => {
        let {
          clusterId: gp,
          subgraph: Zp,
          bounds: Tp,
          removedNodes: zp,
          removedEdges: Op
        } = op;
        var Dp, ap;
        let Bp = pp.node(gp),
          Ip = null != (Dp = null == Bp ? void 0 : Bp.x) ? Dp : 0,
          lp = null != (ap = null == Bp ? void 0 : Bp.y) ? ap : 0,
          bp = (Tp.minX + Tp.maxX) / 2,
          jp = (Tp.MZ + Tp.nZ) / 2;
        zp.forEach((op => {
          let {
            id: gp,
            node: Zp,
            parent: Tp
          } = op;
          pp.setNode(gp, Zp), void 0 !== Tp && pp.setParent(gp, Tp)
        })), Op.forEach((op => {
          let {
            edge: gp,
            label: Zp
          } = op;
          pp.setEdge(gp, Zp)
        })), Zp.nodes().forEach((op => {
          if (op === gp) return;
          let Tp = Zp.node(op),
            zp = pp.node(op);
          zp && Tp && "number" == typeof Tp.x && "number" == typeof Tp.y && (zp.x = Ip + (Tp.x - bp), zp.y = lp + (Tp.y - jp))
        })), delete Bp._dagreClusterSubgraph
      })), Tp.forEach((op => {
        var gp, Zp;
        let Tp = pp.node(op),
          Op = zp[op];
        if (Tp && Tp.rankdir && Tp._dagreClusterSubgraph && Op) {
          let zp = Tp._dagreClusterSubgraph,
            Dp = null != (gp = Tp.x) ? gp : 0,
            ap = null != (Zp = Tp.y) ? Zp : 0,
            Bp = (Op.minX + Op.maxX) / 2,
            Ip = (Op.MZ + Op.nZ) / 2;
          zp.nodes().forEach((gp => {
            if (gp === op) return;
            let Zp = zp.node(gp),
              Tp = pp.node(gp);
            if (Tp && Zp && "number" == typeof Zp.x && "number" == typeof Zp.y) {
              let pp = Zp.x - Bp,
                op = Zp.y - Ip;
              Tp.x = Dp + pp, Tp.y = ap + op
            }
          })), delete Tp._dagreClusterSubgraph
        }
      }))
    }

    function dg(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Tp, zp;
      let Op = !1 !== (null == gp ? void 0 : gp.useDynamic),
        Dp = Op && null != (Tp = null == Zp ? void 0 : Zp.graph) ? Tp : null,
        ap = Op && null != (zp = null == Zp ? void 0 : Zp.rawNodes) ? zp : null;
      op("    makeSpaceForEdgeLabels", (() => function(pp) {
        let op = pp.graph();
        op.ranksep /= 2, pp.edges().forEach((gp => {
          var Zp;
          let Tp = pp.edge(gp);
          Tp.minlen *= 2, "c" !== (null != (Zp = Tp.labelpos) ? Zp : "r").toLowerCase() && ("TB" === op.rankdir || "BT" === op.rankdir ? Tp.width += Tp.labeloffset : Tp.height += Tp.labeloffset)
        }))
      }(pp))), op("    removeSelfEdges", (() => function(pp) {
        pp.edges().forEach((op => {
          if (op.v === op.w) {
            let gp = pp.node(op.v);
            gp.selfEdges || (gp.selfEdges = []), gp.selfEdges.push({
              e: op,
              label: pp.edge(op)
            }), pp.removeEdge(op)
          }
        }))
      }(pp))), op("    acyclic", (() => Co(pp, Dp))), op("    nestingGraph.run", (() => Ho(pp))), op("    rank", (() => co(Yp(pp)))), op("    injectEdgeLabelProxies", (() => function(pp) {
        pp.edges().forEach((op => {
          let gp = pp.edge(op);
          if (gp.width && gp.height) {
            let gp = pp.node(op.v),
              Zp = {
                rank: (pp.node(op.w).rank - gp.rank) / 2 + gp.rank,
                e: op
              };
            Hp(pp, "edge-proxy", Zp, "_ep")
          }
        }))
      }(pp))), op("    removeEmptyRanks", (() => function(pp) {
        let op = pp.nodes().map((op => pp.node(op).rank)).filter((pp => void 0 !== pp)),
          gp = tp(Math.min, op),
          Zp = [];
        pp.nodes().forEach((op => {
          let Tp = pp.node(op).rank - gp;
          Zp[Tp] || (Zp[Tp] = []), Zp[Tp].push(op)
        }));
        let Tp = 0,
          zp = pp.graph().nodeRankFactor;
        Array.from(Zp).forEach(((op, gp) => {
          void 0 === op && gp % zp !== 0 ? --Tp : void 0 !== op && Tp && op.forEach((op => pp.node(op).rank += Tp))
        }))
      }(pp))), op("    nestingGraph.cleanup", (() => function(pp) {
        let op = pp.graph();
        pp.removeNode(op.nestingRoot), delete op.nestingRoot, pp.edges().forEach((op => {
          pp.edge(op).nestingEdge && pp.removeEdge(op)
        }))
      }(pp))), op("    normalizeRanks", (() => function(pp) {
        let op = pp.nodes().map((op => {
            let gp = pp.node(op).rank;
            return void 0 === gp ? Number.MAX_VALUE : gp
          })),
          gp = tp(Math.min, op);
        pp.nodes().forEach((op => {
          let Zp = pp.node(op);
          Object.hasOwn(Zp, "rank") && (Zp.rank -= gp)
        }))
      }(pp))), op("    assignRankMinMax", (() => function(pp) {
        let op = 0;
        pp.nodes().forEach((gp => {
          let Zp = pp.node(gp);
          Zp.borderTop && (Zp.minRank = pp.node(Zp.borderTop).rank, Zp.maxRank = pp.node(Zp.borderBottom).rank, op = Math.max(op, Zp.maxRank))
        })), pp.graph().maxRank = op
      }(pp))), op("    removeEdgeLabelProxies", (() => function(pp) {
        pp.nodes().forEach((op => {
          let gp = pp.node(op);
          if ("edge-proxy" === gp.dummy) {
            let Zp = gp;
            pp.edge(Zp.e).labelRank = gp.rank, pp.removeNode(op)
          }
        }))
      }(pp))), op("    normalize.run", (() => io(pp))), op("    parentDummyChains", (() => Po(pp))), op("    addBorderSegments", (() => Yo(pp))), op("    order", (() => zg(pp, gp, ap))), op("    insertSelfEdges", (() => function(pp) {
        Qp(pp).forEach((op => {
          let gp = 0;
          op.forEach(((op, Zp) => {
            let Tp = pp.node(op);
            "number" != typeof Tp.rank && (Tp.rank = 0), Tp.order = Zp + gp, (Tp.selfEdges || []).forEach((op => {
              Hp(pp, "selfedge", {
                width: op.label.width,
                height: op.label.height,
                rank: Tp.rank,
                order: Zp + ++gp,
                e: op.e,
                edgeLabel: op.label
              }, "_se"), (!Array.isArray(op.label.points) || 7 !== op.label.points.length) && (op.label.points = [{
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
            })), delete Tp.selfEdges
          }))
        }))
      }(pp))), op("    adjustCoordinateSystem", (() => function(pp) {
        var op;
        let gp = null == (op = pp.graph().rankdir) ? void 0 : op.toLowerCase();
        ("lr" === gp || "rl" === gp) && Eo(pp)
      }(pp))), op("    position", (() => qg(pp, gp.corePath))), op("    positionSelfEdges", (() => function(pp) {
        pp.nodes().forEach((op => {
          let gp = pp.node(op),
            Zp = pp => "number" == typeof pp && isFinite(pp);
          if ("selfedge" === gp.dummy) {
            let Tp = gp,
              zp = pp.node(Tp.e.v),
              Op = Zp(null == zp ? void 0 : zp.x) ? zp.x : 0,
              Dp = Zp(null == zp ? void 0 : zp.y) ? zp.y : 0,
              ap = Zp(null == zp ? void 0 : zp.width) ? zp.width : 0,
              Bp = Zp(null == zp ? void 0 : zp.height) ? zp.height : 0,
              Ip = Zp(gp.x) ? gp.x : Op,
              lp = Zp(gp.y) ? gp.y : Dp,
              bp = ap / 2,
              jp = Bp / 2;
            Tp.edgeLabel.points = [{
              x: Ip + bp,
              y: lp - jp
            }, {
              x: Ip + bp,
              y: lp - jp
            }, {
              x: Ip,
              y: lp
            }, {
              x: Ip - bp,
              y: lp + jp
            }, {
              x: Ip - bp,
              y: lp + jp
            }, {
              x: Ip,
              y: lp
            }, {
              x: Ip,
              y: lp
            }], Tp.edgeLabel.x = Ip, Tp.edgeLabel.y = lp, pp.setEdge(Tp.e, Tp.edgeLabel), pp.removeNode(op)
          } else gp && Array.isArray(gp.selfEdges) && gp.selfEdges.forEach((pp => {
            if (!Array.isArray(pp.label.points) || 7 !== pp.label.points.length) {
              let op = Zp(gp.x) ? gp.x : 0,
                Tp = Zp(gp.y) ? gp.y : 0,
                zp = (Zp(gp.width) ? gp.width : 0) / 2,
                Op = (Zp(gp.height) ? gp.height : 0) / 2;
              pp.label.points = [{
                x: op + zp,
                y: Tp - Op
              }, {
                x: op + zp,
                y: Tp - Op
              }, {
                x: op,
                y: Tp
              }, {
                x: op - zp,
                y: Tp + Op
              }, {
                x: op - zp,
                y: Tp + Op
              }, {
                x: op,
                y: Tp
              }, {
                x: op,
                y: Tp
              }]
            }
          }))
        }))
      }(pp)));
      let Bp = JSON.parse(JSON.stringify(pp._nodes));
      return op("    removeBorderNodes", (() => function(pp) {
        pp.nodes().forEach((op => {
          if (pp.children(op).length) {
            let gp = pp.node(op),
              Zp = pp.node(gp.borderTop),
              Tp = pp.node(gp.borderBottom),
              zp = pp.node(gp.borderLeft[gp.borderLeft.length - 1]),
              Op = pp.node(gp.borderRight[gp.borderRight.length - 1]);
            gp.width = Math.abs(Op.x - zp.x), gp.height = Math.abs(Tp.y - Zp.y), gp.x = zp.x + gp.width / 2, gp.y = Zp.y + gp.height / 2
          }
        })), pp.nodes().forEach((op => {
          "border" === pp.node(op).dummy && pp.removeNode(op)
        }))
      }(pp))), op("    normalize.undo", (() => function(pp) {
        pp.graph().dummyChains.forEach((op => {
          let gp, Zp = pp.node(op),
            Tp = Zp.edgeLabel;
          for (pp.setEdge(Zp.edgeObj, Tp); Zp.dummy;) gp = pp.successors(op)[0], pp.removeNode(op), Tp.points.push({
            x: Zp.x,
            y: Zp.y
          }), "edge-label" === Zp.dummy && (Tp.x = Zp.x, Tp.y = Zp.y, Tp.width = Zp.width, Tp.height = Zp.height), op = gp, Zp = pp.node(op)
        }))
      }(pp))), op("    fixupEdgeLabelCoords", (() => function(pp) {
        pp.edges().forEach((op => {
          let gp = pp.edge(op);
          if (Object.hasOwn(gp, "x")) switch (("l" === gp.labelpos || "r" === gp.labelpos) && (gp.width -= gp.labeloffset), gp.labelpos) {
            case "l":
              gp.x -= gp.width / 2 + gp.labeloffset;
              break;
            case "r":
              gp.x += gp.width / 2 + gp.labeloffset
          }
        }))
      }(pp))), op("    undoCoordinateSystem", (() => Qo(pp))), op("    translateGraph", (() => function(pp) {
        let op = Number.POSITIVE_INFINITY,
          gp = 0,
          Zp = Number.POSITIVE_INFINITY,
          Tp = 0,
          zp = pp.graph(),
          Op = zp.marginx || 0,
          Dp = zp.marginy || 0;

        function ap(pp) {
          let zp = pp.x,
            Op = pp.y,
            Dp = pp.width,
            ap = pp.height;
          op = Math.min(op, zp - Dp / 2), gp = Math.max(gp, zp + Dp / 2), Zp = Math.min(Zp, Op - ap / 2), Tp = Math.max(Tp, Op + ap / 2)
        }
        pp.nodes().forEach((op => ap(pp.node(op)))), pp.edges().forEach((op => {
          let gp = pp.edge(op);
          Object.hasOwn(gp, "x") && ap(gp)
        })), op -= Op, Zp -= Dp, pp.nodes().forEach((gp => {
          let Tp = pp.node(gp);
          Tp.x -= op, Tp.y -= Zp
        })), pp.edges().forEach((gp => {
          let Tp = pp.edge(gp);
          Tp.points.forEach((pp => {
            pp.x -= op, pp.y -= Zp
          })), Object.hasOwn(Tp, "x") && (Tp.x -= op), Object.hasOwn(Tp, "y") && (Tp.y -= Zp)
        })), zp.width = gp - op + Op, zp.height = Tp - Zp + Dp
      }(pp))), op("    assignNodeIntersects", (() => function(pp) {
        pp.edges().forEach((op => {
          if (op.v === op.w) return;
          let gp, Zp, Tp = pp.edge(op),
            zp = pp.node(op.v),
            Op = pp.node(op.w);
          Tp.points ? (gp = Tp.points[0], Zp = Tp.points[Tp.points.length - 1]) : (Tp.points = [], gp = Op, Zp = zp), Tp.points.unshift(xp(zp, gp)), Tp.points.push(xp(Op, Zp))
        }))
      }(pp))), op("    reversePoints", (() => function(pp) {
        pp.edges().forEach((op => {
          let gp = pp.edge(op);
          gp.reversed && gp.points.reverse()
        }))
      }(pp))), op("    acyclic.undo", (() => function(pp) {
        pp.edges().forEach((op => {
          let gp = pp.edge(op);
          if (gp.reversed) {
            pp.removeEdge(op);
            let Zp = gp.forwardName;
            delete gp.reversed, delete gp.forwardName, pp.setEdge(op.w, op.v, gp, Zp)
          }
        }))
      }(pp))), {
        graph: pp,
        rawNodes: Bp
      }
    }

    function Vg(pp, op) {
      pp.nodes().forEach((gp => {
        let Zp = pp.node(gp),
          Tp = op.node(gp);
        Zp && (Zp.x = Tp.x, Zp.y = Tp.y, Zp.order = Tp.order, Zp.rank = Tp.rank, op.children(gp).length && (Zp.width = Tp.width, Zp.height = Tp.height))
      })), pp.edges().forEach((gp => {
        let Zp = pp.edge(gp),
          Tp = op.edge(gp);
        Zp.points = Tp.points, Object.hasOwn(Tp, "x") && (Zp.x = Tp.x, Zp.y = Tp.y)
      })), pp.graph().width = op.graph().width, pp.graph().height = op.graph().height
    }
    var vg = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Sg = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Rg = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Fg = ["width", "height", "rank"],
      Ag = {
        width: 0,
        height: 0
      },
      yg = ["minlen", "weight", "width", "height", "labeloffset"],
      sg = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Jg = ["labelpos"];

    function Lg(pp) {
      let op = new Pp({
          multigraph: !0,
          compound: !0
        }),
        gp = Mg(pp.graph());
      return op.setGraph(Object.assign({}, Sg, kg(gp, vg), go(gp, Rg))), pp.nodes().forEach((gp => {
        let Zp = kg(Mg(pp.node(gp)), Fg);
        Object.keys(Ag).forEach((pp => {
          void 0 === Zp[pp] && (Zp[pp] = Ag[pp])
        })), op.setNode(gp, Zp);
        let Tp = pp.parent(gp);
        void 0 !== Tp && op.setParent(gp, Tp)
      })), pp.edges().forEach((gp => {
        let Zp = Mg(pp.edge(gp));
        op.setEdge(gp, Object.assign({}, sg, kg(Zp, yg), go(Zp, Jg)))
      })), op
    }

    function kg(pp, op) {
      return Zo(go(pp, op), Number)
    }

    function Mg(pp) {
      let op = {};
      return pp && Object.entries(pp).forEach((pp => {
        let [gp, Zp] = pp;
        "string" == typeof gp && (gp = gp.toLowerCase()), op[gp] = Zp
      })), op
    }

    function ng(pp) {
      let op = Qp(pp),
        gp = new Pp({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return pp.nodes().forEach((op => {
        gp.setNode(op, {
          label: op
        }), gp.setParent(op, "layer" + pp.node(op).rank)
      })), pp.edges().forEach((pp => gp.setEdge(pp.v, pp.w, {}, pp.name))), op.forEach(((pp, op) => {
        let Zp = "layer" + op;
        gp.setNode(Zp, {
          rank: "same"
        }), pp.reduce(((pp, op) => (gp.setEdge(pp, op, {
          style: "invis"
        }), op)))
      })), gp
    }
    var Xg = {
        time: fp,
        notime: Kp
      },
      mg = {
        graphlib: zp,
        version: Oo,
        layout: ig,
        debug: ng,
        util: {
          time: fp,
          notime: Kp
        }
      }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);