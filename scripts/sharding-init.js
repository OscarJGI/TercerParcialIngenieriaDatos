sh.addShard("shard1/shard1:27017");
sh.addShard("shard2/shard2:27017");
sh.enableSharding("farmabajio");
sh.shardCollection("farmabajio.ventas", { folio: "hashed" });
