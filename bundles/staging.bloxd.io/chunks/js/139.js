/*! For license information please see g2svyd.139.ce7810a6.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8342: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Graph: () => Ws,
      debug: () => ct,
      default: () => Rt,
      graphlib: () => Es,
      layout: () => Ht,
      util: () => Kt,
      version: () => OC
    });
    var ks = Object.defineProperty,
      os = (ss, Cs, ts) => ((ss, Cs, ts) => Cs in ss ? ks(ss, Cs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ts
      }) : ss[Cs] = ts)(ss, "symbol" != typeof Cs ? Cs + "" : Cs, ts),
      Es = {};
    ((ss, Cs) => {
      for (var ts in Cs) ks(ss, ts, {
        get: Cs[ts],
        enumerable: !0
      })
    })(Es, {
      Graph: () => Ws,
      alg: () => Ms
    });
    var Ps = Object.defineProperty,
      Os = (ss, Cs) => {
        for (var ts in Cs) Ps(ss, ts, {
          get: Cs[ts],
          enumerable: !0
        })
      },
      zs = class {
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
        setNodes(ss, Cs) {
          return ss.forEach((ss => {
            void 0 !== Cs ? this.setNode(ss, Cs) : this.setNode(ss)
          })), this
        }
        setNode(ss, Cs) {
          return ss in this._nodes ? (arguments.length > 1 && (this._nodes[ss] = Cs), this) : (this._nodes[ss] = arguments.length > 1 ? Cs : this._defaultNodeLabelFn(ss), this._isCompound && (this._parent[ss] = "\0", this._children[ss] = {}, this._children["\0"][ss] = !0), this._in[ss] = {}, this._preds[ss] = {}, this._out[ss] = {}, this._sucs[ss] = {}, ++this._nodeCount, this)
        }
        node(ss) {
          return this._nodes[ss]
        }
        hasNode(ss) {
          return ss in this._nodes
        }
        removeNode(ss) {
          if (ss in this._nodes) {
            let Cs = ss => this.removeEdge(this._edgeObjs[ss]);
            delete this._nodes[ss], this._isCompound && (this._removeFromParentsChildList(ss), delete this._parent[ss], this.children(ss).forEach((ss => {
              this.setParent(ss)
            })), delete this._children[ss]), Object.keys(this._in[ss]).forEach(Cs), delete this._in[ss], delete this._preds[ss], Object.keys(this._out[ss]).forEach(Cs), delete this._out[ss], delete this._sucs[ss], --this._nodeCount
          }
          return this
        }
        setParent(ss, Cs) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Cs) Cs = "\0";
          else {
            for (let ts = Cs += ""; void 0 !== ts; ts = this.parent(ts))
              if (ts === ss) throw new Error("Setting " + Cs + " as parent of " + ss + " would create a cycle");
            this.setNode(Cs)
          }
          return this.setNode(ss), this._removeFromParentsChildList(ss), this._parent[ss] = Cs, this._children[Cs][ss] = !0, this
        }
        parent(ss) {
          if (this._isCompound) {
            let Cs = this._parent[ss];
            if ("\0" !== Cs) return Cs
          }
        }
        children() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Cs = this._children[ss];
            if (Cs) return Object.keys(Cs)
          } else {
            if ("\0" === ss) return this.nodes();
            if (this.hasNode(ss)) return []
          }
          return []
        }
        predecessors(ss) {
          let Cs = this._preds[ss];
          if (Cs) return Object.keys(Cs)
        }
        successors(ss) {
          let Cs = this._sucs[ss];
          if (Cs) return Object.keys(Cs)
        }
        neighbors(ss) {
          let Cs = this.predecessors(ss);
          if (Cs) {
            let ts = new Set(Cs),
              ks = this.successors(ss);
            if (ks)
              for (let ss of ks) ts.add(ss);
            return Array.from(ts.values())
          }
        }
        isLeaf(ss) {
          var Cs;
          let ts;
          return ts = this.isDirected() ? this.successors(ss) : this.neighbors(ss), 0 === (null != (Cs = null == ts ? void 0 : ts.length) ? Cs : 0)
        }
        filterNodes(ss) {
          let Cs = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Cs.setGraph(this.graph()), Object.entries(this._nodes).forEach((ts => {
            let [ks, os] = ts;
            ss(ks) && Cs.setNode(ks, os)
          })), Object.values(this._edgeObjs).forEach((ss => {
            Cs.hasNode(ss.v) && Cs.hasNode(ss.w) && Cs.setEdge(ss, this.edge(ss))
          }));
          let ts = {},
            ks = ss => {
              let os = this.parent(ss);
              return !os || Cs.hasNode(os) ? (ts[ss] = os, os) : os in ts ? ts[os] : ks(os)
            };
          return this._isCompound && Cs.nodes().forEach((ss => Cs.setParent(ss, ks(ss)))), Cs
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
        setPath(ss, Cs) {
          return ss.reduce(((ss, ts) => (void 0 !== Cs ? this.setEdge(ss, ts, Cs) : this.setEdge(ss, ts), ts))), this
        }
        setEdge(ss, Cs, ts, ks) {
          let os, Es, Ps, Os, zs = !1;
          "object" == typeof ss && null !== ss && "v" in ss ? (os = ss.v, Es = ss.w, Ps = ss.name, 2 === arguments.length && (Os = Cs, zs = !0)) : (os = ss, Es = Cs, Ps = ks, arguments.length > 2 && (Os = ts, zs = !0)), os = "" + os, Es = "" + Es, void 0 !== Ps && (Ps = "" + Ps);
          let ps = xs(this._isDirected, os, Es, Ps);
          if (ps in this._edgeLabels) return zs && (this._edgeLabels[ps] = Os), this;
          if (void 0 !== Ps && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(os), this.setNode(Es), this._edgeLabels[ps] = zs ? Os : this._defaultEdgeLabelFn(os, Es, Ps);
          let Ds = function(ss, Cs, ts, ks) {
            let os = "" + Cs,
              Es = "" + ts;
            if (!ss && os > Es) {
              let ss = os;
              os = Es, Es = ss
            }
            let Ps = {
              v: os,
              w: Es
            };
            return ks && (Ps.name = ks), Ps
          }(this._isDirected, os, Es, Ps);
          return os = Ds.v, Es = Ds.w, Object.freeze(Ds), this._edgeObjs[ps] = Ds, hs(this._preds[Es], os), hs(this._sucs[os], Es), this._in[Es][ps] = Ds, this._out[os][ps] = Ds, this._edgeCount++, this
        }
        edge(ss, Cs, ts) {
          let ks = 1 === arguments.length ? Ds(this._isDirected, ss) : xs(this._isDirected, ss, Cs, ts);
          return this._edgeLabels[ks]
        }
        edgeAsObj(ss, Cs, ts) {
          let ks = 1 === arguments.length ? this.edge(ss) : this.edge(ss, Cs, ts);
          return "object" != typeof ks || null === ks ? {
            label: ks
          } : ks
        }
        hasEdge(ss, Cs, ts) {
          return (1 === arguments.length ? Ds(this._isDirected, ss) : xs(this._isDirected, ss, Cs, ts)) in this._edgeLabels
        }
        removeEdge(ss, Cs, ts) {
          let ks = 1 === arguments.length ? Ds(this._isDirected, ss) : xs(this._isDirected, ss, Cs, ts),
            os = this._edgeObjs[ks];
          if (os) {
            let ss = os.v,
              Cs = os.w;
            delete this._edgeLabels[ks], delete this._edgeObjs[ks], ps(this._preds[Cs], ss), ps(this._sucs[ss], Cs), delete this._in[Cs][ks], delete this._out[ss][ks], this._edgeCount--
          }
          return this
        }
        inEdges(ss, Cs) {
          return this.isDirected() ? this.filterEdges(this._in[ss], ss, Cs) : this.nodeEdges(ss, Cs)
        }
        outEdges(ss, Cs) {
          return this.isDirected() ? this.filterEdges(this._out[ss], ss, Cs) : this.nodeEdges(ss, Cs)
        }
        nodeEdges(ss, Cs) {
          if (ss in this._nodes) return this.filterEdges({
            ...this._in[ss],
            ...this._out[ss]
          }, ss, Cs)
        }
        _removeFromParentsChildList(ss) {
          delete this._children[this._parent[ss]][ss]
        }
        filterEdges(ss, Cs, ts) {
          if (!ss) return;
          let ks = Object.values(ss);
          return ts ? ks.filter((ss => ss.v === Cs && ss.w === ts || ss.v === ts && ss.w === Cs)) : ks
        }
      };

    function hs(ss, Cs) {
      ss[Cs] ? ss[Cs]++ : ss[Cs] = 1
    }

    function ps(ss, Cs) {
      void 0 !== ss[Cs] && !--ss[Cs] && delete ss[Cs]
    }

    function xs(ss, Cs, ts, ks) {
      let os = "" + Cs,
        Es = "" + ts;
      if (!ss && os > Es) {
        let ss = os;
        os = Es, Es = ss
      }
      return os + "\x01" + Es + "\x01" + (void 0 === ks ? "\0" : ks)
    }

    function Ds(ss, Cs) {
      return xs(ss, Cs.v, Cs.w, Cs.name)
    }

    function qs(ss) {
      let Cs = {
          options: {
            directed: ss.isDirected(),
            multigraph: ss.isMultigraph(),
            compound: ss.isCompound()
          },
          nodes: fs(ss),
          edges: Hs(ss)
        },
        ts = ss.graph();
      return void 0 !== ts && (Cs.value = structuredClone(ts)), Cs
    }

    function fs(ss) {
      return ss.nodes().map((Cs => {
        let ts = ss.node(Cs),
          ks = ss.parent(Cs),
          os = {
            v: Cs
          };
        return void 0 !== ts && (os.value = ts), void 0 !== ks && (os.parent = ks), os
      }))
    }

    function Hs(ss) {
      return ss.edges().map((Cs => {
        let ts = ss.edge(Cs),
          ks = {
            v: Cs.v,
            w: Cs.w
          };
        return void 0 !== Cs.name && (ks.name = Cs.name), void 0 !== ts && (ks.value = ts), ks
      }))
    }

    function Ts(ss) {
      let Cs = new zs(ss.options);
      return void 0 !== ss.value && Cs.setGraph(ss.value), ss.nodes.forEach((ss => {
        Cs.setNode(ss.v, ss.value), ss.parent && Cs.setParent(ss.v, ss.parent)
      })), ss.edges.forEach((ss => {
        Cs.setEdge({
          v: ss.v,
          w: ss.w,
          name: ss.name
        }, ss.value)
      })), Cs
    }
    Os({}, {
      read: () => Ts,
      write: () => qs
    });
    var Ms = {};
    Os(Ms, {
      CycleException: () => Fs,
      bellmanFord: () => Xs,
      components: () => As,
      dijkstra: () => ns,
      dijkstraAll: () => vs,
      findCycles: () => Vs,
      floydWarshall: () => as,
      isAcyclic: () => bs,
      postorder: () => Ls,
      preorder: () => gs,
      prim: () => Us,
      shortestPaths: () => ys,
      tarjan: () => ls,
      topsort: () => Bs
    });
    var ws = () => 1;

    function Xs(ss, Cs, ts, ks) {
      return function(ss, Cs, ts, ks) {
        let os, Es = {},
          Ps = 0,
          Os = ss.nodes(),
          zs = function(ss) {
            let Cs = Es[ss.v],
              ks = Es[ss.w];
            if (!Cs || !ks) return;
            let Ps = ts(ss);
            Cs.distance + Ps < ks.distance && (Es[ss.w] = {
              distance: Cs.distance + Ps,
              predecessor: ss.v
            }, os = !0)
          },
          hs = function() {
            Os.forEach((function(ss) {
              ks(ss).forEach((function(Cs) {
                let ts = Cs.v === ss ? Cs.v : Cs.w,
                  ks = ts === Cs.v ? Cs.w : Cs.v;
                zs({
                  v: ts,
                  w: ks
                })
              }))
            }))
          };
        Os.forEach((function(ss) {
          let ts = ss === Cs ? 0 : Number.POSITIVE_INFINITY;
          Es[ss] = {
            distance: ts,
            predecessor: ""
          }
        }));
        let ps = Os.length;
        for (let xs = 1; xs < ps && (os = !1, Ps++, hs(), os); xs++);
        if (Ps === ps - 1 && (os = !1, hs(), os)) throw new Error("The graph contains a negative weight cycle");
        return Es
      }(ss, String(Cs), ts || ws, ks || function(Cs) {
        var ts;
        return null != (ts = ss.outEdges(Cs)) ? ts : []
      })
    }

    function As(ss) {
      let Cs, ts = {},
        ks = [];

      function os(ks) {
        var Es, Ps;
        ks in ts || (ts[ks] = !0, Cs.push(ks), null == (Es = ss.successors(ks)) || Es.forEach(os), null == (Ps = ss.predecessors(ks)) || Ps.forEach(os))
      }
      return ss.nodes().forEach((function(ss) {
        Cs = [], os(ss), Cs.length && ks.push(Cs)
      })), ks
    }
    var Ss = class {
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
          let Cs = this._keyIndices[ss];
          if (void 0 !== Cs) return this._arr[Cs].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ss, Cs) {
          let ts = this._keyIndices,
            ks = String(ss);
          if (!(ks in ts)) {
            let ss = this._arr,
              os = ss.length;
            return ts[ks] = os, ss.push({
              key: ks,
              priority: Cs
            }), this._decrease(os), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ss = this._arr.pop();
          return delete this._keyIndices[ss.key], this._heapify(0), ss.key
        }
        decrease(ss, Cs) {
          let ts = this._keyIndices[ss];
          if (void 0 === ts) throw new Error(`Key not found: ${ss}`);
          let ks = this._arr[ts].priority;
          if (Cs > ks) throw new Error(`New priority is greater than current priority. Key: ${ss} Old: ${ks} New: ${Cs}`);
          this._arr[ts].priority = Cs, this._decrease(ts)
        }
        _heapify(ss) {
          let Cs = this._arr,
            ts = 2 * ss,
            ks = ts + 1,
            os = ss;
          ts < Cs.length && (os = Cs[ts].priority < Cs[os].priority ? ts : os, ks < Cs.length && (os = Cs[ks].priority < Cs[os].priority ? ks : os), os !== ss && (this._swap(ss, os), this._heapify(os)))
        }
        _decrease(ss) {
          let Cs, ts = this._arr,
            ks = ts[ss].priority;
          for (; 0 !== ss && (Cs = ss >> 1, !(ts[Cs].priority < ks));) this._swap(ss, Cs), ss = Cs
        }
        _swap(ss, Cs) {
          let ts = this._arr,
            ks = this._keyIndices,
            os = ts[ss],
            Es = ts[Cs];
          ts[ss] = Es, ts[Cs] = os, ks[Es.key] = ss, ks[os.key] = Cs
        }
      },
      us = () => 1;

    function ns(ss, Cs, ts, ks) {
      return function(ss, Cs, ts, ks) {
        let os, Es, Ps = {},
          Os = new Ss,
          zs = function(ss) {
            let Cs = ss.v !== os ? ss.v : ss.w,
              ks = Ps[Cs];
            if (!ks) return;
            let zs = ts(ss),
              hs = Es.distance + zs;
            if (zs < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ss + " Weight: " + zs);
            hs < ks.distance && (ks.distance = hs, ks.predecessor = os, Os.decrease(Cs, hs))
          };
        for (ss.nodes().forEach((function(ss) {
            let ts = ss === Cs ? 0 : Number.POSITIVE_INFINITY;
            Ps[ss] = {
              distance: ts,
              predecessor: ""
            }, Os.add(ss, ts)
          })); Os.size() > 0;) {
          os = Os.removeMin();
          let ss = Ps[os];
          if (!ss || ss.distance === Number.POSITIVE_INFINITY) break;
          Es = ss, ks(os).forEach(zs)
        }
        return Ps
      }(ss, String(Cs), ts || us, ks || function(Cs) {
        var ts;
        return null != (ts = ss.outEdges(Cs)) ? ts : []
      })
    }

    function vs(ss, Cs, ts) {
      return ss.nodes().reduce((function(ks, os) {
        return ks[os] = ns(ss, os, Cs, ts), ks
      }), {})
    }

    function ls(ss) {
      let Cs = 0,
        ts = [],
        ks = {},
        os = [];

      function Es(Ps) {
        var Os;
        let zs = ks[Ps] = {
          onStack: !0,
          lowlink: Cs,
          index: Cs++
        };
        if (ts.push(Ps), null == (Os = ss.successors(Ps)) || Os.forEach((function(ss) {
            if (ss in ks) {
              let Cs = ks[ss];
              null != Cs && Cs.onStack && (zs.lowlink = Math.min(zs.lowlink, Cs.index))
            } else {
              Es(ss);
              let Cs = ks[ss];
              Cs && (zs.lowlink = Math.min(zs.lowlink, Cs.lowlink))
            }
          })), zs.lowlink === zs.index) {
          let ss, Cs = [];
          do {
            ss = ts.pop();
            let os = ks[ss];
            os && (os.onStack = !1), Cs.push(ss)
          } while (Ps !== ss);
          os.push(Cs)
        }
      }
      return ss.nodes().forEach((function(ss) {
        ss in ks || Es(ss)
      })), os
    }

    function Vs(ss) {
      return ls(ss).filter((function(Cs) {
        var ts;
        let ks = Cs[0];
        return !!ks && (Cs.length > 1 || 1 === Cs.length && (null != (ts = ss.outEdges(ks, ks)) ? ts : []).length > 0)
      }))
    }
    var Gs = () => 1;

    function as(ss, Cs, ts) {
      return function(ss, Cs, ts) {
        let ks = {},
          os = ss.nodes();
        return os.forEach((function(ss) {
          let Es = {};
          ks[ss] = Es, Es[ss] = {
            distance: 0,
            predecessor: ""
          }, os.forEach((function(Cs) {
            ss !== Cs && (Es[Cs] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), ts(ss).forEach((function(ts) {
            let ks = ts.v === ss ? ts.w : ts.v,
              os = Cs(ts);
            Es[ks] = {
              distance: os,
              predecessor: ss
            }
          }))
        })), os.forEach((function(ss) {
          let Cs = ks[ss];
          Cs && os.forEach((function(ts) {
            let Es = ks[ts];
            Es && os.forEach((function(ts) {
              let ks = Es[ss],
                os = Cs[ts],
                Ps = Es[ts];
              if (ks && os && Ps) {
                let ss = ks.distance + os.distance;
                ss < Ps.distance && (Ps.distance = ss, Ps.predecessor = os.predecessor)
              }
            }))
          }))
        })), ks
      }(ss, Cs || Gs, ts || function(Cs) {
        var ts;
        return null != (ts = ss.outEdges(Cs)) ? ts : []
      })
    }
    var Fs = class extends Error {
      constructor(ss) {
        super(ss), this.name = "CycleException"
      }
    };

    function Bs(ss) {
      let Cs = {},
        ts = {},
        ks = [];
      if (ss.sinks().forEach((function os(Es) {
          var Ps;
          if (Es in ts) throw new Fs;
          Es in Cs || (ts[Es] = !0, Cs[Es] = !0, null == (Ps = ss.predecessors(Es)) || Ps.forEach(os), delete ts[Es], ks.push(Es))
        })), Object.keys(Cs).length !== ss.nodeCount()) throw new Fs;
      return ks
    }

    function bs(ss) {
      try {
        Bs(ss)
      } catch (Cs) {
        if (Cs instanceof Fs) return !1;
        throw Cs
      }
      return !0
    }

    function cs(ss, Cs, ts, ks, os) {
      Array.isArray(Cs) || (Cs = [Cs]);
      let Es = Cs => {
          var ts;
          return null != (ts = ss.isDirected() ? ss.successors(Cs) : ss.neighbors(Cs)) ? ts : []
        },
        Ps = {};
      return Cs.forEach((function(Cs) {
        if (!ss.hasNode(Cs)) throw new Error("Graph does not have node: " + Cs);
        os = Ks(ss, Cs, "post" === ts, Ps, Es, ks, os)
      })), os
    }

    function Ks(ss, Cs, ts, ks, os, Es, Ps) {
      return Cs in ks || (ks[Cs] = !0, ts || (Ps = Es(Ps, Cs)), os(Cs).forEach((function(Cs) {
        Ps = Ks(ss, Cs, ts, ks, os, Es, Ps)
      })), ts && (Ps = Es(Ps, Cs))), Ps
    }

    function Rs(ss, Cs, ts) {
      return cs(ss, Cs, ts, (function(ss, Cs) {
        return ss.push(Cs), ss
      }), [])
    }

    function Ls(ss, Cs) {
      return Rs(ss, Cs, "post")
    }

    function gs(ss, Cs) {
      return Rs(ss, Cs, "pre")
    }

    function Us(ss, Cs) {
      var ts;
      let ks, os = new zs,
        Es = {},
        Ps = new Ss;

      function Os(ss) {
        let ts = ss.v === ks ? ss.w : ss.v,
          os = Ps.priority(ts);
        if (void 0 !== os) {
          let Os = Cs(ss);
          Os < os && (Es[ts] = ks, Ps.decrease(ts, Os))
        }
      }
      if (0 === ss.nodeCount()) return os;
      ss.nodes().forEach((function(ss) {
        Ps.add(ss, Number.POSITIVE_INFINITY), os.setNode(ss)
      }));
      let hs = ss.nodes()[0];
      void 0 !== hs && Ps.decrease(hs, 0);
      let ps = !1;
      for (; Ps.size() > 0;) {
        if (ks = Ps.removeMin(), ks in Es) os.setEdge(ks, Es[ks]);
        else {
          if (ps) throw new Error("Input graph is not connected: " + ss);
          ps = !0
        }
        null == (ts = ss.nodeEdges(ks)) || ts.forEach(Os)
      }
      return os
    }

    function ys(ss, Cs, ts, ks) {
      return function(ss, Cs, ts, ks) {
        if (void 0 === ts) return ns(ss, Cs, ts, ks);
        let os = !1,
          Es = ss.nodes();
        for (let Ps = 0; Ps < Es.length; Ps++) {
          let Os = Es[Ps];
          if (void 0 === Os) continue;
          let zs = ks(Os);
          for (let ss = 0; ss < zs.length; ss++) {
            let Cs = zs[ss];
            if (!Cs) continue;
            let ks = Cs.v === Os ? Cs.v : Cs.w;
            ts({
              v: ks,
              w: ks === Cs.v ? Cs.w : Cs.v
            }) < 0 && (os = !0)
          }
          if (os) return Xs(ss, Cs, ts, ks)
        }
        return ns(ss, Cs, ts, ks)
      }(ss, Cs, ts, null != ks ? ks : Cs => {
        var ts;
        return null != (ts = ss.outEdges(Cs)) ? ts : []
      })
    }
    var Ws = zs;

    function is(ss, Cs, ts, ks) {
      let os = ks;
      for (; ss.hasNode(os);) os = CC(ks);
      return ts.dummy = Cs, ss.setNode(os, ts), os
    }

    function rs(ss) {
      let Cs = new Ws({
        multigraph: ss.isMultigraph()
      }).setGraph(ss.graph());
      return ss.nodes().forEach((ts => {
        ss.children(ts).length || Cs.setNode(ts, ss.node(ts))
      })), ss.edges().forEach((ts => {
        Cs.setEdge(ts, ss.edge(ts))
      })), Cs
    }

    function Zs(ss, Cs) {
      let ts, ks, os = ss.x,
        Es = ss.y,
        Ps = Cs.x - os,
        Os = Cs.y - Es,
        zs = ss.width / 2,
        hs = ss.height / 2;
      if (!Ps && !Os) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Os) * zs > Math.abs(Ps) * hs ? (Os < 0 && (hs = -hs), ts = hs * Ps / Os, ks = hs) : (Ps < 0 && (zs = -zs), ts = zs, ks = zs * Os / Ps), {
        x: os + ts,
        y: Es + ks
      }
    }

    function Qs(ss) {
      let Cs = tC(es(ss) + 1).map((() => []));
      return ss.nodes().forEach((ts => {
        let ks = ss.node(ts),
          os = ks.rank;
        void 0 !== os && (Cs[os] || (Cs[os] = []), Cs[os][ks.order] = ts)
      })), Cs
    }

    function Is(ss, Cs, ts, ks) {
      let os = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (os.rank = ts, os.order = ks), is(ss, "border", os, Cs)
    }
    var Ys = 65535;

    function ds(ss, Cs) {
      if (Cs.length > Ys) {
        let ts = function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys,
            ts = [];
          for (let ks = 0; ks < ss.length; ks += Cs) {
            let os = ss.slice(ks, ks + Cs);
            ts.push(os)
          }
          return ts
        }(Cs);
        return ss(...ts.map((Cs => ss(...Cs))))
      }
      return ss(...Cs)
    }

    function es(ss) {
      let Cs = ss.nodes().map((Cs => {
        let ts = ss.node(Cs).rank;
        return void 0 === ts ? Number.MIN_VALUE : ts
      }));
      return ds(Math.max, Cs)
    }

    function Ns(ss, Cs) {
      let ts = Date.now();
      try {
        return Cs()
      } finally {
        console.log(ss + " time: " + (Date.now() - ts) + "ms")
      }
    }

    function ms(ss, Cs) {
      return Cs()
    }
    var sC = 0;

    function CC(ss) {
      return ss + "" + ++sC
    }

    function tC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Cs && (Cs = ss, ss = 0);
      let ks = ss => ss < Cs;
      ts < 0 && (ks = ss => Cs < ss);
      let os = [];
      for (let Es = ss; ks(Es); Es += ts) os.push(Es);
      return os
    }

    function kC(ss, Cs) {
      let ts = {};
      for (let ks of Cs) void 0 !== ss[ks] && (ts[ks] = ss[ks]);
      return ts
    }

    function oC(ss, Cs) {
      let ts;
      return ts = "string" == typeof Cs ? ss => ss[Cs] : Cs, Object.entries(ss).reduce(((ss, Cs) => {
        let [ks, os] = Cs;
        return ss[ks] = ts(os, ks), ss
      }), {})
    }
    var EC = "\0";

    function PC(ss, Cs, ts) {
      var ks, os, Es, Ps, Os, zs;
      if (!(ss && Cs && ts && "edge" === Cs.dummy && "edge" === ts.dummy && Cs.edgeObj && ts.edgeObj && ss[Cs.edgeObj.v] && ss[ts.edgeObj.v] && ss[Cs.edgeObj.w] && ss[ts.edgeObj.w])) return 0;
      let hs = !0;
      Cs.edgeObj.w === ts.edgeObj.w && (hs = !1);
      let ps = hs ? null != (os = null == (ks = ss[Cs.edgeObj.v]) ? void 0 : ks.rank) ? os : NaN : null != (Ps = null == (Es = ss[Cs.edgeObj.w]) ? void 0 : Es.rank) ? Ps : NaN,
        xs = Object.entries(ss).find((ss => {
          var ts, ks;
          return (null == (ts = ss[1].edgeObj) ? void 0 : ts.v) === Cs.edgeObj.v && (null == (ks = ss[1].edgeObj) ? void 0 : ks.w) === Cs.edgeObj.w && ss[1].rank === ps
        })),
        Ds = Object.entries(ss).find((ss => {
          var Cs, ks;
          return (null == (Cs = ss[1].edgeObj) ? void 0 : Cs.v) === ts.edgeObj.v && (null == (ks = ss[1].edgeObj) ? void 0 : ks.w) === ts.edgeObj.w && ss[1].rank === ps
        }));
      if (!xs || !Ds) return 0;
      let qs = null != (Os = xs[1].order) ? Os : NaN,
        fs = null != (zs = Ds[1].order) ? zs : NaN;
      return isNaN(qs - fs) ? 0 : qs - fs
    }
    var OC = "3.1.1";

    function zC(ss) {
      ss._prev._next = ss._next, ss._next._prev = ss._prev, delete ss._next, delete ss._prev
    }

    function hC(ss, Cs) {
      if ("_next" !== ss && "_prev" !== ss) return Cs
    }
    var pC = class {
        constructor() {
          os(this, "_sentinel");
          let ss = {};
          ss._next = ss._prev = ss, this._sentinel = ss
        }
        dequeue() {
          let ss = this._sentinel,
            Cs = ss._prev;
          if (Cs !== ss) return zC(Cs), Cs
        }
        enqueue(ss) {
          let Cs = this._sentinel;
          ss._prev && ss._next && zC(ss), ss._next = Cs._next, Cs._next._prev = ss, Cs._next = ss, ss._prev = Cs
        }
        toString() {
          let ss = [],
            Cs = this._sentinel,
            ts = Cs._prev;
          for (; ts !== Cs;) ss.push(JSON.stringify(ts, hC)), ts = ts._prev;
          return "[" + ss.join(", ") + "]"
        }
      },
      xC = () => 1;

    function DC(ss, Cs) {
      if (ss.nodeCount() <= 1) return [];
      let ts = function(ss, Cs) {
        let ts = new Ws,
          ks = 0,
          os = 0;
        ss.nodes().forEach((ss => {
          ts.setNode(ss, {
            v: ss,
            in: 0,
            out: 0
          })
        })), ss.edges().forEach((ss => {
          let Es = ts.edge(ss.v, ss.w) || 0,
            Ps = Cs(ss),
            Os = Es + Ps;
          ts.setEdge(ss.v, ss.w, Os);
          let zs = ts.node(ss.v),
            hs = ts.node(ss.w);
          os = Math.max(os, zs.out += Ps), ks = Math.max(ks, hs.in += Ps)
        }));
        let Es = function(ss) {
            let Cs = [];
            for (let ts = 0; ts < ss; ts++) Cs.push(ts);
            return Cs
          }(os + ks + 3).map((() => new pC)),
          Ps = ks + 1;
        return ts.nodes().forEach((ss => {
          fC(Es, Ps, ts.node(ss))
        })), {
          graph: ts,
          buckets: Es,
          zeroIdx: Ps
        }
      }(ss, Cs || xC);
      return function(ss, Cs, ts) {
        var ks;
        let os, Es = [],
          Ps = Cs[Cs.length - 1],
          Os = Cs[0];
        for (; ss.nodeCount();) {
          for (; os = Os.dequeue();) qC(ss, Cs, ts, os);
          for (; os = Ps.dequeue();) qC(ss, Cs, ts, os);
          if (ss.nodeCount())
            for (let Ps = Cs.length - 2; Ps > 0; --Ps)
              if (os = null == (ks = Cs[Ps]) ? void 0 : ks.dequeue(), os) {
                Es = Es.concat(qC(ss, Cs, ts, os, !0) || []);
                break
              }
        }
        return Es
      }(ts.graph, ts.buckets, ts.zeroIdx).flatMap((Cs => ss.outEdges(Cs.v, Cs.w) || []))
    }

    function qC(ss, Cs, ts, ks, os) {
      let Es = [],
        Ps = os ? Es : void 0;
      return (ss.inEdges(ks.v) || []).forEach((ks => {
        let Ps = ss.edge(ks),
          Os = ss.node(ks.v);
        os && Es.push({
          v: ks.v,
          w: ks.w
        }), Os.out -= Ps, fC(Cs, ts, Os)
      })), (ss.outEdges(ks.v) || []).forEach((ks => {
        let os = ss.edge(ks),
          Es = ks.w,
          Ps = ss.node(Es);
        Ps.in -= os, fC(Cs, ts, Ps)
      })), ss.removeNode(ks.v), Ps
    }

    function fC(ss, Cs, ts) {
      var ks, os, Es;
      ts.out ? ts.in ? null == (Es = ss[ts.out - ts.in + Cs]) || Es.enqueue(ts) : null == (os = ss[ss.length - 1]) || os.enqueue(ts) : null == (ks = ss[0]) || ks.enqueue(ts)
    }

    function HC(ss, Cs) {
      var ts;
      ("greedy" === ss.graph().acyclicer ? DC(ss, (ts = ss, ss => ts.edge(ss).weight)) : function(ss, Cs) {
        let ts = [],
          ks = {},
          os = {};

        function Es(Cs) {
          Object.hasOwn(os, Cs) || (os[Cs] = !0, ks[Cs] = !0, ss.outEdges(Cs).forEach((ss => {
            Object.hasOwn(ks, ss.w) ? ts.push(ss) : Es(ss.w)
          })), delete ks[Cs])
        }

        function Ps(Es) {
          var Os;
          Object.hasOwn(os, Es) || (os[Es] = !0, ks[Es] = !0, null == (Os = ss.outEdges(Es)) || Os.forEach((os => {
            var Os, zs;
            Object.hasOwn(ks, os.w) || (null == (Os = Cs.node(Es)) ? void 0 : Os.rank) > (null == (zs = Cs.node(os.w)) ? void 0 : zs.rank) && function(ss, Cs, ts) {
              let ks = new Set;

              function os(Cs) {
                var Es;
                if (ss.sources().includes(Cs)) return !0;
                ks.add(Cs);
                for (let Ps of null != (Es = ss.inEdges(Cs)) ? Es : [])
                  if ((Ps.v !== ts.v || Ps.w !== ts.w) && !ks.has(Ps.v) && os(Ps.v)) return !0;
                return !1
              }
              return os(Cs)
            }(ss, os.w, os) ? ts.push(os) : Ps(os.w)
          })), delete ks[Es])
        }
        let Os = Es;
        return Cs && "function" == typeof Cs.node && (Os = Ps), ss.sources().forEach(Os), ss.nodes().forEach(Os), ts
      }(ss, null != Cs ? Cs : null)).forEach((Cs => {
        let ts = ss.edge(Cs);
        ss.removeEdge(Cs), ts.forwardName = Cs.name, ts.reversed = !0, ss.setEdge(Cs.w, Cs.v, ts, CC("rev"))
      }))
    }

    function TC(ss) {
      ss.graph().dummyChains = [], ss.edges().forEach((Cs => function(ss, Cs) {
        let ts, ks, os, Es = Cs.v,
          Ps = ss.node(Es).rank,
          Os = Cs.w,
          zs = ss.node(Os).rank,
          hs = Cs.name,
          ps = ss.edge(Cs),
          xs = ps.labelRank;
        if (zs === Ps + 1) return;
        for (ss.removeEdge(Cs), os = 0, ++Ps; Ps < zs; ++os, ++Ps) ps.points = [], ks = {
          width: 0,
          height: 0,
          edgeLabel: ps,
          edgeObj: Cs,
          rank: Ps
        }, ts = is(ss, "edge", ks, "_d"), Ps === xs && (ks.width = ps.width, ks.height = ps.height, ks.dummy = "edge-label", ks.labelpos = ps.labelpos), ss.setEdge(Es, ts, {
          weight: ps.weight
        }, hs), 0 === os && ss.graph().dummyChains.push(ts), Es = ts;
        ss.setEdge(Es, Os, {
          weight: ps.weight
        }, hs)
      }(ss, Cs)))
    }

    function MC(ss) {
      let Cs = {};
      ss.sources().forEach((function ts(ks) {
        let os = ss.node(ks);
        if (Object.hasOwn(Cs, ks)) return os.rank;
        Cs[ks] = !0;
        let Es = ss.outEdges(ks),
          Ps = Es ? Es.map((Cs => null == Cs ? Number.POSITIVE_INFINITY : ts(Cs.w) - ss.edge(Cs).minlen)) : [],
          Os = ds(Math.min, Ps);
        return Os === Number.POSITIVE_INFINITY && (Os = 0), os.rank = Os
      }))
    }

    function wC(ss, Cs) {
      return ss.node(Cs.w).rank - ss.node(Cs.v).rank - ss.edge(Cs).minlen
    }
    var XC = function(ss) {
      let Cs = new Ws({
          directed: !1
        }),
        ts = ss.nodes();
      if (0 === ts.length) throw new Error("Graph must have at least one node");
      let ks, os, Es = ts[0],
        Ps = ss.nodeCount();
      for (Cs.setNode(Es, {}); AC(Cs, ss) < Ps && (ks = SC(Cs, ss), ks);) os = Cs.hasNode(ks.v) ? wC(ss, ks) : -wC(ss, ks), uC(Cs, ss, os);
      return Cs
    };

    function AC(ss, Cs) {
      return ss.nodes().forEach((function ts(ks) {
        let os = Cs.nodeEdges(ks);
        os && os.forEach((os => {
          let Es = os.v,
            Ps = ks === Es ? os.w : Es;
          !ss.hasNode(Ps) && !wC(Cs, os) && (ss.setNode(Ps, {}), ss.setEdge(ks, Ps, {}), ts(Ps))
        }))
      })), ss.nodeCount()
    }

    function SC(ss, Cs) {
      return Cs.edges().reduce(((ts, ks) => {
        let os = Number.POSITIVE_INFINITY;
        return ss.hasNode(ks.v) !== ss.hasNode(ks.w) && (os = wC(Cs, ks)), os < ts[0] ? [os, ks] : ts
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function uC(ss, Cs, ts) {
      ss.nodes().forEach((ss => Cs.node(ss).rank += ts))
    }
    var {
      preorder: nC,
      postorder: vC
    } = Ms, lC = VC;

    function VC(ss) {
      ss = function(ss) {
        let Cs = (new Ws).setGraph(ss.graph());
        return ss.nodes().forEach((ts => Cs.setNode(ts, ss.node(ts)))), ss.edges().forEach((ts => {
          let ks = Cs.edge(ts.v, ts.w) || {
              weight: 0,
              minlen: 1
            },
            os = ss.edge(ts);
          Cs.setEdge(ts.v, ts.w, {
            weight: ks.weight + os.weight,
            minlen: Math.max(ks.minlen, os.minlen)
          })
        })), Cs
      }(ss), MC(ss);
      let Cs, ts, ks = XC(ss);
      for (FC(ks), GC(ks, ss); Cs = bC(ks);) ts = cC(ks, ss, Cs), KC(ks, ss, Cs, ts)
    }

    function GC(ss, Cs) {
      let ts = vC(ss, ss.nodes());
      ts = ts.slice(0, ts.length - 1), ts.forEach((ts => function(ss, Cs, ts) {
        let ks = ss.node(ts).parent,
          os = ss.edge(ts, ks);
        os.cutvalue = aC(ss, Cs, ts)
      }(ss, Cs, ts)))
    }

    function aC(ss, Cs, ts) {
      let ks = ss.node(ts).parent,
        os = !0,
        Es = Cs.edge(ts, ks),
        Ps = 0;
      Es || (os = !1, Es = Cs.edge(ks, ts)), Ps = Es.weight;
      let Os = Cs.nodeEdges(ts);
      return Os && Os.forEach((Es => {
        let Os = Es.v === ts,
          zs = Os ? Es.w : Es.v;
        if (zs !== ks) {
          let ks = Os === os,
            hs = Cs.edge(Es).weight;
          if (Ps += ks ? hs : -hs, function(ss, Cs, ts) {
              return ss.hasEdge(Cs, ts)
            }(ss, ts, zs)) {
            let Cs = ss.edge(ts, zs).cutvalue;
            Ps += ks ? -Cs : Cs
          }
        }
      })), Ps
    }

    function FC(ss, Cs) {
      arguments.length < 2 && (Cs = ss.nodes()[0]), BC(ss, {}, 1, Cs)
    }

    function BC(ss, Cs, ts, ks, os) {
      let Es = ts,
        Ps = ss.node(ks);
      Cs[ks] = !0;
      let Os = ss.neighbors(ks);
      return Os && Os.forEach((os => {
        Object.hasOwn(Cs, os) || (ts = BC(ss, Cs, ts, os, ks))
      })), Ps.low = Es, Ps.lim = ts++, os ? Ps.parent = os : delete Ps.parent, ts
    }

    function bC(ss) {
      return ss.edges().find((Cs => ss.edge(Cs).cutvalue < 0))
    }

    function cC(ss, Cs, ts) {
      let ks = ts.v,
        os = ts.w;
      Cs.hasEdge(ks, os) || (ks = ts.w, os = ts.v);
      let Es = ss.node(ks),
        Ps = ss.node(os),
        Os = Es,
        zs = !1;
      return Es.lim > Ps.lim && (Os = Ps, zs = !0), Cs.edges().filter((Cs => zs === RC(ss, ss.node(Cs.v), Os) && zs !== RC(ss, ss.node(Cs.w), Os))).reduce(((ss, ts) => wC(Cs, ts) < wC(Cs, ss) ? ts : ss))
    }

    function KC(ss, Cs, ts, ks) {
      let os = ts.v,
        Es = ts.w;
      ss.removeEdge(os, Es), ss.setEdge(ks.v, ks.w, {}), FC(ss), GC(ss, Cs),
        function(ss, Cs) {
          let ts = ss.nodes().find((Cs => !ss.node(Cs).parent));
          if (!ts) return;
          let ks = nC(ss, [ts]);
          ks = ks.slice(1), ks.forEach((ts => {
            let ks = ss.node(ts).parent,
              os = Cs.edge(ts, ks),
              Es = !1;
            os || (os = Cs.edge(ks, ts), Es = !0), Cs.node(ts).rank = Cs.node(ks).rank + (Es ? os.minlen : -os.minlen)
          }))
        }(ss, Cs)
    }

    function RC(ss, Cs, ts) {
      return ts.low <= Cs.lim && Cs.lim <= ts.lim
    }
    VC.initLowLimValues = FC, VC.initCutValues = GC, VC.calcCutValue = aC, VC.leaveEdge = bC, VC.enterEdge = cC, VC.exchangeEdges = KC;
    var LC = function(ss) {
      let Cs = ss.graph().ranker;
      if ("function" == typeof Cs) return Cs(ss);
      switch (Cs) {
        case "network-simplex":
        default:
          UC(ss);
          break;
        case "tight-tree":
          ! function(ss) {
            MC(ss), XC(ss)
          }(ss);
          break;
        case "longest-path":
          gC(ss);
        case "none":
      }
    };
    var gC = MC;

    function UC(ss) {
      lC(ss)
    }
    var yC = function(ss) {
      let Cs = function(ss) {
          let Cs = {},
            ts = 0;

          function ks(os) {
            let Es = ts;
            ss.children(os).forEach(ks), Cs[os] = {
              low: Es,
              lim: ts++
            }
          }
          return ss.children(EC).forEach(ks), Cs
        }(ss),
        ts = ss.graph();
      if (!Array.isArray(ts.dummyChains)) return;
      ts.dummyChains.forEach((ts => {
        let ks = ss.node(ts),
          os = ks.edgeObj,
          Es = function(ss, Cs, ts, ks) {
            let os, Es = [],
              Ps = [],
              Os = Math.min(Cs[ts].low, Cs[ks].low),
              zs = Math.max(Cs[ts].lim, Cs[ks].lim);
            os = ts;
            do {
              os = ss.parent(os), Es.push(os)
            } while (os && (Cs[os].low > Os || zs > Cs[os].lim));
            let hs = os,
              ps = ks;
            for (;
              (ps = ss.parent(ps)) !== hs;) Ps.push(ps);
            return {
              path: Es.concat(Ps.reverse()),
              lca: hs
            }
          }(ss, Cs, os.v, os.w),
          Ps = Es.path,
          Os = Es.lca,
          zs = 0,
          hs = Ps[zs],
          ps = !0;
        for (; ts !== os.w;) {
          if (ks = ss.node(ts), ps) {
            for (;
              (hs = Ps[zs]) !== Os && ss.node(hs).maxRank < ks.rank;) zs++;
            hs === Os && (ps = !1)
          }
          if (!ps) {
            for (; zs < Ps.length - 1 && ss.node(Ps[zs + 1]).minRank <= ks.rank;) zs++;
            hs = Ps[zs]
          }
          void 0 !== hs && ss.setParent(ts, hs), ts = ss.successors(ts)[0]
        }
      }))
    };

    function WC(ss) {
      let Cs = is(ss, "root", {}, "_root"),
        ts = function(ss) {
          let Cs = {};

          function ts(ks, os) {
            let Es = ss.children(ks);
            Es && Es.length && Es.forEach((ss => ts(ss, os + 1))), Cs[ks] = os
          }
          return ss.children(EC).forEach((ss => ts(ss, 1))), Cs
        }(ss),
        ks = Object.values(ts),
        os = ds(Math.max, ks) - 1,
        Es = 2 * os + 1;
      ss.graph().nestingRoot = Cs, ss.edges().forEach((Cs => ss.edge(Cs).minlen *= Es));
      let Ps = function(ss) {
        return ss.edges().reduce(((Cs, ts) => Cs + ss.edge(ts).weight), 0)
      }(ss) + 1;
      ss.children(EC).forEach((ks => {
        iC(ss, Cs, Es, Ps, os, ts, ks)
      })), ss.graph().nodeRankFactor = Es
    }

    function iC(ss, Cs, ts, ks, os, Es, Ps) {
      var Os;
      let zs = ss.children(Ps);
      if (!zs.length) return void(Ps !== Cs && ss.setEdge(Cs, Ps, {
        weight: 0,
        minlen: ts
      }));
      let hs = Is(ss, "_bt"),
        ps = Is(ss, "_bb"),
        xs = ss.node(Ps);
      ss.setParent(hs, Ps), xs.borderTop = hs, ss.setParent(ps, Ps), xs.borderBottom = ps, zs.forEach((Os => {
        var zs;
        iC(ss, Cs, ts, ks, os, Es, Os);
        let xs = ss.node(Os),
          Ds = xs.borderTop ? xs.borderTop : Os,
          qs = xs.borderBottom ? xs.borderBottom : Os,
          fs = xs.borderTop ? ks : 2 * ks,
          Hs = Ds !== qs ? 1 : os - (null != (zs = Es[Ps]) ? zs : 0) + 1;
        ss.setEdge(hs, Ds, {
          weight: fs,
          minlen: Hs,
          nestingEdge: !0
        }), ss.setEdge(qs, ps, {
          weight: fs,
          minlen: Hs,
          nestingEdge: !0
        })
      })), ss.parent(Ps) || ss.setEdge(Cs, hs, {
        weight: 0,
        minlen: os + (null != (Os = Es[Ps]) ? Os : 0)
      })
    }
    var rC = function(ss) {
      ss.children(EC).forEach((function Cs(ts) {
        let ks = ss.children(ts),
          os = ss.node(ts);
        if (ks.length && ks.forEach(Cs), os && Object.hasOwn(os, "minRank")) {
          os.borderLeft = [], os.borderRight = [];
          for (let Cs = os.minRank, ks = os.maxRank + 1; Cs < ks; ++Cs) ZC(ss, "borderLeft", "_bl", ts, os, Cs), ZC(ss, "borderRight", "_br", ts, os, Cs)
        }
      }))
    };

    function ZC(ss, Cs, ts, ks, os, Es) {
      let Ps = {
          width: 0,
          height: 0,
          rank: Es,
          borderType: Cs
        },
        Os = os[Cs][Es - 1],
        zs = is(ss, "border", Ps, ts);
      os[Cs][Es] = zs, ss.setParent(zs, ks), Os && ss.setEdge(Os, zs, {
        weight: 1
      })
    }

    function QC(ss) {
      var Cs;
      let ts = null == (Cs = ss.graph().rankdir) ? void 0 : Cs.toLowerCase();
      ("bt" === ts || "rl" === ts) && function(ss) {
        ss.nodes().forEach((Cs => YC(ss.node(Cs)))), ss.edges().forEach((Cs => {
          var ts;
          let ks = ss.edge(Cs);
          null == (ts = ks.points) || ts.forEach(YC), Object.hasOwn(ks, "y") && YC(ks)
        }))
      }(ss), ("lr" === ts || "rl" === ts) && (function(ss) {
        ss.nodes().forEach((Cs => dC(ss.node(Cs)))), ss.edges().forEach((Cs => {
          var ts;
          let ks = ss.edge(Cs);
          null == (ts = ks.points) || ts.forEach(dC), Object.hasOwn(ks, "x") && dC(ks)
        }))
      }(ss), JC(ss))
    }

    function JC(ss) {
      ss.nodes().forEach((Cs => IC(ss.node(Cs)))), ss.edges().forEach((Cs => IC(ss.edge(Cs))))
    }

    function IC(ss) {
      let Cs = ss.width;
      ss.width = ss.height, ss.height = Cs
    }

    function YC(ss) {
      ss.y = -ss.y
    }

    function dC(ss) {
      let Cs = ss.x;
      ss.x = ss.y, ss.y = Cs
    }

    function eC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        ts = {},
        ks = ss.nodes().filter((Cs => !ss.children(Cs).length)),
        os = ks.map((Cs => ss.node(Cs).rank)),
        Es = tC(ds(Math.max, os) + 1).map((() => []));
      return ks.sort(((Cs, ts) => ss.node(Cs).rank - ss.node(ts).rank)).forEach((function ks(os) {
        if (ts[os]) return;
        ts[os] = !0;
        let Ps = ss.node(os);
        Es[Ps.rank].push(os);
        let Os = ss.successors(os);
        Os && [...Os].sort(((ts, ks) => function(ts, ks) {
          let os = ss.node(ts),
            Es = ss.node(ks);
          return PC(Cs, os, Es)
        }(ts, ks))).forEach(ks)
      })), Es
    }

    function NC(ss, Cs) {
      let ts = 0;
      for (let ks = 1; ks < Cs.length; ++ks) ts += mC(ss, Cs[ks - 1], Cs[ks]);
      return ts
    }

    function mC(ss, Cs, ts) {
      let ks = function(ss, Cs) {
          return ss.reduce(((ss, ts, ks) => (ss[ts] = Cs[ks], ss)), {})
        }(ts, ts.map(((ss, Cs) => Cs))),
        os = Cs.flatMap((Cs => {
          let ts = ss.outEdges(Cs);
          return ts ? ts.map((Cs => ({
            pos: ks[Cs.w],
            weight: ss.edge(Cs).weight
          }))).sort(((ss, Cs) => ss.pos - Cs.pos)) : []
        })),
        Es = 1;
      for (; Es < ts.length;) Es <<= 1;
      let Ps = 2 * Es - 1;
      Es -= 1;
      let Os = new Array(Ps).fill(0),
        zs = 0;
      return os.forEach((ss => {
        let Cs = ss.pos + Es;
        Os[Cs] += ss.weight;
        let ts = 0;
        for (; Cs > 0;) Cs % 2 && (ts += Os[Cs + 1]), Cs = Cs - 1 >> 1, Os[Cs] += ss.weight;
        zs += ss.weight * ts
      })), zs
    }

    function jC(ss, Cs) {
      let ts = {};
      return ss.forEach(((ss, Cs) => {
          let ks = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ss.v],
            i: Cs
          };
          void 0 !== ss.barycenter && (ks.barycenter = ss.barycenter, ks.weight = ss.weight), ts[ss.v] = ks
        })), Cs.edges().forEach((ss => {
          let Cs = ts[ss.v],
            ks = ts[ss.w];
          void 0 !== Cs && void 0 !== ks && (ks.indegree++, Cs.out.push(ks))
        })),
        function(ss) {
          let Cs = [];

          function ts(ss) {
            return Cs => {
              Cs.merged || (void 0 === Cs.barycenter || void 0 === ss.barycenter || Cs.barycenter >= ss.barycenter) && function(ss, Cs) {
                let ts = 0,
                  ks = 0;
                ss.weight && (ts += ss.barycenter * ss.weight, ks += ss.weight), Cs.weight && (ts += Cs.barycenter * Cs.weight, ks += Cs.weight), ss.vs = Cs.vs.concat(ss.vs), ss.barycenter = ts / ks, ss.weight = ks, ss.i = Math.min(Cs.i, ss.i), Cs.merged = !0
              }(ss, Cs)
            }
          }

          function ks(Cs) {
            return ts => {
              ts.in.push(Cs), 0 === --ts.indegree && ss.push(ts)
            }
          }
          for (; ss.length;) {
            let os = ss.pop();
            Cs.push(os), os.in.reverse().forEach(ts(os)), os.out.forEach(ks(os))
          }
          return Cs.filter((ss => !ss.merged)).map((ss => kC(ss, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(ts).filter((ss => !ss.indegree)))
    }

    function st(ss, Cs, ts, ks, os) {
      let Es = {},
        Ps = null,
        Os = null,
        zs = os;
      "boolean" == typeof Cs ? (zs = Cs, Es = {}) : Cs && (Es = Cs, Ps = null != ts ? ts : null, Os = null != ks ? ks : null);
      let hs = function(ss, Cs) {
          let ts = {
            lhs: [],
            rhs: []
          };
          return ss.forEach((ss => {
            Cs(ss) ? ts.lhs.push(ss) : ts.rhs.push(ss)
          })), ts
        }(ss, (ss => Object.hasOwn(ss, "barycenter"))),
        ps = hs.lhs,
        xs = hs.rhs.sort(((ss, Cs) => Cs.i - ss.i)),
        Ds = [],
        qs = 0,
        fs = 0,
        Hs = 0;
      ps.sort(function(ss, Cs, ts) {
        return (ks, os) => {
          if (ks.barycenter < os.barycenter) return -1;
          if (ks.barycenter > os.barycenter) return 1;
          if (ss && ("string" == typeof ks.vs[0] || "string" == typeof os.vs[0])) {
            let ts = ss.node(ks.vs[0]),
              Es = ss.node(os.vs[0]),
              Ps = PC(Cs, ts, Es);
            if (0 !== Ps) return Ps
          }
          return ts ? os.i - ks.i : ks.i - os.i
        }
      }(Os, Ps, !!zs));
      for (let [Ms, ws] of Object.entries(Es)) {
        let ss = ps.findIndex((ss => ss.vs[0] === Ms));
        ps.splice(ss + 1, 0, ws)
      }
      Hs = Ct(Ds, xs, Hs), ps.forEach((ss => {
        Hs += ss.vs.length, Ds.push(ss.vs), qs += ss.barycenter * ss.weight, fs += ss.weight, Hs = Ct(Ds, xs, Hs)
      }));
      let Ts = {
        vs: Ds.flat(1)
      };
      return fs && (Ts.barycenter = qs / fs, Ts.weight = fs), Ts
    }

    function Ct(ss, Cs, ts) {
      let ks;
      for (; Cs.length && (ks = Cs[Cs.length - 1]).i <= ts;) Cs.pop(), ss.push(ks.vs), ts++;
      return ts
    }

    function tt(ss, Cs, ts, ks, os) {
      var Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs;
      let Ts = null,
        Ms = os;
      "boolean" == typeof ks ? (Ms = ks, Ts = null) : void 0 !== ks && (Ts = ks);
      let ws = ss.children(Cs),
        Xs = ss.node(Cs),
        As = Xs ? Xs.borderLeft : void 0,
        Ss = Xs ? Xs.borderRight : void 0,
        us = {};
      As && (ws = ws.filter((ss => ss !== As && ss !== Ss)));
      let ns = function(ss) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Cs => {
          let ts = ss.inEdges(Cs);
          if (!ts || !ts.length) return {
            v: Cs
          };
          {
            let ks = ts.reduce(((Cs, ts) => {
              let ks = ss.edge(ts),
                os = ss.node(ts.v);
              return {
                sum: Cs.sum + ks.weight * os.order,
                weight: Cs.weight + ks.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Cs,
              barycenter: ks.sum / ks.weight,
              weight: ks.weight
            }
          }
        }))
      }(ss, ws);
      ns.forEach((Cs => {
        if (ss.children(Cs.v).length) {
          let {
            result: ks
          } = tt(ss, Cs.v, ts, Ts, Ms);
          us[Cs.v] = ks, Object.hasOwn(ks, "barycenter") && function(ss, Cs) {
            void 0 !== ss.barycenter ? (ss.barycenter = (ss.barycenter * ss.weight + Cs.barycenter * Cs.weight) / (ss.weight + Cs.weight), ss.weight += Cs.weight) : (ss.barycenter = Cs.barycenter, ss.weight = Cs.weight)
          }(Cs, ks)
        }
      }));
      let vs = jC(ns, ts);
      ! function(ss, Cs) {
        ss.forEach((ss => {
          ss.vs = ss.vs.flatMap((ss => Cs[ss] ? Cs[ss].vs : ss))
        }))
      }(vs, us);
      let ls = {},
        Vs = !1;
      for (let as = 0; as < vs.length; as++)
        for (let Cs = as + 1; Cs < vs.length; Cs++)
          if (vs[as] && vs[Cs] && null != (Es = vs[as]) && Es.barycenter && null != (Ps = vs[Cs]) && Ps.barycenter && (null == (Os = vs[as]) ? void 0 : Os.barycenter) === vs[Cs].barycenter) {
            let ts = null != (hs = null == (zs = vs[as]) ? void 0 : zs.vs[0]) ? hs : "",
              ks = null != (xs = null == (ps = vs[Cs]) ? void 0 : ps.vs[0]) ? xs : "",
              os = ss.node(ts),
              Es = ss.node(ks);
            if ("edge" === os.dummy && "edge" === Es.dummy && (null == (Ds = os.edgeObj) ? void 0 : Ds.v) === (null == (qs = Es.edgeObj) ? void 0 : qs.v) && (null == (fs = os.edgeObj) ? void 0 : fs.w) === (null == (Hs = Es.edgeObj) ? void 0 : Hs.w)) {
              if (os.edgeLabel.reversed) {
                ls[ks] = vs[as], vs.splice(as, 1), as--;
                break
              }
              ls[ts] = vs[Cs], vs.splice(Cs, 1), Cs--
            } else Vs = !0
          } let Gs = st(vs, ls, Ts, ss, Ms);
      if (As && Ss) {
        Gs.vs = [As, Gs.vs, Ss].flat(1);
        let Cs = ss.predecessors(As);
        if (Cs && Cs.length) {
          let ts = ss.node(Cs[0]),
            ks = ss.predecessors(Ss),
            os = ss.node(ks[0]);
          Object.hasOwn(Gs, "barycenter") || (Gs.barycenter = 0, Gs.weight = 0), Gs.barycenter = (Gs.barycenter * Gs.weight + ts.order + os.order) / (Gs.weight + 2), Gs.weight += 2
        }
      }
      return Object.defineProperty(Gs, "result", {
        value: Gs,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Gs, "usedBias", {
        value: Vs,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Gs
    }

    function kt(ss, Cs, ts, ks) {
      ks || (ks = ss.nodes());
      let os = function(ss) {
          let Cs;
          for (; ss.hasNode(Cs = CC("_root")););
          return Cs
        }(ss),
        Es = new Ws({
          compound: !0
        }).setGraph({
          root: os
        }).setDefaultNodeLabel((Cs => ss.node(Cs)));
      return ks.forEach((ks => {
        let Ps = ss.node(ks),
          Os = ss.parent(ks);
        if (Ps.rank === Cs || Ps.minRank <= Cs && Cs <= Ps.maxRank) {
          Es.setNode(ks), Es.setParent(ks, Os || os);
          let zs = ss[ts](ks);
          zs && zs.forEach((Cs => {
            let ts = Cs.v === ks ? Cs.w : Cs.v,
              os = Es.edge(ts, ks),
              Ps = void 0 !== os ? os.weight : 0;
            Es.setEdge(ts, ks, {
              weight: ss.edge(Cs).weight + Ps
            })
          })), Object.hasOwn(Ps, "minRank") && Es.setNode(ks, {
            borderLeft: Ps.borderLeft[Cs],
            borderRight: Ps.borderRight[Cs]
          })
        }
      })), Es
    }

    function ot(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Cs.customOrder) return void Cs.customOrder(ss, ot);
      let ks = es(ss),
        os = Et(ss, tC(1, ks + 1), "inEdges"),
        Es = Et(ss, tC(ks - 1, -1, -1), "outEdges"),
        Ps = eC(ss, ts);
      if (Ot(ss, Ps), Cs.disableOptimalOrderHeuristic) return;
      let Os, zs = Number.POSITIVE_INFINITY,
        hs = Cs.constraints || [];
      for (let ps = 0, xs = 0; xs < 4; ++ps, ++xs) {
        Pt(ps % 2 ? os : Es, ps % 4 >= 2, hs, ts), Ps = Qs(ss);
        let Cs = NC(ss, Ps);
        Cs < zs ? (xs = 0, Os = Object.assign({}, Ps), zs = Cs) : Cs === zs && (Os = structuredClone(Ps))
      }
      Ot(ss, Os)
    }

    function Et(ss, Cs, ts) {
      let ks = new Map,
        os = (ss, Cs) => {
          ks.has(ss) || ks.set(ss, []), ks.get(ss).push(Cs)
        };
      for (let Es of ss.nodes()) {
        let Cs = ss.node(Es);
        if ("number" == typeof Cs.rank && os(Cs.rank, Es), "number" == typeof Cs.minRank && "number" == typeof Cs.maxRank)
          for (let ss = Cs.minRank; ss <= Cs.maxRank; ss++) ss !== Cs.rank && os(ss, Es)
      }
      return Cs.map((function(Cs) {
        return kt(ss, Cs, ts, ks.get(Cs) || [])
      }))
    }

    function Pt(ss, Cs, ts, ks) {
      let os = !0,
        Es = new Ws;
      ss.forEach((function(ss) {
        ts.forEach((ss => Es.setEdge(ss.left, ss.right)));
        let Ps = ss.graph().root,
          {
            result: Os,
            usedBias: zs
          } = tt(ss, Ps, Es, ks, os);
        Cs && zs && (os = !os), Os.vs.forEach(((Cs, ts) => ss.node(Cs).order = ts)),
          function(ss, Cs, ts) {
            let ks, os = {};
            ts.forEach((ts => {
              let Es, Ps, Os = ss.parent(ts);
              for (; Os;) {
                if (Es = ss.parent(Os), Es ? (Ps = os[Es], os[Es] = Os) : (Ps = ks, ks = Os), Ps && Ps !== Os) return void Cs.setEdge(Ps, Os);
                Os = Es
              }
            }))
          }(ss, Es, Os.vs)
      }))
    }

    function Ot(ss, Cs) {
      Object.values(Cs).forEach((Cs => Cs.forEach(((Cs, ts) => ss.node(Cs).order = ts))))
    }

    function zt(ss, Cs, ts) {
      if (Cs > ts) {
        let ss = Cs;
        Cs = ts, ts = ss
      }
      let ks = ss[Cs];
      ks || (ss[Cs] = ks = {}), ks[ts] = !0
    }

    function ht(ss, Cs, ts) {
      if (Cs > ts) {
        let ss = Cs;
        Cs = ts, ts = ss
      }
      let ks = ss[Cs];
      return void 0 !== ks && Object.hasOwn(ks, ts)
    }

    function pt(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Es = {},
        Ps = function(ss, Cs, ts, ks) {
          let os = new Ws,
            Es = ss.graph(),
            Ps = function(ss, Cs, ts) {
              return (ks, os, Es) => {
                let Ps, Os = ks.node(os),
                  zs = ks.node(Es),
                  hs = 0;
                if (hs += Os.width / 2, Object.hasOwn(Os, "labelpos")) switch (Os.labelpos.toLowerCase()) {
                  case "l":
                    Ps = -Os.width / 2;
                    break;
                  case "r":
                    Ps = Os.width / 2
                }
                if (Ps && (hs += ts ? Ps : -Ps), Ps = void 0, hs += (Os.dummy ? Cs : ss) / 2, hs += (zs.dummy ? Cs : ss) / 2, hs += zs.width / 2, Object.hasOwn(zs, "labelpos")) switch (zs.labelpos.toLowerCase()) {
                  case "l":
                    Ps = zs.width / 2;
                    break;
                  case "r":
                    Ps = -zs.width / 2
                }
                return Ps && (hs += ts ? Ps : -Ps), hs
              }
            }(Es.nodesep, Es.edgesep, ks);
          return Cs.forEach((Cs => {
            let ks;
            Cs.forEach((Cs => {
              let Es = ts[Cs];
              if (void 0 !== Es) {
                if (os.setNode(Es), void 0 !== ks) {
                  let Os = ts[ks];
                  if (void 0 !== Os) {
                    let ts = os.edge(Os, Es);
                    os.setEdge(Os, Es, Math.max(Ps(ss, Cs, ks), ts || 0))
                  }
                }
                ks = Cs
              }
            }))
          })), os
        }(ss, Cs, ts, os),
        Os = os ? "borderLeft" : "borderRight";

      function zs(ss, Cs) {
        let ts = Ps.nodes().slice(),
          ks = {},
          os = ts.pop();
        for (; os;) {
          if (ks[os]) ss(os);
          else {
            ks[os] = !0, ts.push(os);
            for (let ss of Cs(os)) ts.push(ss)
          }
          os = ts.pop()
        }
      }
      return zs((function(ss) {
        let Cs = Ps.inEdges(ss);
        Es[ss] = Cs ? Cs.reduce(((ss, Cs) => {
          var ts;
          let ks = null != (ts = Es[Cs.v]) ? ts : 0,
            os = Ps.edge(Cs);
          return Math.max(ss, ks + (void 0 !== os ? os : 0))
        }), 0) : 0
      }), (function(ss) {
        return Ps.predecessors(ss) || []
      })), zs((function(Cs) {
        let ts = Ps.outEdges(Cs),
          ks = Number.POSITIVE_INFINITY;
        ts && (ks = ts.reduce(((ss, Cs) => {
          let ts = Es[Cs.w],
            ks = Ps.edge(Cs);
          return Math.min(ss, (void 0 !== ts ? ts : 0) - (void 0 !== ks ? ks : 0))
        }), Number.POSITIVE_INFINITY));
        let os = ss.node(Cs);
        ks !== Number.POSITIVE_INFINITY && os.borderType !== Os && (Es[Cs] = Math.max(void 0 !== Es[Cs] ? Es[Cs] : 0, ks))
      }), (function(ss) {
        return Ps.successors(ss) || []
      })), Object.keys(ks).forEach((ss => {
        var Cs;
        let ks = ts[ss];
        void 0 !== ks && (Es[ss] = null != (Cs = Es[ks]) ? Cs : 0)
      })), Es
    }

    function xt(ss, Cs) {
      let ts, ks = Qs(ss),
        os = Object.assign(function(ss, Cs) {
          let ts = {};
          return Cs.length && Cs.reduce((function(Cs, ks) {
            let os = 0,
              Es = 0,
              Ps = Cs.length,
              Os = ks[ks.length - 1];
            return ks.forEach(((Cs, zs) => {
              let hs = function(ss, Cs) {
                  if (ss.node(Cs).dummy) {
                    let ts = ss.predecessors(Cs);
                    if (ts) return ts.find((Cs => ss.node(Cs).dummy))
                  }
                }(ss, Cs),
                ps = hs ? ss.node(hs).order : Ps;
              (hs || Cs === Os) && (ks.slice(Es, zs + 1).forEach((Cs => {
                let ks = ss.predecessors(Cs);
                ks && ks.forEach((ks => {
                  let Es = ss.node(ks),
                    Ps = Es.order;
                  (Ps < os || ps < Ps) && (!Es.dummy || !ss.node(Cs).dummy) && zt(ts, ks, Cs)
                }))
              })), Es = zs + 1, os = ps)
            })), ks
          })), ts
        }(ss, ks), function(ss, Cs) {
          let ts = {};

          function ks(Cs, ks, os, Es, Ps) {
            tC(ks, os).forEach((ks => {
              let os = Cs[ks];
              if (void 0 !== os && ss.node(os).dummy) {
                let Cs = ss.predecessors(os);
                Cs && Cs.forEach((Cs => {
                  if (void 0 === Cs) return;
                  let ks = ss.node(Cs);
                  ks.dummy && (ks.order < Es || ks.order > Ps) && zt(ts, Cs, os)
                }))
              }
            }))
          }
          return Cs.length && Cs.reduce((function(Cs, ts) {
            let os = -1,
              Es = -1,
              Ps = 0;
            return ts.forEach(((Os, zs) => {
              if ("border" === ss.node(Os).dummy) {
                let Cs = ss.predecessors(Os);
                if (Cs && Cs.length) {
                  let Os = Cs[0];
                  if (void 0 === Os) return;
                  Es = ss.node(Os).order, ks(ts, Ps, zs, os, Es), Ps = zs, os = Es
                }
              }
              ks(ts, Ps, ts.length, Es, Cs.length)
            })), ts
          })), ts
        }(ss, ks)),
        Es = {};
      ["u", "d"].forEach((Ps => {
        ts = "u" === Ps ? ks : Object.values(ks).reverse(), ["l", "r"].forEach((ks => {
          "r" === ks && (ts = ts.map((ss => Object.values(ss).reverse())));
          let Os = function(ss, Cs, ts, ks, os) {
              let Es = {},
                Ps = {},
                Os = {};
              return Cs.forEach((ss => {
                ss.forEach(((ss, Cs) => {
                  Es[ss] = ss, Ps[ss] = ss, Os[ss] = Cs
                }))
              })), Cs.forEach((Cs => {
                let zs = -1,
                  hs = -1,
                  ps = !1,
                  xs = Cs,
                  Ds = Cs.findIndex((Cs => (null == os ? void 0 : os.includes(Cs)) || Dt(Cs, ss, os)));
                Ds > 0 && (xs = [Cs[Ds], ...Cs.slice(0, Ds), ...Cs.slice(Ds + 1)], ps = !0), xs.forEach((Cs => {
                  var xs;
                  let Ds = ks(Cs);
                  if (Ds && Ds.length) {
                    null != os && os.includes(Cs) && (Ds = Ds.filter((Cs => Dt(Cs, ss, os))));
                    let ks = Ds.sort(((ss, Cs) => {
                        let ts = Os[ss],
                          ks = Os[Cs];
                        return (void 0 !== ts ? ts : 0) - (void 0 !== ks ? ks : 0)
                      })),
                      qs = (ks.length - 1) / 2;
                    for (let ss = Math.floor(qs), os = Math.ceil(qs); ss <= os; ++ss) {
                      let os = ks[ss];
                      if (void 0 === os) continue;
                      let Ds = Os[os];
                      if (void 0 !== Ds && Ps[Cs] === Cs && zs < Ds && Os[os] !== hs && !ht(ts, Cs, os)) {
                        let ss = Es[os];
                        void 0 !== ss && (Ps[os] = Cs, Ps[Cs] = Es[Cs] = ss, zs = Ds, ps && (zs = -1, hs = null != (xs = Os[os]) ? xs : -1, ps = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Es,
                align: Ps
              }
            }(ss, ts, os, (Cs => ("u" === Ps ? ss.predecessors(Cs) : ss.successors(Cs)) || []), Cs),
            zs = pt(ss, ts, Os.root, Os.align, "r" === ks);
          "r" === ks && (zs = oC(zs, (ss => -ss))), Es[Ps + ks] = zs
        }))
      }));
      let Ps = function(ss, Cs) {
        return Object.values(Cs).reduce(((Cs, ts) => {
          let ks = Number.NEGATIVE_INFINITY,
            os = Number.POSITIVE_INFINITY;
          Object.entries(ts).forEach((Cs => {
            let [ts, Es] = Cs, Ps = function(ss, Cs) {
              return ss.node(Cs).width
            }(ss, ts) / 2;
            ks = Math.max(Es + Ps, ks), os = Math.min(Es - Ps, os)
          }));
          let Es = ks - os;
          return Es < Cs[0] && (Cs = [Es, ts]), Cs
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ss, Es);
      return function(ss, Cs) {
          let ts = Object.values(Cs),
            ks = ds(Math.min, ts),
            os = ds(Math.max, ts);
          ["u", "d"].forEach((ts => {
            ["l", "r"].forEach((Es => {
              let Ps = ts + Es,
                Os = ss[Ps];
              if (!Os || Os === Cs) return;
              let zs = Object.values(Os),
                hs = ks - ds(Math.min, zs);
              "l" !== Es && (hs = os - ds(Math.max, zs)), hs && (ss[Ps] = oC(Os, (ss => ss + hs)))
            }))
          }))
        }(Es, Ps),
        function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            ts = ss.ul;
          return ts ? oC(ts, ((ts, ks) => {
            var os, Es;
            if (Cs) {
              let ts = Cs.toLowerCase(),
                os = ss[ts];
              if (os && void 0 !== os[ks]) return os[ks]
            }
            let Ps = Object.values(ss).map((ss => {
              let Cs = ss[ks];
              return void 0 !== Cs ? Cs : 0
            })).sort(((ss, Cs) => ss - Cs));
            return ((null != (os = Ps[1]) ? os : 0) + (null != (Es = Ps[2]) ? Es : 0)) / 2
          })) : {}
        }(Es, ss.graph().align)
    }

    function Dt(ss, Cs, ts) {
      var ks;
      if (!ts) return !1;
      let os = null == (ks = Cs.node(ss)) ? void 0 : ks.edgeObj;
      if (!os || Cs.node(ss).edgeLabel.reversed) return !1;
      let Es = ts.indexOf(null == os ? void 0 : os.v),
        Ps = ts.indexOf(null == os ? void 0 : os.w);
      return -1 !== Es && -1 !== Ps && Es === (Ps + 1) % ts.length || Es === (Ps - 1) % ts.length
    }

    function qt(ss, Cs) {
      (function(ss) {
        let Cs = Qs(ss),
          ts = ss.graph(),
          ks = ts.ranksep,
          os = ts.rankalign,
          Es = 0;
        Cs.forEach((Cs => {
          let ts = Cs.reduce(((Cs, ts) => {
            var ks;
            let os = null != (ks = ss.node(ts).height) ? ks : 0;
            return Cs > os ? Cs : os
          }), 0);
          Cs.forEach((Cs => {
            let ks = ss.node(Cs);
            ks.y = "top" === os ? Es + ks.height / 2 : "bottom" === os ? Es + ts - ks.height / 2 : Es + ts / 2
          })), Es += ts + ks
        }))
      })(ss = rs(ss)), Object.entries(xt(ss, Cs)).forEach((Cs => {
        let [ts, ks] = Cs;
        return ss.node(ts).x = ks
      }))
    }
    var ft = new WeakMap;

    function Ht(ss) {
      return Mt(ss, ms, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ss
    }

    function Tt(ss, Cs, ts) {
      let ks = Cs;
      for (; void 0 !== ks;) {
        let Cs = ss.parent(ks);
        if (Cs === ts) return ks;
        ks = Cs
      }
    }

    function Mt(ss, Cs, ts) {
      var ks;
      let os = ss.nodes().filter((Cs => ss.children(Cs).length)),
        Es = {};
      os.forEach((ks => {
        let os = ss.node(ks);
        if (os && os.rankdir) {
          let Ps = new Ws({
            multigraph: !0,
            compound: !0
          });
          Ps.setGraph({
            rankdir: os.rankdir
          });
          let Os = ss.children(ks);
          Os.forEach((Cs => {
            let ts = {
              ...ss.node(Cs)
            };
            Ps.setNode(Cs, ts);
            let os = ss.parent(Cs);
            os && os !== ks && Os.includes(os) && Ps.setParent(Cs, os)
          }));
          let zs = new Set;
          ss.edges().forEach((Cs => {
            let ts = Tt(ss, Cs.v, ks),
              os = Tt(ss, Cs.w, ks);
            if (ts && os && ts !== os) {
              let ks = `${ts}\0${os}`;
              zs.has(ks) || (zs.add(ks), Ps.setEdge(ts, os, {
                ...ss.edge(Cs)
              }))
            }
          })), Mt(Ps, Cs, ts);
          let hs = Ft(Ps);
          wt(hs, Cs, ts, null), Xt(Ps, hs);
          let ps = 1 / 0,
            xs = 1 / 0,
            Ds = -1 / 0,
            qs = -1 / 0;
          Ps.nodes().forEach((ss => {
            if (ss === ks) return;
            let Cs = Ps.node(ss);
            Cs && "number" == typeof Cs.x && "number" == typeof Cs.y && "number" == typeof Cs.width && "number" == typeof Cs.height && (ps = Math.min(ps, Cs.x - Cs.width / 2), Ds = Math.max(Ds, Cs.x + Cs.width / 2), xs = Math.min(xs, Cs.y - Cs.height / 2), qs = Math.max(qs, Cs.y + Cs.height / 2))
          })), (!isFinite(ps) || !isFinite(xs) || !isFinite(Ds) || !isFinite(qs)) && (ps = xs = 0, Ds = qs = 0);
          let fs = Ds - ps,
            Hs = qs - xs;
          Es[ks] = {
            minX: ps,
            Zk: xs,
            maxX: Ds,
            Qk: qs,
            width: fs,
            height: Hs,
            offsetX: ps,
            offsetY: xs
          }, os._dagreClusterSubgraph = Ps
        }
      }));
      let Ps = [],
        Os = new Map;
      os.forEach((Cs => {
        let ts = ss.node(Cs);
        ts && ts.rankdir && Es[Cs] && Os.set(Cs, (ss.children(Cs) || []).filter((ss => ss !== Cs)))
      }));
      let zs = new Set([...Os.values()].flat()),
        hs = new Map;
      Os.forEach(((Cs, ts) => {
        zs.has(ts) || hs.set(ts, (Cs => {
          let ts = [],
            ks = (ss.children(Cs) || []).filter((ss => ss !== Cs));
          for (; ks.length > 0;) {
            let Cs = ks.shift();
            ts.push(Cs), (ss.children(Cs) || []).filter((ss => ss !== Cs)).forEach((ss => ks.push(ss)))
          }
          return ts
        })(ts))
      }));
      let ps = new Set([...hs.values()].flat()),
        xs = ss => {
          for (let [Cs, ts] of hs)
            if (ts.includes(ss)) return Cs;
          return ss
        },
        Ds = [];
      ss.edges().forEach((Cs => {
        (ps.has(Cs.v) || ps.has(Cs.w)) && Ds.push({
          edge: Cs,
          label: ss.edge(Cs)
        })
      }));
      let qs = new Map;
      ps.forEach((Cs => {
        let ts = ss.parent(Cs);
        qs.set(Cs, "string" == typeof ts ? ts : void 0)
      })), hs.forEach(((Cs, ts) => {
        let ks = ss.node(ts),
          os = [];
        Cs.forEach((Cs => {
          let ts = ss.node(Cs);
          ts && (os.push({
            id: Cs,
            node: ts,
            parent: qs.get(Cs)
          }), ss.removeNode(Cs))
        }));
        let Os = Ds.filter((ss => {
            let {
              edge: ts
            } = ss;
            return Cs.includes(ts.v) || Cs.includes(ts.w)
          })),
          zs = Es[ts];
        ks && (Ps.push({
          clusterId: ts,
          subgraph: ks._dagreClusterSubgraph,
          bounds: zs,
          children: Cs,
          removedNodes: os,
          removedEdges: Os
        }), ks.width = zs.width, ks.height = zs.height)
      }));
      let fs = new Set;
      Ds.forEach((Cs => {
        let {
          edge: ts,
          label: ks
        } = Cs, os = xs(ts.v), Es = xs(ts.w);
        if (os !== Es && ss.hasNode(os) && ss.hasNode(Es)) {
          let Cs = `${os}\0${Es}`;
          fs.has(Cs) || (fs.add(Cs), ss.setEdge(os, Es, {
            ...ks,
            width: 0,
            height: 0
          }))
        }
      }));
      let Hs = Ft(ss),
        Ts = wt(Hs, Cs, ts, null != (ks = ft.get(ss)) ? ks : null);
      ft.set(ss, Ts), Xt(ss, Hs), fs.forEach((Cs => {
        let ts = Cs.indexOf("\0"),
          ks = Cs.slice(0, ts),
          os = Cs.slice(ts + 1);
        ss.hasEdge(ks, os) && ss.removeEdge(ks, os)
      })), Ps.forEach((Cs => {
        let {
          clusterId: ts,
          subgraph: ks,
          bounds: os,
          removedNodes: Es,
          removedEdges: Ps
        } = Cs;
        var Os, zs;
        let hs = ss.node(ts),
          ps = null != (Os = null == hs ? void 0 : hs.x) ? Os : 0,
          xs = null != (zs = null == hs ? void 0 : hs.y) ? zs : 0,
          Ds = (os.minX + os.maxX) / 2,
          qs = (os.Zk + os.Qk) / 2;
        Es.forEach((Cs => {
          let {
            id: ts,
            node: ks,
            parent: os
          } = Cs;
          ss.setNode(ts, ks), void 0 !== os && ss.setParent(ts, os)
        })), Ps.forEach((Cs => {
          let {
            edge: ts,
            label: ks
          } = Cs;
          ss.setEdge(ts, ks)
        })), ks.nodes().forEach((Cs => {
          if (Cs === ts) return;
          let os = ks.node(Cs),
            Es = ss.node(Cs);
          Es && os && "number" == typeof os.x && "number" == typeof os.y && (Es.x = ps + (os.x - Ds), Es.y = xs + (os.y - qs))
        })), delete hs._dagreClusterSubgraph
      })), os.forEach((Cs => {
        var ts, ks;
        let os = ss.node(Cs),
          Ps = Es[Cs];
        if (os && os.rankdir && os._dagreClusterSubgraph && Ps) {
          let Es = os._dagreClusterSubgraph,
            Os = null != (ts = os.x) ? ts : 0,
            zs = null != (ks = os.y) ? ks : 0,
            hs = (Ps.minX + Ps.maxX) / 2,
            ps = (Ps.Zk + Ps.Qk) / 2;
          Es.nodes().forEach((ts => {
            if (ts === Cs) return;
            let ks = Es.node(ts),
              os = ss.node(ts);
            if (os && ks && "number" == typeof ks.x && "number" == typeof ks.y) {
              let ss = ks.x - hs,
                Cs = ks.y - ps;
              os.x = Os + ss, os.y = zs + Cs
            }
          })), delete os._dagreClusterSubgraph
        }
      }))
    }

    function wt(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var os, Es;
      let Ps = !1 !== (null == ts ? void 0 : ts.useDynamic),
        Os = Ps && null != (os = null == ks ? void 0 : ks.graph) ? os : null,
        zs = Ps && null != (Es = null == ks ? void 0 : ks.rawNodes) ? Es : null;
      Cs("    makeSpaceForEdgeLabels", (() => function(ss) {
        let Cs = ss.graph();
        Cs.ranksep /= 2, ss.edges().forEach((ts => {
          var ks;
          let os = ss.edge(ts);
          os.minlen *= 2, "c" !== (null != (ks = os.labelpos) ? ks : "r").toLowerCase() && ("TB" === Cs.rankdir || "BT" === Cs.rankdir ? os.width += os.labeloffset : os.height += os.labeloffset)
        }))
      }(ss))), Cs("    removeSelfEdges", (() => function(ss) {
        ss.edges().forEach((Cs => {
          if (Cs.v === Cs.w) {
            let ts = ss.node(Cs.v);
            ts.selfEdges || (ts.selfEdges = []), ts.selfEdges.push({
              e: Cs,
              label: ss.edge(Cs)
            }), ss.removeEdge(Cs)
          }
        }))
      }(ss))), Cs("    acyclic", (() => HC(ss, Os))), Cs("    nestingGraph.run", (() => WC(ss))), Cs("    rank", (() => LC(rs(ss)))), Cs("    injectEdgeLabelProxies", (() => function(ss) {
        ss.edges().forEach((Cs => {
          let ts = ss.edge(Cs);
          if (ts.width && ts.height) {
            let ts = ss.node(Cs.v),
              ks = {
                rank: (ss.node(Cs.w).rank - ts.rank) / 2 + ts.rank,
                e: Cs
              };
            is(ss, "edge-proxy", ks, "_ep")
          }
        }))
      }(ss))), Cs("    removeEmptyRanks", (() => function(ss) {
        let Cs = ss.nodes().map((Cs => ss.node(Cs).rank)).filter((ss => void 0 !== ss)),
          ts = ds(Math.min, Cs),
          ks = [];
        ss.nodes().forEach((Cs => {
          let os = ss.node(Cs).rank - ts;
          ks[os] || (ks[os] = []), ks[os].push(Cs)
        }));
        let os = 0,
          Es = ss.graph().nodeRankFactor;
        Array.from(ks).forEach(((Cs, ts) => {
          void 0 === Cs && ts % Es !== 0 ? --os : void 0 !== Cs && os && Cs.forEach((Cs => ss.node(Cs).rank += os))
        }))
      }(ss))), Cs("    nestingGraph.cleanup", (() => function(ss) {
        let Cs = ss.graph();
        ss.removeNode(Cs.nestingRoot), delete Cs.nestingRoot, ss.edges().forEach((Cs => {
          ss.edge(Cs).nestingEdge && ss.removeEdge(Cs)
        }))
      }(ss))), Cs("    normalizeRanks", (() => function(ss) {
        let Cs = ss.nodes().map((Cs => {
            let ts = ss.node(Cs).rank;
            return void 0 === ts ? Number.MAX_VALUE : ts
          })),
          ts = ds(Math.min, Cs);
        ss.nodes().forEach((Cs => {
          let ks = ss.node(Cs);
          Object.hasOwn(ks, "rank") && (ks.rank -= ts)
        }))
      }(ss))), Cs("    assignRankMinMax", (() => function(ss) {
        let Cs = 0;
        ss.nodes().forEach((ts => {
          let ks = ss.node(ts);
          ks.borderTop && (ks.minRank = ss.node(ks.borderTop).rank, ks.maxRank = ss.node(ks.borderBottom).rank, Cs = Math.max(Cs, ks.maxRank))
        })), ss.graph().maxRank = Cs
      }(ss))), Cs("    removeEdgeLabelProxies", (() => function(ss) {
        ss.nodes().forEach((Cs => {
          let ts = ss.node(Cs);
          if ("edge-proxy" === ts.dummy) {
            let ks = ts;
            ss.edge(ks.e).labelRank = ts.rank, ss.removeNode(Cs)
          }
        }))
      }(ss))), Cs("    normalize.run", (() => TC(ss))), Cs("    parentDummyChains", (() => yC(ss))), Cs("    addBorderSegments", (() => rC(ss))), Cs("    order", (() => ot(ss, ts, zs))), Cs("    insertSelfEdges", (() => function(ss) {
        Qs(ss).forEach((Cs => {
          let ts = 0;
          Cs.forEach(((Cs, ks) => {
            let os = ss.node(Cs);
            "number" != typeof os.rank && (os.rank = 0), os.order = ks + ts, (os.selfEdges || []).forEach((Cs => {
              is(ss, "selfedge", {
                width: Cs.label.width,
                height: Cs.label.height,
                rank: os.rank,
                order: ks + ++ts,
                e: Cs.e,
                edgeLabel: Cs.label
              }, "_se"), (!Array.isArray(Cs.label.points) || 7 !== Cs.label.points.length) && (Cs.label.points = [{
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
            })), delete os.selfEdges
          }))
        }))
      }(ss))), Cs("    adjustCoordinateSystem", (() => function(ss) {
        var Cs;
        let ts = null == (Cs = ss.graph().rankdir) ? void 0 : Cs.toLowerCase();
        ("lr" === ts || "rl" === ts) && JC(ss)
      }(ss))), Cs("    position", (() => qt(ss, ts.corePath))), Cs("    positionSelfEdges", (() => function(ss) {
        ss.nodes().forEach((Cs => {
          let ts = ss.node(Cs),
            ks = ss => "number" == typeof ss && isFinite(ss);
          if ("selfedge" === ts.dummy) {
            let os = ts,
              Es = ss.node(os.e.v),
              Ps = ks(null == Es ? void 0 : Es.x) ? Es.x : 0,
              Os = ks(null == Es ? void 0 : Es.y) ? Es.y : 0,
              zs = ks(null == Es ? void 0 : Es.width) ? Es.width : 0,
              hs = ks(null == Es ? void 0 : Es.height) ? Es.height : 0,
              ps = ks(ts.x) ? ts.x : Ps,
              xs = ks(ts.y) ? ts.y : Os,
              Ds = zs / 2,
              qs = hs / 2;
            os.edgeLabel.points = [{
              x: ps + Ds,
              y: xs - qs
            }, {
              x: ps + Ds,
              y: xs - qs
            }, {
              x: ps,
              y: xs
            }, {
              x: ps - Ds,
              y: xs + qs
            }, {
              x: ps - Ds,
              y: xs + qs
            }, {
              x: ps,
              y: xs
            }, {
              x: ps,
              y: xs
            }], os.edgeLabel.x = ps, os.edgeLabel.y = xs, ss.setEdge(os.e, os.edgeLabel), ss.removeNode(Cs)
          } else ts && Array.isArray(ts.selfEdges) && ts.selfEdges.forEach((ss => {
            if (!Array.isArray(ss.label.points) || 7 !== ss.label.points.length) {
              let Cs = ks(ts.x) ? ts.x : 0,
                os = ks(ts.y) ? ts.y : 0,
                Es = (ks(ts.width) ? ts.width : 0) / 2,
                Ps = (ks(ts.height) ? ts.height : 0) / 2;
              ss.label.points = [{
                x: Cs + Es,
                y: os - Ps
              }, {
                x: Cs + Es,
                y: os - Ps
              }, {
                x: Cs,
                y: os
              }, {
                x: Cs - Es,
                y: os + Ps
              }, {
                x: Cs - Es,
                y: os + Ps
              }, {
                x: Cs,
                y: os
              }, {
                x: Cs,
                y: os
              }]
            }
          }))
        }))
      }(ss)));
      let hs = JSON.parse(JSON.stringify(ss._nodes));
      return Cs("    removeBorderNodes", (() => function(ss) {
        ss.nodes().forEach((Cs => {
          if (ss.children(Cs).length) {
            let ts = ss.node(Cs),
              ks = ss.node(ts.borderTop),
              os = ss.node(ts.borderBottom),
              Es = ss.node(ts.borderLeft[ts.borderLeft.length - 1]),
              Ps = ss.node(ts.borderRight[ts.borderRight.length - 1]);
            ts.width = Math.abs(Ps.x - Es.x), ts.height = Math.abs(os.y - ks.y), ts.x = Es.x + ts.width / 2, ts.y = ks.y + ts.height / 2
          }
        })), ss.nodes().forEach((Cs => {
          "border" === ss.node(Cs).dummy && ss.removeNode(Cs)
        }))
      }(ss))), Cs("    normalize.undo", (() => function(ss) {
        ss.graph().dummyChains.forEach((Cs => {
          let ts, ks = ss.node(Cs),
            os = ks.edgeLabel;
          for (ss.setEdge(ks.edgeObj, os); ks.dummy;) ts = ss.successors(Cs)[0], ss.removeNode(Cs), os.points.push({
            x: ks.x,
            y: ks.y
          }), "edge-label" === ks.dummy && (os.x = ks.x, os.y = ks.y, os.width = ks.width, os.height = ks.height), Cs = ts, ks = ss.node(Cs)
        }))
      }(ss))), Cs("    fixupEdgeLabelCoords", (() => function(ss) {
        ss.edges().forEach((Cs => {
          let ts = ss.edge(Cs);
          if (Object.hasOwn(ts, "x")) switch (("l" === ts.labelpos || "r" === ts.labelpos) && (ts.width -= ts.labeloffset), ts.labelpos) {
            case "l":
              ts.x -= ts.width / 2 + ts.labeloffset;
              break;
            case "r":
              ts.x += ts.width / 2 + ts.labeloffset
          }
        }))
      }(ss))), Cs("    undoCoordinateSystem", (() => QC(ss))), Cs("    translateGraph", (() => function(ss) {
        let Cs = Number.POSITIVE_INFINITY,
          ts = 0,
          ks = Number.POSITIVE_INFINITY,
          os = 0,
          Es = ss.graph(),
          Ps = Es.marginx || 0,
          Os = Es.marginy || 0;

        function zs(ss) {
          let Es = ss.x,
            Ps = ss.y,
            Os = ss.width,
            zs = ss.height;
          Cs = Math.min(Cs, Es - Os / 2), ts = Math.max(ts, Es + Os / 2), ks = Math.min(ks, Ps - zs / 2), os = Math.max(os, Ps + zs / 2)
        }
        ss.nodes().forEach((Cs => zs(ss.node(Cs)))), ss.edges().forEach((Cs => {
          let ts = ss.edge(Cs);
          Object.hasOwn(ts, "x") && zs(ts)
        })), Cs -= Ps, ks -= Os, ss.nodes().forEach((ts => {
          let os = ss.node(ts);
          os.x -= Cs, os.y -= ks
        })), ss.edges().forEach((ts => {
          let os = ss.edge(ts);
          os.points.forEach((ss => {
            ss.x -= Cs, ss.y -= ks
          })), Object.hasOwn(os, "x") && (os.x -= Cs), Object.hasOwn(os, "y") && (os.y -= ks)
        })), Es.width = ts - Cs + Ps, Es.height = os - ks + Os
      }(ss))), Cs("    assignNodeIntersects", (() => function(ss) {
        ss.edges().forEach((Cs => {
          if (Cs.v === Cs.w) return;
          let ts, ks, os = ss.edge(Cs),
            Es = ss.node(Cs.v),
            Ps = ss.node(Cs.w);
          os.points ? (ts = os.points[0], ks = os.points[os.points.length - 1]) : (os.points = [], ts = Ps, ks = Es), os.points.unshift(Zs(Es, ts)), os.points.push(Zs(Ps, ks))
        }))
      }(ss))), Cs("    reversePoints", (() => function(ss) {
        ss.edges().forEach((Cs => {
          let ts = ss.edge(Cs);
          ts.reversed && ts.points.reverse()
        }))
      }(ss))), Cs("    acyclic.undo", (() => function(ss) {
        ss.edges().forEach((Cs => {
          let ts = ss.edge(Cs);
          if (ts.reversed) {
            ss.removeEdge(Cs);
            let ks = ts.forwardName;
            delete ts.reversed, delete ts.forwardName, ss.setEdge(Cs.w, Cs.v, ts, ks)
          }
        }))
      }(ss))), {
        graph: ss,
        rawNodes: hs
      }
    }

    function Xt(ss, Cs) {
      ss.nodes().forEach((ts => {
        let ks = ss.node(ts),
          os = Cs.node(ts);
        ks && (ks.x = os.x, ks.y = os.y, ks.order = os.order, ks.rank = os.rank, Cs.children(ts).length && (ks.width = os.width, ks.height = os.height))
      })), ss.edges().forEach((ts => {
        let ks = ss.edge(ts),
          os = Cs.edge(ts);
        ks.points = os.points, Object.hasOwn(os, "x") && (ks.x = os.x, ks.y = os.y)
      })), ss.graph().width = Cs.graph().width, ss.graph().height = Cs.graph().height
    }
    var At = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      St = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      ut = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      nt = ["width", "height", "rank"],
      vt = {
        width: 0,
        height: 0
      },
      lt = ["minlen", "weight", "width", "height", "labeloffset"],
      Vt = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Gt = ["labelpos"];

    function Ft(ss) {
      let Cs = new Ws({
          multigraph: !0,
          compound: !0
        }),
        ts = bt(ss.graph());
      return Cs.setGraph(Object.assign({}, St, Bt(ts, At), kC(ts, ut))), ss.nodes().forEach((ts => {
        let ks = Bt(bt(ss.node(ts)), nt);
        Object.keys(vt).forEach((ss => {
          void 0 === ks[ss] && (ks[ss] = vt[ss])
        })), Cs.setNode(ts, ks);
        let os = ss.parent(ts);
        void 0 !== os && Cs.setParent(ts, os)
      })), ss.edges().forEach((ts => {
        let ks = bt(ss.edge(ts));
        Cs.setEdge(ts, Object.assign({}, Vt, Bt(ks, lt), kC(ks, Gt)))
      })), Cs
    }

    function Bt(ss, Cs) {
      return oC(kC(ss, Cs), Number)
    }

    function bt(ss) {
      let Cs = {};
      return ss && Object.entries(ss).forEach((ss => {
        let [ts, ks] = ss;
        "string" == typeof ts && (ts = ts.toLowerCase()), Cs[ts] = ks
      })), Cs
    }

    function ct(ss) {
      let Cs = Qs(ss),
        ts = new Ws({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ss.nodes().forEach((Cs => {
        ts.setNode(Cs, {
          label: Cs
        }), ts.setParent(Cs, "layer" + ss.node(Cs).rank)
      })), ss.edges().forEach((ss => ts.setEdge(ss.v, ss.w, {}, ss.name))), Cs.forEach(((ss, Cs) => {
        let ks = "layer" + Cs;
        ts.setNode(ks, {
          rank: "same"
        }), ss.reduce(((ss, Cs) => (ts.setEdge(ss, Cs, {
          style: "invis"
        }), Cs)))
      })), ts
    }
    var Kt = {
        time: Ns,
        notime: ms
      },
      Rt = {
        graphlib: Es,
        version: OC,
        layout: Ht,
        debug: ct,
        util: {
          time: Ns,
          notime: ms
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);