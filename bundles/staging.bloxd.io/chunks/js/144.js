/*! For license information please see usu52f.144.9753b857.chunk.js.LICENSE.txt */
export const id = 144;
export const ids = [144];
export const modules = {
  8669: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Graph: () => Ls,
      debug: () => BG,
      default: () => TG,
      graphlib: () => cs,
      layout: () => qG,
      util: () => HG,
      version: () => Kw
    });
    var us = Object.defineProperty,
      ns = (ss, ws, Gs) => ((ss, ws, Gs) => ws in ss ? us(ss, ws, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gs
      }) : ss[ws] = Gs)(ss, "symbol" != typeof ws ? ws + "" : ws, Gs),
      cs = {};
    ((ss, ws) => {
      for (var Gs in ws) us(ss, Gs, {
        get: ws[Gs],
        enumerable: !0
      })
    })(cs, {
      Graph: () => Ls,
      alg: () => Ms
    });
    var Es = Object.defineProperty,
      Ks = (ss, ws) => {
        for (var Gs in ws) Es(ss, Gs, {
          get: ws[Gs],
          enumerable: !0
        })
      },
      bs = class {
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
        setNodes(ss, ws) {
          return ss.forEach((ss => {
            void 0 !== ws ? this.setNode(ss, ws) : this.setNode(ss)
          })), this
        }
        setNode(ss, ws) {
          return ss in this._nodes ? (arguments.length > 1 && (this._nodes[ss] = ws), this) : (this._nodes[ss] = arguments.length > 1 ? ws : this._defaultNodeLabelFn(ss), this._isCompound && (this._parent[ss] = "\0", this._children[ss] = {}, this._children["\0"][ss] = !0), this._in[ss] = {}, this._preds[ss] = {}, this._out[ss] = {}, this._sucs[ss] = {}, ++this._nodeCount, this)
        }
        node(ss) {
          return this._nodes[ss]
        }
        hasNode(ss) {
          return ss in this._nodes
        }
        removeNode(ss) {
          if (ss in this._nodes) {
            let ws = ss => this.removeEdge(this._edgeObjs[ss]);
            delete this._nodes[ss], this._isCompound && (this._removeFromParentsChildList(ss), delete this._parent[ss], this.children(ss).forEach((ss => {
              this.setParent(ss)
            })), delete this._children[ss]), Object.keys(this._in[ss]).forEach(ws), delete this._in[ss], delete this._preds[ss], Object.keys(this._out[ss]).forEach(ws), delete this._out[ss], delete this._sucs[ss], --this._nodeCount
          }
          return this
        }
        setParent(ss, ws) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === ws) ws = "\0";
          else {
            for (let Gs = ws += ""; void 0 !== Gs; Gs = this.parent(Gs))
              if (Gs === ss) throw new Error("Setting " + ws + " as parent of " + ss + " would create a cycle");
            this.setNode(ws)
          }
          return this.setNode(ss), this._removeFromParentsChildList(ss), this._parent[ss] = ws, this._children[ws][ss] = !0, this
        }
        parent(ss) {
          if (this._isCompound) {
            let ws = this._parent[ss];
            if ("\0" !== ws) return ws
          }
        }
        children() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let ws = this._children[ss];
            if (ws) return Object.keys(ws)
          } else {
            if ("\0" === ss) return this.nodes();
            if (this.hasNode(ss)) return []
          }
          return []
        }
        predecessors(ss) {
          let ws = this._preds[ss];
          if (ws) return Object.keys(ws)
        }
        successors(ss) {
          let ws = this._sucs[ss];
          if (ws) return Object.keys(ws)
        }
        neighbors(ss) {
          let ws = this.predecessors(ss);
          if (ws) {
            let Gs = new Set(ws),
              us = this.successors(ss);
            if (us)
              for (let ss of us) Gs.add(ss);
            return Array.from(Gs.values())
          }
        }
        isLeaf(ss) {
          var ws;
          let Gs;
          return Gs = this.isDirected() ? this.successors(ss) : this.neighbors(ss), 0 === (null != (ws = null == Gs ? void 0 : Gs.length) ? ws : 0)
        }
        filterNodes(ss) {
          let ws = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          ws.setGraph(this.graph()), Object.entries(this._nodes).forEach((Gs => {
            let [us, ns] = Gs;
            ss(us) && ws.setNode(us, ns)
          })), Object.values(this._edgeObjs).forEach((ss => {
            ws.hasNode(ss.v) && ws.hasNode(ss.w) && ws.setEdge(ss, this.edge(ss))
          }));
          let Gs = {},
            us = ss => {
              let ns = this.parent(ss);
              return !ns || ws.hasNode(ns) ? (Gs[ss] = ns, ns) : ns in Gs ? Gs[ns] : us(ns)
            };
          return this._isCompound && ws.nodes().forEach((ss => ws.setParent(ss, us(ss)))), ws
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
        setPath(ss, ws) {
          return ss.reduce(((ss, Gs) => (void 0 !== ws ? this.setEdge(ss, Gs, ws) : this.setEdge(ss, Gs), Gs))), this
        }
        setEdge(ss, ws, Gs, us) {
          let ns, cs, Es, Ks, bs = !1;
          "object" == typeof ss && null !== ss && "v" in ss ? (ns = ss.v, cs = ss.w, Es = ss.name, 2 === arguments.length && (Ks = ws, bs = !0)) : (ns = ss, cs = ws, Es = us, arguments.length > 2 && (Ks = Gs, bs = !0)), ns = "" + ns, cs = "" + cs, void 0 !== Es && (Es = "" + Es);
          let Zs = Us(this._isDirected, ns, cs, Es);
          if (Zs in this._edgeLabels) return bs && (this._edgeLabels[Zs] = Ks), this;
          if (void 0 !== Es && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(ns), this.setNode(cs), this._edgeLabels[Zs] = bs ? Ks : this._defaultEdgeLabelFn(ns, cs, Es);
          let Ps = function(ss, ws, Gs, us) {
            let ns = "" + ws,
              cs = "" + Gs;
            if (!ss && ns > cs) {
              let ss = ns;
              ns = cs, cs = ss
            }
            let Es = {
              v: ns,
              w: cs
            };
            return us && (Es.name = us), Es
          }(this._isDirected, ns, cs, Es);
          return ns = Ps.v, cs = Ps.w, Object.freeze(Ps), this._edgeObjs[Zs] = Ps, os(this._preds[cs], ns), os(this._sucs[ns], cs), this._in[cs][Zs] = Ps, this._out[ns][Zs] = Ps, this._edgeCount++, this
        }
        edge(ss, ws, Gs) {
          let us = 1 === arguments.length ? Ps(this._isDirected, ss) : Us(this._isDirected, ss, ws, Gs);
          return this._edgeLabels[us]
        }
        edgeAsObj(ss, ws, Gs) {
          let us = 1 === arguments.length ? this.edge(ss) : this.edge(ss, ws, Gs);
          return "object" != typeof us || null === us ? {
            label: us
          } : us
        }
        hasEdge(ss, ws, Gs) {
          return (1 === arguments.length ? Ps(this._isDirected, ss) : Us(this._isDirected, ss, ws, Gs)) in this._edgeLabels
        }
        removeEdge(ss, ws, Gs) {
          let us = 1 === arguments.length ? Ps(this._isDirected, ss) : Us(this._isDirected, ss, ws, Gs),
            ns = this._edgeObjs[us];
          if (ns) {
            let ss = ns.v,
              ws = ns.w;
            delete this._edgeLabels[us], delete this._edgeObjs[us], Zs(this._preds[ws], ss), Zs(this._sucs[ss], ws), delete this._in[ws][us], delete this._out[ss][us], this._edgeCount--
          }
          return this
        }
        inEdges(ss, ws) {
          return this.isDirected() ? this.filterEdges(this._in[ss], ss, ws) : this.nodeEdges(ss, ws)
        }
        outEdges(ss, ws) {
          return this.isDirected() ? this.filterEdges(this._out[ss], ss, ws) : this.nodeEdges(ss, ws)
        }
        nodeEdges(ss, ws) {
          if (ss in this._nodes) return this.filterEdges({
            ...this._in[ss],
            ...this._out[ss]
          }, ss, ws)
        }
        _removeFromParentsChildList(ss) {
          delete this._children[this._parent[ss]][ss]
        }
        filterEdges(ss, ws, Gs) {
          if (!ss) return;
          let us = Object.values(ss);
          return Gs ? us.filter((ss => ss.v === ws && ss.w === Gs || ss.v === Gs && ss.w === ws)) : us
        }
      };

    function os(ss, ws) {
      ss[ws] ? ss[ws]++ : ss[ws] = 1
    }

    function Zs(ss, ws) {
      void 0 !== ss[ws] && !--ss[ws] && delete ss[ws]
    }

    function Us(ss, ws, Gs, us) {
      let ns = "" + ws,
        cs = "" + Gs;
      if (!ss && ns > cs) {
        let ss = ns;
        ns = cs, cs = ss
      }
      return ns + "\x01" + cs + "\x01" + (void 0 === us ? "\0" : us)
    }

    function Ps(ss, ws) {
      return Us(ss, ws.v, ws.w, ws.name)
    }

    function xs(ss) {
      let ws = {
          options: {
            directed: ss.isDirected(),
            multigraph: ss.isMultigraph(),
            compound: ss.isCompound()
          },
          nodes: qs(ss),
          edges: ks(ss)
        },
        Gs = ss.graph();
      return void 0 !== Gs && (ws.value = structuredClone(Gs)), ws
    }

    function qs(ss) {
      return ss.nodes().map((ws => {
        let Gs = ss.node(ws),
          us = ss.parent(ws),
          ns = {
            v: ws
          };
        return void 0 !== Gs && (ns.value = Gs), void 0 !== us && (ns.parent = us), ns
      }))
    }

    function ks(ss) {
      return ss.edges().map((ws => {
        let Gs = ss.edge(ws),
          us = {
            v: ws.v,
            w: ws.w
          };
        return void 0 !== ws.name && (us.name = ws.name), void 0 !== Gs && (us.value = Gs), us
      }))
    }

    function Qs(ss) {
      let ws = new bs(ss.options);
      return void 0 !== ss.value && ws.setGraph(ss.value), ss.nodes.forEach((ss => {
        ws.setNode(ss.v, ss.value), ss.parent && ws.setParent(ss.v, ss.parent)
      })), ss.edges.forEach((ss => {
        ws.setEdge({
          v: ss.v,
          w: ss.w,
          name: ss.name
        }, ss.value)
      })), ws
    }
    Ks({}, {
      read: () => Qs,
      write: () => xs
    });
    var Ms = {};
    Ks(Ms, {
      CycleException: () => es,
      bellmanFord: () => Cs,
      components: () => ms,
      dijkstra: () => Ds,
      dijkstraAll: () => ys,
      findCycles: () => zs,
      floydWarshall: () => Is,
      isAcyclic: () => Hs,
      postorder: () => ts,
      preorder: () => Rs,
      prim: () => Ws,
      shortestPaths: () => Vs,
      tarjan: () => Fs,
      topsort: () => Bs
    });
    var ls = () => 1;

    function Cs(ss, ws, Gs, us) {
      return function(ss, ws, Gs, us) {
        let ns, cs = {},
          Es = 0,
          Ks = ss.nodes(),
          bs = function(ss) {
            let ws = cs[ss.v],
              us = cs[ss.w];
            if (!ws || !us) return;
            let Es = Gs(ss);
            ws.oU + Es < us.oU && (cs[ss.w] = {
              oU: ws.oU + Es,
              predecessor: ss.v
            }, ns = !0)
          },
          os = function() {
            Ks.forEach((function(ss) {
              us(ss).forEach((function(ws) {
                let Gs = ws.v === ss ? ws.v : ws.w,
                  us = Gs === ws.v ? ws.w : ws.v;
                bs({
                  v: Gs,
                  w: us
                })
              }))
            }))
          };
        Ks.forEach((function(ss) {
          let Gs = ss === ws ? 0 : Number.POSITIVE_INFINITY;
          cs[ss] = {
            oU: Gs,
            predecessor: ""
          }
        }));
        let Zs = Ks.length;
        for (let Us = 1; Us < Zs && (ns = !1, Es++, os(), ns); Us++);
        if (Es === Zs - 1 && (ns = !1, os(), ns)) throw new Error("The graph contains a negative weight cycle");
        return cs
      }(ss, String(ws), Gs || ls, us || function(ws) {
        var Gs;
        return null != (Gs = ss.outEdges(ws)) ? Gs : []
      })
    }

    function ms(ss) {
      let ws, Gs = {},
        us = [];

      function ns(us) {
        var cs, Es;
        us in Gs || (Gs[us] = !0, ws.push(us), null == (cs = ss.successors(us)) || cs.forEach(ns), null == (Es = ss.predecessors(us)) || Es.forEach(ns))
      }
      return ss.nodes().forEach((function(ss) {
        ws = [], ns(ss), ws.length && us.push(ws)
      })), us
    }
    var gs = class {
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
          let ws = this._keyIndices[ss];
          if (void 0 !== ws) return this._arr[ws].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ss, ws) {
          let Gs = this._keyIndices,
            us = String(ss);
          if (!(us in Gs)) {
            let ss = this._arr,
              ns = ss.length;
            return Gs[us] = ns, ss.push({
              key: us,
              priority: ws
            }), this._decrease(ns), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ss = this._arr.pop();
          return delete this._keyIndices[ss.key], this._heapify(0), ss.key
        }
        decrease(ss, ws) {
          let Gs = this._keyIndices[ss];
          if (void 0 === Gs) throw new Error(`Key not found: ${ss}`);
          let us = this._arr[Gs].priority;
          if (ws > us) throw new Error(`New priority is greater than current priority. Key: ${ss} Old: ${us} New: ${ws}`);
          this._arr[Gs].priority = ws, this._decrease(Gs)
        }
        _heapify(ss) {
          let ws = this._arr,
            Gs = 2 * ss,
            us = Gs + 1,
            ns = ss;
          Gs < ws.length && (ns = ws[Gs].priority < ws[ns].priority ? Gs : ns, us < ws.length && (ns = ws[us].priority < ws[ns].priority ? us : ns), ns !== ss && (this._swap(ss, ns), this._heapify(ns)))
        }
        _decrease(ss) {
          let ws, Gs = this._arr,
            us = Gs[ss].priority;
          for (; 0 !== ss && (ws = ss >> 1, !(Gs[ws].priority < us));) this._swap(ss, ws), ss = ws
        }
        _swap(ss, ws) {
          let Gs = this._arr,
            us = this._keyIndices,
            ns = Gs[ss],
            cs = Gs[ws];
          Gs[ss] = cs, Gs[ws] = ns, us[cs.key] = ss, us[ns.key] = ws
        }
      },
      rs = () => 1;

    function Ds(ss, ws, Gs, us) {
      return function(ss, ws, Gs, us) {
        let ns, cs, Es = {},
          Ks = new gs,
          bs = function(ss) {
            let ws = ss.v !== ns ? ss.v : ss.w,
              us = Es[ws];
            if (!us) return;
            let bs = Gs(ss),
              os = cs.oU + bs;
            if (bs < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ss + " Weight: " + bs);
            os < us.oU && (us.oU = os, us.predecessor = ns, Ks.decrease(ws, os))
          };
        for (ss.nodes().forEach((function(ss) {
            let Gs = ss === ws ? 0 : Number.POSITIVE_INFINITY;
            Es[ss] = {
              oU: Gs,
              predecessor: ""
            }, Ks.add(ss, Gs)
          })); Ks.size() > 0;) {
          ns = Ks.removeMin();
          let ss = Es[ns];
          if (!ss || ss.oU === Number.POSITIVE_INFINITY) break;
          cs = ss, us(ns).forEach(bs)
        }
        return Es
      }(ss, String(ws), Gs || rs, us || function(ws) {
        var Gs;
        return null != (Gs = ss.outEdges(ws)) ? Gs : []
      })
    }

    function ys(ss, ws, Gs) {
      return ss.nodes().reduce((function(us, ns) {
        return us[ns] = Ds(ss, ns, ws, Gs), us
      }), {})
    }

    function Fs(ss) {
      let ws = 0,
        Gs = [],
        us = {},
        ns = [];

      function cs(Es) {
        var Ks;
        let bs = us[Es] = {
          onStack: !0,
          lowlink: ws,
          index: ws++
        };
        if (Gs.push(Es), null == (Ks = ss.successors(Es)) || Ks.forEach((function(ss) {
            if (ss in us) {
              let ws = us[ss];
              null != ws && ws.onStack && (bs.lowlink = Math.min(bs.lowlink, ws.index))
            } else {
              cs(ss);
              let ws = us[ss];
              ws && (bs.lowlink = Math.min(bs.lowlink, ws.lowlink))
            }
          })), bs.lowlink === bs.index) {
          let ss, ws = [];
          do {
            ss = Gs.pop();
            let ns = us[ss];
            ns && (ns.onStack = !1), ws.push(ss)
          } while (Es !== ss);
          ns.push(ws)
        }
      }
      return ss.nodes().forEach((function(ss) {
        ss in us || cs(ss)
      })), ns
    }

    function zs(ss) {
      return Fs(ss).filter((function(ws) {
        var Gs;
        let us = ws[0];
        return !!us && (ws.length > 1 || 1 === ws.length && (null != (Gs = ss.outEdges(us, us)) ? Gs : []).length > 0)
      }))
    }
    var Os = () => 1;

    function Is(ss, ws, Gs) {
      return function(ss, ws, Gs) {
        let us = {},
          ns = ss.nodes();
        return ns.forEach((function(ss) {
          let cs = {};
          us[ss] = cs, cs[ss] = {
            oU: 0,
            predecessor: ""
          }, ns.forEach((function(ws) {
            ss !== ws && (cs[ws] = {
              oU: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Gs(ss).forEach((function(Gs) {
            let us = Gs.v === ss ? Gs.w : Gs.v,
              ns = ws(Gs);
            cs[us] = {
              oU: ns,
              predecessor: ss
            }
          }))
        })), ns.forEach((function(ss) {
          let ws = us[ss];
          ws && ns.forEach((function(Gs) {
            let cs = us[Gs];
            cs && ns.forEach((function(Gs) {
              let us = cs[ss],
                ns = ws[Gs],
                Es = cs[Gs];
              if (us && ns && Es) {
                let ss = us.oU + ns.oU;
                ss < Es.oU && (Es.oU = ss, Es.predecessor = ns.predecessor)
              }
            }))
          }))
        })), us
      }(ss, ws || Os, Gs || function(ws) {
        var Gs;
        return null != (Gs = ss.outEdges(ws)) ? Gs : []
      })
    }
    var es = class extends Error {
      constructor(ss) {
        super(ss), this.name = "CycleException"
      }
    };

    function Bs(ss) {
      let ws = {},
        Gs = {},
        us = [];
      if (ss.sinks().forEach((function ns(cs) {
          var Es;
          if (cs in Gs) throw new es;
          cs in ws || (Gs[cs] = !0, ws[cs] = !0, null == (Es = ss.predecessors(cs)) || Es.forEach(ns), delete Gs[cs], us.push(cs))
        })), Object.keys(ws).length !== ss.nodeCount()) throw new es;
      return us
    }

    function Hs(ss) {
      try {
        Bs(ss)
      } catch (ws) {
        if (ws instanceof es) return !1;
        throw ws
      }
      return !0
    }

    function Ts(ss, ws, Gs, us, ns) {
      Array.isArray(ws) || (ws = [ws]);
      let cs = ws => {
          var Gs;
          return null != (Gs = ss.isDirected() ? ss.successors(ws) : ss.neighbors(ws)) ? Gs : []
        },
        Es = {};
      return ws.forEach((function(ws) {
        if (!ss.hasNode(ws)) throw new Error("Graph does not have node: " + ws);
        ns = hs(ss, ws, "post" === Gs, Es, cs, us, ns)
      })), ns
    }

    function hs(ss, ws, Gs, us, ns, cs, Es) {
      return ws in us || (us[ws] = !0, Gs || (Es = cs(Es, ws)), ns(ws).forEach((function(ws) {
        Es = hs(ss, ws, Gs, us, ns, cs, Es)
      })), Gs && (Es = cs(Es, ws))), Es
    }

    function Ss(ss, ws, Gs) {
      return Ts(ss, ws, Gs, (function(ss, ws) {
        return ss.push(ws), ss
      }), [])
    }

    function ts(ss, ws) {
      return Ss(ss, ws, "post")
    }

    function Rs(ss, ws) {
      return Ss(ss, ws, "pre")
    }

    function Ws(ss, ws) {
      var Gs;
      let us, ns = new bs,
        cs = {},
        Es = new gs;

      function Ks(ss) {
        let Gs = ss.v === us ? ss.w : ss.v,
          ns = Es.priority(Gs);
        if (void 0 !== ns) {
          let Ks = ws(ss);
          Ks < ns && (cs[Gs] = us, Es.decrease(Gs, Ks))
        }
      }
      if (0 === ss.nodeCount()) return ns;
      ss.nodes().forEach((function(ss) {
        Es.add(ss, Number.POSITIVE_INFINITY), ns.setNode(ss)
      }));
      let os = ss.nodes()[0];
      void 0 !== os && Es.decrease(os, 0);
      let Zs = !1;
      for (; Es.size() > 0;) {
        if (us = Es.removeMin(), us in cs) ns.setEdge(us, cs[us]);
        else {
          if (Zs) throw new Error("Input graph is not connected: " + ss);
          Zs = !0
        }
        null == (Gs = ss.nodeEdges(us)) || Gs.forEach(Ks)
      }
      return ns
    }

    function Vs(ss, ws, Gs, us) {
      return function(ss, ws, Gs, us) {
        if (void 0 === Gs) return Ds(ss, ws, Gs, us);
        let ns = !1,
          cs = ss.nodes();
        for (let Es = 0; Es < cs.length; Es++) {
          let Ks = cs[Es];
          if (void 0 === Ks) continue;
          let bs = us(Ks);
          for (let ss = 0; ss < bs.length; ss++) {
            let ws = bs[ss];
            if (!ws) continue;
            let us = ws.v === Ks ? ws.v : ws.w;
            Gs({
              v: us,
              w: us === ws.v ? ws.w : ws.v
            }) < 0 && (ns = !0)
          }
          if (ns) return Cs(ss, ws, Gs, us)
        }
        return Ds(ss, ws, Gs, us)
      }(ss, ws, Gs, null != us ? us : ws => {
        var Gs;
        return null != (Gs = ss.outEdges(ws)) ? Gs : []
      })
    }
    var Ls = bs;

    function ps(ss, ws, Gs, us) {
      let ns = us;
      for (; ss.hasNode(ns);) ns = ww(us);
      return Gs.dummy = ws, ss.setNode(ns, Gs), ns
    }

    function vs(ss) {
      let ws = new Ls({
        multigraph: ss.isMultigraph()
      }).setGraph(ss.graph());
      return ss.nodes().forEach((Gs => {
        ss.children(Gs).length || ws.setNode(Gs, ss.node(Gs))
      })), ss.edges().forEach((Gs => {
        ws.setEdge(Gs, ss.edge(Gs))
      })), ws
    }

    function Ys(ss, ws) {
      let Gs, us, ns = ss.x,
        cs = ss.y,
        Es = ws.x - ns,
        Ks = ws.y - cs,
        bs = ss.width / 2,
        os = ss.height / 2;
      if (!Es && !Ks) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Ks) * bs > Math.abs(Es) * os ? (Ks < 0 && (os = -os), Gs = os * Es / Ks, us = os) : (Es < 0 && (bs = -bs), Gs = bs, us = bs * Ks / Es), {
        x: ns + Gs,
        y: cs + us
      }
    }

    function as(ss) {
      let ws = Gw(As(ss) + 1).map((() => []));
      return ss.nodes().forEach((Gs => {
        let us = ss.node(Gs),
          ns = us.rank;
        void 0 !== ns && (ws[ns] || (ws[ns] = []), ws[ns][us.order] = Gs)
      })), ws
    }

    function fs(ss, ws, Gs, us) {
      let ns = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (ns.rank = Gs, ns.order = us), ps(ss, "border", ns, ws)
    }
    var Ns = 65535;

    function Xs(ss, ws) {
      if (ws.length > Ns) {
        let Gs = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ns,
            Gs = [];
          for (let us = 0; us < ss.length; us += ws) {
            let ns = ss.slice(us, us + ws);
            Gs.push(ns)
          }
          return Gs
        }(ws);
        return ss(...Gs.map((ws => ss(...ws))))
      }
      return ss(...ws)
    }

    function As(ss) {
      let ws = ss.nodes().map((ws => {
        let Gs = ss.node(ws).rank;
        return void 0 === Gs ? Number.MIN_VALUE : Gs
      }));
      return Xs(Math.max, ws)
    }

    function ds(ss, ws) {
      let Gs = Date.now();
      try {
        return ws()
      } finally {
        console.log(ss + " time: " + (Date.now() - Gs) + "ms")
      }
    }

    function is(ss, ws) {
      return ws()
    }
    var sw = 0;

    function ww(ss) {
      return ss + "" + ++sw
    }

    function Gw(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == ws && (ws = ss, ss = 0);
      let us = ss => ss < ws;
      Gs < 0 && (us = ss => ws < ss);
      let ns = [];
      for (let cs = ss; us(cs); cs += Gs) ns.push(cs);
      return ns
    }

    function uw(ss, ws) {
      let Gs = {};
      for (let us of ws) void 0 !== ss[us] && (Gs[us] = ss[us]);
      return Gs
    }

    function nw(ss, ws) {
      let Gs;
      return Gs = "string" == typeof ws ? ss => ss[ws] : ws, Object.entries(ss).reduce(((ss, ws) => {
        let [us, ns] = ws;
        return ss[us] = Gs(ns, us), ss
      }), {})
    }
    var Ew = "\0";

    function Jw(ss, ws, Gs) {
      var us, ns, cs, Es, Ks, bs;
      if (!(ss && ws && Gs && "edge" === ws.dummy && "edge" === Gs.dummy && ws.edgeObj && Gs.edgeObj && ss[ws.edgeObj.v] && ss[Gs.edgeObj.v] && ss[ws.edgeObj.w] && ss[Gs.edgeObj.w])) return 0;
      let os = !0;
      ws.edgeObj.w === Gs.edgeObj.w && (os = !1);
      let Zs = os ? null != (ns = null == (us = ss[ws.edgeObj.v]) ? void 0 : us.rank) ? ns : NaN : null != (Es = null == (cs = ss[ws.edgeObj.w]) ? void 0 : cs.rank) ? Es : NaN,
        Us = Object.entries(ss).find((ss => {
          var Gs, us;
          return (null == (Gs = ss[1].edgeObj) ? void 0 : Gs.v) === ws.edgeObj.v && (null == (us = ss[1].edgeObj) ? void 0 : us.w) === ws.edgeObj.w && ss[1].rank === Zs
        })),
        Ps = Object.entries(ss).find((ss => {
          var ws, us;
          return (null == (ws = ss[1].edgeObj) ? void 0 : ws.v) === Gs.edgeObj.v && (null == (us = ss[1].edgeObj) ? void 0 : us.w) === Gs.edgeObj.w && ss[1].rank === Zs
        }));
      if (!Us || !Ps) return 0;
      let xs = null != (Ks = Us[1].order) ? Ks : NaN,
        qs = null != (bs = Ps[1].order) ? bs : NaN;
      return isNaN(xs - qs) ? 0 : xs - qs
    }
    var Kw = "3.1.1";

    function jw(ss) {
      ss._prev._next = ss._next, ss._next._prev = ss._prev, delete ss._next, delete ss._prev
    }

    function bw(ss, ws) {
      if ("_next" !== ss && "_prev" !== ss) return ws
    }
    var ow = class {
        constructor() {
          ns(this, "_sentinel");
          let ss = {};
          ss._next = ss._prev = ss, this._sentinel = ss
        }
        dequeue() {
          let ss = this._sentinel,
            ws = ss._prev;
          if (ws !== ss) return jw(ws), ws
        }
        enqueue(ss) {
          let ws = this._sentinel;
          ss._prev && ss._next && jw(ss), ss._next = ws._next, ws._next._prev = ss, ws._next = ss, ss._prev = ws
        }
        toString() {
          let ss = [],
            ws = this._sentinel,
            Gs = ws._prev;
          for (; Gs !== ws;) ss.push(JSON.stringify(Gs, bw)), Gs = Gs._prev;
          return "[" + ss.join(", ") + "]"
        }
      },
      Zw = () => 1;

    function Uw(ss, ws) {
      if (ss.nodeCount() <= 1) return [];
      let Gs = function(ss, ws) {
        let Gs = new Ls,
          us = 0,
          ns = 0;
        ss.nodes().forEach((ss => {
          Gs.setNode(ss, {
            v: ss,
            in: 0,
            out: 0
          })
        })), ss.edges().forEach((ss => {
          let cs = Gs.edge(ss.v, ss.w) || 0,
            Es = ws(ss),
            Ks = cs + Es;
          Gs.setEdge(ss.v, ss.w, Ks);
          let bs = Gs.node(ss.v),
            os = Gs.node(ss.w);
          ns = Math.max(ns, bs.out += Es), us = Math.max(us, os.in += Es)
        }));
        let cs = function(ss) {
            let ws = [];
            for (let Gs = 0; Gs < ss; Gs++) ws.push(Gs);
            return ws
          }(ns + us + 3).map((() => new ow)),
          Es = us + 1;
        return Gs.nodes().forEach((ss => {
          xw(cs, Es, Gs.node(ss))
        })), {
          graph: Gs,
          buckets: cs,
          zeroIdx: Es
        }
      }(ss, ws || Zw);
      return function(ss, ws, Gs) {
        var us;
        let ns, cs = [],
          Es = ws[ws.length - 1],
          Ks = ws[0];
        for (; ss.nodeCount();) {
          for (; ns = Ks.dequeue();) Pw(ss, ws, Gs, ns);
          for (; ns = Es.dequeue();) Pw(ss, ws, Gs, ns);
          if (ss.nodeCount())
            for (let Es = ws.length - 2; Es > 0; --Es)
              if (ns = null == (us = ws[Es]) ? void 0 : us.dequeue(), ns) {
                cs = cs.concat(Pw(ss, ws, Gs, ns, !0) || []);
                break
              }
        }
        return cs
      }(Gs.graph, Gs.buckets, Gs.zeroIdx).flatMap((ws => ss.outEdges(ws.v, ws.w) || []))
    }

    function Pw(ss, ws, Gs, us, ns) {
      let cs = [],
        Es = ns ? cs : void 0;
      return (ss.inEdges(us.v) || []).forEach((us => {
        let Es = ss.edge(us),
          Ks = ss.node(us.v);
        ns && cs.push({
          v: us.v,
          w: us.w
        }), Ks.out -= Es, xw(ws, Gs, Ks)
      })), (ss.outEdges(us.v) || []).forEach((us => {
        let ns = ss.edge(us),
          cs = us.w,
          Es = ss.node(cs);
        Es.in -= ns, xw(ws, Gs, Es)
      })), ss.removeNode(us.v), Es
    }

    function xw(ss, ws, Gs) {
      var us, ns, cs;
      Gs.out ? Gs.in ? null == (cs = ss[Gs.out - Gs.in + ws]) || cs.enqueue(Gs) : null == (ns = ss[ss.length - 1]) || ns.enqueue(Gs) : null == (us = ss[0]) || us.enqueue(Gs)
    }

    function qw(ss, ws) {
      var Gs;
      ("greedy" === ss.graph().acyclicer ? Uw(ss, (Gs = ss, ss => Gs.edge(ss).weight)) : function(ss, ws) {
        let Gs = [],
          us = {},
          ns = {};

        function cs(ws) {
          Object.hasOwn(ns, ws) || (ns[ws] = !0, us[ws] = !0, ss.outEdges(ws).forEach((ss => {
            Object.hasOwn(us, ss.w) ? Gs.push(ss) : cs(ss.w)
          })), delete us[ws])
        }

        function Es(cs) {
          var Ks;
          Object.hasOwn(ns, cs) || (ns[cs] = !0, us[cs] = !0, null == (Ks = ss.outEdges(cs)) || Ks.forEach((ns => {
            var Ks, bs;
            Object.hasOwn(us, ns.w) || (null == (Ks = ws.node(cs)) ? void 0 : Ks.rank) > (null == (bs = ws.node(ns.w)) ? void 0 : bs.rank) && function(ss, ws, Gs) {
              let us = new Set;

              function ns(ws) {
                var cs;
                if (ss.sources().includes(ws)) return !0;
                us.add(ws);
                for (let Es of null != (cs = ss.inEdges(ws)) ? cs : [])
                  if ((Es.v !== Gs.v || Es.w !== Gs.w) && !us.has(Es.v) && ns(Es.v)) return !0;
                return !1
              }
              return ns(ws)
            }(ss, ns.w, ns) ? Gs.push(ns) : Es(ns.w)
          })), delete us[cs])
        }
        let Ks = cs;
        return ws && "function" == typeof ws.node && (Ks = Es), ss.sources().forEach(Ks), ss.nodes().forEach(Ks), Gs
      }(ss, null != ws ? ws : null)).forEach((ws => {
        let Gs = ss.edge(ws);
        ss.removeEdge(ws), Gs.forwardName = ws.name, Gs.reversed = !0, ss.setEdge(ws.w, ws.v, Gs, ww("rev"))
      }))
    }

    function kw(ss) {
      ss.graph().dummyChains = [], ss.edges().forEach((ws => function(ss, ws) {
        let Gs, us, ns, cs = ws.v,
          Es = ss.node(cs).rank,
          Ks = ws.w,
          bs = ss.node(Ks).rank,
          os = ws.name,
          Zs = ss.edge(ws),
          Us = Zs.labelRank;
        if (bs === Es + 1) return;
        for (ss.removeEdge(ws), ns = 0, ++Es; Es < bs; ++ns, ++Es) Zs.points = [], us = {
          width: 0,
          height: 0,
          edgeLabel: Zs,
          edgeObj: ws,
          rank: Es
        }, Gs = ps(ss, "edge", us, "_d"), Es === Us && (us.width = Zs.width, us.height = Zs.height, us.dummy = "edge-label", us.labelpos = Zs.labelpos), ss.setEdge(cs, Gs, {
          weight: Zs.weight
        }, os), 0 === ns && ss.graph().dummyChains.push(Gs), cs = Gs;
        ss.setEdge(cs, Ks, {
          weight: Zs.weight
        }, os)
      }(ss, ws)))
    }

    function Qw(ss) {
      let ws = {};
      ss.sources().forEach((function Gs(us) {
        let ns = ss.node(us);
        if (Object.hasOwn(ws, us)) return ns.rank;
        ws[us] = !0;
        let cs = ss.outEdges(us),
          Es = cs ? cs.map((ws => null == ws ? Number.POSITIVE_INFINITY : Gs(ws.w) - ss.edge(ws).minlen)) : [],
          Ks = Xs(Math.min, Es);
        return Ks === Number.POSITIVE_INFINITY && (Ks = 0), ns.rank = Ks
      }))
    }

    function Mw(ss, ws) {
      return ss.node(ws.w).rank - ss.node(ws.v).rank - ss.edge(ws).minlen
    }
    var lw = function(ss) {
      let ws = new Ls({
          directed: !1
        }),
        Gs = ss.nodes();
      if (0 === Gs.length) throw new Error("Graph must have at least one node");
      let us, ns, cs = Gs[0],
        Es = ss.nodeCount();
      for (ws.setNode(cs, {}); Cw(ws, ss) < Es && (us = mw(ws, ss), us);) ns = ws.hasNode(us.v) ? Mw(ss, us) : -Mw(ss, us), gw(ws, ss, ns);
      return ws
    };

    function Cw(ss, ws) {
      return ss.nodes().forEach((function Gs(us) {
        let ns = ws.nodeEdges(us);
        ns && ns.forEach((ns => {
          let cs = ns.v,
            Es = us === cs ? ns.w : cs;
          !ss.hasNode(Es) && !Mw(ws, ns) && (ss.setNode(Es, {}), ss.setEdge(us, Es, {}), Gs(Es))
        }))
      })), ss.nodeCount()
    }

    function mw(ss, ws) {
      return ws.edges().reduce(((Gs, us) => {
        let ns = Number.POSITIVE_INFINITY;
        return ss.hasNode(us.v) !== ss.hasNode(us.w) && (ns = Mw(ws, us)), ns < Gs[0] ? [ns, us] : Gs
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function gw(ss, ws, Gs) {
      ss.nodes().forEach((ss => ws.node(ss).rank += Gs))
    }
    var {
      preorder: rw,
      postorder: Dw
    } = Ms, yw = Fw;

    function Fw(ss) {
      ss = function(ss) {
        let ws = (new Ls).setGraph(ss.graph());
        return ss.nodes().forEach((Gs => ws.setNode(Gs, ss.node(Gs)))), ss.edges().forEach((Gs => {
          let us = ws.edge(Gs.v, Gs.w) || {
              weight: 0,
              minlen: 1
            },
            ns = ss.edge(Gs);
          ws.setEdge(Gs.v, Gs.w, {
            weight: us.weight + ns.weight,
            minlen: Math.max(us.minlen, ns.minlen)
          })
        })), ws
      }(ss), Qw(ss);
      let ws, Gs, us = lw(ss);
      for (Iw(us), zw(us, ss); ws = Bw(us);) Gs = Hw(us, ss, ws), Tw(us, ss, ws, Gs)
    }

    function zw(ss, ws) {
      let Gs = Dw(ss, ss.nodes());
      Gs = Gs.slice(0, Gs.length - 1), Gs.forEach((Gs => function(ss, ws, Gs) {
        let us = ss.node(Gs).parent,
          ns = ss.edge(Gs, us);
        ns.cutvalue = Ow(ss, ws, Gs)
      }(ss, ws, Gs)))
    }

    function Ow(ss, ws, Gs) {
      let us = ss.node(Gs).parent,
        ns = !0,
        cs = ws.edge(Gs, us),
        Es = 0;
      cs || (ns = !1, cs = ws.edge(us, Gs)), Es = cs.weight;
      let Ks = ws.nodeEdges(Gs);
      return Ks && Ks.forEach((cs => {
        let Ks = cs.v === Gs,
          bs = Ks ? cs.w : cs.v;
        if (bs !== us) {
          let us = Ks === ns,
            os = ws.edge(cs).weight;
          if (Es += us ? os : -os, function(ss, ws, Gs) {
              return ss.hasEdge(ws, Gs)
            }(ss, Gs, bs)) {
            let ws = ss.edge(Gs, bs).cutvalue;
            Es += us ? -ws : ws
          }
        }
      })), Es
    }

    function Iw(ss, ws) {
      arguments.length < 2 && (ws = ss.nodes()[0]), ew(ss, {}, 1, ws)
    }

    function ew(ss, ws, Gs, us, ns) {
      let cs = Gs,
        Es = ss.node(us);
      ws[us] = !0;
      let Ks = ss.neighbors(us);
      return Ks && Ks.forEach((ns => {
        Object.hasOwn(ws, ns) || (Gs = ew(ss, ws, Gs, ns, us))
      })), Es.low = cs, Es.lim = Gs++, ns ? Es.parent = ns : delete Es.parent, Gs
    }

    function Bw(ss) {
      return ss.edges().find((ws => ss.edge(ws).cutvalue < 0))
    }

    function Hw(ss, ws, Gs) {
      let us = Gs.v,
        ns = Gs.w;
      ws.hasEdge(us, ns) || (us = Gs.w, ns = Gs.v);
      let cs = ss.node(us),
        Es = ss.node(ns),
        Ks = cs,
        bs = !1;
      return cs.lim > Es.lim && (Ks = Es, bs = !0), ws.edges().filter((ws => bs === hw(ss, ss.node(ws.v), Ks) && bs !== hw(ss, ss.node(ws.w), Ks))).reduce(((ss, Gs) => Mw(ws, Gs) < Mw(ws, ss) ? Gs : ss))
    }

    function Tw(ss, ws, Gs, us) {
      let ns = Gs.v,
        cs = Gs.w;
      ss.removeEdge(ns, cs), ss.setEdge(us.v, us.w, {}), Iw(ss), zw(ss, ws),
        function(ss, ws) {
          let Gs = ss.nodes().find((ws => !ss.node(ws).parent));
          if (!Gs) return;
          let us = rw(ss, [Gs]);
          us = us.slice(1), us.forEach((Gs => {
            let us = ss.node(Gs).parent,
              ns = ws.edge(Gs, us),
              cs = !1;
            ns || (ns = ws.edge(us, Gs), cs = !0), ws.node(Gs).rank = ws.node(us).rank + (cs ? ns.minlen : -ns.minlen)
          }))
        }(ss, ws)
    }

    function hw(ss, ws, Gs) {
      return Gs.low <= ws.lim && ws.lim <= Gs.lim
    }
    Fw.initLowLimValues = Iw, Fw.initCutValues = zw, Fw.calcCutValue = Ow, Fw.leaveEdge = Bw, Fw.enterEdge = Hw, Fw.exchangeEdges = Tw;
    var Sw = function(ss) {
      let ws = ss.graph().ranker;
      if ("function" == typeof ws) return ws(ss);
      switch (ws) {
        case "network-simplex":
        default:
          Rw(ss);
          break;
        case "tight-tree":
          ! function(ss) {
            Qw(ss), lw(ss)
          }(ss);
          break;
        case "longest-path":
          tw(ss);
        case "none":
      }
    };
    var tw = Qw;

    function Rw(ss) {
      yw(ss)
    }
    var Ww = function(ss) {
      let ws = function(ss) {
          let ws = {},
            Gs = 0;

          function us(ns) {
            let cs = Gs;
            ss.children(ns).forEach(us), ws[ns] = {
              low: cs,
              lim: Gs++
            }
          }
          return ss.children(Ew).forEach(us), ws
        }(ss),
        Gs = ss.graph();
      if (!Array.isArray(Gs.dummyChains)) return;
      Gs.dummyChains.forEach((Gs => {
        let us = ss.node(Gs),
          ns = us.edgeObj,
          cs = function(ss, ws, Gs, us) {
            let ns, cs = [],
              Es = [],
              Ks = Math.min(ws[Gs].low, ws[us].low),
              bs = Math.max(ws[Gs].lim, ws[us].lim);
            ns = Gs;
            do {
              ns = ss.parent(ns), cs.push(ns)
            } while (ns && (ws[ns].low > Ks || bs > ws[ns].lim));
            let os = ns,
              Zs = us;
            for (;
              (Zs = ss.parent(Zs)) !== os;) Es.push(Zs);
            return {
              path: cs.concat(Es.reverse()),
              lca: os
            }
          }(ss, ws, ns.v, ns.w),
          Es = cs.path,
          Ks = cs.lca,
          bs = 0,
          os = Es[bs],
          Zs = !0;
        for (; Gs !== ns.w;) {
          if (us = ss.node(Gs), Zs) {
            for (;
              (os = Es[bs]) !== Ks && ss.node(os).maxRank < us.rank;) bs++;
            os === Ks && (Zs = !1)
          }
          if (!Zs) {
            for (; bs < Es.length - 1 && ss.node(Es[bs + 1]).minRank <= us.rank;) bs++;
            os = Es[bs]
          }
          void 0 !== os && ss.setParent(Gs, os), Gs = ss.successors(Gs)[0]
        }
      }))
    };

    function Vw(ss) {
      let ws = ps(ss, "root", {}, "_root"),
        Gs = function(ss) {
          let ws = {};

          function Gs(us, ns) {
            let cs = ss.children(us);
            cs && cs.length && cs.forEach((ss => Gs(ss, ns + 1))), ws[us] = ns
          }
          return ss.children(Ew).forEach((ss => Gs(ss, 1))), ws
        }(ss),
        us = Object.values(Gs),
        ns = Xs(Math.max, us) - 1,
        cs = 2 * ns + 1;
      ss.graph().nestingRoot = ws, ss.edges().forEach((ws => ss.edge(ws).minlen *= cs));
      let Es = function(ss) {
        return ss.edges().reduce(((ws, Gs) => ws + ss.edge(Gs).weight), 0)
      }(ss) + 1;
      ss.children(Ew).forEach((us => {
        Lw(ss, ws, cs, Es, ns, Gs, us)
      })), ss.graph().nodeRankFactor = cs
    }

    function Lw(ss, ws, Gs, us, ns, cs, Es) {
      var Ks;
      let bs = ss.children(Es);
      if (!bs.length) return void(Es !== ws && ss.setEdge(ws, Es, {
        weight: 0,
        minlen: Gs
      }));
      let os = fs(ss, "_bt"),
        Zs = fs(ss, "_bb"),
        Us = ss.node(Es);
      ss.setParent(os, Es), Us.borderTop = os, ss.setParent(Zs, Es), Us.borderBottom = Zs, bs.forEach((Ks => {
        var bs;
        Lw(ss, ws, Gs, us, ns, cs, Ks);
        let Us = ss.node(Ks),
          Ps = Us.borderTop ? Us.borderTop : Ks,
          xs = Us.borderBottom ? Us.borderBottom : Ks,
          qs = Us.borderTop ? us : 2 * us,
          ks = Ps !== xs ? 1 : ns - (null != (bs = cs[Es]) ? bs : 0) + 1;
        ss.setEdge(os, Ps, {
          weight: qs,
          minlen: ks,
          nestingEdge: !0
        }), ss.setEdge(xs, Zs, {
          weight: qs,
          minlen: ks,
          nestingEdge: !0
        })
      })), ss.parent(Es) || ss.setEdge(ws, os, {
        weight: 0,
        minlen: ns + (null != (Ks = cs[Es]) ? Ks : 0)
      })
    }
    var pw = function(ss) {
      ss.children(Ew).forEach((function ws(Gs) {
        let us = ss.children(Gs),
          ns = ss.node(Gs);
        if (us.length && us.forEach(ws), ns && Object.hasOwn(ns, "minRank")) {
          ns.borderLeft = [], ns.borderRight = [];
          for (let ws = ns.minRank, us = ns.maxRank + 1; ws < us; ++ws) vw(ss, "borderLeft", "_bl", Gs, ns, ws), vw(ss, "borderRight", "_br", Gs, ns, ws)
        }
      }))
    };

    function vw(ss, ws, Gs, us, ns, cs) {
      let Es = {
          width: 0,
          height: 0,
          rank: cs,
          borderType: ws
        },
        Ks = ns[ws][cs - 1],
        bs = ps(ss, "border", Es, Gs);
      ns[ws][cs] = bs, ss.setParent(bs, us), Ks && ss.setEdge(Ks, bs, {
        weight: 1
      })
    }

    function Yw(ss) {
      var ws;
      let Gs = null == (ws = ss.graph().rankdir) ? void 0 : ws.toLowerCase();
      ("bt" === Gs || "rl" === Gs) && function(ss) {
        ss.nodes().forEach((ws => Nw(ss.node(ws)))), ss.edges().forEach((ws => {
          var Gs;
          let us = ss.edge(ws);
          null == (Gs = us.points) || Gs.forEach(Nw), Object.hasOwn(us, "y") && Nw(us)
        }))
      }(ss), ("lr" === Gs || "rl" === Gs) && (function(ss) {
        ss.nodes().forEach((ws => Xw(ss.node(ws)))), ss.edges().forEach((ws => {
          var Gs;
          let us = ss.edge(ws);
          null == (Gs = us.points) || Gs.forEach(Xw), Object.hasOwn(us, "x") && Xw(us)
        }))
      }(ss), aw(ss))
    }

    function aw(ss) {
      ss.nodes().forEach((ws => fw(ss.node(ws)))), ss.edges().forEach((ws => fw(ss.edge(ws))))
    }

    function fw(ss) {
      let ws = ss.width;
      ss.width = ss.height, ss.height = ws
    }

    function Nw(ss) {
      ss.y = -ss.y
    }

    function Xw(ss) {
      let ws = ss.x;
      ss.x = ss.y, ss.y = ws
    }

    function Aw(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Gs = {},
        us = ss.nodes().filter((ws => !ss.children(ws).length)),
        ns = us.map((ws => ss.node(ws).rank)),
        cs = Gw(Xs(Math.max, ns) + 1).map((() => []));
      return us.sort(((ws, Gs) => ss.node(ws).rank - ss.node(Gs).rank)).forEach((function us(ns) {
        if (Gs[ns]) return;
        Gs[ns] = !0;
        let Es = ss.node(ns);
        cs[Es.rank].push(ns);
        let Ks = ss.successors(ns);
        Ks && [...Ks].sort(((Gs, us) => function(Gs, us) {
          let ns = ss.node(Gs),
            cs = ss.node(us);
          return Jw(ws, ns, cs)
        }(Gs, us))).forEach(us)
      })), cs
    }

    function dw(ss, ws) {
      let Gs = 0;
      for (let us = 1; us < ws.length; ++us) Gs += iw(ss, ws[us - 1], ws[us]);
      return Gs
    }

    function iw(ss, ws, Gs) {
      let us = function(ss, ws) {
          return ss.reduce(((ss, Gs, us) => (ss[Gs] = ws[us], ss)), {})
        }(Gs, Gs.map(((ss, ws) => ws))),
        ns = ws.flatMap((ws => {
          let Gs = ss.outEdges(ws);
          return Gs ? Gs.map((ws => ({
            pos: us[ws.w],
            weight: ss.edge(ws).weight
          }))).sort(((ss, ws) => ss.pos - ws.pos)) : []
        })),
        cs = 1;
      for (; cs < Gs.length;) cs <<= 1;
      let Es = 2 * cs - 1;
      cs -= 1;
      let Ks = new Array(Es).fill(0),
        bs = 0;
      return ns.forEach((ss => {
        let ws = ss.pos + cs;
        Ks[ws] += ss.weight;
        let Gs = 0;
        for (; ws > 0;) ws % 2 && (Gs += Ks[ws + 1]), ws = ws - 1 >> 1, Ks[ws] += ss.weight;
        bs += ss.weight * Gs
      })), bs
    }

    function sG(ss, ws) {
      let Gs = {};
      return ss.forEach(((ss, ws) => {
          let us = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ss.v],
            i: ws
          };
          void 0 !== ss.barycenter && (us.barycenter = ss.barycenter, us.weight = ss.weight), Gs[ss.v] = us
        })), ws.edges().forEach((ss => {
          let ws = Gs[ss.v],
            us = Gs[ss.w];
          void 0 !== ws && void 0 !== us && (us.indegree++, ws.out.push(us))
        })),
        function(ss) {
          let ws = [];

          function Gs(ss) {
            return ws => {
              ws.merged || (void 0 === ws.barycenter || void 0 === ss.barycenter || ws.barycenter >= ss.barycenter) && function(ss, ws) {
                let Gs = 0,
                  us = 0;
                ss.weight && (Gs += ss.barycenter * ss.weight, us += ss.weight), ws.weight && (Gs += ws.barycenter * ws.weight, us += ws.weight), ss.vs = ws.vs.concat(ss.vs), ss.barycenter = Gs / us, ss.weight = us, ss.i = Math.min(ws.i, ss.i), ws.merged = !0
              }(ss, ws)
            }
          }

          function us(ws) {
            return Gs => {
              Gs.in.push(ws), 0 === --Gs.indegree && ss.push(Gs)
            }
          }
          for (; ss.length;) {
            let ns = ss.pop();
            ws.push(ns), ns.in.reverse().forEach(Gs(ns)), ns.out.forEach(us(ns))
          }
          return ws.filter((ss => !ss.merged)).map((ss => uw(ss, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Gs).filter((ss => !ss.indegree)))
    }

    function wG(ss, ws, Gs, us, ns) {
      let cs = {},
        Es = null,
        Ks = null,
        bs = ns;
      "boolean" == typeof ws ? (bs = ws, cs = {}) : ws && (cs = ws, Es = null != Gs ? Gs : null, Ks = null != us ? us : null);
      let os = function(ss, ws) {
          let Gs = {
            lhs: [],
            rhs: []
          };
          return ss.forEach((ss => {
            ws(ss) ? Gs.lhs.push(ss) : Gs.rhs.push(ss)
          })), Gs
        }(ss, (ss => Object.hasOwn(ss, "barycenter"))),
        Zs = os.lhs,
        Us = os.rhs.sort(((ss, ws) => ws.i - ss.i)),
        Ps = [],
        xs = 0,
        qs = 0,
        ks = 0;
      Zs.sort(function(ss, ws, Gs) {
        return (us, ns) => {
          if (us.barycenter < ns.barycenter) return -1;
          if (us.barycenter > ns.barycenter) return 1;
          if (ss && ("string" == typeof us.vs[0] || "string" == typeof ns.vs[0])) {
            let Gs = ss.node(us.vs[0]),
              cs = ss.node(ns.vs[0]),
              Es = Jw(ws, Gs, cs);
            if (0 !== Es) return Es
          }
          return Gs ? ns.i - us.i : us.i - ns.i
        }
      }(Ks, Es, !!bs));
      for (let [Ms, ls] of Object.entries(cs)) {
        let ss = Zs.findIndex((ss => ss.vs[0] === Ms));
        Zs.splice(ss + 1, 0, ls)
      }
      ks = GG(Ps, Us, ks), Zs.forEach((ss => {
        ks += ss.vs.length, Ps.push(ss.vs), xs += ss.barycenter * ss.weight, qs += ss.weight, ks = GG(Ps, Us, ks)
      }));
      let Qs = {
        vs: Ps.flat(1)
      };
      return qs && (Qs.barycenter = xs / qs, Qs.weight = qs), Qs
    }

    function GG(ss, ws, Gs) {
      let us;
      for (; ws.length && (us = ws[ws.length - 1]).i <= Gs;) ws.pop(), ss.push(us.vs), Gs++;
      return Gs
    }

    function uG(ss, ws, Gs, us, ns) {
      var cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks;
      let Qs = null,
        Ms = ns;
      "boolean" == typeof us ? (Ms = us, Qs = null) : void 0 !== us && (Qs = us);
      let ls = ss.children(ws),
        Cs = ss.node(ws),
        ms = Cs ? Cs.borderLeft : void 0,
        gs = Cs ? Cs.borderRight : void 0,
        rs = {};
      ms && (ls = ls.filter((ss => ss !== ms && ss !== gs)));
      let Ds = function(ss) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((ws => {
          let Gs = ss.inEdges(ws);
          if (!Gs || !Gs.length) return {
            v: ws
          };
          {
            let us = Gs.reduce(((ws, Gs) => {
              let us = ss.edge(Gs),
                ns = ss.node(Gs.v);
              return {
                sum: ws.sum + us.weight * ns.order,
                weight: ws.weight + us.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: ws,
              barycenter: us.sum / us.weight,
              weight: us.weight
            }
          }
        }))
      }(ss, ls);
      Ds.forEach((ws => {
        if (ss.children(ws.v).length) {
          let {
            result: us
          } = uG(ss, ws.v, Gs, Qs, Ms);
          rs[ws.v] = us, Object.hasOwn(us, "barycenter") && function(ss, ws) {
            void 0 !== ss.barycenter ? (ss.barycenter = (ss.barycenter * ss.weight + ws.barycenter * ws.weight) / (ss.weight + ws.weight), ss.weight += ws.weight) : (ss.barycenter = ws.barycenter, ss.weight = ws.weight)
          }(ws, us)
        }
      }));
      let ys = sG(Ds, Gs);
      ! function(ss, ws) {
        ss.forEach((ss => {
          ss.vs = ss.vs.flatMap((ss => ws[ss] ? ws[ss].vs : ss))
        }))
      }(ys, rs);
      let Fs = {},
        zs = !1;
      for (let Is = 0; Is < ys.length; Is++)
        for (let ws = Is + 1; ws < ys.length; ws++)
          if (ys[Is] && ys[ws] && null != (cs = ys[Is]) && cs.barycenter && null != (Es = ys[ws]) && Es.barycenter && (null == (Ks = ys[Is]) ? void 0 : Ks.barycenter) === ys[ws].barycenter) {
            let Gs = null != (os = null == (bs = ys[Is]) ? void 0 : bs.vs[0]) ? os : "",
              us = null != (Us = null == (Zs = ys[ws]) ? void 0 : Zs.vs[0]) ? Us : "",
              ns = ss.node(Gs),
              cs = ss.node(us);
            if ("edge" === ns.dummy && "edge" === cs.dummy && (null == (Ps = ns.edgeObj) ? void 0 : Ps.v) === (null == (xs = cs.edgeObj) ? void 0 : xs.v) && (null == (qs = ns.edgeObj) ? void 0 : qs.w) === (null == (ks = cs.edgeObj) ? void 0 : ks.w)) {
              if (ns.edgeLabel.reversed) {
                Fs[us] = ys[Is], ys.splice(Is, 1), Is--;
                break
              }
              Fs[Gs] = ys[ws], ys.splice(ws, 1), ws--
            } else zs = !0
          } let Os = wG(ys, Fs, Qs, ss, Ms);
      if (ms && gs) {
        Os.vs = [ms, Os.vs, gs].flat(1);
        let ws = ss.predecessors(ms);
        if (ws && ws.length) {
          let Gs = ss.node(ws[0]),
            us = ss.predecessors(gs),
            ns = ss.node(us[0]);
          Object.hasOwn(Os, "barycenter") || (Os.barycenter = 0, Os.weight = 0), Os.barycenter = (Os.barycenter * Os.weight + Gs.order + ns.order) / (Os.weight + 2), Os.weight += 2
        }
      }
      return Object.defineProperty(Os, "result", {
        value: Os,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Os, "usedBias", {
        value: zs,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Os
    }

    function nG(ss, ws, Gs, us) {
      us || (us = ss.nodes());
      let ns = function(ss) {
          let ws;
          for (; ss.hasNode(ws = ww("_root")););
          return ws
        }(ss),
        cs = new Ls({
          compound: !0
        }).setGraph({
          root: ns
        }).setDefaultNodeLabel((ws => ss.node(ws)));
      return us.forEach((us => {
        let Es = ss.node(us),
          Ks = ss.parent(us);
        if (Es.rank === ws || Es.minRank <= ws && ws <= Es.maxRank) {
          cs.setNode(us), cs.setParent(us, Ks || ns);
          let bs = ss[Gs](us);
          bs && bs.forEach((ws => {
            let Gs = ws.v === us ? ws.w : ws.v,
              ns = cs.edge(Gs, us),
              Es = void 0 !== ns ? ns.weight : 0;
            cs.setEdge(Gs, us, {
              weight: ss.edge(ws).weight + Es
            })
          })), Object.hasOwn(Es, "minRank") && cs.setNode(us, {
            borderLeft: Es.borderLeft[ws],
            borderRight: Es.borderRight[ws]
          })
        }
      })), cs
    }

    function cG(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof ws.customOrder) return void ws.customOrder(ss, cG);
      let us = As(ss),
        ns = EG(ss, Gw(1, us + 1), "inEdges"),
        cs = EG(ss, Gw(us - 1, -1, -1), "outEdges"),
        Es = Aw(ss, Gs);
      if (KG(ss, Es), ws.disableOptimalOrderHeuristic) return;
      let Ks, bs = Number.POSITIVE_INFINITY,
        os = ws.constraints || [];
      for (let Zs = 0, Us = 0; Us < 4; ++Zs, ++Us) {
        JG(Zs % 2 ? ns : cs, Zs % 4 >= 2, os, Gs), Es = as(ss);
        let ws = dw(ss, Es);
        ws < bs ? (Us = 0, Ks = Object.assign({}, Es), bs = ws) : ws === bs && (Ks = structuredClone(Es))
      }
      KG(ss, Ks)
    }

    function EG(ss, ws, Gs) {
      let us = new Map,
        ns = (ss, ws) => {
          us.has(ss) || us.set(ss, []), us.get(ss).push(ws)
        };
      for (let cs of ss.nodes()) {
        let ws = ss.node(cs);
        if ("number" == typeof ws.rank && ns(ws.rank, cs), "number" == typeof ws.minRank && "number" == typeof ws.maxRank)
          for (let ss = ws.minRank; ss <= ws.maxRank; ss++) ss !== ws.rank && ns(ss, cs)
      }
      return ws.map((function(ws) {
        return nG(ss, ws, Gs, us.get(ws) || [])
      }))
    }

    function JG(ss, ws, Gs, us) {
      let ns = !0,
        cs = new Ls;
      ss.forEach((function(ss) {
        Gs.forEach((ss => cs.setEdge(ss.left, ss.right)));
        let Es = ss.graph().root,
          {
            result: Ks,
            usedBias: bs
          } = uG(ss, Es, cs, us, ns);
        ws && bs && (ns = !ns), Ks.vs.forEach(((ws, Gs) => ss.node(ws).order = Gs)),
          function(ss, ws, Gs) {
            let us, ns = {};
            Gs.forEach((Gs => {
              let cs, Es, Ks = ss.parent(Gs);
              for (; Ks;) {
                if (cs = ss.parent(Ks), cs ? (Es = ns[cs], ns[cs] = Ks) : (Es = us, us = Ks), Es && Es !== Ks) return void ws.setEdge(Es, Ks);
                Ks = cs
              }
            }))
          }(ss, cs, Ks.vs)
      }))
    }

    function KG(ss, ws) {
      Object.values(ws).forEach((ws => ws.forEach(((ws, Gs) => ss.node(ws).order = Gs))))
    }

    function jG(ss, ws, Gs) {
      if (ws > Gs) {
        let ss = ws;
        ws = Gs, Gs = ss
      }
      let us = ss[ws];
      us || (ss[ws] = us = {}), us[Gs] = !0
    }

    function bG(ss, ws, Gs) {
      if (ws > Gs) {
        let ss = ws;
        ws = Gs, Gs = ss
      }
      let us = ss[ws];
      return void 0 !== us && Object.hasOwn(us, Gs)
    }

    function oG(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        cs = {},
        Es = function(ss, ws, Gs, us) {
          let ns = new Ls,
            cs = ss.graph(),
            Es = function(ss, ws, Gs) {
              return (us, ns, cs) => {
                let Es, Ks = us.node(ns),
                  bs = us.node(cs),
                  os = 0;
                if (os += Ks.width / 2, Object.hasOwn(Ks, "labelpos")) switch (Ks.labelpos.toLowerCase()) {
                  case "l":
                    Es = -Ks.width / 2;
                    break;
                  case "r":
                    Es = Ks.width / 2
                }
                if (Es && (os += Gs ? Es : -Es), Es = void 0, os += (Ks.dummy ? ws : ss) / 2, os += (bs.dummy ? ws : ss) / 2, os += bs.width / 2, Object.hasOwn(bs, "labelpos")) switch (bs.labelpos.toLowerCase()) {
                  case "l":
                    Es = bs.width / 2;
                    break;
                  case "r":
                    Es = -bs.width / 2
                }
                return Es && (os += Gs ? Es : -Es), os
              }
            }(cs.nodesep, cs.edgesep, us);
          return ws.forEach((ws => {
            let us;
            ws.forEach((ws => {
              let cs = Gs[ws];
              if (void 0 !== cs) {
                if (ns.setNode(cs), void 0 !== us) {
                  let Ks = Gs[us];
                  if (void 0 !== Ks) {
                    let Gs = ns.edge(Ks, cs);
                    ns.setEdge(Ks, cs, Math.max(Es(ss, ws, us), Gs || 0))
                  }
                }
                us = ws
              }
            }))
          })), ns
        }(ss, ws, Gs, ns),
        Ks = ns ? "borderLeft" : "borderRight";

      function bs(ss, ws) {
        let Gs = Es.nodes().slice(),
          us = {},
          ns = Gs.pop();
        for (; ns;) {
          if (us[ns]) ss(ns);
          else {
            us[ns] = !0, Gs.push(ns);
            for (let ss of ws(ns)) Gs.push(ss)
          }
          ns = Gs.pop()
        }
      }
      return bs((function(ss) {
        let ws = Es.inEdges(ss);
        cs[ss] = ws ? ws.reduce(((ss, ws) => {
          var Gs;
          let us = null != (Gs = cs[ws.v]) ? Gs : 0,
            ns = Es.edge(ws);
          return Math.max(ss, us + (void 0 !== ns ? ns : 0))
        }), 0) : 0
      }), (function(ss) {
        return Es.predecessors(ss) || []
      })), bs((function(ws) {
        let Gs = Es.outEdges(ws),
          us = Number.POSITIVE_INFINITY;
        Gs && (us = Gs.reduce(((ss, ws) => {
          let Gs = cs[ws.w],
            us = Es.edge(ws);
          return Math.min(ss, (void 0 !== Gs ? Gs : 0) - (void 0 !== us ? us : 0))
        }), Number.POSITIVE_INFINITY));
        let ns = ss.node(ws);
        us !== Number.POSITIVE_INFINITY && ns.borderType !== Ks && (cs[ws] = Math.max(void 0 !== cs[ws] ? cs[ws] : 0, us))
      }), (function(ss) {
        return Es.successors(ss) || []
      })), Object.keys(us).forEach((ss => {
        var ws;
        let us = Gs[ss];
        void 0 !== us && (cs[ss] = null != (ws = cs[us]) ? ws : 0)
      })), cs
    }

    function ZG(ss, ws) {
      let Gs, us = as(ss),
        ns = Object.assign(function(ss, ws) {
          let Gs = {};
          return ws.length && ws.reduce((function(ws, us) {
            let ns = 0,
              cs = 0,
              Es = ws.length,
              Ks = us[us.length - 1];
            return us.forEach(((ws, bs) => {
              let os = function(ss, ws) {
                  if (ss.node(ws).dummy) {
                    let Gs = ss.predecessors(ws);
                    if (Gs) return Gs.find((ws => ss.node(ws).dummy))
                  }
                }(ss, ws),
                Zs = os ? ss.node(os).order : Es;
              (os || ws === Ks) && (us.slice(cs, bs + 1).forEach((ws => {
                let us = ss.predecessors(ws);
                us && us.forEach((us => {
                  let cs = ss.node(us),
                    Es = cs.order;
                  (Es < ns || Zs < Es) && (!cs.dummy || !ss.node(ws).dummy) && jG(Gs, us, ws)
                }))
              })), cs = bs + 1, ns = Zs)
            })), us
          })), Gs
        }(ss, us), function(ss, ws) {
          let Gs = {};

          function us(ws, us, ns, cs, Es) {
            Gw(us, ns).forEach((us => {
              let ns = ws[us];
              if (void 0 !== ns && ss.node(ns).dummy) {
                let ws = ss.predecessors(ns);
                ws && ws.forEach((ws => {
                  if (void 0 === ws) return;
                  let us = ss.node(ws);
                  us.dummy && (us.order < cs || us.order > Es) && jG(Gs, ws, ns)
                }))
              }
            }))
          }
          return ws.length && ws.reduce((function(ws, Gs) {
            let ns = -1,
              cs = -1,
              Es = 0;
            return Gs.forEach(((Ks, bs) => {
              if ("border" === ss.node(Ks).dummy) {
                let ws = ss.predecessors(Ks);
                if (ws && ws.length) {
                  let Ks = ws[0];
                  if (void 0 === Ks) return;
                  cs = ss.node(Ks).order, us(Gs, Es, bs, ns, cs), Es = bs, ns = cs
                }
              }
              us(Gs, Es, Gs.length, cs, ws.length)
            })), Gs
          })), Gs
        }(ss, us)),
        cs = {};
      ["u", "d"].forEach((Es => {
        Gs = "u" === Es ? us : Object.values(us).reverse(), ["l", "r"].forEach((us => {
          "r" === us && (Gs = Gs.map((ss => Object.values(ss).reverse())));
          let Ks = function(ss, ws, Gs, us, ns) {
              let cs = {},
                Es = {},
                Ks = {};
              return ws.forEach((ss => {
                ss.forEach(((ss, ws) => {
                  cs[ss] = ss, Es[ss] = ss, Ks[ss] = ws
                }))
              })), ws.forEach((ws => {
                let bs = -1,
                  os = -1,
                  Zs = !1,
                  Us = ws,
                  Ps = ws.findIndex((ws => (null == ns ? void 0 : ns.includes(ws)) || UG(ws, ss, ns)));
                Ps > 0 && (Us = [ws[Ps], ...ws.slice(0, Ps), ...ws.slice(Ps + 1)], Zs = !0), Us.forEach((ws => {
                  var Us;
                  let Ps = us(ws);
                  if (Ps && Ps.length) {
                    null != ns && ns.includes(ws) && (Ps = Ps.filter((ws => UG(ws, ss, ns))));
                    let us = Ps.sort(((ss, ws) => {
                        let Gs = Ks[ss],
                          us = Ks[ws];
                        return (void 0 !== Gs ? Gs : 0) - (void 0 !== us ? us : 0)
                      })),
                      xs = (us.length - 1) / 2;
                    for (let ss = Math.floor(xs), ns = Math.ceil(xs); ss <= ns; ++ss) {
                      let ns = us[ss];
                      if (void 0 === ns) continue;
                      let Ps = Ks[ns];
                      if (void 0 !== Ps && Es[ws] === ws && bs < Ps && Ks[ns] !== os && !bG(Gs, ws, ns)) {
                        let ss = cs[ns];
                        void 0 !== ss && (Es[ns] = ws, Es[ws] = cs[ws] = ss, bs = Ps, Zs && (bs = -1, os = null != (Us = Ks[ns]) ? Us : -1, Zs = !1))
                      }
                    }
                  }
                }))
              })), {
                root: cs,
                align: Es
              }
            }(ss, Gs, ns, (ws => ("u" === Es ? ss.predecessors(ws) : ss.successors(ws)) || []), ws),
            bs = oG(ss, Gs, Ks.root, Ks.align, "r" === us);
          "r" === us && (bs = nw(bs, (ss => -ss))), cs[Es + us] = bs
        }))
      }));
      let Es = function(ss, ws) {
        return Object.values(ws).reduce(((ws, Gs) => {
          let us = Number.NEGATIVE_INFINITY,
            ns = Number.POSITIVE_INFINITY;
          Object.entries(Gs).forEach((ws => {
            let [Gs, cs] = ws, Es = function(ss, ws) {
              return ss.node(ws).width
            }(ss, Gs) / 2;
            us = Math.max(cs + Es, us), ns = Math.min(cs - Es, ns)
          }));
          let cs = us - ns;
          return cs < ws[0] && (ws = [cs, Gs]), ws
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ss, cs);
      return function(ss, ws) {
          let Gs = Object.values(ws),
            us = Xs(Math.min, Gs),
            ns = Xs(Math.max, Gs);
          ["u", "d"].forEach((Gs => {
            ["l", "r"].forEach((cs => {
              let Es = Gs + cs,
                Ks = ss[Es];
              if (!Ks || Ks === ws) return;
              let bs = Object.values(Ks),
                os = us - Xs(Math.min, bs);
              "l" !== cs && (os = ns - Xs(Math.max, bs)), os && (ss[Es] = nw(Ks, (ss => ss + os)))
            }))
          }))
        }(cs, Es),
        function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Gs = ss.ul;
          return Gs ? nw(Gs, ((Gs, us) => {
            var ns, cs;
            if (ws) {
              let Gs = ws.toLowerCase(),
                ns = ss[Gs];
              if (ns && void 0 !== ns[us]) return ns[us]
            }
            let Es = Object.values(ss).map((ss => {
              let ws = ss[us];
              return void 0 !== ws ? ws : 0
            })).sort(((ss, ws) => ss - ws));
            return ((null != (ns = Es[1]) ? ns : 0) + (null != (cs = Es[2]) ? cs : 0)) / 2
          })) : {}
        }(cs, ss.graph().align)
    }

    function UG(ss, ws, Gs) {
      var us;
      if (!Gs) return !1;
      let ns = null == (us = ws.node(ss)) ? void 0 : us.edgeObj;
      if (!ns || ws.node(ss).edgeLabel.reversed) return !1;
      let cs = Gs.indexOf(null == ns ? void 0 : ns.v),
        Es = Gs.indexOf(null == ns ? void 0 : ns.w);
      return -1 !== cs && -1 !== Es && cs === (Es + 1) % Gs.length || cs === (Es - 1) % Gs.length
    }

    function PG(ss, ws) {
      (function(ss) {
        let ws = as(ss),
          Gs = ss.graph(),
          us = Gs.ranksep,
          ns = Gs.rankalign,
          cs = 0;
        ws.forEach((ws => {
          let Gs = ws.reduce(((ws, Gs) => {
            var us;
            let ns = null != (us = ss.node(Gs).height) ? us : 0;
            return ws > ns ? ws : ns
          }), 0);
          ws.forEach((ws => {
            let us = ss.node(ws);
            us.y = "top" === ns ? cs + us.height / 2 : "bottom" === ns ? cs + Gs - us.height / 2 : cs + Gs / 2
          })), cs += Gs + us
        }))
      })(ss = vs(ss)), Object.entries(ZG(ss, ws)).forEach((ws => {
        let [Gs, us] = ws;
        return ss.node(Gs).x = us
      }))
    }
    var xG = new WeakMap;

    function qG(ss) {
      return QG(ss, is, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ss
    }

    function kG(ss, ws, Gs) {
      let us = ws;
      for (; void 0 !== us;) {
        let ws = ss.parent(us);
        if (ws === Gs) return us;
        us = ws
      }
    }

    function QG(ss, ws, Gs) {
      var us;
      let ns = ss.nodes().filter((ws => ss.children(ws).length)),
        cs = {};
      ns.forEach((us => {
        let ns = ss.node(us);
        if (ns && ns.rankdir) {
          let Es = new Ls({
            multigraph: !0,
            compound: !0
          });
          Es.setGraph({
            rankdir: ns.rankdir
          });
          let Ks = ss.children(us);
          Ks.forEach((ws => {
            let Gs = {
              ...ss.node(ws)
            };
            Es.setNode(ws, Gs);
            let ns = ss.parent(ws);
            ns && ns !== us && Ks.includes(ns) && Es.setParent(ws, ns)
          }));
          let bs = new Set;
          ss.edges().forEach((ws => {
            let Gs = kG(ss, ws.v, us),
              ns = kG(ss, ws.w, us);
            if (Gs && ns && Gs !== ns) {
              let us = `${Gs}\0${ns}`;
              bs.has(us) || (bs.add(us), Es.setEdge(Gs, ns, {
                ...ss.edge(ws)
              }))
            }
          })), QG(Es, ws, Gs);
          let os = OG(Es);
          MG(os, ws, Gs, null), lG(Es, os);
          let Zs = 1 / 0,
            Us = 1 / 0,
            Ps = -1 / 0,
            xs = -1 / 0;
          Es.nodes().forEach((ss => {
            if (ss === us) return;
            let ws = Es.node(ss);
            ws && "number" == typeof ws.x && "number" == typeof ws.y && "number" == typeof ws.width && "number" == typeof ws.height && (Zs = Math.min(Zs, ws.x - ws.width / 2), Ps = Math.max(Ps, ws.x + ws.width / 2), Us = Math.min(Us, ws.y - ws.height / 2), xs = Math.max(xs, ws.y + ws.height / 2))
          })), (!isFinite(Zs) || !isFinite(Us) || !isFinite(Ps) || !isFinite(xs)) && (Zs = Us = 0, Ps = xs = 0);
          let qs = Ps - Zs,
            ks = xs - Us;
          cs[us] = {
            minX: Zs,
            Cw: Us,
            maxX: Ps,
            mw: xs,
            width: qs,
            height: ks,
            offsetX: Zs,
            offsetY: Us
          }, ns._dagreClusterSubgraph = Es
        }
      }));
      let Es = [],
        Ks = new Map;
      ns.forEach((ws => {
        let Gs = ss.node(ws);
        Gs && Gs.rankdir && cs[ws] && Ks.set(ws, (ss.children(ws) || []).filter((ss => ss !== ws)))
      }));
      let bs = new Set([...Ks.values()].flat()),
        os = new Map;
      Ks.forEach(((ws, Gs) => {
        bs.has(Gs) || os.set(Gs, (ws => {
          let Gs = [],
            us = (ss.children(ws) || []).filter((ss => ss !== ws));
          for (; us.length > 0;) {
            let ws = us.shift();
            Gs.push(ws), (ss.children(ws) || []).filter((ss => ss !== ws)).forEach((ss => us.push(ss)))
          }
          return Gs
        })(Gs))
      }));
      let Zs = new Set([...os.values()].flat()),
        Us = ss => {
          for (let [ws, Gs] of os)
            if (Gs.includes(ss)) return ws;
          return ss
        },
        Ps = [];
      ss.edges().forEach((ws => {
        (Zs.has(ws.v) || Zs.has(ws.w)) && Ps.push({
          edge: ws,
          label: ss.edge(ws)
        })
      }));
      let xs = new Map;
      Zs.forEach((ws => {
        let Gs = ss.parent(ws);
        xs.set(ws, "string" == typeof Gs ? Gs : void 0)
      })), os.forEach(((ws, Gs) => {
        let us = ss.node(Gs),
          ns = [];
        ws.forEach((ws => {
          let Gs = ss.node(ws);
          Gs && (ns.push({
            id: ws,
            node: Gs,
            parent: xs.get(ws)
          }), ss.removeNode(ws))
        }));
        let Ks = Ps.filter((ss => {
            let {
              edge: Gs
            } = ss;
            return ws.includes(Gs.v) || ws.includes(Gs.w)
          })),
          bs = cs[Gs];
        us && (Es.push({
          clusterId: Gs,
          subgraph: us._dagreClusterSubgraph,
          bounds: bs,
          children: ws,
          removedNodes: ns,
          removedEdges: Ks
        }), us.width = bs.width, us.height = bs.height)
      }));
      let qs = new Set;
      Ps.forEach((ws => {
        let {
          edge: Gs,
          label: us
        } = ws, ns = Us(Gs.v), cs = Us(Gs.w);
        if (ns !== cs && ss.hasNode(ns) && ss.hasNode(cs)) {
          let ws = `${ns}\0${cs}`;
          qs.has(ws) || (qs.add(ws), ss.setEdge(ns, cs, {
            ...us,
            width: 0,
            height: 0
          }))
        }
      }));
      let ks = OG(ss),
        Qs = MG(ks, ws, Gs, null != (us = xG.get(ss)) ? us : null);
      xG.set(ss, Qs), lG(ss, ks), qs.forEach((ws => {
        let Gs = ws.indexOf("\0"),
          us = ws.slice(0, Gs),
          ns = ws.slice(Gs + 1);
        ss.hasEdge(us, ns) && ss.removeEdge(us, ns)
      })), Es.forEach((ws => {
        let {
          clusterId: Gs,
          subgraph: us,
          bounds: ns,
          removedNodes: cs,
          removedEdges: Es
        } = ws;
        var Ks, bs;
        let os = ss.node(Gs),
          Zs = null != (Ks = null == os ? void 0 : os.x) ? Ks : 0,
          Us = null != (bs = null == os ? void 0 : os.y) ? bs : 0,
          Ps = (ns.minX + ns.maxX) / 2,
          xs = (ns.Cw + ns.mw) / 2;
        cs.forEach((ws => {
          let {
            id: Gs,
            node: us,
            parent: ns
          } = ws;
          ss.setNode(Gs, us), void 0 !== ns && ss.setParent(Gs, ns)
        })), Es.forEach((ws => {
          let {
            edge: Gs,
            label: us
          } = ws;
          ss.setEdge(Gs, us)
        })), us.nodes().forEach((ws => {
          if (ws === Gs) return;
          let ns = us.node(ws),
            cs = ss.node(ws);
          cs && ns && "number" == typeof ns.x && "number" == typeof ns.y && (cs.x = Zs + (ns.x - Ps), cs.y = Us + (ns.y - xs))
        })), delete os._dagreClusterSubgraph
      })), ns.forEach((ws => {
        var Gs, us;
        let ns = ss.node(ws),
          Es = cs[ws];
        if (ns && ns.rankdir && ns._dagreClusterSubgraph && Es) {
          let cs = ns._dagreClusterSubgraph,
            Ks = null != (Gs = ns.x) ? Gs : 0,
            bs = null != (us = ns.y) ? us : 0,
            os = (Es.minX + Es.maxX) / 2,
            Zs = (Es.Cw + Es.mw) / 2;
          cs.nodes().forEach((Gs => {
            if (Gs === ws) return;
            let us = cs.node(Gs),
              ns = ss.node(Gs);
            if (ns && us && "number" == typeof us.x && "number" == typeof us.y) {
              let ss = us.x - os,
                ws = us.y - Zs;
              ns.x = Ks + ss, ns.y = bs + ws
            }
          })), delete ns._dagreClusterSubgraph
        }
      }))
    }

    function MG(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var ns, cs;
      let Es = !1 !== (null == Gs ? void 0 : Gs.useDynamic),
        Ks = Es && null != (ns = null == us ? void 0 : us.graph) ? ns : null,
        bs = Es && null != (cs = null == us ? void 0 : us.rawNodes) ? cs : null;
      ws("    makeSpaceForEdgeLabels", (() => function(ss) {
        let ws = ss.graph();
        ws.ranksep /= 2, ss.edges().forEach((Gs => {
          var us;
          let ns = ss.edge(Gs);
          ns.minlen *= 2, "c" !== (null != (us = ns.labelpos) ? us : "r").toLowerCase() && ("TB" === ws.rankdir || "BT" === ws.rankdir ? ns.width += ns.labeloffset : ns.height += ns.labeloffset)
        }))
      }(ss))), ws("    removeSelfEdges", (() => function(ss) {
        ss.edges().forEach((ws => {
          if (ws.v === ws.w) {
            let Gs = ss.node(ws.v);
            Gs.selfEdges || (Gs.selfEdges = []), Gs.selfEdges.push({
              e: ws,
              label: ss.edge(ws)
            }), ss.removeEdge(ws)
          }
        }))
      }(ss))), ws("    acyclic", (() => qw(ss, Ks))), ws("    nestingGraph.run", (() => Vw(ss))), ws("    rank", (() => Sw(vs(ss)))), ws("    injectEdgeLabelProxies", (() => function(ss) {
        ss.edges().forEach((ws => {
          let Gs = ss.edge(ws);
          if (Gs.width && Gs.height) {
            let Gs = ss.node(ws.v),
              us = {
                rank: (ss.node(ws.w).rank - Gs.rank) / 2 + Gs.rank,
                e: ws
              };
            ps(ss, "edge-proxy", us, "_ep")
          }
        }))
      }(ss))), ws("    removeEmptyRanks", (() => function(ss) {
        let ws = ss.nodes().map((ws => ss.node(ws).rank)).filter((ss => void 0 !== ss)),
          Gs = Xs(Math.min, ws),
          us = [];
        ss.nodes().forEach((ws => {
          let ns = ss.node(ws).rank - Gs;
          us[ns] || (us[ns] = []), us[ns].push(ws)
        }));
        let ns = 0,
          cs = ss.graph().nodeRankFactor;
        Array.from(us).forEach(((ws, Gs) => {
          void 0 === ws && Gs % cs !== 0 ? --ns : void 0 !== ws && ns && ws.forEach((ws => ss.node(ws).rank += ns))
        }))
      }(ss))), ws("    nestingGraph.cleanup", (() => function(ss) {
        let ws = ss.graph();
        ss.removeNode(ws.nestingRoot), delete ws.nestingRoot, ss.edges().forEach((ws => {
          ss.edge(ws).nestingEdge && ss.removeEdge(ws)
        }))
      }(ss))), ws("    normalizeRanks", (() => function(ss) {
        let ws = ss.nodes().map((ws => {
            let Gs = ss.node(ws).rank;
            return void 0 === Gs ? Number.MAX_VALUE : Gs
          })),
          Gs = Xs(Math.min, ws);
        ss.nodes().forEach((ws => {
          let us = ss.node(ws);
          Object.hasOwn(us, "rank") && (us.rank -= Gs)
        }))
      }(ss))), ws("    assignRankMinMax", (() => function(ss) {
        let ws = 0;
        ss.nodes().forEach((Gs => {
          let us = ss.node(Gs);
          us.borderTop && (us.minRank = ss.node(us.borderTop).rank, us.maxRank = ss.node(us.borderBottom).rank, ws = Math.max(ws, us.maxRank))
        })), ss.graph().maxRank = ws
      }(ss))), ws("    removeEdgeLabelProxies", (() => function(ss) {
        ss.nodes().forEach((ws => {
          let Gs = ss.node(ws);
          if ("edge-proxy" === Gs.dummy) {
            let us = Gs;
            ss.edge(us.e).labelRank = Gs.rank, ss.removeNode(ws)
          }
        }))
      }(ss))), ws("    normalize.run", (() => kw(ss))), ws("    parentDummyChains", (() => Ww(ss))), ws("    addBorderSegments", (() => pw(ss))), ws("    order", (() => cG(ss, Gs, bs))), ws("    insertSelfEdges", (() => function(ss) {
        as(ss).forEach((ws => {
          let Gs = 0;
          ws.forEach(((ws, us) => {
            let ns = ss.node(ws);
            "number" != typeof ns.rank && (ns.rank = 0), ns.order = us + Gs, (ns.selfEdges || []).forEach((ws => {
              ps(ss, "selfedge", {
                width: ws.label.width,
                height: ws.label.height,
                rank: ns.rank,
                order: us + ++Gs,
                e: ws.e,
                edgeLabel: ws.label
              }, "_se"), (!Array.isArray(ws.label.points) || 7 !== ws.label.points.length) && (ws.label.points = [{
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
            })), delete ns.selfEdges
          }))
        }))
      }(ss))), ws("    adjustCoordinateSystem", (() => function(ss) {
        var ws;
        let Gs = null == (ws = ss.graph().rankdir) ? void 0 : ws.toLowerCase();
        ("lr" === Gs || "rl" === Gs) && aw(ss)
      }(ss))), ws("    position", (() => PG(ss, Gs.corePath))), ws("    positionSelfEdges", (() => function(ss) {
        ss.nodes().forEach((ws => {
          let Gs = ss.node(ws),
            us = ss => "number" == typeof ss && isFinite(ss);
          if ("selfedge" === Gs.dummy) {
            let ns = Gs,
              cs = ss.node(ns.e.v),
              Es = us(null == cs ? void 0 : cs.x) ? cs.x : 0,
              Ks = us(null == cs ? void 0 : cs.y) ? cs.y : 0,
              bs = us(null == cs ? void 0 : cs.width) ? cs.width : 0,
              os = us(null == cs ? void 0 : cs.height) ? cs.height : 0,
              Zs = us(Gs.x) ? Gs.x : Es,
              Us = us(Gs.y) ? Gs.y : Ks,
              Ps = bs / 2,
              xs = os / 2;
            ns.edgeLabel.points = [{
              x: Zs + Ps,
              y: Us - xs
            }, {
              x: Zs + Ps,
              y: Us - xs
            }, {
              x: Zs,
              y: Us
            }, {
              x: Zs - Ps,
              y: Us + xs
            }, {
              x: Zs - Ps,
              y: Us + xs
            }, {
              x: Zs,
              y: Us
            }, {
              x: Zs,
              y: Us
            }], ns.edgeLabel.x = Zs, ns.edgeLabel.y = Us, ss.setEdge(ns.e, ns.edgeLabel), ss.removeNode(ws)
          } else Gs && Array.isArray(Gs.selfEdges) && Gs.selfEdges.forEach((ss => {
            if (!Array.isArray(ss.label.points) || 7 !== ss.label.points.length) {
              let ws = us(Gs.x) ? Gs.x : 0,
                ns = us(Gs.y) ? Gs.y : 0,
                cs = (us(Gs.width) ? Gs.width : 0) / 2,
                Es = (us(Gs.height) ? Gs.height : 0) / 2;
              ss.label.points = [{
                x: ws + cs,
                y: ns - Es
              }, {
                x: ws + cs,
                y: ns - Es
              }, {
                x: ws,
                y: ns
              }, {
                x: ws - cs,
                y: ns + Es
              }, {
                x: ws - cs,
                y: ns + Es
              }, {
                x: ws,
                y: ns
              }, {
                x: ws,
                y: ns
              }]
            }
          }))
        }))
      }(ss)));
      let os = JSON.parse(JSON.stringify(ss._nodes));
      return ws("    removeBorderNodes", (() => function(ss) {
        ss.nodes().forEach((ws => {
          if (ss.children(ws).length) {
            let Gs = ss.node(ws),
              us = ss.node(Gs.borderTop),
              ns = ss.node(Gs.borderBottom),
              cs = ss.node(Gs.borderLeft[Gs.borderLeft.length - 1]),
              Es = ss.node(Gs.borderRight[Gs.borderRight.length - 1]);
            Gs.width = Math.abs(Es.x - cs.x), Gs.height = Math.abs(ns.y - us.y), Gs.x = cs.x + Gs.width / 2, Gs.y = us.y + Gs.height / 2
          }
        })), ss.nodes().forEach((ws => {
          "border" === ss.node(ws).dummy && ss.removeNode(ws)
        }))
      }(ss))), ws("    normalize.undo", (() => function(ss) {
        ss.graph().dummyChains.forEach((ws => {
          let Gs, us = ss.node(ws),
            ns = us.edgeLabel;
          for (ss.setEdge(us.edgeObj, ns); us.dummy;) Gs = ss.successors(ws)[0], ss.removeNode(ws), ns.points.push({
            x: us.x,
            y: us.y
          }), "edge-label" === us.dummy && (ns.x = us.x, ns.y = us.y, ns.width = us.width, ns.height = us.height), ws = Gs, us = ss.node(ws)
        }))
      }(ss))), ws("    fixupEdgeLabelCoords", (() => function(ss) {
        ss.edges().forEach((ws => {
          let Gs = ss.edge(ws);
          if (Object.hasOwn(Gs, "x")) switch (("l" === Gs.labelpos || "r" === Gs.labelpos) && (Gs.width -= Gs.labeloffset), Gs.labelpos) {
            case "l":
              Gs.x -= Gs.width / 2 + Gs.labeloffset;
              break;
            case "r":
              Gs.x += Gs.width / 2 + Gs.labeloffset
          }
        }))
      }(ss))), ws("    undoCoordinateSystem", (() => Yw(ss))), ws("    translateGraph", (() => function(ss) {
        let ws = Number.POSITIVE_INFINITY,
          Gs = 0,
          us = Number.POSITIVE_INFINITY,
          ns = 0,
          cs = ss.graph(),
          Es = cs.marginx || 0,
          Ks = cs.marginy || 0;

        function bs(ss) {
          let cs = ss.x,
            Es = ss.y,
            Ks = ss.width,
            bs = ss.height;
          ws = Math.min(ws, cs - Ks / 2), Gs = Math.max(Gs, cs + Ks / 2), us = Math.min(us, Es - bs / 2), ns = Math.max(ns, Es + bs / 2)
        }
        ss.nodes().forEach((ws => bs(ss.node(ws)))), ss.edges().forEach((ws => {
          let Gs = ss.edge(ws);
          Object.hasOwn(Gs, "x") && bs(Gs)
        })), ws -= Es, us -= Ks, ss.nodes().forEach((Gs => {
          let ns = ss.node(Gs);
          ns.x -= ws, ns.y -= us
        })), ss.edges().forEach((Gs => {
          let ns = ss.edge(Gs);
          ns.points.forEach((ss => {
            ss.x -= ws, ss.y -= us
          })), Object.hasOwn(ns, "x") && (ns.x -= ws), Object.hasOwn(ns, "y") && (ns.y -= us)
        })), cs.width = Gs - ws + Es, cs.height = ns - us + Ks
      }(ss))), ws("    assignNodeIntersects", (() => function(ss) {
        ss.edges().forEach((ws => {
          if (ws.v === ws.w) return;
          let Gs, us, ns = ss.edge(ws),
            cs = ss.node(ws.v),
            Es = ss.node(ws.w);
          ns.points ? (Gs = ns.points[0], us = ns.points[ns.points.length - 1]) : (ns.points = [], Gs = Es, us = cs), ns.points.unshift(Ys(cs, Gs)), ns.points.push(Ys(Es, us))
        }))
      }(ss))), ws("    reversePoints", (() => function(ss) {
        ss.edges().forEach((ws => {
          let Gs = ss.edge(ws);
          Gs.reversed && Gs.points.reverse()
        }))
      }(ss))), ws("    acyclic.undo", (() => function(ss) {
        ss.edges().forEach((ws => {
          let Gs = ss.edge(ws);
          if (Gs.reversed) {
            ss.removeEdge(ws);
            let us = Gs.forwardName;
            delete Gs.reversed, delete Gs.forwardName, ss.setEdge(ws.w, ws.v, Gs, us)
          }
        }))
      }(ss))), {
        graph: ss,
        rawNodes: os
      }
    }

    function lG(ss, ws) {
      ss.nodes().forEach((Gs => {
        let us = ss.node(Gs),
          ns = ws.node(Gs);
        us && (us.x = ns.x, us.y = ns.y, us.order = ns.order, us.rank = ns.rank, ws.children(Gs).length && (us.width = ns.width, us.height = ns.height))
      })), ss.edges().forEach((Gs => {
        let us = ss.edge(Gs),
          ns = ws.edge(Gs);
        us.points = ns.points, Object.hasOwn(ns, "x") && (us.x = ns.x, us.y = ns.y)
      })), ss.graph().width = ws.graph().width, ss.graph().height = ws.graph().height
    }
    var CG = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      mG = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      gG = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      rG = ["width", "height", "rank"],
      DG = {
        width: 0,
        height: 0
      },
      yG = ["minlen", "weight", "width", "height", "labeloffset"],
      FG = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      zG = ["labelpos"];

    function OG(ss) {
      let ws = new Ls({
          multigraph: !0,
          compound: !0
        }),
        Gs = eG(ss.graph());
      return ws.setGraph(Object.assign({}, mG, IG(Gs, CG), uw(Gs, gG))), ss.nodes().forEach((Gs => {
        let us = IG(eG(ss.node(Gs)), rG);
        Object.keys(DG).forEach((ss => {
          void 0 === us[ss] && (us[ss] = DG[ss])
        })), ws.setNode(Gs, us);
        let ns = ss.parent(Gs);
        void 0 !== ns && ws.setParent(Gs, ns)
      })), ss.edges().forEach((Gs => {
        let us = eG(ss.edge(Gs));
        ws.setEdge(Gs, Object.assign({}, FG, IG(us, yG), uw(us, zG)))
      })), ws
    }

    function IG(ss, ws) {
      return nw(uw(ss, ws), Number)
    }

    function eG(ss) {
      let ws = {};
      return ss && Object.entries(ss).forEach((ss => {
        let [Gs, us] = ss;
        "string" == typeof Gs && (Gs = Gs.toLowerCase()), ws[Gs] = us
      })), ws
    }

    function BG(ss) {
      let ws = as(ss),
        Gs = new Ls({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ss.nodes().forEach((ws => {
        Gs.setNode(ws, {
          label: ws
        }), Gs.setParent(ws, "layer" + ss.node(ws).rank)
      })), ss.edges().forEach((ss => Gs.setEdge(ss.v, ss.w, {}, ss.name))), ws.forEach(((ss, ws) => {
        let us = "layer" + ws;
        Gs.setNode(us, {
          rank: "same"
        }), ss.reduce(((ss, ws) => (Gs.setEdge(ss, ws, {
          style: "invis"
        }), ws)))
      })), Gs
    }
    var HG = {
        time: ds,
        notime: is
      },
      TG = {
        graphlib: cs,
        version: Kw,
        layout: qG,
        debug: BG,
        util: {
          time: ds,
          notime: is
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);