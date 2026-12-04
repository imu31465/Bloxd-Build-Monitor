/*! For license information please see 03psyh.139.328045a0.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8131: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Graph: () => Rs,
      debug: () => nq,
      default: () => kq,
      graphlib: () => Ys,
      layout: () => Oq,
      util: () => Iq,
      version: () => gM
    });
    var Ps = Object.defineProperty,
      as = (ss, Ms, qs) => ((ss, Ms, qs) => Ms in ss ? Ps(ss, Ms, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: qs
      }) : ss[Ms] = qs)(ss, "symbol" != typeof Ms ? Ms + "" : Ms, qs),
      Ys = {};
    ((ss, Ms) => {
      for (var qs in Ms) Ps(ss, qs, {
        get: Ms[qs],
        enumerable: !0
      })
    })(Ys, {
      Graph: () => Rs,
      alg: () => Ds
    });
    var bs = Object.defineProperty,
      gs = (ss, Ms) => {
        for (var qs in Ms) bs(ss, qs, {
          get: Ms[qs],
          enumerable: !0
        })
      },
      vs = class {
        constructor(ss) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, ss && (this._isDirected = !("directed" in ss) || ss.directed, this._isMultigraph = "multigraph" in ss && ss.multigraph, this._isCompound = "compound" in ss && ss.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(ss) {
          return this._label = ss, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(ss) {
          return this._defaultNodeLabelFn = "function" != typeof ss ? () => ss : ss, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((ss => 0 === Object.keys(this._in[ss]).length))
        }
        sinks() {
          return this.nodes().filter((ss => 0 === Object.keys(this._out[ss]).length))
        }
        setNodes(ss, Ms) {
          return ss.forEach((ss => {
            void 0 !== Ms ? this.setNode(ss, Ms) : this.setNode(ss)
          })), this
        }
        setNode(ss, Ms) {
          return ss in this._nodes ? (arguments.length > 1 && (this._nodes[ss] = Ms), this) : (this._nodes[ss] = arguments.length > 1 ? Ms : this._defaultNodeLabelFn(ss), this._isCompound && (this._parent[ss] = "\0", this._children[ss] = {}, this._children["\0"][ss] = !0), this._in[ss] = {}, this._preds[ss] = {}, this._out[ss] = {}, this._sucs[ss] = {}, ++this._nodeCount, this)
        }
        node(ss) {
          return this._nodes[ss]
        }
        hasNode(ss) {
          return ss in this._nodes
        }
        removeNode(ss) {
          if (ss in this._nodes) {
            let Ms = ss => this.removeEdge(this._edgeObjs[ss]);
            delete this._nodes[ss], this._isCompound && (this._removeFromParentsChildList(ss), delete this._parent[ss], this.children(ss).forEach((ss => {
              this.setParent(ss)
            })), delete this._children[ss]), Object.keys(this._in[ss]).forEach(Ms), delete this._in[ss], delete this._preds[ss], Object.keys(this._out[ss]).forEach(Ms), delete this._out[ss], delete this._sucs[ss], --this._nodeCount
          }
          return this
        }
        setParent(ss, Ms) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Ms) Ms = "\0";
          else {
            for (let qs = Ms += ""; void 0 !== qs; qs = this.parent(qs))
              if (qs === ss) throw new Error("Setting " + Ms + " as parent of " + ss + " would create a cycle");
            this.setNode(Ms)
          }
          return this.setNode(ss), this._removeFromParentsChildList(ss), this._parent[ss] = Ms, this._children[Ms][ss] = !0, this
        }
        parent(ss) {
          if (this._isCompound) {
            let Ms = this._parent[ss];
            if ("\0" !== Ms) return Ms
          }
        }
        children() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Ms = this._children[ss];
            if (Ms) return Object.keys(Ms)
          } else {
            if ("\0" === ss) return this.nodes();
            if (this.hasNode(ss)) return []
          }
          return []
        }
        predecessors(ss) {
          let Ms = this._preds[ss];
          if (Ms) return Object.keys(Ms)
        }
        successors(ss) {
          let Ms = this._sucs[ss];
          if (Ms) return Object.keys(Ms)
        }
        neighbors(ss) {
          let Ms = this.predecessors(ss);
          if (Ms) {
            let qs = new Set(Ms),
              Ps = this.successors(ss);
            if (Ps)
              for (let ss of Ps) qs.add(ss);
            return Array.from(qs.values())
          }
        }
        isLeaf(ss) {
          var Ms;
          let qs;
          return qs = this.isDirected() ? this.successors(ss) : this.neighbors(ss), 0 === (null != (Ms = null == qs ? void 0 : qs.length) ? Ms : 0)
        }
        filterNodes(ss) {
          let Ms = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Ms.setGraph(this.graph()), Object.entries(this._nodes).forEach((qs => {
            let [Ps, as] = qs;
            ss(Ps) && Ms.setNode(Ps, as)
          })), Object.values(this._edgeObjs).forEach((ss => {
            Ms.hasNode(ss.v) && Ms.hasNode(ss.w) && Ms.setEdge(ss, this.edge(ss))
          }));
          let qs = {},
            Ps = ss => {
              let as = this.parent(ss);
              return !as || Ms.hasNode(as) ? (qs[ss] = as, as) : as in qs ? qs[as] : Ps(as)
            };
          return this._isCompound && Ms.nodes().forEach((ss => Ms.setParent(ss, Ps(ss)))), Ms
        }
        setDefaultEdgeLabel(ss) {
          return this._defaultEdgeLabelFn = "function" != typeof ss ? () => ss : ss, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(ss, Ms) {
          return ss.reduce(((ss, qs) => (void 0 !== Ms ? this.setEdge(ss, qs, Ms) : this.setEdge(ss, qs), qs))), this
        }
        setEdge(ss, Ms, qs, Ps) {
          let as, Ys, bs, gs, vs = !1;
          "object" == typeof ss && null !== ss && "v" in ss ? (as = ss.v, Ys = ss.w, bs = ss.name, 2 === arguments.length && (gs = Ms, vs = !0)) : (as = ss, Ys = Ms, bs = Ps, arguments.length > 2 && (gs = qs, vs = !0)), as = "" + as, Ys = "" + Ys, void 0 !== bs && (bs = "" + bs);
          let zs = Xs(this._isDirected, as, Ys, bs);
          if (zs in this._edgeLabels) return vs && (this._edgeLabels[zs] = gs), this;
          if (void 0 !== bs && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(as), this.setNode(Ys), this._edgeLabels[zs] = vs ? gs : this._defaultEdgeLabelFn(as, Ys, bs);
          let ds = function(ss, Ms, qs, Ps) {
            let as = "" + Ms,
              Ys = "" + qs;
            if (!ss && as > Ys) {
              let ss = as;
              as = Ys, Ys = ss
            }
            let bs = {
              v: as,
              w: Ys
            };
            return Ps && (bs.name = Ps), bs
          }(this._isDirected, as, Ys, bs);
          return as = ds.v, Ys = ds.w, Object.freeze(ds), this._edgeObjs[zs] = ds, Fs(this._preds[Ys], as), Fs(this._sucs[as], Ys), this._in[Ys][zs] = ds, this._out[as][zs] = ds, this._edgeCount++, this
        }
        edge(ss, Ms, qs) {
          let Ps = 1 === arguments.length ? ds(this._isDirected, ss) : Xs(this._isDirected, ss, Ms, qs);
          return this._edgeLabels[Ps]
        }
        edgeAsObj(ss, Ms, qs) {
          let Ps = 1 === arguments.length ? this.edge(ss) : this.edge(ss, Ms, qs);
          return "object" != typeof Ps || null === Ps ? {
            label: Ps
          } : Ps
        }
        hasEdge(ss, Ms, qs) {
          return (1 === arguments.length ? ds(this._isDirected, ss) : Xs(this._isDirected, ss, Ms, qs)) in this._edgeLabels
        }
        removeEdge(ss, Ms, qs) {
          let Ps = 1 === arguments.length ? ds(this._isDirected, ss) : Xs(this._isDirected, ss, Ms, qs),
            as = this._edgeObjs[Ps];
          if (as) {
            let ss = as.v,
              Ms = as.w;
            delete this._edgeLabels[Ps], delete this._edgeObjs[Ps], zs(this._preds[Ms], ss), zs(this._sucs[ss], Ms), delete this._in[Ms][Ps], delete this._out[ss][Ps], this._edgeCount--
          }
          return this
        }
        inEdges(ss, Ms) {
          return this.isDirected() ? this.filterEdges(this._in[ss], ss, Ms) : this.nodeEdges(ss, Ms)
        }
        outEdges(ss, Ms) {
          return this.isDirected() ? this.filterEdges(this._out[ss], ss, Ms) : this.nodeEdges(ss, Ms)
        }
        nodeEdges(ss, Ms) {
          if (ss in this._nodes) return this.filterEdges({
            ...this._in[ss],
            ...this._out[ss]
          }, ss, Ms)
        }
        _removeFromParentsChildList(ss) {
          delete this._children[this._parent[ss]][ss]
        }
        filterEdges(ss, Ms, qs) {
          if (!ss) return;
          let Ps = Object.values(ss);
          return qs ? Ps.filter((ss => ss.v === Ms && ss.w === qs || ss.v === qs && ss.w === Ms)) : Ps
        }
      };

    function Fs(ss, Ms) {
      ss[Ms] ? ss[Ms]++ : ss[Ms] = 1
    }

    function zs(ss, Ms) {
      void 0 !== ss[Ms] && !--ss[Ms] && delete ss[Ms]
    }

    function Xs(ss, Ms, qs, Ps) {
      let as = "" + Ms,
        Ys = "" + qs;
      if (!ss && as > Ys) {
        let ss = as;
        as = Ys, Ys = ss
      }
      return as + "\x01" + Ys + "\x01" + (void 0 === Ps ? "\0" : Ps)
    }

    function ds(ss, Ms) {
      return Xs(ss, Ms.v, Ms.w, Ms.name)
    }

    function os(ss) {
      let Ms = {
          options: {
            directed: ss.isDirected(),
            multigraph: ss.isMultigraph(),
            compound: ss.isCompound()
          },
          nodes: Bs(ss),
          edges: Os(ss)
        },
        qs = ss.graph();
      return void 0 !== qs && (Ms.value = structuredClone(qs)), Ms
    }

    function Bs(ss) {
      return ss.nodes().map((Ms => {
        let qs = ss.node(Ms),
          Ps = ss.parent(Ms),
          as = {
            v: Ms
          };
        return void 0 !== qs && (as.value = qs), void 0 !== Ps && (as.parent = Ps), as
      }))
    }

    function Os(ss) {
      return ss.edges().map((Ms => {
        let qs = ss.edge(Ms),
          Ps = {
            v: Ms.v,
            w: Ms.w
          };
        return void 0 !== Ms.name && (Ps.name = Ms.name), void 0 !== qs && (Ps.value = qs), Ps
      }))
    }

    function is(ss) {
      let Ms = new vs(ss.options);
      return void 0 !== ss.value && Ms.setGraph(ss.value), ss.nodes.forEach((ss => {
        Ms.setNode(ss.v, ss.value), ss.parent && Ms.setParent(ss.v, ss.parent)
      })), ss.edges.forEach((ss => {
        Ms.setEdge({
          v: ss.v,
          w: ss.w,
          name: ss.name
        }, ss.value)
      })), Ms
    }
    gs({}, {
      read: () => is,
      write: () => os
    });
    var Ds = {};
    gs(Ds, {
      CycleException: () => Ks,
      bellmanFord: () => Gs,
      components: () => Zs,
      dijkstra: () => Ws,
      dijkstraAll: () => Es,
      findCycles: () => Ss,
      floydWarshall: () => Hs,
      isAcyclic: () => Is,
      postorder: () => Ts,
      preorder: () => ls,
      prim: () => As,
      shortestPaths: () => fs,
      tarjan: () => cs,
      topsort: () => ns
    });
    var ts = () => 1;

    function Gs(ss, Ms, qs, Ps) {
      return function(ss, Ms, qs, Ps) {
        let as, Ys = {},
          bs = 0,
          gs = ss.nodes(),
          vs = function(ss) {
            let Ms = Ys[ss.v],
              Ps = Ys[ss.w];
            if (!Ms || !Ps) return;
            let bs = qs(ss);
            Ms.distance + bs < Ps.distance && (Ys[ss.w] = {
              distance: Ms.distance + bs,
              predecessor: ss.v
            }, as = !0)
          },
          Fs = function() {
            gs.forEach((function(ss) {
              Ps(ss).forEach((function(Ms) {
                let qs = Ms.v === ss ? Ms.v : Ms.w,
                  Ps = qs === Ms.v ? Ms.w : Ms.v;
                vs({
                  v: qs,
                  w: Ps
                })
              }))
            }))
          };
        gs.forEach((function(ss) {
          let qs = ss === Ms ? 0 : Number.POSITIVE_INFINITY;
          Ys[ss] = {
            distance: qs,
            predecessor: ""
          }
        }));
        let zs = gs.length;
        for (let Xs = 1; Xs < zs && (as = !1, bs++, Fs(), as); Xs++);
        if (bs === zs - 1 && (as = !1, Fs(), as)) throw new Error("The graph contains a negative weight cycle");
        return Ys
      }(ss, String(Ms), qs || ts, Ps || function(Ms) {
        var qs;
        return null != (qs = ss.outEdges(Ms)) ? qs : []
      })
    }

    function Zs(ss) {
      let Ms, qs = {},
        Ps = [];

      function as(Ps) {
        var Ys, bs;
        Ps in qs || (qs[Ps] = !0, Ms.push(Ps), null == (Ys = ss.successors(Ps)) || Ys.forEach(as), null == (bs = ss.predecessors(Ps)) || bs.forEach(as))
      }
      return ss.nodes().forEach((function(ss) {
        Ms = [], as(ss), Ms.length && Ps.push(Ms)
      })), Ps
    }
    var Us = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((ss => ss.key))
        }
        has(ss) {
          return ss in this._keyIndices
        }
        priority(ss) {
          let Ms = this._keyIndices[ss];
          if (void 0 !== Ms) return this._arr[Ms].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ss, Ms) {
          let qs = this._keyIndices,
            Ps = String(ss);
          if (!(Ps in qs)) {
            let ss = this._arr,
              as = ss.length;
            return qs[Ps] = as, ss.push({
              key: Ps,
              priority: Ms
            }), this._decrease(as), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ss = this._arr.pop();
          return delete this._keyIndices[ss.key], this._heapify(0), ss.key
        }
        decrease(ss, Ms) {
          let qs = this._keyIndices[ss];
          if (void 0 === qs) throw new Error(`Key not found: ${ss}`);
          let Ps = this._arr[qs].priority;
          if (Ms > Ps) throw new Error(`New priority is greater than current priority. Key: ${ss} Old: ${Ps} New: ${Ms}`);
          this._arr[qs].priority = Ms, this._decrease(qs)
        }
        _heapify(ss) {
          let Ms = this._arr,
            qs = 2 * ss,
            Ps = qs + 1,
            as = ss;
          qs < Ms.length && (as = Ms[qs].priority < Ms[as].priority ? qs : as, Ps < Ms.length && (as = Ms[Ps].priority < Ms[as].priority ? Ps : as), as !== ss && (this._swap(ss, as), this._heapify(as)))
        }
        _decrease(ss) {
          let Ms, qs = this._arr,
            Ps = qs[ss].priority;
          for (; 0 !== ss && (Ms = ss >> 1, !(qs[Ms].priority < Ps));) this._swap(ss, Ms), ss = Ms
        }
        _swap(ss, Ms) {
          let qs = this._arr,
            Ps = this._keyIndices,
            as = qs[ss],
            Ys = qs[Ms];
          qs[ss] = Ys, qs[Ms] = as, Ps[Ys.key] = ss, Ps[as.key] = Ms
        }
      },
      Qs = () => 1;

    function Ws(ss, Ms, qs, Ps) {
      return function(ss, Ms, qs, Ps) {
        let as, Ys, bs = {},
          gs = new Us,
          vs = function(ss) {
            let Ms = ss.v !== as ? ss.v : ss.w,
              Ps = bs[Ms];
            if (!Ps) return;
            let vs = qs(ss),
              Fs = Ys.distance + vs;
            if (vs < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ss + " Weight: " + vs);
            Fs < Ps.distance && (Ps.distance = Fs, Ps.predecessor = as, gs.decrease(Ms, Fs))
          };
        for (ss.nodes().forEach((function(ss) {
            let qs = ss === Ms ? 0 : Number.POSITIVE_INFINITY;
            bs[ss] = {
              distance: qs,
              predecessor: ""
            }, gs.add(ss, qs)
          })); gs.size() > 0;) {
          as = gs.removeMin();
          let ss = bs[as];
          if (!ss || ss.distance === Number.POSITIVE_INFINITY) break;
          Ys = ss, Ps(as).forEach(vs)
        }
        return bs
      }(ss, String(Ms), qs || Qs, Ps || function(Ms) {
        var qs;
        return null != (qs = ss.outEdges(Ms)) ? qs : []
      })
    }

    function Es(ss, Ms, qs) {
      return ss.nodes().reduce((function(Ps, as) {
        return Ps[as] = Ws(ss, as, Ms, qs), Ps
      }), {})
    }

    function cs(ss) {
      let Ms = 0,
        qs = [],
        Ps = {},
        as = [];

      function Ys(bs) {
        var gs;
        let vs = Ps[bs] = {
          onStack: !0,
          lowlink: Ms,
          index: Ms++
        };
        if (qs.push(bs), null == (gs = ss.successors(bs)) || gs.forEach((function(ss) {
            if (ss in Ps) {
              let Ms = Ps[ss];
              null != Ms && Ms.onStack && (vs.lowlink = Math.min(vs.lowlink, Ms.index))
            } else {
              Ys(ss);
              let Ms = Ps[ss];
              Ms && (vs.lowlink = Math.min(vs.lowlink, Ms.lowlink))
            }
          })), vs.lowlink === vs.index) {
          let ss, Ms = [];
          do {
            ss = qs.pop();
            let as = Ps[ss];
            as && (as.onStack = !1), Ms.push(ss)
          } while (bs !== ss);
          as.push(Ms)
        }
      }
      return ss.nodes().forEach((function(ss) {
        ss in Ps || Ys(ss)
      })), as
    }

    function Ss(ss) {
      return cs(ss).filter((function(Ms) {
        var qs;
        let Ps = Ms[0];
        return !!Ps && (Ms.length > 1 || 1 === Ms.length && (null != (qs = ss.outEdges(Ps, Ps)) ? qs : []).length > 0)
      }))
    }
    var ps = () => 1;

    function Hs(ss, Ms, qs) {
      return function(ss, Ms, qs) {
        let Ps = {},
          as = ss.nodes();
        return as.forEach((function(ss) {
          let Ys = {};
          Ps[ss] = Ys, Ys[ss] = {
            distance: 0,
            predecessor: ""
          }, as.forEach((function(Ms) {
            ss !== Ms && (Ys[Ms] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), qs(ss).forEach((function(qs) {
            let Ps = qs.v === ss ? qs.w : qs.v,
              as = Ms(qs);
            Ys[Ps] = {
              distance: as,
              predecessor: ss
            }
          }))
        })), as.forEach((function(ss) {
          let Ms = Ps[ss];
          Ms && as.forEach((function(qs) {
            let Ys = Ps[qs];
            Ys && as.forEach((function(qs) {
              let Ps = Ys[ss],
                as = Ms[qs],
                bs = Ys[qs];
              if (Ps && as && bs) {
                let ss = Ps.distance + as.distance;
                ss < bs.distance && (bs.distance = ss, bs.predecessor = as.predecessor)
              }
            }))
          }))
        })), Ps
      }(ss, Ms || ps, qs || function(Ms) {
        var qs;
        return null != (qs = ss.outEdges(Ms)) ? qs : []
      })
    }
    var Ks = class extends Error {
      constructor(ss) {
        super(ss), this.name = "CycleException"
      }
    };

    function ns(ss) {
      let Ms = {},
        qs = {},
        Ps = [];
      if (ss.sinks().forEach((function as(Ys) {
          var bs;
          if (Ys in qs) throw new Ks;
          Ys in Ms || (qs[Ys] = !0, Ms[Ys] = !0, null == (bs = ss.predecessors(Ys)) || bs.forEach(as), delete qs[Ys], Ps.push(Ys))
        })), Object.keys(Ms).length !== ss.nodeCount()) throw new Ks;
      return Ps
    }

    function Is(ss) {
      try {
        ns(ss)
      } catch (Ms) {
        if (Ms instanceof Ks) return !1;
        throw Ms
      }
      return !0
    }

    function ks(ss, Ms, qs, Ps, as) {
      Array.isArray(Ms) || (Ms = [Ms]);
      let Ys = Ms => {
          var qs;
          return null != (qs = ss.isDirected() ? ss.successors(Ms) : ss.neighbors(Ms)) ? qs : []
        },
        bs = {};
      return Ms.forEach((function(Ms) {
        if (!ss.hasNode(Ms)) throw new Error("Graph does not have node: " + Ms);
        as = xs(ss, Ms, "post" === qs, bs, Ys, Ps, as)
      })), as
    }

    function xs(ss, Ms, qs, Ps, as, Ys, bs) {
      return Ms in Ps || (Ps[Ms] = !0, qs || (bs = Ys(bs, Ms)), as(Ms).forEach((function(Ms) {
        bs = xs(ss, Ms, qs, Ps, as, Ys, bs)
      })), qs && (bs = Ys(bs, Ms))), bs
    }

    function Ls(ss, Ms, qs) {
      return ks(ss, Ms, qs, (function(ss, Ms) {
        return ss.push(Ms), ss
      }), [])
    }

    function Ts(ss, Ms) {
      return Ls(ss, Ms, "post")
    }

    function ls(ss, Ms) {
      return Ls(ss, Ms, "pre")
    }

    function As(ss, Ms) {
      var qs;
      let Ps, as = new vs,
        Ys = {},
        bs = new Us;

      function gs(ss) {
        let qs = ss.v === Ps ? ss.w : ss.v,
          as = bs.priority(qs);
        if (void 0 !== as) {
          let gs = Ms(ss);
          gs < as && (Ys[qs] = Ps, bs.decrease(qs, gs))
        }
      }
      if (0 === ss.nodeCount()) return as;
      ss.nodes().forEach((function(ss) {
        bs.add(ss, Number.POSITIVE_INFINITY), as.setNode(ss)
      }));
      let Fs = ss.nodes()[0];
      void 0 !== Fs && bs.decrease(Fs, 0);
      let zs = !1;
      for (; bs.size() > 0;) {
        if (Ps = bs.removeMin(), Ps in Ys) as.setEdge(Ps, Ys[Ps]);
        else {
          if (zs) throw new Error("Input graph is not connected: " + ss);
          zs = !0
        }
        null == (qs = ss.nodeEdges(Ps)) || qs.forEach(gs)
      }
      return as
    }

    function fs(ss, Ms, qs, Ps) {
      return function(ss, Ms, qs, Ps) {
        if (void 0 === qs) return Ws(ss, Ms, qs, Ps);
        let as = !1,
          Ys = ss.nodes();
        for (let bs = 0; bs < Ys.length; bs++) {
          let gs = Ys[bs];
          if (void 0 === gs) continue;
          let vs = Ps(gs);
          for (let ss = 0; ss < vs.length; ss++) {
            let Ms = vs[ss];
            if (!Ms) continue;
            let Ps = Ms.v === gs ? Ms.v : Ms.w;
            qs({
              v: Ps,
              w: Ps === Ms.v ? Ms.w : Ms.v
            }) < 0 && (as = !0)
          }
          if (as) return Gs(ss, Ms, qs, Ps)
        }
        return Ws(ss, Ms, qs, Ps)
      }(ss, Ms, qs, null != Ps ? Ps : Ms => {
        var qs;
        return null != (qs = ss.outEdges(Ms)) ? qs : []
      })
    }
    var Rs = vs;

    function ys(ss, Ms, qs, Ps) {
      let as = Ps;
      for (; ss.hasNode(as);) as = MM(Ps);
      return qs.dummy = Ms, ss.setNode(as, qs), as
    }

    function Cs(ss) {
      let Ms = new Rs({
        multigraph: ss.isMultigraph()
      }).setGraph(ss.graph());
      return ss.nodes().forEach((qs => {
        ss.children(qs).length || Ms.setNode(qs, ss.node(qs))
      })), ss.edges().forEach((qs => {
        Ms.setEdge(qs, ss.edge(qs))
      })), Ms
    }

    function es(ss, Ms) {
      let qs, Ps, as = ss.x,
        Ys = ss.y,
        bs = Ms.x - as,
        gs = Ms.y - Ys,
        vs = ss.width / 2,
        Fs = ss.height / 2;
      if (!bs && !gs) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(gs) * vs > Math.abs(bs) * Fs ? (gs < 0 && (Fs = -Fs), qs = Fs * bs / gs, Ps = Fs) : (bs < 0 && (vs = -vs), qs = vs, Ps = vs * gs / bs), {
        x: as + qs,
        y: Ys + Ps
      }
    }

    function hs(ss) {
      let Ms = qM(ws(ss) + 1).map((() => []));
      return ss.nodes().forEach((qs => {
        let Ps = ss.node(qs),
          as = Ps.rank;
        void 0 !== as && (Ms[as] || (Ms[as] = []), Ms[as][Ps.order] = qs)
      })), Ms
    }

    function Ns(ss, Ms, qs, Ps) {
      let as = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (as.rank = qs, as.order = Ps), ys(ss, "border", as, Ms)
    }
    var us = 65535;

    function Vs(ss, Ms) {
      if (Ms.length > us) {
        let qs = function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us,
            qs = [];
          for (let Ps = 0; Ps < ss.length; Ps += Ms) {
            let as = ss.slice(Ps, Ps + Ms);
            qs.push(as)
          }
          return qs
        }(Ms);
        return ss(...qs.map((Ms => ss(...Ms))))
      }
      return ss(...Ms)
    }

    function ws(ss) {
      let Ms = ss.nodes().map((Ms => {
        let qs = ss.node(Ms).rank;
        return void 0 === qs ? Number.MIN_VALUE : qs
      }));
      return Vs(Math.max, Ms)
    }

    function rs(ss, Ms) {
      let qs = Date.now();
      try {
        return Ms()
      } finally {
        console.log(ss + " time: " + (Date.now() - qs) + "ms")
      }
    }

    function ms(ss, Ms) {
      return Ms()
    }
    var sM = 0;

    function MM(ss) {
      return ss + "" + ++sM
    }

    function qM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Ms && (Ms = ss, ss = 0);
      let Ps = ss => ss < Ms;
      qs < 0 && (Ps = ss => Ms < ss);
      let as = [];
      for (let Ys = ss; Ps(Ys); Ys += qs) as.push(Ys);
      return as
    }

    function PM(ss, Ms) {
      let qs = {};
      for (let Ps of Ms) void 0 !== ss[Ps] && (qs[Ps] = ss[Ps]);
      return qs
    }

    function aM(ss, Ms) {
      let qs;
      return qs = "string" == typeof Ms ? ss => ss[Ms] : Ms, Object.entries(ss).reduce(((ss, Ms) => {
        let [Ps, as] = Ms;
        return ss[Ps] = qs(as, Ps), ss
      }), {})
    }
    var YM = "\0";

    function bM(ss, Ms, qs) {
      var Ps, as, Ys, bs, gs, vs;
      if (!(ss && Ms && qs && "edge" === Ms.dummy && "edge" === qs.dummy && Ms.edgeObj && qs.edgeObj && ss[Ms.edgeObj.v] && ss[qs.edgeObj.v] && ss[Ms.edgeObj.w] && ss[qs.edgeObj.w])) return 0;
      let Fs = !0;
      Ms.edgeObj.w === qs.edgeObj.w && (Fs = !1);
      let zs = Fs ? null != (as = null == (Ps = ss[Ms.edgeObj.v]) ? void 0 : Ps.rank) ? as : NaN : null != (bs = null == (Ys = ss[Ms.edgeObj.w]) ? void 0 : Ys.rank) ? bs : NaN,
        Xs = Object.entries(ss).find((ss => {
          var qs, Ps;
          return (null == (qs = ss[1].edgeObj) ? void 0 : qs.v) === Ms.edgeObj.v && (null == (Ps = ss[1].edgeObj) ? void 0 : Ps.w) === Ms.edgeObj.w && ss[1].rank === zs
        })),
        ds = Object.entries(ss).find((ss => {
          var Ms, Ps;
          return (null == (Ms = ss[1].edgeObj) ? void 0 : Ms.v) === qs.edgeObj.v && (null == (Ps = ss[1].edgeObj) ? void 0 : Ps.w) === qs.edgeObj.w && ss[1].rank === zs
        }));
      if (!Xs || !ds) return 0;
      let os = null != (gs = Xs[1].order) ? gs : NaN,
        Bs = null != (vs = ds[1].order) ? vs : NaN;
      return isNaN(os - Bs) ? 0 : os - Bs
    }
    var gM = "3.1.1";

    function vM(ss) {
      ss._prev._next = ss._next, ss._next._prev = ss._prev, delete ss._next, delete ss._prev
    }

    function FM(ss, Ms) {
      if ("_next" !== ss && "_prev" !== ss) return Ms
    }
    var zM = class {
        constructor() {
          as(this, "_sentinel");
          let ss = {};
          ss._next = ss._prev = ss, this._sentinel = ss
        }
        dequeue() {
          let ss = this._sentinel,
            Ms = ss._prev;
          if (Ms !== ss) return vM(Ms), Ms
        }
        enqueue(ss) {
          let Ms = this._sentinel;
          ss._prev && ss._next && vM(ss), ss._next = Ms._next, Ms._next._prev = ss, Ms._next = ss, ss._prev = Ms
        }
        toString() {
          let ss = [],
            Ms = this._sentinel,
            qs = Ms._prev;
          for (; qs !== Ms;) ss.push(JSON.stringify(qs, FM)), qs = qs._prev;
          return "[" + ss.join(", ") + "]"
        }
      },
      XM = () => 1;

    function dM(ss, Ms) {
      if (ss.nodeCount() <= 1) return [];
      let qs = function(ss, Ms) {
        let qs = new Rs,
          Ps = 0,
          as = 0;
        ss.nodes().forEach((ss => {
          qs.setNode(ss, {
            v: ss,
            in: 0,
            out: 0
          })
        })), ss.edges().forEach((ss => {
          let Ys = qs.edge(ss.v, ss.w) || 0,
            bs = Ms(ss),
            gs = Ys + bs;
          qs.setEdge(ss.v, ss.w, gs);
          let vs = qs.node(ss.v),
            Fs = qs.node(ss.w);
          as = Math.max(as, vs.out += bs), Ps = Math.max(Ps, Fs.in += bs)
        }));
        let Ys = function(ss) {
            let Ms = [];
            for (let qs = 0; qs < ss; qs++) Ms.push(qs);
            return Ms
          }(as + Ps + 3).map((() => new zM)),
          bs = Ps + 1;
        return qs.nodes().forEach((ss => {
          BM(Ys, bs, qs.node(ss))
        })), {
          graph: qs,
          buckets: Ys,
          zeroIdx: bs
        }
      }(ss, Ms || XM);
      return function(ss, Ms, qs) {
        var Ps;
        let as, Ys = [],
          bs = Ms[Ms.length - 1],
          gs = Ms[0];
        for (; ss.nodeCount();) {
          for (; as = gs.dequeue();) oM(ss, Ms, qs, as);
          for (; as = bs.dequeue();) oM(ss, Ms, qs, as);
          if (ss.nodeCount())
            for (let bs = Ms.length - 2; bs > 0; --bs)
              if (as = null == (Ps = Ms[bs]) ? void 0 : Ps.dequeue(), as) {
                Ys = Ys.concat(oM(ss, Ms, qs, as, !0) || []);
                break
              }
        }
        return Ys
      }(qs.graph, qs.buckets, qs.zeroIdx).flatMap((Ms => ss.outEdges(Ms.v, Ms.w) || []))
    }

    function oM(ss, Ms, qs, Ps, as) {
      let Ys = [],
        bs = as ? Ys : void 0;
      return (ss.inEdges(Ps.v) || []).forEach((Ps => {
        let bs = ss.edge(Ps),
          gs = ss.node(Ps.v);
        as && Ys.push({
          v: Ps.v,
          w: Ps.w
        }), gs.out -= bs, BM(Ms, qs, gs)
      })), (ss.outEdges(Ps.v) || []).forEach((Ps => {
        let as = ss.edge(Ps),
          Ys = Ps.w,
          bs = ss.node(Ys);
        bs.in -= as, BM(Ms, qs, bs)
      })), ss.removeNode(Ps.v), bs
    }

    function BM(ss, Ms, qs) {
      var Ps, as, Ys;
      qs.out ? qs.in ? null == (Ys = ss[qs.out - qs.in + Ms]) || Ys.enqueue(qs) : null == (as = ss[ss.length - 1]) || as.enqueue(qs) : null == (Ps = ss[0]) || Ps.enqueue(qs)
    }

    function OM(ss, Ms) {
      var qs;
      ("greedy" === ss.graph().acyclicer ? dM(ss, (qs = ss, ss => qs.edge(ss).weight)) : function(ss, Ms) {
        let qs = [],
          Ps = {},
          as = {};

        function Ys(Ms) {
          Object.hasOwn(as, Ms) || (as[Ms] = !0, Ps[Ms] = !0, ss.outEdges(Ms).forEach((ss => {
            Object.hasOwn(Ps, ss.w) ? qs.push(ss) : Ys(ss.w)
          })), delete Ps[Ms])
        }

        function bs(Ys) {
          var gs;
          Object.hasOwn(as, Ys) || (as[Ys] = !0, Ps[Ys] = !0, null == (gs = ss.outEdges(Ys)) || gs.forEach((as => {
            var gs, vs;
            Object.hasOwn(Ps, as.w) || (null == (gs = Ms.node(Ys)) ? void 0 : gs.rank) > (null == (vs = Ms.node(as.w)) ? void 0 : vs.rank) && function(ss, Ms, qs) {
              let Ps = new Set;

              function as(Ms) {
                var Ys;
                if (ss.sources().includes(Ms)) return !0;
                Ps.add(Ms);
                for (let bs of null != (Ys = ss.inEdges(Ms)) ? Ys : [])
                  if ((bs.v !== qs.v || bs.w !== qs.w) && !Ps.has(bs.v) && as(bs.v)) return !0;
                return !1
              }
              return as(Ms)
            }(ss, as.w, as) ? qs.push(as) : bs(as.w)
          })), delete Ps[Ys])
        }
        let gs = Ys;
        return Ms && "function" == typeof Ms.node && (gs = bs), ss.sources().forEach(gs), ss.nodes().forEach(gs), qs
      }(ss, null != Ms ? Ms : null)).forEach((Ms => {
        let qs = ss.edge(Ms);
        ss.removeEdge(Ms), qs.forwardName = Ms.name, qs.reversed = !0, ss.setEdge(Ms.w, Ms.v, qs, MM("rev"))
      }))
    }

    function JM(ss) {
      ss.graph().dummyChains = [], ss.edges().forEach((Ms => function(ss, Ms) {
        let qs, Ps, as, Ys = Ms.v,
          bs = ss.node(Ys).rank,
          gs = Ms.w,
          vs = ss.node(gs).rank,
          Fs = Ms.name,
          zs = ss.edge(Ms),
          Xs = zs.labelRank;
        if (vs === bs + 1) return;
        for (ss.removeEdge(Ms), as = 0, ++bs; bs < vs; ++as, ++bs) zs.points = [], Ps = {
          width: 0,
          height: 0,
          edgeLabel: zs,
          edgeObj: Ms,
          rank: bs
        }, qs = ys(ss, "edge", Ps, "_d"), bs === Xs && (Ps.width = zs.width, Ps.height = zs.height, Ps.dummy = "edge-label", Ps.labelpos = zs.labelpos), ss.setEdge(Ys, qs, {
          weight: zs.weight
        }, Fs), 0 === as && ss.graph().dummyChains.push(qs), Ys = qs;
        ss.setEdge(Ys, gs, {
          weight: zs.weight
        }, Fs)
      }(ss, Ms)))
    }

    function iM(ss) {
      let Ms = {};
      ss.sources().forEach((function qs(Ps) {
        let as = ss.node(Ps);
        if (Object.hasOwn(Ms, Ps)) return as.rank;
        Ms[Ps] = !0;
        let Ys = ss.outEdges(Ps),
          bs = Ys ? Ys.map((Ms => null == Ms ? Number.POSITIVE_INFINITY : qs(Ms.w) - ss.edge(Ms).minlen)) : [],
          gs = Vs(Math.min, bs);
        return gs === Number.POSITIVE_INFINITY && (gs = 0), as.rank = gs
      }))
    }

    function DM(ss, Ms) {
      return ss.node(Ms.w).rank - ss.node(Ms.v).rank - ss.edge(Ms).minlen
    }
    var tM = function(ss) {
      let Ms = new Rs({
          directed: !1
        }),
        qs = ss.nodes();
      if (0 === qs.length) throw new Error("Graph must have at least one node");
      let Ps, as, Ys = qs[0],
        bs = ss.nodeCount();
      for (Ms.setNode(Ys, {}); GM(Ms, ss) < bs && (Ps = ZM(Ms, ss), Ps);) as = Ms.hasNode(Ps.v) ? DM(ss, Ps) : -DM(ss, Ps), UM(Ms, ss, as);
      return Ms
    };

    function GM(ss, Ms) {
      return ss.nodes().forEach((function qs(Ps) {
        let as = Ms.nodeEdges(Ps);
        as && as.forEach((as => {
          let Ys = as.v,
            bs = Ps === Ys ? as.w : Ys;
          !ss.hasNode(bs) && !DM(Ms, as) && (ss.setNode(bs, {}), ss.setEdge(Ps, bs, {}), qs(bs))
        }))
      })), ss.nodeCount()
    }

    function ZM(ss, Ms) {
      return Ms.edges().reduce(((qs, Ps) => {
        let as = Number.POSITIVE_INFINITY;
        return ss.hasNode(Ps.v) !== ss.hasNode(Ps.w) && (as = DM(Ms, Ps)), as < qs[0] ? [as, Ps] : qs
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function UM(ss, Ms, qs) {
      ss.nodes().forEach((ss => Ms.node(ss).rank += qs))
    }
    var {
      preorder: QM,
      postorder: WM
    } = Ds, EM = cM;

    function cM(ss) {
      ss = function(ss) {
        let Ms = (new Rs).setGraph(ss.graph());
        return ss.nodes().forEach((qs => Ms.setNode(qs, ss.node(qs)))), ss.edges().forEach((qs => {
          let Ps = Ms.edge(qs.v, qs.w) || {
              weight: 0,
              minlen: 1
            },
            as = ss.edge(qs);
          Ms.setEdge(qs.v, qs.w, {
            weight: Ps.weight + as.weight,
            minlen: Math.max(Ps.minlen, as.minlen)
          })
        })), Ms
      }(ss), iM(ss);
      let Ms, qs, Ps = tM(ss);
      for (HM(Ps), SM(Ps, ss); Ms = nM(Ps);) qs = IM(Ps, ss, Ms), kM(Ps, ss, Ms, qs)
    }

    function SM(ss, Ms) {
      let qs = WM(ss, ss.nodes());
      qs = qs.slice(0, qs.length - 1), qs.forEach((qs => function(ss, Ms, qs) {
        let Ps = ss.node(qs).parent,
          as = ss.edge(qs, Ps);
        as.cutvalue = pM(ss, Ms, qs)
      }(ss, Ms, qs)))
    }

    function pM(ss, Ms, qs) {
      let Ps = ss.node(qs).parent,
        as = !0,
        Ys = Ms.edge(qs, Ps),
        bs = 0;
      Ys || (as = !1, Ys = Ms.edge(Ps, qs)), bs = Ys.weight;
      let gs = Ms.nodeEdges(qs);
      return gs && gs.forEach((Ys => {
        let gs = Ys.v === qs,
          vs = gs ? Ys.w : Ys.v;
        if (vs !== Ps) {
          let Ps = gs === as,
            Fs = Ms.edge(Ys).weight;
          if (bs += Ps ? Fs : -Fs, function(ss, Ms, qs) {
              return ss.hasEdge(Ms, qs)
            }(ss, qs, vs)) {
            let Ms = ss.edge(qs, vs).cutvalue;
            bs += Ps ? -Ms : Ms
          }
        }
      })), bs
    }

    function HM(ss, Ms) {
      arguments.length < 2 && (Ms = ss.nodes()[0]), KM(ss, {}, 1, Ms)
    }

    function KM(ss, Ms, qs, Ps, as) {
      let Ys = qs,
        bs = ss.node(Ps);
      Ms[Ps] = !0;
      let gs = ss.neighbors(Ps);
      return gs && gs.forEach((as => {
        Object.hasOwn(Ms, as) || (qs = KM(ss, Ms, qs, as, Ps))
      })), bs.low = Ys, bs.lim = qs++, as ? bs.parent = as : delete bs.parent, qs
    }

    function nM(ss) {
      return ss.edges().find((Ms => ss.edge(Ms).cutvalue < 0))
    }

    function IM(ss, Ms, qs) {
      let Ps = qs.v,
        as = qs.w;
      Ms.hasEdge(Ps, as) || (Ps = qs.w, as = qs.v);
      let Ys = ss.node(Ps),
        bs = ss.node(as),
        gs = Ys,
        vs = !1;
      return Ys.lim > bs.lim && (gs = bs, vs = !0), Ms.edges().filter((Ms => vs === xM(ss, ss.node(Ms.v), gs) && vs !== xM(ss, ss.node(Ms.w), gs))).reduce(((ss, qs) => DM(Ms, qs) < DM(Ms, ss) ? qs : ss))
    }

    function kM(ss, Ms, qs, Ps) {
      let as = qs.v,
        Ys = qs.w;
      ss.removeEdge(as, Ys), ss.setEdge(Ps.v, Ps.w, {}), HM(ss), SM(ss, Ms),
        function(ss, Ms) {
          let qs = ss.nodes().find((Ms => !ss.node(Ms).parent));
          if (!qs) return;
          let Ps = QM(ss, [qs]);
          Ps = Ps.slice(1), Ps.forEach((qs => {
            let Ps = ss.node(qs).parent,
              as = Ms.edge(qs, Ps),
              Ys = !1;
            as || (as = Ms.edge(Ps, qs), Ys = !0), Ms.node(qs).rank = Ms.node(Ps).rank + (Ys ? as.minlen : -as.minlen)
          }))
        }(ss, Ms)
    }

    function xM(ss, Ms, qs) {
      return qs.low <= Ms.lim && Ms.lim <= qs.lim
    }
    cM.initLowLimValues = HM, cM.initCutValues = SM, cM.calcCutValue = pM, cM.leaveEdge = nM, cM.enterEdge = IM, cM.exchangeEdges = kM;
    var LM = function(ss) {
      let Ms = ss.graph().ranker;
      if ("function" == typeof Ms) return Ms(ss);
      switch (Ms) {
        case "network-simplex":
        default:
          lM(ss);
          break;
        case "tight-tree":
          ! function(ss) {
            iM(ss), tM(ss)
          }(ss);
          break;
        case "longest-path":
          TM(ss);
        case "none":
      }
    };
    var TM = iM;

    function lM(ss) {
      EM(ss)
    }
    var AM = function(ss) {
      let Ms = function(ss) {
          let Ms = {},
            qs = 0;

          function Ps(as) {
            let Ys = qs;
            ss.children(as).forEach(Ps), Ms[as] = {
              low: Ys,
              lim: qs++
            }
          }
          return ss.children(YM).forEach(Ps), Ms
        }(ss),
        qs = ss.graph();
      if (!Array.isArray(qs.dummyChains)) return;
      qs.dummyChains.forEach((qs => {
        let Ps = ss.node(qs),
          as = Ps.edgeObj,
          Ys = function(ss, Ms, qs, Ps) {
            let as, Ys = [],
              bs = [],
              gs = Math.min(Ms[qs].low, Ms[Ps].low),
              vs = Math.max(Ms[qs].lim, Ms[Ps].lim);
            as = qs;
            do {
              as = ss.parent(as), Ys.push(as)
            } while (as && (Ms[as].low > gs || vs > Ms[as].lim));
            let Fs = as,
              zs = Ps;
            for (;
              (zs = ss.parent(zs)) !== Fs;) bs.push(zs);
            return {
              path: Ys.concat(bs.reverse()),
              lca: Fs
            }
          }(ss, Ms, as.v, as.w),
          bs = Ys.path,
          gs = Ys.lca,
          vs = 0,
          Fs = bs[vs],
          zs = !0;
        for (; qs !== as.w;) {
          if (Ps = ss.node(qs), zs) {
            for (;
              (Fs = bs[vs]) !== gs && ss.node(Fs).maxRank < Ps.rank;) vs++;
            Fs === gs && (zs = !1)
          }
          if (!zs) {
            for (; vs < bs.length - 1 && ss.node(bs[vs + 1]).minRank <= Ps.rank;) vs++;
            Fs = bs[vs]
          }
          void 0 !== Fs && ss.setParent(qs, Fs), qs = ss.successors(qs)[0]
        }
      }))
    };

    function fM(ss) {
      let Ms = ys(ss, "root", {}, "_root"),
        qs = function(ss) {
          let Ms = {};

          function qs(Ps, as) {
            let Ys = ss.children(Ps);
            Ys && Ys.length && Ys.forEach((ss => qs(ss, as + 1))), Ms[Ps] = as
          }
          return ss.children(YM).forEach((ss => qs(ss, 1))), Ms
        }(ss),
        Ps = Object.values(qs),
        as = Vs(Math.max, Ps) - 1,
        Ys = 2 * as + 1;
      ss.graph().nestingRoot = Ms, ss.edges().forEach((Ms => ss.edge(Ms).minlen *= Ys));
      let bs = function(ss) {
        return ss.edges().reduce(((Ms, qs) => Ms + ss.edge(qs).weight), 0)
      }(ss) + 1;
      ss.children(YM).forEach((Ps => {
        RM(ss, Ms, Ys, bs, as, qs, Ps)
      })), ss.graph().nodeRankFactor = Ys
    }

    function RM(ss, Ms, qs, Ps, as, Ys, bs) {
      var gs;
      let vs = ss.children(bs);
      if (!vs.length) return void(bs !== Ms && ss.setEdge(Ms, bs, {
        weight: 0,
        minlen: qs
      }));
      let Fs = Ns(ss, "_bt"),
        zs = Ns(ss, "_bb"),
        Xs = ss.node(bs);
      ss.setParent(Fs, bs), Xs.borderTop = Fs, ss.setParent(zs, bs), Xs.borderBottom = zs, vs.forEach((gs => {
        var vs;
        RM(ss, Ms, qs, Ps, as, Ys, gs);
        let Xs = ss.node(gs),
          ds = Xs.borderTop ? Xs.borderTop : gs,
          os = Xs.borderBottom ? Xs.borderBottom : gs,
          Bs = Xs.borderTop ? Ps : 2 * Ps,
          Os = ds !== os ? 1 : as - (null != (vs = Ys[bs]) ? vs : 0) + 1;
        ss.setEdge(Fs, ds, {
          weight: Bs,
          minlen: Os,
          nestingEdge: !0
        }), ss.setEdge(os, zs, {
          weight: Bs,
          minlen: Os,
          nestingEdge: !0
        })
      })), ss.parent(bs) || ss.setEdge(Ms, Fs, {
        weight: 0,
        minlen: as + (null != (gs = Ys[bs]) ? gs : 0)
      })
    }
    var yM = function(ss) {
      ss.children(YM).forEach((function Ms(qs) {
        let Ps = ss.children(qs),
          as = ss.node(qs);
        if (Ps.length && Ps.forEach(Ms), as && Object.hasOwn(as, "minRank")) {
          as.borderLeft = [], as.borderRight = [];
          for (let Ms = as.minRank, Ps = as.maxRank + 1; Ms < Ps; ++Ms) CM(ss, "borderLeft", "_bl", qs, as, Ms), CM(ss, "borderRight", "_br", qs, as, Ms)
        }
      }))
    };

    function CM(ss, Ms, qs, Ps, as, Ys) {
      let bs = {
          width: 0,
          height: 0,
          rank: Ys,
          borderType: Ms
        },
        gs = as[Ms][Ys - 1],
        vs = ys(ss, "border", bs, qs);
      as[Ms][Ys] = vs, ss.setParent(vs, Ps), gs && ss.setEdge(gs, vs, {
        weight: 1
      })
    }

    function eM(ss) {
      var Ms;
      let qs = null == (Ms = ss.graph().rankdir) ? void 0 : Ms.toLowerCase();
      ("bt" === qs || "rl" === qs) && function(ss) {
        ss.nodes().forEach((Ms => uM(ss.node(Ms)))), ss.edges().forEach((Ms => {
          var qs;
          let Ps = ss.edge(Ms);
          null == (qs = Ps.points) || qs.forEach(uM), Object.hasOwn(Ps, "y") && uM(Ps)
        }))
      }(ss), ("lr" === qs || "rl" === qs) && (function(ss) {
        ss.nodes().forEach((Ms => VM(ss.node(Ms)))), ss.edges().forEach((Ms => {
          var qs;
          let Ps = ss.edge(Ms);
          null == (qs = Ps.points) || qs.forEach(VM), Object.hasOwn(Ps, "x") && VM(Ps)
        }))
      }(ss), hM(ss))
    }

    function hM(ss) {
      ss.nodes().forEach((Ms => NM(ss.node(Ms)))), ss.edges().forEach((Ms => NM(ss.edge(Ms))))
    }

    function NM(ss) {
      let Ms = ss.width;
      ss.width = ss.height, ss.height = Ms
    }

    function uM(ss) {
      ss.y = -ss.y
    }

    function VM(ss) {
      let Ms = ss.x;
      ss.x = ss.y, ss.y = Ms
    }

    function wM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        qs = {},
        Ps = ss.nodes().filter((Ms => !ss.children(Ms).length)),
        as = Ps.map((Ms => ss.node(Ms).rank)),
        Ys = qM(Vs(Math.max, as) + 1).map((() => []));
      return Ps.sort(((Ms, qs) => ss.node(Ms).rank - ss.node(qs).rank)).forEach((function Ps(as) {
        if (qs[as]) return;
        qs[as] = !0;
        let bs = ss.node(as);
        Ys[bs.rank].push(as);
        let gs = ss.successors(as);
        gs && [...gs].sort(((qs, Ps) => function(qs, Ps) {
          let as = ss.node(qs),
            Ys = ss.node(Ps);
          return bM(Ms, as, Ys)
        }(qs, Ps))).forEach(Ps)
      })), Ys
    }

    function rM(ss, Ms) {
      let qs = 0;
      for (let Ps = 1; Ps < Ms.length; ++Ps) qs += jM(ss, Ms[Ps - 1], Ms[Ps]);
      return qs
    }

    function jM(ss, Ms, qs) {
      let Ps = function(ss, Ms) {
          return ss.reduce(((ss, qs, Ps) => (ss[qs] = Ms[Ps], ss)), {})
        }(qs, qs.map(((ss, Ms) => Ms))),
        as = Ms.flatMap((Ms => {
          let qs = ss.outEdges(Ms);
          return qs ? qs.map((Ms => ({
            pos: Ps[Ms.w],
            weight: ss.edge(Ms).weight
          }))).sort(((ss, Ms) => ss.pos - Ms.pos)) : []
        })),
        Ys = 1;
      for (; Ys < qs.length;) Ys <<= 1;
      let bs = 2 * Ys - 1;
      Ys -= 1;
      let gs = new Array(bs).fill(0),
        vs = 0;
      return as.forEach((ss => {
        let Ms = ss.pos + Ys;
        gs[Ms] += ss.weight;
        let qs = 0;
        for (; Ms > 0;) Ms % 2 && (qs += gs[Ms + 1]), Ms = Ms - 1 >> 1, gs[Ms] += ss.weight;
        vs += ss.weight * qs
      })), vs
    }

    function mM(ss, Ms) {
      let qs = {};
      return ss.forEach(((ss, Ms) => {
          let Ps = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ss.v],
            i: Ms
          };
          void 0 !== ss.barycenter && (Ps.barycenter = ss.barycenter, Ps.weight = ss.weight), qs[ss.v] = Ps
        })), Ms.edges().forEach((ss => {
          let Ms = qs[ss.v],
            Ps = qs[ss.w];
          void 0 !== Ms && void 0 !== Ps && (Ps.indegree++, Ms.out.push(Ps))
        })),
        function(ss) {
          let Ms = [];

          function qs(ss) {
            return Ms => {
              Ms.merged || (void 0 === Ms.barycenter || void 0 === ss.barycenter || Ms.barycenter >= ss.barycenter) && function(ss, Ms) {
                let qs = 0,
                  Ps = 0;
                ss.weight && (qs += ss.barycenter * ss.weight, Ps += ss.weight), Ms.weight && (qs += Ms.barycenter * Ms.weight, Ps += Ms.weight), ss.vs = Ms.vs.concat(ss.vs), ss.barycenter = qs / Ps, ss.weight = Ps, ss.i = Math.min(Ms.i, ss.i), Ms.merged = !0
              }(ss, Ms)
            }
          }

          function Ps(Ms) {
            return qs => {
              qs.in.push(Ms), 0 === --qs.indegree && ss.push(qs)
            }
          }
          for (; ss.length;) {
            let as = ss.pop();
            Ms.push(as), as.in.reverse().forEach(qs(as)), as.out.forEach(Ps(as))
          }
          return Ms.filter((ss => !ss.merged)).map((ss => PM(ss, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(qs).filter((ss => !ss.indegree)))
    }

    function sq(ss, Ms, qs, Ps, as) {
      let Ys = {},
        bs = null,
        gs = null,
        vs = as;
      "boolean" == typeof Ms ? (vs = Ms, Ys = {}) : Ms && (Ys = Ms, bs = null != qs ? qs : null, gs = null != Ps ? Ps : null);
      let Fs = function(ss, Ms) {
          let qs = {
            lhs: [],
            rhs: []
          };
          return ss.forEach((ss => {
            Ms(ss) ? qs.lhs.push(ss) : qs.rhs.push(ss)
          })), qs
        }(ss, (ss => Object.hasOwn(ss, "barycenter"))),
        zs = Fs.lhs,
        Xs = Fs.rhs.sort(((ss, Ms) => Ms.i - ss.i)),
        ds = [],
        os = 0,
        Bs = 0,
        Os = 0;
      zs.sort(function(ss, Ms, qs) {
        return (Ps, as) => {
          if (Ps.barycenter < as.barycenter) return -1;
          if (Ps.barycenter > as.barycenter) return 1;
          if (ss && ("string" == typeof Ps.vs[0] || "string" == typeof as.vs[0])) {
            let qs = ss.node(Ps.vs[0]),
              Ys = ss.node(as.vs[0]),
              bs = bM(Ms, qs, Ys);
            if (0 !== bs) return bs
          }
          return qs ? as.i - Ps.i : Ps.i - as.i
        }
      }(gs, bs, !!vs));
      for (let [Ds, ts] of Object.entries(Ys)) {
        let ss = zs.findIndex((ss => ss.vs[0] === Ds));
        zs.splice(ss + 1, 0, ts)
      }
      Os = Mq(ds, Xs, Os), zs.forEach((ss => {
        Os += ss.vs.length, ds.push(ss.vs), os += ss.barycenter * ss.weight, Bs += ss.weight, Os = Mq(ds, Xs, Os)
      }));
      let is = {
        vs: ds.flat(1)
      };
      return Bs && (is.barycenter = os / Bs, is.weight = Bs), is
    }

    function Mq(ss, Ms, qs) {
      let Ps;
      for (; Ms.length && (Ps = Ms[Ms.length - 1]).i <= qs;) Ms.pop(), ss.push(Ps.vs), qs++;
      return qs
    }

    function qq(ss, Ms, qs, Ps, as) {
      var Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os;
      let is = null,
        Ds = as;
      "boolean" == typeof Ps ? (Ds = Ps, is = null) : void 0 !== Ps && (is = Ps);
      let ts = ss.children(Ms),
        Gs = ss.node(Ms),
        Zs = Gs ? Gs.borderLeft : void 0,
        Us = Gs ? Gs.borderRight : void 0,
        Qs = {};
      Zs && (ts = ts.filter((ss => ss !== Zs && ss !== Us)));
      let Ws = function(ss) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Ms => {
          let qs = ss.inEdges(Ms);
          if (!qs || !qs.length) return {
            v: Ms
          };
          {
            let Ps = qs.reduce(((Ms, qs) => {
              let Ps = ss.edge(qs),
                as = ss.node(qs.v);
              return {
                sum: Ms.sum + Ps.weight * as.order,
                weight: Ms.weight + Ps.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Ms,
              barycenter: Ps.sum / Ps.weight,
              weight: Ps.weight
            }
          }
        }))
      }(ss, ts);
      Ws.forEach((Ms => {
        if (ss.children(Ms.v).length) {
          let {
            result: Ps
          } = qq(ss, Ms.v, qs, is, Ds);
          Qs[Ms.v] = Ps, Object.hasOwn(Ps, "barycenter") && function(ss, Ms) {
            void 0 !== ss.barycenter ? (ss.barycenter = (ss.barycenter * ss.weight + Ms.barycenter * Ms.weight) / (ss.weight + Ms.weight), ss.weight += Ms.weight) : (ss.barycenter = Ms.barycenter, ss.weight = Ms.weight)
          }(Ms, Ps)
        }
      }));
      let Es = mM(Ws, qs);
      ! function(ss, Ms) {
        ss.forEach((ss => {
          ss.vs = ss.vs.flatMap((ss => Ms[ss] ? Ms[ss].vs : ss))
        }))
      }(Es, Qs);
      let cs = {},
        Ss = !1;
      for (let Hs = 0; Hs < Es.length; Hs++)
        for (let Ms = Hs + 1; Ms < Es.length; Ms++)
          if (Es[Hs] && Es[Ms] && null != (Ys = Es[Hs]) && Ys.barycenter && null != (bs = Es[Ms]) && bs.barycenter && (null == (gs = Es[Hs]) ? void 0 : gs.barycenter) === Es[Ms].barycenter) {
            let qs = null != (Fs = null == (vs = Es[Hs]) ? void 0 : vs.vs[0]) ? Fs : "",
              Ps = null != (Xs = null == (zs = Es[Ms]) ? void 0 : zs.vs[0]) ? Xs : "",
              as = ss.node(qs),
              Ys = ss.node(Ps);
            if ("edge" === as.dummy && "edge" === Ys.dummy && (null == (ds = as.edgeObj) ? void 0 : ds.v) === (null == (os = Ys.edgeObj) ? void 0 : os.v) && (null == (Bs = as.edgeObj) ? void 0 : Bs.w) === (null == (Os = Ys.edgeObj) ? void 0 : Os.w)) {
              if (as.edgeLabel.reversed) {
                cs[Ps] = Es[Hs], Es.splice(Hs, 1), Hs--;
                break
              }
              cs[qs] = Es[Ms], Es.splice(Ms, 1), Ms--
            } else Ss = !0
          } let ps = sq(Es, cs, is, ss, Ds);
      if (Zs && Us) {
        ps.vs = [Zs, ps.vs, Us].flat(1);
        let Ms = ss.predecessors(Zs);
        if (Ms && Ms.length) {
          let qs = ss.node(Ms[0]),
            Ps = ss.predecessors(Us),
            as = ss.node(Ps[0]);
          Object.hasOwn(ps, "barycenter") || (ps.barycenter = 0, ps.weight = 0), ps.barycenter = (ps.barycenter * ps.weight + qs.order + as.order) / (ps.weight + 2), ps.weight += 2
        }
      }
      return Object.defineProperty(ps, "result", {
        value: ps,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(ps, "usedBias", {
        value: Ss,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ps
    }

    function Pq(ss, Ms, qs, Ps) {
      Ps || (Ps = ss.nodes());
      let as = function(ss) {
          let Ms;
          for (; ss.hasNode(Ms = MM("_root")););
          return Ms
        }(ss),
        Ys = new Rs({
          compound: !0
        }).setGraph({
          root: as
        }).setDefaultNodeLabel((Ms => ss.node(Ms)));
      return Ps.forEach((Ps => {
        let bs = ss.node(Ps),
          gs = ss.parent(Ps);
        if (bs.rank === Ms || bs.minRank <= Ms && Ms <= bs.maxRank) {
          Ys.setNode(Ps), Ys.setParent(Ps, gs || as);
          let vs = ss[qs](Ps);
          vs && vs.forEach((Ms => {
            let qs = Ms.v === Ps ? Ms.w : Ms.v,
              as = Ys.edge(qs, Ps),
              bs = void 0 !== as ? as.weight : 0;
            Ys.setEdge(qs, Ps, {
              weight: ss.edge(Ms).weight + bs
            })
          })), Object.hasOwn(bs, "minRank") && Ys.setNode(Ps, {
            borderLeft: bs.borderLeft[Ms],
            borderRight: bs.borderRight[Ms]
          })
        }
      })), Ys
    }

    function aq(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Ms.customOrder) return void Ms.customOrder(ss, aq);
      let Ps = ws(ss),
        as = Yq(ss, qM(1, Ps + 1), "inEdges"),
        Ys = Yq(ss, qM(Ps - 1, -1, -1), "outEdges"),
        bs = wM(ss, qs);
      if (gq(ss, bs), Ms.disableOptimalOrderHeuristic) return;
      let gs, vs = Number.POSITIVE_INFINITY,
        Fs = Ms.constraints || [];
      for (let zs = 0, Xs = 0; Xs < 4; ++zs, ++Xs) {
        bq(zs % 2 ? as : Ys, zs % 4 >= 2, Fs, qs), bs = hs(ss);
        let Ms = rM(ss, bs);
        Ms < vs ? (Xs = 0, gs = Object.assign({}, bs), vs = Ms) : Ms === vs && (gs = structuredClone(bs))
      }
      gq(ss, gs)
    }

    function Yq(ss, Ms, qs) {
      let Ps = new Map,
        as = (ss, Ms) => {
          Ps.has(ss) || Ps.set(ss, []), Ps.get(ss).push(Ms)
        };
      for (let Ys of ss.nodes()) {
        let Ms = ss.node(Ys);
        if ("number" == typeof Ms.rank && as(Ms.rank, Ys), "number" == typeof Ms.minRank && "number" == typeof Ms.maxRank)
          for (let ss = Ms.minRank; ss <= Ms.maxRank; ss++) ss !== Ms.rank && as(ss, Ys)
      }
      return Ms.map((function(Ms) {
        return Pq(ss, Ms, qs, Ps.get(Ms) || [])
      }))
    }

    function bq(ss, Ms, qs, Ps) {
      let as = !0,
        Ys = new Rs;
      ss.forEach((function(ss) {
        qs.forEach((ss => Ys.setEdge(ss.left, ss.right)));
        let bs = ss.graph().root,
          {
            result: gs,
            usedBias: vs
          } = qq(ss, bs, Ys, Ps, as);
        Ms && vs && (as = !as), gs.vs.forEach(((Ms, qs) => ss.node(Ms).order = qs)),
          function(ss, Ms, qs) {
            let Ps, as = {};
            qs.forEach((qs => {
              let Ys, bs, gs = ss.parent(qs);
              for (; gs;) {
                if (Ys = ss.parent(gs), Ys ? (bs = as[Ys], as[Ys] = gs) : (bs = Ps, Ps = gs), bs && bs !== gs) return void Ms.setEdge(bs, gs);
                gs = Ys
              }
            }))
          }(ss, Ys, gs.vs)
      }))
    }

    function gq(ss, Ms) {
      Object.values(Ms).forEach((Ms => Ms.forEach(((Ms, qs) => ss.node(Ms).order = qs))))
    }

    function vq(ss, Ms, qs) {
      if (Ms > qs) {
        let ss = Ms;
        Ms = qs, qs = ss
      }
      let Ps = ss[Ms];
      Ps || (ss[Ms] = Ps = {}), Ps[qs] = !0
    }

    function Fq(ss, Ms, qs) {
      if (Ms > qs) {
        let ss = Ms;
        Ms = qs, qs = ss
      }
      let Ps = ss[Ms];
      return void 0 !== Ps && Object.hasOwn(Ps, qs)
    }

    function zq(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ys = {},
        bs = function(ss, Ms, qs, Ps) {
          let as = new Rs,
            Ys = ss.graph(),
            bs = function(ss, Ms, qs) {
              return (Ps, as, Ys) => {
                let bs, gs = Ps.node(as),
                  vs = Ps.node(Ys),
                  Fs = 0;
                if (Fs += gs.width / 2, Object.hasOwn(gs, "labelpos")) switch (gs.labelpos.toLowerCase()) {
                  case "l":
                    bs = -gs.width / 2;
                    break;
                  case "r":
                    bs = gs.width / 2
                }
                if (bs && (Fs += qs ? bs : -bs), bs = void 0, Fs += (gs.dummy ? Ms : ss) / 2, Fs += (vs.dummy ? Ms : ss) / 2, Fs += vs.width / 2, Object.hasOwn(vs, "labelpos")) switch (vs.labelpos.toLowerCase()) {
                  case "l":
                    bs = vs.width / 2;
                    break;
                  case "r":
                    bs = -vs.width / 2
                }
                return bs && (Fs += qs ? bs : -bs), Fs
              }
            }(Ys.nodesep, Ys.edgesep, Ps);
          return Ms.forEach((Ms => {
            let Ps;
            Ms.forEach((Ms => {
              let Ys = qs[Ms];
              if (void 0 !== Ys) {
                if (as.setNode(Ys), void 0 !== Ps) {
                  let gs = qs[Ps];
                  if (void 0 !== gs) {
                    let qs = as.edge(gs, Ys);
                    as.setEdge(gs, Ys, Math.max(bs(ss, Ms, Ps), qs || 0))
                  }
                }
                Ps = Ms
              }
            }))
          })), as
        }(ss, Ms, qs, as),
        gs = as ? "borderLeft" : "borderRight";

      function vs(ss, Ms) {
        let qs = bs.nodes().slice(),
          Ps = {},
          as = qs.pop();
        for (; as;) {
          if (Ps[as]) ss(as);
          else {
            Ps[as] = !0, qs.push(as);
            for (let ss of Ms(as)) qs.push(ss)
          }
          as = qs.pop()
        }
      }
      return vs((function(ss) {
        let Ms = bs.inEdges(ss);
        Ys[ss] = Ms ? Ms.reduce(((ss, Ms) => {
          var qs;
          let Ps = null != (qs = Ys[Ms.v]) ? qs : 0,
            as = bs.edge(Ms);
          return Math.max(ss, Ps + (void 0 !== as ? as : 0))
        }), 0) : 0
      }), (function(ss) {
        return bs.predecessors(ss) || []
      })), vs((function(Ms) {
        let qs = bs.outEdges(Ms),
          Ps = Number.POSITIVE_INFINITY;
        qs && (Ps = qs.reduce(((ss, Ms) => {
          let qs = Ys[Ms.w],
            Ps = bs.edge(Ms);
          return Math.min(ss, (void 0 !== qs ? qs : 0) - (void 0 !== Ps ? Ps : 0))
        }), Number.POSITIVE_INFINITY));
        let as = ss.node(Ms);
        Ps !== Number.POSITIVE_INFINITY && as.borderType !== gs && (Ys[Ms] = Math.max(void 0 !== Ys[Ms] ? Ys[Ms] : 0, Ps))
      }), (function(ss) {
        return bs.successors(ss) || []
      })), Object.keys(Ps).forEach((ss => {
        var Ms;
        let Ps = qs[ss];
        void 0 !== Ps && (Ys[ss] = null != (Ms = Ys[Ps]) ? Ms : 0)
      })), Ys
    }

    function Xq(ss, Ms) {
      let qs, Ps = hs(ss),
        as = Object.assign(function(ss, Ms) {
          let qs = {};
          return Ms.length && Ms.reduce((function(Ms, Ps) {
            let as = 0,
              Ys = 0,
              bs = Ms.length,
              gs = Ps[Ps.length - 1];
            return Ps.forEach(((Ms, vs) => {
              let Fs = function(ss, Ms) {
                  if (ss.node(Ms).dummy) {
                    let qs = ss.predecessors(Ms);
                    if (qs) return qs.find((Ms => ss.node(Ms).dummy))
                  }
                }(ss, Ms),
                zs = Fs ? ss.node(Fs).order : bs;
              (Fs || Ms === gs) && (Ps.slice(Ys, vs + 1).forEach((Ms => {
                let Ps = ss.predecessors(Ms);
                Ps && Ps.forEach((Ps => {
                  let Ys = ss.node(Ps),
                    bs = Ys.order;
                  (bs < as || zs < bs) && (!Ys.dummy || !ss.node(Ms).dummy) && vq(qs, Ps, Ms)
                }))
              })), Ys = vs + 1, as = zs)
            })), Ps
          })), qs
        }(ss, Ps), function(ss, Ms) {
          let qs = {};

          function Ps(Ms, Ps, as, Ys, bs) {
            qM(Ps, as).forEach((Ps => {
              let as = Ms[Ps];
              if (void 0 !== as && ss.node(as).dummy) {
                let Ms = ss.predecessors(as);
                Ms && Ms.forEach((Ms => {
                  if (void 0 === Ms) return;
                  let Ps = ss.node(Ms);
                  Ps.dummy && (Ps.order < Ys || Ps.order > bs) && vq(qs, Ms, as)
                }))
              }
            }))
          }
          return Ms.length && Ms.reduce((function(Ms, qs) {
            let as = -1,
              Ys = -1,
              bs = 0;
            return qs.forEach(((gs, vs) => {
              if ("border" === ss.node(gs).dummy) {
                let Ms = ss.predecessors(gs);
                if (Ms && Ms.length) {
                  let gs = Ms[0];
                  if (void 0 === gs) return;
                  Ys = ss.node(gs).order, Ps(qs, bs, vs, as, Ys), bs = vs, as = Ys
                }
              }
              Ps(qs, bs, qs.length, Ys, Ms.length)
            })), qs
          })), qs
        }(ss, Ps)),
        Ys = {};
      ["u", "d"].forEach((bs => {
        qs = "u" === bs ? Ps : Object.values(Ps).reverse(), ["l", "r"].forEach((Ps => {
          "r" === Ps && (qs = qs.map((ss => Object.values(ss).reverse())));
          let gs = function(ss, Ms, qs, Ps, as) {
              let Ys = {},
                bs = {},
                gs = {};
              return Ms.forEach((ss => {
                ss.forEach(((ss, Ms) => {
                  Ys[ss] = ss, bs[ss] = ss, gs[ss] = Ms
                }))
              })), Ms.forEach((Ms => {
                let vs = -1,
                  Fs = -1,
                  zs = !1,
                  Xs = Ms,
                  ds = Ms.findIndex((Ms => (null == as ? void 0 : as.includes(Ms)) || dq(Ms, ss, as)));
                ds > 0 && (Xs = [Ms[ds], ...Ms.slice(0, ds), ...Ms.slice(ds + 1)], zs = !0), Xs.forEach((Ms => {
                  var Xs;
                  let ds = Ps(Ms);
                  if (ds && ds.length) {
                    null != as && as.includes(Ms) && (ds = ds.filter((Ms => dq(Ms, ss, as))));
                    let Ps = ds.sort(((ss, Ms) => {
                        let qs = gs[ss],
                          Ps = gs[Ms];
                        return (void 0 !== qs ? qs : 0) - (void 0 !== Ps ? Ps : 0)
                      })),
                      os = (Ps.length - 1) / 2;
                    for (let ss = Math.floor(os), as = Math.ceil(os); ss <= as; ++ss) {
                      let as = Ps[ss];
                      if (void 0 === as) continue;
                      let ds = gs[as];
                      if (void 0 !== ds && bs[Ms] === Ms && vs < ds && gs[as] !== Fs && !Fq(qs, Ms, as)) {
                        let ss = Ys[as];
                        void 0 !== ss && (bs[as] = Ms, bs[Ms] = Ys[Ms] = ss, vs = ds, zs && (vs = -1, Fs = null != (Xs = gs[as]) ? Xs : -1, zs = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Ys,
                align: bs
              }
            }(ss, qs, as, (Ms => ("u" === bs ? ss.predecessors(Ms) : ss.successors(Ms)) || []), Ms),
            vs = zq(ss, qs, gs.root, gs.align, "r" === Ps);
          "r" === Ps && (vs = aM(vs, (ss => -ss))), Ys[bs + Ps] = vs
        }))
      }));
      let bs = function(ss, Ms) {
        return Object.values(Ms).reduce(((Ms, qs) => {
          let Ps = Number.NEGATIVE_INFINITY,
            as = Number.POSITIVE_INFINITY;
          Object.entries(qs).forEach((Ms => {
            let [qs, Ys] = Ms, bs = function(ss, Ms) {
              return ss.node(Ms).width
            }(ss, qs) / 2;
            Ps = Math.max(Ys + bs, Ps), as = Math.min(Ys - bs, as)
          }));
          let Ys = Ps - as;
          return Ys < Ms[0] && (Ms = [Ys, qs]), Ms
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ss, Ys);
      return function(ss, Ms) {
          let qs = Object.values(Ms),
            Ps = Vs(Math.min, qs),
            as = Vs(Math.max, qs);
          ["u", "d"].forEach((qs => {
            ["l", "r"].forEach((Ys => {
              let bs = qs + Ys,
                gs = ss[bs];
              if (!gs || gs === Ms) return;
              let vs = Object.values(gs),
                Fs = Ps - Vs(Math.min, vs);
              "l" !== Ys && (Fs = as - Vs(Math.max, vs)), Fs && (ss[bs] = aM(gs, (ss => ss + Fs)))
            }))
          }))
        }(Ys, bs),
        function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            qs = ss.ul;
          return qs ? aM(qs, ((qs, Ps) => {
            var as, Ys;
            if (Ms) {
              let qs = Ms.toLowerCase(),
                as = ss[qs];
              if (as && void 0 !== as[Ps]) return as[Ps]
            }
            let bs = Object.values(ss).map((ss => {
              let Ms = ss[Ps];
              return void 0 !== Ms ? Ms : 0
            })).sort(((ss, Ms) => ss - Ms));
            return ((null != (as = bs[1]) ? as : 0) + (null != (Ys = bs[2]) ? Ys : 0)) / 2
          })) : {}
        }(Ys, ss.graph().align)
    }

    function dq(ss, Ms, qs) {
      var Ps;
      if (!qs) return !1;
      let as = null == (Ps = Ms.node(ss)) ? void 0 : Ps.edgeObj;
      if (!as || Ms.node(ss).edgeLabel.reversed) return !1;
      let Ys = qs.indexOf(null == as ? void 0 : as.v),
        bs = qs.indexOf(null == as ? void 0 : as.w);
      return -1 !== Ys && -1 !== bs && Ys === (bs + 1) % qs.length || Ys === (bs - 1) % qs.length
    }

    function oq(ss, Ms) {
      (function(ss) {
        let Ms = hs(ss),
          qs = ss.graph(),
          Ps = qs.ranksep,
          as = qs.rankalign,
          Ys = 0;
        Ms.forEach((Ms => {
          let qs = Ms.reduce(((Ms, qs) => {
            var Ps;
            let as = null != (Ps = ss.node(qs).height) ? Ps : 0;
            return Ms > as ? Ms : as
          }), 0);
          Ms.forEach((Ms => {
            let Ps = ss.node(Ms);
            Ps.y = "top" === as ? Ys + Ps.height / 2 : "bottom" === as ? Ys + qs - Ps.height / 2 : Ys + qs / 2
          })), Ys += qs + Ps
        }))
      })(ss = Cs(ss)), Object.entries(Xq(ss, Ms)).forEach((Ms => {
        let [qs, Ps] = Ms;
        return ss.node(qs).x = Ps
      }))
    }
    var Bq = new WeakMap;

    function Oq(ss) {
      return iq(ss, ms, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ss
    }

    function Jq(ss, Ms, qs) {
      let Ps = Ms;
      for (; void 0 !== Ps;) {
        let Ms = ss.parent(Ps);
        if (Ms === qs) return Ps;
        Ps = Ms
      }
    }

    function iq(ss, Ms, qs) {
      var Ps;
      let as = ss.nodes().filter((Ms => ss.children(Ms).length)),
        Ys = {};
      as.forEach((Ps => {
        let as = ss.node(Ps);
        if (as && as.rankdir) {
          let bs = new Rs({
            multigraph: !0,
            compound: !0
          });
          bs.setGraph({
            rankdir: as.rankdir
          });
          let gs = ss.children(Ps);
          gs.forEach((Ms => {
            let qs = {
              ...ss.node(Ms)
            };
            bs.setNode(Ms, qs);
            let as = ss.parent(Ms);
            as && as !== Ps && gs.includes(as) && bs.setParent(Ms, as)
          }));
          let vs = new Set;
          ss.edges().forEach((Ms => {
            let qs = Jq(ss, Ms.v, Ps),
              as = Jq(ss, Ms.w, Ps);
            if (qs && as && qs !== as) {
              let Ps = `${qs}\0${as}`;
              vs.has(Ps) || (vs.add(Ps), bs.setEdge(qs, as, {
                ...ss.edge(Ms)
              }))
            }
          })), iq(bs, Ms, qs);
          let Fs = pq(bs);
          Dq(Fs, Ms, qs, null), tq(bs, Fs);
          let zs = 1 / 0,
            Xs = 1 / 0,
            ds = -1 / 0,
            os = -1 / 0;
          bs.nodes().forEach((ss => {
            if (ss === Ps) return;
            let Ms = bs.node(ss);
            Ms && "number" == typeof Ms.x && "number" == typeof Ms.y && "number" == typeof Ms.width && "number" == typeof Ms.height && (zs = Math.min(zs, Ms.x - Ms.width / 2), ds = Math.max(ds, Ms.x + Ms.width / 2), Xs = Math.min(Xs, Ms.y - Ms.height / 2), os = Math.max(os, Ms.y + Ms.height / 2))
          })), (!isFinite(zs) || !isFinite(Xs) || !isFinite(ds) || !isFinite(os)) && (zs = Xs = 0, ds = os = 0);
          let Bs = ds - zs,
            Os = os - Xs;
          Ys[Ps] = {
            minX: zs,
            nP: Xs,
            maxX: ds,
            IP: os,
            width: Bs,
            height: Os,
            offsetX: zs,
            offsetY: Xs
          }, as._dagreClusterSubgraph = bs
        }
      }));
      let bs = [],
        gs = new Map;
      as.forEach((Ms => {
        let qs = ss.node(Ms);
        qs && qs.rankdir && Ys[Ms] && gs.set(Ms, (ss.children(Ms) || []).filter((ss => ss !== Ms)))
      }));
      let vs = new Set([...gs.values()].flat()),
        Fs = new Map;
      gs.forEach(((Ms, qs) => {
        vs.has(qs) || Fs.set(qs, (Ms => {
          let qs = [],
            Ps = (ss.children(Ms) || []).filter((ss => ss !== Ms));
          for (; Ps.length > 0;) {
            let Ms = Ps.shift();
            qs.push(Ms), (ss.children(Ms) || []).filter((ss => ss !== Ms)).forEach((ss => Ps.push(ss)))
          }
          return qs
        })(qs))
      }));
      let zs = new Set([...Fs.values()].flat()),
        Xs = ss => {
          for (let [Ms, qs] of Fs)
            if (qs.includes(ss)) return Ms;
          return ss
        },
        ds = [];
      ss.edges().forEach((Ms => {
        (zs.has(Ms.v) || zs.has(Ms.w)) && ds.push({
          edge: Ms,
          label: ss.edge(Ms)
        })
      }));
      let os = new Map;
      zs.forEach((Ms => {
        let qs = ss.parent(Ms);
        os.set(Ms, "string" == typeof qs ? qs : void 0)
      })), Fs.forEach(((Ms, qs) => {
        let Ps = ss.node(qs),
          as = [];
        Ms.forEach((Ms => {
          let qs = ss.node(Ms);
          qs && (as.push({
            id: Ms,
            node: qs,
            parent: os.get(Ms)
          }), ss.removeNode(Ms))
        }));
        let gs = ds.filter((ss => {
            let {
              edge: qs
            } = ss;
            return Ms.includes(qs.v) || Ms.includes(qs.w)
          })),
          vs = Ys[qs];
        Ps && (bs.push({
          clusterId: qs,
          subgraph: Ps._dagreClusterSubgraph,
          bounds: vs,
          children: Ms,
          removedNodes: as,
          removedEdges: gs
        }), Ps.width = vs.width, Ps.height = vs.height)
      }));
      let Bs = new Set;
      ds.forEach((Ms => {
        let {
          edge: qs,
          label: Ps
        } = Ms, as = Xs(qs.v), Ys = Xs(qs.w);
        if (as !== Ys && ss.hasNode(as) && ss.hasNode(Ys)) {
          let Ms = `${as}\0${Ys}`;
          Bs.has(Ms) || (Bs.add(Ms), ss.setEdge(as, Ys, {
            ...Ps,
            width: 0,
            height: 0
          }))
        }
      }));
      let Os = pq(ss),
        is = Dq(Os, Ms, qs, null != (Ps = Bq.get(ss)) ? Ps : null);
      Bq.set(ss, is), tq(ss, Os), Bs.forEach((Ms => {
        let qs = Ms.indexOf("\0"),
          Ps = Ms.slice(0, qs),
          as = Ms.slice(qs + 1);
        ss.hasEdge(Ps, as) && ss.removeEdge(Ps, as)
      })), bs.forEach((Ms => {
        let {
          clusterId: qs,
          subgraph: Ps,
          bounds: as,
          removedNodes: Ys,
          removedEdges: bs
        } = Ms;
        var gs, vs;
        let Fs = ss.node(qs),
          zs = null != (gs = null == Fs ? void 0 : Fs.x) ? gs : 0,
          Xs = null != (vs = null == Fs ? void 0 : Fs.y) ? vs : 0,
          ds = (as.minX + as.maxX) / 2,
          os = (as.nP + as.IP) / 2;
        Ys.forEach((Ms => {
          let {
            id: qs,
            node: Ps,
            parent: as
          } = Ms;
          ss.setNode(qs, Ps), void 0 !== as && ss.setParent(qs, as)
        })), bs.forEach((Ms => {
          let {
            edge: qs,
            label: Ps
          } = Ms;
          ss.setEdge(qs, Ps)
        })), Ps.nodes().forEach((Ms => {
          if (Ms === qs) return;
          let as = Ps.node(Ms),
            Ys = ss.node(Ms);
          Ys && as && "number" == typeof as.x && "number" == typeof as.y && (Ys.x = zs + (as.x - ds), Ys.y = Xs + (as.y - os))
        })), delete Fs._dagreClusterSubgraph
      })), as.forEach((Ms => {
        var qs, Ps;
        let as = ss.node(Ms),
          bs = Ys[Ms];
        if (as && as.rankdir && as._dagreClusterSubgraph && bs) {
          let Ys = as._dagreClusterSubgraph,
            gs = null != (qs = as.x) ? qs : 0,
            vs = null != (Ps = as.y) ? Ps : 0,
            Fs = (bs.minX + bs.maxX) / 2,
            zs = (bs.nP + bs.IP) / 2;
          Ys.nodes().forEach((qs => {
            if (qs === Ms) return;
            let Ps = Ys.node(qs),
              as = ss.node(qs);
            if (as && Ps && "number" == typeof Ps.x && "number" == typeof Ps.y) {
              let ss = Ps.x - Fs,
                Ms = Ps.y - zs;
              as.x = gs + ss, as.y = vs + Ms
            }
          })), delete as._dagreClusterSubgraph
        }
      }))
    }

    function Dq(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var as, Ys;
      let bs = !1 !== (null == qs ? void 0 : qs.useDynamic),
        gs = bs && null != (as = null == Ps ? void 0 : Ps.graph) ? as : null,
        vs = bs && null != (Ys = null == Ps ? void 0 : Ps.rawNodes) ? Ys : null;
      Ms("    makeSpaceForEdgeLabels", (() => function(ss) {
        let Ms = ss.graph();
        Ms.ranksep /= 2, ss.edges().forEach((qs => {
          var Ps;
          let as = ss.edge(qs);
          as.minlen *= 2, "c" !== (null != (Ps = as.labelpos) ? Ps : "r").toLowerCase() && ("TB" === Ms.rankdir || "BT" === Ms.rankdir ? as.width += as.labeloffset : as.height += as.labeloffset)
        }))
      }(ss))), Ms("    removeSelfEdges", (() => function(ss) {
        ss.edges().forEach((Ms => {
          if (Ms.v === Ms.w) {
            let qs = ss.node(Ms.v);
            qs.selfEdges || (qs.selfEdges = []), qs.selfEdges.push({
              e: Ms,
              label: ss.edge(Ms)
            }), ss.removeEdge(Ms)
          }
        }))
      }(ss))), Ms("    acyclic", (() => OM(ss, gs))), Ms("    nestingGraph.run", (() => fM(ss))), Ms("    rank", (() => LM(Cs(ss)))), Ms("    injectEdgeLabelProxies", (() => function(ss) {
        ss.edges().forEach((Ms => {
          let qs = ss.edge(Ms);
          if (qs.width && qs.height) {
            let qs = ss.node(Ms.v),
              Ps = {
                rank: (ss.node(Ms.w).rank - qs.rank) / 2 + qs.rank,
                e: Ms
              };
            ys(ss, "edge-proxy", Ps, "_ep")
          }
        }))
      }(ss))), Ms("    removeEmptyRanks", (() => function(ss) {
        let Ms = ss.nodes().map((Ms => ss.node(Ms).rank)).filter((ss => void 0 !== ss)),
          qs = Vs(Math.min, Ms),
          Ps = [];
        ss.nodes().forEach((Ms => {
          let as = ss.node(Ms).rank - qs;
          Ps[as] || (Ps[as] = []), Ps[as].push(Ms)
        }));
        let as = 0,
          Ys = ss.graph().nodeRankFactor;
        Array.from(Ps).forEach(((Ms, qs) => {
          void 0 === Ms && qs % Ys !== 0 ? --as : void 0 !== Ms && as && Ms.forEach((Ms => ss.node(Ms).rank += as))
        }))
      }(ss))), Ms("    nestingGraph.cleanup", (() => function(ss) {
        let Ms = ss.graph();
        ss.removeNode(Ms.nestingRoot), delete Ms.nestingRoot, ss.edges().forEach((Ms => {
          ss.edge(Ms).nestingEdge && ss.removeEdge(Ms)
        }))
      }(ss))), Ms("    normalizeRanks", (() => function(ss) {
        let Ms = ss.nodes().map((Ms => {
            let qs = ss.node(Ms).rank;
            return void 0 === qs ? Number.MAX_VALUE : qs
          })),
          qs = Vs(Math.min, Ms);
        ss.nodes().forEach((Ms => {
          let Ps = ss.node(Ms);
          Object.hasOwn(Ps, "rank") && (Ps.rank -= qs)
        }))
      }(ss))), Ms("    assignRankMinMax", (() => function(ss) {
        let Ms = 0;
        ss.nodes().forEach((qs => {
          let Ps = ss.node(qs);
          Ps.borderTop && (Ps.minRank = ss.node(Ps.borderTop).rank, Ps.maxRank = ss.node(Ps.borderBottom).rank, Ms = Math.max(Ms, Ps.maxRank))
        })), ss.graph().maxRank = Ms
      }(ss))), Ms("    removeEdgeLabelProxies", (() => function(ss) {
        ss.nodes().forEach((Ms => {
          let qs = ss.node(Ms);
          if ("edge-proxy" === qs.dummy) {
            let Ps = qs;
            ss.edge(Ps.e).labelRank = qs.rank, ss.removeNode(Ms)
          }
        }))
      }(ss))), Ms("    normalize.run", (() => JM(ss))), Ms("    parentDummyChains", (() => AM(ss))), Ms("    addBorderSegments", (() => yM(ss))), Ms("    order", (() => aq(ss, qs, vs))), Ms("    insertSelfEdges", (() => function(ss) {
        hs(ss).forEach((Ms => {
          let qs = 0;
          Ms.forEach(((Ms, Ps) => {
            let as = ss.node(Ms);
            "number" != typeof as.rank && (as.rank = 0), as.order = Ps + qs, (as.selfEdges || []).forEach((Ms => {
              ys(ss, "selfedge", {
                width: Ms.label.width,
                height: Ms.label.height,
                rank: as.rank,
                order: Ps + ++qs,
                e: Ms.e,
                edgeLabel: Ms.label
              }, "_se"), (!Array.isArray(Ms.label.points) || 7 !== Ms.label.points.length) && (Ms.label.points = [{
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
            })), delete as.selfEdges
          }))
        }))
      }(ss))), Ms("    adjustCoordinateSystem", (() => function(ss) {
        var Ms;
        let qs = null == (Ms = ss.graph().rankdir) ? void 0 : Ms.toLowerCase();
        ("lr" === qs || "rl" === qs) && hM(ss)
      }(ss))), Ms("    position", (() => oq(ss, qs.corePath))), Ms("    positionSelfEdges", (() => function(ss) {
        ss.nodes().forEach((Ms => {
          let qs = ss.node(Ms),
            Ps = ss => "number" == typeof ss && isFinite(ss);
          if ("selfedge" === qs.dummy) {
            let as = qs,
              Ys = ss.node(as.e.v),
              bs = Ps(null == Ys ? void 0 : Ys.x) ? Ys.x : 0,
              gs = Ps(null == Ys ? void 0 : Ys.y) ? Ys.y : 0,
              vs = Ps(null == Ys ? void 0 : Ys.width) ? Ys.width : 0,
              Fs = Ps(null == Ys ? void 0 : Ys.height) ? Ys.height : 0,
              zs = Ps(qs.x) ? qs.x : bs,
              Xs = Ps(qs.y) ? qs.y : gs,
              ds = vs / 2,
              os = Fs / 2;
            as.edgeLabel.points = [{
              x: zs + ds,
              y: Xs - os
            }, {
              x: zs + ds,
              y: Xs - os
            }, {
              x: zs,
              y: Xs
            }, {
              x: zs - ds,
              y: Xs + os
            }, {
              x: zs - ds,
              y: Xs + os
            }, {
              x: zs,
              y: Xs
            }, {
              x: zs,
              y: Xs
            }], as.edgeLabel.x = zs, as.edgeLabel.y = Xs, ss.setEdge(as.e, as.edgeLabel), ss.removeNode(Ms)
          } else qs && Array.isArray(qs.selfEdges) && qs.selfEdges.forEach((ss => {
            if (!Array.isArray(ss.label.points) || 7 !== ss.label.points.length) {
              let Ms = Ps(qs.x) ? qs.x : 0,
                as = Ps(qs.y) ? qs.y : 0,
                Ys = (Ps(qs.width) ? qs.width : 0) / 2,
                bs = (Ps(qs.height) ? qs.height : 0) / 2;
              ss.label.points = [{
                x: Ms + Ys,
                y: as - bs
              }, {
                x: Ms + Ys,
                y: as - bs
              }, {
                x: Ms,
                y: as
              }, {
                x: Ms - Ys,
                y: as + bs
              }, {
                x: Ms - Ys,
                y: as + bs
              }, {
                x: Ms,
                y: as
              }, {
                x: Ms,
                y: as
              }]
            }
          }))
        }))
      }(ss)));
      let Fs = JSON.parse(JSON.stringify(ss._nodes));
      return Ms("    removeBorderNodes", (() => function(ss) {
        ss.nodes().forEach((Ms => {
          if (ss.children(Ms).length) {
            let qs = ss.node(Ms),
              Ps = ss.node(qs.borderTop),
              as = ss.node(qs.borderBottom),
              Ys = ss.node(qs.borderLeft[qs.borderLeft.length - 1]),
              bs = ss.node(qs.borderRight[qs.borderRight.length - 1]);
            qs.width = Math.abs(bs.x - Ys.x), qs.height = Math.abs(as.y - Ps.y), qs.x = Ys.x + qs.width / 2, qs.y = Ps.y + qs.height / 2
          }
        })), ss.nodes().forEach((Ms => {
          "border" === ss.node(Ms).dummy && ss.removeNode(Ms)
        }))
      }(ss))), Ms("    normalize.undo", (() => function(ss) {
        ss.graph().dummyChains.forEach((Ms => {
          let qs, Ps = ss.node(Ms),
            as = Ps.edgeLabel;
          for (ss.setEdge(Ps.edgeObj, as); Ps.dummy;) qs = ss.successors(Ms)[0], ss.removeNode(Ms), as.points.push({
            x: Ps.x,
            y: Ps.y
          }), "edge-label" === Ps.dummy && (as.x = Ps.x, as.y = Ps.y, as.width = Ps.width, as.height = Ps.height), Ms = qs, Ps = ss.node(Ms)
        }))
      }(ss))), Ms("    fixupEdgeLabelCoords", (() => function(ss) {
        ss.edges().forEach((Ms => {
          let qs = ss.edge(Ms);
          if (Object.hasOwn(qs, "x")) switch (("l" === qs.labelpos || "r" === qs.labelpos) && (qs.width -= qs.labeloffset), qs.labelpos) {
            case "l":
              qs.x -= qs.width / 2 + qs.labeloffset;
              break;
            case "r":
              qs.x += qs.width / 2 + qs.labeloffset
          }
        }))
      }(ss))), Ms("    undoCoordinateSystem", (() => eM(ss))), Ms("    translateGraph", (() => function(ss) {
        let Ms = Number.POSITIVE_INFINITY,
          qs = 0,
          Ps = Number.POSITIVE_INFINITY,
          as = 0,
          Ys = ss.graph(),
          bs = Ys.marginx || 0,
          gs = Ys.marginy || 0;

        function vs(ss) {
          let Ys = ss.x,
            bs = ss.y,
            gs = ss.width,
            vs = ss.height;
          Ms = Math.min(Ms, Ys - gs / 2), qs = Math.max(qs, Ys + gs / 2), Ps = Math.min(Ps, bs - vs / 2), as = Math.max(as, bs + vs / 2)
        }
        ss.nodes().forEach((Ms => vs(ss.node(Ms)))), ss.edges().forEach((Ms => {
          let qs = ss.edge(Ms);
          Object.hasOwn(qs, "x") && vs(qs)
        })), Ms -= bs, Ps -= gs, ss.nodes().forEach((qs => {
          let as = ss.node(qs);
          as.x -= Ms, as.y -= Ps
        })), ss.edges().forEach((qs => {
          let as = ss.edge(qs);
          as.points.forEach((ss => {
            ss.x -= Ms, ss.y -= Ps
          })), Object.hasOwn(as, "x") && (as.x -= Ms), Object.hasOwn(as, "y") && (as.y -= Ps)
        })), Ys.width = qs - Ms + bs, Ys.height = as - Ps + gs
      }(ss))), Ms("    assignNodeIntersects", (() => function(ss) {
        ss.edges().forEach((Ms => {
          if (Ms.v === Ms.w) return;
          let qs, Ps, as = ss.edge(Ms),
            Ys = ss.node(Ms.v),
            bs = ss.node(Ms.w);
          as.points ? (qs = as.points[0], Ps = as.points[as.points.length - 1]) : (as.points = [], qs = bs, Ps = Ys), as.points.unshift(es(Ys, qs)), as.points.push(es(bs, Ps))
        }))
      }(ss))), Ms("    reversePoints", (() => function(ss) {
        ss.edges().forEach((Ms => {
          let qs = ss.edge(Ms);
          qs.reversed && qs.points.reverse()
        }))
      }(ss))), Ms("    acyclic.undo", (() => function(ss) {
        ss.edges().forEach((Ms => {
          let qs = ss.edge(Ms);
          if (qs.reversed) {
            ss.removeEdge(Ms);
            let Ps = qs.forwardName;
            delete qs.reversed, delete qs.forwardName, ss.setEdge(Ms.w, Ms.v, qs, Ps)
          }
        }))
      }(ss))), {
        graph: ss,
        rawNodes: Fs
      }
    }

    function tq(ss, Ms) {
      ss.nodes().forEach((qs => {
        let Ps = ss.node(qs),
          as = Ms.node(qs);
        Ps && (Ps.x = as.x, Ps.y = as.y, Ps.order = as.order, Ps.rank = as.rank, Ms.children(qs).length && (Ps.width = as.width, Ps.height = as.height))
      })), ss.edges().forEach((qs => {
        let Ps = ss.edge(qs),
          as = Ms.edge(qs);
        Ps.points = as.points, Object.hasOwn(as, "x") && (Ps.x = as.x, Ps.y = as.y)
      })), ss.graph().width = Ms.graph().width, ss.graph().height = Ms.graph().height
    }
    var Gq = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Zq = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Uq = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Qq = ["width", "height", "rank"],
      Wq = {
        width: 0,
        height: 0
      },
      Eq = ["minlen", "weight", "width", "height", "labeloffset"],
      cq = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Sq = ["labelpos"];

    function pq(ss) {
      let Ms = new Rs({
          multigraph: !0,
          compound: !0
        }),
        qs = Kq(ss.graph());
      return Ms.setGraph(Object.assign({}, Zq, Hq(qs, Gq), PM(qs, Uq))), ss.nodes().forEach((qs => {
        let Ps = Hq(Kq(ss.node(qs)), Qq);
        Object.keys(Wq).forEach((ss => {
          void 0 === Ps[ss] && (Ps[ss] = Wq[ss])
        })), Ms.setNode(qs, Ps);
        let as = ss.parent(qs);
        void 0 !== as && Ms.setParent(qs, as)
      })), ss.edges().forEach((qs => {
        let Ps = Kq(ss.edge(qs));
        Ms.setEdge(qs, Object.assign({}, cq, Hq(Ps, Eq), PM(Ps, Sq)))
      })), Ms
    }

    function Hq(ss, Ms) {
      return aM(PM(ss, Ms), Number)
    }

    function Kq(ss) {
      let Ms = {};
      return ss && Object.entries(ss).forEach((ss => {
        let [qs, Ps] = ss;
        "string" == typeof qs && (qs = qs.toLowerCase()), Ms[qs] = Ps
      })), Ms
    }

    function nq(ss) {
      let Ms = hs(ss),
        qs = new Rs({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ss.nodes().forEach((Ms => {
        qs.setNode(Ms, {
          label: Ms
        }), qs.setParent(Ms, "layer" + ss.node(Ms).rank)
      })), ss.edges().forEach((ss => qs.setEdge(ss.v, ss.w, {}, ss.name))), Ms.forEach(((ss, Ms) => {
        let Ps = "layer" + Ms;
        qs.setNode(Ps, {
          rank: "same"
        }), ss.reduce(((ss, Ms) => (qs.setEdge(ss, Ms, {
          style: "invis"
        }), Ms)))
      })), qs
    }
    var Iq = {
        time: rs,
        notime: ms
      },
      kq = {
        graphlib: Ys,
        version: gM,
        layout: Oq,
        debug: nq,
        util: {
          time: rs,
          notime: ms
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);