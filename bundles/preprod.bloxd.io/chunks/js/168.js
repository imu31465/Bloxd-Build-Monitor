/*! For license information please see gzjsf9.168.63875da3.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  10289: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      Graph: () => sk,
      debug: () => qC,
      default: () => rC,
      graphlib: () => Tk,
      layout: () => KC,
      util: () => bC,
      version: () => Te
    });
    var Xk = Object.defineProperty,
      Sk = (kk, ek, Ck) => ((kk, ek, Ck) => ek in kk ? Xk(kk, ek, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ck
      }) : kk[ek] = Ck)(kk, "symbol" != typeof ek ? ek + "" : ek, Ck),
      Tk = {};
    ((kk, ek) => {
      for (var Ck in ek) Xk(kk, Ck, {
        get: ek[Ck],
        enumerable: !0
      })
    })(Tk, {
      Graph: () => sk,
      alg: () => xk
    });
    var wk = Object.defineProperty,
      ik = (kk, ek) => {
        for (var Ck in ek) wk(kk, Ck, {
          get: ek[Ck],
          enumerable: !0
        })
      },
      Gk = class {
        constructor(kk) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, kk && (this._isDirected = !("directed" in kk) || kk.directed, this._isMultigraph = "multigraph" in kk && kk.multigraph, this._isCompound = "compound" in kk && kk.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(kk) {
          return this._label = kk, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(kk) {
          return this._defaultNodeLabelFn = "function" != typeof kk ? () => kk : kk, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((kk => 0 === Object.keys(this._in[kk]).length))
        }
        sinks() {
          return this.nodes().filter((kk => 0 === Object.keys(this._out[kk]).length))
        }
        setNodes(kk, ek) {
          return kk.forEach((kk => {
            void 0 !== ek ? this.setNode(kk, ek) : this.setNode(kk)
          })), this
        }
        setNode(kk, ek) {
          return kk in this._nodes ? (arguments.length > 1 && (this._nodes[kk] = ek), this) : (this._nodes[kk] = arguments.length > 1 ? ek : this._defaultNodeLabelFn(kk), this._isCompound && (this._parent[kk] = "\0", this._children[kk] = {}, this._children["\0"][kk] = !0), this._in[kk] = {}, this._preds[kk] = {}, this._out[kk] = {}, this._sucs[kk] = {}, ++this._nodeCount, this)
        }
        node(kk) {
          return this._nodes[kk]
        }
        hasNode(kk) {
          return kk in this._nodes
        }
        removeNode(kk) {
          if (kk in this._nodes) {
            let ek = kk => this.removeEdge(this._edgeObjs[kk]);
            delete this._nodes[kk], this._isCompound && (this._removeFromParentsChildList(kk), delete this._parent[kk], this.children(kk).forEach((kk => {
              this.setParent(kk)
            })), delete this._children[kk]), Object.keys(this._in[kk]).forEach(ek), delete this._in[kk], delete this._preds[kk], Object.keys(this._out[kk]).forEach(ek), delete this._out[kk], delete this._sucs[kk], --this._nodeCount
          }
          return this
        }
        setParent(kk, ek) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === ek) ek = "\0";
          else {
            for (let Ck = ek += ""; void 0 !== Ck; Ck = this.parent(Ck))
              if (Ck === kk) throw new Error("Setting " + ek + " as parent of " + kk + " would create a cycle");
            this.setNode(ek)
          }
          return this.setNode(kk), this._removeFromParentsChildList(kk), this._parent[kk] = ek, this._children[ek][kk] = !0, this
        }
        parent(kk) {
          if (this._isCompound) {
            let ek = this._parent[kk];
            if ("\0" !== ek) return ek
          }
        }
        children() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let ek = this._children[kk];
            if (ek) return Object.keys(ek)
          } else {
            if ("\0" === kk) return this.nodes();
            if (this.hasNode(kk)) return []
          }
          return []
        }
        predecessors(kk) {
          let ek = this._preds[kk];
          if (ek) return Object.keys(ek)
        }
        successors(kk) {
          let ek = this._sucs[kk];
          if (ek) return Object.keys(ek)
        }
        neighbors(kk) {
          let ek = this.predecessors(kk);
          if (ek) {
            let Ck = new Set(ek),
              Xk = this.successors(kk);
            if (Xk)
              for (let kk of Xk) Ck.add(kk);
            return Array.from(Ck.values())
          }
        }
        isLeaf(kk) {
          var ek;
          let Ck;
          return Ck = this.isDirected() ? this.successors(kk) : this.neighbors(kk), 0 === (null != (ek = null == Ck ? void 0 : Ck.length) ? ek : 0)
        }
        filterNodes(kk) {
          let ek = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          ek.setGraph(this.graph()), Object.entries(this._nodes).forEach((Ck => {
            let [Xk, Sk] = Ck;
            kk(Xk) && ek.setNode(Xk, Sk)
          })), Object.values(this._edgeObjs).forEach((kk => {
            ek.hasNode(kk.v) && ek.hasNode(kk.w) && ek.setEdge(kk, this.edge(kk))
          }));
          let Ck = {},
            Xk = kk => {
              let Sk = this.parent(kk);
              return !Sk || ek.hasNode(Sk) ? (Ck[kk] = Sk, Sk) : Sk in Ck ? Ck[Sk] : Xk(Sk)
            };
          return this._isCompound && ek.nodes().forEach((kk => ek.setParent(kk, Xk(kk)))), ek
        }
        setDefaultEdgeLabel(kk) {
          return this._defaultEdgeLabelFn = "function" != typeof kk ? () => kk : kk, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(kk, ek) {
          return kk.reduce(((kk, Ck) => (void 0 !== ek ? this.setEdge(kk, Ck, ek) : this.setEdge(kk, Ck), Ck))), this
        }
        setEdge(kk, ek, Ck, Xk) {
          let Sk, Tk, wk, ik, Gk = !1;
          "object" == typeof kk && null !== kk && "v" in kk ? (Sk = kk.v, Tk = kk.w, wk = kk.name, 2 === arguments.length && (ik = ek, Gk = !0)) : (Sk = kk, Tk = ek, wk = Xk, arguments.length > 2 && (ik = Ck, Gk = !0)), Sk = "" + Sk, Tk = "" + Tk, void 0 !== wk && (wk = "" + wk);
          let Yk = dk(this._isDirected, Sk, Tk, wk);
          if (Yk in this._edgeLabels) return Gk && (this._edgeLabels[Yk] = ik), this;
          if (void 0 !== wk && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Sk), this.setNode(Tk), this._edgeLabels[Yk] = Gk ? ik : this._defaultEdgeLabelFn(Sk, Tk, wk);
          let uk = function(kk, ek, Ck, Xk) {
            let Sk = "" + ek,
              Tk = "" + Ck;
            if (!kk && Sk > Tk) {
              let kk = Sk;
              Sk = Tk, Tk = kk
            }
            let wk = {
              v: Sk,
              w: Tk
            };
            return Xk && (wk.name = Xk), wk
          }(this._isDirected, Sk, Tk, wk);
          return Sk = uk.v, Tk = uk.w, Object.freeze(uk), this._edgeObjs[Yk] = uk, Vk(this._preds[Tk], Sk), Vk(this._sucs[Sk], Tk), this._in[Tk][Yk] = uk, this._out[Sk][Yk] = uk, this._edgeCount++, this
        }
        edge(kk, ek, Ck) {
          let Xk = 1 === arguments.length ? uk(this._isDirected, kk) : dk(this._isDirected, kk, ek, Ck);
          return this._edgeLabels[Xk]
        }
        edgeAsObj(kk, ek, Ck) {
          let Xk = 1 === arguments.length ? this.edge(kk) : this.edge(kk, ek, Ck);
          return "object" != typeof Xk || null === Xk ? {
            label: Xk
          } : Xk
        }
        hasEdge(kk, ek, Ck) {
          return (1 === arguments.length ? uk(this._isDirected, kk) : dk(this._isDirected, kk, ek, Ck)) in this._edgeLabels
        }
        removeEdge(kk, ek, Ck) {
          let Xk = 1 === arguments.length ? uk(this._isDirected, kk) : dk(this._isDirected, kk, ek, Ck),
            Sk = this._edgeObjs[Xk];
          if (Sk) {
            let kk = Sk.v,
              ek = Sk.w;
            delete this._edgeLabels[Xk], delete this._edgeObjs[Xk], Yk(this._preds[ek], kk), Yk(this._sucs[kk], ek), delete this._in[ek][Xk], delete this._out[kk][Xk], this._edgeCount--
          }
          return this
        }
        inEdges(kk, ek) {
          return this.isDirected() ? this.filterEdges(this._in[kk], kk, ek) : this.nodeEdges(kk, ek)
        }
        outEdges(kk, ek) {
          return this.isDirected() ? this.filterEdges(this._out[kk], kk, ek) : this.nodeEdges(kk, ek)
        }
        nodeEdges(kk, ek) {
          if (kk in this._nodes) return this.filterEdges({
            ...this._in[kk],
            ...this._out[kk]
          }, kk, ek)
        }
        _removeFromParentsChildList(kk) {
          delete this._children[this._parent[kk]][kk]
        }
        filterEdges(kk, ek, Ck) {
          if (!kk) return;
          let Xk = Object.values(kk);
          return Ck ? Xk.filter((kk => kk.v === ek && kk.w === Ck || kk.v === Ck && kk.w === ek)) : Xk
        }
      };

    function Vk(kk, ek) {
      kk[ek] ? kk[ek]++ : kk[ek] = 1
    }

    function Yk(kk, ek) {
      void 0 !== kk[ek] && !--kk[ek] && delete kk[ek]
    }

    function dk(kk, ek, Ck, Xk) {
      let Sk = "" + ek,
        Tk = "" + Ck;
      if (!kk && Sk > Tk) {
        let kk = Sk;
        Sk = Tk, Tk = kk
      }
      return Sk + "\x01" + Tk + "\x01" + (void 0 === Xk ? "\0" : Xk)
    }

    function uk(kk, ek) {
      return dk(kk, ek.v, ek.w, ek.name)
    }

    function Kk(kk) {
      let ek = {
          options: {
            directed: kk.isDirected(),
            multigraph: kk.isMultigraph(),
            compound: kk.isCompound()
          },
          nodes: Qk(kk),
          edges: Jk(kk)
        },
        Ck = kk.graph();
      return void 0 !== Ck && (ek.value = structuredClone(Ck)), ek
    }

    function Qk(kk) {
      return kk.nodes().map((ek => {
        let Ck = kk.node(ek),
          Xk = kk.parent(ek),
          Sk = {
            v: ek
          };
        return void 0 !== Ck && (Sk.value = Ck), void 0 !== Xk && (Sk.parent = Xk), Sk
      }))
    }

    function Jk(kk) {
      return kk.edges().map((ek => {
        let Ck = kk.edge(ek),
          Xk = {
            v: ek.v,
            w: ek.w
          };
        return void 0 !== ek.name && (Xk.name = ek.name), void 0 !== Ck && (Xk.value = Ck), Xk
      }))
    }

    function Pk(kk) {
      let ek = new Gk(kk.options);
      return void 0 !== kk.value && ek.setGraph(kk.value), kk.nodes.forEach((kk => {
        ek.setNode(kk.v, kk.value), kk.parent && ek.setParent(kk.v, kk.parent)
      })), kk.edges.forEach((kk => {
        ek.setEdge({
          v: kk.v,
          w: kk.w,
          name: kk.name
        }, kk.value)
      })), ek
    }
    ik({}, {
      read: () => Pk,
      write: () => Kk
    });
    var xk = {};
    ik(xk, {
      CycleException: () => qk,
      bellmanFord: () => Ak,
      components: () => yk,
      dijkstra: () => lk,
      dijkstraAll: () => pk,
      findCycles: () => fk,
      floydWarshall: () => ak,
      isAcyclic: () => rk,
      postorder: () => zk,
      preorder: () => hk,
      prim: () => Dk,
      shortestPaths: () => Ek,
      tarjan: () => nk,
      topsort: () => bk
    });
    var ck = () => 1;

    function Ak(kk, ek, Ck, Xk) {
      return function(kk, ek, Ck, Xk) {
        let Sk, Tk = {},
          wk = 0,
          ik = kk.nodes(),
          Gk = function(kk) {
            let ek = Tk[kk.v],
              Xk = Tk[kk.w];
            if (!ek || !Xk) return;
            let wk = Ck(kk);
            ek.distance + wk < Xk.distance && (Tk[kk.w] = {
              distance: ek.distance + wk,
              predecessor: kk.v
            }, Sk = !0)
          },
          Vk = function() {
            ik.forEach((function(kk) {
              Xk(kk).forEach((function(ek) {
                let Ck = ek.v === kk ? ek.v : ek.w,
                  Xk = Ck === ek.v ? ek.w : ek.v;
                Gk({
                  v: Ck,
                  w: Xk
                })
              }))
            }))
          };
        ik.forEach((function(kk) {
          let Ck = kk === ek ? 0 : Number.POSITIVE_INFINITY;
          Tk[kk] = {
            distance: Ck,
            predecessor: ""
          }
        }));
        let Yk = ik.length;
        for (let dk = 1; dk < Yk && (Sk = !1, wk++, Vk(), Sk); dk++);
        if (wk === Yk - 1 && (Sk = !1, Vk(), Sk)) throw new Error("The graph contains a negative weight cycle");
        return Tk
      }(kk, String(ek), Ck || ck, Xk || function(ek) {
        var Ck;
        return null != (Ck = kk.outEdges(ek)) ? Ck : []
      })
    }

    function yk(kk) {
      let ek, Ck = {},
        Xk = [];

      function Sk(Xk) {
        var Tk, wk;
        Xk in Ck || (Ck[Xk] = !0, ek.push(Xk), null == (Tk = kk.successors(Xk)) || Tk.forEach(Sk), null == (wk = kk.predecessors(Xk)) || wk.forEach(Sk))
      }
      return kk.nodes().forEach((function(kk) {
        ek = [], Sk(kk), ek.length && Xk.push(ek)
      })), Xk
    }
    var Uk = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((kk => kk.key))
        }
        has(kk) {
          return kk in this._keyIndices
        }
        priority(kk) {
          let ek = this._keyIndices[kk];
          if (void 0 !== ek) return this._arr[ek].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(kk, ek) {
          let Ck = this._keyIndices,
            Xk = String(kk);
          if (!(Xk in Ck)) {
            let kk = this._arr,
              Sk = kk.length;
            return Ck[Xk] = Sk, kk.push({
              key: Xk,
              priority: ek
            }), this._decrease(Sk), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let kk = this._arr.pop();
          return delete this._keyIndices[kk.key], this._heapify(0), kk.key
        }
        decrease(kk, ek) {
          let Ck = this._keyIndices[kk];
          if (void 0 === Ck) throw new Error(`Key not found: ${kk}`);
          let Xk = this._arr[Ck].priority;
          if (ek > Xk) throw new Error(`New priority is greater than current priority. Key: ${kk} Old: ${Xk} New: ${ek}`);
          this._arr[Ck].priority = ek, this._decrease(Ck)
        }
        _heapify(kk) {
          let ek = this._arr,
            Ck = 2 * kk,
            Xk = Ck + 1,
            Sk = kk;
          Ck < ek.length && (Sk = ek[Ck].priority < ek[Sk].priority ? Ck : Sk, Xk < ek.length && (Sk = ek[Xk].priority < ek[Sk].priority ? Xk : Sk), Sk !== kk && (this._swap(kk, Sk), this._heapify(Sk)))
        }
        _decrease(kk) {
          let ek, Ck = this._arr,
            Xk = Ck[kk].priority;
          for (; 0 !== kk && (ek = kk >> 1, !(Ck[ek].priority < Xk));) this._swap(kk, ek), kk = ek
        }
        _swap(kk, ek) {
          let Ck = this._arr,
            Xk = this._keyIndices,
            Sk = Ck[kk],
            Tk = Ck[ek];
          Ck[kk] = Tk, Ck[ek] = Sk, Xk[Tk.key] = kk, Xk[Sk.key] = ek
        }
      },
      Rk = () => 1;

    function lk(kk, ek, Ck, Xk) {
      return function(kk, ek, Ck, Xk) {
        let Sk, Tk, wk = {},
          ik = new Uk,
          Gk = function(kk) {
            let ek = kk.v !== Sk ? kk.v : kk.w,
              Xk = wk[ek];
            if (!Xk) return;
            let Gk = Ck(kk),
              Vk = Tk.distance + Gk;
            if (Gk < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + kk + " Weight: " + Gk);
            Vk < Xk.distance && (Xk.distance = Vk, Xk.predecessor = Sk, ik.decrease(ek, Vk))
          };
        for (kk.nodes().forEach((function(kk) {
            let Ck = kk === ek ? 0 : Number.POSITIVE_INFINITY;
            wk[kk] = {
              distance: Ck,
              predecessor: ""
            }, ik.add(kk, Ck)
          })); ik.size() > 0;) {
          Sk = ik.removeMin();
          let kk = wk[Sk];
          if (!kk || kk.distance === Number.POSITIVE_INFINITY) break;
          Tk = kk, Xk(Sk).forEach(Gk)
        }
        return wk
      }(kk, String(ek), Ck || Rk, Xk || function(ek) {
        var Ck;
        return null != (Ck = kk.outEdges(ek)) ? Ck : []
      })
    }

    function pk(kk, ek, Ck) {
      return kk.nodes().reduce((function(Xk, Sk) {
        return Xk[Sk] = lk(kk, Sk, ek, Ck), Xk
      }), {})
    }

    function nk(kk) {
      let ek = 0,
        Ck = [],
        Xk = {},
        Sk = [];

      function Tk(wk) {
        var ik;
        let Gk = Xk[wk] = {
          onStack: !0,
          lowlink: ek,
          index: ek++
        };
        if (Ck.push(wk), null == (ik = kk.successors(wk)) || ik.forEach((function(kk) {
            if (kk in Xk) {
              let ek = Xk[kk];
              null != ek && ek.onStack && (Gk.lowlink = Math.min(Gk.lowlink, ek.index))
            } else {
              Tk(kk);
              let ek = Xk[kk];
              ek && (Gk.lowlink = Math.min(Gk.lowlink, ek.lowlink))
            }
          })), Gk.lowlink === Gk.index) {
          let kk, ek = [];
          do {
            kk = Ck.pop();
            let Sk = Xk[kk];
            Sk && (Sk.onStack = !1), ek.push(kk)
          } while (wk !== kk);
          Sk.push(ek)
        }
      }
      return kk.nodes().forEach((function(kk) {
        kk in Xk || Tk(kk)
      })), Sk
    }

    function fk(kk) {
      return nk(kk).filter((function(ek) {
        var Ck;
        let Xk = ek[0];
        return !!Xk && (ek.length > 1 || 1 === ek.length && (null != (Ck = kk.outEdges(Xk, Xk)) ? Ck : []).length > 0)
      }))
    }
    var Zk = () => 1;

    function ak(kk, ek, Ck) {
      return function(kk, ek, Ck) {
        let Xk = {},
          Sk = kk.nodes();
        return Sk.forEach((function(kk) {
          let Tk = {};
          Xk[kk] = Tk, Tk[kk] = {
            distance: 0,
            predecessor: ""
          }, Sk.forEach((function(ek) {
            kk !== ek && (Tk[ek] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Ck(kk).forEach((function(Ck) {
            let Xk = Ck.v === kk ? Ck.w : Ck.v,
              Sk = ek(Ck);
            Tk[Xk] = {
              distance: Sk,
              predecessor: kk
            }
          }))
        })), Sk.forEach((function(kk) {
          let ek = Xk[kk];
          ek && Sk.forEach((function(Ck) {
            let Tk = Xk[Ck];
            Tk && Sk.forEach((function(Ck) {
              let Xk = Tk[kk],
                Sk = ek[Ck],
                wk = Tk[Ck];
              if (Xk && Sk && wk) {
                let kk = Xk.distance + Sk.distance;
                kk < wk.distance && (wk.distance = kk, wk.predecessor = Sk.predecessor)
              }
            }))
          }))
        })), Xk
      }(kk, ek || Zk, Ck || function(ek) {
        var Ck;
        return null != (Ck = kk.outEdges(ek)) ? Ck : []
      })
    }
    var qk = class extends Error {
      constructor(kk) {
        super(kk), this.name = "CycleException"
      }
    };

    function bk(kk) {
      let ek = {},
        Ck = {},
        Xk = [];
      if (kk.sinks().forEach((function Sk(Tk) {
          var wk;
          if (Tk in Ck) throw new qk;
          Tk in ek || (Ck[Tk] = !0, ek[Tk] = !0, null == (wk = kk.predecessors(Tk)) || wk.forEach(Sk), delete Ck[Tk], Xk.push(Tk))
        })), Object.keys(ek).length !== kk.nodeCount()) throw new qk;
      return Xk
    }

    function rk(kk) {
      try {
        bk(kk)
      } catch (ek) {
        if (ek instanceof qk) return !1;
        throw ek
      }
      return !0
    }

    function Mk(kk, ek, Ck, Xk, Sk) {
      Array.isArray(ek) || (ek = [ek]);
      let Tk = ek => {
          var Ck;
          return null != (Ck = kk.isDirected() ? kk.successors(ek) : kk.neighbors(ek)) ? Ck : []
        },
        wk = {};
      return ek.forEach((function(ek) {
        if (!kk.hasNode(ek)) throw new Error("Graph does not have node: " + ek);
        Sk = jk(kk, ek, "post" === Ck, wk, Tk, Xk, Sk)
      })), Sk
    }

    function jk(kk, ek, Ck, Xk, Sk, Tk, wk) {
      return ek in Xk || (Xk[ek] = !0, Ck || (wk = Tk(wk, ek)), Sk(ek).forEach((function(ek) {
        wk = jk(kk, ek, Ck, Xk, Sk, Tk, wk)
      })), Ck && (wk = Tk(wk, ek))), wk
    }

    function Lk(kk, ek, Ck) {
      return Mk(kk, ek, Ck, (function(kk, ek) {
        return kk.push(ek), kk
      }), [])
    }

    function zk(kk, ek) {
      return Lk(kk, ek, "post")
    }

    function hk(kk, ek) {
      return Lk(kk, ek, "pre")
    }

    function Dk(kk, ek) {
      var Ck;
      let Xk, Sk = new Gk,
        Tk = {},
        wk = new Uk;

      function ik(kk) {
        let Ck = kk.v === Xk ? kk.w : kk.v,
          Sk = wk.priority(Ck);
        if (void 0 !== Sk) {
          let ik = ek(kk);
          ik < Sk && (Tk[Ck] = Xk, wk.decrease(Ck, ik))
        }
      }
      if (0 === kk.nodeCount()) return Sk;
      kk.nodes().forEach((function(kk) {
        wk.add(kk, Number.POSITIVE_INFINITY), Sk.setNode(kk)
      }));
      let Vk = kk.nodes()[0];
      void 0 !== Vk && wk.decrease(Vk, 0);
      let Yk = !1;
      for (; wk.size() > 0;) {
        if (Xk = wk.removeMin(), Xk in Tk) Sk.setEdge(Xk, Tk[Xk]);
        else {
          if (Yk) throw new Error("Input graph is not connected: " + kk);
          Yk = !0
        }
        null == (Ck = kk.nodeEdges(Xk)) || Ck.forEach(ik)
      }
      return Sk
    }

    function Ek(kk, ek, Ck, Xk) {
      return function(kk, ek, Ck, Xk) {
        if (void 0 === Ck) return lk(kk, ek, Ck, Xk);
        let Sk = !1,
          Tk = kk.nodes();
        for (let wk = 0; wk < Tk.length; wk++) {
          let ik = Tk[wk];
          if (void 0 === ik) continue;
          let Gk = Xk(ik);
          for (let kk = 0; kk < Gk.length; kk++) {
            let ek = Gk[kk];
            if (!ek) continue;
            let Xk = ek.v === ik ? ek.v : ek.w;
            Ck({
              v: Xk,
              w: Xk === ek.v ? ek.w : ek.v
            }) < 0 && (Sk = !0)
          }
          if (Sk) return Ak(kk, ek, Ck, Xk)
        }
        return lk(kk, ek, Ck, Xk)
      }(kk, ek, Ck, null != Xk ? Xk : ek => {
        var Ck;
        return null != (Ck = kk.outEdges(ek)) ? Ck : []
      })
    }
    var sk = Gk;

    function Ik(kk, ek, Ck, Xk) {
      let Sk = Xk;
      for (; kk.hasNode(Sk);) Sk = ke(Xk);
      return Ck.dummy = ek, kk.setNode(Sk, Ck), Sk
    }

    function tk(kk) {
      let ek = new sk({
        multigraph: kk.isMultigraph()
      }).setGraph(kk.graph());
      return kk.nodes().forEach((Ck => {
        kk.children(Ck).length || ek.setNode(Ck, kk.node(Ck))
      })), kk.edges().forEach((Ck => {
        ek.setEdge(Ck, kk.edge(Ck))
      })), ek
    }

    function Wk(kk, ek) {
      let Ck, Xk, Sk = kk.x,
        Tk = kk.y,
        wk = ek.x - Sk,
        ik = ek.y - Tk,
        Gk = kk.width / 2,
        Vk = kk.height / 2;
      if (!wk && !ik) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(ik) * Gk > Math.abs(wk) * Vk ? (ik < 0 && (Vk = -Vk), Ck = Vk * wk / ik, Xk = Vk) : (wk < 0 && (Gk = -Gk), Ck = Gk, Xk = Gk * ik / wk), {
        x: Sk + Ck,
        y: Tk + Xk
      }
    }

    function Hk(kk) {
      let ek = ee(gk(kk) + 1).map((() => []));
      return kk.nodes().forEach((Ck => {
        let Xk = kk.node(Ck),
          Sk = Xk.rank;
        void 0 !== Sk && (ek[Sk] || (ek[Sk] = []), ek[Sk][Xk.order] = Ck)
      })), ek
    }

    function vk(kk, ek, Ck, Xk) {
      let Sk = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Sk.rank = Ck, Sk.order = Xk), Ik(kk, "border", Sk, ek)
    }
    var mk = 65535;

    function Ok(kk, ek) {
      if (ek.length > mk) {
        let Ck = function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mk,
            Ck = [];
          for (let Xk = 0; Xk < kk.length; Xk += ek) {
            let Sk = kk.slice(Xk, Xk + ek);
            Ck.push(Sk)
          }
          return Ck
        }(ek);
        return kk(...Ck.map((ek => kk(...ek))))
      }
      return kk(...ek)
    }

    function gk(kk) {
      let ek = kk.nodes().map((ek => {
        let Ck = kk.node(ek).rank;
        return void 0 === Ck ? Number.MIN_VALUE : Ck
      }));
      return Ok(Math.max, ek)
    }

    function Nk(kk, ek) {
      let Ck = Date.now();
      try {
        return ek()
      } finally {
        console.log(kk + " time: " + (Date.now() - Ck) + "ms")
      }
    }

    function Bk(kk, ek) {
      return ek()
    }
    var Fk = 0;

    function ke(kk) {
      return kk + "" + ++Fk
    }

    function ee(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == ek && (ek = kk, kk = 0);
      let Xk = kk => kk < ek;
      Ck < 0 && (Xk = kk => ek < kk);
      let Sk = [];
      for (let Tk = kk; Xk(Tk); Tk += Ck) Sk.push(Tk);
      return Sk
    }

    function Ce(kk, ek) {
      let Ck = {};
      for (let Xk of ek) void 0 !== kk[Xk] && (Ck[Xk] = kk[Xk]);
      return Ck
    }

    function Xe(kk, ek) {
      let Ck;
      return Ck = "string" == typeof ek ? kk => kk[ek] : ek, Object.entries(kk).reduce(((kk, ek) => {
        let [Xk, Sk] = ek;
        return kk[Xk] = Ck(Sk, Xk), kk
      }), {})
    }
    var Se = "\0";

    function oe(kk, ek, Ck) {
      var Xk, Sk, Tk, wk, ik, Gk;
      if (!(kk && ek && Ck && "edge" === ek.dummy && "edge" === Ck.dummy && ek.edgeObj && Ck.edgeObj && kk[ek.edgeObj.v] && kk[Ck.edgeObj.v] && kk[ek.edgeObj.w] && kk[Ck.edgeObj.w])) return 0;
      let Vk = !0;
      ek.edgeObj.w === Ck.edgeObj.w && (Vk = !1);
      let Yk = Vk ? null != (Sk = null == (Xk = kk[ek.edgeObj.v]) ? void 0 : Xk.rank) ? Sk : NaN : null != (wk = null == (Tk = kk[ek.edgeObj.w]) ? void 0 : Tk.rank) ? wk : NaN,
        dk = Object.entries(kk).find((kk => {
          var Ck, Xk;
          return (null == (Ck = kk[1].edgeObj) ? void 0 : Ck.v) === ek.edgeObj.v && (null == (Xk = kk[1].edgeObj) ? void 0 : Xk.w) === ek.edgeObj.w && kk[1].rank === Yk
        })),
        uk = Object.entries(kk).find((kk => {
          var ek, Xk;
          return (null == (ek = kk[1].edgeObj) ? void 0 : ek.v) === Ck.edgeObj.v && (null == (Xk = kk[1].edgeObj) ? void 0 : Xk.w) === Ck.edgeObj.w && kk[1].rank === Yk
        }));
      if (!dk || !uk) return 0;
      let Kk = null != (ik = dk[1].order) ? ik : NaN,
        Qk = null != (Gk = uk[1].order) ? Gk : NaN;
      return isNaN(Kk - Qk) ? 0 : Kk - Qk
    }
    var Te = "3.1.1";

    function we(kk) {
      kk._prev._next = kk._next, kk._next._prev = kk._prev, delete kk._next, delete kk._prev
    }

    function ie(kk, ek) {
      if ("_next" !== kk && "_prev" !== kk) return ek
    }
    var Ge = class {
        constructor() {
          Sk(this, "_sentinel");
          let kk = {};
          kk._next = kk._prev = kk, this._sentinel = kk
        }
        dequeue() {
          let kk = this._sentinel,
            ek = kk._prev;
          if (ek !== kk) return we(ek), ek
        }
        enqueue(kk) {
          let ek = this._sentinel;
          kk._prev && kk._next && we(kk), kk._next = ek._next, ek._next._prev = kk, ek._next = kk, kk._prev = ek
        }
        toString() {
          let kk = [],
            ek = this._sentinel,
            Ck = ek._prev;
          for (; Ck !== ek;) kk.push(JSON.stringify(Ck, ie)), Ck = Ck._prev;
          return "[" + kk.join(", ") + "]"
        }
      },
      Ve = () => 1;

    function Ye(kk, ek) {
      if (kk.nodeCount() <= 1) return [];
      let Ck = function(kk, ek) {
        let Ck = new sk,
          Xk = 0,
          Sk = 0;
        kk.nodes().forEach((kk => {
          Ck.setNode(kk, {
            v: kk,
            in: 0,
            out: 0
          })
        })), kk.edges().forEach((kk => {
          let Tk = Ck.edge(kk.v, kk.w) || 0,
            wk = ek(kk),
            ik = Tk + wk;
          Ck.setEdge(kk.v, kk.w, ik);
          let Gk = Ck.node(kk.v),
            Vk = Ck.node(kk.w);
          Sk = Math.max(Sk, Gk.out += wk), Xk = Math.max(Xk, Vk.in += wk)
        }));
        let Tk = function(kk) {
            let ek = [];
            for (let Ck = 0; Ck < kk; Ck++) ek.push(Ck);
            return ek
          }(Sk + Xk + 3).map((() => new Ge)),
          wk = Xk + 1;
        return Ck.nodes().forEach((kk => {
          ue(Tk, wk, Ck.node(kk))
        })), {
          graph: Ck,
          buckets: Tk,
          zeroIdx: wk
        }
      }(kk, ek || Ve);
      return function(kk, ek, Ck) {
        var Xk;
        let Sk, Tk = [],
          wk = ek[ek.length - 1],
          ik = ek[0];
        for (; kk.nodeCount();) {
          for (; Sk = ik.dequeue();) de(kk, ek, Ck, Sk);
          for (; Sk = wk.dequeue();) de(kk, ek, Ck, Sk);
          if (kk.nodeCount())
            for (let wk = ek.length - 2; wk > 0; --wk)
              if (Sk = null == (Xk = ek[wk]) ? void 0 : Xk.dequeue(), Sk) {
                Tk = Tk.concat(de(kk, ek, Ck, Sk, !0) || []);
                break
              }
        }
        return Tk
      }(Ck.graph, Ck.buckets, Ck.zeroIdx).flatMap((ek => kk.outEdges(ek.v, ek.w) || []))
    }

    function de(kk, ek, Ck, Xk, Sk) {
      let Tk = [],
        wk = Sk ? Tk : void 0;
      return (kk.inEdges(Xk.v) || []).forEach((Xk => {
        let wk = kk.edge(Xk),
          ik = kk.node(Xk.v);
        Sk && Tk.push({
          v: Xk.v,
          w: Xk.w
        }), ik.out -= wk, ue(ek, Ck, ik)
      })), (kk.outEdges(Xk.v) || []).forEach((Xk => {
        let Sk = kk.edge(Xk),
          Tk = Xk.w,
          wk = kk.node(Tk);
        wk.in -= Sk, ue(ek, Ck, wk)
      })), kk.removeNode(Xk.v), wk
    }

    function ue(kk, ek, Ck) {
      var Xk, Sk, Tk;
      Ck.out ? Ck.in ? null == (Tk = kk[Ck.out - Ck.in + ek]) || Tk.enqueue(Ck) : null == (Sk = kk[kk.length - 1]) || Sk.enqueue(Ck) : null == (Xk = kk[0]) || Xk.enqueue(Ck)
    }

    function Ke(kk, ek) {
      var Ck;
      ("greedy" === kk.graph().acyclicer ? Ye(kk, (Ck = kk, kk => Ck.edge(kk).weight)) : function(kk, ek) {
        let Ck = [],
          Xk = {},
          Sk = {};

        function Tk(ek) {
          Object.hasOwn(Sk, ek) || (Sk[ek] = !0, Xk[ek] = !0, kk.outEdges(ek).forEach((kk => {
            Object.hasOwn(Xk, kk.w) ? Ck.push(kk) : Tk(kk.w)
          })), delete Xk[ek])
        }

        function wk(Tk) {
          var ik;
          Object.hasOwn(Sk, Tk) || (Sk[Tk] = !0, Xk[Tk] = !0, null == (ik = kk.outEdges(Tk)) || ik.forEach((Sk => {
            var ik, Gk;
            Object.hasOwn(Xk, Sk.w) || (null == (ik = ek.node(Tk)) ? void 0 : ik.rank) > (null == (Gk = ek.node(Sk.w)) ? void 0 : Gk.rank) && function(kk, ek, Ck) {
              let Xk = new Set;

              function Sk(ek) {
                var Tk;
                if (kk.sources().includes(ek)) return !0;
                Xk.add(ek);
                for (let wk of null != (Tk = kk.inEdges(ek)) ? Tk : [])
                  if ((wk.v !== Ck.v || wk.w !== Ck.w) && !Xk.has(wk.v) && Sk(wk.v)) return !0;
                return !1
              }
              return Sk(ek)
            }(kk, Sk.w, Sk) ? Ck.push(Sk) : wk(Sk.w)
          })), delete Xk[Tk])
        }
        let ik = Tk;
        return ek && "function" == typeof ek.node && (ik = wk), kk.sources().forEach(ik), kk.nodes().forEach(ik), Ck
      }(kk, null != ek ? ek : null)).forEach((ek => {
        let Ck = kk.edge(ek);
        kk.removeEdge(ek), Ck.forwardName = ek.name, Ck.reversed = !0, kk.setEdge(ek.w, ek.v, Ck, ke("rev"))
      }))
    }

    function Qe(kk) {
      kk.graph().dummyChains = [], kk.edges().forEach((ek => function(kk, ek) {
        let Ck, Xk, Sk, Tk = ek.v,
          wk = kk.node(Tk).rank,
          ik = ek.w,
          Gk = kk.node(ik).rank,
          Vk = ek.name,
          Yk = kk.edge(ek),
          dk = Yk.labelRank;
        if (Gk === wk + 1) return;
        for (kk.removeEdge(ek), Sk = 0, ++wk; wk < Gk; ++Sk, ++wk) Yk.points = [], Xk = {
          width: 0,
          height: 0,
          edgeLabel: Yk,
          edgeObj: ek,
          rank: wk
        }, Ck = Ik(kk, "edge", Xk, "_d"), wk === dk && (Xk.width = Yk.width, Xk.height = Yk.height, Xk.dummy = "edge-label", Xk.labelpos = Yk.labelpos), kk.setEdge(Tk, Ck, {
          weight: Yk.weight
        }, Vk), 0 === Sk && kk.graph().dummyChains.push(Ck), Tk = Ck;
        kk.setEdge(Tk, ik, {
          weight: Yk.weight
        }, Vk)
      }(kk, ek)))
    }

    function Je(kk) {
      let ek = {};
      kk.sources().forEach((function Ck(Xk) {
        let Sk = kk.node(Xk);
        if (Object.hasOwn(ek, Xk)) return Sk.rank;
        ek[Xk] = !0;
        let Tk = kk.outEdges(Xk),
          wk = Tk ? Tk.map((ek => null == ek ? Number.POSITIVE_INFINITY : Ck(ek.w) - kk.edge(ek).minlen)) : [],
          ik = Ok(Math.min, wk);
        return ik === Number.POSITIVE_INFINITY && (ik = 0), Sk.rank = ik
      }))
    }

    function Pe(kk, ek) {
      return kk.node(ek.w).rank - kk.node(ek.v).rank - kk.edge(ek).minlen
    }
    var xe = function(kk) {
      let ek = new sk({
          directed: !1
        }),
        Ck = kk.nodes();
      if (0 === Ck.length) throw new Error("Graph must have at least one node");
      let Xk, Sk, Tk = Ck[0],
        wk = kk.nodeCount();
      for (ek.setNode(Tk, {}); ce(ek, kk) < wk && (Xk = Ae(ek, kk), Xk);) Sk = ek.hasNode(Xk.v) ? Pe(kk, Xk) : -Pe(kk, Xk), ye(ek, kk, Sk);
      return ek
    };

    function ce(kk, ek) {
      return kk.nodes().forEach((function Ck(Xk) {
        let Sk = ek.nodeEdges(Xk);
        Sk && Sk.forEach((Sk => {
          let Tk = Sk.v,
            wk = Xk === Tk ? Sk.w : Tk;
          !kk.hasNode(wk) && !Pe(ek, Sk) && (kk.setNode(wk, {}), kk.setEdge(Xk, wk, {}), Ck(wk))
        }))
      })), kk.nodeCount()
    }

    function Ae(kk, ek) {
      return ek.edges().reduce(((Ck, Xk) => {
        let Sk = Number.POSITIVE_INFINITY;
        return kk.hasNode(Xk.v) !== kk.hasNode(Xk.w) && (Sk = Pe(ek, Xk)), Sk < Ck[0] ? [Sk, Xk] : Ck
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function ye(kk, ek, Ck) {
      kk.nodes().forEach((kk => ek.node(kk).rank += Ck))
    }
    var {
      preorder: Ue,
      postorder: Re
    } = xk, le = pe;

    function pe(kk) {
      kk = function(kk) {
        let ek = (new sk).setGraph(kk.graph());
        return kk.nodes().forEach((Ck => ek.setNode(Ck, kk.node(Ck)))), kk.edges().forEach((Ck => {
          let Xk = ek.edge(Ck.v, Ck.w) || {
              weight: 0,
              minlen: 1
            },
            Sk = kk.edge(Ck);
          ek.setEdge(Ck.v, Ck.w, {
            weight: Xk.weight + Sk.weight,
            minlen: Math.max(Xk.minlen, Sk.minlen)
          })
        })), ek
      }(kk), Je(kk);
      let ek, Ck, Xk = xe(kk);
      for (Ze(Xk), ne(Xk, kk); ek = qe(Xk);) Ck = be(Xk, kk, ek), re(Xk, kk, ek, Ck)
    }

    function ne(kk, ek) {
      let Ck = Re(kk, kk.nodes());
      Ck = Ck.slice(0, Ck.length - 1), Ck.forEach((Ck => function(kk, ek, Ck) {
        let Xk = kk.node(Ck).parent,
          Sk = kk.edge(Ck, Xk);
        Sk.cutvalue = fe(kk, ek, Ck)
      }(kk, ek, Ck)))
    }

    function fe(kk, ek, Ck) {
      let Xk = kk.node(Ck).parent,
        Sk = !0,
        Tk = ek.edge(Ck, Xk),
        wk = 0;
      Tk || (Sk = !1, Tk = ek.edge(Xk, Ck)), wk = Tk.weight;
      let ik = ek.nodeEdges(Ck);
      return ik && ik.forEach((Tk => {
        let ik = Tk.v === Ck,
          Gk = ik ? Tk.w : Tk.v;
        if (Gk !== Xk) {
          let Xk = ik === Sk,
            Vk = ek.edge(Tk).weight;
          if (wk += Xk ? Vk : -Vk, function(kk, ek, Ck) {
              return kk.hasEdge(ek, Ck)
            }(kk, Ck, Gk)) {
            let ek = kk.edge(Ck, Gk).cutvalue;
            wk += Xk ? -ek : ek
          }
        }
      })), wk
    }

    function Ze(kk, ek) {
      arguments.length < 2 && (ek = kk.nodes()[0]), ae(kk, {}, 1, ek)
    }

    function ae(kk, ek, Ck, Xk, Sk) {
      let Tk = Ck,
        wk = kk.node(Xk);
      ek[Xk] = !0;
      let ik = kk.neighbors(Xk);
      return ik && ik.forEach((Sk => {
        Object.hasOwn(ek, Sk) || (Ck = ae(kk, ek, Ck, Sk, Xk))
      })), wk.low = Tk, wk.lim = Ck++, Sk ? wk.parent = Sk : delete wk.parent, Ck
    }

    function qe(kk) {
      return kk.edges().find((ek => kk.edge(ek).cutvalue < 0))
    }

    function be(kk, ek, Ck) {
      let Xk = Ck.v,
        Sk = Ck.w;
      ek.hasEdge(Xk, Sk) || (Xk = Ck.w, Sk = Ck.v);
      let Tk = kk.node(Xk),
        wk = kk.node(Sk),
        ik = Tk,
        Gk = !1;
      return Tk.lim > wk.lim && (ik = wk, Gk = !0), ek.edges().filter((ek => Gk === Me(kk, kk.node(ek.v), ik) && Gk !== Me(kk, kk.node(ek.w), ik))).reduce(((kk, Ck) => Pe(ek, Ck) < Pe(ek, kk) ? Ck : kk))
    }

    function re(kk, ek, Ck, Xk) {
      let Sk = Ck.v,
        Tk = Ck.w;
      kk.removeEdge(Sk, Tk), kk.setEdge(Xk.v, Xk.w, {}), Ze(kk), ne(kk, ek),
        function(kk, ek) {
          let Ck = kk.nodes().find((ek => !kk.node(ek).parent));
          if (!Ck) return;
          let Xk = Ue(kk, [Ck]);
          Xk = Xk.slice(1), Xk.forEach((Ck => {
            let Xk = kk.node(Ck).parent,
              Sk = ek.edge(Ck, Xk),
              Tk = !1;
            Sk || (Sk = ek.edge(Xk, Ck), Tk = !0), ek.node(Ck).rank = ek.node(Xk).rank + (Tk ? Sk.minlen : -Sk.minlen)
          }))
        }(kk, ek)
    }

    function Me(kk, ek, Ck) {
      return Ck.low <= ek.lim && ek.lim <= Ck.lim
    }
    pe.initLowLimValues = Ze, pe.initCutValues = ne, pe.calcCutValue = fe, pe.leaveEdge = qe, pe.enterEdge = be, pe.exchangeEdges = re;
    var je = function(kk) {
      let ek = kk.graph().ranker;
      if ("function" == typeof ek) return ek(kk);
      switch (ek) {
        case "network-simplex":
        default:
          ze(kk);
          break;
        case "tight-tree":
          ! function(kk) {
            Je(kk), xe(kk)
          }(kk);
          break;
        case "longest-path":
          Le(kk);
        case "none":
      }
    };
    var Le = Je;

    function ze(kk) {
      le(kk)
    }
    var he = function(kk) {
      let ek = function(kk) {
          let ek = {},
            Ck = 0;

          function Xk(Sk) {
            let Tk = Ck;
            kk.children(Sk).forEach(Xk), ek[Sk] = {
              low: Tk,
              lim: Ck++
            }
          }
          return kk.children(Se).forEach(Xk), ek
        }(kk),
        Ck = kk.graph();
      if (!Array.isArray(Ck.dummyChains)) return;
      Ck.dummyChains.forEach((Ck => {
        let Xk = kk.node(Ck),
          Sk = Xk.edgeObj,
          Tk = function(kk, ek, Ck, Xk) {
            let Sk, Tk = [],
              wk = [],
              ik = Math.min(ek[Ck].low, ek[Xk].low),
              Gk = Math.max(ek[Ck].lim, ek[Xk].lim);
            Sk = Ck;
            do {
              Sk = kk.parent(Sk), Tk.push(Sk)
            } while (Sk && (ek[Sk].low > ik || Gk > ek[Sk].lim));
            let Vk = Sk,
              Yk = Xk;
            for (;
              (Yk = kk.parent(Yk)) !== Vk;) wk.push(Yk);
            return {
              path: Tk.concat(wk.reverse()),
              lca: Vk
            }
          }(kk, ek, Sk.v, Sk.w),
          wk = Tk.path,
          ik = Tk.lca,
          Gk = 0,
          Vk = wk[Gk],
          Yk = !0;
        for (; Ck !== Sk.w;) {
          if (Xk = kk.node(Ck), Yk) {
            for (;
              (Vk = wk[Gk]) !== ik && kk.node(Vk).maxRank < Xk.rank;) Gk++;
            Vk === ik && (Yk = !1)
          }
          if (!Yk) {
            for (; Gk < wk.length - 1 && kk.node(wk[Gk + 1]).minRank <= Xk.rank;) Gk++;
            Vk = wk[Gk]
          }
          void 0 !== Vk && kk.setParent(Ck, Vk), Ck = kk.successors(Ck)[0]
        }
      }))
    };

    function De(kk) {
      let ek = Ik(kk, "root", {}, "_root"),
        Ck = function(kk) {
          let ek = {};

          function Ck(Xk, Sk) {
            let Tk = kk.children(Xk);
            Tk && Tk.length && Tk.forEach((kk => Ck(kk, Sk + 1))), ek[Xk] = Sk
          }
          return kk.children(Se).forEach((kk => Ck(kk, 1))), ek
        }(kk),
        Xk = Object.values(Ck),
        Sk = Ok(Math.max, Xk) - 1,
        Tk = 2 * Sk + 1;
      kk.graph().nestingRoot = ek, kk.edges().forEach((ek => kk.edge(ek).minlen *= Tk));
      let wk = function(kk) {
        return kk.edges().reduce(((ek, Ck) => ek + kk.edge(Ck).weight), 0)
      }(kk) + 1;
      kk.children(Se).forEach((Xk => {
        Ee(kk, ek, Tk, wk, Sk, Ck, Xk)
      })), kk.graph().nodeRankFactor = Tk
    }

    function Ee(kk, ek, Ck, Xk, Sk, Tk, wk) {
      var ik;
      let Gk = kk.children(wk);
      if (!Gk.length) return void(wk !== ek && kk.setEdge(ek, wk, {
        weight: 0,
        minlen: Ck
      }));
      let Vk = vk(kk, "_bt"),
        Yk = vk(kk, "_bb"),
        dk = kk.node(wk);
      kk.setParent(Vk, wk), dk.borderTop = Vk, kk.setParent(Yk, wk), dk.borderBottom = Yk, Gk.forEach((ik => {
        var Gk;
        Ee(kk, ek, Ck, Xk, Sk, Tk, ik);
        let dk = kk.node(ik),
          uk = dk.borderTop ? dk.borderTop : ik,
          Kk = dk.borderBottom ? dk.borderBottom : ik,
          Qk = dk.borderTop ? Xk : 2 * Xk,
          Jk = uk !== Kk ? 1 : Sk - (null != (Gk = Tk[wk]) ? Gk : 0) + 1;
        kk.setEdge(Vk, uk, {
          weight: Qk,
          minlen: Jk,
          nestingEdge: !0
        }), kk.setEdge(Kk, Yk, {
          weight: Qk,
          minlen: Jk,
          nestingEdge: !0
        })
      })), kk.parent(wk) || kk.setEdge(ek, Vk, {
        weight: 0,
        minlen: Sk + (null != (ik = Tk[wk]) ? ik : 0)
      })
    }
    var se = function(kk) {
      kk.children(Se).forEach((function ek(Ck) {
        let Xk = kk.children(Ck),
          Sk = kk.node(Ck);
        if (Xk.length && Xk.forEach(ek), Sk && Object.hasOwn(Sk, "minRank")) {
          Sk.borderLeft = [], Sk.borderRight = [];
          for (let ek = Sk.minRank, Xk = Sk.maxRank + 1; ek < Xk; ++ek) Ie(kk, "borderLeft", "_bl", Ck, Sk, ek), Ie(kk, "borderRight", "_br", Ck, Sk, ek)
        }
      }))
    };

    function Ie(kk, ek, Ck, Xk, Sk, Tk) {
      let wk = {
          width: 0,
          height: 0,
          rank: Tk,
          borderType: ek
        },
        ik = Sk[ek][Tk - 1],
        Gk = Ik(kk, "border", wk, Ck);
      Sk[ek][Tk] = Gk, kk.setParent(Gk, Xk), ik && kk.setEdge(ik, Gk, {
        weight: 1
      })
    }

    function te(kk) {
      var ek;
      let Ck = null == (ek = kk.graph().rankdir) ? void 0 : ek.toLowerCase();
      ("bt" === Ck || "rl" === Ck) && function(kk) {
        kk.nodes().forEach((ek => ve(kk.node(ek)))), kk.edges().forEach((ek => {
          var Ck;
          let Xk = kk.edge(ek);
          null == (Ck = Xk.points) || Ck.forEach(ve), Object.hasOwn(Xk, "y") && ve(Xk)
        }))
      }(kk), ("lr" === Ck || "rl" === Ck) && (function(kk) {
        kk.nodes().forEach((ek => me(kk.node(ek)))), kk.edges().forEach((ek => {
          var Ck;
          let Xk = kk.edge(ek);
          null == (Ck = Xk.points) || Ck.forEach(me), Object.hasOwn(Xk, "x") && me(Xk)
        }))
      }(kk), We(kk))
    }

    function We(kk) {
      kk.nodes().forEach((ek => He(kk.node(ek)))), kk.edges().forEach((ek => He(kk.edge(ek))))
    }

    function He(kk) {
      let ek = kk.width;
      kk.width = kk.height, kk.height = ek
    }

    function ve(kk) {
      kk.y = -kk.y
    }

    function me(kk) {
      let ek = kk.x;
      kk.x = kk.y, kk.y = ek
    }

    function Oe(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ck = {},
        Xk = kk.nodes().filter((ek => !kk.children(ek).length)),
        Sk = Xk.map((ek => kk.node(ek).rank)),
        Tk = ee(Ok(Math.max, Sk) + 1).map((() => []));
      return Xk.sort(((ek, Ck) => kk.node(ek).rank - kk.node(Ck).rank)).forEach((function Xk(Sk) {
        if (Ck[Sk]) return;
        Ck[Sk] = !0;
        let wk = kk.node(Sk);
        Tk[wk.rank].push(Sk);
        let ik = kk.successors(Sk);
        ik && [...ik].sort(((Ck, Xk) => function(Ck, Xk) {
          let Sk = kk.node(Ck),
            Tk = kk.node(Xk);
          return oe(ek, Sk, Tk)
        }(Ck, Xk))).forEach(Xk)
      })), Tk
    }

    function ge(kk, ek) {
      let Ck = 0;
      for (let Xk = 1; Xk < ek.length; ++Xk) Ck += Ne(kk, ek[Xk - 1], ek[Xk]);
      return Ck
    }

    function Ne(kk, ek, Ck) {
      let Xk = function(kk, ek) {
          return kk.reduce(((kk, Ck, Xk) => (kk[Ck] = ek[Xk], kk)), {})
        }(Ck, Ck.map(((kk, ek) => ek))),
        Sk = ek.flatMap((ek => {
          let Ck = kk.outEdges(ek);
          return Ck ? Ck.map((ek => ({
            pos: Xk[ek.w],
            weight: kk.edge(ek).weight
          }))).sort(((kk, ek) => kk.pos - ek.pos)) : []
        })),
        Tk = 1;
      for (; Tk < Ck.length;) Tk <<= 1;
      let wk = 2 * Tk - 1;
      Tk -= 1;
      let ik = new Array(wk).fill(0),
        Gk = 0;
      return Sk.forEach((kk => {
        let ek = kk.pos + Tk;
        ik[ek] += kk.weight;
        let Ck = 0;
        for (; ek > 0;) ek % 2 && (Ck += ik[ek + 1]), ek = ek - 1 >> 1, ik[ek] += kk.weight;
        Gk += kk.weight * Ck
      })), Gk
    }

    function Be(kk, ek) {
      let Ck = {};
      return kk.forEach(((kk, ek) => {
          let Xk = {
            indegree: 0,
            in: [],
            out: [],
            vs: [kk.v],
            i: ek
          };
          void 0 !== kk.barycenter && (Xk.barycenter = kk.barycenter, Xk.weight = kk.weight), Ck[kk.v] = Xk
        })), ek.edges().forEach((kk => {
          let ek = Ck[kk.v],
            Xk = Ck[kk.w];
          void 0 !== ek && void 0 !== Xk && (Xk.indegree++, ek.out.push(Xk))
        })),
        function(kk) {
          let ek = [];

          function Ck(kk) {
            return ek => {
              ek.merged || (void 0 === ek.barycenter || void 0 === kk.barycenter || ek.barycenter >= kk.barycenter) && function(kk, ek) {
                let Ck = 0,
                  Xk = 0;
                kk.weight && (Ck += kk.barycenter * kk.weight, Xk += kk.weight), ek.weight && (Ck += ek.barycenter * ek.weight, Xk += ek.weight), kk.vs = ek.vs.concat(kk.vs), kk.barycenter = Ck / Xk, kk.weight = Xk, kk.i = Math.min(ek.i, kk.i), ek.merged = !0
              }(kk, ek)
            }
          }

          function Xk(ek) {
            return Ck => {
              Ck.in.push(ek), 0 === --Ck.indegree && kk.push(Ck)
            }
          }
          for (; kk.length;) {
            let Sk = kk.pop();
            ek.push(Sk), Sk.in.reverse().forEach(Ck(Sk)), Sk.out.forEach(Xk(Sk))
          }
          return ek.filter((kk => !kk.merged)).map((kk => Ce(kk, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Ck).filter((kk => !kk.indegree)))
    }

    function Fe(kk, ek, Ck, Xk, Sk) {
      let Tk = {},
        wk = null,
        ik = null,
        Gk = Sk;
      "boolean" == typeof ek ? (Gk = ek, Tk = {}) : ek && (Tk = ek, wk = null != Ck ? Ck : null, ik = null != Xk ? Xk : null);
      let Vk = function(kk, ek) {
          let Ck = {
            lhs: [],
            rhs: []
          };
          return kk.forEach((kk => {
            ek(kk) ? Ck.lhs.push(kk) : Ck.rhs.push(kk)
          })), Ck
        }(kk, (kk => Object.hasOwn(kk, "barycenter"))),
        Yk = Vk.lhs,
        dk = Vk.rhs.sort(((kk, ek) => ek.i - kk.i)),
        uk = [],
        Kk = 0,
        Qk = 0,
        Jk = 0;
      Yk.sort(function(kk, ek, Ck) {
        return (Xk, Sk) => {
          if (Xk.barycenter < Sk.barycenter) return -1;
          if (Xk.barycenter > Sk.barycenter) return 1;
          if (kk && ("string" == typeof Xk.vs[0] || "string" == typeof Sk.vs[0])) {
            let Ck = kk.node(Xk.vs[0]),
              Tk = kk.node(Sk.vs[0]),
              wk = oe(ek, Ck, Tk);
            if (0 !== wk) return wk
          }
          return Ck ? Sk.i - Xk.i : Xk.i - Sk.i
        }
      }(ik, wk, !!Gk));
      for (let [xk, ck] of Object.entries(Tk)) {
        let kk = Yk.findIndex((kk => kk.vs[0] === xk));
        Yk.splice(kk + 1, 0, ck)
      }
      Jk = kC(uk, dk, Jk), Yk.forEach((kk => {
        Jk += kk.vs.length, uk.push(kk.vs), Kk += kk.barycenter * kk.weight, Qk += kk.weight, Jk = kC(uk, dk, Jk)
      }));
      let Pk = {
        vs: uk.flat(1)
      };
      return Qk && (Pk.barycenter = Kk / Qk, Pk.weight = Qk), Pk
    }

    function kC(kk, ek, Ck) {
      let Xk;
      for (; ek.length && (Xk = ek[ek.length - 1]).i <= Ck;) ek.pop(), kk.push(Xk.vs), Ck++;
      return Ck
    }

    function eC(kk, ek, Ck, Xk, Sk) {
      var Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk;
      let Pk = null,
        xk = Sk;
      "boolean" == typeof Xk ? (xk = Xk, Pk = null) : void 0 !== Xk && (Pk = Xk);
      let ck = kk.children(ek),
        Ak = kk.node(ek),
        yk = Ak ? Ak.borderLeft : void 0,
        Uk = Ak ? Ak.borderRight : void 0,
        Rk = {};
      yk && (ck = ck.filter((kk => kk !== yk && kk !== Uk)));
      let lk = function(kk) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((ek => {
          let Ck = kk.inEdges(ek);
          if (!Ck || !Ck.length) return {
            v: ek
          };
          {
            let Xk = Ck.reduce(((ek, Ck) => {
              let Xk = kk.edge(Ck),
                Sk = kk.node(Ck.v);
              return {
                sum: ek.sum + Xk.weight * Sk.order,
                weight: ek.weight + Xk.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: ek,
              barycenter: Xk.sum / Xk.weight,
              weight: Xk.weight
            }
          }
        }))
      }(kk, ck);
      lk.forEach((ek => {
        if (kk.children(ek.v).length) {
          let {
            result: Xk
          } = eC(kk, ek.v, Ck, Pk, xk);
          Rk[ek.v] = Xk, Object.hasOwn(Xk, "barycenter") && function(kk, ek) {
            void 0 !== kk.barycenter ? (kk.barycenter = (kk.barycenter * kk.weight + ek.barycenter * ek.weight) / (kk.weight + ek.weight), kk.weight += ek.weight) : (kk.barycenter = ek.barycenter, kk.weight = ek.weight)
          }(ek, Xk)
        }
      }));
      let pk = Be(lk, Ck);
      ! function(kk, ek) {
        kk.forEach((kk => {
          kk.vs = kk.vs.flatMap((kk => ek[kk] ? ek[kk].vs : kk))
        }))
      }(pk, Rk);
      let nk = {},
        fk = !1;
      for (let ak = 0; ak < pk.length; ak++)
        for (let ek = ak + 1; ek < pk.length; ek++)
          if (pk[ak] && pk[ek] && null != (Tk = pk[ak]) && Tk.barycenter && null != (wk = pk[ek]) && wk.barycenter && (null == (ik = pk[ak]) ? void 0 : ik.barycenter) === pk[ek].barycenter) {
            let Ck = null != (Vk = null == (Gk = pk[ak]) ? void 0 : Gk.vs[0]) ? Vk : "",
              Xk = null != (dk = null == (Yk = pk[ek]) ? void 0 : Yk.vs[0]) ? dk : "",
              Sk = kk.node(Ck),
              Tk = kk.node(Xk);
            if ("edge" === Sk.dummy && "edge" === Tk.dummy && (null == (uk = Sk.edgeObj) ? void 0 : uk.v) === (null == (Kk = Tk.edgeObj) ? void 0 : Kk.v) && (null == (Qk = Sk.edgeObj) ? void 0 : Qk.w) === (null == (Jk = Tk.edgeObj) ? void 0 : Jk.w)) {
              if (Sk.edgeLabel.reversed) {
                nk[Xk] = pk[ak], pk.splice(ak, 1), ak--;
                break
              }
              nk[Ck] = pk[ek], pk.splice(ek, 1), ek--
            } else fk = !0
          } let Zk = Fe(pk, nk, Pk, kk, xk);
      if (yk && Uk) {
        Zk.vs = [yk, Zk.vs, Uk].flat(1);
        let ek = kk.predecessors(yk);
        if (ek && ek.length) {
          let Ck = kk.node(ek[0]),
            Xk = kk.predecessors(Uk),
            Sk = kk.node(Xk[0]);
          Object.hasOwn(Zk, "barycenter") || (Zk.barycenter = 0, Zk.weight = 0), Zk.barycenter = (Zk.barycenter * Zk.weight + Ck.order + Sk.order) / (Zk.weight + 2), Zk.weight += 2
        }
      }
      return Object.defineProperty(Zk, "result", {
        value: Zk,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Zk, "usedBias", {
        value: fk,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Zk
    }

    function CC(kk, ek, Ck, Xk) {
      Xk || (Xk = kk.nodes());
      let Sk = function(kk) {
          let ek;
          for (; kk.hasNode(ek = ke("_root")););
          return ek
        }(kk),
        Tk = new sk({
          compound: !0
        }).setGraph({
          root: Sk
        }).setDefaultNodeLabel((ek => kk.node(ek)));
      return Xk.forEach((Xk => {
        let wk = kk.node(Xk),
          ik = kk.parent(Xk);
        if (wk.rank === ek || wk.minRank <= ek && ek <= wk.maxRank) {
          Tk.setNode(Xk), Tk.setParent(Xk, ik || Sk);
          let Gk = kk[Ck](Xk);
          Gk && Gk.forEach((ek => {
            let Ck = ek.v === Xk ? ek.w : ek.v,
              Sk = Tk.edge(Ck, Xk),
              wk = void 0 !== Sk ? Sk.weight : 0;
            Tk.setEdge(Ck, Xk, {
              weight: kk.edge(ek).weight + wk
            })
          })), Object.hasOwn(wk, "minRank") && Tk.setNode(Xk, {
            borderLeft: wk.borderLeft[ek],
            borderRight: wk.borderRight[ek]
          })
        }
      })), Tk
    }

    function XC(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof ek.customOrder) return void ek.customOrder(kk, XC);
      let Xk = gk(kk),
        Sk = SC(kk, ee(1, Xk + 1), "inEdges"),
        Tk = SC(kk, ee(Xk - 1, -1, -1), "outEdges"),
        wk = Oe(kk, Ck);
      if (TC(kk, wk), ek.disableOptimalOrderHeuristic) return;
      let ik, Gk = Number.POSITIVE_INFINITY,
        Vk = ek.constraints || [];
      for (let Yk = 0, dk = 0; dk < 4; ++Yk, ++dk) {
        oC(Yk % 2 ? Sk : Tk, Yk % 4 >= 2, Vk, Ck), wk = Hk(kk);
        let ek = ge(kk, wk);
        ek < Gk ? (dk = 0, ik = Object.assign({}, wk), Gk = ek) : ek === Gk && (ik = structuredClone(wk))
      }
      TC(kk, ik)
    }

    function SC(kk, ek, Ck) {
      let Xk = new Map,
        Sk = (kk, ek) => {
          Xk.has(kk) || Xk.set(kk, []), Xk.get(kk).push(ek)
        };
      for (let Tk of kk.nodes()) {
        let ek = kk.node(Tk);
        if ("number" == typeof ek.rank && Sk(ek.rank, Tk), "number" == typeof ek.minRank && "number" == typeof ek.maxRank)
          for (let kk = ek.minRank; kk <= ek.maxRank; kk++) kk !== ek.rank && Sk(kk, Tk)
      }
      return ek.map((function(ek) {
        return CC(kk, ek, Ck, Xk.get(ek) || [])
      }))
    }

    function oC(kk, ek, Ck, Xk) {
      let Sk = !0,
        Tk = new sk;
      kk.forEach((function(kk) {
        Ck.forEach((kk => Tk.setEdge(kk.left, kk.right)));
        let wk = kk.graph().root,
          {
            result: ik,
            usedBias: Gk
          } = eC(kk, wk, Tk, Xk, Sk);
        ek && Gk && (Sk = !Sk), ik.vs.forEach(((ek, Ck) => kk.node(ek).order = Ck)),
          function(kk, ek, Ck) {
            let Xk, Sk = {};
            Ck.forEach((Ck => {
              let Tk, wk, ik = kk.parent(Ck);
              for (; ik;) {
                if (Tk = kk.parent(ik), Tk ? (wk = Sk[Tk], Sk[Tk] = ik) : (wk = Xk, Xk = ik), wk && wk !== ik) return void ek.setEdge(wk, ik);
                ik = Tk
              }
            }))
          }(kk, Tk, ik.vs)
      }))
    }

    function TC(kk, ek) {
      Object.values(ek).forEach((ek => ek.forEach(((ek, Ck) => kk.node(ek).order = Ck))))
    }

    function wC(kk, ek, Ck) {
      if (ek > Ck) {
        let kk = ek;
        ek = Ck, Ck = kk
      }
      let Xk = kk[ek];
      Xk || (kk[ek] = Xk = {}), Xk[Ck] = !0
    }

    function iC(kk, ek, Ck) {
      if (ek > Ck) {
        let kk = ek;
        ek = Ck, Ck = kk
      }
      let Xk = kk[ek];
      return void 0 !== Xk && Object.hasOwn(Xk, Ck)
    }

    function GC(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Tk = {},
        wk = function(kk, ek, Ck, Xk) {
          let Sk = new sk,
            Tk = kk.graph(),
            wk = function(kk, ek, Ck) {
              return (Xk, Sk, Tk) => {
                let wk, ik = Xk.node(Sk),
                  Gk = Xk.node(Tk),
                  Vk = 0;
                if (Vk += ik.width / 2, Object.hasOwn(ik, "labelpos")) switch (ik.labelpos.toLowerCase()) {
                  case "l":
                    wk = -ik.width / 2;
                    break;
                  case "r":
                    wk = ik.width / 2
                }
                if (wk && (Vk += Ck ? wk : -wk), wk = void 0, Vk += (ik.dummy ? ek : kk) / 2, Vk += (Gk.dummy ? ek : kk) / 2, Vk += Gk.width / 2, Object.hasOwn(Gk, "labelpos")) switch (Gk.labelpos.toLowerCase()) {
                  case "l":
                    wk = Gk.width / 2;
                    break;
                  case "r":
                    wk = -Gk.width / 2
                }
                return wk && (Vk += Ck ? wk : -wk), Vk
              }
            }(Tk.nodesep, Tk.edgesep, Xk);
          return ek.forEach((ek => {
            let Xk;
            ek.forEach((ek => {
              let Tk = Ck[ek];
              if (void 0 !== Tk) {
                if (Sk.setNode(Tk), void 0 !== Xk) {
                  let ik = Ck[Xk];
                  if (void 0 !== ik) {
                    let Ck = Sk.edge(ik, Tk);
                    Sk.setEdge(ik, Tk, Math.max(wk(kk, ek, Xk), Ck || 0))
                  }
                }
                Xk = ek
              }
            }))
          })), Sk
        }(kk, ek, Ck, Sk),
        ik = Sk ? "borderLeft" : "borderRight";

      function Gk(kk, ek) {
        let Ck = wk.nodes().slice(),
          Xk = {},
          Sk = Ck.pop();
        for (; Sk;) {
          if (Xk[Sk]) kk(Sk);
          else {
            Xk[Sk] = !0, Ck.push(Sk);
            for (let kk of ek(Sk)) Ck.push(kk)
          }
          Sk = Ck.pop()
        }
      }
      return Gk((function(kk) {
        let ek = wk.inEdges(kk);
        Tk[kk] = ek ? ek.reduce(((kk, ek) => {
          var Ck;
          let Xk = null != (Ck = Tk[ek.v]) ? Ck : 0,
            Sk = wk.edge(ek);
          return Math.max(kk, Xk + (void 0 !== Sk ? Sk : 0))
        }), 0) : 0
      }), (function(kk) {
        return wk.predecessors(kk) || []
      })), Gk((function(ek) {
        let Ck = wk.outEdges(ek),
          Xk = Number.POSITIVE_INFINITY;
        Ck && (Xk = Ck.reduce(((kk, ek) => {
          let Ck = Tk[ek.w],
            Xk = wk.edge(ek);
          return Math.min(kk, (void 0 !== Ck ? Ck : 0) - (void 0 !== Xk ? Xk : 0))
        }), Number.POSITIVE_INFINITY));
        let Sk = kk.node(ek);
        Xk !== Number.POSITIVE_INFINITY && Sk.borderType !== ik && (Tk[ek] = Math.max(void 0 !== Tk[ek] ? Tk[ek] : 0, Xk))
      }), (function(kk) {
        return wk.successors(kk) || []
      })), Object.keys(Xk).forEach((kk => {
        var ek;
        let Xk = Ck[kk];
        void 0 !== Xk && (Tk[kk] = null != (ek = Tk[Xk]) ? ek : 0)
      })), Tk
    }

    function VC(kk, ek) {
      let Ck, Xk = Hk(kk),
        Sk = Object.assign(function(kk, ek) {
          let Ck = {};
          return ek.length && ek.reduce((function(ek, Xk) {
            let Sk = 0,
              Tk = 0,
              wk = ek.length,
              ik = Xk[Xk.length - 1];
            return Xk.forEach(((ek, Gk) => {
              let Vk = function(kk, ek) {
                  if (kk.node(ek).dummy) {
                    let Ck = kk.predecessors(ek);
                    if (Ck) return Ck.find((ek => kk.node(ek).dummy))
                  }
                }(kk, ek),
                Yk = Vk ? kk.node(Vk).order : wk;
              (Vk || ek === ik) && (Xk.slice(Tk, Gk + 1).forEach((ek => {
                let Xk = kk.predecessors(ek);
                Xk && Xk.forEach((Xk => {
                  let Tk = kk.node(Xk),
                    wk = Tk.order;
                  (wk < Sk || Yk < wk) && (!Tk.dummy || !kk.node(ek).dummy) && wC(Ck, Xk, ek)
                }))
              })), Tk = Gk + 1, Sk = Yk)
            })), Xk
          })), Ck
        }(kk, Xk), function(kk, ek) {
          let Ck = {};

          function Xk(ek, Xk, Sk, Tk, wk) {
            ee(Xk, Sk).forEach((Xk => {
              let Sk = ek[Xk];
              if (void 0 !== Sk && kk.node(Sk).dummy) {
                let ek = kk.predecessors(Sk);
                ek && ek.forEach((ek => {
                  if (void 0 === ek) return;
                  let Xk = kk.node(ek);
                  Xk.dummy && (Xk.order < Tk || Xk.order > wk) && wC(Ck, ek, Sk)
                }))
              }
            }))
          }
          return ek.length && ek.reduce((function(ek, Ck) {
            let Sk = -1,
              Tk = -1,
              wk = 0;
            return Ck.forEach(((ik, Gk) => {
              if ("border" === kk.node(ik).dummy) {
                let ek = kk.predecessors(ik);
                if (ek && ek.length) {
                  let ik = ek[0];
                  if (void 0 === ik) return;
                  Tk = kk.node(ik).order, Xk(Ck, wk, Gk, Sk, Tk), wk = Gk, Sk = Tk
                }
              }
              Xk(Ck, wk, Ck.length, Tk, ek.length)
            })), Ck
          })), Ck
        }(kk, Xk)),
        Tk = {};
      ["u", "d"].forEach((wk => {
        Ck = "u" === wk ? Xk : Object.values(Xk).reverse(), ["l", "r"].forEach((Xk => {
          "r" === Xk && (Ck = Ck.map((kk => Object.values(kk).reverse())));
          let ik = function(kk, ek, Ck, Xk, Sk) {
              let Tk = {},
                wk = {},
                ik = {};
              return ek.forEach((kk => {
                kk.forEach(((kk, ek) => {
                  Tk[kk] = kk, wk[kk] = kk, ik[kk] = ek
                }))
              })), ek.forEach((ek => {
                let Gk = -1,
                  Vk = -1,
                  Yk = !1,
                  dk = ek,
                  uk = ek.findIndex((ek => (null == Sk ? void 0 : Sk.includes(ek)) || YC(ek, kk, Sk)));
                uk > 0 && (dk = [ek[uk], ...ek.slice(0, uk), ...ek.slice(uk + 1)], Yk = !0), dk.forEach((ek => {
                  var dk;
                  let uk = Xk(ek);
                  if (uk && uk.length) {
                    null != Sk && Sk.includes(ek) && (uk = uk.filter((ek => YC(ek, kk, Sk))));
                    let Xk = uk.sort(((kk, ek) => {
                        let Ck = ik[kk],
                          Xk = ik[ek];
                        return (void 0 !== Ck ? Ck : 0) - (void 0 !== Xk ? Xk : 0)
                      })),
                      Kk = (Xk.length - 1) / 2;
                    for (let kk = Math.floor(Kk), Sk = Math.ceil(Kk); kk <= Sk; ++kk) {
                      let Sk = Xk[kk];
                      if (void 0 === Sk) continue;
                      let uk = ik[Sk];
                      if (void 0 !== uk && wk[ek] === ek && Gk < uk && ik[Sk] !== Vk && !iC(Ck, ek, Sk)) {
                        let kk = Tk[Sk];
                        void 0 !== kk && (wk[Sk] = ek, wk[ek] = Tk[ek] = kk, Gk = uk, Yk && (Gk = -1, Vk = null != (dk = ik[Sk]) ? dk : -1, Yk = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Tk,
                align: wk
              }
            }(kk, Ck, Sk, (ek => ("u" === wk ? kk.predecessors(ek) : kk.successors(ek)) || []), ek),
            Gk = GC(kk, Ck, ik.root, ik.align, "r" === Xk);
          "r" === Xk && (Gk = Xe(Gk, (kk => -kk))), Tk[wk + Xk] = Gk
        }))
      }));
      let wk = function(kk, ek) {
        return Object.values(ek).reduce(((ek, Ck) => {
          let Xk = Number.NEGATIVE_INFINITY,
            Sk = Number.POSITIVE_INFINITY;
          Object.entries(Ck).forEach((ek => {
            let [Ck, Tk] = ek, wk = function(kk, ek) {
              return kk.node(ek).width
            }(kk, Ck) / 2;
            Xk = Math.max(Tk + wk, Xk), Sk = Math.min(Tk - wk, Sk)
          }));
          let Tk = Xk - Sk;
          return Tk < ek[0] && (ek = [Tk, Ck]), ek
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(kk, Tk);
      return function(kk, ek) {
          let Ck = Object.values(ek),
            Xk = Ok(Math.min, Ck),
            Sk = Ok(Math.max, Ck);
          ["u", "d"].forEach((Ck => {
            ["l", "r"].forEach((Tk => {
              let wk = Ck + Tk,
                ik = kk[wk];
              if (!ik || ik === ek) return;
              let Gk = Object.values(ik),
                Vk = Xk - Ok(Math.min, Gk);
              "l" !== Tk && (Vk = Sk - Ok(Math.max, Gk)), Vk && (kk[wk] = Xe(ik, (kk => kk + Vk)))
            }))
          }))
        }(Tk, wk),
        function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Ck = kk.ul;
          return Ck ? Xe(Ck, ((Ck, Xk) => {
            var Sk, Tk;
            if (ek) {
              let Ck = ek.toLowerCase(),
                Sk = kk[Ck];
              if (Sk && void 0 !== Sk[Xk]) return Sk[Xk]
            }
            let wk = Object.values(kk).map((kk => {
              let ek = kk[Xk];
              return void 0 !== ek ? ek : 0
            })).sort(((kk, ek) => kk - ek));
            return ((null != (Sk = wk[1]) ? Sk : 0) + (null != (Tk = wk[2]) ? Tk : 0)) / 2
          })) : {}
        }(Tk, kk.graph().align)
    }

    function YC(kk, ek, Ck) {
      var Xk;
      if (!Ck) return !1;
      let Sk = null == (Xk = ek.node(kk)) ? void 0 : Xk.edgeObj;
      if (!Sk || ek.node(kk).edgeLabel.reversed) return !1;
      let Tk = Ck.indexOf(null == Sk ? void 0 : Sk.v),
        wk = Ck.indexOf(null == Sk ? void 0 : Sk.w);
      return -1 !== Tk && -1 !== wk && Tk === (wk + 1) % Ck.length || Tk === (wk - 1) % Ck.length
    }

    function dC(kk, ek) {
      (function(kk) {
        let ek = Hk(kk),
          Ck = kk.graph(),
          Xk = Ck.ranksep,
          Sk = Ck.rankalign,
          Tk = 0;
        ek.forEach((ek => {
          let Ck = ek.reduce(((ek, Ck) => {
            var Xk;
            let Sk = null != (Xk = kk.node(Ck).height) ? Xk : 0;
            return ek > Sk ? ek : Sk
          }), 0);
          ek.forEach((ek => {
            let Xk = kk.node(ek);
            Xk.y = "top" === Sk ? Tk + Xk.height / 2 : "bottom" === Sk ? Tk + Ck - Xk.height / 2 : Tk + Ck / 2
          })), Tk += Ck + Xk
        }))
      })(kk = tk(kk)), Object.entries(VC(kk, ek)).forEach((ek => {
        let [Ck, Xk] = ek;
        return kk.node(Ck).x = Xk
      }))
    }
    var uC = new WeakMap;

    function KC(kk) {
      return JC(kk, Bk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), kk
    }

    function QC(kk, ek, Ck) {
      let Xk = ek;
      for (; void 0 !== Xk;) {
        let ek = kk.parent(Xk);
        if (ek === Ck) return Xk;
        Xk = ek
      }
    }

    function JC(kk, ek, Ck) {
      var Xk;
      let Sk = kk.nodes().filter((ek => kk.children(ek).length)),
        Tk = {};
      Sk.forEach((Xk => {
        let Sk = kk.node(Xk);
        if (Sk && Sk.rankdir) {
          let wk = new sk({
            multigraph: !0,
            compound: !0
          });
          wk.setGraph({
            rankdir: Sk.rankdir
          });
          let ik = kk.children(Xk);
          ik.forEach((ek => {
            let Ck = {
              ...kk.node(ek)
            };
            wk.setNode(ek, Ck);
            let Sk = kk.parent(ek);
            Sk && Sk !== Xk && ik.includes(Sk) && wk.setParent(ek, Sk)
          }));
          let Gk = new Set;
          kk.edges().forEach((ek => {
            let Ck = QC(kk, ek.v, Xk),
              Sk = QC(kk, ek.w, Xk);
            if (Ck && Sk && Ck !== Sk) {
              let Xk = `${Ck}\0${Sk}`;
              Gk.has(Xk) || (Gk.add(Xk), wk.setEdge(Ck, Sk, {
                ...kk.edge(ek)
              }))
            }
          })), JC(wk, ek, Ck);
          let Vk = fC(wk);
          PC(Vk, ek, Ck, null), xC(wk, Vk);
          let Yk = 1 / 0,
            dk = 1 / 0,
            uk = -1 / 0,
            Kk = -1 / 0;
          wk.nodes().forEach((kk => {
            if (kk === Xk) return;
            let ek = wk.node(kk);
            ek && "number" == typeof ek.x && "number" == typeof ek.y && "number" == typeof ek.width && "number" == typeof ek.height && (Yk = Math.min(Yk, ek.x - ek.width / 2), uk = Math.max(uk, ek.x + ek.width / 2), dk = Math.min(dk, ek.y - ek.height / 2), Kk = Math.max(Kk, ek.y + ek.height / 2))
          })), (!isFinite(Yk) || !isFinite(dk) || !isFinite(uk) || !isFinite(Kk)) && (Yk = dk = 0, uk = Kk = 0);
          let Qk = uk - Yk,
            Jk = Kk - dk;
          Tk[Xk] = {
            minX: Yk,
            Ye: dk,
            maxX: uk,
            de: Kk,
            width: Qk,
            height: Jk,
            offsetX: Yk,
            offsetY: dk
          }, Sk._dagreClusterSubgraph = wk
        }
      }));
      let wk = [],
        ik = new Map;
      Sk.forEach((ek => {
        let Ck = kk.node(ek);
        Ck && Ck.rankdir && Tk[ek] && ik.set(ek, (kk.children(ek) || []).filter((kk => kk !== ek)))
      }));
      let Gk = new Set([...ik.values()].flat()),
        Vk = new Map;
      ik.forEach(((ek, Ck) => {
        Gk.has(Ck) || Vk.set(Ck, (ek => {
          let Ck = [],
            Xk = (kk.children(ek) || []).filter((kk => kk !== ek));
          for (; Xk.length > 0;) {
            let ek = Xk.shift();
            Ck.push(ek), (kk.children(ek) || []).filter((kk => kk !== ek)).forEach((kk => Xk.push(kk)))
          }
          return Ck
        })(Ck))
      }));
      let Yk = new Set([...Vk.values()].flat()),
        dk = kk => {
          for (let [ek, Ck] of Vk)
            if (Ck.includes(kk)) return ek;
          return kk
        },
        uk = [];
      kk.edges().forEach((ek => {
        (Yk.has(ek.v) || Yk.has(ek.w)) && uk.push({
          edge: ek,
          label: kk.edge(ek)
        })
      }));
      let Kk = new Map;
      Yk.forEach((ek => {
        let Ck = kk.parent(ek);
        Kk.set(ek, "string" == typeof Ck ? Ck : void 0)
      })), Vk.forEach(((ek, Ck) => {
        let Xk = kk.node(Ck),
          Sk = [];
        ek.forEach((ek => {
          let Ck = kk.node(ek);
          Ck && (Sk.push({
            id: ek,
            node: Ck,
            parent: Kk.get(ek)
          }), kk.removeNode(ek))
        }));
        let ik = uk.filter((kk => {
            let {
              edge: Ck
            } = kk;
            return ek.includes(Ck.v) || ek.includes(Ck.w)
          })),
          Gk = Tk[Ck];
        Xk && (wk.push({
          clusterId: Ck,
          subgraph: Xk._dagreClusterSubgraph,
          bounds: Gk,
          children: ek,
          removedNodes: Sk,
          removedEdges: ik
        }), Xk.width = Gk.width, Xk.height = Gk.height)
      }));
      let Qk = new Set;
      uk.forEach((ek => {
        let {
          edge: Ck,
          label: Xk
        } = ek, Sk = dk(Ck.v), Tk = dk(Ck.w);
        if (Sk !== Tk && kk.hasNode(Sk) && kk.hasNode(Tk)) {
          let ek = `${Sk}\0${Tk}`;
          Qk.has(ek) || (Qk.add(ek), kk.setEdge(Sk, Tk, {
            ...Xk,
            width: 0,
            height: 0
          }))
        }
      }));
      let Jk = fC(kk),
        Pk = PC(Jk, ek, Ck, null != (Xk = uC.get(kk)) ? Xk : null);
      uC.set(kk, Pk), xC(kk, Jk), Qk.forEach((ek => {
        let Ck = ek.indexOf("\0"),
          Xk = ek.slice(0, Ck),
          Sk = ek.slice(Ck + 1);
        kk.hasEdge(Xk, Sk) && kk.removeEdge(Xk, Sk)
      })), wk.forEach((ek => {
        let {
          clusterId: Ck,
          subgraph: Xk,
          bounds: Sk,
          removedNodes: Tk,
          removedEdges: wk
        } = ek;
        var ik, Gk;
        let Vk = kk.node(Ck),
          Yk = null != (ik = null == Vk ? void 0 : Vk.x) ? ik : 0,
          dk = null != (Gk = null == Vk ? void 0 : Vk.y) ? Gk : 0,
          uk = (Sk.minX + Sk.maxX) / 2,
          Kk = (Sk.Ye + Sk.de) / 2;
        Tk.forEach((ek => {
          let {
            id: Ck,
            node: Xk,
            parent: Sk
          } = ek;
          kk.setNode(Ck, Xk), void 0 !== Sk && kk.setParent(Ck, Sk)
        })), wk.forEach((ek => {
          let {
            edge: Ck,
            label: Xk
          } = ek;
          kk.setEdge(Ck, Xk)
        })), Xk.nodes().forEach((ek => {
          if (ek === Ck) return;
          let Sk = Xk.node(ek),
            Tk = kk.node(ek);
          Tk && Sk && "number" == typeof Sk.x && "number" == typeof Sk.y && (Tk.x = Yk + (Sk.x - uk), Tk.y = dk + (Sk.y - Kk))
        })), delete Vk._dagreClusterSubgraph
      })), Sk.forEach((ek => {
        var Ck, Xk;
        let Sk = kk.node(ek),
          wk = Tk[ek];
        if (Sk && Sk.rankdir && Sk._dagreClusterSubgraph && wk) {
          let Tk = Sk._dagreClusterSubgraph,
            ik = null != (Ck = Sk.x) ? Ck : 0,
            Gk = null != (Xk = Sk.y) ? Xk : 0,
            Vk = (wk.minX + wk.maxX) / 2,
            Yk = (wk.Ye + wk.de) / 2;
          Tk.nodes().forEach((Ck => {
            if (Ck === ek) return;
            let Xk = Tk.node(Ck),
              Sk = kk.node(Ck);
            if (Sk && Xk && "number" == typeof Xk.x && "number" == typeof Xk.y) {
              let kk = Xk.x - Vk,
                ek = Xk.y - Yk;
              Sk.x = ik + kk, Sk.y = Gk + ek
            }
          })), delete Sk._dagreClusterSubgraph
        }
      }))
    }

    function PC(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Sk, Tk;
      let wk = !1 !== (null == Ck ? void 0 : Ck.useDynamic),
        ik = wk && null != (Sk = null == Xk ? void 0 : Xk.graph) ? Sk : null,
        Gk = wk && null != (Tk = null == Xk ? void 0 : Xk.rawNodes) ? Tk : null;
      ek("    makeSpaceForEdgeLabels", (() => function(kk) {
        let ek = kk.graph();
        ek.ranksep /= 2, kk.edges().forEach((Ck => {
          var Xk;
          let Sk = kk.edge(Ck);
          Sk.minlen *= 2, "c" !== (null != (Xk = Sk.labelpos) ? Xk : "r").toLowerCase() && ("TB" === ek.rankdir || "BT" === ek.rankdir ? Sk.width += Sk.labeloffset : Sk.height += Sk.labeloffset)
        }))
      }(kk))), ek("    removeSelfEdges", (() => function(kk) {
        kk.edges().forEach((ek => {
          if (ek.v === ek.w) {
            let Ck = kk.node(ek.v);
            Ck.selfEdges || (Ck.selfEdges = []), Ck.selfEdges.push({
              e: ek,
              label: kk.edge(ek)
            }), kk.removeEdge(ek)
          }
        }))
      }(kk))), ek("    acyclic", (() => Ke(kk, ik))), ek("    nestingGraph.run", (() => De(kk))), ek("    rank", (() => je(tk(kk)))), ek("    injectEdgeLabelProxies", (() => function(kk) {
        kk.edges().forEach((ek => {
          let Ck = kk.edge(ek);
          if (Ck.width && Ck.height) {
            let Ck = kk.node(ek.v),
              Xk = {
                rank: (kk.node(ek.w).rank - Ck.rank) / 2 + Ck.rank,
                e: ek
              };
            Ik(kk, "edge-proxy", Xk, "_ep")
          }
        }))
      }(kk))), ek("    removeEmptyRanks", (() => function(kk) {
        let ek = kk.nodes().map((ek => kk.node(ek).rank)).filter((kk => void 0 !== kk)),
          Ck = Ok(Math.min, ek),
          Xk = [];
        kk.nodes().forEach((ek => {
          let Sk = kk.node(ek).rank - Ck;
          Xk[Sk] || (Xk[Sk] = []), Xk[Sk].push(ek)
        }));
        let Sk = 0,
          Tk = kk.graph().nodeRankFactor;
        Array.from(Xk).forEach(((ek, Ck) => {
          void 0 === ek && Ck % Tk !== 0 ? --Sk : void 0 !== ek && Sk && ek.forEach((ek => kk.node(ek).rank += Sk))
        }))
      }(kk))), ek("    nestingGraph.cleanup", (() => function(kk) {
        let ek = kk.graph();
        kk.removeNode(ek.nestingRoot), delete ek.nestingRoot, kk.edges().forEach((ek => {
          kk.edge(ek).nestingEdge && kk.removeEdge(ek)
        }))
      }(kk))), ek("    normalizeRanks", (() => function(kk) {
        let ek = kk.nodes().map((ek => {
            let Ck = kk.node(ek).rank;
            return void 0 === Ck ? Number.MAX_VALUE : Ck
          })),
          Ck = Ok(Math.min, ek);
        kk.nodes().forEach((ek => {
          let Xk = kk.node(ek);
          Object.hasOwn(Xk, "rank") && (Xk.rank -= Ck)
        }))
      }(kk))), ek("    assignRankMinMax", (() => function(kk) {
        let ek = 0;
        kk.nodes().forEach((Ck => {
          let Xk = kk.node(Ck);
          Xk.borderTop && (Xk.minRank = kk.node(Xk.borderTop).rank, Xk.maxRank = kk.node(Xk.borderBottom).rank, ek = Math.max(ek, Xk.maxRank))
        })), kk.graph().maxRank = ek
      }(kk))), ek("    removeEdgeLabelProxies", (() => function(kk) {
        kk.nodes().forEach((ek => {
          let Ck = kk.node(ek);
          if ("edge-proxy" === Ck.dummy) {
            let Xk = Ck;
            kk.edge(Xk.e).labelRank = Ck.rank, kk.removeNode(ek)
          }
        }))
      }(kk))), ek("    normalize.run", (() => Qe(kk))), ek("    parentDummyChains", (() => he(kk))), ek("    addBorderSegments", (() => se(kk))), ek("    order", (() => XC(kk, Ck, Gk))), ek("    insertSelfEdges", (() => function(kk) {
        Hk(kk).forEach((ek => {
          let Ck = 0;
          ek.forEach(((ek, Xk) => {
            let Sk = kk.node(ek);
            "number" != typeof Sk.rank && (Sk.rank = 0), Sk.order = Xk + Ck, (Sk.selfEdges || []).forEach((ek => {
              Ik(kk, "selfedge", {
                width: ek.label.width,
                height: ek.label.height,
                rank: Sk.rank,
                order: Xk + ++Ck,
                e: ek.e,
                edgeLabel: ek.label
              }, "_se"), (!Array.isArray(ek.label.points) || 7 !== ek.label.points.length) && (ek.label.points = [{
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
            })), delete Sk.selfEdges
          }))
        }))
      }(kk))), ek("    adjustCoordinateSystem", (() => function(kk) {
        var ek;
        let Ck = null == (ek = kk.graph().rankdir) ? void 0 : ek.toLowerCase();
        ("lr" === Ck || "rl" === Ck) && We(kk)
      }(kk))), ek("    position", (() => dC(kk, Ck.corePath))), ek("    positionSelfEdges", (() => function(kk) {
        kk.nodes().forEach((ek => {
          let Ck = kk.node(ek),
            Xk = kk => "number" == typeof kk && isFinite(kk);
          if ("selfedge" === Ck.dummy) {
            let Sk = Ck,
              Tk = kk.node(Sk.e.v),
              wk = Xk(null == Tk ? void 0 : Tk.x) ? Tk.x : 0,
              ik = Xk(null == Tk ? void 0 : Tk.y) ? Tk.y : 0,
              Gk = Xk(null == Tk ? void 0 : Tk.width) ? Tk.width : 0,
              Vk = Xk(null == Tk ? void 0 : Tk.height) ? Tk.height : 0,
              Yk = Xk(Ck.x) ? Ck.x : wk,
              dk = Xk(Ck.y) ? Ck.y : ik,
              uk = Gk / 2,
              Kk = Vk / 2;
            Sk.edgeLabel.points = [{
              x: Yk + uk,
              y: dk - Kk
            }, {
              x: Yk + uk,
              y: dk - Kk
            }, {
              x: Yk,
              y: dk
            }, {
              x: Yk - uk,
              y: dk + Kk
            }, {
              x: Yk - uk,
              y: dk + Kk
            }, {
              x: Yk,
              y: dk
            }, {
              x: Yk,
              y: dk
            }], Sk.edgeLabel.x = Yk, Sk.edgeLabel.y = dk, kk.setEdge(Sk.e, Sk.edgeLabel), kk.removeNode(ek)
          } else Ck && Array.isArray(Ck.selfEdges) && Ck.selfEdges.forEach((kk => {
            if (!Array.isArray(kk.label.points) || 7 !== kk.label.points.length) {
              let ek = Xk(Ck.x) ? Ck.x : 0,
                Sk = Xk(Ck.y) ? Ck.y : 0,
                Tk = (Xk(Ck.width) ? Ck.width : 0) / 2,
                wk = (Xk(Ck.height) ? Ck.height : 0) / 2;
              kk.label.points = [{
                x: ek + Tk,
                y: Sk - wk
              }, {
                x: ek + Tk,
                y: Sk - wk
              }, {
                x: ek,
                y: Sk
              }, {
                x: ek - Tk,
                y: Sk + wk
              }, {
                x: ek - Tk,
                y: Sk + wk
              }, {
                x: ek,
                y: Sk
              }, {
                x: ek,
                y: Sk
              }]
            }
          }))
        }))
      }(kk)));
      let Vk = JSON.parse(JSON.stringify(kk._nodes));
      return ek("    removeBorderNodes", (() => function(kk) {
        kk.nodes().forEach((ek => {
          if (kk.children(ek).length) {
            let Ck = kk.node(ek),
              Xk = kk.node(Ck.borderTop),
              Sk = kk.node(Ck.borderBottom),
              Tk = kk.node(Ck.borderLeft[Ck.borderLeft.length - 1]),
              wk = kk.node(Ck.borderRight[Ck.borderRight.length - 1]);
            Ck.width = Math.abs(wk.x - Tk.x), Ck.height = Math.abs(Sk.y - Xk.y), Ck.x = Tk.x + Ck.width / 2, Ck.y = Xk.y + Ck.height / 2
          }
        })), kk.nodes().forEach((ek => {
          "border" === kk.node(ek).dummy && kk.removeNode(ek)
        }))
      }(kk))), ek("    normalize.undo", (() => function(kk) {
        kk.graph().dummyChains.forEach((ek => {
          let Ck, Xk = kk.node(ek),
            Sk = Xk.edgeLabel;
          for (kk.setEdge(Xk.edgeObj, Sk); Xk.dummy;) Ck = kk.successors(ek)[0], kk.removeNode(ek), Sk.points.push({
            x: Xk.x,
            y: Xk.y
          }), "edge-label" === Xk.dummy && (Sk.x = Xk.x, Sk.y = Xk.y, Sk.width = Xk.width, Sk.height = Xk.height), ek = Ck, Xk = kk.node(ek)
        }))
      }(kk))), ek("    fixupEdgeLabelCoords", (() => function(kk) {
        kk.edges().forEach((ek => {
          let Ck = kk.edge(ek);
          if (Object.hasOwn(Ck, "x")) switch (("l" === Ck.labelpos || "r" === Ck.labelpos) && (Ck.width -= Ck.labeloffset), Ck.labelpos) {
            case "l":
              Ck.x -= Ck.width / 2 + Ck.labeloffset;
              break;
            case "r":
              Ck.x += Ck.width / 2 + Ck.labeloffset
          }
        }))
      }(kk))), ek("    undoCoordinateSystem", (() => te(kk))), ek("    translateGraph", (() => function(kk) {
        let ek = Number.POSITIVE_INFINITY,
          Ck = 0,
          Xk = Number.POSITIVE_INFINITY,
          Sk = 0,
          Tk = kk.graph(),
          wk = Tk.marginx || 0,
          ik = Tk.marginy || 0;

        function Gk(kk) {
          let Tk = kk.x,
            wk = kk.y,
            ik = kk.width,
            Gk = kk.height;
          ek = Math.min(ek, Tk - ik / 2), Ck = Math.max(Ck, Tk + ik / 2), Xk = Math.min(Xk, wk - Gk / 2), Sk = Math.max(Sk, wk + Gk / 2)
        }
        kk.nodes().forEach((ek => Gk(kk.node(ek)))), kk.edges().forEach((ek => {
          let Ck = kk.edge(ek);
          Object.hasOwn(Ck, "x") && Gk(Ck)
        })), ek -= wk, Xk -= ik, kk.nodes().forEach((Ck => {
          let Sk = kk.node(Ck);
          Sk.x -= ek, Sk.y -= Xk
        })), kk.edges().forEach((Ck => {
          let Sk = kk.edge(Ck);
          Sk.points.forEach((kk => {
            kk.x -= ek, kk.y -= Xk
          })), Object.hasOwn(Sk, "x") && (Sk.x -= ek), Object.hasOwn(Sk, "y") && (Sk.y -= Xk)
        })), Tk.width = Ck - ek + wk, Tk.height = Sk - Xk + ik
      }(kk))), ek("    assignNodeIntersects", (() => function(kk) {
        kk.edges().forEach((ek => {
          if (ek.v === ek.w) return;
          let Ck, Xk, Sk = kk.edge(ek),
            Tk = kk.node(ek.v),
            wk = kk.node(ek.w);
          Sk.points ? (Ck = Sk.points[0], Xk = Sk.points[Sk.points.length - 1]) : (Sk.points = [], Ck = wk, Xk = Tk), Sk.points.unshift(Wk(Tk, Ck)), Sk.points.push(Wk(wk, Xk))
        }))
      }(kk))), ek("    reversePoints", (() => function(kk) {
        kk.edges().forEach((ek => {
          let Ck = kk.edge(ek);
          Ck.reversed && Ck.points.reverse()
        }))
      }(kk))), ek("    acyclic.undo", (() => function(kk) {
        kk.edges().forEach((ek => {
          let Ck = kk.edge(ek);
          if (Ck.reversed) {
            kk.removeEdge(ek);
            let Xk = Ck.forwardName;
            delete Ck.reversed, delete Ck.forwardName, kk.setEdge(ek.w, ek.v, Ck, Xk)
          }
        }))
      }(kk))), {
        graph: kk,
        rawNodes: Vk
      }
    }

    function xC(kk, ek) {
      kk.nodes().forEach((Ck => {
        let Xk = kk.node(Ck),
          Sk = ek.node(Ck);
        Xk && (Xk.x = Sk.x, Xk.y = Sk.y, Xk.order = Sk.order, Xk.rank = Sk.rank, ek.children(Ck).length && (Xk.width = Sk.width, Xk.height = Sk.height))
      })), kk.edges().forEach((Ck => {
        let Xk = kk.edge(Ck),
          Sk = ek.edge(Ck);
        Xk.points = Sk.points, Object.hasOwn(Sk, "x") && (Xk.x = Sk.x, Xk.y = Sk.y)
      })), kk.graph().width = ek.graph().width, kk.graph().height = ek.graph().height
    }
    var cC = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      AC = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      yC = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      UC = ["width", "height", "rank"],
      RC = {
        width: 0,
        height: 0
      },
      lC = ["minlen", "weight", "width", "height", "labeloffset"],
      pC = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      nC = ["labelpos"];

    function fC(kk) {
      let ek = new sk({
          multigraph: !0,
          compound: !0
        }),
        Ck = aC(kk.graph());
      return ek.setGraph(Object.assign({}, AC, ZC(Ck, cC), Ce(Ck, yC))), kk.nodes().forEach((Ck => {
        let Xk = ZC(aC(kk.node(Ck)), UC);
        Object.keys(RC).forEach((kk => {
          void 0 === Xk[kk] && (Xk[kk] = RC[kk])
        })), ek.setNode(Ck, Xk);
        let Sk = kk.parent(Ck);
        void 0 !== Sk && ek.setParent(Ck, Sk)
      })), kk.edges().forEach((Ck => {
        let Xk = aC(kk.edge(Ck));
        ek.setEdge(Ck, Object.assign({}, pC, ZC(Xk, lC), Ce(Xk, nC)))
      })), ek
    }

    function ZC(kk, ek) {
      return Xe(Ce(kk, ek), Number)
    }

    function aC(kk) {
      let ek = {};
      return kk && Object.entries(kk).forEach((kk => {
        let [Ck, Xk] = kk;
        "string" == typeof Ck && (Ck = Ck.toLowerCase()), ek[Ck] = Xk
      })), ek
    }

    function qC(kk) {
      let ek = Hk(kk),
        Ck = new sk({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return kk.nodes().forEach((ek => {
        Ck.setNode(ek, {
          label: ek
        }), Ck.setParent(ek, "layer" + kk.node(ek).rank)
      })), kk.edges().forEach((kk => Ck.setEdge(kk.v, kk.w, {}, kk.name))), ek.forEach(((kk, ek) => {
        let Xk = "layer" + ek;
        Ck.setNode(Xk, {
          rank: "same"
        }), kk.reduce(((kk, ek) => (Ck.setEdge(kk, ek, {
          style: "invis"
        }), ek)))
      })), Ck
    }
    var bC = {
        time: Nk,
        notime: Bk
      },
      rC = {
        graphlib: Tk,
        version: Te,
        layout: KC,
        debug: qC,
        util: {
          time: Nk,
          notime: Bk
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);