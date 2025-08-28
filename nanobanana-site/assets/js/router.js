(function(){
  function getQuery(){
    const params = new URLSearchParams(window.location.search);
    const q = {};
    params.forEach((v,k)=>{ q[k]=v; });
    return q;
  }

  function navigate(url){
    window.location.href = url;
  }

  window.NB_ROUTER = { getQuery, navigate };
})();