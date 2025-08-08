import { useEffect, useState } from "react";
import { Card, Row, Col, Empty, Skeleton } from "antd";
import { getKnowledgeBaseList } from "../../interfaces/knowledge";
import "./Knowledge.css";

export interface KnowledgeBaseDto {
  name: string;
  description: string;
  isPublic?: number;
  coverImage?: string;
}

export default function Knowledge() {
  const [knowledgeList, setKnowledgeList] = useState<KnowledgeBaseDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchKnowledgeList = async () => {
      try {
        setLoading(true);
        const response = await getKnowledgeBaseList();
        if (response.status === 200) {
          setKnowledgeList(response.data.data || []);
          setLoading(false);
        }
      } catch (error) {
        console.error("获取知识库列表失败", error);
        setLoading(false);
      }
    };

    fetchKnowledgeList();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>我的知识库</h2>
      {knowledgeList.length > 0 ? (
        <Row gutter={[16, 16]}>
          {knowledgeList.map((knowledge, index) => (
            <Col xs={24} sm={12} md={8} lg={6} key={index}>
              <Card
                hoverable
                cover={
                  <div className="card-cover-container">
                    {knowledge.coverImage ? (
                      <img
                        alt={knowledge.name}
                        src={knowledge.coverImage}
                        style={{}}
                      />
                    ) : (
                      <div className="no-image-placeholder">
                        <Skeleton.Image
                          active={false}
                          style={{ width: "100%", height: "100%" }}
                        />
                      </div>
                    )}
                  </div>
                }
                loading={loading}
              >
                <Card.Meta
                  title={knowledge.name}
                  description={
                    <div className="description-ellipsis">
                      {knowledge.description}
                    </div>
                  }
                />
                <div style={{ marginTop: 10 }}>
                  {knowledge.isPublic === 1 ? "公开" : "私有"}
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Empty description={loading ? "加载中..." : "暂无知识库"} />
      )}
    </div>
  );
}
