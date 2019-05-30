/*
 * ResultTable.js
 */

import { Component } from 'inferno'
import { set, lensPath } from 'ramda'

import Icon from './Icon'

class ResultTable extends Component {
  state = {
    expandedItems: {},
  }

  toggleItem = (genes, index) => {
    if (this.state.expandedItems[genes + '___' + index]) {
      const expandedItems = { ...this.state.expandedItems }
      delete expandedItems[genes + '___' + index]
      this.setState({
        expandedItems: expandedItems
      })
    }
    else {
      this.setState({
        expandedItems: { ...this.state.expandedItems, [genes + '___' + index]: true }
      })
    }
  }

  isExpanded(genes, index) {
    return (genes + '___' + index) in this.state.expandedItems
  }

  render() {
    const { results } = this.props

    if (results === undefined)
      return null

    return (
      <div className='ResultTable'>
        <div className='ResultTable__row ResultTable__head'>
          <div className='ResultTable__icon' />
          <div className='ResultTable__source' />
          <div className='ResultTable__featureNames'>Feature Names</div>
          <div className='ResultTable__diseases'>Diseases</div>
          <div className='ResultTable__drugs'>Drugs</div>
          <div className='ResultTable__response'>Response</div>
          <div className='ResultTable__evidenceLabel'>Evidence Label</div>
        </div>
        <div className='ResultTable__table'>
          {
            results.map(({ genes, items }) =>
              <div className='ResultTable__group'>
                <div className='ResultTable__genes'>
                  {genes}
                </div>

                <div className='ResultTable__group__content'>
                {
                  items.map((item, index, items, expanded = this.isExpanded(genes, index)) =>
                    <>
                      <div
                          className='ResultTable__row ResultTable__row--clickable'
                          role='button'
                          onClick={() => this.toggleItem(genes, index)}
                      >
                        <div className='ResultTable__icon'>
                          <Icon name='chevron-right' rotate={expanded ? 90 : 0}  />
                        </div>
                        <div className='ResultTable__source text-muted'>
                          {item.source}
                        </div>
                        <div className='ResultTable__featureNames'>{item.featureNames}</div>
                        <div className='ResultTable__diseases'>
                          {expanded ? item.diseases : item.diseases.slice(0, 200)}
                        </div>
                        <div className='ResultTable__drugs'>{item.drugs}</div>
                        <div className='ResultTable__response'>{item.response}</div>
                        <div className='ResultTable__evidenceLabel'>{item.evidenceLabel}</div>
                      </div>

                      {
                        expanded &&
                          <>
                            <div className='ResultTable__row' >
                              <div className='ResultTable__padding'></div>
                              <div className='ResultTable__sourceURL'>
                                Source: <a href={item.sourceURL}>{item.sourceURL}</a>
                              </div>
                            </div>
                            <div className='ResultTable__row' >
                              <div className='ResultTable__padding'></div>
                              <div className='ResultTable__publication'>
                                Publications: {
                                  item.publications &&
                                    <a href={item.publications}>{item.publications}</a>
                                }
                              </div> 
                            </div>
                            <div className='ResultTable__separator'/>
                        </>
                      }
                    </>
                  )
                }
                </div>
                <div className='ResultTable__separator'/>
              </div>
            )
          }
        </div>
      </div>
    )
  }
}


/* {
 *   "source": "civic",
 *   "sourceURL": "https://civicdb.org/events/genes/6/summary/variants/185/summary/evidence/1370/summary#evidence",
 *   "genes": [
 *     "BRCA1"
 *   ],
 *   "drugs": "OLAPARIB",
 *   "featureNames": "EID1370",
 *   "publications": "http://www.ncbi.nlm.nih.gov/pubmed/19553641",
 *   "diseases": "cancer",
 *   "description": [
 *     "In this phase 1 trial, 60 patients with advanced solid tumors (ovarian, breast, colorectal, melanoma, @kibana-highlighted-field@sarcoma@/kibana-highlighted-field@, prostate) were treated with PARP inhibitor olaparib. Durable antitumor activity was only observed in BRCA1/2 mutation carriers. 19 BRCA carriers had ovarian, breast, or prostate cancers; 12 of these (63%) had a clinical benefit from treatment with olaparib: radiologic or tumor-marker responses or meaningful disease stabilization (stable disease for a period of 4 months or more). Nine BRCA carriers had a response according to RECIST, with the response sustained for more than 76 weeks in one patient. No responses were seen in patients without BRCA mutation."
 *   ],
 *   "evidenceLabel": "A",
 *   "response": "Sensitivity"
 * } */

export default ResultTable;
