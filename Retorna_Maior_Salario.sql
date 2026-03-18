
/* Tarefa 1: Consulta SQL para encontrar colaboradores com o salário mais alto 
em cada um dos departamentos.
*/

SELECT 
  D.Nome AS Departamento, 
  P.Nome AS Pessoa, 
  P.Salario 
FROM PESSOA P 
INNER JOIN DEPARTAMENTO D ON P.DeptId = D.Id -- Relacionamento entre as tabelas Pessoa e Departamento
WHERE P.Salario = (
  -- Subconsulta para encontrar o maior salário dentro do mesmo departamento
  SELECT MAX(Salario) 
  FROM PESSOA 
  WHERE DeptId = P.DeptId 
) ORDER BY P.Salario DESC;

