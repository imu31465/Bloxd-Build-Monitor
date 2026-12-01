/*! For license information please see 31brog.135.c6c2dbde.chunk.js.LICENSE.txt */
export const id = 135;
export const ids = [135];
export const modules = {
  7701: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Graph: () => Or,
      debug: () => Ft,
      default: () => nt,
      graphlib: () => Kr,
      layout: () => qt,
      util: () => it,
      version: () => KL
    });
    var pr = Object.defineProperty,
      sr = (rr, Lr, tr) => ((rr, Lr, tr) => Lr in rr ? pr(rr, Lr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: tr
      }) : rr[Lr] = tr)(rr, "symbol" != typeof Lr ? Lr + "" : Lr, tr),
      Kr = {};
    ((rr, Lr) => {
      for (var tr in Lr) pr(rr, tr, {
        get: Lr[tr],
        enumerable: !0
      })
    })(Kr, {
      Graph: () => Or,
      alg: () => Zr
    });
    var Cr = Object.defineProperty,
      br = (rr, Lr) => {
        for (var tr in Lr) Cr(rr, tr, {
          get: Lr[tr],
          enumerable: !0
        })
      },
      kr = class {
        constructor(rr) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, rr && (this._isDirected = !("directed" in rr) || rr.directed, this._isMultigraph = "multigraph" in rr && rr.multigraph, this._isCompound = "compound" in rr && rr.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(rr) {
          return this._label = rr, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(rr) {
          return this._defaultNodeLabelFn = "function" != typeof rr ? () => rr : rr, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((rr => 0 === Object.keys(this._in[rr]).length))
        }
        sinks() {
          return this.nodes().filter((rr => 0 === Object.keys(this._out[rr]).length))
        }
        setNodes(rr, Lr) {
          return rr.forEach((rr => {
            void 0 !== Lr ? this.setNode(rr, Lr) : this.setNode(rr)
          })), this
        }
        setNode(rr, Lr) {
          return rr in this._nodes ? (arguments.length > 1 && (this._nodes[rr] = Lr), this) : (this._nodes[rr] = arguments.length > 1 ? Lr : this._defaultNodeLabelFn(rr), this._isCompound && (this._parent[rr] = "\0", this._children[rr] = {}, this._children["\0"][rr] = !0), this._in[rr] = {}, this._preds[rr] = {}, this._out[rr] = {}, this._sucs[rr] = {}, ++this._nodeCount, this)
        }
        node(rr) {
          return this._nodes[rr]
        }
        hasNode(rr) {
          return rr in this._nodes
        }
        removeNode(rr) {
          if (rr in this._nodes) {
            let Lr = rr => this.removeEdge(this._edgeObjs[rr]);
            delete this._nodes[rr], this._isCompound && (this._removeFromParentsChildList(rr), delete this._parent[rr], this.children(rr).forEach((rr => {
              this.setParent(rr)
            })), delete this._children[rr]), Object.keys(this._in[rr]).forEach(Lr), delete this._in[rr], delete this._preds[rr], Object.keys(this._out[rr]).forEach(Lr), delete this._out[rr], delete this._sucs[rr], --this._nodeCount
          }
          return this
        }
        setParent(rr, Lr) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Lr) Lr = "\0";
          else {
            for (let tr = Lr += ""; void 0 !== tr; tr = this.parent(tr))
              if (tr === rr) throw new Error("Setting " + Lr + " as parent of " + rr + " would create a cycle");
            this.setNode(Lr)
          }
          return this.setNode(rr), this._removeFromParentsChildList(rr), this._parent[rr] = Lr, this._children[Lr][rr] = !0, this
        }
        parent(rr) {
          if (this._isCompound) {
            let Lr = this._parent[rr];
            if ("\0" !== Lr) return Lr
          }
        }
        children() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Lr = this._children[rr];
            if (Lr) return Object.keys(Lr)
          } else {
            if ("\0" === rr) return this.nodes();
            if (this.hasNode(rr)) return []
          }
          return []
        }
        predecessors(rr) {
          let Lr = this._preds[rr];
          if (Lr) return Object.keys(Lr)
        }
        successors(rr) {
          let Lr = this._sucs[rr];
          if (Lr) return Object.keys(Lr)
        }
        neighbors(rr) {
          let Lr = this.predecessors(rr);
          if (Lr) {
            let tr = new Set(Lr),
              pr = this.successors(rr);
            if (pr)
              for (let rr of pr) tr.add(rr);
            return Array.from(tr.values())
          }
        }
        isLeaf(rr) {
          var Lr;
          let tr;
          return tr = this.isDirected() ? this.successors(rr) : this.neighbors(rr), 0 === (null != (Lr = null == tr ? void 0 : tr.length) ? Lr : 0)
        }
        filterNodes(rr) {
          let Lr = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Lr.setGraph(this.graph()), Object.entries(this._nodes).forEach((tr => {
            let [pr, sr] = tr;
            rr(pr) && Lr.setNode(pr, sr)
          })), Object.values(this._edgeObjs).forEach((rr => {
            Lr.hasNode(rr.v) && Lr.hasNode(rr.w) && Lr.setEdge(rr, this.edge(rr))
          }));
          let tr = {},
            pr = rr => {
              let sr = this.parent(rr);
              return !sr || Lr.hasNode(sr) ? (tr[rr] = sr, sr) : sr in tr ? tr[sr] : pr(sr)
            };
          return this._isCompound && Lr.nodes().forEach((rr => Lr.setParent(rr, pr(rr)))), Lr
        }
        setDefaultEdgeLabel(rr) {
          return this._defaultEdgeLabelFn = "function" != typeof rr ? () => rr : rr, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(rr, Lr) {
          return rr.reduce(((rr, tr) => (void 0 !== Lr ? this.setEdge(rr, tr, Lr) : this.setEdge(rr, tr), tr))), this
        }
        setEdge(rr, Lr, tr, pr) {
          let sr, Kr, Cr, br, kr = !1;
          "object" == typeof rr && null !== rr && "v" in rr ? (sr = rr.v, Kr = rr.w, Cr = rr.name, 2 === arguments.length && (br = Lr, kr = !0)) : (sr = rr, Kr = Lr, Cr = pr, arguments.length > 2 && (br = tr, kr = !0)), sr = "" + sr, Kr = "" + Kr, void 0 !== Cr && (Cr = "" + Cr);
          let Rr = Nr(this._isDirected, sr, Kr, Cr);
          if (Rr in this._edgeLabels) return kr && (this._edgeLabels[Rr] = br), this;
          if (void 0 !== Cr && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(sr), this.setNode(Kr), this._edgeLabels[Rr] = kr ? br : this._defaultEdgeLabelFn(sr, Kr, Cr);
          let yr = function(rr, Lr, tr, pr) {
            let sr = "" + Lr,
              Kr = "" + tr;
            if (!rr && sr > Kr) {
              let rr = sr;
              sr = Kr, Kr = rr
            }
            let Cr = {
              v: sr,
              w: Kr
            };
            return pr && (Cr.name = pr), Cr
          }(this._isDirected, sr, Kr, Cr);
          return sr = yr.v, Kr = yr.w, Object.freeze(yr), this._edgeObjs[Rr] = yr, Sr(this._preds[Kr], sr), Sr(this._sucs[sr], Kr), this._in[Kr][Rr] = yr, this._out[sr][Rr] = yr, this._edgeCount++, this
        }
        edge(rr, Lr, tr) {
          let pr = 1 === arguments.length ? yr(this._isDirected, rr) : Nr(this._isDirected, rr, Lr, tr);
          return this._edgeLabels[pr]
        }
        edgeAsObj(rr, Lr, tr) {
          let pr = 1 === arguments.length ? this.edge(rr) : this.edge(rr, Lr, tr);
          return "object" != typeof pr || null === pr ? {
            label: pr
          } : pr
        }
        hasEdge(rr, Lr, tr) {
          return (1 === arguments.length ? yr(this._isDirected, rr) : Nr(this._isDirected, rr, Lr, tr)) in this._edgeLabels
        }
        removeEdge(rr, Lr, tr) {
          let pr = 1 === arguments.length ? yr(this._isDirected, rr) : Nr(this._isDirected, rr, Lr, tr),
            sr = this._edgeObjs[pr];
          if (sr) {
            let rr = sr.v,
              Lr = sr.w;
            delete this._edgeLabels[pr], delete this._edgeObjs[pr], Rr(this._preds[Lr], rr), Rr(this._sucs[rr], Lr), delete this._in[Lr][pr], delete this._out[rr][pr], this._edgeCount--
          }
          return this
        }
        inEdges(rr, Lr) {
          return this.isDirected() ? this.filterEdges(this._in[rr], rr, Lr) : this.nodeEdges(rr, Lr)
        }
        outEdges(rr, Lr) {
          return this.isDirected() ? this.filterEdges(this._out[rr], rr, Lr) : this.nodeEdges(rr, Lr)
        }
        nodeEdges(rr, Lr) {
          if (rr in this._nodes) return this.filterEdges({
            ...this._in[rr],
            ...this._out[rr]
          }, rr, Lr)
        }
        _removeFromParentsChildList(rr) {
          delete this._children[this._parent[rr]][rr]
        }
        filterEdges(rr, Lr, tr) {
          if (!rr) return;
          let pr = Object.values(rr);
          return tr ? pr.filter((rr => rr.v === Lr && rr.w === tr || rr.v === tr && rr.w === Lr)) : pr
        }
      };

    function Sr(rr, Lr) {
      rr[Lr] ? rr[Lr]++ : rr[Lr] = 1
    }

    function Rr(rr, Lr) {
      void 0 !== rr[Lr] && !--rr[Lr] && delete rr[Lr]
    }

    function Nr(rr, Lr, tr, pr) {
      let sr = "" + Lr,
        Kr = "" + tr;
      if (!rr && sr > Kr) {
        let rr = sr;
        sr = Kr, Kr = rr
      }
      return sr + "\x01" + Kr + "\x01" + (void 0 === pr ? "\0" : pr)
    }

    function yr(rr, Lr) {
      return Nr(rr, Lr.v, Lr.w, Lr.name)
    }

    function qr(rr) {
      let Lr = {
          options: {
            directed: rr.isDirected(),
            multigraph: rr.isMultigraph(),
            compound: rr.isCompound()
          },
          nodes: Br(rr),
          edges: ar(rr)
        },
        tr = rr.graph();
      return void 0 !== tr && (Lr.value = structuredClone(tr)), Lr
    }

    function Br(rr) {
      return rr.nodes().map((Lr => {
        let tr = rr.node(Lr),
          pr = rr.parent(Lr),
          sr = {
            v: Lr
          };
        return void 0 !== tr && (sr.value = tr), void 0 !== pr && (sr.parent = pr), sr
      }))
    }

    function ar(rr) {
      return rr.edges().map((Lr => {
        let tr = rr.edge(Lr),
          pr = {
            v: Lr.v,
            w: Lr.w
          };
        return void 0 !== Lr.name && (pr.name = Lr.name), void 0 !== tr && (pr.value = tr), pr
      }))
    }

    function er(rr) {
      let Lr = new kr(rr.options);
      return void 0 !== rr.value && Lr.setGraph(rr.value), rr.nodes.forEach((rr => {
        Lr.setNode(rr.v, rr.value), rr.parent && Lr.setParent(rr.v, rr.parent)
      })), rr.edges.forEach((rr => {
        Lr.setEdge({
          v: rr.v,
          w: rr.w,
          name: rr.name
        }, rr.value)
      })), Lr
    }
    br({}, {
      read: () => er,
      write: () => qr
    });
    var Zr = {};
    br(Zr, {
      CycleException: () => Yr,
      bellmanFord: () => wr,
      components: () => xr,
      dijkstra: () => cr,
      dijkstraAll: () => lr,
      findCycles: () => ur,
      floydWarshall: () => Er,
      isAcyclic: () => ir,
      postorder: () => Jr,
      preorder: () => Wr,
      prim: () => Pr,
      shortestPaths: () => or,
      tarjan: () => fr,
      topsort: () => Fr
    });
    var vr = () => 1;

    function wr(rr, Lr, tr, pr) {
      return function(rr, Lr, tr, pr) {
        let sr, Kr = {},
          Cr = 0,
          br = rr.nodes(),
          kr = function(rr) {
            let Lr = Kr[rr.v],
              pr = Kr[rr.w];
            if (!Lr || !pr) return;
            let Cr = tr(rr);
            Lr.distance + Cr < pr.distance && (Kr[rr.w] = {
              distance: Lr.distance + Cr,
              predecessor: rr.v
            }, sr = !0)
          },
          Sr = function() {
            br.forEach((function(rr) {
              pr(rr).forEach((function(Lr) {
                let tr = Lr.v === rr ? Lr.v : Lr.w,
                  pr = tr === Lr.v ? Lr.w : Lr.v;
                kr({
                  v: tr,
                  w: pr
                })
              }))
            }))
          };
        br.forEach((function(rr) {
          let tr = rr === Lr ? 0 : Number.POSITIVE_INFINITY;
          Kr[rr] = {
            distance: tr,
            predecessor: ""
          }
        }));
        let Rr = br.length;
        for (let Nr = 1; Nr < Rr && (sr = !1, Cr++, Sr(), sr); Nr++);
        if (Cr === Rr - 1 && (sr = !1, Sr(), sr)) throw new Error("The graph contains a negative weight cycle");
        return Kr
      }(rr, String(Lr), tr || vr, pr || function(Lr) {
        var tr;
        return null != (tr = rr.outEdges(Lr)) ? tr : []
      })
    }

    function xr(rr) {
      let Lr, tr = {},
        pr = [];

      function sr(pr) {
        var Kr, Cr;
        pr in tr || (tr[pr] = !0, Lr.push(pr), null == (Kr = rr.successors(pr)) || Kr.forEach(sr), null == (Cr = rr.predecessors(pr)) || Cr.forEach(sr))
      }
      return rr.nodes().forEach((function(rr) {
        Lr = [], sr(rr), Lr.length && pr.push(Lr)
      })), pr
    }
    var jr = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((rr => rr.key))
        }
        has(rr) {
          return rr in this._keyIndices
        }
        priority(rr) {
          let Lr = this._keyIndices[rr];
          if (void 0 !== Lr) return this._arr[Lr].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(rr, Lr) {
          let tr = this._keyIndices,
            pr = String(rr);
          if (!(pr in tr)) {
            let rr = this._arr,
              sr = rr.length;
            return tr[pr] = sr, rr.push({
              key: pr,
              priority: Lr
            }), this._decrease(sr), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let rr = this._arr.pop();
          return delete this._keyIndices[rr.key], this._heapify(0), rr.key
        }
        decrease(rr, Lr) {
          let tr = this._keyIndices[rr];
          if (void 0 === tr) throw new Error(`Key not found: ${rr}`);
          let pr = this._arr[tr].priority;
          if (Lr > pr) throw new Error(`New priority is greater than current priority. Key: ${rr} Old: ${pr} New: ${Lr}`);
          this._arr[tr].priority = Lr, this._decrease(tr)
        }
        _heapify(rr) {
          let Lr = this._arr,
            tr = 2 * rr,
            pr = tr + 1,
            sr = rr;
          tr < Lr.length && (sr = Lr[tr].priority < Lr[sr].priority ? tr : sr, pr < Lr.length && (sr = Lr[pr].priority < Lr[sr].priority ? pr : sr), sr !== rr && (this._swap(rr, sr), this._heapify(sr)))
        }
        _decrease(rr) {
          let Lr, tr = this._arr,
            pr = tr[rr].priority;
          for (; 0 !== rr && (Lr = rr >> 1, !(tr[Lr].priority < pr));) this._swap(rr, Lr), rr = Lr
        }
        _swap(rr, Lr) {
          let tr = this._arr,
            pr = this._keyIndices,
            sr = tr[rr],
            Kr = tr[Lr];
          tr[rr] = Kr, tr[Lr] = sr, pr[Kr.key] = rr, pr[sr.key] = Lr
        }
      },
      gr = () => 1;

    function cr(rr, Lr, tr, pr) {
      return function(rr, Lr, tr, pr) {
        let sr, Kr, Cr = {},
          br = new jr,
          kr = function(rr) {
            let Lr = rr.v !== sr ? rr.v : rr.w,
              pr = Cr[Lr];
            if (!pr) return;
            let kr = tr(rr),
              Sr = Kr.distance + kr;
            if (kr < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + rr + " Weight: " + kr);
            Sr < pr.distance && (pr.distance = Sr, pr.predecessor = sr, br.decrease(Lr, Sr))
          };
        for (rr.nodes().forEach((function(rr) {
            let tr = rr === Lr ? 0 : Number.POSITIVE_INFINITY;
            Cr[rr] = {
              distance: tr,
              predecessor: ""
            }, br.add(rr, tr)
          })); br.size() > 0;) {
          sr = br.removeMin();
          let rr = Cr[sr];
          if (!rr || rr.distance === Number.POSITIVE_INFINITY) break;
          Kr = rr, pr(sr).forEach(kr)
        }
        return Cr
      }(rr, String(Lr), tr || gr, pr || function(Lr) {
        var tr;
        return null != (tr = rr.outEdges(Lr)) ? tr : []
      })
    }

    function lr(rr, Lr, tr) {
      return rr.nodes().reduce((function(pr, sr) {
        return pr[sr] = cr(rr, sr, Lr, tr), pr
      }), {})
    }

    function fr(rr) {
      let Lr = 0,
        tr = [],
        pr = {},
        sr = [];

      function Kr(Cr) {
        var br;
        let kr = pr[Cr] = {
          onStack: !0,
          lowlink: Lr,
          index: Lr++
        };
        if (tr.push(Cr), null == (br = rr.successors(Cr)) || br.forEach((function(rr) {
            if (rr in pr) {
              let Lr = pr[rr];
              null != Lr && Lr.onStack && (kr.lowlink = Math.min(kr.lowlink, Lr.index))
            } else {
              Kr(rr);
              let Lr = pr[rr];
              Lr && (kr.lowlink = Math.min(kr.lowlink, Lr.lowlink))
            }
          })), kr.lowlink === kr.index) {
          let rr, Lr = [];
          do {
            rr = tr.pop();
            let sr = pr[rr];
            sr && (sr.onStack = !1), Lr.push(rr)
          } while (Cr !== rr);
          sr.push(Lr)
        }
      }
      return rr.nodes().forEach((function(rr) {
        rr in pr || Kr(rr)
      })), sr
    }

    function ur(rr) {
      return fr(rr).filter((function(Lr) {
        var tr;
        let pr = Lr[0];
        return !!pr && (Lr.length > 1 || 1 === Lr.length && (null != (tr = rr.outEdges(pr, pr)) ? tr : []).length > 0)
      }))
    }
    var Hr = () => 1;

    function Er(rr, Lr, tr) {
      return function(rr, Lr, tr) {
        let pr = {},
          sr = rr.nodes();
        return sr.forEach((function(rr) {
          let Kr = {};
          pr[rr] = Kr, Kr[rr] = {
            distance: 0,
            predecessor: ""
          }, sr.forEach((function(Lr) {
            rr !== Lr && (Kr[Lr] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), tr(rr).forEach((function(tr) {
            let pr = tr.v === rr ? tr.w : tr.v,
              sr = Lr(tr);
            Kr[pr] = {
              distance: sr,
              predecessor: rr
            }
          }))
        })), sr.forEach((function(rr) {
          let Lr = pr[rr];
          Lr && sr.forEach((function(tr) {
            let Kr = pr[tr];
            Kr && sr.forEach((function(tr) {
              let pr = Kr[rr],
                sr = Lr[tr],
                Cr = Kr[tr];
              if (pr && sr && Cr) {
                let rr = pr.distance + sr.distance;
                rr < Cr.distance && (Cr.distance = rr, Cr.predecessor = sr.predecessor)
              }
            }))
          }))
        })), pr
      }(rr, Lr || Hr, tr || function(Lr) {
        var tr;
        return null != (tr = rr.outEdges(Lr)) ? tr : []
      })
    }
    var Yr = class extends Error {
      constructor(rr) {
        super(rr), this.name = "CycleException"
      }
    };

    function Fr(rr) {
      let Lr = {},
        tr = {},
        pr = [];
      if (rr.sinks().forEach((function sr(Kr) {
          var Cr;
          if (Kr in tr) throw new Yr;
          Kr in Lr || (tr[Kr] = !0, Lr[Kr] = !0, null == (Cr = rr.predecessors(Kr)) || Cr.forEach(sr), delete tr[Kr], pr.push(Kr))
        })), Object.keys(Lr).length !== rr.nodeCount()) throw new Yr;
      return pr
    }

    function ir(rr) {
      try {
        Fr(rr)
      } catch (Lr) {
        if (Lr instanceof Yr) return !1;
        throw Lr
      }
      return !0
    }

    function nr(rr, Lr, tr, pr, sr) {
      Array.isArray(Lr) || (Lr = [Lr]);
      let Kr = Lr => {
          var tr;
          return null != (tr = rr.isDirected() ? rr.successors(Lr) : rr.neighbors(Lr)) ? tr : []
        },
        Cr = {};
      return Lr.forEach((function(Lr) {
        if (!rr.hasNode(Lr)) throw new Error("Graph does not have node: " + Lr);
        sr = Dr(rr, Lr, "post" === tr, Cr, Kr, pr, sr)
      })), sr
    }

    function Dr(rr, Lr, tr, pr, sr, Kr, Cr) {
      return Lr in pr || (pr[Lr] = !0, tr || (Cr = Kr(Cr, Lr)), sr(Lr).forEach((function(Lr) {
        Cr = Dr(rr, Lr, tr, pr, sr, Kr, Cr)
      })), tr && (Cr = Kr(Cr, Lr))), Cr
    }

    function Tr(rr, Lr, tr) {
      return nr(rr, Lr, tr, (function(rr, Lr) {
        return rr.push(Lr), rr
      }), [])
    }

    function Jr(rr, Lr) {
      return Tr(rr, Lr, "post")
    }

    function Wr(rr, Lr) {
      return Tr(rr, Lr, "pre")
    }

    function Pr(rr, Lr) {
      var tr;
      let pr, sr = new kr,
        Kr = {},
        Cr = new jr;

      function br(rr) {
        let tr = rr.v === pr ? rr.w : rr.v,
          sr = Cr.priority(tr);
        if (void 0 !== sr) {
          let br = Lr(rr);
          br < sr && (Kr[tr] = pr, Cr.decrease(tr, br))
        }
      }
      if (0 === rr.nodeCount()) return sr;
      rr.nodes().forEach((function(rr) {
        Cr.add(rr, Number.POSITIVE_INFINITY), sr.setNode(rr)
      }));
      let Sr = rr.nodes()[0];
      void 0 !== Sr && Cr.decrease(Sr, 0);
      let Rr = !1;
      for (; Cr.size() > 0;) {
        if (pr = Cr.removeMin(), pr in Kr) sr.setEdge(pr, Kr[pr]);
        else {
          if (Rr) throw new Error("Input graph is not connected: " + rr);
          Rr = !0
        }
        null == (tr = rr.nodeEdges(pr)) || tr.forEach(br)
      }
      return sr
    }

    function or(rr, Lr, tr, pr) {
      return function(rr, Lr, tr, pr) {
        if (void 0 === tr) return cr(rr, Lr, tr, pr);
        let sr = !1,
          Kr = rr.nodes();
        for (let Cr = 0; Cr < Kr.length; Cr++) {
          let br = Kr[Cr];
          if (void 0 === br) continue;
          let kr = pr(br);
          for (let rr = 0; rr < kr.length; rr++) {
            let Lr = kr[rr];
            if (!Lr) continue;
            let pr = Lr.v === br ? Lr.v : Lr.w;
            tr({
              v: pr,
              w: pr === Lr.v ? Lr.w : Lr.v
            }) < 0 && (sr = !0)
          }
          if (sr) return wr(rr, Lr, tr, pr)
        }
        return cr(rr, Lr, tr, pr)
      }(rr, Lr, tr, null != pr ? pr : Lr => {
        var tr;
        return null != (tr = rr.outEdges(Lr)) ? tr : []
      })
    }
    var Or = kr;

    function Ar(rr, Lr, tr, pr) {
      let sr = pr;
      for (; rr.hasNode(sr);) sr = Ur(pr);
      return tr.dummy = Lr, rr.setNode(sr, tr), sr
    }

    function dr(rr) {
      let Lr = new Or({
        multigraph: rr.isMultigraph()
      }).setGraph(rr.graph());
      return rr.nodes().forEach((tr => {
        rr.children(tr).length || Lr.setNode(tr, rr.node(tr))
      })), rr.edges().forEach((tr => {
        Lr.setEdge(tr, rr.edge(tr))
      })), Lr
    }

    function Ir(rr, Lr) {
      let tr, pr, sr = rr.x,
        Kr = rr.y,
        Cr = Lr.x - sr,
        br = Lr.y - Kr,
        kr = rr.width / 2,
        Sr = rr.height / 2;
      if (!Cr && !br) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(br) * kr > Math.abs(Cr) * Sr ? (br < 0 && (Sr = -Sr), tr = Sr * Cr / br, pr = Sr) : (Cr < 0 && (kr = -kr), tr = kr, pr = kr * br / Cr), {
        x: sr + tr,
        y: Kr + pr
      }
    }

    function Xr(rr) {
      let Lr = rL(Gr(rr) + 1).map((() => []));
      return rr.nodes().forEach((tr => {
        let pr = rr.node(tr),
          sr = pr.rank;
        void 0 !== sr && (Lr[sr] || (Lr[sr] = []), Lr[sr][pr.order] = tr)
      })), Lr
    }

    function Mr(rr, Lr, tr, pr) {
      let sr = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (sr.rank = tr, sr.order = pr), Ar(rr, "border", sr, Lr)
    }
    var hr = 65535;

    function mr(rr, Lr) {
      if (Lr.length > hr) {
        let tr = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hr,
            tr = [];
          for (let pr = 0; pr < rr.length; pr += Lr) {
            let sr = rr.slice(pr, pr + Lr);
            tr.push(sr)
          }
          return tr
        }(Lr);
        return rr(...tr.map((Lr => rr(...Lr))))
      }
      return rr(...Lr)
    }

    function Gr(rr) {
      let Lr = rr.nodes().map((Lr => {
        let tr = rr.node(Lr).rank;
        return void 0 === tr ? Number.MIN_VALUE : tr
      }));
      return mr(Math.max, Lr)
    }

    function Qr(rr, Lr) {
      let tr = Date.now();
      try {
        return Lr()
      } finally {
        console.log(rr + " time: " + (Date.now() - tr) + "ms")
      }
    }

    function Vr(rr, Lr) {
      return Lr()
    }
    var zr = 0;

    function Ur(rr) {
      return rr + "" + ++zr
    }

    function rL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Lr && (Lr = rr, rr = 0);
      let pr = rr => rr < Lr;
      tr < 0 && (pr = rr => Lr < rr);
      let sr = [];
      for (let Kr = rr; pr(Kr); Kr += tr) sr.push(Kr);
      return sr
    }

    function LL(rr, Lr) {
      let tr = {};
      for (let pr of Lr) void 0 !== rr[pr] && (tr[pr] = rr[pr]);
      return tr
    }

    function tL(rr, Lr) {
      let tr;
      return tr = "string" == typeof Lr ? rr => rr[Lr] : Lr, Object.entries(rr).reduce(((rr, Lr) => {
        let [pr, sr] = Lr;
        return rr[pr] = tr(sr, pr), rr
      }), {})
    }
    var pL = "\0";

    function sL(rr, Lr, tr) {
      var pr, sr, Kr, Cr, br, kr;
      if (!(rr && Lr && tr && "edge" === Lr.dummy && "edge" === tr.dummy && Lr.edgeObj && tr.edgeObj && rr[Lr.edgeObj.v] && rr[tr.edgeObj.v] && rr[Lr.edgeObj.w] && rr[tr.edgeObj.w])) return 0;
      let Sr = !0;
      Lr.edgeObj.w === tr.edgeObj.w && (Sr = !1);
      let Rr = Sr ? null != (sr = null == (pr = rr[Lr.edgeObj.v]) ? void 0 : pr.rank) ? sr : NaN : null != (Cr = null == (Kr = rr[Lr.edgeObj.w]) ? void 0 : Kr.rank) ? Cr : NaN,
        Nr = Object.entries(rr).find((rr => {
          var tr, pr;
          return (null == (tr = rr[1].edgeObj) ? void 0 : tr.v) === Lr.edgeObj.v && (null == (pr = rr[1].edgeObj) ? void 0 : pr.w) === Lr.edgeObj.w && rr[1].rank === Rr
        })),
        yr = Object.entries(rr).find((rr => {
          var Lr, pr;
          return (null == (Lr = rr[1].edgeObj) ? void 0 : Lr.v) === tr.edgeObj.v && (null == (pr = rr[1].edgeObj) ? void 0 : pr.w) === tr.edgeObj.w && rr[1].rank === Rr
        }));
      if (!Nr || !yr) return 0;
      let qr = null != (br = Nr[1].order) ? br : NaN,
        Br = null != (kr = yr[1].order) ? kr : NaN;
      return isNaN(qr - Br) ? 0 : qr - Br
    }
    var KL = "3.1.1";

    function CL(rr) {
      rr._prev._next = rr._next, rr._next._prev = rr._prev, delete rr._next, delete rr._prev
    }

    function bL(rr, Lr) {
      if ("_next" !== rr && "_prev" !== rr) return Lr
    }
    var kL = class {
        constructor() {
          sr(this, "_sentinel");
          let rr = {};
          rr._next = rr._prev = rr, this._sentinel = rr
        }
        dequeue() {
          let rr = this._sentinel,
            Lr = rr._prev;
          if (Lr !== rr) return CL(Lr), Lr
        }
        enqueue(rr) {
          let Lr = this._sentinel;
          rr._prev && rr._next && CL(rr), rr._next = Lr._next, Lr._next._prev = rr, Lr._next = rr, rr._prev = Lr
        }
        toString() {
          let rr = [],
            Lr = this._sentinel,
            tr = Lr._prev;
          for (; tr !== Lr;) rr.push(JSON.stringify(tr, bL)), tr = tr._prev;
          return "[" + rr.join(", ") + "]"
        }
      },
      SL = () => 1;

    function RL(rr, Lr) {
      if (rr.nodeCount() <= 1) return [];
      let tr = function(rr, Lr) {
        let tr = new Or,
          pr = 0,
          sr = 0;
        rr.nodes().forEach((rr => {
          tr.setNode(rr, {
            v: rr,
            in: 0,
            out: 0
          })
        })), rr.edges().forEach((rr => {
          let Kr = tr.edge(rr.v, rr.w) || 0,
            Cr = Lr(rr),
            br = Kr + Cr;
          tr.setEdge(rr.v, rr.w, br);
          let kr = tr.node(rr.v),
            Sr = tr.node(rr.w);
          sr = Math.max(sr, kr.out += Cr), pr = Math.max(pr, Sr.in += Cr)
        }));
        let Kr = function(rr) {
            let Lr = [];
            for (let tr = 0; tr < rr; tr++) Lr.push(tr);
            return Lr
          }(sr + pr + 3).map((() => new kL)),
          Cr = pr + 1;
        return tr.nodes().forEach((rr => {
          yL(Kr, Cr, tr.node(rr))
        })), {
          graph: tr,
          buckets: Kr,
          zeroIdx: Cr
        }
      }(rr, Lr || SL);
      return function(rr, Lr, tr) {
        var pr;
        let sr, Kr = [],
          Cr = Lr[Lr.length - 1],
          br = Lr[0];
        for (; rr.nodeCount();) {
          for (; sr = br.dequeue();) NL(rr, Lr, tr, sr);
          for (; sr = Cr.dequeue();) NL(rr, Lr, tr, sr);
          if (rr.nodeCount())
            for (let Cr = Lr.length - 2; Cr > 0; --Cr)
              if (sr = null == (pr = Lr[Cr]) ? void 0 : pr.dequeue(), sr) {
                Kr = Kr.concat(NL(rr, Lr, tr, sr, !0) || []);
                break
              }
        }
        return Kr
      }(tr.graph, tr.buckets, tr.zeroIdx).flatMap((Lr => rr.outEdges(Lr.v, Lr.w) || []))
    }

    function NL(rr, Lr, tr, pr, sr) {
      let Kr = [],
        Cr = sr ? Kr : void 0;
      return (rr.inEdges(pr.v) || []).forEach((pr => {
        let Cr = rr.edge(pr),
          br = rr.node(pr.v);
        sr && Kr.push({
          v: pr.v,
          w: pr.w
        }), br.out -= Cr, yL(Lr, tr, br)
      })), (rr.outEdges(pr.v) || []).forEach((pr => {
        let sr = rr.edge(pr),
          Kr = pr.w,
          Cr = rr.node(Kr);
        Cr.in -= sr, yL(Lr, tr, Cr)
      })), rr.removeNode(pr.v), Cr
    }

    function yL(rr, Lr, tr) {
      var pr, sr, Kr;
      tr.out ? tr.in ? null == (Kr = rr[tr.out - tr.in + Lr]) || Kr.enqueue(tr) : null == (sr = rr[rr.length - 1]) || sr.enqueue(tr) : null == (pr = rr[0]) || pr.enqueue(tr)
    }

    function qL(rr, Lr) {
      var tr;
      ("greedy" === rr.graph().acyclicer ? RL(rr, (tr = rr, rr => tr.edge(rr).weight)) : function(rr, Lr) {
        let tr = [],
          pr = {},
          sr = {};

        function Kr(Lr) {
          Object.hasOwn(sr, Lr) || (sr[Lr] = !0, pr[Lr] = !0, rr.outEdges(Lr).forEach((rr => {
            Object.hasOwn(pr, rr.w) ? tr.push(rr) : Kr(rr.w)
          })), delete pr[Lr])
        }

        function Cr(Kr) {
          var br;
          Object.hasOwn(sr, Kr) || (sr[Kr] = !0, pr[Kr] = !0, null == (br = rr.outEdges(Kr)) || br.forEach((sr => {
            var br, kr;
            Object.hasOwn(pr, sr.w) || (null == (br = Lr.node(Kr)) ? void 0 : br.rank) > (null == (kr = Lr.node(sr.w)) ? void 0 : kr.rank) && function(rr, Lr, tr) {
              let pr = new Set;

              function sr(Lr) {
                var Kr;
                if (rr.sources().includes(Lr)) return !0;
                pr.add(Lr);
                for (let Cr of null != (Kr = rr.inEdges(Lr)) ? Kr : [])
                  if ((Cr.v !== tr.v || Cr.w !== tr.w) && !pr.has(Cr.v) && sr(Cr.v)) return !0;
                return !1
              }
              return sr(Lr)
            }(rr, sr.w, sr) ? tr.push(sr) : Cr(sr.w)
          })), delete pr[Kr])
        }
        let br = Kr;
        return Lr && "function" == typeof Lr.node && (br = Cr), rr.sources().forEach(br), rr.nodes().forEach(br), tr
      }(rr, null != Lr ? Lr : null)).forEach((Lr => {
        let tr = rr.edge(Lr);
        rr.removeEdge(Lr), tr.forwardName = Lr.name, tr.reversed = !0, rr.setEdge(Lr.w, Lr.v, tr, Ur("rev"))
      }))
    }

    function BL(rr) {
      rr.graph().dummyChains = [], rr.edges().forEach((Lr => function(rr, Lr) {
        let tr, pr, sr, Kr = Lr.v,
          Cr = rr.node(Kr).rank,
          br = Lr.w,
          kr = rr.node(br).rank,
          Sr = Lr.name,
          Rr = rr.edge(Lr),
          Nr = Rr.labelRank;
        if (kr === Cr + 1) return;
        for (rr.removeEdge(Lr), sr = 0, ++Cr; Cr < kr; ++sr, ++Cr) Rr.points = [], pr = {
          width: 0,
          height: 0,
          edgeLabel: Rr,
          edgeObj: Lr,
          rank: Cr
        }, tr = Ar(rr, "edge", pr, "_d"), Cr === Nr && (pr.width = Rr.width, pr.height = Rr.height, pr.dummy = "edge-label", pr.labelpos = Rr.labelpos), rr.setEdge(Kr, tr, {
          weight: Rr.weight
        }, Sr), 0 === sr && rr.graph().dummyChains.push(tr), Kr = tr;
        rr.setEdge(Kr, br, {
          weight: Rr.weight
        }, Sr)
      }(rr, Lr)))
    }

    function aL(rr) {
      let Lr = {};
      rr.sources().forEach((function tr(pr) {
        let sr = rr.node(pr);
        if (Object.hasOwn(Lr, pr)) return sr.rank;
        Lr[pr] = !0;
        let Kr = rr.outEdges(pr),
          Cr = Kr ? Kr.map((Lr => null == Lr ? Number.POSITIVE_INFINITY : tr(Lr.w) - rr.edge(Lr).minlen)) : [],
          br = mr(Math.min, Cr);
        return br === Number.POSITIVE_INFINITY && (br = 0), sr.rank = br
      }))
    }

    function eL(rr, Lr) {
      return rr.node(Lr.w).rank - rr.node(Lr.v).rank - rr.edge(Lr).minlen
    }
    var ZL = function(rr) {
      let Lr = new Or({
          directed: !1
        }),
        tr = rr.nodes();
      if (0 === tr.length) throw new Error("Graph must have at least one node");
      let pr, sr, Kr = tr[0],
        Cr = rr.nodeCount();
      for (Lr.setNode(Kr, {}); vL(Lr, rr) < Cr && (pr = wL(Lr, rr), pr);) sr = Lr.hasNode(pr.v) ? eL(rr, pr) : -eL(rr, pr), xL(Lr, rr, sr);
      return Lr
    };

    function vL(rr, Lr) {
      return rr.nodes().forEach((function tr(pr) {
        let sr = Lr.nodeEdges(pr);
        sr && sr.forEach((sr => {
          let Kr = sr.v,
            Cr = pr === Kr ? sr.w : Kr;
          !rr.hasNode(Cr) && !eL(Lr, sr) && (rr.setNode(Cr, {}), rr.setEdge(pr, Cr, {}), tr(Cr))
        }))
      })), rr.nodeCount()
    }

    function wL(rr, Lr) {
      return Lr.edges().reduce(((tr, pr) => {
        let sr = Number.POSITIVE_INFINITY;
        return rr.hasNode(pr.v) !== rr.hasNode(pr.w) && (sr = eL(Lr, pr)), sr < tr[0] ? [sr, pr] : tr
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function xL(rr, Lr, tr) {
      rr.nodes().forEach((rr => Lr.node(rr).rank += tr))
    }
    var {
      preorder: jL,
      postorder: gL
    } = Zr, cL = lL;

    function lL(rr) {
      rr = function(rr) {
        let Lr = (new Or).setGraph(rr.graph());
        return rr.nodes().forEach((tr => Lr.setNode(tr, rr.node(tr)))), rr.edges().forEach((tr => {
          let pr = Lr.edge(tr.v, tr.w) || {
              weight: 0,
              minlen: 1
            },
            sr = rr.edge(tr);
          Lr.setEdge(tr.v, tr.w, {
            weight: pr.weight + sr.weight,
            minlen: Math.max(pr.minlen, sr.minlen)
          })
        })), Lr
      }(rr), aL(rr);
      let Lr, tr, pr = ZL(rr);
      for (HL(pr), fL(pr, rr); Lr = YL(pr);) tr = FL(pr, rr, Lr), iL(pr, rr, Lr, tr)
    }

    function fL(rr, Lr) {
      let tr = gL(rr, rr.nodes());
      tr = tr.slice(0, tr.length - 1), tr.forEach((tr => function(rr, Lr, tr) {
        let pr = rr.node(tr).parent,
          sr = rr.edge(tr, pr);
        sr.cutvalue = uL(rr, Lr, tr)
      }(rr, Lr, tr)))
    }

    function uL(rr, Lr, tr) {
      let pr = rr.node(tr).parent,
        sr = !0,
        Kr = Lr.edge(tr, pr),
        Cr = 0;
      Kr || (sr = !1, Kr = Lr.edge(pr, tr)), Cr = Kr.weight;
      let br = Lr.nodeEdges(tr);
      return br && br.forEach((Kr => {
        let br = Kr.v === tr,
          kr = br ? Kr.w : Kr.v;
        if (kr !== pr) {
          let pr = br === sr,
            Sr = Lr.edge(Kr).weight;
          if (Cr += pr ? Sr : -Sr, function(rr, Lr, tr) {
              return rr.hasEdge(Lr, tr)
            }(rr, tr, kr)) {
            let Lr = rr.edge(tr, kr).cutvalue;
            Cr += pr ? -Lr : Lr
          }
        }
      })), Cr
    }

    function HL(rr, Lr) {
      arguments.length < 2 && (Lr = rr.nodes()[0]), EL(rr, {}, 1, Lr)
    }

    function EL(rr, Lr, tr, pr, sr) {
      let Kr = tr,
        Cr = rr.node(pr);
      Lr[pr] = !0;
      let br = rr.neighbors(pr);
      return br && br.forEach((sr => {
        Object.hasOwn(Lr, sr) || (tr = EL(rr, Lr, tr, sr, pr))
      })), Cr.low = Kr, Cr.lim = tr++, sr ? Cr.parent = sr : delete Cr.parent, tr
    }

    function YL(rr) {
      return rr.edges().find((Lr => rr.edge(Lr).cutvalue < 0))
    }

    function FL(rr, Lr, tr) {
      let pr = tr.v,
        sr = tr.w;
      Lr.hasEdge(pr, sr) || (pr = tr.w, sr = tr.v);
      let Kr = rr.node(pr),
        Cr = rr.node(sr),
        br = Kr,
        kr = !1;
      return Kr.lim > Cr.lim && (br = Cr, kr = !0), Lr.edges().filter((Lr => kr === nL(rr, rr.node(Lr.v), br) && kr !== nL(rr, rr.node(Lr.w), br))).reduce(((rr, tr) => eL(Lr, tr) < eL(Lr, rr) ? tr : rr))
    }

    function iL(rr, Lr, tr, pr) {
      let sr = tr.v,
        Kr = tr.w;
      rr.removeEdge(sr, Kr), rr.setEdge(pr.v, pr.w, {}), HL(rr), fL(rr, Lr),
        function(rr, Lr) {
          let tr = rr.nodes().find((Lr => !rr.node(Lr).parent));
          if (!tr) return;
          let pr = jL(rr, [tr]);
          pr = pr.slice(1), pr.forEach((tr => {
            let pr = rr.node(tr).parent,
              sr = Lr.edge(tr, pr),
              Kr = !1;
            sr || (sr = Lr.edge(pr, tr), Kr = !0), Lr.node(tr).rank = Lr.node(pr).rank + (Kr ? sr.minlen : -sr.minlen)
          }))
        }(rr, Lr)
    }

    function nL(rr, Lr, tr) {
      return tr.low <= Lr.lim && Lr.lim <= tr.lim
    }
    lL.initLowLimValues = HL, lL.initCutValues = fL, lL.calcCutValue = uL, lL.leaveEdge = YL, lL.enterEdge = FL, lL.exchangeEdges = iL;
    var DL = function(rr) {
      let Lr = rr.graph().ranker;
      if ("function" == typeof Lr) return Lr(rr);
      switch (Lr) {
        case "network-simplex":
        default:
          JL(rr);
          break;
        case "tight-tree":
          ! function(rr) {
            aL(rr), ZL(rr)
          }(rr);
          break;
        case "longest-path":
          TL(rr);
        case "none":
      }
    };
    var TL = aL;

    function JL(rr) {
      cL(rr)
    }
    var WL = function(rr) {
      let Lr = function(rr) {
          let Lr = {},
            tr = 0;

          function pr(sr) {
            let Kr = tr;
            rr.children(sr).forEach(pr), Lr[sr] = {
              low: Kr,
              lim: tr++
            }
          }
          return rr.children(pL).forEach(pr), Lr
        }(rr),
        tr = rr.graph();
      if (!Array.isArray(tr.dummyChains)) return;
      tr.dummyChains.forEach((tr => {
        let pr = rr.node(tr),
          sr = pr.edgeObj,
          Kr = function(rr, Lr, tr, pr) {
            let sr, Kr = [],
              Cr = [],
              br = Math.min(Lr[tr].low, Lr[pr].low),
              kr = Math.max(Lr[tr].lim, Lr[pr].lim);
            sr = tr;
            do {
              sr = rr.parent(sr), Kr.push(sr)
            } while (sr && (Lr[sr].low > br || kr > Lr[sr].lim));
            let Sr = sr,
              Rr = pr;
            for (;
              (Rr = rr.parent(Rr)) !== Sr;) Cr.push(Rr);
            return {
              path: Kr.concat(Cr.reverse()),
              lca: Sr
            }
          }(rr, Lr, sr.v, sr.w),
          Cr = Kr.path,
          br = Kr.lca,
          kr = 0,
          Sr = Cr[kr],
          Rr = !0;
        for (; tr !== sr.w;) {
          if (pr = rr.node(tr), Rr) {
            for (;
              (Sr = Cr[kr]) !== br && rr.node(Sr).maxRank < pr.rank;) kr++;
            Sr === br && (Rr = !1)
          }
          if (!Rr) {
            for (; kr < Cr.length - 1 && rr.node(Cr[kr + 1]).minRank <= pr.rank;) kr++;
            Sr = Cr[kr]
          }
          void 0 !== Sr && rr.setParent(tr, Sr), tr = rr.successors(tr)[0]
        }
      }))
    };

    function PL(rr) {
      let Lr = Ar(rr, "root", {}, "_root"),
        tr = function(rr) {
          let Lr = {};

          function tr(pr, sr) {
            let Kr = rr.children(pr);
            Kr && Kr.length && Kr.forEach((rr => tr(rr, sr + 1))), Lr[pr] = sr
          }
          return rr.children(pL).forEach((rr => tr(rr, 1))), Lr
        }(rr),
        pr = Object.values(tr),
        sr = mr(Math.max, pr) - 1,
        Kr = 2 * sr + 1;
      rr.graph().nestingRoot = Lr, rr.edges().forEach((Lr => rr.edge(Lr).minlen *= Kr));
      let Cr = function(rr) {
        return rr.edges().reduce(((Lr, tr) => Lr + rr.edge(tr).weight), 0)
      }(rr) + 1;
      rr.children(pL).forEach((pr => {
        oL(rr, Lr, Kr, Cr, sr, tr, pr)
      })), rr.graph().nodeRankFactor = Kr
    }

    function oL(rr, Lr, tr, pr, sr, Kr, Cr) {
      var br;
      let kr = rr.children(Cr);
      if (!kr.length) return void(Cr !== Lr && rr.setEdge(Lr, Cr, {
        weight: 0,
        minlen: tr
      }));
      let Sr = Mr(rr, "_bt"),
        Rr = Mr(rr, "_bb"),
        Nr = rr.node(Cr);
      rr.setParent(Sr, Cr), Nr.borderTop = Sr, rr.setParent(Rr, Cr), Nr.borderBottom = Rr, kr.forEach((br => {
        var kr;
        oL(rr, Lr, tr, pr, sr, Kr, br);
        let Nr = rr.node(br),
          yr = Nr.borderTop ? Nr.borderTop : br,
          qr = Nr.borderBottom ? Nr.borderBottom : br,
          Br = Nr.borderTop ? pr : 2 * pr,
          ar = yr !== qr ? 1 : sr - (null != (kr = Kr[Cr]) ? kr : 0) + 1;
        rr.setEdge(Sr, yr, {
          weight: Br,
          minlen: ar,
          nestingEdge: !0
        }), rr.setEdge(qr, Rr, {
          weight: Br,
          minlen: ar,
          nestingEdge: !0
        })
      })), rr.parent(Cr) || rr.setEdge(Lr, Sr, {
        weight: 0,
        minlen: sr + (null != (br = Kr[Cr]) ? br : 0)
      })
    }
    var OL = function(rr) {
      rr.children(pL).forEach((function Lr(tr) {
        let pr = rr.children(tr),
          sr = rr.node(tr);
        if (pr.length && pr.forEach(Lr), sr && Object.hasOwn(sr, "minRank")) {
          sr.borderLeft = [], sr.borderRight = [];
          for (let Lr = sr.minRank, pr = sr.maxRank + 1; Lr < pr; ++Lr) AL(rr, "borderLeft", "_bl", tr, sr, Lr), AL(rr, "borderRight", "_br", tr, sr, Lr)
        }
      }))
    };

    function AL(rr, Lr, tr, pr, sr, Kr) {
      let Cr = {
          width: 0,
          height: 0,
          rank: Kr,
          borderType: Lr
        },
        br = sr[Lr][Kr - 1],
        kr = Ar(rr, "border", Cr, tr);
      sr[Lr][Kr] = kr, rr.setParent(kr, pr), br && rr.setEdge(br, kr, {
        weight: 1
      })
    }

    function dL(rr) {
      var Lr;
      let tr = null == (Lr = rr.graph().rankdir) ? void 0 : Lr.toLowerCase();
      ("bt" === tr || "rl" === tr) && function(rr) {
        rr.nodes().forEach((Lr => ML(rr.node(Lr)))), rr.edges().forEach((Lr => {
          var tr;
          let pr = rr.edge(Lr);
          null == (tr = pr.points) || tr.forEach(ML), Object.hasOwn(pr, "y") && ML(pr)
        }))
      }(rr), ("lr" === tr || "rl" === tr) && (function(rr) {
        rr.nodes().forEach((Lr => hL(rr.node(Lr)))), rr.edges().forEach((Lr => {
          var tr;
          let pr = rr.edge(Lr);
          null == (tr = pr.points) || tr.forEach(hL), Object.hasOwn(pr, "x") && hL(pr)
        }))
      }(rr), IL(rr))
    }

    function IL(rr) {
      rr.nodes().forEach((Lr => XL(rr.node(Lr)))), rr.edges().forEach((Lr => XL(rr.edge(Lr))))
    }

    function XL(rr) {
      let Lr = rr.width;
      rr.width = rr.height, rr.height = Lr
    }

    function ML(rr) {
      rr.y = -rr.y
    }

    function hL(rr) {
      let Lr = rr.x;
      rr.x = rr.y, rr.y = Lr
    }

    function mL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        tr = {},
        pr = rr.nodes().filter((Lr => !rr.children(Lr).length)),
        sr = pr.map((Lr => rr.node(Lr).rank)),
        Kr = rL(mr(Math.max, sr) + 1).map((() => []));
      return pr.sort(((Lr, tr) => rr.node(Lr).rank - rr.node(tr).rank)).forEach((function pr(sr) {
        if (tr[sr]) return;
        tr[sr] = !0;
        let Cr = rr.node(sr);
        Kr[Cr.rank].push(sr);
        let br = rr.successors(sr);
        br && [...br].sort(((tr, pr) => function(tr, pr) {
          let sr = rr.node(tr),
            Kr = rr.node(pr);
          return sL(Lr, sr, Kr)
        }(tr, pr))).forEach(pr)
      })), Kr
    }

    function GL(rr, Lr) {
      let tr = 0;
      for (let pr = 1; pr < Lr.length; ++pr) tr += QL(rr, Lr[pr - 1], Lr[pr]);
      return tr
    }

    function QL(rr, Lr, tr) {
      let pr = function(rr, Lr) {
          return rr.reduce(((rr, tr, pr) => (rr[tr] = Lr[pr], rr)), {})
        }(tr, tr.map(((rr, Lr) => Lr))),
        sr = Lr.flatMap((Lr => {
          let tr = rr.outEdges(Lr);
          return tr ? tr.map((Lr => ({
            pos: pr[Lr.w],
            weight: rr.edge(Lr).weight
          }))).sort(((rr, Lr) => rr.pos - Lr.pos)) : []
        })),
        Kr = 1;
      for (; Kr < tr.length;) Kr <<= 1;
      let Cr = 2 * Kr - 1;
      Kr -= 1;
      let br = new Array(Cr).fill(0),
        kr = 0;
      return sr.forEach((rr => {
        let Lr = rr.pos + Kr;
        br[Lr] += rr.weight;
        let tr = 0;
        for (; Lr > 0;) Lr % 2 && (tr += br[Lr + 1]), Lr = Lr - 1 >> 1, br[Lr] += rr.weight;
        kr += rr.weight * tr
      })), kr
    }

    function VL(rr, Lr) {
      let tr = {};
      return rr.forEach(((rr, Lr) => {
          let pr = {
            indegree: 0,
            in: [],
            out: [],
            vs: [rr.v],
            i: Lr
          };
          void 0 !== rr.barycenter && (pr.barycenter = rr.barycenter, pr.weight = rr.weight), tr[rr.v] = pr
        })), Lr.edges().forEach((rr => {
          let Lr = tr[rr.v],
            pr = tr[rr.w];
          void 0 !== Lr && void 0 !== pr && (pr.indegree++, Lr.out.push(pr))
        })),
        function(rr) {
          let Lr = [];

          function tr(rr) {
            return Lr => {
              Lr.merged || (void 0 === Lr.barycenter || void 0 === rr.barycenter || Lr.barycenter >= rr.barycenter) && function(rr, Lr) {
                let tr = 0,
                  pr = 0;
                rr.weight && (tr += rr.barycenter * rr.weight, pr += rr.weight), Lr.weight && (tr += Lr.barycenter * Lr.weight, pr += Lr.weight), rr.vs = Lr.vs.concat(rr.vs), rr.barycenter = tr / pr, rr.weight = pr, rr.i = Math.min(Lr.i, rr.i), Lr.merged = !0
              }(rr, Lr)
            }
          }

          function pr(Lr) {
            return tr => {
              tr.in.push(Lr), 0 === --tr.indegree && rr.push(tr)
            }
          }
          for (; rr.length;) {
            let sr = rr.pop();
            Lr.push(sr), sr.in.reverse().forEach(tr(sr)), sr.out.forEach(pr(sr))
          }
          return Lr.filter((rr => !rr.merged)).map((rr => LL(rr, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(tr).filter((rr => !rr.indegree)))
    }

    function zL(rr, Lr, tr, pr, sr) {
      let Kr = {},
        Cr = null,
        br = null,
        kr = sr;
      "boolean" == typeof Lr ? (kr = Lr, Kr = {}) : Lr && (Kr = Lr, Cr = null != tr ? tr : null, br = null != pr ? pr : null);
      let Sr = function(rr, Lr) {
          let tr = {
            lhs: [],
            rhs: []
          };
          return rr.forEach((rr => {
            Lr(rr) ? tr.lhs.push(rr) : tr.rhs.push(rr)
          })), tr
        }(rr, (rr => Object.hasOwn(rr, "barycenter"))),
        Rr = Sr.lhs,
        Nr = Sr.rhs.sort(((rr, Lr) => Lr.i - rr.i)),
        yr = [],
        qr = 0,
        Br = 0,
        ar = 0;
      Rr.sort(function(rr, Lr, tr) {
        return (pr, sr) => {
          if (pr.barycenter < sr.barycenter) return -1;
          if (pr.barycenter > sr.barycenter) return 1;
          if (rr && ("string" == typeof pr.vs[0] || "string" == typeof sr.vs[0])) {
            let tr = rr.node(pr.vs[0]),
              Kr = rr.node(sr.vs[0]),
              Cr = sL(Lr, tr, Kr);
            if (0 !== Cr) return Cr
          }
          return tr ? sr.i - pr.i : pr.i - sr.i
        }
      }(br, Cr, !!kr));
      for (let [Zr, vr] of Object.entries(Kr)) {
        let rr = Rr.findIndex((rr => rr.vs[0] === Zr));
        Rr.splice(rr + 1, 0, vr)
      }
      ar = UL(yr, Nr, ar), Rr.forEach((rr => {
        ar += rr.vs.length, yr.push(rr.vs), qr += rr.barycenter * rr.weight, Br += rr.weight, ar = UL(yr, Nr, ar)
      }));
      let er = {
        vs: yr.flat(1)
      };
      return Br && (er.barycenter = qr / Br, er.weight = Br), er
    }

    function UL(rr, Lr, tr) {
      let pr;
      for (; Lr.length && (pr = Lr[Lr.length - 1]).i <= tr;) Lr.pop(), rr.push(pr.vs), tr++;
      return tr
    }

    function rt(rr, Lr, tr, pr, sr) {
      var Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar;
      let er = null,
        Zr = sr;
      "boolean" == typeof pr ? (Zr = pr, er = null) : void 0 !== pr && (er = pr);
      let vr = rr.children(Lr),
        wr = rr.node(Lr),
        xr = wr ? wr.borderLeft : void 0,
        jr = wr ? wr.borderRight : void 0,
        gr = {};
      xr && (vr = vr.filter((rr => rr !== xr && rr !== jr)));
      let cr = function(rr) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Lr => {
          let tr = rr.inEdges(Lr);
          if (!tr || !tr.length) return {
            v: Lr
          };
          {
            let pr = tr.reduce(((Lr, tr) => {
              let pr = rr.edge(tr),
                sr = rr.node(tr.v);
              return {
                sum: Lr.sum + pr.weight * sr.order,
                weight: Lr.weight + pr.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Lr,
              barycenter: pr.sum / pr.weight,
              weight: pr.weight
            }
          }
        }))
      }(rr, vr);
      cr.forEach((Lr => {
        if (rr.children(Lr.v).length) {
          let {
            result: pr
          } = rt(rr, Lr.v, tr, er, Zr);
          gr[Lr.v] = pr, Object.hasOwn(pr, "barycenter") && function(rr, Lr) {
            void 0 !== rr.barycenter ? (rr.barycenter = (rr.barycenter * rr.weight + Lr.barycenter * Lr.weight) / (rr.weight + Lr.weight), rr.weight += Lr.weight) : (rr.barycenter = Lr.barycenter, rr.weight = Lr.weight)
          }(Lr, pr)
        }
      }));
      let lr = VL(cr, tr);
      ! function(rr, Lr) {
        rr.forEach((rr => {
          rr.vs = rr.vs.flatMap((rr => Lr[rr] ? Lr[rr].vs : rr))
        }))
      }(lr, gr);
      let fr = {},
        ur = !1;
      for (let Er = 0; Er < lr.length; Er++)
        for (let Lr = Er + 1; Lr < lr.length; Lr++)
          if (lr[Er] && lr[Lr] && null != (Kr = lr[Er]) && Kr.barycenter && null != (Cr = lr[Lr]) && Cr.barycenter && (null == (br = lr[Er]) ? void 0 : br.barycenter) === lr[Lr].barycenter) {
            let tr = null != (Sr = null == (kr = lr[Er]) ? void 0 : kr.vs[0]) ? Sr : "",
              pr = null != (Nr = null == (Rr = lr[Lr]) ? void 0 : Rr.vs[0]) ? Nr : "",
              sr = rr.node(tr),
              Kr = rr.node(pr);
            if ("edge" === sr.dummy && "edge" === Kr.dummy && (null == (yr = sr.edgeObj) ? void 0 : yr.v) === (null == (qr = Kr.edgeObj) ? void 0 : qr.v) && (null == (Br = sr.edgeObj) ? void 0 : Br.w) === (null == (ar = Kr.edgeObj) ? void 0 : ar.w)) {
              if (sr.edgeLabel.reversed) {
                fr[pr] = lr[Er], lr.splice(Er, 1), Er--;
                break
              }
              fr[tr] = lr[Lr], lr.splice(Lr, 1), Lr--
            } else ur = !0
          } let Hr = zL(lr, fr, er, rr, Zr);
      if (xr && jr) {
        Hr.vs = [xr, Hr.vs, jr].flat(1);
        let Lr = rr.predecessors(xr);
        if (Lr && Lr.length) {
          let tr = rr.node(Lr[0]),
            pr = rr.predecessors(jr),
            sr = rr.node(pr[0]);
          Object.hasOwn(Hr, "barycenter") || (Hr.barycenter = 0, Hr.weight = 0), Hr.barycenter = (Hr.barycenter * Hr.weight + tr.order + sr.order) / (Hr.weight + 2), Hr.weight += 2
        }
      }
      return Object.defineProperty(Hr, "result", {
        value: Hr,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Hr, "usedBias", {
        value: ur,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Hr
    }

    function Lt(rr, Lr, tr, pr) {
      pr || (pr = rr.nodes());
      let sr = function(rr) {
          let Lr;
          for (; rr.hasNode(Lr = Ur("_root")););
          return Lr
        }(rr),
        Kr = new Or({
          compound: !0
        }).setGraph({
          root: sr
        }).setDefaultNodeLabel((Lr => rr.node(Lr)));
      return pr.forEach((pr => {
        let Cr = rr.node(pr),
          br = rr.parent(pr);
        if (Cr.rank === Lr || Cr.minRank <= Lr && Lr <= Cr.maxRank) {
          Kr.setNode(pr), Kr.setParent(pr, br || sr);
          let kr = rr[tr](pr);
          kr && kr.forEach((Lr => {
            let tr = Lr.v === pr ? Lr.w : Lr.v,
              sr = Kr.edge(tr, pr),
              Cr = void 0 !== sr ? sr.weight : 0;
            Kr.setEdge(tr, pr, {
              weight: rr.edge(Lr).weight + Cr
            })
          })), Object.hasOwn(Cr, "minRank") && Kr.setNode(pr, {
            borderLeft: Cr.borderLeft[Lr],
            borderRight: Cr.borderRight[Lr]
          })
        }
      })), Kr
    }

    function tt(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Lr.customOrder) return void Lr.customOrder(rr, tt);
      let pr = Gr(rr),
        sr = pt(rr, rL(1, pr + 1), "inEdges"),
        Kr = pt(rr, rL(pr - 1, -1, -1), "outEdges"),
        Cr = mL(rr, tr);
      if (Kt(rr, Cr), Lr.disableOptimalOrderHeuristic) return;
      let br, kr = Number.POSITIVE_INFINITY,
        Sr = Lr.constraints || [];
      for (let Rr = 0, Nr = 0; Nr < 4; ++Rr, ++Nr) {
        st(Rr % 2 ? sr : Kr, Rr % 4 >= 2, Sr, tr), Cr = Xr(rr);
        let Lr = GL(rr, Cr);
        Lr < kr ? (Nr = 0, br = Object.assign({}, Cr), kr = Lr) : Lr === kr && (br = structuredClone(Cr))
      }
      Kt(rr, br)
    }

    function pt(rr, Lr, tr) {
      let pr = new Map,
        sr = (rr, Lr) => {
          pr.has(rr) || pr.set(rr, []), pr.get(rr).push(Lr)
        };
      for (let Kr of rr.nodes()) {
        let Lr = rr.node(Kr);
        if ("number" == typeof Lr.rank && sr(Lr.rank, Kr), "number" == typeof Lr.minRank && "number" == typeof Lr.maxRank)
          for (let rr = Lr.minRank; rr <= Lr.maxRank; rr++) rr !== Lr.rank && sr(rr, Kr)
      }
      return Lr.map((function(Lr) {
        return Lt(rr, Lr, tr, pr.get(Lr) || [])
      }))
    }

    function st(rr, Lr, tr, pr) {
      let sr = !0,
        Kr = new Or;
      rr.forEach((function(rr) {
        tr.forEach((rr => Kr.setEdge(rr.left, rr.right)));
        let Cr = rr.graph().root,
          {
            result: br,
            usedBias: kr
          } = rt(rr, Cr, Kr, pr, sr);
        Lr && kr && (sr = !sr), br.vs.forEach(((Lr, tr) => rr.node(Lr).order = tr)),
          function(rr, Lr, tr) {
            let pr, sr = {};
            tr.forEach((tr => {
              let Kr, Cr, br = rr.parent(tr);
              for (; br;) {
                if (Kr = rr.parent(br), Kr ? (Cr = sr[Kr], sr[Kr] = br) : (Cr = pr, pr = br), Cr && Cr !== br) return void Lr.setEdge(Cr, br);
                br = Kr
              }
            }))
          }(rr, Kr, br.vs)
      }))
    }

    function Kt(rr, Lr) {
      Object.values(Lr).forEach((Lr => Lr.forEach(((Lr, tr) => rr.node(Lr).order = tr))))
    }

    function Ct(rr, Lr, tr) {
      if (Lr > tr) {
        let rr = Lr;
        Lr = tr, tr = rr
      }
      let pr = rr[Lr];
      pr || (rr[Lr] = pr = {}), pr[tr] = !0
    }

    function bt(rr, Lr, tr) {
      if (Lr > tr) {
        let rr = Lr;
        Lr = tr, tr = rr
      }
      let pr = rr[Lr];
      return void 0 !== pr && Object.hasOwn(pr, tr)
    }

    function kt(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Kr = {},
        Cr = function(rr, Lr, tr, pr) {
          let sr = new Or,
            Kr = rr.graph(),
            Cr = function(rr, Lr, tr) {
              return (pr, sr, Kr) => {
                let Cr, br = pr.node(sr),
                  kr = pr.node(Kr),
                  Sr = 0;
                if (Sr += br.width / 2, Object.hasOwn(br, "labelpos")) switch (br.labelpos.toLowerCase()) {
                  case "l":
                    Cr = -br.width / 2;
                    break;
                  case "r":
                    Cr = br.width / 2
                }
                if (Cr && (Sr += tr ? Cr : -Cr), Cr = void 0, Sr += (br.dummy ? Lr : rr) / 2, Sr += (kr.dummy ? Lr : rr) / 2, Sr += kr.width / 2, Object.hasOwn(kr, "labelpos")) switch (kr.labelpos.toLowerCase()) {
                  case "l":
                    Cr = kr.width / 2;
                    break;
                  case "r":
                    Cr = -kr.width / 2
                }
                return Cr && (Sr += tr ? Cr : -Cr), Sr
              }
            }(Kr.nodesep, Kr.edgesep, pr);
          return Lr.forEach((Lr => {
            let pr;
            Lr.forEach((Lr => {
              let Kr = tr[Lr];
              if (void 0 !== Kr) {
                if (sr.setNode(Kr), void 0 !== pr) {
                  let br = tr[pr];
                  if (void 0 !== br) {
                    let tr = sr.edge(br, Kr);
                    sr.setEdge(br, Kr, Math.max(Cr(rr, Lr, pr), tr || 0))
                  }
                }
                pr = Lr
              }
            }))
          })), sr
        }(rr, Lr, tr, sr),
        br = sr ? "borderLeft" : "borderRight";

      function kr(rr, Lr) {
        let tr = Cr.nodes().slice(),
          pr = {},
          sr = tr.pop();
        for (; sr;) {
          if (pr[sr]) rr(sr);
          else {
            pr[sr] = !0, tr.push(sr);
            for (let rr of Lr(sr)) tr.push(rr)
          }
          sr = tr.pop()
        }
      }
      return kr((function(rr) {
        let Lr = Cr.inEdges(rr);
        Kr[rr] = Lr ? Lr.reduce(((rr, Lr) => {
          var tr;
          let pr = null != (tr = Kr[Lr.v]) ? tr : 0,
            sr = Cr.edge(Lr);
          return Math.max(rr, pr + (void 0 !== sr ? sr : 0))
        }), 0) : 0
      }), (function(rr) {
        return Cr.predecessors(rr) || []
      })), kr((function(Lr) {
        let tr = Cr.outEdges(Lr),
          pr = Number.POSITIVE_INFINITY;
        tr && (pr = tr.reduce(((rr, Lr) => {
          let tr = Kr[Lr.w],
            pr = Cr.edge(Lr);
          return Math.min(rr, (void 0 !== tr ? tr : 0) - (void 0 !== pr ? pr : 0))
        }), Number.POSITIVE_INFINITY));
        let sr = rr.node(Lr);
        pr !== Number.POSITIVE_INFINITY && sr.borderType !== br && (Kr[Lr] = Math.max(void 0 !== Kr[Lr] ? Kr[Lr] : 0, pr))
      }), (function(rr) {
        return Cr.successors(rr) || []
      })), Object.keys(pr).forEach((rr => {
        var Lr;
        let pr = tr[rr];
        void 0 !== pr && (Kr[rr] = null != (Lr = Kr[pr]) ? Lr : 0)
      })), Kr
    }

    function St(rr, Lr) {
      let tr, pr = Xr(rr),
        sr = Object.assign(function(rr, Lr) {
          let tr = {};
          return Lr.length && Lr.reduce((function(Lr, pr) {
            let sr = 0,
              Kr = 0,
              Cr = Lr.length,
              br = pr[pr.length - 1];
            return pr.forEach(((Lr, kr) => {
              let Sr = function(rr, Lr) {
                  if (rr.node(Lr).dummy) {
                    let tr = rr.predecessors(Lr);
                    if (tr) return tr.find((Lr => rr.node(Lr).dummy))
                  }
                }(rr, Lr),
                Rr = Sr ? rr.node(Sr).order : Cr;
              (Sr || Lr === br) && (pr.slice(Kr, kr + 1).forEach((Lr => {
                let pr = rr.predecessors(Lr);
                pr && pr.forEach((pr => {
                  let Kr = rr.node(pr),
                    Cr = Kr.order;
                  (Cr < sr || Rr < Cr) && (!Kr.dummy || !rr.node(Lr).dummy) && Ct(tr, pr, Lr)
                }))
              })), Kr = kr + 1, sr = Rr)
            })), pr
          })), tr
        }(rr, pr), function(rr, Lr) {
          let tr = {};

          function pr(Lr, pr, sr, Kr, Cr) {
            rL(pr, sr).forEach((pr => {
              let sr = Lr[pr];
              if (void 0 !== sr && rr.node(sr).dummy) {
                let Lr = rr.predecessors(sr);
                Lr && Lr.forEach((Lr => {
                  if (void 0 === Lr) return;
                  let pr = rr.node(Lr);
                  pr.dummy && (pr.order < Kr || pr.order > Cr) && Ct(tr, Lr, sr)
                }))
              }
            }))
          }
          return Lr.length && Lr.reduce((function(Lr, tr) {
            let sr = -1,
              Kr = -1,
              Cr = 0;
            return tr.forEach(((br, kr) => {
              if ("border" === rr.node(br).dummy) {
                let Lr = rr.predecessors(br);
                if (Lr && Lr.length) {
                  let br = Lr[0];
                  if (void 0 === br) return;
                  Kr = rr.node(br).order, pr(tr, Cr, kr, sr, Kr), Cr = kr, sr = Kr
                }
              }
              pr(tr, Cr, tr.length, Kr, Lr.length)
            })), tr
          })), tr
        }(rr, pr)),
        Kr = {};
      ["u", "d"].forEach((Cr => {
        tr = "u" === Cr ? pr : Object.values(pr).reverse(), ["l", "r"].forEach((pr => {
          "r" === pr && (tr = tr.map((rr => Object.values(rr).reverse())));
          let br = function(rr, Lr, tr, pr, sr) {
              let Kr = {},
                Cr = {},
                br = {};
              return Lr.forEach((rr => {
                rr.forEach(((rr, Lr) => {
                  Kr[rr] = rr, Cr[rr] = rr, br[rr] = Lr
                }))
              })), Lr.forEach((Lr => {
                let kr = -1,
                  Sr = -1,
                  Rr = !1,
                  Nr = Lr,
                  yr = Lr.findIndex((Lr => (null == sr ? void 0 : sr.includes(Lr)) || Rt(Lr, rr, sr)));
                yr > 0 && (Nr = [Lr[yr], ...Lr.slice(0, yr), ...Lr.slice(yr + 1)], Rr = !0), Nr.forEach((Lr => {
                  var Nr;
                  let yr = pr(Lr);
                  if (yr && yr.length) {
                    null != sr && sr.includes(Lr) && (yr = yr.filter((Lr => Rt(Lr, rr, sr))));
                    let pr = yr.sort(((rr, Lr) => {
                        let tr = br[rr],
                          pr = br[Lr];
                        return (void 0 !== tr ? tr : 0) - (void 0 !== pr ? pr : 0)
                      })),
                      qr = (pr.length - 1) / 2;
                    for (let rr = Math.floor(qr), sr = Math.ceil(qr); rr <= sr; ++rr) {
                      let sr = pr[rr];
                      if (void 0 === sr) continue;
                      let yr = br[sr];
                      if (void 0 !== yr && Cr[Lr] === Lr && kr < yr && br[sr] !== Sr && !bt(tr, Lr, sr)) {
                        let rr = Kr[sr];
                        void 0 !== rr && (Cr[sr] = Lr, Cr[Lr] = Kr[Lr] = rr, kr = yr, Rr && (kr = -1, Sr = null != (Nr = br[sr]) ? Nr : -1, Rr = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Kr,
                align: Cr
              }
            }(rr, tr, sr, (Lr => ("u" === Cr ? rr.predecessors(Lr) : rr.successors(Lr)) || []), Lr),
            kr = kt(rr, tr, br.root, br.align, "r" === pr);
          "r" === pr && (kr = tL(kr, (rr => -rr))), Kr[Cr + pr] = kr
        }))
      }));
      let Cr = function(rr, Lr) {
        return Object.values(Lr).reduce(((Lr, tr) => {
          let pr = Number.NEGATIVE_INFINITY,
            sr = Number.POSITIVE_INFINITY;
          Object.entries(tr).forEach((Lr => {
            let [tr, Kr] = Lr, Cr = function(rr, Lr) {
              return rr.node(Lr).width
            }(rr, tr) / 2;
            pr = Math.max(Kr + Cr, pr), sr = Math.min(Kr - Cr, sr)
          }));
          let Kr = pr - sr;
          return Kr < Lr[0] && (Lr = [Kr, tr]), Lr
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(rr, Kr);
      return function(rr, Lr) {
          let tr = Object.values(Lr),
            pr = mr(Math.min, tr),
            sr = mr(Math.max, tr);
          ["u", "d"].forEach((tr => {
            ["l", "r"].forEach((Kr => {
              let Cr = tr + Kr,
                br = rr[Cr];
              if (!br || br === Lr) return;
              let kr = Object.values(br),
                Sr = pr - mr(Math.min, kr);
              "l" !== Kr && (Sr = sr - mr(Math.max, kr)), Sr && (rr[Cr] = tL(br, (rr => rr + Sr)))
            }))
          }))
        }(Kr, Cr),
        function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            tr = rr.ul;
          return tr ? tL(tr, ((tr, pr) => {
            var sr, Kr;
            if (Lr) {
              let tr = Lr.toLowerCase(),
                sr = rr[tr];
              if (sr && void 0 !== sr[pr]) return sr[pr]
            }
            let Cr = Object.values(rr).map((rr => {
              let Lr = rr[pr];
              return void 0 !== Lr ? Lr : 0
            })).sort(((rr, Lr) => rr - Lr));
            return ((null != (sr = Cr[1]) ? sr : 0) + (null != (Kr = Cr[2]) ? Kr : 0)) / 2
          })) : {}
        }(Kr, rr.graph().align)
    }

    function Rt(rr, Lr, tr) {
      var pr;
      if (!tr) return !1;
      let sr = null == (pr = Lr.node(rr)) ? void 0 : pr.edgeObj;
      if (!sr || Lr.node(rr).edgeLabel.reversed) return !1;
      let Kr = tr.indexOf(null == sr ? void 0 : sr.v),
        Cr = tr.indexOf(null == sr ? void 0 : sr.w);
      return -1 !== Kr && -1 !== Cr && Kr === (Cr + 1) % tr.length || Kr === (Cr - 1) % tr.length
    }

    function Nt(rr, Lr) {
      (function(rr) {
        let Lr = Xr(rr),
          tr = rr.graph(),
          pr = tr.ranksep,
          sr = tr.rankalign,
          Kr = 0;
        Lr.forEach((Lr => {
          let tr = Lr.reduce(((Lr, tr) => {
            var pr;
            let sr = null != (pr = rr.node(tr).height) ? pr : 0;
            return Lr > sr ? Lr : sr
          }), 0);
          Lr.forEach((Lr => {
            let pr = rr.node(Lr);
            pr.y = "top" === sr ? Kr + pr.height / 2 : "bottom" === sr ? Kr + tr - pr.height / 2 : Kr + tr / 2
          })), Kr += tr + pr
        }))
      })(rr = dr(rr)), Object.entries(St(rr, Lr)).forEach((Lr => {
        let [tr, pr] = Lr;
        return rr.node(tr).x = pr
      }))
    }
    var yt = new WeakMap;

    function qt(rr) {
      return et(rr, Vr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), rr
    }

    function Bt(rr, Lr, tr) {
      let pr = Lr;
      for (; void 0 !== pr;) {
        let Lr = rr.parent(pr);
        if (Lr === tr) return pr;
        pr = Lr
      }
    }

    function et(rr, Lr, tr) {
      var pr;
      let sr = rr.nodes().filter((Lr => rr.children(Lr).length)),
        Kr = {};
      sr.forEach((pr => {
        let sr = rr.node(pr);
        if (sr && sr.rankdir) {
          let Cr = new Or({
            multigraph: !0,
            compound: !0
          });
          Cr.setGraph({
            rankdir: sr.rankdir
          });
          let br = rr.children(pr);
          br.forEach((Lr => {
            let tr = {
              ...rr.node(Lr)
            };
            Cr.setNode(Lr, tr);
            let sr = rr.parent(Lr);
            sr && sr !== pr && br.includes(sr) && Cr.setParent(Lr, sr)
          }));
          let kr = new Set;
          rr.edges().forEach((Lr => {
            let tr = Bt(rr, Lr.v, pr),
              sr = Bt(rr, Lr.w, pr);
            if (tr && sr && tr !== sr) {
              let pr = `${tr}\0${sr}`;
              kr.has(pr) || (kr.add(pr), Cr.setEdge(tr, sr, {
                ...rr.edge(Lr)
              }))
            }
          })), et(Cr, Lr, tr);
          let Sr = Ht(Cr);
          Zt(Sr, Lr, tr, null), vt(Cr, Sr);
          let Rr = 1 / 0,
            Nr = 1 / 0,
            yr = -1 / 0,
            qr = -1 / 0;
          Cr.nodes().forEach((rr => {
            if (rr === pr) return;
            let Lr = Cr.node(rr);
            Lr && "number" == typeof Lr.x && "number" == typeof Lr.y && "number" == typeof Lr.width && "number" == typeof Lr.height && (Rr = Math.min(Rr, Lr.x - Lr.width / 2), yr = Math.max(yr, Lr.x + Lr.width / 2), Nr = Math.min(Nr, Lr.y - Lr.height / 2), qr = Math.max(qr, Lr.y + Lr.height / 2))
          })), (!isFinite(Rr) || !isFinite(Nr) || !isFinite(yr) || !isFinite(qr)) && (Rr = Nr = 0, yr = qr = 0);
          let Br = yr - Rr,
            ar = qr - Nr;
          Kr[pr] = {
            minX: Rr,
            vL: Nr,
            maxX: yr,
            wL: qr,
            width: Br,
            height: ar,
            offsetX: Rr,
            offsetY: Nr
          }, sr._dagreClusterSubgraph = Cr
        }
      }));
      let Cr = [],
        br = new Map;
      sr.forEach((Lr => {
        let tr = rr.node(Lr);
        tr && tr.rankdir && Kr[Lr] && br.set(Lr, (rr.children(Lr) || []).filter((rr => rr !== Lr)))
      }));
      let kr = new Set([...br.values()].flat()),
        Sr = new Map;
      br.forEach(((Lr, tr) => {
        kr.has(tr) || Sr.set(tr, (Lr => {
          let tr = [],
            pr = (rr.children(Lr) || []).filter((rr => rr !== Lr));
          for (; pr.length > 0;) {
            let Lr = pr.shift();
            tr.push(Lr), (rr.children(Lr) || []).filter((rr => rr !== Lr)).forEach((rr => pr.push(rr)))
          }
          return tr
        })(tr))
      }));
      let Rr = new Set([...Sr.values()].flat()),
        Nr = rr => {
          for (let [Lr, tr] of Sr)
            if (tr.includes(rr)) return Lr;
          return rr
        },
        yr = [];
      rr.edges().forEach((Lr => {
        (Rr.has(Lr.v) || Rr.has(Lr.w)) && yr.push({
          edge: Lr,
          label: rr.edge(Lr)
        })
      }));
      let qr = new Map;
      Rr.forEach((Lr => {
        let tr = rr.parent(Lr);
        qr.set(Lr, "string" == typeof tr ? tr : void 0)
      })), Sr.forEach(((Lr, tr) => {
        let pr = rr.node(tr),
          sr = [];
        Lr.forEach((Lr => {
          let tr = rr.node(Lr);
          tr && (sr.push({
            id: Lr,
            node: tr,
            parent: qr.get(Lr)
          }), rr.removeNode(Lr))
        }));
        let br = yr.filter((rr => {
            let {
              edge: tr
            } = rr;
            return Lr.includes(tr.v) || Lr.includes(tr.w)
          })),
          kr = Kr[tr];
        pr && (Cr.push({
          clusterId: tr,
          subgraph: pr._dagreClusterSubgraph,
          bounds: kr,
          children: Lr,
          removedNodes: sr,
          removedEdges: br
        }), pr.width = kr.width, pr.height = kr.height)
      }));
      let Br = new Set;
      yr.forEach((Lr => {
        let {
          edge: tr,
          label: pr
        } = Lr, sr = Nr(tr.v), Kr = Nr(tr.w);
        if (sr !== Kr && rr.hasNode(sr) && rr.hasNode(Kr)) {
          let Lr = `${sr}\0${Kr}`;
          Br.has(Lr) || (Br.add(Lr), rr.setEdge(sr, Kr, {
            ...pr,
            width: 0,
            height: 0
          }))
        }
      }));
      let ar = Ht(rr),
        er = Zt(ar, Lr, tr, null != (pr = yt.get(rr)) ? pr : null);
      yt.set(rr, er), vt(rr, ar), Br.forEach((Lr => {
        let tr = Lr.indexOf("\0"),
          pr = Lr.slice(0, tr),
          sr = Lr.slice(tr + 1);
        rr.hasEdge(pr, sr) && rr.removeEdge(pr, sr)
      })), Cr.forEach((Lr => {
        let {
          clusterId: tr,
          subgraph: pr,
          bounds: sr,
          removedNodes: Kr,
          removedEdges: Cr
        } = Lr;
        var br, kr;
        let Sr = rr.node(tr),
          Rr = null != (br = null == Sr ? void 0 : Sr.x) ? br : 0,
          Nr = null != (kr = null == Sr ? void 0 : Sr.y) ? kr : 0,
          yr = (sr.minX + sr.maxX) / 2,
          qr = (sr.vL + sr.wL) / 2;
        Kr.forEach((Lr => {
          let {
            id: tr,
            node: pr,
            parent: sr
          } = Lr;
          rr.setNode(tr, pr), void 0 !== sr && rr.setParent(tr, sr)
        })), Cr.forEach((Lr => {
          let {
            edge: tr,
            label: pr
          } = Lr;
          rr.setEdge(tr, pr)
        })), pr.nodes().forEach((Lr => {
          if (Lr === tr) return;
          let sr = pr.node(Lr),
            Kr = rr.node(Lr);
          Kr && sr && "number" == typeof sr.x && "number" == typeof sr.y && (Kr.x = Rr + (sr.x - yr), Kr.y = Nr + (sr.y - qr))
        })), delete Sr._dagreClusterSubgraph
      })), sr.forEach((Lr => {
        var tr, pr;
        let sr = rr.node(Lr),
          Cr = Kr[Lr];
        if (sr && sr.rankdir && sr._dagreClusterSubgraph && Cr) {
          let Kr = sr._dagreClusterSubgraph,
            br = null != (tr = sr.x) ? tr : 0,
            kr = null != (pr = sr.y) ? pr : 0,
            Sr = (Cr.minX + Cr.maxX) / 2,
            Rr = (Cr.vL + Cr.wL) / 2;
          Kr.nodes().forEach((tr => {
            if (tr === Lr) return;
            let pr = Kr.node(tr),
              sr = rr.node(tr);
            if (sr && pr && "number" == typeof pr.x && "number" == typeof pr.y) {
              let rr = pr.x - Sr,
                Lr = pr.y - Rr;
              sr.x = br + rr, sr.y = kr + Lr
            }
          })), delete sr._dagreClusterSubgraph
        }
      }))
    }

    function Zt(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var sr, Kr;
      let Cr = !1 !== (null == tr ? void 0 : tr.useDynamic),
        br = Cr && null != (sr = null == pr ? void 0 : pr.graph) ? sr : null,
        kr = Cr && null != (Kr = null == pr ? void 0 : pr.rawNodes) ? Kr : null;
      Lr("    makeSpaceForEdgeLabels", (() => function(rr) {
        let Lr = rr.graph();
        Lr.ranksep /= 2, rr.edges().forEach((tr => {
          var pr;
          let sr = rr.edge(tr);
          sr.minlen *= 2, "c" !== (null != (pr = sr.labelpos) ? pr : "r").toLowerCase() && ("TB" === Lr.rankdir || "BT" === Lr.rankdir ? sr.width += sr.labeloffset : sr.height += sr.labeloffset)
        }))
      }(rr))), Lr("    removeSelfEdges", (() => function(rr) {
        rr.edges().forEach((Lr => {
          if (Lr.v === Lr.w) {
            let tr = rr.node(Lr.v);
            tr.selfEdges || (tr.selfEdges = []), tr.selfEdges.push({
              e: Lr,
              label: rr.edge(Lr)
            }), rr.removeEdge(Lr)
          }
        }))
      }(rr))), Lr("    acyclic", (() => qL(rr, br))), Lr("    nestingGraph.run", (() => PL(rr))), Lr("    rank", (() => DL(dr(rr)))), Lr("    injectEdgeLabelProxies", (() => function(rr) {
        rr.edges().forEach((Lr => {
          let tr = rr.edge(Lr);
          if (tr.width && tr.height) {
            let tr = rr.node(Lr.v),
              pr = {
                rank: (rr.node(Lr.w).rank - tr.rank) / 2 + tr.rank,
                e: Lr
              };
            Ar(rr, "edge-proxy", pr, "_ep")
          }
        }))
      }(rr))), Lr("    removeEmptyRanks", (() => function(rr) {
        let Lr = rr.nodes().map((Lr => rr.node(Lr).rank)).filter((rr => void 0 !== rr)),
          tr = mr(Math.min, Lr),
          pr = [];
        rr.nodes().forEach((Lr => {
          let sr = rr.node(Lr).rank - tr;
          pr[sr] || (pr[sr] = []), pr[sr].push(Lr)
        }));
        let sr = 0,
          Kr = rr.graph().nodeRankFactor;
        Array.from(pr).forEach(((Lr, tr) => {
          void 0 === Lr && tr % Kr !== 0 ? --sr : void 0 !== Lr && sr && Lr.forEach((Lr => rr.node(Lr).rank += sr))
        }))
      }(rr))), Lr("    nestingGraph.cleanup", (() => function(rr) {
        let Lr = rr.graph();
        rr.removeNode(Lr.nestingRoot), delete Lr.nestingRoot, rr.edges().forEach((Lr => {
          rr.edge(Lr).nestingEdge && rr.removeEdge(Lr)
        }))
      }(rr))), Lr("    normalizeRanks", (() => function(rr) {
        let Lr = rr.nodes().map((Lr => {
            let tr = rr.node(Lr).rank;
            return void 0 === tr ? Number.MAX_VALUE : tr
          })),
          tr = mr(Math.min, Lr);
        rr.nodes().forEach((Lr => {
          let pr = rr.node(Lr);
          Object.hasOwn(pr, "rank") && (pr.rank -= tr)
        }))
      }(rr))), Lr("    assignRankMinMax", (() => function(rr) {
        let Lr = 0;
        rr.nodes().forEach((tr => {
          let pr = rr.node(tr);
          pr.borderTop && (pr.minRank = rr.node(pr.borderTop).rank, pr.maxRank = rr.node(pr.borderBottom).rank, Lr = Math.max(Lr, pr.maxRank))
        })), rr.graph().maxRank = Lr
      }(rr))), Lr("    removeEdgeLabelProxies", (() => function(rr) {
        rr.nodes().forEach((Lr => {
          let tr = rr.node(Lr);
          if ("edge-proxy" === tr.dummy) {
            let pr = tr;
            rr.edge(pr.e).labelRank = tr.rank, rr.removeNode(Lr)
          }
        }))
      }(rr))), Lr("    normalize.run", (() => BL(rr))), Lr("    parentDummyChains", (() => WL(rr))), Lr("    addBorderSegments", (() => OL(rr))), Lr("    order", (() => tt(rr, tr, kr))), Lr("    insertSelfEdges", (() => function(rr) {
        Xr(rr).forEach((Lr => {
          let tr = 0;
          Lr.forEach(((Lr, pr) => {
            let sr = rr.node(Lr);
            "number" != typeof sr.rank && (sr.rank = 0), sr.order = pr + tr, (sr.selfEdges || []).forEach((Lr => {
              Ar(rr, "selfedge", {
                width: Lr.label.width,
                height: Lr.label.height,
                rank: sr.rank,
                order: pr + ++tr,
                e: Lr.e,
                edgeLabel: Lr.label
              }, "_se"), (!Array.isArray(Lr.label.points) || 7 !== Lr.label.points.length) && (Lr.label.points = [{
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
            })), delete sr.selfEdges
          }))
        }))
      }(rr))), Lr("    adjustCoordinateSystem", (() => function(rr) {
        var Lr;
        let tr = null == (Lr = rr.graph().rankdir) ? void 0 : Lr.toLowerCase();
        ("lr" === tr || "rl" === tr) && IL(rr)
      }(rr))), Lr("    position", (() => Nt(rr, tr.corePath))), Lr("    positionSelfEdges", (() => function(rr) {
        rr.nodes().forEach((Lr => {
          let tr = rr.node(Lr),
            pr = rr => "number" == typeof rr && isFinite(rr);
          if ("selfedge" === tr.dummy) {
            let sr = tr,
              Kr = rr.node(sr.e.v),
              Cr = pr(null == Kr ? void 0 : Kr.x) ? Kr.x : 0,
              br = pr(null == Kr ? void 0 : Kr.y) ? Kr.y : 0,
              kr = pr(null == Kr ? void 0 : Kr.width) ? Kr.width : 0,
              Sr = pr(null == Kr ? void 0 : Kr.height) ? Kr.height : 0,
              Rr = pr(tr.x) ? tr.x : Cr,
              Nr = pr(tr.y) ? tr.y : br,
              yr = kr / 2,
              qr = Sr / 2;
            sr.edgeLabel.points = [{
              x: Rr + yr,
              y: Nr - qr
            }, {
              x: Rr + yr,
              y: Nr - qr
            }, {
              x: Rr,
              y: Nr
            }, {
              x: Rr - yr,
              y: Nr + qr
            }, {
              x: Rr - yr,
              y: Nr + qr
            }, {
              x: Rr,
              y: Nr
            }, {
              x: Rr,
              y: Nr
            }], sr.edgeLabel.x = Rr, sr.edgeLabel.y = Nr, rr.setEdge(sr.e, sr.edgeLabel), rr.removeNode(Lr)
          } else tr && Array.isArray(tr.selfEdges) && tr.selfEdges.forEach((rr => {
            if (!Array.isArray(rr.label.points) || 7 !== rr.label.points.length) {
              let Lr = pr(tr.x) ? tr.x : 0,
                sr = pr(tr.y) ? tr.y : 0,
                Kr = (pr(tr.width) ? tr.width : 0) / 2,
                Cr = (pr(tr.height) ? tr.height : 0) / 2;
              rr.label.points = [{
                x: Lr + Kr,
                y: sr - Cr
              }, {
                x: Lr + Kr,
                y: sr - Cr
              }, {
                x: Lr,
                y: sr
              }, {
                x: Lr - Kr,
                y: sr + Cr
              }, {
                x: Lr - Kr,
                y: sr + Cr
              }, {
                x: Lr,
                y: sr
              }, {
                x: Lr,
                y: sr
              }]
            }
          }))
        }))
      }(rr)));
      let Sr = JSON.parse(JSON.stringify(rr._nodes));
      return Lr("    removeBorderNodes", (() => function(rr) {
        rr.nodes().forEach((Lr => {
          if (rr.children(Lr).length) {
            let tr = rr.node(Lr),
              pr = rr.node(tr.borderTop),
              sr = rr.node(tr.borderBottom),
              Kr = rr.node(tr.borderLeft[tr.borderLeft.length - 1]),
              Cr = rr.node(tr.borderRight[tr.borderRight.length - 1]);
            tr.width = Math.abs(Cr.x - Kr.x), tr.height = Math.abs(sr.y - pr.y), tr.x = Kr.x + tr.width / 2, tr.y = pr.y + tr.height / 2
          }
        })), rr.nodes().forEach((Lr => {
          "border" === rr.node(Lr).dummy && rr.removeNode(Lr)
        }))
      }(rr))), Lr("    normalize.undo", (() => function(rr) {
        rr.graph().dummyChains.forEach((Lr => {
          let tr, pr = rr.node(Lr),
            sr = pr.edgeLabel;
          for (rr.setEdge(pr.edgeObj, sr); pr.dummy;) tr = rr.successors(Lr)[0], rr.removeNode(Lr), sr.points.push({
            x: pr.x,
            y: pr.y
          }), "edge-label" === pr.dummy && (sr.x = pr.x, sr.y = pr.y, sr.width = pr.width, sr.height = pr.height), Lr = tr, pr = rr.node(Lr)
        }))
      }(rr))), Lr("    fixupEdgeLabelCoords", (() => function(rr) {
        rr.edges().forEach((Lr => {
          let tr = rr.edge(Lr);
          if (Object.hasOwn(tr, "x")) switch (("l" === tr.labelpos || "r" === tr.labelpos) && (tr.width -= tr.labeloffset), tr.labelpos) {
            case "l":
              tr.x -= tr.width / 2 + tr.labeloffset;
              break;
            case "r":
              tr.x += tr.width / 2 + tr.labeloffset
          }
        }))
      }(rr))), Lr("    undoCoordinateSystem", (() => dL(rr))), Lr("    translateGraph", (() => function(rr) {
        let Lr = Number.POSITIVE_INFINITY,
          tr = 0,
          pr = Number.POSITIVE_INFINITY,
          sr = 0,
          Kr = rr.graph(),
          Cr = Kr.marginx || 0,
          br = Kr.marginy || 0;

        function kr(rr) {
          let Kr = rr.x,
            Cr = rr.y,
            br = rr.width,
            kr = rr.height;
          Lr = Math.min(Lr, Kr - br / 2), tr = Math.max(tr, Kr + br / 2), pr = Math.min(pr, Cr - kr / 2), sr = Math.max(sr, Cr + kr / 2)
        }
        rr.nodes().forEach((Lr => kr(rr.node(Lr)))), rr.edges().forEach((Lr => {
          let tr = rr.edge(Lr);
          Object.hasOwn(tr, "x") && kr(tr)
        })), Lr -= Cr, pr -= br, rr.nodes().forEach((tr => {
          let sr = rr.node(tr);
          sr.x -= Lr, sr.y -= pr
        })), rr.edges().forEach((tr => {
          let sr = rr.edge(tr);
          sr.points.forEach((rr => {
            rr.x -= Lr, rr.y -= pr
          })), Object.hasOwn(sr, "x") && (sr.x -= Lr), Object.hasOwn(sr, "y") && (sr.y -= pr)
        })), Kr.width = tr - Lr + Cr, Kr.height = sr - pr + br
      }(rr))), Lr("    assignNodeIntersects", (() => function(rr) {
        rr.edges().forEach((Lr => {
          if (Lr.v === Lr.w) return;
          let tr, pr, sr = rr.edge(Lr),
            Kr = rr.node(Lr.v),
            Cr = rr.node(Lr.w);
          sr.points ? (tr = sr.points[0], pr = sr.points[sr.points.length - 1]) : (sr.points = [], tr = Cr, pr = Kr), sr.points.unshift(Ir(Kr, tr)), sr.points.push(Ir(Cr, pr))
        }))
      }(rr))), Lr("    reversePoints", (() => function(rr) {
        rr.edges().forEach((Lr => {
          let tr = rr.edge(Lr);
          tr.reversed && tr.points.reverse()
        }))
      }(rr))), Lr("    acyclic.undo", (() => function(rr) {
        rr.edges().forEach((Lr => {
          let tr = rr.edge(Lr);
          if (tr.reversed) {
            rr.removeEdge(Lr);
            let pr = tr.forwardName;
            delete tr.reversed, delete tr.forwardName, rr.setEdge(Lr.w, Lr.v, tr, pr)
          }
        }))
      }(rr))), {
        graph: rr,
        rawNodes: Sr
      }
    }

    function vt(rr, Lr) {
      rr.nodes().forEach((tr => {
        let pr = rr.node(tr),
          sr = Lr.node(tr);
        pr && (pr.x = sr.x, pr.y = sr.y, pr.order = sr.order, pr.rank = sr.rank, Lr.children(tr).length && (pr.width = sr.width, pr.height = sr.height))
      })), rr.edges().forEach((tr => {
        let pr = rr.edge(tr),
          sr = Lr.edge(tr);
        pr.points = sr.points, Object.hasOwn(sr, "x") && (pr.x = sr.x, pr.y = sr.y)
      })), rr.graph().width = Lr.graph().width, rr.graph().height = Lr.graph().height
    }
    var wt = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      xt = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      jt = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      gt = ["width", "height", "rank"],
      ct = {
        width: 0,
        height: 0
      },
      lt = ["minlen", "weight", "width", "height", "labeloffset"],
      ft = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      ut = ["labelpos"];

    function Ht(rr) {
      let Lr = new Or({
          multigraph: !0,
          compound: !0
        }),
        tr = Yt(rr.graph());
      return Lr.setGraph(Object.assign({}, xt, Et(tr, wt), LL(tr, jt))), rr.nodes().forEach((tr => {
        let pr = Et(Yt(rr.node(tr)), gt);
        Object.keys(ct).forEach((rr => {
          void 0 === pr[rr] && (pr[rr] = ct[rr])
        })), Lr.setNode(tr, pr);
        let sr = rr.parent(tr);
        void 0 !== sr && Lr.setParent(tr, sr)
      })), rr.edges().forEach((tr => {
        let pr = Yt(rr.edge(tr));
        Lr.setEdge(tr, Object.assign({}, ft, Et(pr, lt), LL(pr, ut)))
      })), Lr
    }

    function Et(rr, Lr) {
      return tL(LL(rr, Lr), Number)
    }

    function Yt(rr) {
      let Lr = {};
      return rr && Object.entries(rr).forEach((rr => {
        let [tr, pr] = rr;
        "string" == typeof tr && (tr = tr.toLowerCase()), Lr[tr] = pr
      })), Lr
    }

    function Ft(rr) {
      let Lr = Xr(rr),
        tr = new Or({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return rr.nodes().forEach((Lr => {
        tr.setNode(Lr, {
          label: Lr
        }), tr.setParent(Lr, "layer" + rr.node(Lr).rank)
      })), rr.edges().forEach((rr => tr.setEdge(rr.v, rr.w, {}, rr.name))), Lr.forEach(((rr, Lr) => {
        let pr = "layer" + Lr;
        tr.setNode(pr, {
          rank: "same"
        }), rr.reduce(((rr, Lr) => (tr.setEdge(rr, Lr, {
          style: "invis"
        }), Lr)))
      })), tr
    }
    var it = {
        time: Qr,
        notime: Vr
      },
      nt = {
        graphlib: Kr,
        version: KL,
        layout: qt,
        debug: Ft,
        util: {
          time: Qr,
          notime: Vr
        }
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);