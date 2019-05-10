/*
 * models.js
 */



export function normalizeViccResult(item) {
  return {
    source: item._source.source,
    sourceURL: item._source.source_url,
    genes: item._source.genes,
    drugs: item._source.drugs,
    featureNames: item._source.feature_names,
    publications: item._source.publications,
    diseases: item._source.diseases,
    description: item.highlight['association.description'],
    evidenceLabel: item._source.evidence_label,
    response: item._source.response,
  }
}
