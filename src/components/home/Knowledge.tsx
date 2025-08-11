import { useEffect, useState } from "react";
import { Card, Row, Col, Empty, Skeleton } from "antd";
import { useNavigate } from "react-router-dom";
import { getKnowledgeBaseList } from "../../interfaces/knowledge";
import "./Knowledge.css";

export interface KnowledgeBaseDto {
  id: string;
  name: string;
  description: string;
  isPublic?: number;
  coverImage?: string;
}

export default function Knowledge() {
  const [knowledgeList, setKnowledgeList] = useState<KnowledgeBaseDto[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchKnowledgeList = async () => {
      try {
        setLoading(true);
        const response = await getKnowledgeBaseList();
        if (response.status === 200) {
          setKnowledgeList(response.data.data || []);
          setLoading(false);
        }
        // 模拟API调用
        // await new Promise(resolve => setTimeout(resolve, 500));
        
        // // Mock数据
        // const mockData: KnowledgeBaseDto[] = [
        //   {
        //     id: '1',
        //     name: 'React开发知识库',
        //     description: '包含React基础、Hooks、状态管理等开发知识',
        //     isPublic: 1,
        //     coverImage: undefined
        //   },
        //   {
        //     id: '2',
        //     name: 'Vue.js开发知识库',
        //     description: 'Vue.js框架相关的基础知识和最佳实践',
        //     isPublic: 0,
        //     coverImage: undefined
        //   },
        //   {
        //     id: '3',
        //     name: 'Node.js后端知识库',
        //     description: 'Node.js后端开发、Express框架、数据库操作等',
        //     isPublic: 1,
        //     coverImage: undefined
        //   }
        // ];
        
        // setKnowledgeList(mockData);
        // setLoading(false);
      } catch (error) {
        console.error("获取知识库列表失败", error);
        setLoading(false);
      }
    };

    fetchKnowledgeList();
  }, []);

  const handleKnowledgeClick = (knowledgeId: string) => {
    navigate(`/knowledge/${knowledgeId}`);
  };

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>我的知识库</h2>
      {knowledgeList.length > 0 ? (
        <Row gutter={[16, 16]}>
          {knowledgeList.map((knowledge, index) => (
            <Col xs={24} sm={12} md={8} lg={6} key={knowledge.id || index}>
              <Card
                hoverable
                onClick={() => handleKnowledgeClick(knowledge.id)}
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
